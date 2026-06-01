'use client';

import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function ProfileCompletion() {
  const percent = 80;

  const handleComplete = () => {
    toast.success('Loading identity verification steps...', {
      description: 'Please upload a valid identity proof to reach 100%.',
    });
  };

  return (
    <div className="rounded-3xl border border-gray-150 p-6 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm space-y-4">
      
      {/* Title */}
      <div className="flex gap-2 items-center text-gray-900 dark:text-white">
        <span className="flex h-7.5 w-7.5 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
          <ShieldCheck className="h-4.5 w-4.5" />
        </span>
        <span className="text-sm font-extrabold">Complete Your Profile</span>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 dark:text-gray-405 leading-relaxed">
        Lenders and renters are 4x more likely to transact with verified profiles.
      </p>

      {/* Progress Metric */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-gray-450">Trust Score Progress</span>
          <span className="text-blue-600 dark:text-blue-400">{percent}% Complete</span>
        </div>
        
        {/* Progress Bar Track */}
        <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden relative">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full transition-all duration-500 animate-in slide-in-from-left duration-700"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="pt-2">
        <button
          onClick={handleComplete}
          className="w-full flex items-center justify-center gap-1.5 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 dark:bg-gray-800 dark:hover:bg-gray-750 dark:text-white text-xs font-bold cursor-pointer active:scale-97 transition-transform"
        >
          <span>Complete Verification</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

    </div>
  );
}
