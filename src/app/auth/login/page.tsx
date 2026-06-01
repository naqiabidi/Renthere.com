import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import LoginForm from '@/components/auth/LoginForm';

export const metadata: Metadata = {
  title: 'Sign In | Renting.com',
  description: 'Log in to your Renting.com account to manage bookings, browse listings, or collect lender payouts.',
};

export default function LoginPage() {
  return (
    <div className="space-y-6 text-center animate-in fade-in duration-300">
      
      {/* Header text */}
      <div className="space-y-2">
        <h2 className="text-3xl font-black tracking-tight text-gray-950 dark:text-white">
          Welcome Back
        </h2>
        <p className="text-sm text-gray-650 dark:text-gray-400">
          Login to continue to Renting.com
        </p>
      </div>

      {/* Login form container */}
      <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-xl">
        <LoginForm />
      </div>

      {/* Redirect link below */}
      <p className="text-center text-sm font-semibold text-gray-500">
        Don&apos;t have an account?{' '}
        <Link
          href="/auth/register"
          className="text-blue-650 hover:underline dark:text-blue-400 font-bold"
        >
          Sign Up
        </Link>
      </p>

    </div>
  );
}
