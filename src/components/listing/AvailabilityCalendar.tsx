'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, AlertCircle, Sparkles, Check, Info } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface AvailabilityData {
  minRental: number;
  maxRental: number;
  deliveryAvailable: boolean;
  installationAvailable: boolean;
  blockedDates: string[];
}

interface AvailabilityCalendarProps {
  data: Partial<AvailabilityData>;
  onChange: (updates: Partial<AvailabilityData>) => void;
  onNext: () => void;
  onPrev: () => void;
  onSaveDraft: () => void;
}

export default function AvailabilityCalendar({
  data,
  onChange,
  onNext,
  onPrev,
  onSaveDraft,
}: AvailabilityCalendarProps) {
  const [minRental, setMinRental] = useState(data.minRental || 2);
  const [maxRental, setMaxRental] = useState(data.maxRental || 30);
  const [deliveryAvailable, setDeliveryAvailable] = useState(data.deliveryAvailable ?? true);
  const [installationAvailable, setInstallationAvailable] = useState(data.installationAvailable ?? false);
  const [blockedDates, setBlockedDates] = useState<string[]>(data.blockedDates || []);

  // Sync component state upward
  useEffect(() => {
    onChange({
      minRental,
      maxRental,
      deliveryAvailable,
      installationAvailable,
      blockedDates,
    });
  }, [minRental, maxRental, deliveryAvailable, installationAvailable, blockedDates]);

  // Build Calendar Days for the current month
  const getCalendarDays = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // 0-indexed
    
    // First day of current month
    const firstDayIndex = new Date(year, month, 1).getDay(); // Day of week (0-6)
    // Last date of current month
    const lastDate = new Date(year, month + 1, 0).getDate();

    const days: { dateStr: string; dayNum: number; isPadding: boolean }[] = [];
    
    // Padding days from previous month
    for (let i = firstDayIndex; i > 0; i--) {
      days.push({
        dateStr: `prev-${i}`,
        dayNum: new Date(year, month, 0).getDate() - i + 1,
        isPadding: true,
      });
    }

    // Days in current month
    for (let i = 1; i <= lastDate; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      days.push({
        dateStr,
        dayNum: i,
        isPadding: false,
      });
    }

    return days;
  };

  const handleDateClick = (dateStr: string, isPadding: boolean) => {
    if (isPadding) return;

    if (blockedDates.includes(dateStr)) {
      setBlockedDates(blockedDates.filter(d => d !== dateStr));
      toast.success('Date marked as Available!', {
        description: `Renters can now book on ${dateStr}.`
      });
    } else {
      setBlockedDates([...blockedDates, dateStr]);
      toast.warning('Date Blocked Successfully!', {
        description: `Renters cannot book your appliance on ${dateStr}.`
      });
    }
  };

  const days = getCalendarDays();
  const monthName = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      
      {/* 1. Header Details */}
      <div>
        <h3 className="text-sm font-extrabold text-gray-900 dark:text-white">
          When Is It Available?
        </h3>
        <p className="text-[11px] text-gray-455 dark:text-gray-400 mt-0.5">
          Select dates you want to block (already rented, personal use, or maintenance days).
        </p>
      </div>

      {/* 2. Calendar Grid block */}
      <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm space-y-4">
        
        {/* Calendar Header Month Name */}
        <div className="flex justify-between items-center px-1">
          <span className="text-xs font-black text-gray-850 dark:text-white flex items-center gap-1.5">
            <Calendar className="h-4.5 w-4.5 text-blue-500 shrink-0" />
            <span>{monthName}</span>
          </span>
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
            Click days to block / unblock
          </span>
        </div>

        {/* Calendar Grid Week Days Label */}
        <div className="grid grid-cols-7 text-center gap-1 text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">
          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day) => {
            const isBlocked = blockedDates.includes(day.dateStr);
            const isToday = !day.isPadding && new Date().getDate() === day.dayNum;

            return (
              <button
                key={day.dateStr}
                type="button"
                onClick={() => handleDateClick(day.dateStr, day.isPadding)}
                disabled={day.isPadding}
                className={cn(
                  "aspect-square flex flex-col items-center justify-center rounded-xl text-xs font-bold transition-all relative border",
                  day.isPadding
                    ? "text-gray-250 bg-gray-50/20 border-transparent dark:text-gray-800 dark:bg-transparent"
                    : isBlocked
                    ? "bg-red-500 border-red-500 hover:bg-red-600 text-white font-black shadow-sm"
                    : "bg-white hover:bg-gray-50 border-gray-150 text-gray-700 hover:border-gray-300 dark:bg-gray-900 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-850",
                  isToday && !isBlocked && "border-blue-600 ring-2 ring-blue-500/10 text-blue-600 font-black"
                )}
              >
                <span>{day.dayNum}</span>
                
                {/* Visual indicator bar at the bottom */}
                {!day.isPadding && (
                  <span className={cn(
                    "h-1 w-1 rounded-full absolute bottom-1.5",
                    isBlocked
                      ? "bg-white"
                      : isToday
                      ? "bg-blue-500"
                      : "bg-emerald-500"
                  )} />
                )}
              </button>
            );
          })}
        </div>

        {/* Color Coding Legends */}
        <div className="flex flex-wrap gap-4 pt-3.5 border-t border-gray-100 dark:border-gray-850 justify-center text-[10px] font-black uppercase tracking-wider text-gray-400">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-emerald-500 shrink-0" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-red-500 shrink-0" />
            <span>Blocked (lender use/service)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-blue-600 shrink-0" />
            <span>Today</span>
          </div>
        </div>

      </div>

      {/* 3. Duration Limits Policies */}
      <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-850">
        <div>
          <span className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
            Rental Duration Rules
          </span>
          <p className="text-[10px] text-gray-450 mt-0.5">
            Establish the minimum and maximum lease durations you will accept.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {/* Min lease */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-extrabold text-gray-650 dark:text-gray-300">
              <span>Minimum Lease Period</span>
              <span className="text-blue-600 dark:text-blue-400 font-black">{minRental} Days</span>
            </div>
            
            <input
              type="range"
              min="1"
              max="14"
              value={minRental}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setMinRental(val);
                if (val > maxRental) setMaxRental(val + 1);
              }}
              className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Max lease */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-extrabold text-gray-650 dark:text-gray-300">
              <span>Maximum Lease Period</span>
              <span className="text-blue-600 dark:text-blue-400 font-black">{maxRental} Days</span>
            </div>
            
            <input
              type="range"
              min="15"
              max="180"
              value={maxRental}
              onChange={(e) => setMaxRental(Math.max(parseInt(e.target.value), minRental + 1))}
              className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>
      </div>

      {/* 4. Logistical toggles */}
      <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-850">
        <div>
          <span className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
            Logistical Services
          </span>
          <p className="text-[10px] text-gray-455 mt-0.5">
            Boost booking conversions by offering convenient delivery and installation.
          </p>
        </div>

        <div className="space-y-3.5">
          {/* Delivery Toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-150 dark:border-gray-850 bg-white dark:bg-gray-900 transition-colors">
            <div className="space-y-1">
              <span className="text-xs font-black text-gray-850 dark:text-white uppercase tracking-wider block">
                Offer Delivery?
              </span>
              <span className="text-[10px] text-gray-400 leading-normal block">
                Deliver the appliance directly to the tenant&apos;s home.
              </span>
            </div>

            {/* Custom switch */}
            <button
              type="button"
              onClick={() => setDeliveryAvailable(!deliveryAvailable)}
              className={cn(
                "w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer outline-none relative shrink-0",
                deliveryAvailable ? "bg-blue-600" : "bg-gray-250 dark:bg-gray-800"
              )}
            >
              <div className={cn(
                "h-5 w-5 rounded-full bg-white shadow-xs transition-transform duration-200",
                deliveryAvailable ? "translate-x-5" : "translate-x-0"
              )} />
            </button>
          </div>

          {/* Installation Toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-150 dark:border-gray-855 bg-white dark:bg-gray-900 transition-colors">
            <div className="space-y-1">
              <span className="text-xs font-black text-gray-850 dark:text-white uppercase tracking-wider block">
                Offer Professional Installation?
              </span>
              <span className="text-[10px] text-gray-400 leading-normal block">
                Help the tenant set up and test the appliance upon delivery.
              </span>
            </div>

            {/* Custom switch */}
            <button
              type="button"
              onClick={() => setInstallationAvailable(!installationAvailable)}
              className={cn(
                "w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer outline-none relative shrink-0",
                installationAvailable ? "bg-blue-600" : "bg-gray-250 dark:bg-gray-800"
              )}
            >
              <div className={cn(
                "h-5 w-5 rounded-full bg-white shadow-xs transition-transform duration-200",
                installationAvailable ? "translate-x-5" : "translate-x-0"
              )} />
            </button>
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
          className="h-11 px-5 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-855 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all"
        >
          📁 Save Draft
        </button>

        <button
          type="button"
          onClick={onNext}
          className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/10 cursor-pointer active:scale-98 transition-all flex items-center gap-1.5"
        >
          <span>Continue</span>
          <span>→</span>
        </button>
      </div>

    </div>
  );
}
