'use client';

import React, { useState } from 'react';
import { Calendar, User, Check, X, BellDot } from 'lucide-react';
import { toast } from 'sonner';

interface Request {
  id: string;
  renterName: string;
  applianceName: string;
  duration: string;
  dates: string;
  cost: string;
}

const MOCK_REQUESTS: Request[] = [
  {
    id: 'req-1',
    renterName: 'Priya Sharma',
    applianceName: 'Samsung Refrigerator',
    duration: '5 Days',
    dates: '12 Jun - 17 Jun',
    cost: '₹1,100',
  },
  {
    id: 'req-2',
    renterName: 'Rohan Gupta',
    applianceName: 'LG 1.5 Ton AC',
    duration: '10 Days',
    dates: '20 Jun - 30 Jun',
    cost: '₹1,500',
  },
];

export default function BookingRequests() {
  const [requests, setRequests] = useState<Request[]>(MOCK_REQUESTS);

  const handleAccept = (id: string, renter: string, appliance: string) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
    toast.success(`Booking request approved!`, {
      description: `You accepted ${renter}'s request to rent: ${appliance}. Booking details dispatched.`,
    });
  };

  const handleReject = (id: string, renter: string, appliance: string) => {
    setRequests((prev) => prev.filter((item) => item.id !== id));
    toast.error(`Booking request rejected`, {
      description: `You rejected ${renter}'s request to rent: ${appliance}.`,
    });
  };

  if (requests.length === 0) {
    return (
      <div className="rounded-3xl border border-gray-150 p-6 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm space-y-4">
        <h3 className="text-sm font-black tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <BellDot className="h-4 w-4 text-gray-450" />
          Incoming Booking Requests
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-450 text-center py-6 leading-relaxed">
          No pending booking requests at this moment. You are all set!
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-gray-150 p-6 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm space-y-4">
      <h3 className="text-sm font-black tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
        <BellDot className="h-4 w-4 text-blue-600 dark:text-blue-400 animate-pulse" />
        Incoming Booking Requests
      </h3>

      <div className="space-y-4">
        {requests.map((req) => (
          <div
            key={req.id}
            className="p-4 rounded-2xl bg-gray-50/50 border border-gray-100 dark:bg-gray-950/40 dark:border-gray-850 space-y-3.5"
          >
            
            {/* Requester details */}
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-gray-900 dark:text-white font-extrabold">
                <User className="h-3.5 w-3.5 text-gray-450 shrink-0" />
                <span>{req.renterName}</span>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                wants to rent:{' '}
                <strong className="text-gray-850 dark:text-gray-250 font-bold">
                  {req.applianceName}
                </strong>
              </p>
            </div>

            {/* Metrics */}
            <div className="flex flex-wrap items-center justify-between text-[11px] font-semibold text-gray-550 dark:text-gray-450 border-t border-gray-100 dark:border-gray-850/50 pt-2.5">
              <div className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 shrink-0" />
                <span>{req.dates} ({req.duration})</span>
              </div>
              <div>
                <span className="text-gray-900 dark:text-white font-black">{req.cost}</span>
              </div>
            </div>

            {/* Decision Trigger Buttons */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              
              <button
                onClick={() => handleAccept(req.id, req.renterName, req.applianceName)}
                className="flex items-center justify-center gap-1 h-8 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold active:scale-95 transition-all shadow-sm shadow-emerald-500/10 cursor-pointer"
              >
                <Check className="h-3.5 w-3.5 stroke-[3]" />
                <span>Accept</span>
              </button>

              <button
                onClick={() => handleReject(req.id, req.renterName, req.applianceName)}
                className="flex items-center justify-center gap-1 h-8 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 text-xs font-bold active:scale-95 transition-all cursor-pointer"
              >
                <X className="h-3.5 w-3.5 stroke-[3]" />
                <span>Reject</span>
              </button>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
