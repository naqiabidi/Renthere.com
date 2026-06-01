'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { toast } from 'sonner';

export default function SocialLoginButtons() {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      setIsGoogleLoading(true);
      // Trigger NextAuth Google sign in
      await signIn('google', { callbackUrl: '/dashboard' });
    } catch (error) {
      console.error('Google Sign In Error:', error);
      toast.error('Google authentication failed. Please try again.');
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative flex items-center justify-center my-6">
        <div className="absolute inset-0 border-t border-gray-200 dark:border-gray-800"></div>
        <span className="relative px-4 text-xs font-semibold text-gray-400 uppercase tracking-widest bg-[#fafafa] dark:bg-[#030712] transition-colors">
          Or continue with
        </span>
      </div>

      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={isGoogleLoading}
        className="w-full flex items-center justify-center gap-3 h-11 px-5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/80 active:scale-[0.99] transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer shadow-sm"
      >
        {isGoogleLoading ? (
          <svg
            className="animate-spin h-5 w-5 text-gray-500"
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
        ) : (
          <svg className="h-5 w-5" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.41 0-6.19-2.78-6.19-6.19s2.78-6.19 6.19-6.19c1.55 0 2.96.57 4.05 1.51l2.97-2.97C19.16 2.03 15.91 1 12.24 1c-6.07 0-11 4.93-11 11s4.93 11 11 11c6.54 0 10.87-4.6 10.87-11.08 0-.66-.06-1.32-.19-1.92h-10.68z"
            />
          </svg>
        )}
        <span>Google</span>
      </button>
    </div>
  );
}
