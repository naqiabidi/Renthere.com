import { NextResponse } from 'next/server';
import crypto from 'crypto';
import dbConnect from '@/lib/db';
import Booking from '@/models/Booking';
import Product from '@/models/Product';
import Notification from '@/models/Notification';
import env from '@/lib/env';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();

    const { razorpayPaymentId, razorpayOrderId, razorpaySignature } = body;

    if (!razorpayOrderId || !razorpayPaymentId) {
      return NextResponse.json({ success: false, message: 'Payment details are missing' }, { status: 400 });
    }

    const booking = await Booking.findOne({ razorpayOrderId });
    if (!booking) {
      return NextResponse.json({ success: false, message: 'Associated booking not found' }, { status: 404 });
    }

    let isVerified = false;

    // Handle simulated test verification fallback
    if (razorpayOrderId.startsWith('order_simulated_') && razorpaySignature === 'simulated') {
      isVerified = true;
    } else {
      const key_secret = env.RAZORPAY_KEY_SECRET;
      if (!key_secret) {
        return NextResponse.json({ success: false, message: 'Razorpay secret config missing on server' }, { status: 500 });
      }

      // Generate expected signature
      const hash = crypto
        .createHmac('sha256', key_secret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest('hex');

      isVerified = hash === razorpaySignature;
    }

    if (!isVerified) {
      booking.paymentStatus = 'failed';
      await booking.save();

      return NextResponse.json({ success: false, message: 'Payment signature validation failed' }, { status: 400 });
    }

    // Update booking status
    booking.paymentStatus = 'paid';
    booking.razorpayPaymentId = razorpayPaymentId;
    
    // Automatically accept the booking and block dates upon successful payment
    booking.bookingStatus = 'accepted';
    await booking.save();

    // Block dates in Product calendar
    const product = await Product.findById(booking.productId);
    if (product) {
      const datesToBlock: Date[] = [];
      const current = new Date(booking.startDate);
      const end = new Date(booking.endDate);
      
      while (current <= end) {
        datesToBlock.push(new Date(current));
        current.setDate(current.getDate() + 1);
      }

      const currentCalendarTimestamps = new Set(product.availabilityCalendar.map(d => d.getTime()));
      datesToBlock.forEach(d => {
        if (!currentCalendarTimestamps.has(d.getTime())) {
          product.availabilityCalendar.push(d);
        }
      });

      await product.save();
    }

    // Notify renter
    await Notification.create({
      userId: booking.customerId,
      title: 'Payment Successful',
      body: `Your payment of ₹${booking.totalAmount} for booking #${booking._id} was successfully verified. The booking is confirmed.`,
      read: false,
    });

    return NextResponse.json({
      success: true,
      message: 'Payment verified and booking confirmed successfully',
      data: booking,
    });
  } catch (error: any) {
    console.error('Payment verification error:', error);
    return NextResponse.json({ success: false, message: error.message || 'Payment verification failed' }, { status: 500 });
  }
}
