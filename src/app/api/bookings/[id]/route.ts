import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Booking from '@/models/Booking';
import Business from '@/models/Business';
import Notification from '@/models/Notification';
import dbConnect from '@/lib/db';

// Retrieve single booking details
export async function GET(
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

    const booking = await Booking.findById(id)
      .populate('productId', 'title images pricePerDay securityDeposit')
      .populate('customerId', 'name email phone')
      .populate('businessId', 'businessName ownerId logo');

    if (!booking) {
      return NextResponse.json({ success: false, message: 'Booking not found.' }, { status: 404 });
    }

    // Auth check: Customer, Owner or Admin
    const isCustomer = booking.customerId._id.toString() === user._id.toString();
    const isOwner = (booking.businessId as any).ownerId.toString() === user._id.toString();
    const isAdmin = user.role.toLowerCase() === 'admin';

    if (!isCustomer && !isOwner && !isAdmin) {
      return NextResponse.json({ success: false, message: 'Forbidden. Access denied.' }, { status: 403 });
    }

    return NextResponse.json({
      success: true,
      data: booking,
    });
  } catch (error) {
    console.error('Fetch booking details error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// Cancel booking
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

    const booking = await Booking.findById(id).populate('businessId', 'ownerId businessName');
    if (!booking) {
      return NextResponse.json({ success: false, message: 'Booking not found' }, { status: 404 });
    }

    // Auth check: Only customer, associated business owner, or admin can cancel
    const isCustomer = booking.customerId.toString() === user._id.toString();
    const isOwner = (booking.businessId as any).ownerId.toString() === user._id.toString();
    const isAdmin = user.role.toLowerCase() === 'admin';

    if (!isCustomer && !isOwner && !isAdmin) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    if (booking.bookingStatus === 'cancelled') {
      return NextResponse.json({ success: false, message: 'Booking is already cancelled' }, { status: 400 });
    }

    if (booking.bookingStatus === 'completed' || booking.bookingStatus === 'active') {
      return NextResponse.json({ success: false, message: 'Cannot cancel active or completed bookings' }, { status: 400 });
    }

    booking.bookingStatus = 'cancelled';
    
    // Refund flow: Prepare payment for refund if already paid
    if (booking.paymentStatus === 'paid') {
      booking.paymentStatus = 'refunded';
      // Here you would integrate Razorpay refund API in production
    }

    await booking.save();

    // Send notifications
    if (isCustomer) {
      // Notify business owner
      await Notification.create({
        userId: (booking.businessId as any).ownerId,
        title: 'Booking Cancelled',
        body: `Renter has cancelled the booking request for order #${booking._id}.`,
        read: false,
      });
    } else {
      // Notify customer
      await Notification.create({
        userId: booking.customerId,
        title: 'Booking Cancelled',
        body: `The business owner of "${(booking.businessId as any).businessName}" has cancelled your booking #${booking._id}.`,
        read: false,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: booking,
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
