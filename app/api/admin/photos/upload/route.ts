import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/app/api/auth/[...nextauth]/route';
import connectDB from '@/lib/mongodb';
import Photo from '@/lib/models/Photo';
import Gallery from '@/lib/models/Gallery';
import { uploadImage, getOptimizedUrl } from '@/lib/cloudinary';
import mongoose from 'mongoose';

// Increase max duration for large file uploads (5 minutes)
export const maxDuration = 300;

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Parse form data with error handling for size limits
    let formData: FormData;
    try {
      formData = await request.formData();
    } catch (error: any) {
      if (error.message?.includes('exceeded') || error.statusCode === 413) {
        return NextResponse.json(
          { 
            error: 'File size too large. Maximum file size is 50MB per file. Please compress your images or upload smaller files.',
            details: 'The total upload size exceeded the limit. Try uploading fewer images at once.'
          },
          { status: 413 }
        );
      }
      throw error;
    }
    
    const files = formData.getAll('files') as File[];
    const galleryId = formData.get('galleryId') as string;
    const category = formData.get('category') as string || 'Other';
    const tags = (formData.get('tags') as string)?.split(',').map(t => t.trim()) || [];

    if (!galleryId) {
      return NextResponse.json({ error: 'Gallery ID is required' }, { status: 400 });
    }

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No files provided' }, { status: 400 });
    }

    // Check Cloudinary configuration
    const { isCloudinaryConfigured } = await import('@/lib/cloudinary');
    if (!isCloudinaryConfigured()) {
      return NextResponse.json({ 
        error: 'Cloudinary is not configured. Please add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to your .env.local file and restart the server.',
        details: 'Make sure all three environment variables are set and the server has been restarted after adding them.'
      }, { status: 500 });
    }

    try {
      await connectDB();
      // Verify connection
      if (mongoose.connection.readyState !== 1) {
        throw new Error('Database connection not established');
      }
    } catch (dbError: any) {
      console.error('Database connection error:', dbError);
      return NextResponse.json({ 
        error: 'Cannot connect to database. Please check your MongoDB connection settings.',
        details: dbError.message
      }, { status: 503 });
    }

    const gallery = await Gallery.findById(galleryId);
    if (!gallery) {
      return NextResponse.json({ error: 'Gallery not found' }, { status: 404 });
    }

    const uploadedPhotos = [];
    const errors: string[] = [];

    // Validate file sizes before processing (50MB per file)
    const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
    const totalSize = files.reduce((sum, file) => sum + file.size, 0);
    const MAX_TOTAL_SIZE = 200 * 1024 * 1024; // 200MB total

    if (totalSize > MAX_TOTAL_SIZE) {
      return NextResponse.json(
        { 
          error: 'Total upload size too large',
          details: `Total size: ${(totalSize / 1024 / 1024).toFixed(2)}MB. Maximum total size is 200MB. Please upload fewer images at once.`
        },
        { status: 413 }
      );
    }

    // Check individual file sizes
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        errors.push(`${file.name} is too large (${(file.size / 1024 / 1024).toFixed(2)}MB). Maximum size is 50MB per file.`);
      }
    }

    if (errors.length === files.length) {
      return NextResponse.json(
        { 
          error: 'All files are too large',
          details: errors
        },
        { status: 413 }
      );
    }

    // Helper function to ensure DB connection before operations
    const ensureConnection = async () => {
      const readyState = mongoose.connection.readyState;
      // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
      if (readyState !== 1) {
        try {
          await connectDB();
          // Wait a bit for connection to stabilize
          let attempts = 0;
          while (mongoose.connection.readyState !== 1 && attempts < 10) {
            await new Promise(resolve => setTimeout(resolve, 100));
            attempts++;
          }
          if (mongoose.connection.readyState !== 1) {
            throw new Error('Database connection not established');
          }
        } catch (dbError: any) {
          throw new Error(`Database connection failed: ${dbError.message}`);
        }
      }
    };

    for (const file of files) {
      try {
        // Skip files that are too large
        if (file.size > MAX_FILE_SIZE) {
          errors.push(`Skipped ${file.name}: File too large (${(file.size / 1024 / 1024).toFixed(2)}MB)`);
          continue;
        }

        // Upload to Cloudinary first
        const result = await uploadImage(file, `portfolio/${galleryId}`) as any;

        if (!result || !result.public_id || !result.secure_url) {
          throw new Error(`Invalid response from Cloudinary for ${file.name}`);
        }

        // Ensure DB connection before saving
        await ensureConnection();

        // Generate optimized URLs
        const webpUrl = getOptimizedUrl(result.public_id, 'webp');
        const avifUrl = getOptimizedUrl(result.public_id, 'avif');
        const thumbnailUrl = getOptimizedUrl(result.public_id, 'webp', 400);

        // Create photo document
        const photo = new Photo({
          title: file.name.replace(/\.[^/.]+$/, ''),
          tags,
          category,
          galleryId: new mongoose.Types.ObjectId(galleryId),
          cloudinaryPublicId: result.public_id,
          cloudinaryUrl: result.secure_url,
          thumbnailUrl,
          webpUrl,
          avifUrl,
          isVisible: true,
        });

        // Save with connection check
        await ensureConnection();
        await photo.save();
        uploadedPhotos.push(photo);

        // Update gallery cover if it doesn't have one
        if (!gallery.coverImageUrl) {
          await ensureConnection();
          gallery.coverImageUrl = thumbnailUrl;
          await gallery.save();
        }
      } catch (error: any) {
        const errorMsg = `Error uploading ${file.name}: ${error.message || error}`;
        console.error(errorMsg, error);
        errors.push(errorMsg);
      }
    }

    if (uploadedPhotos.length === 0 && errors.length > 0) {
      return NextResponse.json({ 
        error: 'All uploads failed',
        details: errors
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      photos: uploadedPhotos,
      message: `Successfully uploaded ${uploadedPhotos.length} photo(s)`,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error: any) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to upload photos' },
      { status: 500 }
    );
  }
}

