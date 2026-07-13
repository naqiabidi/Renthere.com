import { NextResponse } from 'next/server';
import crypto from 'crypto';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { forgotPasswordSchema } from '@/lib/validators';
import { sendEmail } from '@/utils/mailer';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();

    // Validate email inputs
    const validation = forgotPasswordSchema.safeParse(body);
    if (!validation.success) {
      const errorMsg = validation.error.issues[0]?.message || 'Invalid email address';
      return NextResponse.json({ success: false, message: errorMsg }, { status: 400 });
    }

    const { email } = validation.data;

    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      // Return 200 even if user doesn't exist for user enumeration security
      return NextResponse.json({
        success: true,
        message: 'If that email is registered, a password reset link has been sent.',
      });
    }

    // Create reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenExpire = new Date(Date.now() + 1 * 60 * 60 * 1000); // 1 hour

    // Save tokens on user object
    user.resetPasswordToken = resetToken;
    user.resetPasswordTokenExpire = resetTokenExpire;
    await user.save();

    // Send reset email
    const appUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const resetLink = `${appUrl}/auth/reset-password?token=${resetToken}`;
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
        <h2>Password Reset Request</h2>
        <p>Hi ${user.name},</p>
        <p>We received a request to reset your RentHere account password. Click the button below to set a new password:</p>
        <p style="margin: 24px 0;">
          <a href="${resetLink}" style="background-color: #3b82f6; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">Reset Password</a>
        </p>
        <p>This reset link is valid for 1 hour. If you did not request a password reset, please ignore this email.</p>
        <p>Best regards,<br/>The RentHere Team</p>
      </div>
    `;

    await sendEmail({
      to: user.email,
      subject: 'RentHere Password Reset Request',
      html: emailHtml,
    });

    return NextResponse.json({
      success: true,
      message: 'If that email is registered, a password reset link has been sent.',
    });
  } catch (error) {
    console.error('Forgot password API error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
