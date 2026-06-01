'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, DollarSign, ShieldAlert, Award } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface PricingData {
  pricePerDay: string;
  weeklyPrice?: string;
  monthlyPrice?: string;
  securityDeposit: string;
}

interface PricingSectionProps {
  category: string;
  condition: string;
  data: Partial<PricingData>;
  onChange: (updates: Partial<PricingData>) => void;
  onNext: () => void;
  onPrev: () => void;
  onSaveDraft: () => void;
}

// Recommended prices depending on category and condition multipliers
interface PricingRange {
  min: number;
  max: number;
  deposit: number;
}

const CATEGORY_RANGES: Record<string, PricingRange> = {
  'Air Conditioner': { min: 300, max: 450, deposit: 2500 },
  'Refrigerator': { min: 180, max: 280, deposit: 2000 },
  'Washing Machine': { min: 140, max: 220, deposit: 1800 },
  'Television': { min: 200, max: 350, deposit: 2500 },
  'Cooler': { min: 80, max: 150, deposit: 1000 },
  'Microwave': { min: 100, max: 160, deposit: 1200 },
  'Water Purifier': { min: 70, max: 110, deposit: 1000 },
  'Generator': { min: 450, max: 800, deposit: 4000 },
};

const CONDITION_MULTIPLIERS: Record<string, number> = {
  'New': 1.25,
  'Like New': 1.1,
  'Good': 1.0,
  'Fair': 0.85,
};

