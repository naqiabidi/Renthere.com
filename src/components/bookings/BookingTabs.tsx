'use client';

import React from 'react';
import { cn } from '@/lib/utils';

type BookingStatus = 'All' | 'Pending' | 'Approved' | 'Active' | 'Completed' | 'Cancelled' | 'Rejected';

interface BookingTabsProps {
  activeTab: BookingStatus;
  setActiveTab: (tab: BookingStatus) => void;
  counts: Record<BookingStatus, number>;
}

const TABS: { value: BookingStatus; label: string; color: string }[] = [
  { value: 'All', label: 'All Bookings', color: 'bg-blue-500' },
  { value: 'Pending', label: 'Pending Approval', color: 'bg-amber-500' },
  { value: 'Approved', label: 'Approved', color: 'bg-blue-500' },
  { value: 'Active', label: '🟢 Active Rentals', color: 'bg-emerald-500' },
  { value: 'Completed', label: 'Completed', color: 'bg-gray-400' },
  { value: 'Cancelled', label: 'Cancelled', color: 'bg-red-500' },
  { value: 'Rejected', label: 'Rejected', color: 'bg-red-900' },
];

export default function BookingTabs({ activeTab, setActiveTab, counts }: BookingTabsProps) {
  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory flex gap-2 border-b border-gray-150 dark:border-gray-800">
      {TABS.map((tab) => {
        const isSelected = activeTab === tab.value;
        const count = counts[tab.value] || 0;

        return (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              "snap-start flex items-center gap-2 pb-3.5 text-xs font-black uppercase tracking-wider transition-all border-b-2 cursor-pointer relative shrink-0 whitespace-nowrap px-1 select-none active:scale-95",
              isSelected
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-450 hover:text-gray-900 dark:hover:text-white"
            )}
          >
            {/* Status dot indicator */}
            {tab.value !== 'All' && (
              <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", tab.color)} />
            )}
            
            <span>{tab.label}</span>

            {/* Count badge */}
            <span className={cn(
              "h-5 min-w-5 px-1.5 flex items-center justify-center text-[10px] font-black rounded-lg leading-none border shadow-xs transition-colors",
              isSelected
                ? "bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-950/20 dark:border-blue-900"
                : "bg-gray-50 border-gray-200 text-gray-400 dark:bg-gray-850 dark:border-gray-800"
            )}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
