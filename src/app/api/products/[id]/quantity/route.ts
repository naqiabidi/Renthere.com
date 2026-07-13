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
    const { quantity } = body;

    if (typeof quantity !== 'number' || quantity < 0) {
      return NextResponse.json({ success: false, message: 'Quantity must be a positive number' }, { status: 400 });
    }

    product.availableQuantity = quantity;
    await product.save();

    return NextResponse.json({
      success: true,
      message: 'Product quantity updated successfully',
      data: {
        id: product._id,
        availableQuantity: product.availableQuantity,
      },
    });
  } catch (error) {
    console.error('Update quantity error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
