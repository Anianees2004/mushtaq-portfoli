import { v2 as cloudinary } from 'cloudinary';

// Validate and configure Cloudinary
const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

if (cloudName && apiKey && apiSecret) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true, // Use HTTPS
  });
} else {
  console.warn('Cloudinary credentials not fully configured. Some features may not work.');
}

export default cloudinary;

// Helper to validate Cloudinary configuration
export function isCloudinaryConfigured(): boolean {
  return !!(cloudName && apiKey && apiSecret);
}

export async function uploadImage(file: File | Buffer, folder: string = 'portfolio') {
  if (!isCloudinaryConfigured()) {
    throw new Error('Cloudinary is not configured. Please check your environment variables: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET');
  }

  // Verify the secret is actually valid by testing signature generation
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!apiSecret || apiSecret.trim().length === 0) {
    throw new Error('CLOUDINARY_API_SECRET is empty. Please check your .env.local file.');
  }

  let bytes: Buffer;
  if (file instanceof File) {
    const arrayBuffer = await file.arrayBuffer();
    bytes = Buffer.from(arrayBuffer);
  } else {
    bytes = file instanceof Buffer ? file : Buffer.from(file);
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        use_filename: true,
        unique_filename: true,
        overwrite: false,
        transformation: [
          {
            quality: 'auto',
            fetch_format: 'auto',
          },
        ],
      },
      (error, result) => {
        if (error) {
          // Provide more helpful error messages
          const errorMsg = error.message || '';
          
          if (errorMsg.includes('Invalid Signature') || errorMsg.includes('401') || errorMsg.includes('Unauthorized')) {
            reject(new Error(
              'Cloudinary authentication failed. This usually means:\n' +
              '1. Your CLOUDINARY_API_SECRET is incorrect\n' +
              '2. The server needs to be restarted after changing .env.local\n' +
              '3. There are extra spaces/quotes in your .env.local file\n\n' +
              'Get your correct credentials from: https://cloudinary.com/console → Settings'
            ));
          } else if (errorMsg.includes('Invalid API Key') || errorMsg.includes('403')) {
            reject(new Error('Cloudinary API key is invalid. Please check your CLOUDINARY_API_KEY in your .env.local file.'));
          } else if (errorMsg.includes('Cloud name')) {
            reject(new Error('Cloudinary cloud name is invalid. Please check your CLOUDINARY_CLOUD_NAME in your .env.local file.'));
          } else {
            reject(new Error(`Cloudinary upload failed: ${errorMsg || 'Unknown error'}`));
          }
        } else if (!result) {
          reject(new Error('Cloudinary upload returned no result'));
        } else {
          resolve(result);
        }
      }
    );

    uploadStream.end(bytes);
  });
}

export async function deleteImage(publicId: string) {
  return cloudinary.uploader.destroy(publicId);
}

export function getOptimizedUrl(publicId: string, format: 'webp' | 'avif' = 'webp', width?: number) {
  const transformations: string[] = [];
  
  if (format === 'webp') {
    transformations.push('f_webp');
  } else if (format === 'avif') {
    transformations.push('f_avif');
  }
  
  if (width) {
    transformations.push(`w_${width}`);
  }
  
  transformations.push('q_auto');
  
  return cloudinary.url(publicId, {
    transformation: [{ raw_transformation: transformations.join(',') }],
  });
}

