import React from 'react';
import { Metadata } from 'next';
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';

export const metadata: Metadata = {
  title: 'Forgot Password | Renting.com',
  description: 'Reset your Renting.com account password securely to regain access to your dashboard.',
};

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-6 text-center animate-in fade-in duration-300">
      
      {/* Header text */}
      <div className="space-y-2">
        <h2 className="text-3xl font-black tracking-tight text-gray-950 dark:text-white">
          Forgot Password
        </h2>
        <p className="text-sm text-gray-650 dark:text-gray-400">
          Enter your email to receive recovery instructions
        </p>
      </div>

      {/* Forgot Password form container */}
      <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-xl">
        <ForgotPasswordForm />
      </div>

    </div>
  );
}
