'use client';

import React from 'react';
import { CalendarCheck, ClipboardList, Heart, PiggyBank } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardsProps {
  role: 'renter' | 'owner' | 'mixed';
}

export default function StatsCards({ role }: StatsCardsProps) {
  const cards = [
    {
      title: 'Active Bookings',
      value: '3',
      icon: CalendarCheck,
      color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
      glow: 'shadow-blue-500/5',
      visibleFor: ['renter', 'mixed'],
    },
    {
      title: 'My Listings',
      value: '8',
      icon: ClipboardList,
      color: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400',
      glow: 'shadow-emerald-500/5',
      visibleFor: ['owner', 'mixed'],
    },
    {
      title: 'Wishlist Items',
      value: '12',
      icon: Heart,
      color: 'bg-rose-500/10 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400',
      glow: 'shadow-rose-500/5',
      visibleFor: ['renter', 'mixed'],
    },
    {
      title: 'Total Savings',
      value: '₹8,450',
      icon: PiggyBank,
      color: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400',
      glow: 'shadow-indigo-500/5',
      visibleFor: ['renter', 'mixed'],
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, idx) => {
        const isDimmed = !card.visibleFor.includes(role);
        return (
          <div
            key={idx}
            className={cn(
              'rounded-3xl border border-gray-150 p-6 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 select-none relative overflow-hidden group',
              card.glow,
              isDimmed && 'opacity-40 hover:opacity-100'
            )}
          >
            {/* Corner glowing sphere */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-current opacity-[0.02] rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform" />

            <div className="flex justify-between items-start">
              <span className="text-xs font-bold text-gray-500 dark:text-gray-400 tracking-wide uppercase">
                {card.title}
              </span>
              <span className={cn('h-10 w-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105', card.color)}>
                <card.icon className="h-5 w-5" />
              </span>
            </div>

            <div className="mt-4">
              <span className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white tracking-tight">
                {card.value}
              </span>
            </div>
            
            {isDimmed && (
              <span className="absolute bottom-2 left-6 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                Owner Specific
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
