'use client';

import React from 'react';
import { ShoppingBag, Landmark, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeaderProps {
  role: 'renter' | 'owner' | 'mixed';
  setRole: (role: 'renter' | 'owner' | 'mixed') => void;
  onOpenSidebar?: () => void;
}

export default function DashboardHeader({ role, setRole }: HeaderProps) {
  return (
    <div className="flex justify-center items-center w-full py-4 border-b border-gray-150 dark:border-gray-800 bg-transparent animate-in fade-in duration-300 select-none">
      
      {/* Segmented Pill Role Toggler (Stripe & Airbnb Style Segmented Control) */}
      <div className="flex items-center bg-gray-100/80 dark:bg-gray-950 p-1.5 rounded-full border border-gray-250/60 dark:border-gray-850 gap-1 text-xs font-black shadow-inner max-w-md w-full sm:w-auto">
        <button
          onClick={() => setRole('renter')}
          className={cn(
            'flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer active:scale-95 select-none text-center',
            role === 'renter'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'text-gray-500 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white hover:bg-gray-200/50 dark:hover:bg-gray-900/50'
          )}
        >
          <ShoppingBag className="h-4 w-4 shrink-0" />
          <span>Renter</span>
        </button>

        <button
          onClick={() => setRole('owner')}
          className={cn(
            'flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer active:scale-95 select-none text-center',
            role === 'owner'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'text-gray-500 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white hover:bg-gray-200/50 dark:hover:bg-gray-900/50'
          )}
        >
          <Landmark className="h-4 w-4 shrink-0" />
          <span>Owner</span>
        </button>

        <button
          onClick={() => setRole('mixed')}
          className={cn(
            'flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300 cursor-pointer active:scale-95 select-none text-center',
            role === 'mixed'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'text-gray-500 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white hover:bg-gray-200/50 dark:hover:bg-gray-900/50'
          )}
        >
          <Users className="h-4 w-4 shrink-0" />
          <span>Mixed View</span>
        </button>
      </div>

    </div>
  );
}
