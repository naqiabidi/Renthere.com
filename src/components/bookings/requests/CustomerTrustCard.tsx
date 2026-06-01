'use client';

import React from 'react';
import { ShieldCheck, Calendar, Award, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CustomerTrustCardProps {
  renterName: string;
  renterVerified: boolean;
  renterJoinedYear: number;
  renterCompletedRentals: number;
  renterRating: number;
  className?: string;
}

export default function CustomerTrustCard({
  renterName,
  renterVerified,
  renterJoinedYear,
  renterCompletedRentals,
  renterRating,
  className
}: CustomerTrustCardProps) {
  return (
    <div className={cn(
      "p-4 rounded-2xl border border-gray-150 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-950/40 text-left space-y-3.5",
      className
    )}>
      <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none select-none">
        Customer Trust Verification
      </span>

      <div className="grid grid-cols-2 gap-4">
        {/* Verification Status */}
        <div className="flex items-start gap-2 min-w-0">
          <div className={cn(
            "h-8 w-8 rounded-lg flex items-center justify-center shrink-0 border",
            renterVerified 
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-450" 
              : "bg-gray-100 border-gray-250 dark:bg-gray-850 dark:border-gray-800 text-gray-400"
          )}>
            <ShieldCheck className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] text-gray-400 font-bold block select-none">Status</span>
            <span className="text-xs font-black text-gray-900 dark:text-white truncate block">
              {renterVerified ? 'Verified Profile' : 'Basic Account'}
            </span>
          </div>
        </div>

        {/* Member Since */}
        <div className="flex items-start gap-2 min-w-0">
          <div className="h-8 w-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-440 flex items-center justify-center shrink-0">
            <Calendar className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] text-gray-400 font-bold block select-none">Member Since</span>
            <span className="text-xs font-black text-gray-900 dark:text-white truncate block">
              {renterJoinedYear}
            </span>
          </div>
        </div>

        {/* Completed Rentals */}
        <div className="flex items-start gap-2 min-w-0">
          <div className="h-8 w-8 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Award className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] text-gray-400 font-bold block select-none">Rentals Completed</span>
            <span className="text-xs font-black text-gray-900 dark:text-white truncate block">
              {renterCompletedRentals} bookings
            </span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-start gap-2 min-w-0">
          <div className="h-8 w-8 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
            <Star className="h-4.5 w-4.5 fill-purple-600/10 dark:fill-purple-400/10" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] text-gray-400 font-bold block select-none">Renter Rating</span>
            <span className="text-xs font-black text-gray-900 dark:text-white truncate block">
              ⭐ {renterRating.toFixed(1)} / 5.0
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
