'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signIn, getSession } from 'next-auth/react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Eye, 
  EyeOff, 
  User, 
  Mail, 
  Phone, 
  Lock, 
  CheckCircle, 
  ShieldCheck, 
  Building2, 
  MapPin, 
  FileText, 
  Briefcase 
} from 'lucide-react';
import { Button } from '@/components/common/button';
import RoleSelector from './RoleSelector';
import PasswordStrength from './PasswordStrength';
import SocialLoginButtons from './SocialLoginButtons';
import { useDashboardStore } from '@/lib/store';

// Customer Validation Schema
const customerRegisterSchema = z.object({
  name: z.string()
    .min(1, 'Full name is required')
    .min(2, 'Name must be at least 2 characters'),
  email: z.string()
    .min(1, 'Email address is required')
    .email('Please enter a valid email address'),
  mobileNumber: z.string()
    .min(1, 'Mobile number is required')
    .regex(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits'),
  password: z.string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  confirmPassword: z.string()
    .min(1, 'Confirm Password is required'),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the Terms & Conditions',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

// Business Validation Schema
const businessRegisterSchema = z.object({
  companyName: z.string()
    .min(1, 'Company name is required')
    .min(2, 'Company name must be at least 2 characters'),
  companyEmail: z.string()
    .min(1, 'Company email is required')
    .email('Please enter a valid email address')
    .refine(
      (email) => {
        const domain = email.split('@')[1]?.toLowerCase();
        const forbiddenDomains = [
          'gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 
          'icloud.com', 'aol.com', 'zoho.com', 'protonmail.com', 
          'mail.com', 'yandex.com'
        ];
        return domain ? !forbiddenDomains.includes(domain) : false;
      },
      { message: 'Please enter a valid business/corporate email domain (non-generic).' }
    ),
  companyPhone: z.string()
    .min(1, 'Company phone is required')
    .regex(/^[0-9]{10}$/, 'Company phone must be exactly 10 digits'),
  gstNumber: z.string()
    .min(1, 'GST number is required')
    .regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/i, 'Please enter a valid 15-digit GSTIN (e.g., 09ABCDE1234F1Z5)'),
  businessRegistrationNumber: z.string().optional(),
  businessAddress: z.string()
    .min(1, 'Business address is required')
    .min(5, 'Business address must be at least 5 characters'),
  city: z.string()
    .min(1, 'City is required')
    .min(2, 'City must be at least 2 characters'),
  state: z.string()
    .min(1, 'State is required')
    .min(2, 'State must be at least 2 characters'),
  pincode: z.string()
    .min(1, 'Pincode is required')
    .regex(/^[0-9]{6}$/, 'Pincode must be exactly 6 digits'),
  contactPersonName: z.string()
    .min(1, 'Contact person name is required')
    .min(2, 'Name must be at least 2 characters'),
  designation: z.enum(['Owner', 'Manager', 'Director', 'Operations Head'], {
    error: 'Please select a valid designation',
  }),
  contactPersonMobileNumber: z.string()
    .min(1, 'Contact person mobile is required')
    .regex(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits'),
  password: z.string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  confirmPassword: z.string()
    .min(1, 'Confirm Password is required'),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the Terms & Conditions',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type CustomerRegisterSchemaType = z.infer<typeof customerRegisterSchema>;
type BusinessRegisterSchemaType = z.infer<typeof businessRegisterSchema>;

export default function RegisterForm() {
  const router = useRouter();
  const [rolePreference, setRolePreference] = useState<'customer' | 'business'>('customer');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync with Zustand store upon successful signup auto-login redirects
  const { submitBusinessVerification, setVerificationStatus, setUserType } = useDashboardStore();

  // 1. React Hook Form for Customer
  const {
    register: registerCustomer,
    handleSubmit: handleSubmitCustomer,
    watch: watchCustomer,
    formState: { errors: errorsCustomer },
  } = useForm<CustomerRegisterSchemaType>({
    resolver: zodResolver(customerRegisterSchema),
    defaultValues: {
      name: '',
      email: '',
      mobileNumber: '',
      password: '',
      confirmPassword: '',
      agreeTerms: undefined,
    },
    mode: 'onChange',
  });

  // 2. React Hook Form for Business
  const {
    register: registerBusiness,
    handleSubmit: handleSubmitBusiness,
    watch: watchBusiness,
    formState: { errors: errorsBusiness },
  } = useForm<BusinessRegisterSchemaType>({
    resolver: zodResolver(businessRegisterSchema),
    defaultValues: {
      companyName: '',
      companyEmail: '',
      companyPhone: '',
      gstNumber: '',
      businessRegistrationNumber: '',
      businessAddress: '',
      city: '',
      state: '',
      pincode: '',
      contactPersonName: '',
      designation: undefined,
      contactPersonMobileNumber: '',
      password: '',
      confirmPassword: '',
      agreeTerms: undefined,
    },
    mode: 'onChange',
  });

  const customerPassword = watchCustomer('password');
  const businessPassword = watchBusiness('password');

  // Customer Submit Handler
  const onCustomerSubmit = async (data: CustomerRegisterSchemaType) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email.toLowerCase(),
          mobileNumber: data.mobileNumber,
          password: data.password,
          rolePreference: 'customer',
        }),
      });

      const responseData = await response.json();
      if (!response.ok) {
        throw new Error(responseData.error || 'Registration failed');
      }

      setIsSuccess(true);
      toast.success('Customer account created successfully!');

      const loginResult = await signIn('credentials', {
        redirect: false,
        email: data.email.toLowerCase(),
        password: data.password,
      });

      if (loginResult?.error) {
        console.error('Auto login error:', loginResult.error);
        toast.info('Account created! Please proceed to manually sign in.');
        setTimeout(() => {
          router.push('/auth/login');
        }, 2500);
      } else {
        setTimeout(async () => {
          setUserType('customer');
          router.push('/customer/dashboard');
          router.refresh();
        }, 2000);
      }
    } catch (error: any) {
      console.error('Customer signup error:', error);
      toast.error(error.message || 'Something went wrong. Please try again.');
      setIsLoading(false);
    }
  };

  // Business Submit Handler
  const onBusinessSubmit = async (data: BusinessRegisterSchemaType) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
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
          password: data.password,
          rolePreference: 'business',
        }),
      });

      const responseData = await response.json();
      if (!response.ok) {
        throw new Error(responseData.error || 'Enterprise onboarding failed');
      }

      setIsSuccess(true);
      toast.success('Business account registered successfully!');

      const loginResult = await signIn('credentials', {
        redirect: false,
        email: data.companyEmail.toLowerCase(),
        password: data.password,
      });

      if (loginResult?.error) {
        console.error('Auto login error:', loginResult.error);
        toast.info('Onboarding complete! Please proceed to manually sign in.');
        setTimeout(() => {
          router.push('/auth/login');
        }, 2500);
      } else {
        setTimeout(async () => {
          submitBusinessVerification({
            companyName: data.companyName,
            gstNumber: data.gstNumber.toUpperCase(),
            registrationNumber: data.businessRegistrationNumber || '',
            businessAddress: `${data.businessAddress}, ${data.city}, ${data.state} - ${data.pincode}`,
            contactPerson: data.contactPersonName,
            businessEmail: data.companyEmail.toLowerCase(),
            businessPhone: data.companyPhone,
          });
          setVerificationStatus('Pending');
          setUserType('business');
          router.push('/business/dashboard');
          router.refresh();
        }, 2000);
      }
    } catch (error: any) {
      console.error('Business onboarding error:', error);
      toast.error(error.message || 'Something went wrong. Please try again.');
      setIsLoading(false);
    }
  };

  // SUCCESS VIEW RENDERER
  if (isSuccess) {
    return (
      <div className="text-center p-8 space-y-6 rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl animate-in zoom-in-95 duration-300">
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-emerald-100 dark:bg-emerald-950/20 scale-150 animate-ping opacity-40"></div>
            <CheckCircle className="h-16 w-16 text-emerald-600 dark:text-emerald-500 relative z-10 animate-in zoom-in duration-300" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-gray-950 dark:text-white">
            {rolePreference === 'business' ? 'Onboarding Successful' : 'Account Created Successfully'}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {rolePreference === 'business' 
              ? 'Establishing your partner credentials and verification pipeline...' 
              : 'Welcome to Renting.com! We are establishing your personalized dashboard...'}
          </p>
        </div>

        <div className="flex justify-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50/50 dark:bg-emerald-950/10 py-2.5 px-4 rounded-xl border border-emerald-100/50 dark:border-emerald-950/20">
          <ShieldCheck className="h-4.5 w-4.5 shrink-0" />
          <span>Automatic Security Sign-in Activated</span>
        </div>

        <div className="pt-2 flex justify-center">
          <svg
            className="animate-spin h-5 w-5 text-blue-600 dark:text-blue-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        </div>
      </div>
    );
  }

  // CUSTOMER REGISTRATION FIELDS
  const renderCustomerFields = () => (
    <form onSubmit={handleSubmitCustomer(onCustomerSubmit)} className="space-y-5">
      {/* Full Name */}
      <div className="space-y-1.5 text-left">
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Full Name
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
            <User className="h-4.5 w-4.5" />
          </span>
          <input
            type="text"
            placeholder="Aarav Sharma"
            className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
              errorsCustomer.name ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
            }`}
            {...registerCustomer('name')}
            disabled={isLoading}
          />
        </div>
        {errorsCustomer.name && (
          <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
            {errorsCustomer.name.message}
          </p>
        )}
      </div>

      {/* Email Address */}
      <div className="space-y-1.5 text-left">
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Email Address
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
            <Mail className="h-4.5 w-4.5" />
          </span>
          <input
            type="email"
            placeholder="name@example.com"
            className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
              errorsCustomer.email ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
            }`}
            {...registerCustomer('email')}
            disabled={isLoading}
          />
        </div>
        {errorsCustomer.email && (
          <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
            {errorsCustomer.email.message}
          </p>
        )}
      </div>

      {/* Mobile Number */}
      <div className="space-y-1.5 text-left">
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Mobile Number
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
            <Phone className="h-4.5 w-4.5" />
          </span>
          <input
            type="text"
            placeholder="9876543210"
            maxLength={10}
            className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
              errorsCustomer.mobileNumber ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
            }`}
            {...registerCustomer('mobileNumber')}
            disabled={isLoading}
          />
        </div>
        {errorsCustomer.mobileNumber && (
          <p className="text-xs font-semibold text-red-655 dark:text-red-400 mt-1">
            {errorsCustomer.mobileNumber.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-1.5 text-left">
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Password
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
            <Lock className="h-4.5 w-4.5" />
          </span>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            className={`flex h-11 w-full rounded-xl border pl-10 pr-10 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
              errorsCustomer.password ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
            }`}
            {...registerCustomer('password')}
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer"
          >
            {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
          </button>
        </div>
        {errorsCustomer.password && (
          <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
            {errorsCustomer.password.message}
          </p>
        )}
      </div>

      {/* Password Strength Requirement Checklist */}
      <PasswordStrength password={customerPassword} />

      {/* Confirm Password */}
      <div className="space-y-1.5 text-left">
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Confirm Password
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
            <Lock className="h-4.5 w-4.5" />
          </span>
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="••••••••"
            className={`flex h-11 w-full rounded-xl border pl-10 pr-10 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
              errorsCustomer.confirmPassword ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
            }`}
            {...registerCustomer('confirmPassword')}
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer"
          >
            {showConfirmPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
          </button>
        </div>
        {errorsCustomer.confirmPassword && (
          <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
            {errorsCustomer.confirmPassword.message}
          </p>
        )}
      </div>

      {/* Terms and Conditions Checkbox */}
      <div className="space-y-1.5 text-left">
        <div className="flex items-start">
          <input
            id="agreeTermsCustomer"
            type="checkbox"
            className="h-4 w-4 mt-0.5 rounded border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500 dark:bg-gray-900 cursor-pointer shrink-0"
            {...registerCustomer('agreeTerms')}
            disabled={isLoading}
          />
          <label
            htmlFor="agreeTermsCustomer"
            className="ml-2 block text-xs font-semibold text-gray-650 dark:text-gray-450 cursor-pointer select-none leading-relaxed"
          >
            I agree to the{' '}
            <Link href="#" className="text-blue-600 hover:underline dark:text-blue-400 font-bold">
              Terms & Conditions
            </Link>{' '}
            and{' '}
            <Link href="#" className="text-blue-600 hover:underline dark:text-blue-400 font-bold">
              Privacy Policy
            </Link>
          </label>
        </div>
        {errorsCustomer.agreeTerms && (
          <p className="text-xs font-semibold text-red-650 dark:text-red-400">
            {errorsCustomer.agreeTerms.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <Button
        type="submit"
        variant="primary"
        className="w-full font-extrabold h-12 rounded-xl shadow-md shadow-blue-500/10 active:scale-[0.99] transition-transform cursor-pointer"
        isLoading={isLoading}
      >
        Create Renter Account
      </Button>

      {/* Google Signup option */}
      <SocialLoginButtons />
    </form>
  );

  // BUSINESS REGISTRATION FIELDS
  const renderBusinessFields = () => (
    <form onSubmit={handleSubmitBusiness(onBusinessSubmit)} className="space-y-6">
      
      {/* 1. Company Information Section */}
      <div className="space-y-4 border-b border-gray-150 dark:border-gray-800 pb-5">
        <h4 className="text-xs font-black uppercase text-blue-600 dark:text-blue-450 tracking-wider flex items-center gap-1.5 text-left">
          <Building2 className="h-4 w-4" />
          Company Information
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Company Name */}
          <div className="space-y-1.5 text-left sm:col-span-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Company Name *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <Building2 className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="e.g. CoolRent Appliances Pvt Ltd"
                className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
                  errorsBusiness.companyName ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('companyName')}
                disabled={isLoading}
              />
            </div>
            {errorsBusiness.companyName && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.companyName.message}
              </p>
            )}
          </div>

          {/* Company Email */}
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Company Email *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <input
                type="email"
                placeholder="e.g. contact@coolrent.com"
                className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
                  errorsBusiness.companyEmail ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('companyEmail')}
                disabled={isLoading}
              />
            </div>
            {errorsBusiness.companyEmail && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.companyEmail.message}
              </p>
            )}
          </div>

          {/* Company Phone */}
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Company Phone Number *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <Phone className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="e.g. 9876543210"
                maxLength={10}
                className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
                  errorsBusiness.companyPhone ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('companyPhone')}
                disabled={isLoading}
              />
            </div>
            {errorsBusiness.companyPhone && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.companyPhone.message}
              </p>
            )}
          </div>

          {/* GST Number */}
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              GST Number *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <FileText className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="e.g. 09ABCDE1234F1Z5"
                maxLength={15}
                className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 uppercase ${
                  errorsBusiness.gstNumber ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('gstNumber')}
                disabled={isLoading}
              />
            </div>
            {errorsBusiness.gstNumber && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.gstNumber.message}
              </p>
            )}
          </div>

          {/* Registration Number Optional */}
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Registration Number <span className="text-gray-400 font-medium text-xs">(Optional)</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <FileText className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="e.g. REG-1092841"
                className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 border-gray-300 dark:border-gray-700`}
                {...registerBusiness('businessRegistrationNumber')}
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Business Address */}
          <div className="space-y-1.5 text-left sm:col-span-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Business Address *
            </label>
            <div className="relative">
              <span className="absolute top-3 left-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <textarea
                placeholder="HQ Registered Address details..."
                rows={2}
                className={`flex w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 resize-none ${
                  errorsBusiness.businessAddress ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('businessAddress')}
                disabled={isLoading}
              />
            </div>
            {errorsBusiness.businessAddress && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.businessAddress.message}
              </p>
            )}
          </div>

          {/* City */}
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              City *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="e.g. Lucknow"
                className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
                  errorsBusiness.city ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('city')}
                disabled={isLoading}
              />
            </div>
            {errorsBusiness.city && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.city.message}
              </p>
            )}
          </div>

          {/* State */}
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              State *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="e.g. Uttar Pradesh"
                className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
                  errorsBusiness.state ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('state')}
                disabled={isLoading}
              />
            </div>
            {errorsBusiness.state && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.state.message}
              </p>
            )}
          </div>

          {/* Pincode */}
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Pincode *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="e.g. 226016"
                maxLength={6}
                className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
                  errorsBusiness.pincode ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('pincode')}
                disabled={isLoading}
              />
            </div>
            {errorsBusiness.pincode && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.pincode.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 2. Authorized Person details Section */}
      <div className="space-y-4 border-b border-gray-150 dark:border-gray-800 pb-5">
        <h4 className="text-xs font-black uppercase text-blue-600 dark:text-blue-450 tracking-wider flex items-center gap-1.5 text-left">
          <User className="h-4 w-4" />
          Authorized Person Details
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Contact Person Name */}
          <div className="space-y-1.5 text-left sm:col-span-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Contact Person Name *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <User className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="e.g. Rahul Sharma"
                className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
                  errorsBusiness.contactPersonName ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('contactPersonName')}
                disabled={isLoading}
              />
            </div>
            {errorsBusiness.contactPersonName && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.contactPersonName.message}
              </p>
            )}
          </div>

          {/* Designation Selection Dropdown */}
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Designation *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <Briefcase className="h-4.5 w-4.5" />
              </span>
              <select
                className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 cursor-pointer ${
                  errorsBusiness.designation ? 'border-red-500 focus-visible:ring-red-500 font-semibold' : 'border-gray-300 dark:border-gray-700 font-bold'
                }`}
                {...registerBusiness('designation')}
                disabled={isLoading}
              >
                <option value="">Choose Designation</option>
                <option value="Owner">Owner</option>
                <option value="Manager">Manager</option>
                <option value="Director">Director</option>
                <option value="Operations Head">Operations Head</option>
              </select>
            </div>
            {errorsBusiness.designation && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.designation.message}
              </p>
            )}
          </div>

          {/* Contact Person Mobile Number */}
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Contact Person Mobile *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <Phone className="h-4.5 w-4.5" />
              </span>
              <input
                type="text"
                placeholder="Contact Person Mobile"
                maxLength={10}
                className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
                  errorsBusiness.contactPersonMobileNumber ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('contactPersonMobileNumber')}
                disabled={isLoading}
              />
            </div>
            {errorsBusiness.contactPersonMobileNumber && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.contactPersonMobileNumber.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 3. Credentials and Submit Section */}
      <div className="space-y-4">
        <h4 className="text-xs font-black uppercase text-blue-600 dark:text-blue-450 tracking-wider flex items-center gap-1.5 text-left">
          <Lock className="h-4 w-4" />
          Account Credentials
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Password */}
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Password *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <Lock className="h-4.5 w-4.5" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className={`flex h-11 w-full rounded-xl border pl-10 pr-10 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
                  errorsBusiness.password ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('password')}
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 dark:text-gray-500 hover:text-gray-650 dark:hover:text-gray-300 cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
              </button>
            </div>
            {errorsBusiness.password && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Confirm Password *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
                <Lock className="h-4.5 w-4.5" />
              </span>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className={`flex h-11 w-full rounded-xl border pl-10 pr-10 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
                  errorsBusiness.confirmPassword ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
                }`}
                {...registerBusiness('confirmPassword')}
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 dark:text-gray-500 hover:text-gray-650 dark:hover:text-gray-300 cursor-pointer"
              >
                {showConfirmPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
              </button>
            </div>
            {errorsBusiness.confirmPassword && (
              <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1">
                {errorsBusiness.confirmPassword.message}
              </p>
            )}
          </div>

          <div className="sm:col-span-2 mt-1">
            <PasswordStrength password={businessPassword} />
          </div>
        </div>

        {/* Terms and Conditions Checkbox */}
        <div className="space-y-1.5 text-left pt-2">
          <div className="flex items-start">
            <input
              id="agreeTermsBusiness"
              type="checkbox"
              className="h-4 w-4 mt-0.5 rounded border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500 dark:bg-gray-900 cursor-pointer shrink-0"
              {...registerBusiness('agreeTerms')}
              disabled={isLoading}
            />
            <label
              htmlFor="agreeTermsBusiness"
              className="ml-2 block text-xs font-semibold text-gray-650 dark:text-gray-450 cursor-pointer select-none leading-relaxed"
            >
              I agree to the company registration policy,{' '}
              <Link href="#" className="text-blue-600 hover:underline dark:text-blue-400 font-bold">
                Terms & Conditions
              </Link>{' '}
              and{' '}
              <Link href="#" className="text-blue-600 hover:underline dark:text-blue-400 font-bold">
                Privacy Policy
              </Link>
            </label>
          </div>
          {errorsBusiness.agreeTerms && (
            <p className="text-xs font-semibold text-red-650 dark:text-red-400">
              {errorsBusiness.agreeTerms.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          className="w-full font-extrabold h-12 rounded-xl shadow-md shadow-blue-500/10 active:scale-[0.99] transition-transform cursor-pointer"
          isLoading={isLoading}
        >
          Submit Enterprise Onboarding
        </Button>
      </div>

    </form>
  );

  return (
    <div className="space-y-6">
      
      {/* Role Preference Selection Radio Cards */}
      <div className="mb-2">
        <RoleSelector value={rolePreference} onChange={(val) => setRolePreference(val)} />
      </div>

      {/* Business Verification Notice Banner */}
      {rolePreference === 'business' && (
        <div className="bg-blue-50/50 dark:bg-blue-950/15 border border-blue-100 dark:border-blue-900/30 rounded-2xl p-4 text-left animate-in fade-in duration-300">
          <div className="flex gap-3">
            <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div>
              <h5 className="font-extrabold text-xs text-blue-800 dark:text-blue-450">
                🏢 Business Verification Required
              </h5>
              <p className="text-[11px] text-gray-655 dark:text-gray-400 mt-1 font-semibold leading-relaxed">
                Only verified companies can list appliances on Renting.com. After registration our team will review your business details before activating vendor features.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Swappable Form Inputs with Framer Motion Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={rolePreference}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
        >
          {rolePreference === 'customer' ? renderCustomerFields() : renderBusinessFields()}
        </motion.div>
      </AnimatePresence>
      
    </div>
  );
}
