'use client';

import React from 'react';
import { Calendar, Clock, MapPin, User, Star } from 'lucide-react';

interface ApplianceData {
  title: string;
  image: string;
  location?: string;
  pricePerDay: string;
  brand?: string;
}

interface BookingSummaryProps {
  appliance: ApplianceData;
  startDate: string;
  endDate: string;
  duration: number;
}

export default function BookingSummary({
  appliance,
  startDate,
  endDate,
  duration,
}: BookingSummaryProps) {
  // Format Date to readable format: "10 June 2026"
  const formatDateStr = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-5 text-left">
      
      {/* 1. Appliance Overview Card */}
      <div className="flex gap-4 items-start bg-gray-50/50 dark:bg-[#070a14]/40 p-4 rounded-2xl border border-gray-150 dark:border-gray-850">
        
        {/* Product image block */}
        <div className="h-20 w-20 rounded-xl border border-gray-200 dark:border-gray-850 overflow-hidden flex items-center justify-center shrink-0 bg-white">
          <img
            src={appliance.image}
            alt={appliance.title}
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Technical specs */}
        <div className="space-y-1.5 flex-1 min-w-0">
          <span className="text-[9px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20 px-2 py-0.5 rounded border border-blue-100/50 select-none">
            {appliance.brand || 'Appliance'} Model
          </span>
          
          <h3 className="font-extrabold text-sm text-gray-950 dark:text-white line-clamp-1 leading-tight mt-1">
            {appliance.title}
          </h3>

          <div className="flex items-center gap-1 text-[10px] text-gray-400 font-extrabold uppercase tracking-wide">
            <MapPin className="h-3.5 w-3.5" />
            <span className="truncate">{appliance.location || 'Lucknow, Uttar Pradesh'}</span>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1 border-t border-gray-100 dark:border-gray-850/60 mt-1">
            <span className="text-[10px] text-gray-400 flex items-center gap-1 leading-none font-bold">
              <User className="h-3.5 w-3.5 text-blue-500" />
              Owner: Rahul Sharma
            </span>
            
            <span className="text-[10px] text-amber-500 flex items-center gap-0.5 font-black leading-none">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              4.8 <span className="text-gray-400 font-normal">(120)</span>
            </span>
          </div>
        </div>

      </div>

      {/* 2. Selected Dates Section */}
      <div className="rounded-2xl border border-gray-150 dark:border-gray-850 p-4 space-y-3.5 bg-white dark:bg-gray-900">
        <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none">
          Lease Scheduled Period
        </span>

        <div className="grid grid-cols-2 gap-4">
          {/* Start Date */}
          <div className="space-y-0.5 border-r border-gray-100 dark:border-gray-850">
            <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider block">
              Start Lease
            </span>
            <span className="text-xs font-black text-gray-850 dark:text-white flex items-center gap-1 mt-0.5">
              <Calendar className="h-3.5 w-3.5 text-blue-500" />
              {formatDateStr(startDate)}
            </span>
          </div>

          {/* End Date */}
          <div className="space-y-0.5 pl-2">
            <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider block">
              End Lease
            </span>
            <span className="text-xs font-black text-gray-850 dark:text-white flex items-center gap-1 mt-0.5">
              <Calendar className="h-3.5 w-3.5 text-blue-500" />
              {formatDateStr(endDate)}
            </span>
          </div>
        </div>

        {/* Duration badge row */}
        <div className="pt-3 border-t border-gray-100 dark:border-gray-850 flex justify-between items-center text-xs font-extrabold text-gray-700 dark:text-gray-300">
          <span className="flex items-center gap-1 text-gray-400">
            <Clock className="h-4 w-4" />
            Total Rental Duration
          </span>
          <span className="text-blue-600 dark:text-blue-400 font-black">
            {duration} Days
          </span>
        </div>
      </div>

    </div>
  );
}
