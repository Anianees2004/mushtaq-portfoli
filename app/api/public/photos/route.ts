import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import mongoose from 'mongoose';
import Photo from '@/lib/models/Photo';
import Gallery from '@/lib/models/Gallery';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const galleryId = searchParams.get('galleryId');
    const category = searchParams.get('category');
    const limit = parseInt(searchParams.get('limit') || '50');
    const page = parseInt(searchParams.get('page') || '1');

    // Ensure database is connected before querying
    try {
      await connectDB();
      // Wait a bit to ensure connection is stable
      if (mongoose.connection.readyState !== 1) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    } catch (dbError: any) {
      console.error('Database connection error:', dbError);
      // Return empty results instead of crashing
      return NextResponse.json({
        photos: [],
        pagination: {
          page,
          limit,
          total: 0,
          pages: 0,
        },
        error: 'Database connection failed. Please check your MongoDB connection settings.',
      });
    }

    try {
      // First, get all public gallery IDs with timeout
      const publicGalleries = await Promise.race([
        Gallery.find({ isPublic: true }).select('_id').maxTimeMS(2000),
        new Promise<never>((_, reject) => 
          setTimeout(() => reject(new Error('Query timeout')), 2000)
        )
      ]);
      const publicGalleryIds = publicGalleries.map((g: any) => g._id);

      if (publicGalleryIds.length === 0) {
        return NextResponse.json({
          photos: [],
          pagination: {
            page,
            limit,
            total: 0,
            pages: 0,
          },
        });
      }

      const query: any = { 
        isVisible: true,
        galleryId: { $in: publicGalleryIds }
      };
      
      if (galleryId) {
        // Verify the specific gallery is public
        const gallery = await Promise.race([
          Gallery.findOne({ _id: galleryId, isPublic: true }).maxTimeMS(2000),
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 2000))
        ]);
        if (!gallery) {
          return NextResponse.json({ error: 'Gallery not found' }, { status: 404 });
        }
        query.galleryId = galleryId;
      }
      
      if (category) {
        query.category = category;
      }

      const skip = (page - 1) * limit;
      const photos = await Promise.race([
        Photo.find(query)
          .sort({ createdAt: -1 })
          .limit(limit)
          .skip(skip)
          .select('-cloudinaryPublicId')
          .maxTimeMS(2000),
        new Promise<never>((_, reject) => 
          setTimeout(() => reject(new Error('Query timeout')), 2000)
        )
      ]);

      const total = await Promise.race([
        Photo.countDocuments(query).maxTimeMS(2000),
        new Promise<number>((resolve) => setTimeout(() => resolve(0), 2000))
      ]);

      return NextResponse.json({
        photos,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (queryError: any) {
      console.error('Query error:', queryError);
      return NextResponse.json({
        photos: [],
        pagination: {
          page,
          limit,
          total: 0,
          pages: 0,
        },
        error: 'Failed to fetch photos. Please try again later.',
      });
    }
  } catch (error: any) {
    console.error('Error fetching public photos:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch photos' },
      { status: 500 }
    );
  }
}

