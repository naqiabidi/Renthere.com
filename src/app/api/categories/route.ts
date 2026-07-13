import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import Category from '@/models/Category';
import dbConnect from '@/lib/db';

export async function GET() {
  try {
    await dbConnect();
    const categories = await Category.find({});
    return NextResponse.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error('Fetch categories error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const user = await getAuthUser(req);
    if (!user || user.role.toLowerCase() !== 'admin') {
      return NextResponse.json({ success: false, message: 'Unauthorized. Admin required.' }, { status: 401 });
    }

    const { name, icon } = await req.json();
    if (!name) {
      return NextResponse.json({ success: false, message: 'Category name is required' }, { status: 400 });
    }

    const category = await Category.create({ name, icon });
    return NextResponse.json({
      success: true,
      message: 'Category created successfully',
      data: category,
    }, { status: 201 });
  } catch (error: any) {
    console.error('Create category error:', error);
    return NextResponse.json({ success: false, message: error.message || 'Internal server error' }, { status: 500 });
  }
}
