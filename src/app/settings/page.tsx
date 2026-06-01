import React, { Suspense } from 'react';
import { Metadata } from 'next';
import SettingsLayout from '@/components/settings/SettingsLayout';

export const metadata: Metadata = {
  title: 'Account Settings | Renting.com',
  description: 'Manage your Renting.com profiles, active devices, push notifications, payment methods, and addresses.',
};

export default function SettingsPage() {
  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 max-w-6xl space-y-8 animate-in fade-in duration-300">
      
      {/* Title Header */}
      <div className="border-b border-gray-100 dark:border-gray-900 pb-6 text-left">
        <h1 className="text-3xl font-black tracking-tight text-gray-950 dark:text-white">
          Account Settings
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5 font-medium">
          Manage your personal credentials, billing parameters, active device sessions, and platform preferences.
        </p>
      </div>

      {/* Main Settings double column layout wrapped in Suspense for Static bailouts */}
      <Suspense
        fallback={
          <div className="flex items-center justify-center py-20">
            <svg
              className="animate-spin h-8 w-8 text-blue-600"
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
        }
      >
        <SettingsLayout />
      </Suspense>

    </div>
  );
}
