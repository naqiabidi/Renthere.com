import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Business from '@/models/Business';
import { businessSchema } from '@/lib/validators';
import dbConnect from '@/lib/db';

// Retrieve logged-in user's business details
export async function GET(req: Request) {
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

    return NextResponse.json({
      success: true,
      data: business,
    });
  } catch (error) {
    console.error('Fetch business profile error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// Create a new business profile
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

    // Check if business profile already exists
    const existingBusiness = await Business.findOne({ ownerId: user._id });
    if (existingBusiness) {
      return NextResponse.json({ success: false, message: 'Business profile already exists.' }, { status: 409 });
    }

    const body = await req.json();
    const validation = businessSchema.safeParse(body);
    if (!validation.success) {
      const errorMsg = validation.error.issues[0]?.message || 'Invalid input data';
      return NextResponse.json({ success: false, message: errorMsg }, { status: 400 });
    }

    const business = await Business.create({
      ownerId: user._id,
      ...validation.data,
      rating: 0,
      totalReviews: 0,
    });

    return NextResponse.json({
      success: true,
      message: 'Business profile created successfully',
      data: business,
    }, { status: 201 });
  } catch (error) {
    console.error('Create business profile error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
