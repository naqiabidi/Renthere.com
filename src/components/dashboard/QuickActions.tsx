'use client';

import React from 'react';
import Link from 'next/link';
import { Plus, Search, Heart, CalendarCheck } from 'lucide-react';
import { toast } from 'sonner';

export default function QuickActions() {
  const handleWishlistClick = () => {
    toast.info('Scrolling to wishlist preview section...');
    const element = document.getElementById('wishlist-preview-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      toast.info('Wishlist preview is active on the Renter view tab.');
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-black tracking-tight text-gray-900 dark:text-white uppercase tracking-wider text-gray-400">
        Quick Actions
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        {/* ADD APPLIANCE */}
        <Link href="/dashboard/add-appliance" className="block">
          <button className="w-full flex flex-col items-center justify-center p-4 rounded-2xl border border-gray-150 hover:border-emerald-500 bg-white dark:bg-gray-900 dark:border-gray-800 hover:shadow-md hover:-translate-y-0.5 active:scale-98 transition-all duration-200 text-center gap-2 group cursor-pointer">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 group-hover:scale-105 transition-transform">
              <Plus className="h-5 w-5" />
            </span>
            <span className="text-xs font-bold text-gray-900 dark:text-white block">
              Add Appliance
            </span>
          </button>
        </Link>

        {/* BROWSE */}
        <Link href="/browse" className="block">
          <button className="w-full flex flex-col items-center justify-center p-4 rounded-2xl border border-gray-150 hover:border-blue-500 bg-white dark:bg-gray-900 dark:border-gray-800 hover:shadow-md hover:-translate-y-0.5 active:scale-98 transition-all duration-200 text-center gap-2 group cursor-pointer">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 group-hover:scale-105 transition-transform">
              <Search className="h-5 w-5" />
            </span>
            <span className="text-xs font-bold text-gray-900 dark:text-white block">
              Browse Gear
            </span>
          </button>
        </Link>

        {/* WISHLIST */}
        <button
          onClick={handleWishlistClick}
          className="w-full flex flex-col items-center justify-center p-4 rounded-2xl border border-gray-150 hover:border-rose-500 bg-white dark:bg-gray-900 dark:border-gray-800 hover:shadow-md hover:-translate-y-0.5 active:scale-98 transition-all duration-200 text-center gap-2 group cursor-pointer"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400 group-hover:scale-105 transition-transform">
            <Heart className="h-5 w-5" />
          </span>
          <span className="text-xs font-bold text-gray-900 dark:text-white block">
            Wishlist
          </span>
        </button>

        {/* MY BOOKINGS */}
        <Link href="/dashboard/bookings" className="block">
          <button className="w-full flex flex-col items-center justify-center p-4 rounded-2xl border border-gray-150 hover:border-indigo-500 bg-white dark:bg-gray-900 dark:border-gray-800 hover:shadow-md hover:-translate-y-0.5 active:scale-98 transition-all duration-200 text-center gap-2 group cursor-pointer">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400 group-hover:scale-105 transition-transform">
              <CalendarCheck className="h-5 w-5" />
            </span>
            <span className="text-xs font-bold text-gray-900 dark:text-white block">
              My Bookings
            </span>
          </button>
        </Link>

      </div>
    </div>
  );
}
