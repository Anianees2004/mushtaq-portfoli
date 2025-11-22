import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/app/api/auth/[...nextauth]/route';
import connectDB from '@/lib/mongodb';
import Gallery from '@/lib/models/Gallery';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const isPublic = searchParams.get('isPublic');
    const category = searchParams.get('category');
    const isFeatured = searchParams.get('isFeatured');

    await connectDB();

    const query: any = {};
    if (isPublic !== null) query.isPublic = isPublic === 'true';
    if (category) query.category = category;
    if (isFeatured !== null) query.isFeatured = isFeatured === 'true';

    const galleries = await Gallery.find(query).sort({ sortOrder: 1, createdAt: -1 });

    return NextResponse.json({ galleries });
  } catch (error: any) {
    console.error('Error fetching galleries:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch galleries' },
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
    const { name, description, category, isPublic, isFeatured } = body;

    if (!name || !category) {
      return NextResponse.json(
        { error: 'Name and category are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const gallery = new Gallery({
      name,
      description,
      category,
      isPublic: isPublic !== undefined ? isPublic : true,
      isFeatured: isFeatured !== undefined ? isFeatured : false,
    });

    await gallery.save();

    return NextResponse.json({ success: true, gallery });
  } catch (error: any) {
    console.error('Error creating gallery:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create gallery' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: 'Gallery ID is required' }, { status: 400 });
    }

    await connectDB();

    const gallery = await Gallery.findByIdAndUpdate(id, updates, { new: true });

    if (!gallery) {
      return NextResponse.json({ error: 'Gallery not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, gallery });
  } catch (error: any) {
    console.error('Error updating gallery:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update gallery' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Gallery ID is required' }, { status: 400 });
    }

    await connectDB();

    const gallery = await Gallery.findByIdAndDelete(id);

    if (!gallery) {
      return NextResponse.json({ error: 'Gallery not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Gallery deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting gallery:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to delete gallery' },
      { status: 500 }
    );
  }
}

