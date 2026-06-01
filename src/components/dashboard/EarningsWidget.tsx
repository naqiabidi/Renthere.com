'use client';

import React from 'react';
import { Landmark, TrendingUp, Award, Star, ArrowUpRight } from 'lucide-react';

export default function EarningsWidget() {
  const earningsData = [
    {
      title: 'This Month Earnings',
      value: '₹12,500',
      desc: '+18% from last month',
      trend: true,
      icon: TrendingUp,
      color: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400',
    },
    {
      title: 'Total Earnings',
      value: '₹85,000',
      desc: 'All-time passive cash',
      trend: null,
      icon: Landmark,
      color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
    },
    {
      title: 'Completed Rentals',
      value: '45 Rentals',
      desc: '99% equipment uptime',
      trend: null,
      icon: Award,
      color: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400',
    },
    {
      title: 'Average Rating',
      value: '⭐ 4.8',
      desc: 'Based on 32 reviews',
      trend: null,
      icon: Star,
      color: 'bg-amber-500/10 text-amber-500 dark:bg-amber-950/20 dark:text-amber-400',
    },
  ];

  return (
    <div className="rounded-3xl border border-gray-150 p-6 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm space-y-5">
      
      {/* Title */}
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider text-gray-400">
          Earnings & Metrics
        </h3>
        <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-705 dark:bg-emerald-950/20 dark:text-emerald-400 px-2 py-1 rounded-md flex items-center gap-0.5">
          <ArrowUpRight className="h-3 w-3" />
          Active Lender
        </span>
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-2 gap-4">
        {earningsData.map((stat, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-gray-50/50 border border-gray-100 dark:bg-gray-950/40 dark:border-gray-850/50 space-y-2 group hover:border-gray-250 dark:hover:border-gray-800 transition-colors"
          >
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                {stat.title}
              </span>
              <span className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${stat.color}`}>
                <stat.icon className="h-4 w-4" />
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-lg font-black text-gray-900 dark:text-white block">
                {stat.value}
              </span>
              <span className="text-[10px] text-gray-450 dark:text-gray-500 font-bold block truncate">
                {stat.desc}
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
