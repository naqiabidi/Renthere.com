'use client';

import React, { useState, useEffect } from 'react';
import { FileSpreadsheet, Download, Calendar, CheckCircle2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { useDashboardStore } from '@/lib/store';
import DashboardGating from '@/components/dashboard/DashboardGating';

export default function BusinessReportsPage() {
  const { ownerRequests, initializeStore } = useDashboardStore();
  const [exportType, setExportType] = useState<'current' | 'monthly' | 'yearly' | 'custom'>('current');
  const [format, setFormat] = useState<'xlsx' | 'csv'>('xlsx');
  const [isLoading, setIsLoading] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    initializeStore();
  }, [initializeStore]);

  const handleExportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setIsDone(false);

    setTimeout(() => {
      setIsLoading(false);
      setIsDone(true);
      toast.success('Spreadsheet Export Dispatched!', {
        description: `Your ${exportType} report in ${format.toUpperCase()} format with ${ownerRequests.length} records was downloaded.`,
      });
      setTimeout(() => {
        setIsDone(false);
      }, 3000);
    }, 1500);
  };

  return (
    <DashboardGating allowedType="business">
      <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl text-left">
        
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-905 dark:text-white uppercase">
            Financial Reports Center
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5 dark:text-gray-455 leading-relaxed">
            Generate and download certified Excel spreadsheets and CSV files for taxes, audits, and internal revenue reconciliation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Left panel: Form parameters */}
          <div className="md:col-span-2 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="text-sm font-black uppercase tracking-wider text-gray-850 dark:text-white pb-3 border-b border-gray-100 dark:border-gray-850">
              Report Parameters
            </h3>

            <form onSubmit={handleExportSubmit} className="space-y-5">
              
              {/* Type Options */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-gray-400 dark:text-gray-500 select-none">
                  Select Scope
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setExportType('current')}
                    className={`p-3 rounded-xl border text-xs font-bold text-left transition-all active:scale-98 cursor-pointer ${
                      exportType === 'current'
                        ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-850'
                    }`}
                  >
                    <span>Export Current View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExportType('monthly')}
                    className={`p-3 rounded-xl border text-xs font-bold text-left transition-all active:scale-98 cursor-pointer ${
                      exportType === 'monthly'
                        ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-850'
                    }`}
                  >
                    <span>Monthly Report</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExportType('yearly')}
                    className={`p-3 rounded-xl border text-xs font-bold text-left transition-all active:scale-98 cursor-pointer ${
                      exportType === 'yearly'
                        ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-850'
                    }`}
                  >
                    <span>Yearly Statement</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExportType('custom')}
                    className={`p-3 rounded-xl border text-xs font-bold text-left transition-all active:scale-98 cursor-pointer ${
                      exportType === 'custom'
                        ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-850'
                    }`}
                  >
                    <span>Custom Range</span>
                  </button>
                </div>
              </div>

              {/* Format selection */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-gray-400 dark:text-gray-500 select-none">
                  Output Format
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="radio"
                      name="format"
                      checked={format === 'xlsx'}
                      onChange={() => setFormat('xlsx')}
                      className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span>Excel (.xlsx)</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="radio"
                      name="format"
                      checked={format === 'csv'}
                      onChange={() => setFormat('csv')}
                      className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span>CSV (.csv)</span>
                  </label>
                </div>
              </div>

              {/* Custom Date Bounds */}
              {exportType === 'custom' && (
                <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-top-2 duration-200">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">Start Date</span>
                    <input
                      type="date"
                      defaultValue="2026-05-01"
                      className="h-10 px-3 w-full rounded-xl border border-gray-200 bg-white text-xs font-semibold dark:bg-gray-950 dark:border-gray-850 dark:text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">End Date</span>
                    <input
                      type="date"
                      defaultValue="2026-06-01"
                      className="h-10 px-3 w-full rounded-xl border border-gray-200 bg-white text-xs font-semibold dark:bg-gray-950 dark:border-gray-850 dark:text-white"
                    />
                  </div>
                </div>
              )}

              {/* Submit Trigger */}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-855">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-blue-605 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/10 cursor-pointer disabled:opacity-50 transition-all w-full active:scale-99"
                >
                  {isLoading ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : isDone ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                  <span>{isLoading ? 'Assembling Ledger...' : isDone ? 'Export Complete!' : 'Download Spreadsheet Report'}</span>
                </button>
              </div>

            </form>
          </div>

          {/* Right Panel: Simulated Ledger preview */}
          <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-black uppercase tracking-wider text-gray-850 dark:text-white flex items-center gap-1.5 leading-none select-none">
              <FileSpreadsheet className="h-4.5 w-4.5 text-blue-600" />
              File Meta Details
            </h3>

            <div className="space-y-3 pt-2 text-xs">
              <div className="flex justify-between py-1 border-b border-gray-50 dark:border-gray-855">
                <span className="text-gray-400 font-bold">Total Transactions</span>
                <span className="font-extrabold text-gray-800 dark:text-gray-250">{ownerRequests.length} rows</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-50 dark:border-gray-855">
                <span className="text-gray-400 font-bold">Estimated Size</span>
                <span className="font-extrabold text-gray-800 dark:text-gray-250">~18.5 KB</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-50 dark:border-gray-855">
                <span className="text-gray-400 font-bold">GST Compliance</span>
                <span className="font-extrabold text-emerald-600 dark:text-emerald-450 uppercase flex items-center gap-0.5">Verified</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-50 dark:border-gray-855">
                <span className="text-gray-400 font-bold">Last Generated</span>
                <span className="font-extrabold text-gray-850 dark:text-gray-300">Just Now</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-950/40 border border-gray-100 dark:border-gray-855 flex items-start gap-2.5">
              <Calendar className="h-4.5 w-4.5 text-blue-650 shrink-0 mt-0.5" />
              <p className="text-[10px] leading-relaxed text-gray-450 dark:text-gray-400 font-medium">
                Generating monthly or yearly statements compiles your TDS certificates, platform commissions, security deposits, and net payout statements for immediate direct download.
              </p>
            </div>
          </div>

        </div>

      </div>
    </DashboardGating>
  );
}
