'use client';

import React from 'react';
import { Calendar, Layers, ShieldCheck, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

type ReportPreset = 'ThisMonth' | 'LastMonth' | 'ThisYear' | 'Custom';

interface QuickReportsProps {
  activePreset: ReportPreset;
  setActivePreset: (preset: ReportPreset) => void;
  onOpenCustomSelector?: () => void;
}

export default function QuickReports({
  activePreset,
  setActivePreset,
  onOpenCustomSelector
}: QuickReportsProps) {
  
  const presets: { key: ReportPreset; label: string; desc: string; icon: React.ComponentType<any>; color: string }[] = [
    {
      key: 'ThisMonth',
      label: 'This Month',
      desc: 'June 2026 Statement',
      icon: Calendar,
      color: 'bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400',
    },
    {
      key: 'LastMonth',
      label: 'Last Month',
      desc: 'May 2026 Statement',
      icon: TrendingUp,
      color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400',
    },
    {
      key: 'ThisYear',
      label: 'This Year',
      desc: '2026 Financial Logs',
      icon: ShieldCheck,
      color: 'bg-purple-500/10 border-purple-500/20 text-purple-600 dark:text-purple-400',
    },
    {
      key: 'Custom',
      label: 'Custom Report',
      desc: 'Select parameters',
      icon: Layers,
      color: 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400',
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 select-none">
      {presets.map((preset) => {
        const isActive = activePreset === preset.key;
        const Icon = preset.icon;

        return (
          <button
            key={preset.key}
            type="button"
            onClick={() => {
              setActivePreset(preset.key);
              if (preset.key === 'Custom' && onOpenCustomSelector) {
                onOpenCustomSelector();
              }
            }}
            className={cn(
              "p-4 rounded-3xl border text-left flex flex-col justify-between h-28 cursor-pointer select-none transition-all duration-200 active:scale-97 hover:shadow-xs",
              isActive
                ? "bg-white dark:bg-gray-900 border-blue-500 ring-2 ring-blue-500/10 shadow-sm"
                : "bg-white/80 dark:bg-gray-900/60 border-gray-150 dark:border-gray-805"
            )}
          >
            {/* Top Icon Pill */}
            <div className={cn("h-8 w-8 rounded-xl flex items-center justify-center shrink-0 border", preset.color)}>
              <Icon className="h-4.5 w-4.5" />
            </div>

            {/* Label and description */}
            <div className="mt-2.5">
              <span className={cn(
                "text-xs font-black block leading-none transition-colors",
                isActive ? "text-blue-650" : "text-gray-900 dark:text-white"
              )}>
                {preset.label}
              </span>
              <span className="text-[10px] text-gray-400 font-bold block mt-1 leading-tight select-none">
                {preset.desc}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
