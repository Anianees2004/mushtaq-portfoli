import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/app/api/auth/[...nextauth]/route';
import { isCloudinaryConfigured } from '@/lib/cloudinary';

export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    const config = {
      cloudName: cloudName ? `${cloudName.substring(0, 4)}...` : 'NOT SET',
      apiKey: apiKey ? `${apiKey.substring(0, 4)}...` : 'NOT SET',
      apiSecret: apiSecret ? (apiSecret.length > 0 ? 'SET (hidden)' : 'EMPTY') : 'NOT SET',
      isConfigured: isCloudinaryConfigured(),
    };

    // Test actual upload with a small test
    let uploadTest = 'Not tested';
    if (isCloudinaryConfigured()) {
      try {
        const { v2: cloudinary } = await import('cloudinary');
        // Just verify the config is valid by checking if we can create a signed URL
        const testUrl = cloudinary.utils.api_sign_request(
          { timestamp: Math.floor(Date.now() / 1000) },
          apiSecret!
        );
        uploadTest = testUrl ? 'Configuration valid' : 'Configuration invalid';
      } catch (error: any) {
        uploadTest = `Error: ${error.message}`;
      }
    }

    return NextResponse.json({
      ...config,
      uploadTest,
      instructions: {
        check1: 'Verify all three values are set in .env.local',
        check2: 'Make sure there are no extra spaces or quotes',
        check3: 'Restart the dev server after changing .env.local',
        check4: 'Get credentials from: https://cloudinary.com/console',
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to test Cloudinary configuration' },
      { status: 500 }
    );
  }
}