export default function PricingSection({
  category,
  condition,
  data,
  onChange,
  onNext,
  onPrev,
  onSaveDraft,
}: PricingSectionProps) {
  const [pricePerDay, setPricePerDay] = useState(data.pricePerDay || '');
  const [weeklyPrice, setWeeklyPrice] = useState(data.weeklyPrice || '');
  const [monthlyPrice, setMonthlyPrice] = useState(data.monthlyPrice || '');
  const [securityDeposit, setSecurityDeposit] = useState(data.securityDeposit || '');
  
  // Validation state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Dynamic AI pricing parameters
  const [aiRange, setAiRange] = useState<PricingRange>({ min: 150, max: 250, deposit: 1500 });

  useEffect(() => {
    // Calculate category recommended pricing
    const baseRange = CATEGORY_RANGES[category] || { min: 100, max: 200, deposit: 1200 };
    const multiplier = CONDITION_MULTIPLIERS[condition] || 1.0;
    
    setAiRange({
      min: Math.round(baseRange.min * multiplier),
      max: Math.round(baseRange.max * multiplier),
      deposit: Math.round(baseRange.deposit * multiplier),
    });
  }, [category, condition]);

  // Sync state upward
  useEffect(() => {
    onChange({
      pricePerDay,
      weeklyPrice,
      monthlyPrice,
      securityDeposit,
    });
  }, [pricePerDay, weeklyPrice, monthlyPrice, securityDeposit]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    const daily = parseFloat(pricePerDay.replace(/[^0-9.]/g, ''));
    if (!pricePerDay) {
      newErrors.pricePerDay = 'Daily rental price is required.';
    } else if (isNaN(daily) || daily <= 0) {
      newErrors.pricePerDay = 'Please enter a valid price.';
    }

    const deposit = parseFloat(securityDeposit.replace(/[^0-9.]/g, ''));
    if (!securityDeposit) {
      newErrors.securityDeposit = 'Security deposit is required.';
    } else if (isNaN(deposit) || deposit < 0) {
      newErrors.securityDeposit = 'Please enter a valid deposit.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onNext();
    } else {
      setTouched({
        pricePerDay: true,
        securityDeposit: true,
      });
    }
  };

  // Helper to format values as currency
  const formatCurrency = (val: string) => {
    const cleaned = val.replace(/[^0-9]/g, '');
    return cleaned ? `₹${cleaned}` : '';
  };

  const handleApplyRecommended = () => {
    const midPrice = Math.round((aiRange.min + aiRange.max) / 2);
    setPricePerDay(`₹${midPrice}`);
    setSecurityDeposit(`₹${aiRange.deposit}`);
    
    // Auto populate weekly/monthly discounts
    const weeklyDisc = Math.round(midPrice * 7 * 0.9); // 10% discount
    const monthlyDisc = Math.round(midPrice * 30 * 0.75); // 25% discount
    setWeeklyPrice(`₹${weeklyDisc}`);
    setMonthlyPrice(`₹${monthlyDisc}`);

    toast.success('Recommended rates applied successfully!', {
      description: 'Pricing and deposit optimized for fast rentals.'
    });
  };

  const dailyNum = parseFloat(pricePerDay.replace(/[^0-9]/g, '')) || 0;
  const isOptimal = dailyNum >= aiRange.min && dailyNum <= aiRange.max;

  return (
    <form onSubmit={handleNextClick} className="space-y-6">
      
      {/* 1. Header Details */}
      <div>
        <h3 className="text-sm font-extrabold text-gray-900 dark:text-white">
          Set Rental Pricing
        </h3>
        <p className="text-[11px] text-gray-455 dark:text-gray-400 mt-0.5">
          Establish competitive rates to attract renters while maintaining equipment security.
        </p>
      </div>

      {/* 2. Core inputs grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        
        {/* Daily Rental Price */}
        <div className="space-y-2">
          <label className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-1">
            <span>Daily Price</span>
            <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-extrabold text-sm select-none">
              ₹
            </span>
            <input
              type="text"
              placeholder="e.g. 399"
              value={pricePerDay.replace('₹', '')}
              onChange={(e) => {
                setPricePerDay(formatCurrency(e.target.value));
                setTouched({ ...touched, pricePerDay: true });
              }}
              className={cn(
                "w-full h-11 pl-8 pr-16 rounded-xl border bg-white dark:bg-gray-900 border-gray-250 dark:border-gray-800 text-gray-850 dark:text-gray-200 text-sm font-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all",
                errors.pricePerDay && touched.pricePerDay && "border-red-500 focus:border-red-500 focus:ring-red-500/10"
              )}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-450 uppercase select-none">
              / Day
            </span>
          </div>
          {errors.pricePerDay && touched.pricePerDay && (
            <p className="text-[11px] text-red-500 font-extrabold select-none leading-none">{errors.pricePerDay}</p>
          )}
        </div>

        {/* Security Deposit */}
        <div className="space-y-2">
          <label className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-1">
            <span>Refundable Security Deposit</span>
            <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-extrabold text-sm select-none">
              ₹
            </span>
            <input
              type="text"
              placeholder="e.g. 2000"
              value={securityDeposit.replace('₹', '')}
              onChange={(e) => {
                setSecurityDeposit(formatCurrency(e.target.value));
                setTouched({ ...touched, securityDeposit: true });
              }}
              className={cn(
                "w-full h-11 pl-8 pr-16 rounded-xl border bg-white dark:bg-gray-900 border-gray-250 dark:border-gray-800 text-gray-855 dark:text-gray-200 text-sm font-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all",
                errors.securityDeposit && touched.securityDeposit && "border-red-500 focus:border-red-500 focus:ring-red-500/10"
              )}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400 uppercase select-none">
              Refundable
            </span>
          </div>
          {errors.securityDeposit && touched.securityDeposit && (
            <p className="text-[11px] text-red-500 font-extrabold select-none leading-none">{errors.securityDeposit}</p>
          )}
        </div>

      </div>

      {/* 3. Price Recommendation Box */}
      <div className={cn(
        "rounded-2xl border p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between transition-all duration-300",
        isOptimal
          ? "border-emerald-250 bg-emerald-500/[0.02] dark:border-emerald-950/40"
          : "border-blue-200 bg-blue-500/[0.02] dark:border-blue-950/20"
      )}>
        <div className="flex gap-3">
          <div className={cn(
            "h-10 w-10 shrink-0 rounded-xl flex items-center justify-center transition-colors",
            isOptimal ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400" : "bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400"
          )}>
            <Sparkles className="h-5 w-5" />
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
              AI Market Recommendation
            </span>
            <p className="text-sm font-black text-gray-900 dark:text-white leading-tight">
              Recommended: ₹{aiRange.min}–₹{aiRange.max}/day
            </p>
            <p className="text-xs text-gray-450 dark:text-gray-400 leading-normal">
              Based on condition ({condition}) & average demand for {category}s in Lucknow.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleApplyRecommended}
          className="shrink-0 h-9.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm active:scale-98 transition-all cursor-pointer"
        >
          ⚡ Apply Suggested Price
        </button>
      </div>

      {/* 4. Optional discount sections */}
      <div className="space-y-3.5 pt-4 border-t border-gray-100 dark:border-gray-850">
        <div>
          <span className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
            Discount Rates (Optional)
          </span>
          <p className="text-[10px] text-gray-450 dark:text-gray-500 leading-normal mt-0.5">
            Lenders who offer discounts for longer durations secure rentals 75% faster.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {/* Weekly Price */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-gray-650 dark:text-gray-300">
              Weekly Booking Price
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-extrabold text-sm select-none">
                ₹
              </span>
              <input
                type="text"
                placeholder="e.g. 2500"
                value={weeklyPrice.replace('₹', '')}
                onChange={(e) => setWeeklyPrice(formatCurrency(e.target.value))}
                className="w-full h-10 pl-8 pr-16 rounded-xl border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-850 dark:text-gray-200 text-xs font-black focus:border-blue-500 outline-none transition-all"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400 uppercase select-none">
                / 7 Days
              </span>
            </div>
          </div>

          {/* Monthly Price */}
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-gray-650 dark:text-gray-300">
              Monthly Booking Price
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-extrabold text-sm select-none">
                ₹
              </span>
              <input
                type="text"
                placeholder="e.g. 7500"
                value={monthlyPrice.replace('₹', '')}
                onChange={(e) => setMonthlyPrice(formatCurrency(e.target.value))}
                className="w-full h-10 pl-8 pr-16 rounded-xl border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-850 dark:text-gray-200 text-xs font-black focus:border-blue-500 outline-none transition-all"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400 uppercase select-none">
                / 30 Days
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Button Controls */}
      <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrev}
          className="h-11 px-5 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all flex items-center gap-1"
        >
          <span>← Back</span>
        </button>

        <button
          type="button"
          onClick={onSaveDraft}
          className="h-11 px-5 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all"
        >
          📁 Save Draft
        </button>

        <button
          type="submit"
          className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/10 cursor-pointer active:scale-98 transition-all flex items-center gap-1.5"
        >
          <span>Continue</span>
          <span>→</span>
        </button>
      </div>

    </form>
  );
}
