'use client';

import React from 'react';
import { X, Calendar, MapPin, Truck, Wrench, ShieldCheck, LifeBuoy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReviewBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  details: {
    title: string;
    startDate: string;
    endDate: string;
    duration: number;
    pricePerDay: string;
    subtotal: number;
    securityDeposit: number;
    platformFee: number;
    discountAmount: number;
    deliveryRequired: boolean;
    installationRequired: boolean;
    address: string;
    notes?: string;
  };
}

export default function ReviewBookingModal({
  isOpen,
  onClose,
  onConfirm,
  details,
}: ReviewBookingModalProps) {
  if (!isOpen) return null;

  const formatDateStr = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const deliveryCost = details.deliveryRequired ? 250 : 0;
  const installationCost = details.installationRequired ? 150 : 0;
  const finalTotal = details.subtotal + details.securityDeposit + details.platformFee + deliveryCost + installationCost - details.discountAmount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      
      {/* Modal Card wrapper */}
      <div className="relative w-full max-w-lg bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl overflow-hidden shadow-2xl text-left animate-in zoom-in duration-300 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-gray-100 dark:border-gray-850 flex justify-between items-center bg-gray-50/50 dark:bg-[#070a14]/60">
          <div>
            <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
              Verify Booking Details
            </h3>
            <p className="text-[10px] text-gray-400 mt-0.5 font-bold uppercase tracking-wider">
              Timeline Step 3 of 4: Review Details
            </p>
          </div>
          
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-full border border-gray-150 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-850 flex items-center justify-center text-gray-400 hover:text-gray-900 cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable specs checklists */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* 1. Product & dates review */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none">
              Reservation Summary
            </h4>
            
            <div className="space-y-2">
              <span className="text-sm font-black text-gray-950 dark:text-white leading-tight block">
                {details.title}
              </span>
              
              <div className="flex items-center gap-1.5 text-xs font-bold text-gray-650 dark:text-gray-300">
                <Calendar className="h-4 w-4 text-blue-500 shrink-0" />
                <span>Lease: {formatDateStr(details.startDate)} to {formatDateStr(details.endDate)} ({details.duration} Days)</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-bold text-gray-650 dark:text-gray-300">
                <MapPin className="h-4 w-4 text-blue-500 shrink-0" />
                <span className="truncate">Delivery address: {details.address}</span>
              </div>
            </div>
          </div>

          <hr className="border-gray-100 dark:border-gray-850" />

          {/* 2. Logistics & Notes */}
          <div className="space-y-3.5">
            <h4 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none">
              Logistics & P2P Details
            </h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-600 dark:text-gray-300">
                <Truck className="h-4.5 w-4.5 text-blue-500" />
                <span>Delivery: {details.deliveryRequired ? 'Required' : 'Self Pickup'}</span>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-gray-600 dark:text-gray-300">
                <Wrench className="h-4.5 w-4.5 text-blue-500" />
                <span>Installation: {details.installationRequired ? 'Professional' : 'None'}</span>
              </div>
            </div>

            {details.notes && (
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-955 border border-gray-150 dark:border-gray-850 text-left">
                <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block mb-1">
                  Special Notes for Owner
                </span>
                <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-relaxed italic">
                  &ldquo;{details.notes}&rdquo;
                </p>
              </div>
            )}
          </div>

          <hr className="border-gray-100 dark:border-gray-850" />

          {/* 3. Pricing Breakdown */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none">
              Final Cost Details
            </h4>

            <div className="space-y-2 text-xs font-bold text-gray-650 dark:text-gray-300">
              <div className="flex justify-between">
                <span className="text-gray-400">Appliance Rental ({details.pricePerDay} x {details.duration} days)</span>
                <span>₹{details.subtotal}</span>
              </div>

              {details.deliveryRequired && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Fulfillment Shipping</span>
                  <span>₹250</span>
                </div>
              )}

              {details.installationRequired && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Professional Setup</span>
                  <span>₹150</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-gray-400">Refundable Security Deposit</span>
                <span>₹{details.securityDeposit}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">Platform Insurance Fee</span>
                <span>₹{details.platformFee}</span>
              </div>

              {details.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-extrabold bg-emerald-50 dark:bg-emerald-950/20 px-2 py-1 rounded">
                  <span>Savings Discount</span>
                  <span>- ₹{details.discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between text-sm font-black text-gray-900 dark:text-white pt-2.5 border-t border-gray-100 dark:border-gray-850">
                <span>Total Payment Due</span>
                <span className="text-blue-600 dark:text-blue-400 text-lg">₹{finalTotal}</span>
              </div>
            </div>
          </div>

          {/* 4. Owner approval alert warning */}
          <div className="p-3.5 rounded-2xl border border-blue-100 bg-blue-500/[0.01] dark:border-blue-950/20 flex gap-3 text-left">
            <ShieldCheck className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest block leading-none">
                Lender Guarantee
              </span>
              <p className="text-[11px] font-semibold text-gray-600 dark:text-gray-400 leading-normal">
                Your card will not be charged yet. The deposit and platform fee will hold in escrow only once the owner approves your booking request.
              </p>
            </div>
          </div>

        </div>

        {/* Modal Buttons Footer */}
        <div className="p-5 border-t border-gray-100 dark:border-gray-850 bg-gray-50/50 dark:bg-[#070a14]/60 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-11 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-xs font-black cursor-pointer active:scale-98 select-none transition-all"
          >
            Modify Details
          </button>
          
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/10 cursor-pointer active:scale-98 select-none transition-all text-center flex items-center justify-center gap-1.5"
          >
            <ShieldCheck className="h-4.5 w-4.5" />
            <span>Confirm Reservation</span>
          </button>
        </div>

      </div>

    </div>
  );
}
