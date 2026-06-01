'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Eye, ShoppingCart, Info, Search } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import { useDashboardStore, BookingItem, MOCK_BOOKINGS } from '@/lib/store';

export default function RecentBookings() {
  const { bookings, setBookings, initializeStore } = useDashboardStore();

  useEffect(() => {
    initializeStore();
  }, []);

  const handleViewBooking = (bookingName: string) => {
    toast.info(`Viewing booking details for ${bookingName}`, {
      description: 'Redirecting to booking summary portal...',
    });
  };

  const handleClearBookings = () => {
    setBookings([]);
    toast.success('Bookings list cleared to showcase Empty State!');
  };

  const handleRestoreBookings = () => {
    setBookings(MOCK_BOOKINGS);
    toast.success('Mock bookings restored!');
  };

  // EMPTY STATE VIEW
  if (bookings.length === 0) {
    return (
      <div className="rounded-3xl border border-gray-150 p-8 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm text-center space-y-6 animate-in fade-in duration-300">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <ShoppingCart className="h-8 w-8" />
          </div>
        </div>
        
        <div className="space-y-2 max-w-sm mx-auto">
          <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">
            No Bookings Found
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-450 leading-relaxed">
            You haven&apos;t booked any appliances yet. Explore our marketplace to find premium items.
          </p>
        </div>

        <div className="flex justify-center gap-3">
          <Link href="/browse">
            <button className="flex items-center gap-1.5 h-10 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/10 active:scale-98 transition-transform cursor-pointer">
              <Search className="h-3.5 w-3.5" />
              Explore Appliances
            </button>
          </Link>
          <button
            onClick={handleRestoreBookings}
            className="h-10 px-4 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-850 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-bold active:scale-98 transition-transform cursor-pointer"
          >
            Restore Mock Data
          </button>
        </div>
      </div>
    );
  }

  // STANDARD CARD LIST VIEW
  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-black tracking-tight text-gray-900 dark:text-white">
          My Recent Bookings
        </h2>
        <button
          onClick={handleClearBookings}
          className="text-xs font-bold text-gray-450 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400 transition-colors cursor-pointer select-none"
        >
          Simulate Empty State
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="rounded-3xl border border-gray-150 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 shadow-sm hover:shadow-md transition-all duration-250 flex flex-col justify-between group"
          >
            
            {/* Top row Info */}
            <div className="flex gap-4 items-start">
              
              {/* Product preview square */}
              <div className="h-16 w-16 rounded-2xl bg-gray-100 dark:bg-gray-850 border border-gray-100 dark:border-gray-800 overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={booking.image}
                  alt={booking.name}
                  onError={(e) => {
                    // Fallback visual panel
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Text details */}
              <div className="space-y-1.5 flex-1 min-w-0">
                <h3 className="font-extrabold text-sm text-gray-900 dark:text-white line-clamp-1">
                  {booking.name}
                </h3>
                
                <div className="flex items-center gap-1.5 text-xs text-gray-450 dark:text-gray-400">
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{booking.dates}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-gray-450 dark:text-gray-400">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span>{booking.duration}</span>
                </div>
              </div>

              {/* Status Badge */}
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shrink-0 ${
                  booking.status === 'Active' && 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                } ${
                  booking.status === 'Pending' && 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                } ${
                  booking.status === 'Completed' && 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${
                  booking.status === 'Active' && 'bg-emerald-500'
                } ${
                  booking.status === 'Pending' && 'bg-amber-500'
                } ${
                  booking.status === 'Completed' && 'bg-gray-450'
                }`} />
                {booking.status}
              </span>
            </div>

            {/* Bottom Actions Row */}
            <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Cost</span>
                <span className="text-sm font-extrabold text-gray-900 dark:text-white">{booking.price}</span>
              </div>
              
              <button
                onClick={() => handleViewBooking(booking.name)}
                className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-350 text-xs font-bold active:scale-98 transition-transform cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View Booking</span>
              </button>
            </div>

          </div>
        ))}
      </div>
      
    </div>
  );
}
