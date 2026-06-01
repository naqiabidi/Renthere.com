'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TermsCheckboxProps {
  accepted: boolean;
  setAccepted: (accepted: boolean) => void;
}

export default function TermsCheckbox({ accepted, setAccepted }: TermsCheckboxProps) {
  return (
    <div className="space-y-4">
      {/* 1. Rental Rules Panel */}
      <div className="rounded-2xl border border-gray-150 dark:border-gray-800 bg-gray-50/50 dark:bg-[#070a14]/40 p-4 text-left space-y-2.5">
        <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none">
          Marketplace Rental Rules
        </span>
        
        <ul className="space-y-1.5 text-xs text-gray-600 dark:text-gray-450 font-semibold leading-relaxed">
          <li className="flex items-center gap-1.5">
            <span className="text-emerald-500 font-bold shrink-0">✓</span>
            <span>Minimum Rental Lease Duration Apply (2 Days)</span>
          </li>
          <li className="flex items-center gap-1.5">
            <span className="text-emerald-500 font-bold shrink-0">✓</span>
            <span>Lenders refund security deposits fully within 48 hours of return</span>
          </li>
          <li className="flex items-center gap-1.5">
            <span className="text-emerald-500 font-bold shrink-0">✓</span>
            <span>Return the appliance in clean and functional condition</span>
          </li>
          <li className="flex items-center gap-1.5">
            <span className="text-emerald-500 font-bold shrink-0">✓</span>
            <span>Late returns might trigger platform extension charges</span>
          </li>
        </ul>
      </div>

      {/* 2. Interactive Agreement Checkbox */}
      <label className="flex items-start gap-3 text-left cursor-pointer group select-none">
        {/* Hidden native input */}
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="sr-only"
        />

        {/* Custom styled checkbox box */}
        <div className={cn(
          "h-5 w-5 rounded-lg border flex items-center justify-center shrink-0 transition-all duration-150 mt-0.5",
          accepted
            ? "bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-500/10"
            : "border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 group-hover:border-gray-450"
        )}>
          {accepted && <span className="text-xs font-black select-none leading-none animate-in zoom-in duration-200">✓</span>}
        </div>

        <span className="text-xs font-extrabold text-gray-650 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white leading-relaxed">
          I agree to the Renting.com terms of service, lender policies, and authorize safety verification.
        </span>
      </label>

    </div>
  );
}
