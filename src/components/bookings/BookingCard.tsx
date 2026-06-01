'use client';

import React from 'react';
import { Eye, ShieldCheck, Mail, MessageSquare, Trash2, Calendar, Clock, RefreshCw, Star, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BookingItem } from '@/lib/store';

interface BookingCardProps {
  booking: BookingItem;
  onViewDetails: (booking: BookingItem) => void;
  onCancelRequest: (id: string, name: string) => void;
  onRequestExtension: (booking: BookingItem) => void;
  onContactOwner: (ownerName: string) => void;
  onLeaveReview: (name: string) => void;
  onBookAgain: (name: string) => void;
}

export default function BookingCard({
  booking,
  onViewDetails,
  onCancelRequest,
  onRequestExtension,
  onContactOwner,
  onLeaveReview,
  onBookAgain,
}: BookingCardProps) {
  
  // Calculate Days Remaining & Progress Bar parameters for Active rentals
  const getActiveRentalProgress = () => {
    if (booking.status !== 'Active') return null;

    const totalDays = parseInt(booking.duration) || 5;
    
    // Default fallback if startDate is missing or invalid
    let daysPassed = 3;
    let daysRemaining = Math.max(totalDays - daysPassed, 1);
    let percentage = (daysPassed / totalDays) * 100;

    if (booking.startDate && booking.endDate) {
      const start = new Date(booking.startDate);
      const end = new Date(booking.endDate);
      const today = new Date();

      if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
        const totalDuration = end.getTime() - start.getTime();
        const elapsed = today.getTime() - start.getTime();
        
        const totalSecs = totalDuration / 1000;
        const elapsedSecs = Math.max(elapsed / 1000, 0);

        if (totalSecs > 0) {
          percentage = Math.min((elapsedSecs / totalSecs) * 100, 100);
          daysRemaining = Math.max(Math.round((end.getTime() - today.getTime()) / (1000 * 3600 * 24)), 1);
          daysPassed = Math.max(totalDays - daysRemaining, 0);
        }
      }
    }

    return {
      daysRemaining,
      totalDays,
      percentage: Math.round(percentage),
    };
  };

  const activeProgress = getActiveRentalProgress();

  const getStatusStyle = (status: BookingItem['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-250/20';
      case 'Approved':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-250/20';
      case 'Active':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-250/20';
      case 'Completed':
        return 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400 border-gray-200 dark:border-gray-800';
      case 'Cancelled':
        return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-250/20';
      case 'Rejected':
        return 'bg-red-950/20 text-red-900 dark:text-red-500 border-red-950/30';
      default:
        return 'bg-gray-100 text-gray-500 border-gray-200';
    }
  };

  const getStatusDotColor = (status: BookingItem['status']) => {
    switch (status) {
      case 'Pending': return 'bg-amber-500';
      case 'Approved': return 'bg-blue-500';
      case 'Active': return 'bg-emerald-500';
      case 'Completed': return 'bg-gray-400';
      case 'Cancelled': return 'bg-red-500';
      case 'Rejected': return 'bg-red-900';
      default: return 'bg-gray-455';
    }
  };

  return (
    <div className="rounded-3xl border border-gray-150 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-250 group relative text-left">
      
      {/* 1. Main visual block */}
      <div className="space-y-4">
        
        {/* Top title and status badge row */}
        <div className="flex gap-4 items-start">
          {/* Appliance Image */}
          <div className="h-16 w-16 rounded-2xl bg-gray-100 dark:bg-gray-850 border border-gray-100 dark:border-gray-800 overflow-hidden flex items-center justify-center shrink-0">
            <img
              src={booking.image}
              alt={booking.name}
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
              className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-300"
            />
          </div>

          {/* Title & metadata */}
          <div className="space-y-1 flex-1 min-w-0">
            <span className="text-[9px] text-gray-400 uppercase tracking-widest font-black block leading-none select-none">
              ID: {booking.id.toUpperCase()}
            </span>
            
            <h3 className="font-extrabold text-sm text-gray-950 dark:text-white line-clamp-1 leading-tight mt-1 group-hover:text-blue-600 transition-colors">
              {booking.name}
            </h3>

            <span className="text-[10px] text-gray-400 font-bold block">
              📍 Lucknow • Owner: Rahul Sharma
            </span>
          </div>

          {/* Status Badge */}
          <span className={cn(
            "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 border select-none",
            getStatusStyle(booking.status)
          )}>
            <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", getStatusDotColor(booking.status))} />
            <span>{booking.status === 'Pending' ? 'Pending Approval' : booking.status}</span>
          </span>
        </div>

        {/* Selected Dates and leasing schedules */}
        <div className="grid grid-cols-2 gap-4 py-2 border-t border-b border-gray-100 dark:border-gray-850">
          <div className="flex items-center gap-1.5 text-xs text-gray-650 dark:text-gray-400 font-semibold min-w-0">
            <Calendar className="h-4 w-4 text-blue-500 shrink-0" />
            <span className="truncate">{booking.dates}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-gray-650 dark:text-gray-400 font-semibold">
            <Clock className="h-4 w-4 text-blue-500 shrink-0" />
            <span>{booking.duration}</span>
          </div>
        </div>

        {/* DYNAMIC PROGRESS BAR: Renders only on Active status */}
        {booking.status === 'Active' && activeProgress && (
          <div className="p-3 rounded-2xl bg-emerald-500/[0.01] dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-950/20 space-y-2 animate-in slide-in-from-top-4 duration-300">
            <div className="flex justify-between items-center text-[10px] font-black text-emerald-600 dark:text-emerald-450 uppercase tracking-widest leading-none">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {activeProgress.daysRemaining} Days Remaining
              </span>
              <span>{activeProgress.percentage}% Leased</span>
            </div>

            {/* Progress bar line */}
            <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-500 ease-out"
                style={{ width: `${activeProgress.percentage}%` }}
              />
            </div>
          </div>
        )}

      </div>

      {/* 2. Invoice & Actions Row */}
      <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between gap-4">
        {/* Total Cost */}
        <div>
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block leading-none select-none">
            Invoice Total
          </span>
          <span className="text-sm font-black text-gray-900 dark:text-white mt-1 block">
            {booking.price}
          </span>
        </div>

        {/* Context-aware Actions Button Group */}
        <div className="flex items-center gap-1.5">
          {/* Default primary check details triggers on all cards */}
          <button
            onClick={() => onViewDetails(booking)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-450 hover:text-blue-500 dark:border-gray-850 dark:hover:bg-gray-800 cursor-pointer transition-colors shrink-0"
            title="View Full Booking Details"
          >
            <Eye className="h-4 w-4" />
          </button>

          {/* Pending: Cancel Request */}
          {booking.status === 'Pending' && (
            <button
              onClick={() => onCancelRequest(booking.id, booking.name)}
              className="h-8 px-3 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 text-xs font-black cursor-pointer active:scale-95 transition-all flex items-center gap-1"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Cancel Request</span>
            </button>
          )}

          {/* Approved or Active: Contact Owner */}
          {(booking.status === 'Approved' || booking.status === 'Active') && (
            <button
              onClick={() => onContactOwner('Rahul Sharma')}
              className="h-8 px-3 rounded-lg border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-700 dark:text-gray-300 text-xs font-black cursor-pointer active:scale-95 transition-all flex items-center gap-1"
            >
              <MessageSquare className="h-3.5 w-3.5 text-blue-550 shrink-0" />
              <span>Contact Owner</span>
            </button>
          )}

          {/* Active: Request Extension */}
          {booking.status === 'Active' && (
            <button
              onClick={() => onRequestExtension(booking)}
              className="h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm cursor-pointer active:scale-95 transition-all flex items-center gap-1"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Extend Lease</span>
            </button>
          )}

          {/* Completed: Leave Review / Book Again */}
          {booking.status === 'Completed' && (
            <>
              <button
                onClick={() => onLeaveReview(booking.name)}
                className="h-8 px-3 rounded-lg border border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-300 text-xs font-black cursor-pointer active:scale-95 transition-all flex items-center gap-1"
              >
                <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500/20" />
                <span>Leave Review</span>
              </button>
              
              <button
                onClick={() => onBookAgain(booking.name)}
                className="h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-sm cursor-pointer active:scale-95 transition-all shrink-0"
              >
                Book Again
              </button>
            </>
          )}

          {/* Cancelled / Rejected: Book Again */}
          {(booking.status === 'Cancelled' || booking.status === 'Rejected') && (
            <button
              onClick={() => onBookAgain(booking.name)}
              className="h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm cursor-pointer active:scale-95 transition-all"
            >
              Book Again
            </button>
          )}

        </div>

      </div>

    </div>
  );
}
