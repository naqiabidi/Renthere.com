import { z } from 'zod';

// Customer Validation Schema
export const customerRegisterSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  mobileNumber: z.string().regex(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  rolePreference: z.literal('customer'),
});

// Business Validation Schema
export const businessRegisterSchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  companyEmail: z.string().email('Invalid email address'),
  companyPhone: z.string().regex(/^[0-9]{10}$/, 'Company phone must be exactly 10 digits'),
  gstNumber: z.string().regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/i, 'Please enter a valid 15-digit GSTIN'),
  businessRegistrationNumber: z.string().optional(),
  businessAddress: z.string().min(5, 'Business address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().regex(/^[0-9]{6}$/, 'Pincode must be exactly 6 digits'),
  contactPersonName: z.string().min(2, 'Contact person name is required'),
  designation: z.enum(['Owner', 'Manager', 'Director', 'Operations Head']),
  contactPersonMobileNumber: z.string().regex(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  rolePreference: z.literal('business'),
});

// Unified Register Schema (Discriminated Union)
export const unifiedRegisterSchema = z.discriminatedUnion('rolePreference', [
  customerRegisterSchema,
  businessRegisterSchema,
]);

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Token is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const changePasswordSchema = z.object({
  oldPassword: z.string().min(1, 'Old password is required'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters'),
});

export const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().optional(),
  profileImage: z.string().optional(),
});

// Business Profile Schema
export const businessSchema = z.object({
  businessName: z.string().min(2, 'Business name is required'),
  description: z.string().optional(),
  gstNumber: z.string().min(15, 'GST is required'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().length(6, 'Pincode must be exactly 6 digits'),
  logo: z.string().optional(),
  banner: z.string().optional(),
});

// Product Schema
export const productSchema = z.object({
  categoryId: z.string().min(1, 'Category is required'),
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  pricePerDay: z.number().positive('Price must be positive'),
  securityDeposit: z.number().nonnegative('Deposit must be non-negative'),
  availableQuantity: z.number().int().positive('Quantity must be at least 1'),
  city: z.string().min(2, 'City is required'),
  address: z.string().min(5, 'Address is required'),
  specifications: z.record(z.string(), z.string()).optional(),
});

// Booking Schema
export const bookingSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  startDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: 'Invalid start date' }),
  endDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: 'Invalid end date' }),
});

// Review Schema
export const reviewSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  rating: z.number().int().min(1).max(5),
  review: z.string().min(3, 'Review comment must be at least 3 characters'),
});
