'use client';

import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, RefreshCw, Sparkles } from 'lucide-react';
import { useDashboardStore, BookingItem } from '@/lib/store';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface ExtensionRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: BookingItem | null;
}

export default function ExtensionRequestModal({
  isOpen,
  onClose,
  booking,
}: ExtensionRequestModalProps) {
  const { extendBookingDays } = useDashboardStore();
  const [additionalDays, setAdditionalDays] = useState(3);
  const [dailyRate, setDailyRate] = useState(250);

  // Extrapolate daily rate from booking total price / duration
  useEffect(() => {
    if (booking) {
      const durNum = parseInt(booking.duration) || 5;
      const priceNum = parseFloat(booking.price.replace(/[^0-9]/g, '')) || 1000;
      // Subtract security deposit (approx 50% or fixed 1000/2000 from price) to find true daily rate
      const trueSubtotal = booking.subtotal
        ? parseFloat(booking.subtotal.replace(/[^0-9]/g, ''))
        : priceNum - 1500; // rough fallback subtraction of deposit
      
      setDailyRate(Math.max(Math.round(trueSubtotal / durNum), 50));
    }
  }, [booking]);

  if (!isOpen || !booking) return null;

  const additionalCost = dailyRate * additionalDays;

  const handleConfirmExtension = () => {
    extendBookingDays(booking.id, additionalDays, additionalCost);
    onClose();
    toast.success('Extension Request Submitted!', {
      description: `Requested +${additionalDays} days for "${booking.name}". Additional cost ₹${additionalCost}.`
    });
  };

  const getNewEndDateStr = () => {
    if (!booking.endDate) return '';
    const date = new Date(booking.endDate);
    date.setDate(date.getDate() + additionalDays);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      
      {/* Modal Container Card */}
      <div className="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-6 shadow-2xl text-left animate-in zoom-in duration-300">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-850">
          <div className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5 text-blue-500 shrink-0" />
            <h3 className="text-sm font-black text-gray-905 dark:text-white uppercase tracking-wider">
              Request Rental Extension
            </h3>
          </div>
          
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-full border border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 flex items-center justify-center text-gray-400 hover:text-gray-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content Details */}
        <div className="py-4 space-y-6">
          
          {/* Appliance name */}
          <div className="space-y-1">
            <span className="text-[9px] font-black uppercase text-blue-600 bg-blue-50 dark:bg-blue-950/20 px-2 py-0.5 rounded border border-blue-100/50 select-none block w-fit">
              Active Booking Lease
            </span>
            <span className="text-sm font-extrabold text-gray-950 dark:text-white mt-1 block">
              {booking.name}
            </span>
            <span className="text-[10px] text-gray-400 font-bold block">
              Current end lease: {formatDateStr(booking.endDate)} (Duration: {booking.duration})
            </span>
          </div>

          {/* Slider input */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-extrabold text-gray-650 dark:text-gray-300">
              <span>Request Additional Days</span>
              <span className="text-blue-600 dark:text-blue-400 font-black">+ {additionalDays} Days</span>
            </div>

            <input
              type="range"
              min="1"
              max="14"
              value={additionalDays}
              onChange={(e) => setAdditionalDays(parseInt(e.target.value))}
              className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            
            <div className="flex justify-between text-[9px] text-gray-400 font-bold">
              <span>+1 Day</span>
              <span>+14 Days Limit</span>
            </div>
          </div>

          {/* Dynamic Price recalculations box */}
          <div className="rounded-2xl border border-blue-100 bg-blue-500/[0.01] dark:border-blue-950/20 p-4 space-y-3">
            <div className="flex gap-2.5">
              <Sparkles className="h-4.5 w-4.5 text-blue-550 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest block leading-none">
                  Extension Cost Estimator
                </span>
                <span className="text-xs font-black text-gray-900 dark:text-white block pt-1">
                  ₹{dailyRate}/day x {additionalDays} days = ₹{additionalCost}
                </span>
              </div>
            </div>

            {/* Projected Date Extensions */}
            <div className="pt-2 border-t border-blue-100/50 dark:border-blue-950/30 text-[10px] text-gray-450 dark:text-gray-400 font-bold">
              🗓 Projected new lease end date: <span className="text-gray-850 dark:text-white font-extrabold">{getNewEndDateStr()}</span>
            </div>
          </div>

        </div>

        {/* Modal Buttons Footer */}
        <div className="pt-4 border-t border-gray-100 dark:border-gray-850 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-10 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 text-xs font-black cursor-pointer active:scale-98"
          >
            Cancel
          </button>
          
          <button
            type="button"
            onClick={handleConfirmExtension}
            className="flex-1 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md cursor-pointer active:scale-98 flex items-center justify-center gap-1.5"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Confirm Request</span>
          </button>
        </div>

      </div>

    </div>
  );
}

// Format Date helper inside local component scope
function formatDateStr(dateStr?: string) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
