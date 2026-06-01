'use client';

import React from 'react';
import { CalendarCheck, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { OwnerRequest } from '@/lib/store';

interface AvailabilityCalendarProps {
  requests: OwnerRequest[];
}

export default function AvailabilityCalendar({ requests }: AvailabilityCalendarProps) {
  // June 2026 properties
  // June 1, 2026 is a Monday. June has 30 days.
  const daysInMonth = 30;
  const startOffset = 0; // Monday start has 0 offset
  const monthName = 'June 2026';

  const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  // Check the status of each day in June 2026 dynamically based on mock requests
  const getDayStatus = (day: number) => {
    const dateStr = `2026-06-${day.toString().padStart(2, '0')}`;
    const dayDate = new Date(dateStr);

    // Hardcode Blocked Dates
    if (day === 24 || day === 25) {
      return 'Blocked'; // Red
    }

    // Filter active/approved/pending requests crossing this date
    let status: 'Available' | 'Pending' | 'Approved' | 'Blocked' = 'Available';

    for (const req of requests) {
      if (req.startDate && req.endDate) {
        const start = new Date(req.startDate);
        const end = new Date(req.endDate);

        if (dayDate >= start && dayDate <= end) {
          if (req.status === 'Active' || req.status === 'Approved') {
            status = 'Approved'; // Blue
            break; // Active/Approved has highest priority
          } else if (req.status === 'Pending') {
            status = 'Pending'; // Yellow
          }
        }
      }
    }

    return status;
  };

  const getStatusColor = (status: 'Available' | 'Pending' | 'Approved' | 'Blocked') => {
    switch (status) {
      case 'Available':
        return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-450 hover:bg-emerald-500/20';
      case 'Pending':
        return 'bg-amber-500/15 border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25';
      case 'Approved':
        return 'bg-blue-500/15 border-blue-500/30 text-blue-650 dark:text-blue-400 hover:bg-blue-500/25';
      case 'Blocked':
        return 'bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-500/20';
    }
  };

  return (
    <div className="p-5 rounded-3xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-sm text-left space-y-4 select-none">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-1">
        <h4 className="text-xs font-black uppercase tracking-wider text-gray-905 dark:text-white flex items-center gap-1.5 leading-none">
          <CalendarCheck className="h-4.5 w-4.5 text-blue-600" />
          Availability Schedule
        </h4>
        
        {/* Navigation arrow placeholders */}
        <div className="flex items-center gap-1.5">
          <button className="h-6 w-6 rounded-md border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 flex items-center justify-center text-gray-400 dark:hover:text-white transition-colors cursor-pointer">
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-700 dark:text-gray-300">
            {monthName}
          </span>
          <button className="h-6 w-6 rounded-md border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 flex items-center justify-center text-gray-400 dark:hover:text-white transition-colors cursor-pointer">
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Mini calendar Month grid */}
      <div className="space-y-2">
        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1.5 text-center">
          {weekdays.map((day, idx) => (
            <span key={idx} className="text-[9px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest">
              {day}
            </span>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {/* Day Slots */}
          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const status = getDayStatus(day);

            return (
              <div
                key={day}
                className={cn(
                  "aspect-square rounded-lg border text-[10px] font-black flex items-center justify-center transition-all cursor-pointer relative",
                  getStatusColor(status)
                )}
                title={`June ${day}, 2026: ${status}`}
              >
                <span>{day}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend Indicator labels */}
      <div className="pt-3 border-t border-gray-150 dark:border-gray-850 grid grid-cols-2 gap-x-4 gap-y-2 text-[9px] font-black uppercase tracking-widest text-gray-400">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-xs bg-emerald-500 shrink-0" />
          <span>Available</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-xs bg-amber-500 shrink-0" />
          <span>Pending Request</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-xs bg-blue-500 shrink-0" />
          <span>Approved / Active</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-xs bg-red-500 shrink-0" />
          <span>Blocked Dates</span>
        </div>
      </div>

    </div>
  );
}
