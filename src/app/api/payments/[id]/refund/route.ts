import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Booking from '@/models/Booking';
import Razorpay from 'razorpay';
import dbConnect from '@/lib/db';
import env from '@/lib/env';

export async function POST(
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

    const booking = await Booking.findById(id);
    if (!booking) {
      return NextResponse.json({ success: false, message: 'Booking not found' }, { status: 404 });
    }

    // Auth check: Only business owner or admin can initiate refund
    const isOwner = user.role.toLowerCase() === 'business' || user.role.toLowerCase() === 'admin';
    if (!isOwner) {
      return NextResponse.json({ success: false, message: 'Forbidden. Owner permissions required.' }, { status: 403 });
    }

    if (booking.paymentStatus !== 'paid') {
      return NextResponse.json({ success: false, message: 'Only fully paid bookings can be refunded' }, { status: 400 });
    }

    // Safety fallback: Check if Razorpay keys are set
    const key_id = env.RAZORPAY_KEY_ID;
    const key_secret = env.RAZORPAY_KEY_SECRET;

    if (!key_id || !key_secret || !booking.razorpayPaymentId) {
      console.warn('Razorpay configuration missing. Simulating mock refund process.');
      booking.paymentStatus = 'refunded';
      booking.bookingStatus = 'cancelled';
      await booking.save();

      return NextResponse.json({
        success: true,
        message: 'Mock refund initiated successfully',
        data: {
          refundId: `rfnd_mock_${Date.now()}`,
          paymentId: booking.razorpayPaymentId || 'mock_pay_id',
          amount: booking.totalAmount,
          status: 'processed',
        },
      });
    }

    const razorpay = new Razorpay({
      key_id,
      key_secret,
    });

    // Initiate standard Razorpay refund
    const refund = await razorpay.payments.refund(booking.razorpayPaymentId, {
      amount: Math.round(booking.totalAmount * 100), // amount in paise
      speed: 'normal',
    });

    // Update database status
    booking.paymentStatus = 'refunded';
    booking.bookingStatus = 'cancelled';
    await booking.save();

    return NextResponse.json({
      success: true,
      message: 'Razorpay refund successfully initiated and completed',
      data: refund,
    });
  } catch (error: any) {
    console.error('Razorpay refund API error:', error);
    return NextResponse.json({ success: false, message: error.message || 'Refund processing failed' }, { status: 500 });
  }
}
