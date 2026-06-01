'use client';

import React from 'react';
import { cn } from '@/lib/utils';

type RequestStatus = 'All' | 'Pending' | 'Approved' | 'Rejected' | 'Active' | 'Completed';

interface RequestTabsProps {
  activeTab: RequestStatus;
  setActiveTab: (tab: RequestStatus) => void;
  counts: Record<RequestStatus, number>;
}

export default function RequestTabs({ activeTab, setActiveTab, counts }: RequestTabsProps) {
  const tabs: { key: RequestStatus; label: string }[] = [
    { key: 'All', label: 'All Requests' },
    { key: 'Pending', label: 'Pending' },
    { key: 'Approved', label: 'Approved' },
    { key: 'Active', label: 'Active Rentals' },
    { key: 'Completed', label: 'Completed' },
    { key: 'Rejected', label: 'Rejected' },
  ];

  return (
    <div className="border-b border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 rounded-3xl p-2 flex flex-wrap gap-1.5 shadow-xs select-none">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        const count = counts[tab.key] || 0;

        return (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer select-none active:scale-97',
              isActive
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                : 'text-gray-500 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-850/50'
            )}
          >
            <span>{tab.label}</span>
            <span
              className={cn(
                'inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[9px] font-black leading-none border select-none',
                isActive
                  ? 'bg-blue-500/30 text-white border-blue-400/20'
                  : 'bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700'
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
