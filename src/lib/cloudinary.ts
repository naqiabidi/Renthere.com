import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary from environment variables
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || '',
  api_key: process.env.CLOUDINARY_API_KEY || '',
  api_secret: process.env.CLOUDINARY_API_SECRET || '',
});

/**
 * Uploads a file buffer directly to Cloudinary.
 * Used by API routes handling multipart/form-data.
 */
export async function uploadToCloudinary(fileBuffer: Buffer, folder: string = 'renthere'): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
      // Mock upload for development/testing if Cloudinary credentials are not configured
      console.warn('Cloudinary credentials missing. Returning local mock URL.');
      return resolve(`/mock_uploads/${Date.now()}_image.png`);
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'auto' },
      (error, result) => {
        if (error) {
          console.error('Cloudinary upload stream error:', error);
          return reject(error);
        }
        if (!result) {
          return reject(new Error('Cloudinary upload stream returned empty result'));
        }
        resolve(result.secure_url);
      }
    );

    uploadStream.end(fileBuffer);
  });
}

export default cloudinary;
