import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import RegisterForm from '@/components/auth/RegisterForm';

export const metadata: Metadata = {
  title: 'Create Account | Renting.com',
  description: 'Join the community of verified owners renting and listing household appliances peer-to-peer.',
};

export default function RegisterPage() {
  return (
    <div className="space-y-6 text-center animate-in fade-in duration-300">
      
      {/* Header text */}
      <div className="space-y-2">
        <h2 className="text-3xl font-black tracking-tight text-gray-950 dark:text-white">
          Create Account
        </h2>
        <p className="text-sm text-gray-650 dark:text-gray-400">
          Start renting or listing appliances today
        </p>
      </div>

      {/* Register form container */}
      <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-xl">
        <RegisterForm />
      </div>

      {/* Redirect link below */}
      <p className="text-center text-sm font-semibold text-gray-500">
        Already have an account?{' '}
        <Link
          href="/auth/login"
          className="text-blue-650 hover:underline dark:text-blue-400 font-bold"
        >
          Sign In
        </Link>
      </p>

    </div>
  );
}
