import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Business from '@/models/Business';
import Product from '@/models/Product';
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

    const product = await Product.findById(id);
    if (!product) {
      return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
    }

    const business = await Business.findById(product.businessId);
    if (!business) {
      return NextResponse.json({ success: false, message: 'Associated business not found' }, { status: 404 });
    }

    // Owner authorization guard
    if (business.ownerId.toString() !== user._id.toString() && user.role.toLowerCase() !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json();
    const { status } = body;

    if (status !== 'active' && status !== 'inactive') {
      return NextResponse.json({ success: false, message: 'Status must be active or inactive' }, { status: 400 });
    }

    product.status = status;
    await product.save();

    return NextResponse.json({
      success: true,
      message: `Product listing has been ${status === 'active' ? 'enabled' : 'disabled'}`,
      data: {
        id: product._id,
        status: product.status,
      },
    });
  } catch (error) {
    console.error('Update status error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
