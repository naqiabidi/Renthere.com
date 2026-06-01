'use client';

import React from 'react';
import { CalendarCheck, HandCoins, Bell, Star, AlertCircle } from 'lucide-react';

interface NotificationItem {
  id: string;
  type: 'booking' | 'request' | 'payment' | 'review';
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
  {
    id: 'n-4',
    type: 'review',
    text: 'Rohan Gupta left a ⭐ 5.0 review for Whirlpool Washing Machine.',
    time: '2 days ago',
  },
];

export default function NotificationsPanel() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'booking':
        return {
          icon: CalendarCheck,
          color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
        };
      case 'request':
        return {
          icon: Bell,
          color: 'bg-amber-500/10 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400',
        };
      case 'payment':
        return {
          icon: HandCoins,
          color: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400',
        };
      case 'review':
        return {
          icon: Star,
          color: 'bg-purple-500/10 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400',
        };
      default:
        return {
          icon: AlertCircle,
          color: 'bg-gray-100 text-gray-600',
        };
    }
  };

  return (
    <div className="rounded-3xl border border-gray-150 p-6 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm space-y-4">
      <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider text-gray-400">
        Notifications
      </h3>

      <div className="space-y-3.5">
        {MOCK_NOTIFICATIONS.map((item) => {
          const config = getIcon(item.type);
          return (
            <div
              key={item.id}
              className="flex gap-3.5 items-start p-3 rounded-2xl bg-gray-50/20 dark:bg-gray-950/10 hover:bg-gray-50 dark:hover:bg-gray-950/30 transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-850"
            >
              <span className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${config.color}`}>
                <config.icon className="h-4 w-4" />
              </span>

              <div className="space-y-1 flex-1 min-w-0">
                <p className="text-xs font-bold text-gray-700 dark:text-gray-200 leading-normal line-clamp-2">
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
    </div>
  );
}
