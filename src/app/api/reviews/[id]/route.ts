import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Review from '@/models/Review';
import { updateProductAndBusinessRating } from '@/utils/ratings';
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

    const review = await Review.findById(id);
    if (!review) {
      return NextResponse.json({ success: false, message: 'Review not found' }, { status: 404 });
    }

    // Auth check: only reviewer can edit
    if (review.customerId.toString() !== user._id.toString() && user.role.toLowerCase() !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden. Author permissions required.' }, { status: 403 });
    }

    const body = await req.json();
    const { rating, review: reviewText } = body;

    if (rating !== undefined) {
      if (typeof rating !== 'number' || rating < 1 || rating > 5) {
        return NextResponse.json({ success: false, message: 'Rating must be an integer between 1 and 5' }, { status: 400 });
      }
      review.rating = rating;
    }

    if (reviewText !== undefined) {
      if (typeof reviewText !== 'string' || reviewText.trim().length < 3) {
        return NextResponse.json({ success: false, message: 'Review comment must be at least 3 characters' }, { status: 400 });
      }
      review.review = reviewText;
    }

    await review.save();

    // Recalculate averages
    await updateProductAndBusinessRating(review.productId.toString());

    return NextResponse.json({
      success: true,
      message: 'Review updated successfully',
      data: review,
    });
  } catch (error) {
    console.error('Update review error:', error);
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

    const review = await Review.findById(id);
    if (!review) {
      return NextResponse.json({ success: false, message: 'Review not found' }, { status: 404 });
    }

    // Auth check: only reviewer or admin can delete
    if (review.customerId.toString() !== user._id.toString() && user.role.toLowerCase() !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    const productId = review.productId.toString();
    await Review.findByIdAndDelete(id);

    // Recalculate averages
    await updateProductAndBusinessRating(productId);

    return NextResponse.json({
      success: true,
      message: 'Review deleted successfully',
    });
  } catch (error) {
    console.error('Delete review error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
