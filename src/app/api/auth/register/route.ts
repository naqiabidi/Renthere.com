import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { z } from 'zod';

const customerRegisterSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  mobileNumber: z.string().regex(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  rolePreference: z.literal('customer'),
});

const businessRegisterSchema = z.object({
  // Company details
  companyName: z.string().min(2, 'Company name is required'),
  companyEmail: z.string().email('Invalid email address').refine(
    (email) => {
      const domain = email.split('@')[1]?.toLowerCase();
      const forbiddenDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com', 'aol.com', 'zoho.com', 'protonmail.com', 'mail.com', 'yandex.com'];
      return domain ? !forbiddenDomains.includes(domain) : false;
    },
    { message: 'Please enter a valid business/corporate email domain (non-generic).' }
  ),
  companyPhone: z.string().min(10, 'Company phone number must be at least 10 digits'),
  gstNumber: z.string().regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/i, 'Please enter a valid 15-digit GSTIN (e.g., 09ABCDE1234F1Z5)'),
  businessRegistrationNumber: z.string().optional(),
  businessAddress: z.string().min(5, 'Business address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().regex(/^[0-9]{6}$/, 'Pincode must be exactly 6 digits'),

  // Contact Person details
  contactPersonName: z.string().min(2, 'Contact person name is required'),
  designation: z.enum(['Owner', 'Manager', 'Director', 'Operations Head']),
  contactPersonMobileNumber: z.string().regex(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits'),

  // Credentials
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  rolePreference: z.literal('business'),
});

const unifiedRegisterSchema = z.discriminatedUnion('rolePreference', [
  customerRegisterSchema,
  businessRegisterSchema,
]);

export async function POST(req: Request) {
  try {
    await dbConnect();

    const body = await req.json();
    
    // Validate request body based on role Preference
    const validation = unifiedRegisterSchema.safeParse(body);
    if (!validation.success) {
      const errorMsg = validation.error.issues[0]?.message || 'Invalid input data';
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const data = validation.data;
    const emailToUse = data.rolePreference === 'business' ? data.companyEmail : data.email;

    // Check if user already exists
    const existingUser = await User.findOne({ email: emailToUse.toLowerCase() });
    if (existingUser) {
      return NextResponse.json(
        { error: 'An account with this email already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 12);

    let user;
    if (data.rolePreference === 'customer') {
      user = await User.create({
        name: data.name,
        email: data.email.toLowerCase(),
        mobileNumber: data.mobileNumber,
        password: hashedPassword,
        rolePreference: 'customer',
        role: 'CUSTOMER',
        verificationStatus: 'Approved',
      });
    } else {
      user = await User.create({
        name: data.companyName, // Main name acts as company name for session
        email: data.companyEmail.toLowerCase(),
        password: hashedPassword,
        rolePreference: 'business',
        role: 'BUSINESS',
        
        companyName: data.companyName,
        companyEmail: data.companyEmail.toLowerCase(),
        companyPhone: data.companyPhone,
        gstNumber: data.gstNumber.toUpperCase(),
        businessRegistrationNumber: data.businessRegistrationNumber || '',
        businessAddress: data.businessAddress,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
        
        contactPersonName: data.contactPersonName,
        designation: data.designation,
        contactPersonMobileNumber: data.contactPersonMobileNumber,
        mobileNumber: data.contactPersonMobileNumber, // fallback mobile number
        
        verificationStatus: 'Pending',
      });
    }

    return NextResponse.json(
      { 
        message: 'Account created successfully', 
        user: { 
          id: user._id.toString(), 
          name: user.name, 
          email: user.email 
        } 
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Registration API Error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  }
}
