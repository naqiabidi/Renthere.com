'use client';

import React from 'react';
import { Eye, ShieldCheck, Mail, MessageSquare, Trash2, Calendar, Clock, RefreshCw, Star, Info, Square, CheckSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import { OwnerRequest } from '@/lib/store';

interface RequestCardProps {
  request: OwnerRequest;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onViewDetails: (request: OwnerRequest) => void;
  onApprove: (request: OwnerRequest) => void;
  onReject: (request: OwnerRequest) => void;
  onContactRenter: (name: string) => void;
}

export default function RequestCard({
  request,
  isSelected,
  onToggleSelect,
  onViewDetails,
  onApprove,
  onReject,
  onContactRenter
}: RequestCardProps) {
  
  const getStatusStyle = (status: OwnerRequest['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-250/20';
      case 'Approved':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-250/20';
      case 'Active':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-250/20';
      case 'Completed':
        return 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400 border-gray-200 dark:border-gray-800';
      case 'Rejected':
        return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-250/20';
      default:
        return 'bg-gray-100 text-gray-500 border-gray-200';
    }
  };

  const getStatusDotColor = (status: OwnerRequest['status']) => {
    switch (status) {
      case 'Pending': return 'bg-amber-500';
      case 'Approved': return 'bg-blue-500';
      case 'Active': return 'bg-emerald-500';
      case 'Completed': return 'bg-gray-400';
      case 'Rejected': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className={cn(
      "rounded-3xl border p-5 bg-white dark:bg-gray-900 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-250 group relative text-left",
      isSelected 
        ? "border-blue-500 ring-2 ring-blue-500/10" 
        : "border-gray-150 dark:border-gray-800"
    )}>
      
      {/* Main visual block */}
      <div className="space-y-4">
        
        {/* Top header row: Checkbox, status badge */}
        <div className="flex justify-between items-start gap-3">
          
          {/* Renter avatar and Checkbox */}
          <div className="flex items-center gap-2.5">
            {request.status === 'Pending' && (
              <button
                type="button"
                onClick={() => onToggleSelect(request.id)}
                className="flex h-5 w-5 items-center justify-center rounded-md border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 text-blue-600 cursor-pointer shrink-0 transition-colors"
              >
                {isSelected ? (
                  <CheckSquare className="h-4.5 w-4.5 fill-blue-500/10" />
                ) : (
                  <Square className="h-4.5 w-4.5 text-gray-400" />
                )}
              </button>
            )}

            {/* Renter profile avatar and verified details */}
            <div className="flex items-center gap-2">
              <img
                src={request.renterAvatar}
                alt={request.renterName}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150';
                }}
                className="h-8 w-8 rounded-full object-cover border border-gray-100 shrink-0"
              />
              <div className="min-w-0">
                <span className="text-xs font-black text-gray-955 dark:text-white flex items-center gap-1 leading-none">
                  {request.renterName}
                  {request.renterVerified && (
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  )}
                </span>
                <span className="text-[9px] text-gray-400 font-bold block mt-0.5 select-none">
                  ⭐ {request.renterRating} • Member Since {request.renterJoinedYear}
                </span>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <span className={cn(
            "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider shrink-0 border select-none",
            getStatusStyle(request.status)
          )}>
            <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", getStatusDotColor(request.status))} />
            <span>{request.status === 'Pending' ? 'Pending Approval' : request.status}</span>
          </span>
        </div>

        {/* Middle row: Appliance Image & Details */}
        <div className="flex gap-3 bg-gray-50/50 dark:bg-gray-950/20 p-3 rounded-2xl border border-gray-100/50 dark:border-gray-850/50">
          <div className="h-12 w-12 rounded-xl bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 overflow-hidden flex items-center justify-center shrink-0">
            <img
              src={request.applianceImage}
              alt={request.applianceName}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
              className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-300"
            />
          </div>

          <div className="space-y-0.5 flex-1 min-w-0">
            <span className="text-[9px] text-gray-400 uppercase tracking-widest font-black block leading-none select-none">
              ID: {request.id}
            </span>
            <h4 className="font-extrabold text-xs text-gray-950 dark:text-white line-clamp-1 leading-tight mt-1 transition-colors">
              {request.applianceName}
            </h4>
            <span className="text-[10px] text-gray-400 font-bold block mt-0.5 select-none">
              Requested: {request.requestedOn}
            </span>
          </div>
        </div>

        {/* Selected Dates and leasing schedules */}
        <div className="grid grid-cols-2 gap-4 py-1.5">
          <div className="flex items-center gap-1.5 text-xs text-gray-650 dark:text-gray-400 font-semibold min-w-0">
            <Calendar className="h-4 w-4 text-blue-500 shrink-0" />
            <span className="truncate">{request.dates}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-gray-650 dark:text-gray-400 font-semibold">
            <Clock className="h-4 w-4 text-blue-500 shrink-0" />
            <span>{request.duration}</span>
          </div>
        </div>

      </div>

      {/* Invoice & Actions Row */}
      <div className="mt-4 pt-3.5 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between gap-4">
        {/* Total Cost */}
        <div>
          <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block leading-none select-none">
            Total Gross Amount
          </span>
          <span className="text-sm font-black text-gray-900 dark:text-white mt-1 block">
            {request.price}
          </span>
        </div>

        {/* Context-aware Actions Button Group */}
        <div className="flex items-center gap-1.5">
          {/* Default primary check details triggers on all cards */}
          <button
            onClick={() => onViewDetails(request)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-450 hover:text-blue-500 dark:border-gray-850 dark:hover:bg-gray-800 cursor-pointer transition-colors shrink-0"
            title="View Details Drawer"
          >
            <Eye className="h-4 w-4" />
          </button>

          {/* Pending action buttons */}
          {request.status === 'Pending' && (
            <>
              {/* Reject */}
              <button
                type="button"
                onClick={() => onReject(request)}
                className="h-8 px-2.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-650 text-xs font-black cursor-pointer active:scale-95 transition-all"
              >
                Reject
              </button>

              {/* Approve */}
              <button
                type="button"
                onClick={() => onApprove(request)}
                className="h-8 px-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm cursor-pointer active:scale-95 transition-all"
              >
                Approve
              </button>
            </>
          )}

          {/* Non-pending actions */}
          {request.status !== 'Pending' && (
            <button
              type="button"
              onClick={() => onContactRenter(request.renterName)}
              className="h-8 px-3 rounded-lg border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-700 dark:text-gray-300 text-xs font-black cursor-pointer active:scale-95 transition-all flex items-center gap-1"
            >
              <MessageSquare className="h-3.5 w-3.5 text-blue-550 shrink-0" />
              <span>Message</span>
            </button>
          )}

        </div>

      </div>

    </div>
  );
}
