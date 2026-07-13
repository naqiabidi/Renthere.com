import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Booking from '@/models/Booking';
import Product from '@/models/Product';
import Notification from '@/models/Notification';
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

    const booking = await Booking.findById(id).populate('businessId', 'ownerId');
    if (!booking) {
      return NextResponse.json({ success: false, message: 'Booking not found' }, { status: 404 });
    }

    // Owner authorization guard
    const isOwner = (booking.businessId as any).ownerId.toString() === user._id.toString();
    const isAdmin = user.role.toLowerCase() === 'admin';

    if (!isOwner && !isAdmin) {
      return NextResponse.json({ success: false, message: 'Forbidden. Owner permissions required.' }, { status: 403 });
    }

    const body = await req.json();
    const { status } = body; // 'accepted', 'rejected', 'completed', 'active'

    if (!['accepted', 'rejected', 'completed', 'active'].includes(status)) {
      return NextResponse.json({ success: false, message: 'Invalid status transition' }, { status: 400 });
    }

    const prevStatus = booking.bookingStatus;
    booking.bookingStatus = status;

    // Side-effects of status change
    if (status === 'accepted' || status === 'active') {
      // Block dates on product calendar
      const product = await Product.findById(booking.productId);
      if (product) {
        const datesToBlock: Date[] = [];
        const current = new Date(booking.startDate);
        const end = new Date(booking.endDate);
        
        while (current <= end) {
          datesToBlock.push(new Date(current));
          current.setDate(current.getDate() + 1);
        }

        // Merge with existing blocked dates without duplicates
        const currentCalendarTimestamps = new Set(product.availabilityCalendar.map(d => d.getTime()));
        datesToBlock.forEach(d => {
          if (!currentCalendarTimestamps.has(d.getTime())) {
            product.availabilityCalendar.push(d);
          }
        });

        await product.save();
      }

      await Notification.create({
        userId: booking.customerId,
        title: 'Booking Approved',
        body: `Your booking request for booking #${booking._id} has been accepted.`,
        read: false,
      });
    } else if (status === 'rejected') {
      // Refund if payment was already made
      if (booking.paymentStatus === 'paid') {
        booking.paymentStatus = 'refunded';
      }

      await Notification.create({
        userId: booking.customerId,
        title: 'Booking Rejected',
        body: `Your booking request #${booking._id} was rejected by the owner.`,
        read: false,
      });
    } else if (status === 'completed') {
      await Notification.create({
        userId: booking.customerId,
        title: 'Booking Completed',
        body: `Thank you! Your rental booking #${booking._id} has been marked as Completed.`,
        read: false,
      });
    }

    await booking.save();

    return NextResponse.json({
      success: true,
      message: `Booking status updated to ${status} successfully.`,
      data: booking,
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
