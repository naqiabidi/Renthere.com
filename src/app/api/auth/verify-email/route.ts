import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Verification token is required' },
        { status: 400 }
      );
    }

    // Find user with active token and check expiration
    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpire: { $gt: new Date() },
    });

    if (!user) {
      return NextResponse.redirect(new URL('/auth/login?verified=error', req.url));
    }

    // Set user verified and clear tokens
    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpire = undefined;
    await user.save();

    // Redirect to login page with success flag
    return NextResponse.redirect(new URL('/auth/login?verified=success', req.url));
  } catch (error) {
    console.error('Verify email API error:', error);
    return NextResponse.redirect(new URL('/auth/login?verified=error', req.url));
  }
}
