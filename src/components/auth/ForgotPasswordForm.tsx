'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Mail, CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/common/button';

const forgotPasswordSchema = z.object({
  email: z.string()
    .min(1, 'Email address is required')
    .email('Please enter a valid email address'),
});

type ForgotPasswordSchemaType = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordSchemaType>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
    mode: 'onChange',
  });

  const onSubmit = async (data: ForgotPasswordSchemaType) => {
    setIsLoading(true);
    try {
      // Simulate API call for forgot password link dispatch
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setSubmittedEmail(data.email);
      setIsSuccess(true);
      toast.success('Password reset link dispatched!');
    } catch (error) {
      console.error('Forgot password submission error:', error);
      toast.error('Failed to send reset link. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // SUCCESS BANNER STATE
  if (isSuccess) {
    return (
      <div className="space-y-6 text-center animate-in fade-in duration-300">
        <div className="flex justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-500 shadow-md">
            <CheckCircle className="h-7 w-7" />
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold text-gray-950 dark:text-white">
            Check Your Email
          </h3>
          <p className="text-sm text-gray-650 dark:text-gray-400 leading-relaxed max-w-sm mx-auto">
            Password reset instructions have been sent to{' '}
            <strong className="text-gray-900 dark:text-white font-semibold">
              {submittedEmail}
            </strong>.
          </p>
        </div>

        <div className="pt-2 text-xs text-gray-500 dark:text-gray-400">
          Didn&apos;t receive the email?{' '}
          <button
            type="button"
            onClick={() => {
              setIsSuccess(false);
              toast.info('Please enter your email again.');
            }}
            className="text-blue-600 font-bold hover:underline dark:text-blue-400 cursor-pointer"
          >
            Click to resend
          </button>
        </div>

        <div className="pt-4 border-t border-gray-150 dark:border-gray-850">
          <Link
            href="/auth/login"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-gray-900 dark:text-gray-450 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Login</span>
          </Link>
        </div>
      </div>
    );
  }

  // STANDARD FORM STATE
  return (
    <div className="space-y-6">
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        
        {/* Email Field */}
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
              className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-505 disabled:cursor-not-allowed disabled:opacity-50 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all duration-200 ${
                errors.email ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300 dark:border-gray-700'
              }`}
              {...register('email')}
              disabled={isLoading}
            />
          </div>
          {errors.email && (
            <p className="text-xs font-semibold text-red-650 dark:text-red-400 mt-1 animate-in fade-in duration-200">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          className="w-full font-bold shadow-md shadow-blue-500/10 active:scale-[0.99] transition-transform cursor-pointer"
          isLoading={isLoading}
        >
          Send Reset Link
        </Button>

      </form>

      <div className="pt-2 text-center">
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-gray-900 dark:text-gray-450 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Login</span>
        </Link>
      </div>

    </div>
  );
}
