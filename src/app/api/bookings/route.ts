import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Booking from '@/models/Booking';
import Product from '@/models/Product';
import Business from '@/models/Business';
import Notification from '@/models/Notification';
import { bookingSchema } from '@/lib/validators';
import dbConnect from '@/lib/db';

// Get user booking history or business booking requests
export async function GET(req: Request) {
  try {
    await dbConnect();
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    let bookings;
    if (user.role.toLowerCase() === 'business') {
      const business = await Business.findOne({ ownerId: user._id });
      if (!business) {
        return NextResponse.json({ success: false, message: 'Business profile not found' }, { status: 404 });
      }
      bookings = await Booking.find({ businessId: business._id })
        .populate('productId', 'title images pricePerDay securityDeposit')
        .populate('customerId', 'name email phone')
        .sort({ createdAt: -1 });
    } else {
      // Customer
      bookings = await Booking.find({ customerId: user._id })
        .populate('productId', 'title images pricePerDay securityDeposit')
        .populate('businessId', 'businessName logo')
        .sort({ createdAt: -1 });
    }

    return NextResponse.json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    console.error('Fetch bookings error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// Book a product (create booking request)
export async function POST(req: Request) {
  try {
    await dbConnect();
    const user = await getAuthUser(req);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validation = bookingSchema.safeParse(body);
    if (!validation.success) {
      const errorMsg = validation.error.issues[0]?.message || 'Invalid input data';
      return NextResponse.json({ success: false, message: errorMsg }, { status: 400 });
    }

    const { productId, startDate, endDate } = validation.data;

    // Check product availability
    const product = await Product.findById(productId);
    if (!product) {
      return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
    }

    if (product.status !== 'active') {
      return NextResponse.json({ success: false, message: 'Product is currently not listed for rentals' }, { status: 400 });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start >= end) {
      return NextResponse.json({ success: false, message: 'End date must be after start date' }, { status: 400 });
    }

    // Calculate dates and days
    const totalDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    
    // Check if dates are blocked in availabilityCalendar
    const isDateBlocked = product.availabilityCalendar.some((blockedDate) => {
      const bd = new Date(blockedDate);
      return bd >= start && bd <= end;
    });

    if (isDateBlocked) {
      return NextResponse.json({ success: false, message: 'Product is unavailable on one or more selected dates' }, { status: 400 });
    }

    // Calculations
    const subtotal = product.pricePerDay * totalDays;
    const deposit = product.securityDeposit;
    const totalAmount = subtotal + deposit;

    // Create booking
    const booking = await Booking.create({
      customerId: user._id,
      productId: product._id,
      businessId: product.businessId,
      startDate: start,
      endDate: end,
      totalDays,
      subtotal,
      deposit,
      totalAmount,
      bookingStatus: 'pending',
      paymentStatus: 'pending',
    });

    // Notify Business Owner
    const business = await Business.findById(product.businessId);
    if (business) {
      await Notification.create({
        userId: business.ownerId,
        title: 'New Booking Request',
        body: `You have received a new booking request for "${product.title}" from ${user.name} for ${totalDays} days.`,
        read: false,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Booking request created successfully. Please complete the payment.',
      data: booking,
    }, { status: 201 });
  } catch (error) {
    console.error('Create booking error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
