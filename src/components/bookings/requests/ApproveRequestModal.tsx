'use client';

import React from 'react';
import { X, ShieldAlert, Landmark, ArrowRight, ShieldCheck } from 'lucide-react';
import { OwnerRequest } from '@/lib/store';

interface ApproveRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: OwnerRequest | null;
  onConfirm: (id: string) => void;
}

export default function ApproveRequestModal({
  isOpen,
  onClose,
  booking,
  onConfirm
}: ApproveRequestModalProps) {
  if (!isOpen || !booking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-6 shadow-2xl animate-in zoom-in duration-300 space-y-6 text-left">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-850">
          <h3 className="text-base font-black text-gray-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Landmark className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            Approve Booking Request
          </h3>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-lg border border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 flex items-center justify-center text-gray-450 hover:text-gray-950 dark:hover:text-white cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Request Quick Summary Card */}
        <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-850 flex items-center gap-3">
          <img
            src={booking.applianceImage}
            alt={booking.applianceName}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
            className="h-12 w-12 rounded-xl object-cover border border-gray-150 dark:border-gray-800"
          />
          <div className="min-w-0 flex-1">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none">
              ID: {booking.id}
            </span>
            <h4 className="font-extrabold text-sm text-gray-900 dark:text-white truncate mt-0.5">
              {booking.applianceName}
            </h4>
            <span className="text-[10px] text-gray-400 font-bold block mt-0.5">
              Customer: {booking.renterName} • {booking.duration}
            </span>
          </div>
        </div>

        {/* Pricing Invoicing Breakdown */}
        <div className="space-y-3.5">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block leading-none">
            Earnings Invoice Preview
          </span>

          <div className="p-4 rounded-2xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 space-y-3">
            <div className="flex justify-between items-center text-xs text-gray-600 dark:text-gray-400 font-bold">
              <span>Gross Rental Fee ({booking.duration})</span>
              <span className="text-gray-900 dark:text-white">{booking.price}</span>
            </div>

            <div className="flex justify-between items-center text-xs text-red-500 font-bold">
              <span>Renting.com Service Fee</span>
              <span>- {booking.platformFee}</span>
            </div>

            <div className="flex justify-between items-center text-xs text-blue-600 dark:text-blue-400 font-bold border-b border-gray-100 dark:border-gray-850 pb-3">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-4 w-4" />
                Escrow Security Deposit (Refundable)
              </span>
              <span>{booking.securityDeposit}</span>
            </div>

            <div className="flex justify-between items-center pt-1">
              <div>
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block select-none">
                  Lender Payout
                </span>
                <span className="text-xs text-gray-500 font-medium block mt-0.5">
                  Credited on delivery
                </span>
              </div>
              <span className="text-base font-black text-emerald-600 dark:text-emerald-400">
                {booking.netEarnings}
              </span>
            </div>
          </div>
        </div>

        {/* P2P Booking Guidelines Disclaimer */}
        <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/10 text-xs text-gray-600 dark:text-gray-450 leading-relaxed flex gap-2.5 items-start">
          <ShieldAlert className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-extrabold text-gray-800 dark:text-gray-250 block">Important Approval Note</span>
            By approving this booking request, you commit to having this appliance ready for pickup or delivery on <span className="font-bold text-gray-900 dark:text-white">{booking.dates}</span>. If delivery is requested, please prepare logistics.
          </div>
        </div>

        {/* Actions Button Bar */}
        <div className="flex gap-3 pt-3 border-t border-gray-100 dark:border-gray-850">
          <button
            onClick={onClose}
            className="flex-1 h-10 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 text-xs font-black cursor-pointer active:scale-97 select-none transition-colors"
          >
            No, Cancel
          </button>
          
          <button
            onClick={() => {
              onConfirm(booking.id);
              onClose();
            }}
            className="flex-1 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md cursor-pointer active:scale-97 select-none transition-colors flex items-center justify-center gap-1"
          >
            <span>Confirm Approval</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
