'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, ChevronDown, ChevronUp, AlertCircle, Info } from 'lucide-react';
import QuickReports from './QuickReports';
import AnalyticsGraphs from './AnalyticsGraphs';

type ReportPreset = 'ThisMonth' | 'LastMonth' | 'ThisYear' | 'Custom';

export default function RentalAnalyticsSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [activePreset, setActivePreset] = useState<ReportPreset>('ThisMonth');

  return (
    <div className="rounded-3xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-xs overflow-hidden transition-all text-left">
      
      {/* 1. Collapsible Trigger Bar */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-14 px-6 flex items-center justify-between hover:bg-gray-50/50 dark:hover:bg-gray-855/30 transition-colors cursor-pointer select-none active:bg-gray-50"
      >
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-sm font-black text-gray-905 dark:text-white uppercase tracking-wider">
            Rental Analytics & Financial Dashboards
          </h3>
        </div>

        {/* Arrow Toggle */}
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest hidden sm:inline select-none">
            {isOpen ? 'Collapse Panel' : 'Expand Financial Charts'}
          </span>
          {isOpen ? (
            <ChevronUp className="h-4 w-4 text-gray-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-gray-500" />
          )}
        </div>
      </button>

      {/* 2. Collapsible Body Section */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <div className="p-6 border-t border-gray-150 dark:border-gray-850 space-y-6">
              
              {/* Presets Cards bar */}
              <div className="space-y-3">
                <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none select-none">
                  Statement Period Presets
                </span>
                <QuickReports
                  activePreset={activePreset}
                  setActivePreset={setActivePreset}
                />
              </div>

              {/* Analytics graphs visual layout */}
              <div className="pt-2 border-t border-gray-100 dark:border-gray-850">
                <AnalyticsGraphs />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
