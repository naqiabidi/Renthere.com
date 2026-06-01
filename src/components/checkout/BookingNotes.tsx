'use client';

import React from 'react';
import { FileText } from 'lucide-react';

interface BookingNotesProps {
  notes: string;
  setNotes: (notes: string) => void;
}

export default function BookingNotes({ notes, setNotes }: BookingNotesProps) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block flex items-center gap-1">
        <FileText className="h-3.5 w-3.5 text-blue-500 shrink-0" />
        <span>Lender Instructions / Booking Notes</span>
        <span className="text-gray-400 font-normal lowercase">(optional)</span>
      </label>
      
      <textarea
        rows={3}
        placeholder="Any special requests or instructions for the owner? (e.g., Please deliver after 5:00 PM, or install AC on the second floor)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full p-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-250 dark:border-gray-800 text-xs font-semibold focus:border-blue-500 outline-none resize-none leading-relaxed"
      />
    </div>
  );
}
