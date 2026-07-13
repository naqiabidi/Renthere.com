import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Business from '@/models/Business';
import Product from '@/models/Product';
import { productSchema } from '@/lib/validators';
import dbConnect from '@/lib/db';

// Get single product details
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;

    const product = await Product.findById(id)
      .populate('categoryId', 'name icon')
      .populate('businessId', 'businessName logo rating totalReviews address city state pincode');

    if (!product) {
      return NextResponse.json({ success: false, message: 'Product not found.' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error('Fetch product details error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// Edit an existing product listing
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
      return NextResponse.json({ success: false, message: 'Product listing not found.' }, { status: 404 });
    }

    const business = await Business.findById(product.businessId);
    if (!business) {
      return NextResponse.json({ success: false, message: 'Associated business not found.' }, { status: 404 });
    }

    // Owner authorization guard
    if (business.ownerId.toString() !== user._id.toString() && user.role.toLowerCase() !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden. Owner permissions required.' }, { status: 403 });
    }

    const body = await req.json();
    const validation = productSchema.partial().safeParse(body);
    if (!validation.success) {
      const errorMsg = validation.error.issues[0]?.message || 'Invalid input data';
      return NextResponse.json({ success: false, message: errorMsg }, { status: 400 });
    }

    // Apply updates
    Object.assign(product, validation.data);
    if (body.images) product.images = body.images;

    await product.save();

    return NextResponse.json({
      success: true,
      message: 'Product updated successfully',
      data: product,
    });
  } catch (error) {
    console.error('Update product error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// Delete a product listing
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

    const product = await Product.findById(id);
    if (!product) {
      return NextResponse.json({ success: false, message: 'Product listing not found.' }, { status: 404 });
    }

    const business = await Business.findById(product.businessId);
    if (!business) {
      return NextResponse.json({ success: false, message: 'Associated business not found.' }, { status: 404 });
    }

    // Owner authorization guard
    if (business.ownerId.toString() !== user._id.toString() && user.role.toLowerCase() !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden. Owner permissions required.' }, { status: 403 });
    }

    await Product.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: 'Product listing deleted successfully',
    });
  } catch (error) {
    console.error('Delete product error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
