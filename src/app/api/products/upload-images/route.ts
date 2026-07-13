import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { uploadToCloudinary } from '@/lib/cloudinary';
import dbConnect from '@/lib/db';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    if (user.role.toLowerCase() !== 'business' && user.role.toLowerCase() !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    // Parse form data
    const formData = await req.formData();
    const files = formData.getAll('images') as File[] || formData.getAll('files') as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ success: false, message: 'No image files provided' }, { status: 400 });
    }

    const uploadPromises = files.map(async (file) => {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      return uploadToCloudinary(buffer, 'renthere/products');
    });

    const urls = await Promise.all(uploadPromises);

    return NextResponse.json({
      success: true,
      message: 'Images uploaded successfully',
      data: {
        urls,
      },
    });
  } catch (error: any) {
    console.error('Upload product images error:', error);
    return NextResponse.json({ success: false, message: error.message || 'Image upload failed' }, { status: 500 });
  }
}
