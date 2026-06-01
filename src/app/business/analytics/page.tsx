'use client';

import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Zap, HelpCircle } from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import DashboardGating from '@/components/dashboard/DashboardGating';

export default function BusinessAnalyticsPage() {
  const { ownerRequests, initializeStore } = useDashboardStore();
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  useEffect(() => {
    initializeStore();
  }, [initializeStore]);

  // Simulated dataset for chart
  const weeklyData = [
    { day: 'Mon', revenue: 2400, bookings: 3 },
    { day: 'Tue', revenue: 3800, bookings: 5 },
    { day: 'Wed', revenue: 2100, bookings: 2 },
    { day: 'Thu', revenue: 4900, bookings: 6 },
    { day: 'Fri', revenue: 5500, bookings: 7 },
    { day: 'Sat', revenue: 7800, bookings: 10 },
    { day: 'Sun', revenue: 6400, bookings: 8 },
  ];

  const maxRevenue = Math.max(...weeklyData.map((d) => d.revenue));

  return (
    <DashboardGating allowedType="business">
      <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl text-left">
        
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-905 dark:text-white uppercase">
            Rental Analytics Hub
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5 dark:text-gray-455 leading-relaxed">
            Real-time interactive monitoring console mapping equipment demand, weekly operational performance, and asset utilization rates.
          </p>
        </div>

        {/* Overview Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 shadow-xs flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/10">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Average Occupancy</span>
              <span className="text-xl font-black text-gray-900 dark:text-white mt-0.5 block leading-none">72.4%</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 shadow-xs flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-650 dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/10">
              <Zap className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Top Category</span>
              <span className="text-xl font-black text-gray-900 dark:text-white mt-0.5 block leading-none">Air Conditioner</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 shadow-xs flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/10">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] text-gray-400 font-black uppercase tracking-wider block">Monthly growth</span>
              <span className="text-xl font-black text-gray-900 dark:text-white mt-0.5 block leading-none">+12.8% MoM</span>
            </div>
          </div>
        </div>

        {/* Charts and details grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Chart panel */}
          <div className="lg:col-span-8 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-855">
              <h3 className="text-sm font-black uppercase tracking-wider text-gray-850 dark:text-white leading-none">
                Weekly Revenue Progression
              </h3>
              
              <div className="flex gap-2.5 text-[10px] font-black uppercase text-gray-400">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                  Estimated Bookings
                </span>
              </div>
            </div>

            {/* SVG Animated Bars */}
            <div className="relative h-64 w-full flex items-end justify-between pt-8 px-2 border-b border-gray-100 dark:border-gray-850">
              {weeklyData.map((d, index) => {
                const heightPercent = (d.revenue / maxRevenue) * 80; // Bound to max height
                
                return (
                  <div
                    key={d.day}
                    className="flex flex-col items-center flex-1 group cursor-pointer relative"
                    onMouseEnter={() => setHoveredBar(index)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    {/* Tooltip */}
                    {hoveredBar === index && (
                      <div className="absolute bottom-full mb-2 bg-gray-950 text-white dark:bg-white dark:text-gray-950 p-2.5 rounded-xl border border-gray-800 text-[10px] font-black text-center shadow-xl animate-in zoom-in duration-200 z-10 w-28 text-left leading-relaxed">
                        <span className="block text-gray-400 select-none">Revenue</span>
                        <span className="block text-sm font-black mt-0.5">₹{d.revenue.toLocaleString()}</span>
                        <span className="block text-[8px] text-blue-600 font-extrabold uppercase mt-1">
                          {d.bookings} Bookings
                        </span>
                      </div>
                    )}

                    {/* Bar */}
                    <div
                      className={`w-10 rounded-t-xl transition-all duration-300 ${
                        hoveredBar === index
                          ? 'bg-blue-600 shadow-md shadow-blue-500/20'
                          : 'bg-blue-500/20 dark:bg-blue-950/20 group-hover:bg-blue-650'
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    />

                    {/* Day label */}
                    <span className="text-[10px] font-black text-gray-400 mt-2 block select-none">
                      {d.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Product statistics panel */}
          <div className="lg:col-span-4 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-black uppercase tracking-wider text-gray-850 dark:text-white leading-none pb-2 select-none border-b border-gray-55 dark:border-gray-855">
              Best Performing Assets
            </h3>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center">
                <div className="min-w-0">
                  <span className="text-xs font-black text-gray-900 dark:text-white block truncate">LG 1.5 Ton AC</span>
                  <span className="text-[9px] text-gray-400 font-bold block mt-0.5">Air Conditioner</span>
                </div>
                <span className="text-xs font-extrabold text-blue-600 shrink-0">₹14,500</span>
              </div>

              <div className="flex justify-between items-center">
                <div className="min-w-0">
                  <span className="text-xs font-black text-gray-900 dark:text-white block truncate">Samsung Double Door</span>
                  <span className="text-[9px] text-gray-400 font-bold block mt-0.5">Refrigerator</span>
                </div>
                <span className="text-xs font-extrabold text-blue-600 shrink-0">₹6,800</span>
              </div>

              <div className="flex justify-between items-center">
                <div className="min-w-0">
                  <span className="text-xs font-black text-gray-900 dark:text-white block truncate">Whirlpool 8kg Washer</span>
                  <span className="text-[9px] text-gray-400 font-bold block mt-0.5">Washing Machine</span>
                </div>
                <span className="text-xs font-extrabold text-blue-600 shrink-0">₹3,200</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-950/40 border border-gray-100 dark:border-gray-855 flex items-start gap-2 pt-4">
              <HelpCircle className="h-4.5 w-4.5 text-blue-650 shrink-0 mt-0.5" />
              <p className="text-[10px] leading-relaxed text-gray-450 dark:text-gray-400 font-semibold">
                Product demands are computed based on total views and successful booking checkouts per month, giving you insight on when to scale your inventory sizes.
              </p>
            </div>
          </div>

        </div>

      </div>
    </DashboardGating>
  );
}
