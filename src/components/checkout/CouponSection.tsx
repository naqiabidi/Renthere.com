'use client';

import React, { useState } from 'react';
import { Tag, Sparkles, X, Check } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface CouponSectionProps {
  couponCode: string;
  setCouponCode: (code: string) => void;
  discountAmount: number;
  setDiscountAmount: (amount: number) => void;
}

export default function CouponSection({
  couponCode,
  setCouponCode,
  discountAmount,
  setDiscountAmount,
}: CouponSectionProps) {
  const [inputCode, setInputCode] = useState(couponCode);
  const [isApplied, setIsApplied] = useState(discountAmount > 0);

  const handleApplyCoupon = () => {
    const code = inputCode.trim().toUpperCase();
    if (!code) return;

    if (code === 'WELCOME100') {
      setDiscountAmount(100);
      setCouponCode(code);
      setIsApplied(true);
      toast.success('Coupon Applied Successfully!', {
        description: 'You saved ₹100 on your first appliance reservation!'
      });
    } else if (code === 'RENT50') {
      setDiscountAmount(50);
      setCouponCode(code);
      setIsApplied(true);
      toast.success('Coupon Applied Successfully!', {
        description: 'You saved ₹50 on your appliance booking.'
      });
    } else {
      toast.error('Invalid Coupon Code', {
        description: 'Please try WELCOME100 or RENT50 for testing.'
      });
    }
  };

  const handleRemoveCoupon = () => {
    setInputCode('');
    setCouponCode('');
    setDiscountAmount(0);
    setIsApplied(false);
    toast.success('Coupon Code Removed.');
  };

  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
        Promo Coupons
      </label>

      {isApplied ? (
        /* Applied state badge card */
        <div className="flex items-center justify-between p-3.5 rounded-2xl border border-emerald-200 bg-emerald-500/[0.01] dark:border-emerald-950/20 text-left animate-in zoom-in duration-200">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Check className="h-4 w-4 stroke-[3px]" />
            </div>
            <div>
              <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                {couponCode} Applied
              </span>
              <span className="text-[10px] text-gray-400 font-bold block leading-none pt-0.5">
                Saved ₹{discountAmount} on Platform Booking
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemoveCoupon}
            className="h-6 w-6 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center text-gray-400 hover:text-red-500 cursor-pointer select-none transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        /* Unapplied input block */
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 shrink-0 select-none">
              <Tag className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Enter Coupon Code (e.g. WELCOME100)"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              className="w-full h-11 pl-11 pr-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-250 dark:border-gray-800 text-xs font-black uppercase tracking-wider focus:border-blue-500 outline-none"
            />
          </div>
          
          <button
            type="button"
            onClick={handleApplyCoupon}
            disabled={!inputCode.trim()}
            className={cn(
              "h-11 px-5 rounded-xl text-xs font-black transition-all cursor-pointer active:scale-98 select-none shrink-0 shadow-sm",
              inputCode.trim()
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-100 dark:bg-gray-850 text-gray-400 cursor-not-allowed shadow-none"
            )}
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
}
