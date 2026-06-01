'use client';

import React from 'react';
import { ShoppingBag, Landmark } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RoleSelectorProps {
  value: 'customer' | 'business';
  onChange: (val: 'customer' | 'business') => void;
}

export default function RoleSelector({ value, onChange }: RoleSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 block mb-1">
        Choose your account type
      </label>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Customer Card Option */}
        <button
          type="button"
          onClick={() => onChange('customer')}
          className={cn(
            'flex flex-col items-start text-left p-4 rounded-2xl border-2 bg-white dark:bg-gray-900 cursor-pointer transition-all duration-200 outline-none select-none relative group active:scale-[0.98]',
            value === 'customer'
              ? 'border-blue-600 bg-blue-50/20 dark:border-blue-500 dark:bg-blue-900/10 shadow-md shadow-blue-500/5'
              : 'border-gray-200 hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700'
          )}
        >
          <div className={cn(
            'h-9 w-9 rounded-xl flex items-center justify-center mb-3 transition-colors',
            value === 'customer'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-450'
          )}>
            <ShoppingBag className="h-4.5 w-4.5" />
          </div>
          
          <span className="font-extrabold text-sm text-gray-900 dark:text-white block">
            Customer Account
          </span>
          <span className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 leading-normal">
            Browse and rent high-quality home appliances from verified vendors.
          </span>

          {/* Custom radio circular indicator */}
          <div className={cn(
            'absolute top-4 right-4 h-5 w-5 rounded-full border flex items-center justify-center transition-colors',
            value === 'customer'
              ? 'border-blue-600 bg-blue-600'
              : 'border-gray-300 bg-transparent dark:border-gray-700'
          )}>
            {value === 'customer' && (
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-in zoom-in duration-100"></span>
            )}
          </div>
        </button>

        {/* Business Card Option */}
        <button
          type="button"
          onClick={() => onChange('business')}
          className={cn(
            'flex flex-col items-start text-left p-4 rounded-2xl border-2 bg-white dark:bg-gray-900 cursor-pointer transition-all duration-200 outline-none select-none relative group active:scale-[0.98]',
            value === 'business'
              ? 'border-blue-600 bg-blue-50/20 dark:border-blue-500 dark:bg-blue-900/10 shadow-md shadow-blue-500/5'
              : 'border-gray-200 hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700'
          )}
        >
          <div className={cn(
            'h-9 w-9 rounded-xl flex items-center justify-center mb-3 transition-colors',
            value === 'business'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-450'
          )}>
            <Landmark className="h-4.5 w-4.5" />
          </div>
          
          <span className="font-extrabold text-sm text-gray-900 dark:text-white block">
            Business Account
          </span>
          <span className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 leading-normal">
            List inventory, manage rental operations, track earnings, and generate reports.
          </span>

          {/* Custom radio circular indicator */}
          <div className={cn(
            'absolute top-4 right-4 h-5 w-5 rounded-full border flex items-center justify-center transition-colors',
            value === 'business'
              ? 'border-blue-600 bg-blue-600'
              : 'border-gray-300 bg-transparent dark:border-gray-700'
          )}>
            {value === 'business' && (
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-in zoom-in duration-100"></span>
            )}
          </div>
        </button>

      </div>
    </div>
  );
}
