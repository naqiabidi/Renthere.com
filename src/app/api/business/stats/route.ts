import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Business from '@/models/Business';
import Product from '@/models/Product';
import Booking from '@/models/Booking';
import dbConnect from '@/lib/db';

export async function GET(req: Request) {
  try {
    await dbConnect();
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    if (user.role.toLowerCase() !== 'business' && user.role.toLowerCase() !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden. Business role required.' }, { status: 403 });
    }

    const business = await Business.findOne({ ownerId: user._id });
    if (!business) {
      return NextResponse.json({ success: false, message: 'Business profile not found.' }, { status: 404 });
    }

    // Gathers product metrics
    const totalProducts = await Product.countDocuments({ businessId: business._id });
    const activeProducts = await Product.countDocuments({ businessId: business._id, status: 'active' });

    // Gathers bookings metrics
    const bookings = await Booking.find({ businessId: business._id });

    let totalRevenue = 0;
    let completedRentals = 0;
    let pendingBookings = 0;
    let activeBookings = 0;

    bookings.forEach((booking) => {
      // Calculate earnings from successful/completed payments
      if (booking.paymentStatus === 'paid') {
        totalRevenue += booking.subtotal;
      }

      if (booking.bookingStatus === 'completed') {
        completedRentals += 1;
      } else if (booking.bookingStatus === 'pending') {
        pendingBookings += 1;
      } else if (booking.bookingStatus === 'active') {
        activeBookings += 1;
      }
    });

    return NextResponse.json({
      success: true,
      data: {
        businessName: business.businessName,
        totalProducts,
        activeProducts,
        totalRevenue,
        completedRentals,
        pendingBookings,
        activeBookings,
        rating: business.rating,
        totalReviews: business.totalReviews,
      },
    });
  } catch (error) {
    console.error('Fetch business stats error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
