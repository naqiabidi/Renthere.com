import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Business from '@/models/Business';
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
      return NextResponse.json({ success: false, message: 'Forbidden. Business role required.' }, { status: 403 });
    }

    const business = await Business.findOne({ ownerId: user._id });
    if (!business) {
      return NextResponse.json({ success: false, message: 'Business profile not found.' }, { status: 404 });
    }

    // Parse multipart form data
    const formData = await req.formData();
    const file = formData.get('banner') as File || formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ success: false, message: 'No banner file provided' }, { status: 400 });
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Upload to Cloudinary
    const bannerUrl = await uploadToCloudinary(buffer, `renthere/business/${business._id}/banner`);

    // Update business banner
    business.banner = bannerUrl;
    await business.save();

    return NextResponse.json({
      success: true,
      message: 'Banner uploaded successfully',
      data: {
        banner: bannerUrl,
        business,
      },
    });
  } catch (error: any) {
    console.error('Upload banner error:', error);
    return NextResponse.json({ success: false, message: error.message || 'Banner upload failed' }, { status: 500 });
  }
}
