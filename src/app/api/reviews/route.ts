import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Review from '@/models/Review';
import Product from '@/models/Product';
import Booking from '@/models/Booking';
import { reviewSchema } from '@/lib/validators';
import { updateProductAndBusinessRating } from '@/utils/ratings';
import dbConnect from '@/lib/db';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validation = reviewSchema.safeParse(body);
    if (!validation.success) {
      const errorMsg = validation.error.issues[0]?.message || 'Invalid input data';
      return NextResponse.json({ success: false, message: errorMsg }, { status: 400 });
    }

    const { productId, rating, review: reviewText } = validation.data;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
    }

    // 1. Transaction Check: Must have a completed or active booking
    const completedBooking = await Booking.findOne({
      customerId: user._id,
      productId: product._id,
      bookingStatus: { $in: ['active', 'completed'] },
    });

    if (!completedBooking) {
      return NextResponse.json({ success: false, message: 'You can only review products you have rented.' }, { status: 400 });
    }

    // 2. Duplicate Review Check
    const existingReview = await Review.findOne({ customerId: user._id, productId: product._id });
    if (existingReview) {
      return NextResponse.json({ success: false, message: 'You have already reviewed this product' }, { status: 400 });
    }

    // Create review
    const review = await Review.create({
      customerId: user._id,
      productId: product._id,
      rating,
      review: reviewText,
    });

    // Recompute product & business score averages
    await updateProductAndBusinessRating(productId);

    return NextResponse.json({
      success: true,
      message: 'Review submitted successfully',
      data: review,
    }, { status: 201 });
  } catch (error) {
    console.error('Submit review error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
