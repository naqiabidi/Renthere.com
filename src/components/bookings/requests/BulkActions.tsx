'use client';

import React from 'react';
import { Landmark, Trash2, CheckSquare, Square, Download, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BulkActionsProps {
  selectedCount: number;
  totalPendingCount: number;
  onSelectAll: () => void;
  onClearSelection: () => void;
  onBulkApprove: () => void;
  onBulkReject: () => void;
  onExport: () => void;
  isAllSelected: boolean;
}

export default function BulkActions({
  selectedCount,
  totalPendingCount,
  onSelectAll,
  onClearSelection,
  onBulkApprove,
  onBulkReject,
  onExport,
  isAllSelected
}: BulkActionsProps) {
  if (totalPendingCount === 0) return null;

  return (
    <div className="p-4 rounded-3xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-xs flex flex-wrap gap-4 items-center justify-between transition-all select-none">
      
      {/* Select All Checkbox trigger */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onSelectAll}
          className="flex h-5 w-5 items-center justify-center rounded-md border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 text-blue-600 cursor-pointer shrink-0 transition-colors"
        >
          {isAllSelected ? (
            <CheckSquare className="h-4.5 w-4.5 fill-blue-500/10" />
          ) : (
            <Square className="h-4.5 w-4.5 text-gray-400" />
          )}
        </button>

        <span className="text-xs font-bold text-gray-700 dark:text-gray-300 select-none">
          {selectedCount > 0 
            ? `${selectedCount} of ${totalPendingCount} Selected` 
            : `Select All Pending (${totalPendingCount})`
          }
        </span>
      </div>

      {/* Bulk action buttons layout */}
      <div className="flex items-center gap-2 flex-wrap">
        
        {/* Approve Selected */}
        <button
          onClick={onBulkApprove}
          disabled={selectedCount === 0}
          className={cn(
            "h-8 px-3 rounded-lg text-xs font-black flex items-center gap-1 cursor-pointer transition-all active:scale-97 select-none border",
            selectedCount > 0
              ? "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-500 shadow-sm shadow-emerald-500/15"
              : "bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-950/40 dark:border-gray-850"
          )}
        >
          <Check className="h-3.5 w-3.5 stroke-[3]" />
          <span>Bulk Approve</span>
        </button>

        {/* Reject Selected */}
        <button
          onClick={onBulkReject}
          disabled={selectedCount === 0}
          className={cn(
            "h-8 px-3 rounded-lg text-xs font-black flex items-center gap-1 cursor-pointer transition-all active:scale-97 select-none border",
            selectedCount > 0
              ? "border-red-200 hover:bg-red-50 text-red-600 dark:border-red-950/40 dark:hover:bg-red-950/20 dark:text-red-400"
              : "bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-950/40 dark:border-gray-850"
          )}
        >
          <X className="h-3.5 w-3.5 stroke-[3]" />
          <span>Bulk Reject</span>
        </button>

        {/* Export spreadsheet simulation */}
        <button
          onClick={onExport}
          className="h-8 px-3 rounded-lg border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 text-gray-750 dark:text-gray-300 text-xs font-black flex items-center gap-1 cursor-pointer active:scale-97 select-none transition-colors"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export Selected</span>
        </button>

        {/* Clear selection */}
        {selectedCount > 0 && (
          <button
            onClick={onClearSelection}
            className="text-[10px] font-black text-gray-400 hover:text-gray-950 dark:hover:text-white uppercase tracking-widest cursor-pointer ml-1 select-none"
          >
            Clear
          </button>
        )}

      </div>

    </div>
  );
}
