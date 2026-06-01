'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signIn, getSession } from 'next-auth/react';
import { toast } from 'sonner';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Button } from '@/components/common/button';
import SocialLoginButtons from './SocialLoginButtons';

const loginSchema = z.object({
  email: z.string()
    .min(1, 'Email address is required')
    .email('Please enter a valid email address'),
  password: z.string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginSchemaType = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
    mode: 'onChange', // Enable real-time validation
  });

  const onSubmit = async (data: LoginSchemaType) => {
    setIsLoading(true);
    try {
      const result = await signIn('credentials', {
        redirect: false,
        email: data.email.toLowerCase(),
        password: data.password,
      });

      if (result?.error) {
        toast.error(result.error || 'Invalid credentials. Please try again.');
      } else {
        toast.success('Welcome back to Renting.com!');
        const session = await getSession();
        const role = session?.user?.role || 'CUSTOMER';
        if (role === 'BUSINESS') {
          router.push('/business/dashboard');
        } else {
          router.push('/customer/dashboard');
        }
        router.refresh();
      }
    } catch (error) {
      console.error('Login submit error:', error);
      toast.error('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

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
              className={`flex h-11 w-full rounded-xl border pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-505 disabled:cursor-not-allowed disabled:opacity-50 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 transition-all duration-200 ${
                errors.email
                  ? 'border-red-500 focus-visible:ring-red-500 focus-visible:border-red-500'
                  : 'border-gray-300 dark:border-gray-700'
              }`}
              {...register('email')}
              disabled={isLoading}
            />
          </div>
          {errors.email && (
            <p className="text-xs font-semibold text-red-600 dark:text-red-400 mt-1 animate-in fade-in duration-200">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-1.5 text-left">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Password
            </label>
            <Link
              href="/auth/forgot-password"
              className="text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400 dark:text-gray-500">
              <Lock className="h-4.5 w-4.5" />
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className={`flex h-11 w-full rounded-xl border pl-10 pr-10 py-2.5 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-505 disabled:cursor-not-allowed disabled:opacity-50 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 transition-all duration-200 ${
                errors.password
                  ? 'border-red-500 focus-visible:ring-red-500 focus-visible:border-red-500'
                  : 'border-gray-300 dark:border-gray-700'
              }`}
              {...register('password')}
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
          {errors.password && (
            <p className="text-xs font-semibold text-red-600 dark:text-red-400 mt-1 animate-in fade-in duration-200">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Remember Me Box */}
        <div className="flex items-center">
          <input
            id="rememberMe"
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500 dark:bg-gray-900 cursor-pointer"
            {...register('rememberMe')}
            disabled={isLoading}
          />
          <label
            htmlFor="rememberMe"
            className="ml-2 block text-xs font-semibold text-gray-650 dark:text-gray-400 cursor-pointer select-none"
          >
            Remember me
          </label>
        </div>

        {/* Submit button */}
        <Button
          type="submit"
          variant="primary"
          className="w-full font-bold shadow-md shadow-blue-500/10 active:scale-[0.99] transition-transform cursor-pointer"
          isLoading={isLoading}
        >
          Login
        </Button>
      </form>

      {/* Social login buttons */}
      <SocialLoginButtons />
      
    </div>
  );
}
