'use client';

import React from 'react';
import { X, Calendar, User, ShieldCheck, Mail, Phone, Landmark, MapPin, ClipboardList, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { OwnerRequest } from '@/lib/store';
import CustomerTrustCard from './CustomerTrustCard';
import EarningsPreview from './EarningsPreview';

interface RequestDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  booking: OwnerRequest | null;
}

export default function RequestDetailsDrawer({
  isOpen,
  onClose,
  booking
}: RequestDetailsDrawerProps) {
  if (!isOpen || !booking) return null;

  // Render Visual Timeline Steps
  const getTimelineSteps = () => {
    const status = booking.status;
    const isPending = status === 'Pending';
    const isApproved = status === 'Approved';
    const isActive = status === 'Active';
    const isCompleted = status === 'Completed';
    const isRejected = status === 'Rejected';

    return [
      {
        label: 'Booking Requested',
        desc: `Requested on ${booking.requestedOn}`,
        completed: true,
        active: isPending,
      },
      {
        label: isRejected ? 'Request Rejected' : 'Owner Approved',
        desc: isRejected 
          ? `Reason: ${booking.rejectReason || 'Unavailable'}` 
          : isPending 
            ? 'Awaiting your review' 
            : 'Escrow security hold established',
        completed: !isPending,
        active: isApproved || isRejected,
        isError: isRejected,
      },
      {
        label: 'Rental Active',
        desc: isActive 
          ? 'Appliance currently in possession' 
          : (isCompleted) 
            ? 'Rental lease concluded' 
            : 'Awaiting scheduled delivery',
        completed: isActive || isCompleted,
        active: isActive,
      },
      {
        label: 'Completed',
        desc: isCompleted ? 'Fulfillment verified, payout released' : 'Awaiting return validation',
        completed: isCompleted,
        active: isCompleted,
      }
    ];
  };

  const timelineSteps = getTimelineSteps();

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      
      {/* Dark Overlay backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
      />

      {/* Slide-in drawer container */}
      <div className="relative w-full sm:max-w-md h-full bg-white dark:bg-[#090d16] border-l border-gray-150 dark:border-gray-800 shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300 z-10 text-left">
        
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100 dark:border-gray-850 bg-white dark:bg-[#090d16] sticky top-0 z-10">
          <div className="space-y-0.5">
            <span className="text-[9px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest leading-none select-none">
              Operational Request Log
            </span>
            <h3 className="text-sm font-black text-gray-905 dark:text-white uppercase tracking-wider flex items-center gap-1.5 mt-0.5">
              <ClipboardList className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
              Request Details
            </h3>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-lg border border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 flex items-center justify-center text-gray-450 hover:text-gray-950 dark:hover:text-white cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable details panel */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Renter Profile details */}
          <div className="flex items-center gap-4 bg-gray-50/50 dark:bg-gray-950/20 p-4 rounded-2xl border border-gray-100 dark:border-gray-850">
            <img
              src={booking.renterAvatar}
              alt={booking.renterName}
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150';
              }}
              className="h-12 w-12 rounded-full border border-gray-200 object-cover shrink-0"
            />
            <div className="min-w-0">
              <h4 className="font-extrabold text-sm text-gray-950 dark:text-white flex items-center gap-1.5 truncate">
                {booking.renterName}
                {booking.renterVerified && (
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                )}
              </h4>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 font-bold block mt-0.5 select-none">
                Customer account type: Standard Peer
              </p>
              
              <div className="flex items-center gap-3 mt-1.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 leading-none">
                <span className="flex items-center gap-1">
                  <Mail className="h-3 w-3 shrink-0" />
                  {booking.renterEmail}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="h-3 w-3 shrink-0" />
                  {booking.renterPhone}
                </span>
              </div>
            </div>
          </div>

          {/* Renter trust statistics */}
          <CustomerTrustCard
            renterName={booking.renterName}
            renterVerified={booking.renterVerified}
            renterJoinedYear={booking.renterJoinedYear}
            renterCompletedRentals={booking.renterCompletedRentals}
            renterRating={booking.renterRating}
          />

          {/* Appliance specifications */}
          <div className="space-y-2.5">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block leading-none select-none">
              Appliance Specifications
            </span>

            <div className="p-4 rounded-2xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 space-y-3">
              <div className="flex gap-3">
                <img
                  src={booking.applianceImage}
                  alt={booking.applianceName}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                  className="h-10 w-10 rounded-lg object-cover border border-gray-150 dark:border-gray-850 shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[9px] font-black uppercase text-blue-600 dark:text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded-md leading-none select-none">
                    {booking.applianceCategory}
                  </span>
                  <h5 className="font-extrabold text-xs text-gray-900 dark:text-white truncate mt-1">
                    {booking.applianceName}
                  </h5>
                </div>
              </div>

              {/* Delivery specifications */}
              {booking.address && (
                <div className="pt-2.5 border-t border-gray-100 dark:border-gray-850 space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold flex items-center gap-1 select-none">
                    <MapPin className="h-3.5 w-3.5" />
                    Delivery Destination Address
                  </span>
                  <p className="text-[11px] text-gray-700 dark:text-gray-300 font-bold leading-relaxed pl-4.5">
                    {booking.address}
                  </p>
                </div>
              )}

              {/* Special Instructions */}
              {booking.notes && (
                <div className="pt-2.5 border-t border-gray-100 dark:border-gray-850 space-y-1.5 bg-amber-500/[0.01] p-2.5 rounded-xl border border-dashed border-amber-500/10">
                  <span className="text-[10px] text-amber-600 font-extrabold flex items-center gap-1 select-none">
                    <Info className="h-3.5 w-3.5" />
                    Special Renter Notes
                  </span>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 italic leading-relaxed pl-4.5">
                    &ldquo;{booking.notes}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Earnings invoice calculation */}
          <EarningsPreview
            price={booking.price}
            platformFee={booking.platformFee}
            netEarnings={booking.netEarnings}
            securityDeposit={booking.securityDeposit}
          />

          {/* Booking Timeline */}
          <div className="space-y-3.5">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block leading-none select-none">
              Progression Timeline
            </span>

            <div className="relative pl-6 border-l border-gray-150 dark:border-gray-800 space-y-6 py-2 select-none">
              {timelineSteps.map((step, idx) => (
                <div key={idx} className="relative">
                  
                  {/* Dot status timeline indicator */}
                  <span className={cn(
                    "absolute -left-[30px] top-1 h-3.5 w-3.5 rounded-full border-2 flex items-center justify-center shrink-0",
                    step.completed 
                      ? step.isError 
                        ? "bg-red-500 border-red-500" 
                        : "bg-emerald-500 border-emerald-500" 
                      : "bg-white dark:bg-gray-900 border-gray-350 dark:border-gray-700"
                  )}>
                    {step.completed && (
                      <span className="h-1 w-1 bg-white rounded-full shrink-0" />
                    )}
                  </span>

                  <div>
                    <span className={cn(
                      "text-xs font-black uppercase tracking-wider block",
                      step.completed 
                        ? step.isError 
                          ? "text-red-650" 
                          : "text-gray-900 dark:text-white" 
                        : "text-gray-400 dark:text-gray-500"
                    )}>
                      {step.label}
                    </span>
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold block mt-0.5">
                      {step.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Sticky Drawer Payout Footer Actions */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-850 bg-gray-50 dark:bg-gray-950 flex items-center justify-between gap-4 select-none">
          <div>
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block select-none">
              Lender Net Payout
            </span>
            <span className="text-sm font-black text-emerald-600 dark:text-emerald-450 block mt-0.5">
              {booking.netEarnings}
            </span>
          </div>
          
          <button
            onClick={onClose}
            className="px-5 h-9 rounded-xl bg-gray-905 hover:bg-gray-950 text-white dark:bg-white dark:hover:bg-gray-100 dark:text-gray-950 text-xs font-black cursor-pointer active:scale-97 select-none transition-colors shadow-sm"
          >
            Acknowledge Log
          </button>
        </div>

      </div>
    </div>
  );
}
