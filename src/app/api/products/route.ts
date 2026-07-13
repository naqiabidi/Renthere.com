import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Business from '@/models/Business';
import Product from '@/models/Product';
import Category from '@/models/Category';
import { productSchema } from '@/lib/validators';
import dbConnect from '@/lib/db';

// Get and search products
export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);

    // Pagination query parameters
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '10', 10);
    const skip = (page - 1) * limit;

    // Filter parameters
    const query: Record<string, any> = { status: 'active' };

    // Keyword Search
    const search = searchParams.get('search');
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Category Filter (Can be Category ID or Category Name)
    const categoryQuery = searchParams.get('category');
    if (categoryQuery) {
      // Find category first if the query is a name
      const category = await Category.findOne({
        $or: [
          { name: { $regex: `^${categoryQuery}$`, $options: 'i' } },
          { _id: categoryQuery.match(/^[0-9a-fA-F]{24}$/) ? categoryQuery : null },
        ].filter(Boolean),
      });
      if (category) {
        query.categoryId = category._id;
      } else {
        // If not found, return empty results
        return NextResponse.json({
          success: true,
          data: [],
          pagination: { page, limit, total: 0, totalPages: 0 },
        });
      }
    }

    // City Filter
    const city = searchParams.get('city');
    if (city) {
      query.city = { $regex: `^${city}$`, $options: 'i' };
    }

    // Price Filter
    const minPrice = parseFloat(searchParams.get('minPrice') || '0');
    const maxPrice = parseFloat(searchParams.get('maxPrice') || '99999999');
    query.pricePerDay = { $gte: minPrice, $lte: maxPrice };

    // Rating Filter
    const minRating = parseFloat(searchParams.get('minRating') || '0');
    if (minRating > 0) {
      query.rating = { $gte: minRating };
    }

    // Availability Calendar Dates Check
    const startDateStr = searchParams.get('startDate');
    const endDateStr = searchParams.get('endDate');
    if (startDateStr && endDateStr) {
      const start = new Date(startDateStr);
      const end = new Date(endDateStr);

      if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
        // Get all dates within range
        const datesToCheck: Date[] = [];
        const current = new Date(start);
        while (current <= end) {
          datesToCheck.push(new Date(current));
          current.setDate(current.getDate() + 1);
        }

        // Exclude products that have any blocked dates in the user's selected range
        query.availabilityCalendar = {
          $nin: datesToCheck,
        };
      }
    }

    // Sorting parameters
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    const sort: Record<string, any> = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Fetch products
    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .populate('categoryId', 'name icon')
      .populate('businessId', 'businessName logo')
      .sort(sort)
      .skip(skip)
      .limit(limit);

    return NextResponse.json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Fetch products error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// Create a new product listing
export async function POST(req: Request) {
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
      return NextResponse.json(
        { success: false, message: 'Please create a business profile before listing products.' },
        { status: 400 }
      );
    }

    const body = await req.json();
    const validation = productSchema.safeParse(body);
    if (!validation.success) {
      const errorMsg = validation.error.issues[0]?.message || 'Invalid input data';
      return NextResponse.json({ success: false, message: errorMsg }, { status: 400 });
    }

    const product = await Product.create({
      businessId: business._id,
      ...validation.data,
      images: body.images || [],
      availabilityCalendar: [],
      rating: 0,
      totalReviews: 0,
      status: 'active',
    });

    return NextResponse.json({
      success: true,
      message: 'Product listing created successfully',
      data: product,
    }, { status: 201 });
  } catch (error) {
    console.error('Create product listing error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
