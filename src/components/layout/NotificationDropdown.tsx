'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Bell, CalendarCheck, HandCoins, AlertCircle, Sparkles } from 'lucide-react';

interface NotificationItem {
  id: string;
  type: 'booking' | 'request' | 'payment';
  text: string;
  time: string;
}

const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n-1',
    type: 'booking',
    text: 'Your booking for LG 1.5 Ton AC has been approved.',
    time: '2 hours ago',
  },
  {
    id: 'n-2',
    type: 'request',
    text: 'Priya Sharma requested to rent your Samsung Refrigerator.',
    time: '4 hours ago',
  },
  {
    id: 'n-3',
    type: 'payment',
    text: 'Payout of ₹4,200 has been credited to your bank account.',
    time: 'Yesterday',
  },
];

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'booking':
        return {
          icon: CalendarCheck,
          color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
        };
      case 'request':
        return {
          icon: Sparkles,
          color: 'bg-amber-500/10 text-amber-605 dark:bg-amber-950/20 dark:text-amber-400',
        };
      case 'payment':
        return {
          icon: HandCoins,
          color: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400',
        };
      default:
        return {
          icon: AlertCircle,
          color: 'bg-gray-100 text-gray-600',
        };
    }
  };

  return (
    <div className="relative shrink-0" ref={containerRef}>
      
      {/* BELL TRIGGER BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-950 dark:text-gray-300 dark:hover:text-white transition-colors cursor-pointer select-none active:scale-95"
      >
        <Bell className="h-4.5 w-4.5" />
        <span className="absolute top-2 right-2 flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
        </span>
      </button>

      {/* DROPDOWN POPUP */}
      {isOpen && (
        <div className="absolute right-0 mt-2.5 w-80 rounded-3xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-2xl py-3 text-left z-50 animate-in fade-in slide-in-from-top-3 duration-250">
          
          <div className="px-5 pb-3 border-b border-gray-100 dark:border-gray-850 flex items-center justify-between">
            <span className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">
              Recent Notifications
            </span>
            <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20 px-2 py-0.5 rounded-full shrink-0">
              3 new
            </span>
          </div>

          <div className="max-h-80 overflow-y-auto py-1.5 px-2">
            {MOCK_NOTIFICATIONS.map((item) => {
              const config = getIcon(item.type);
              return (
                <div
                  key={item.id}
                  className="flex gap-3 items-start p-3 rounded-2xl bg-transparent hover:bg-gray-50 dark:hover:bg-gray-855 transition-colors cursor-pointer"
                >
                  <span className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${config.color}`}>
                    <config.icon className="h-4 w-4" />
                  </span>

                  <div className="space-y-0.5 flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-700 dark:text-gray-250 leading-normal line-clamp-2">
                      {item.text}
                    </p>
                    <span className="text-[9px] font-bold text-gray-400 dark:text-gray-500 block uppercase tracking-wider">
                      {item.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="px-3 pt-2.5 border-t border-gray-100 dark:border-gray-850 text-center">
            <Link
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="block text-xs font-black text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:underline py-1.5 rounded-xl transition-all"
            >
              Go to Dashboard Overview
            </Link>
          </div>

        </div>
      )}

    </div>
  );
}
