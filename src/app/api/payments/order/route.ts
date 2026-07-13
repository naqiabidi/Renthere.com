import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Booking from '@/models/Booking';
import Razorpay from 'razorpay';
import dbConnect from '@/lib/db';
import env from '@/lib/env';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { bookingId } = body;

    if (!bookingId) {
      return NextResponse.json({ success: false, message: 'Booking ID is required' }, { status: 400 });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return NextResponse.json({ success: false, message: 'Booking not found' }, { status: 404 });
    }

    // Auth check: booking must belong to requesting customer
    if (booking.customerId.toString() !== user._id.toString() && user.role.toLowerCase() !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden. Renter match required.' }, { status: 403 });
    }

    // Safety fallback: Check if Razorpay keys are set
    const key_id = env.RAZORPAY_KEY_ID;
    const key_secret = env.RAZORPAY_KEY_SECRET;

    if (!key_id || !key_secret) {
      console.warn('Razorpay credentials missing. Generating simulated order.');
      const mockOrderId = `order_simulated_${Date.now()}`;
      booking.razorpayOrderId = mockOrderId;
      await booking.save();

      return NextResponse.json({
        success: true,
        message: 'Mock Razorpay order generated successfully',
        data: {
          id: mockOrderId,
          amount: Math.round(booking.totalAmount * 100),
          currency: 'INR',
          receipt: booking._id.toString(),
          mock: true,
        },
      });
    }

    const razorpay = new Razorpay({
      key_id,
      key_secret,
    });

    const options = {
      amount: Math.round(booking.totalAmount * 100), // amount in paise
      currency: 'INR',
      receipt: booking._id.toString(),
    };

    const order = await razorpay.orders.create(options);

    // Save order ID to the booking document
    booking.razorpayOrderId = order.id;
    await booking.save();

    return NextResponse.json({
      success: true,
      message: 'Razorpay order created successfully',
      data: order,
    });
  } catch (error: any) {
    console.error('Razorpay order creation error:', error);
    return NextResponse.json({ success: false, message: error.message || 'Payment initiation failed' }, { status: 500 });
  }
}
