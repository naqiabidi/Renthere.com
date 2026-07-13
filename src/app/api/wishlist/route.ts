import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Wishlist from '@/models/Wishlist';
import Product from '@/models/Product';
import dbConnect from '@/lib/db';

// Get customer wishlist
export async function GET(req: Request) {
  try {
    await dbConnect();
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    let wishlist = await Wishlist.findOne({ customerId: user._id })
      .populate({
        path: 'productIds',
        populate: { path: 'businessId', select: 'businessName logo' },
      });

    if (!wishlist) {
      // Return empty list if no wishlist document exists yet
      wishlist = await Wishlist.create({ customerId: user._id, productIds: [] });
    }

    return NextResponse.json({
      success: true,
      data: wishlist.productIds,
    });
  } catch (error) {
    console.error('Fetch wishlist error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// Add a product to wishlist
export async function POST(req: Request) {
  try {
    await dbConnect();
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { productId } = body;

    if (!productId) {
      return NextResponse.json({ success: false, message: 'Product ID is required' }, { status: 400 });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
    }

    let wishlist = await Wishlist.findOne({ customerId: user._id });
    if (!wishlist) {
      wishlist = new Wishlist({ customerId: user._id, productIds: [] });
    }

    if (!wishlist.productIds.includes(product._id as any)) {
      wishlist.productIds.push(product._id as any);
      await wishlist.save();
    }

    return NextResponse.json({
      success: true,
      message: 'Product added to wishlist successfully',
      data: wishlist.productIds,
    });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// Remove a product from wishlist
export async function DELETE(req: Request) {
  try {
    await dbConnect();
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const productId = searchParams.get('productId');

    if (!productId) {
      return NextResponse.json({ success: false, message: 'Product ID is required' }, { status: 400 });
    }

    const wishlist = await Wishlist.findOne({ customerId: user._id });
    if (!wishlist) {
      return NextResponse.json({ success: false, message: 'Wishlist not found' }, { status: 404 });
    }

    wishlist.productIds = wishlist.productIds.filter(
      (id) => id.toString() !== productId
    );

    await wishlist.save();

    return NextResponse.json({
      success: true,
      message: 'Product removed from wishlist successfully',
      data: wishlist.productIds,
    });
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
