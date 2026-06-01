'use client';

import React, { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { OwnerRequest } from '@/lib/store';

interface RejectRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: OwnerRequest | null;
  onConfirm: (id: string, reason: string, message: string) => void;
}

export default function RejectRequestModal({
  isOpen,
  onClose,
  booking,
  onConfirm
}: RejectRequestModalProps) {
  const [selectedReason, setSelectedReason] = useState('Not Available');
  const [customMessage, setCustomMessage] = useState('');

  if (!isOpen || !booking) return null;

  const reasons = [
    { value: 'Not Available', label: 'Appliance is Unavailable' },
    { value: 'Maintenance', label: 'Under Scheduled Maintenance' },
    { value: 'Already Reserved', label: 'Reserved on other channels' },
    { value: 'Other', label: 'Other Reason' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-6 shadow-2xl animate-in zoom-in duration-300 space-y-5 text-left">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-850">
          <h3 className="text-base font-black text-red-600 dark:text-red-400 uppercase tracking-wider flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 animate-pulse" />
            Reject Booking Request?
          </h3>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-lg border border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 flex items-center justify-center text-gray-450 hover:text-gray-950 dark:hover:text-white cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Warning label description */}
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
          Rejecting <strong className="font-bold text-gray-900 dark:text-white">{booking.renterName}</strong>&apos;s request for <strong className="font-bold text-gray-900 dark:text-white">{booking.applianceName}</strong> will release their security deposit instantly. Please provide a reason to help us update the customer.
        </p>

        {/* Radio Option cards */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block leading-none">
            Select Rejection Reason
          </span>

          <div className="grid grid-cols-2 gap-3">
            {reasons.map((reason) => {
              const isChecked = selectedReason === reason.value;
              return (
                <button
                  key={reason.value}
                  type="button"
                  onClick={() => setSelectedReason(reason.value)}
                  className={cn(
                    'p-3 rounded-xl border text-xs font-bold text-center cursor-pointer select-none transition-all duration-200 flex flex-col justify-center items-center gap-1.5 active:scale-97',
                    isChecked
                      ? 'bg-red-50 border-red-200 text-red-600 dark:bg-red-950/20 dark:border-red-950/40 dark:text-red-400 font-extrabold shadow-xs'
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-950 dark:bg-gray-900 dark:border-gray-800 dark:text-gray-350 dark:hover:bg-gray-855 dark:hover:text-white'
                  )}
                >
                  <span>{reason.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Text Area Description */}
        <div className="space-y-2">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block leading-none">
            Explanation message (Optional)
          </span>
          <textarea
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            placeholder="e.g. The appliance is going for its periodic 6-month maintenance check and compressor validation."
            className="w-full min-h-[80px] p-3 text-xs border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 rounded-xl focus:border-blue-600 dark:focus:border-blue-500 focus:outline-hidden text-gray-900 dark:text-white transition-colors"
          />
        </div>

        {/* Action Button layout */}
        <div className="flex gap-3 pt-3 border-t border-gray-100 dark:border-gray-850">
          <button
            onClick={onClose}
            className="flex-1 h-10 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 text-xs font-black cursor-pointer active:scale-97 transition-all select-none"
          >
            No, Cancel
          </button>
          
          <button
            onClick={() => {
              onConfirm(booking.id, selectedReason, customMessage);
              onClose();
            }}
            className="flex-1 h-10 rounded-xl bg-red-650 hover:bg-red-750 text-white text-xs font-black shadow-md cursor-pointer active:scale-97 transition-all select-none"
          >
            Yes, Reject Request
          </button>
        </div>

      </div>
    </div>
  );
}
