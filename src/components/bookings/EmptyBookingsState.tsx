'use client';

import React from 'react';
import { CalendarCheck, Search } from 'lucide-react';
import Link from 'next/link';

export default function EmptyBookingsState() {
  return (
    <div className="rounded-[2rem] border border-gray-150 p-12 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm text-center space-y-6 animate-in fade-in duration-300">
      
      {/* Icon checkmark visual */}
      <div className="flex justify-center">
        <div className="h-16 w-16 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
          <CalendarCheck className="h-8 w-8" />
        </div>
      </div>

      {/* Text headlines */}
      <div className="space-y-2 max-w-sm mx-auto">
        <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">
          No Bookings Yet
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-450 leading-relaxed">
          You haven&apos;t reserved any household appliances yet. Browse our verified categories to list ACs, coolers, or generators today!
        </p>
      </div>

      {/* Browse Action button */}
      <div className="flex justify-center">
        <Link href="/browse">
          <button className="flex items-center gap-1.5 h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/10 active:scale-98 transition-transform cursor-pointer">
            <Search className="h-4 w-4" />
            <span>Browse Appliances</span>
          </button>
        </Link>
      </div>

    </div>
  );
}
