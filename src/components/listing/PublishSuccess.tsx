'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, LayoutDashboard, PlusCircle, ArrowRight } from 'lucide-react';

interface PublishSuccessProps {
  onReset: () => void;
  listingId: string;
}

export default function PublishSuccess({ onReset, listingId }: PublishSuccessProps) {
  return (
    <div className="text-center py-12 max-w-lg mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* 1. Confetti micro-animation checkmark */}
      <div className="flex justify-center relative">
        {/* Animated Background rings */}
        <div className="absolute inset-0 flex items-center justify-center animate-ping duration-1000 opacity-20">
          <div className="h-28 w-28 rounded-full bg-emerald-500" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center animate-pulse opacity-15">
          <div className="h-32 w-32 rounded-full bg-emerald-500" />
        </div>
        
        {/* Main Checkmark circle */}
        <div className="h-24 w-24 rounded-full bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 relative z-10 animate-in zoom-in duration-300">
          <CheckCircle2 className="h-14 w-14 stroke-[1.5px]" />
        </div>
      </div>

      {/* 2. Success headlines */}
      <div className="space-y-3">
        <h2 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white sm:text-3xl">
          🎉 Appliance Listed Successfully
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
          Your appliance is now live on Renting.com. Other members in Lucknow can browse and rent it starting today!
        </p>
      </div>

      {/* 3. Information badge card */}
      <div className="rounded-2xl border border-gray-150 dark:border-gray-850 p-4 bg-gray-50/50 dark:bg-[#070a14]/50 max-w-sm mx-auto text-left flex gap-3">
        <div className="text-xs bg-emerald-500 text-white rounded-lg p-1.5 shrink-0 flex items-center justify-center h-8 w-8 font-black">
          ₹
        </div>
        <div className="space-y-0.5">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-black block">
            Earning Status
          </span>
          <span className="text-xs text-gray-800 dark:text-gray-200 font-bold block">
            Lenders typical earn passive ₹6,000/month per appliance. Keep notifications active to catch bookings!
          </span>
        </div>
      </div>

      {/* 4. Interactive Action Buttons */}
      <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
        <Link href="/dashboard" className="w-full sm:w-auto">
          <button className="w-full h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/10 cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2">
            <LayoutDashboard className="h-4.5 w-4.5" />
            <span>Go To Dashboard</span>
          </button>
        </Link>

        <button
          onClick={onReset}
          className="w-full sm:w-auto h-11 px-6 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2"
        >
          <PlusCircle className="h-4.5 w-4.5" />
          <span>Add Another Appliance</span>
        </button>

        <Link href={`/dashboard/listings`} className="w-full sm:w-auto">
          <button className="w-full h-11 px-5 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-1.5">
            <span>View Active Listings</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </Link>
      </div>

    </div>
  );
}
