'use client';

import React from 'react';
import { Landmark, ShieldAlert, BadgeCheck } from 'lucide-react';

interface EarningsPreviewProps {
  price: string; // Gross
  platformFee: string;
  netEarnings: string;
  securityDeposit: string;
}

export default function EarningsPreview({
  price,
  platformFee,
  netEarnings,
  securityDeposit
}: EarningsPreviewProps) {
  return (
    <div className="p-4 rounded-2xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 text-left space-y-4">
      <div className="flex items-center gap-2">
        <Landmark className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
        <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest leading-none select-none">
          Lender Financial Split
        </span>
      </div>

      <div className="space-y-2 text-xs font-semibold text-gray-600 dark:text-gray-400">
        {/* Gross Income */}
        <div className="flex justify-between items-center">
          <span>Gross Rental Amount</span>
          <span className="text-gray-900 dark:text-white font-bold">{price}</span>
        </div>

        {/* Platform Fee */}
        <div className="flex justify-between items-center text-red-500">
          <span>Platform Processing Fee (Subtracted)</span>
          <span className="font-bold">- {platformFee}</span>
        </div>

        {/* Security Hold */}
        <div className="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-gray-850">
          <span className="flex items-center gap-1">
            <span>Refundable Security Hold</span>
            <span className="text-[9px] font-black uppercase text-gray-400 border border-gray-200 px-1 py-0.5 rounded-md leading-none select-none">Escrow</span>
          </span>
          <span className="text-gray-900 dark:text-white font-bold">{securityDeposit}</span>
        </div>

        {/* Expected Net Earnings Payout */}
        <div className="flex justify-between items-center pt-2">
          <div>
            <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-450 uppercase tracking-widest leading-none select-none">
              Lender Net Payout
            </span>
            <span className="text-[9px] text-gray-400 font-medium block mt-1 select-none">
              Dispatched upon delivery check
            </span>
          </div>
          <span className="text-base font-black text-emerald-600 dark:text-emerald-400">
            {netEarnings}
          </span>
        </div>
      </div>
    </div>
  );
}
