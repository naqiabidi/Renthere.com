import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import Business from '@/models/Business';
import { unifiedRegisterSchema } from '@/lib/validators';
import { signToken } from '@/lib/jwt';
import { sendEmail } from '@/utils/mailer';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();

    // Validate body using Zod schema
    const validation = unifiedRegisterSchema.safeParse(body);
    if (!validation.success) {
      const errorMsg = validation.error.issues[0]?.message || 'Invalid input data';
      return NextResponse.json({ success: false, message: errorMsg }, { status: 400 });
    }

    const data = validation.data;
    const emailToUse = data.rolePreference === 'business' ? data.companyEmail : data.email;

    // Check if user already exists
    const existingUser = await User.findOne({ email: emailToUse.toLowerCase() });
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: 'An account with this email already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 12);

    // Generate email verification token
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationTokenExpire = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    let user;
    const userRole = data.rolePreference === 'business' ? 'business' : 'customer';

    if (data.rolePreference === 'customer') {
      user = await User.create({
        name: data.name,
        email: data.email.toLowerCase(),
        phone: data.mobileNumber,
        password: hashedPassword,
        role: userRole,
        isVerified: false,
        verificationToken,
        verificationTokenExpire,
      });
    } else {
      user = await User.create({
        name: data.companyName,
        email: data.companyEmail.toLowerCase(),
        phone: data.companyPhone,
        password: hashedPassword,
        role: userRole,
        isVerified: false,
        verificationToken,
        verificationTokenExpire,
      });

      // Automatically create a associated Business record
      await Business.create({
        ownerId: user._id,
        businessName: data.companyName,
        description: `B2B Enterprise registered by ${data.contactPersonName} (${data.designation})`,
        gstNumber: data.gstNumber.toUpperCase(),
        address: data.businessAddress,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
        rating: 0,
        totalReviews: 0,
      });
    }

    // Send verification email
    const appUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const verifyLink = `${appUrl}/api/auth/verify-email?token=${verificationToken}`;
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
        <h2>Welcome to RentHere!</h2>
        <p>Hi ${user.name},</p>
        <p>Thank you for registering. Please verify your email account by clicking the link below:</p>
        <p style="margin: 24px 0;">
          <a href="${verifyLink}" style="background-color: #3b82f6; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">Verify Email Address</a>
        </p>
        <p>This verification link is valid for 24 hours.</p>
        <p>Best regards,<br/>The RentHere Team</p>
      </div>
    `;

    await sendEmail({
      to: user.email,
      subject: 'Verify your RentHere email address',
      html: emailHtml,
    });

    // Create session JWT token
    const token = await signToken({ id: user._id.toString(), role: user.role });

    const response = NextResponse.json(
      {
        success: true,
        message: 'Registration successful! Verification email sent.',
        data: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );

    // Set HttpOnly secure cookie
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/',
    });

    return response;
  } catch (error: any) {
    console.error('Registration API Error:', error);
    return NextResponse.json(
      { success: false, message: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  }
}
