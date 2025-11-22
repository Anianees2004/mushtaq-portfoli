import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import mongoose from 'mongoose';
import Gallery from '@/lib/models/Gallery';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');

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
        galleries: [],
        error: 'Database connection failed. Please check your MongoDB connection settings.',
      });
    }

    const query: any = { isPublic: true };
    
    if (category) {
      query.category = category;
    }
    
    if (featured === 'true') {
      query.isFeatured = true;
    }

    try {
      const galleries = await Promise.race([
        Gallery.find(query)
          .sort({ sortOrder: 1, createdAt: -1 })
          .select('-__v')
          .maxTimeMS(2000),
        new Promise<never>((_, reject) => 
          setTimeout(() => reject(new Error('Query timeout')), 2000)
        )
      ]);

      return NextResponse.json({ galleries });
    } catch (queryError: any) {
      console.error('Query error:', queryError);
      return NextResponse.json({
        galleries: [],
        error: 'Failed to fetch galleries. Please try again later.',
      });
    }
  } catch (error: any) {
    console.error('Error fetching public galleries:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch galleries' },
      { status: 500 }
    );
  }
}

