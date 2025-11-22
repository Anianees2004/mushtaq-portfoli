import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

export async function POST(request: NextRequest) {
  try {
    // Check if admin user already exists
    try {
      await connectDB();
      // Verify connection is actually established
      if (mongoose.connection.readyState !== 1) {
        throw new Error('Database connection not established');
      }
    } catch (dbError: any) {
      console.error('Database connection error:', dbError);
      return NextResponse.json(
        { 
          error: 'Cannot connect to database. Please check your MongoDB connection settings and ensure your IP is whitelisted in MongoDB Atlas.',
          details: dbError.message
        },
        { status: 503 }
      );
    }

    const existingUser = await User.findOne();

    if (existingUser) {
      return NextResponse.json(
        { error: 'Admin user already exists' },
        { status: 400 }
      );
    }

    const { email, password, name } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create admin user
    const user = new User({
      email,
      password: hashedPassword,
      name: name || 'Admin',
    });

    await user.save();

    return NextResponse.json({
      success: true,
      message: 'Admin user created successfully',
    });
  } catch (error: any) {
    console.error('Setup error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to setup admin user' },
      { status: 500 }
    );
  }
}

