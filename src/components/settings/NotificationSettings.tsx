'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import { Bell, Mail, Smartphone, Info } from 'lucide-react';

interface NotificationToggle {
  id: string;
  title: string;
  desc: string;
  email: boolean;
  sms: boolean;
  push: boolean;
}

const INITIAL_PREFERENCES: NotificationToggle[] = [
  {
    id: 'pref-1',
    title: 'Booking & Rental Updates',
    desc: 'Alerts concerning active orders, shipping dates, returns, and delivery logs.',
    email: true,
    sms: true,
    push: true,
  },
  {
    id: 'pref-2',
    title: 'Lending & Rental Requests',
    desc: 'Incoming queries from renters wishing to reserve listed home gear.',
    email: true,
    sms: false,
    push: true,
  },
  {
    id: 'pref-3',
    title: 'Payouts & Payments',
    desc: 'Direct confirmations of rental fee credits, deposits, holds, or releases.',
    email: true,
    sms: true,
    push: false,
  },
  {
    id: 'pref-4',
    title: 'Promotional Offers & News',
    desc: 'Alerts regarding cashback coupon codes, seasonal rental discounts, or lender surveys.',
    email: false,
    sms: false,
    push: false,
  },
];

export default function NotificationSettings() {
  const [preferences, setPreferences] = useState<NotificationToggle[]>(INITIAL_PREFERENCES);

  const handleToggle = (id: string, field: 'email' | 'sms' | 'push', title: string) => {
    setPreferences((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextVal = !item[field];
          toast.success(
            `${field.toUpperCase()} alerts updated!`,
            {
              description: `${title} notifications are now ${nextVal ? 'enabled' : 'disabled'}.`,
            }
          );
          return { ...item, [field]: nextVal };
        }
        return item;
      })
    );
  };

  return (
    <div className="p-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-sm space-y-6">
      
      {/* Header */}
      <div className="pb-4 border-b border-gray-100 dark:border-gray-850 text-left">
        <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Bell className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
          Notification Preferences
        </h3>
        <p className="text-[11px] text-gray-455 mt-0.5">Determine how and when Renting.com contacts you</p>
      </div>

      {/* Grid of preferences */}
      <div className="space-y-6 text-left">
        
        {preferences.map((item) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-850/50 last:border-0 last:pb-0 gap-4"
          >
            
            {/* Left description text */}
            <div className="space-y-1 max-w-md">
              <h4 className="text-xs font-black text-gray-900 dark:text-white">
                {item.title}
              </h4>
              <p className="text-[10px] text-gray-450 leading-relaxed font-bold">
                {item.desc}
              </p>
            </div>

            {/* Right toggle columns (Email, SMS, Push) */}
            <div className="flex gap-6 shrink-0 text-xs font-bold text-gray-500">
              
              {/* Email Column */}
              <div className="flex flex-col items-center gap-2 w-16">
                <span className="flex items-center gap-1 text-[9px] uppercase tracking-wider text-gray-400">
                  <Mail className="h-3 w-3" />
                  Email
                </span>
                <button
                  onClick={() => handleToggle(item.id, 'email', item.title)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                    item.email ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-800'
                  }`}
                >
                  <span className={`h-4 w-4 transform rounded-full bg-white transition duration-200 ${
                    item.email ? 'translate-x-4' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* SMS Column */}
              <div className="flex flex-col items-center gap-2 w-16">
                <span className="flex items-center gap-1 text-[9px] uppercase tracking-wider text-gray-400">
                  <Smartphone className="h-3 w-3" />
                  SMS
                </span>
                <button
                  onClick={() => handleToggle(item.id, 'sms', item.title)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                    item.sms ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-800'
                  }`}
                >
                  <span className={`h-4 w-4 transform rounded-full bg-white transition duration-200 ${
                    item.sms ? 'translate-x-4' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Push Column */}
              <div className="flex flex-col items-center gap-2 w-16">
                <span className="flex items-center gap-1 text-[9px] uppercase tracking-wider text-gray-400">
                  <Bell className="h-3 w-3" />
                  Push
                </span>
                <button
                  onClick={() => handleToggle(item.id, 'push', item.title)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                    item.push ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-800'
                  }`}
                >
                  <span className={`h-4 w-4 transform rounded-full bg-white transition duration-200 ${
                    item.push ? 'translate-x-4' : 'translate-x-0'
                  }`} />
                </button>
              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
