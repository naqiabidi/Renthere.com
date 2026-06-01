'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, LayoutDashboard, Search, CalendarCheck } from 'lucide-react';

interface BookingSuccessProps {
  applianceTitle: string;
  bookingId: string;
}

export default function BookingSuccess({ applianceTitle, bookingId }: BookingSuccessProps) {
  return (
    <div className="text-center py-12 max-w-lg mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* 1. Animation checkmark visual */}
      <div className="flex justify-center relative">
        <div className="absolute inset-0 flex items-center justify-center animate-ping duration-1000 opacity-20">
          <div className="h-28 w-28 rounded-full bg-blue-500" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center animate-pulse opacity-15">
          <div className="h-32 w-32 rounded-full bg-blue-500" />
        </div>
        
        <div className="h-24 w-24 rounded-full bg-blue-55 text-blue-600 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 flex items-center justify-center relative z-10 animate-in zoom-in duration-300">
          <CheckCircle2 className="h-14 w-14 stroke-[1.5px]" />
        </div>
      </div>

      {/* 2. Headline message details */}
      <div className="space-y-3">
        <h2 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white sm:text-3xl">
          🎉 Booking Request Sent
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto leading-relaxed font-semibold">
          Your booking request for <span className="text-blue-600 dark:text-blue-400 font-extrabold">&ldquo;{applianceTitle}&rdquo;</span> has been successfully sent to the owner.
        </p>
        <p className="text-xs text-gray-450 dark:text-gray-500 max-w-xs mx-auto leading-normal">
          You will receive immediate notifications on your dashboard and email once the lender reviews and approves the request.
        </p>
      </div>

      {/* 3. Owner approval flow explanation card */}
      <div className="rounded-2xl border border-gray-150 dark:border-gray-850 p-4 bg-gray-50/50 dark:bg-[#070a14]/50 max-w-sm mx-auto text-left flex gap-3.5">
        <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 flex items-center justify-center font-black shrink-0">
          ⏳
        </div>
        <div className="space-y-0.5">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-black block leading-none">
            Pending Approval Flow
          </span>
          <span className="text-xs text-gray-800 dark:text-gray-250 font-bold block pt-1 leading-normal">
            Lenders typically approve requests in under 2 hours. Your reservation is safely locked in status <span className="text-amber-600 dark:text-amber-400 font-extrabold uppercase text-[10px] px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/20 border border-amber-100">Pending</span> until then.
          </span>
        </div>
      </div>

      {/* 4. Action Button triggers */}
      <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
        <Link href="/dashboard" className="w-full sm:w-auto">
          <button className="w-full h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/10 cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2">
            <LayoutDashboard className="h-4.5 w-4.5" />
            <span>Go To Dashboard</span>
          </button>
        </Link>

        <Link href="/dashboard" className="w-full sm:w-auto">
          <button className="w-full h-11 px-6 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2">
            <CalendarCheck className="h-4.5 w-4.5 text-blue-500" />
            <span>View My Bookings</span>
          </button>
        </Link>

        <Link href="/browse" className="w-full sm:w-auto">
          <button className="w-full h-11 px-5 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-1.5">
            <Search className="h-4 w-4 text-blue-500" />
            <span>Browse More</span>
          </button>
        </Link>
      </div>

    </div>
  );
}
