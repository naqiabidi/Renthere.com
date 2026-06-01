'use client';

import React from 'react';
import { X, Calendar, MapPin, Truck, Wrench, ShieldCheck, Mail, MessageSquare, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BookingItem } from '@/lib/store';

interface BookingDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: BookingItem | null;
}

interface TimelineStep {
  label: string;
  desc: string;
  isCompleted: boolean;
  isActive: boolean;
}

export default function BookingDetailsModal({
  isOpen,
  onClose,
  booking,
}: BookingDetailsModalProps) {
  if (!isOpen || !booking) return null;

  const formatDateStr = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  // Compile Dynamic Timeline Stages based on booking status
  const getTimelineSteps = (status: BookingItem['status']): TimelineStep[] => {
    const steps = [
      { label: 'Booking Requested', desc: 'Awaiting owner review', isCompleted: true, isActive: status === 'Pending' },
      { label: 'Owner Approved', desc: 'Lender locked dates', isCompleted: status !== 'Pending' && status !== 'Rejected' && status !== 'Cancelled', isActive: status === 'Approved' },
      { label: 'Payment Completed', desc: 'Escrow deposit funded', isCompleted: status !== 'Pending' && status !== 'Approved' && status !== 'Rejected' && status !== 'Cancelled', isActive: false },
      { label: 'Rental Active', desc: 'Appliance delivered', isCompleted: status === 'Active' || status === 'Completed', isActive: status === 'Active' },
      { label: 'Rental Completed', desc: 'Appliance returned safely', isCompleted: status === 'Completed', isActive: status === 'Completed' },
    ];

    if (status === 'Rejected') {
      steps[1] = { label: 'Request Rejected', desc: 'Lender declined availability', isCompleted: false, isActive: true };
    } else if (status === 'Cancelled') {
      steps[0] = { label: 'Request Cancelled', desc: 'Lender/Tenant canceled lease', isCompleted: false, isActive: true };
    }

    return steps;
  };

  const steps = getTimelineSteps(booking.status);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      
      {/* Modal Container sheet wrapper */}
      <div className="relative w-full max-w-lg bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl overflow-hidden shadow-2xl text-left animate-in zoom-in duration-300 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-gray-100 dark:border-gray-850 flex justify-between items-center bg-gray-50/50 dark:bg-[#070a14]/60">
          <div>
            <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
              Booking Reservation Invoice
            </h3>
            <p className="text-[10px] text-gray-400 mt-0.5 font-bold uppercase tracking-wider">
              Reference ID: {booking.id.toUpperCase()}
            </p>
          </div>
          
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-full border border-gray-150 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-850 flex items-center justify-center text-gray-400 hover:text-gray-950 dark:hover:text-white cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable details fields layout */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* 1. Appliance visual details */}
          <div className="flex gap-4 items-start bg-gray-50/50 dark:bg-[#070a14]/40 p-4 rounded-2xl border border-gray-150 dark:border-gray-850">
            <div className="h-16 w-16 rounded-xl border border-gray-200 dark:border-gray-850 overflow-hidden flex items-center justify-center bg-white shrink-0">
              <img src={booking.image} alt={booking.name} className="h-full w-full object-cover" />
            </div>
            
            <div className="space-y-1">
              <span className="text-[9px] font-black uppercase text-blue-600 bg-blue-50 dark:bg-blue-950/20 px-2 py-0.5 rounded border border-blue-100/50 select-none">
                Lease Record
              </span>
              <h4 className="font-extrabold text-sm text-gray-950 dark:text-white leading-tight mt-1">
                {booking.name}
              </h4>
              <p className="text-[10px] text-gray-400 font-bold block">
                📍 Lucknow, Uttar Pradesh • Owner: Rahul Sharma
              </p>
            </div>
          </div>

          {/* 2. Interactive vertical progress timeline tracker */}
          <div className="space-y-3.5">
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none">
              Reservation Timeline Status
            </span>

            <div className="space-y-4 relative pl-5 border-l-2 border-gray-100 dark:border-gray-800 ml-2.5 pt-1">
              {steps.map((step, idx) => {
                const isCheck = step.isCompleted;
                const isAct = step.isActive;
                const isFail = booking.status === 'Cancelled' || booking.status === 'Rejected';

                return (
                  <div key={idx} className="relative text-left">
                    {/* Visual node circle */}
                    <div className={cn(
                      "absolute -left-[29px] top-0 h-4.5 w-4.5 rounded-full border-2 flex items-center justify-center shrink-0 z-10 transition-colors duration-300",
                      isCheck
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : isAct
                        ? isFail
                          ? "bg-red-500 border-red-500 text-white animate-pulse"
                          : "bg-blue-600 border-blue-600 text-white animate-pulse"
                        : "bg-white border-gray-250 dark:bg-gray-900 dark:border-gray-800"
                    )}>
                      {isCheck && <span className="text-[8px] font-black">✓</span>}
                    </div>

                    {/* Step details metadata */}
                    <div className="space-y-0.5">
                      <span className={cn(
                        "text-xs font-black uppercase tracking-wider block",
                        isCheck || isAct ? "text-gray-950 dark:text-white" : "text-gray-400"
                      )}>
                        {step.label}
                      </span>
                      <span className="text-[10px] text-gray-450 dark:text-gray-400 font-semibold block leading-normal">
                        {step.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <hr className="border-gray-100 dark:border-gray-850" />

          {/* 3. Delivery address & Owner Card details */}
          <div className="grid sm:grid-cols-2 gap-6">
            
            {/* Delivery address */}
            <div className="space-y-2">
              <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none">
                Delivery Details
              </span>
              <div className="flex gap-2 items-start">
                <MapPin className="h-4.5 w-4.5 text-blue-500 shrink-0 mt-0.5" />
                <p className="text-xs font-bold text-gray-700 dark:text-gray-300 leading-relaxed">
                  {booking.address || 'Sector 14, Indiranagar, Lucknow, UP - 226016'}
                </p>
              </div>
            </div>

            {/* Owner Details Card */}
            <div className="space-y-2">
              <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none">
                Lender Support
              </span>
              
              <div className="p-3 rounded-2xl border border-gray-150 dark:border-gray-850 bg-gray-50/50 dark:bg-[#070a14]/60 space-y-2">
                <span className="text-xs font-black text-gray-850 dark:text-white block">
                  Rahul Sharma
                </span>
                
                <div className="flex gap-1.5 pt-1">
                  <button
                    type="button"
                    className="flex-1 flex items-center justify-center gap-1 h-7 rounded-lg border border-gray-200 hover:bg-gray-100 text-[10px] font-black uppercase text-gray-650 cursor-pointer"
                  >
                    <Mail className="h-3 w-3 text-blue-550" />
                    <span>Email</span>
                  </button>
                  <button
                    type="button"
                    className="flex-1 flex items-center justify-center gap-1 h-7 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-black uppercase cursor-pointer"
                  >
                    <MessageSquare className="h-3 w-3 text-white" />
                    <span>Chat</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

          <hr className="border-gray-100 dark:border-gray-850" />

          {/* 4. Complete Invoice details breakdown */}
          <div className="space-y-3">
            <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none">
              Invoice Breakdown
            </span>

            <div className="space-y-2 text-xs font-bold text-gray-650 dark:text-gray-300">
              <div className="flex justify-between">
                <span className="text-gray-405">Subtotal Rental Cost</span>
                <span>{booking.subtotal || '₹1,995'}</span>
              </div>

              {booking.deliveryRequired && (
                <div className="flex justify-between">
                  <span className="text-gray-405"> Fulfillments Delivery</span>
                  <span>₹250</span>
                </div>
              )}

              {booking.installationRequired && (
                <div className="flex justify-between">
                  <span className="text-gray-405">Setup & Installation</span>
                  <span>₹150</span>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-gray-405">Escrow Security Deposit (Refundable)</span>
                <span>{booking.securityDeposit || '₹2,000'}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-405">Platform Fee</span>
                <span>{booking.platformFee || '₹99'}</span>
              </div>

              {booking.couponApplied && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-extrabold bg-emerald-50 dark:bg-emerald-950/20 px-2 py-1 rounded">
                  <span>Promo savings ({booking.couponApplied})</span>
                  <span>- ₹100</span>
                </div>
              )}

              <div className="flex justify-between text-sm font-black text-gray-900 dark:text-white pt-2.5 border-t border-gray-100 dark:border-gray-850">
                <span>Platform Payment Due</span>
                <span className="text-blue-600 dark:text-blue-400 text-base">{booking.price}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer closing button */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-850 bg-gray-50/50 dark:bg-[#070a14]/60 text-right">
          <button
            type="button"
            onClick={onClose}
            className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md cursor-pointer active:scale-98 select-none transition-all"
          >
            Close Details
          </button>
        </div>

      </div>

    </div>
  );
}
