'use client';

import React from 'react';
import { HeartCrack, Search } from 'lucide-react';
import Link from 'next/link';

interface EmptyWishlistStateProps {
  onClose: () => void;
}

export default function EmptyWishlistState({ onClose }: EmptyWishlistStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center space-y-6 animate-in fade-in duration-300">
      
      {/* Visual illustration box */}
      <div className="relative">
        <div className="absolute inset-0 bg-red-100 dark:bg-red-950/20 scale-150 rounded-full blur-xl opacity-60"></div>
        <div className="h-20 w-20 rounded-full bg-red-50 dark:bg-red-950/40 flex items-center justify-center text-red-500 relative z-10">
          <HeartCrack className="h-10 w-10 shrink-0" />
        </div>
      </div>

      {/* Messaging details */}
      <div className="space-y-2 max-w-xs">
        <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">
          Your Wishlist is Empty
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
          Save appliances you like while exploring Renting.com and easily find them here later for instant booking.
        </p>
      </div>

      {/* CTA Button */}
      <Link href="/browse" onClick={onClose}>
        <button className="flex items-center justify-center gap-2 h-10 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/10 active:scale-98 transition-transform cursor-pointer">
          <Search className="h-4 w-4 shrink-0" />
          <span>Browse Appliances</span>
        </button>
      </Link>

    </div>
  );
}
