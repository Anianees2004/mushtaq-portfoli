import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/app/api/auth/[...nextauth]/route';
import connectDB from '@/lib/mongodb';
import ClientGallery from '@/lib/models/ClientGallery';
import bcrypt from 'bcryptjs';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');
    const password = searchParams.get('password');

    await connectDB();

    if (slug) {
      const gallery = await ClientGallery.findOne({ slug }).populate('photos');

      if (!gallery) {
        return NextResponse.json({ error: 'Gallery not found' }, { status: 404 });
      }

      // If password provided, verify it
      if (password) {
        const isValid = await bcrypt.compare(password, gallery.password);
        if (!isValid) {
          return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
        }
        return NextResponse.json({ gallery, authenticated: true });
      }

      // Return without photos if not authenticated
      return NextResponse.json({
        gallery: {
          _id: gallery._id,
          name: gallery.name,
          slug: gallery.slug,
          description: gallery.description,
          requiresPassword: true,
        },
        authenticated: false,
      });
    }

    // Admin endpoint - requires auth
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const galleries = await ClientGallery.find().populate('photos').sort({ createdAt: -1 });
    return NextResponse.json({ galleries });
  } catch (error: any) {
    console.error('Error fetching client gallery:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch gallery' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, slug, password, description, clientName, clientEmail, allowDownload, allowFavorites, photoIds } = body;

    if (!name || !slug || !password) {
      return NextResponse.json(
        { error: 'Name, slug, and password are required' },
        { status: 400 }
      );
    }

    await connectDB();

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const gallery = new ClientGallery({
      name,
      slug: slug.toLowerCase().replace(/\s+/g, '-'),
      password: hashedPassword,
      description,
      clientName,
      clientEmail,
      allowDownload: allowDownload !== undefined ? allowDownload : true,
      allowFavorites: allowFavorites !== undefined ? allowFavorites : true,
      photos: photoIds || [],
    });

    await gallery.save();

    return NextResponse.json({ success: true, gallery });
  } catch (error: any) {
    console.error('Error creating client gallery:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create client gallery' },
      { status: 500 }
    );
  }
}

