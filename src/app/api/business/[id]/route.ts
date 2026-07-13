import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Business from '@/models/Business';
import { businessSchema } from '@/lib/validators';
import dbConnect from '@/lib/db';

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const business = await Business.findById(id);
    if (!business) {
      return NextResponse.json({ success: false, message: 'Business profile not found.' }, { status: 404 });
    }

    // Authorization check: Only owner or admin can update
    if (business.ownerId.toString() !== user._id.toString() && user.role.toLowerCase() !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json();
    const validation = businessSchema.partial().safeParse(body);
    if (!validation.success) {
      const errorMsg = validation.error.issues[0]?.message || 'Invalid input data';
      return NextResponse.json({ success: false, message: errorMsg }, { status: 400 });
    }

    // Apply updates
    Object.assign(business, validation.data);
    await business.save();

    return NextResponse.json({
      success: true,
      message: 'Business profile updated successfully',
      data: business,
    });
  } catch (error) {
    console.error('Update business profile error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const business = await Business.findById(id);
    if (!business) {
      return NextResponse.json({ success: false, message: 'Business profile not found.' }, { status: 404 });
    }

    // Authorization check: Only owner or admin can delete
    if (business.ownerId.toString() !== user._id.toString() && user.role.toLowerCase() !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await Business.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: 'Business profile deleted successfully',
    });
  } catch (error) {
    console.error('Delete business profile error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
