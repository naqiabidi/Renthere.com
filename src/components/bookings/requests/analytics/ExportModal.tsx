'use client';

import React, { useState } from 'react';
import { X, FileText, Download, CheckSquare, Square, Calendar, Filter, HelpCircle } from 'lucide-react';
import { toast } from 'sonner';
import * as XLSX from 'xlsx';
import { OwnerRequest } from '@/lib/store';
import { cn } from '@/lib/utils';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  requests: OwnerRequest[];
}

export default function ExportModal({ isOpen, onClose, requests }: ExportModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<'xlsx' | 'csv'>('xlsx');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedMonth, setSelectedMonth] = useState<string>('2026-06'); // Default to June 2026
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  // Extract unique categories from requests
  const categories = ['All', ...Array.from(new Set(requests.map((r) => r.applianceCategory)))];

  const handleExport = () => {
    // 1. Filter raw requests based on selection
    const filtered = requests.filter((r) => {
      // Status Filter
      if (selectedStatus !== 'All' && r.status !== selectedStatus) return false;

      // Category Filter
      if (selectedCategory !== 'All' && r.applianceCategory !== selectedCategory) return false;

      // Month Filter (yyyy-mm)
      if (selectedMonth && r.startDate) {
        const reqMonth = r.startDate.substring(0, 7); // '2026-06'
        if (reqMonth !== selectedMonth) return false;
      }

      return true;
    });

    if (filtered.length === 0) {
      toast.warning('No records matched your selected filters.');
      return;
    }

    try {
      // 2. Map main rentals data for Sheet 1
      const mainSheetData = filtered.map((r) => {
        const rentalAmtNum = parseFloat(r.subtotal?.replace(/[^0-9]/g, '') || '0');
        const depositNum = parseFloat(r.securityDeposit.replace(/[^0-9]/g, '') || '0');
        const feeNum = parseFloat(r.platformFee.replace(/[^0-9]/g, '') || '0');
        const netNum = parseFloat(r.netEarnings.replace(/[^0-9]/g, '') || '0');
        
        return {
          'Booking ID': r.id,
          'Appliance Name': r.applianceName,
          'Customer Name': r.renterName,
          'Start Date': r.startDate,
          'End Date': r.endDate,
          'Rental Days': parseInt(r.duration) || 5,
          'Rental Amount': `₹${rentalAmtNum}`,
          'Security Deposit': `₹${depositNum}`,
          'Platform Fee': `₹${feeNum}`,
          'Net Earnings': `₹${netNum}`,
          'Booking Status': r.status,
          'Created Date': r.requestedOn,
        };
      });

      // 3. Compile Monthly Summary for Sheet 2
      const completed = filtered.filter((r) => r.status === 'Completed').length;
      const cancelled = filtered.filter((r) => r.status === 'Rejected').length;
      
      const totalRev = filtered.reduce((acc, r) => {
        if (r.status === 'Completed' || r.status === 'Active') {
          return acc + (parseFloat(r.subtotal?.replace(/[^0-9]/g, '') || '0'));
        }
        return acc;
      }, 0);

      const totalFees = filtered.reduce((acc, r) => {
        if (r.status === 'Completed' || r.status === 'Active') {
          return acc + (parseFloat(r.platformFee.replace(/[^0-9]/g, '') || '0'));
        }
        return acc;
      }, 0);

      const netIncome = totalRev - totalFees;

      const avgRating = filtered.reduce((acc, r) => acc + r.renterRating, 0) / filtered.length;

      // Find top performance appliance category
      const counts: Record<string, number> = {};
      filtered.forEach((r) => {
        counts[r.applianceName] = (counts[r.applianceName] || 0) + 1;
      });
      let topAppliance = 'None';
      let maxCount = 0;
      Object.entries(counts).forEach(([name, count]) => {
        if (count > maxCount) {
          maxCount = count;
          topAppliance = name;
        }
      });

      const summarySheetData = [
        { Metric: 'Total Bookings Received', Value: filtered.length },
        { Metric: 'Completed Bookings', Value: completed },
        { Metric: 'Cancelled Bookings', Value: cancelled },
        { Metric: 'Total Gross Revenue', Value: `₹${totalRev}` },
        { Metric: 'Total Platform Fees Paid', Value: `₹${totalFees}` },
        { Metric: 'Lender Net Income Payout', Value: `₹${netIncome}` },
        { Metric: 'Average Renter Trust Rating', Value: `${avgRating.toFixed(1)} / 5.0` },
        { Metric: 'Top Performing Appliance', Value: topAppliance },
      ];

      // 4. Create Workbook and Sheets using SheetJS
      const wb = XLSX.utils.book_new();

      const mainWs = XLSX.utils.json_to_sheet(mainSheetData);
      const summaryWs = XLSX.utils.json_to_sheet(summarySheetData);

      // Add worksheets to workbook
      const formattedMonth = new Date(`${selectedMonth}-01`).toLocaleString('default', { month: 'long', year: 'numeric' });
      XLSX.utils.book_append_sheet(wb, mainWs, `${formattedMonth} Rentals`);
      XLSX.utils.book_append_sheet(wb, summaryWs, 'Monthly Summary');

      // 5. Trigger browser file download directly
      const filename = `Renting_Lender_Report_${selectedMonth}.${selectedFormat}`;
      
      if (selectedFormat === 'xlsx') {
        XLSX.writeFile(wb, filename);
      } else {
        // Convert Sheet 1 to CSV and trigger download
        const csvContent = XLSX.utils.sheet_to_csv(mainWs);
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      // Success Notification
      toast.success('Excel report generated successfully.', {
        description: `Downloaded file: "${filename}" containing ${filtered.length} entries.`,
        action: {
          label: 'Download Again',
          onClick: () => handleExport()
        }
      });
      onClose();

    } catch (error) {
      console.error(error);
      toast.error('Export Failed', {
        description: 'An error occurred while compiling spreadsheet data client-side.'
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-6 shadow-2xl animate-in zoom-in duration-300 space-y-6 text-left">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-850">
          <h3 className="text-base font-black text-gray-950 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            Export Financial Report
          </h3>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-lg border border-gray-200 hover:bg-gray-50 dark:border-gray-805 dark:hover:bg-gray-855 flex items-center justify-center text-gray-450 hover:text-gray-955 dark:hover:text-white cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Filter Configuration Options */}
        <div className="space-y-4">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block leading-none select-none">
            Report Pre-filters
          </span>

          <div className="grid grid-cols-2 gap-4">
            {/* Status Select */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-gray-400 dark:text-gray-500 font-bold block select-none">Booking Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full h-10 px-3 text-xs bg-white border border-gray-250 dark:bg-gray-900 dark:border-gray-800 rounded-xl focus:border-blue-600 focus:outline-hidden text-gray-900 dark:text-white"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending Approval</option>
                <option value="Approved">Approved / Upcoming</option>
                <option value="Active">Active Leases</option>
                <option value="Completed">Completed Rentals</option>
                <option value="Rejected">Rejected Logs</option>
              </select>
            </div>

            {/* Date Month Selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-gray-400 dark:text-gray-500 font-bold block select-none">Statement Month</label>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full h-10 px-3 text-xs bg-white border border-gray-250 dark:bg-gray-900 dark:border-gray-800 rounded-xl focus:border-blue-600 focus:outline-hidden text-gray-900 dark:text-white"
              />
            </div>

            {/* Category selection */}
            <div className="space-y-1.5 col-span-2">
              <label className="text-[10px] text-gray-400 dark:text-gray-500 font-bold block select-none">Appliance Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full h-10 px-3 text-xs bg-white border border-gray-250 dark:bg-gray-900 dark:border-gray-800 rounded-xl focus:border-blue-600 focus:outline-hidden text-gray-900 dark:text-white"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Listed Appliances' : cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Export Formats options */}
        <div className="space-y-3">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block leading-none select-none">
            Download Format Type
          </span>

          <div className="grid grid-cols-2 gap-3.5">
            {/* Excel format */}
            <button
              onClick={() => setSelectedFormat('xlsx')}
              className={cn(
                "p-4 rounded-2xl border text-left flex flex-col justify-between h-24 cursor-pointer select-none transition-all active:scale-97",
                selectedFormat === 'xlsx'
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-450 font-extrabold ring-2 ring-emerald-500/10"
                  : "bg-white border-gray-250 dark:bg-gray-900 dark:border-gray-800 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-855"
              )}
            >
              <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-500/20 px-2 py-0.5 rounded-md self-start">
                Excel
              </span>
              <div>
                <span className="text-xs font-black block leading-none text-gray-900 dark:text-white mt-2">
                  Excel Worksheet
                </span>
                <span className="text-[9px] text-gray-400 font-bold block mt-1">
                  Multi-sheet .xlsx file (Recommended)
                </span>
              </div>
            </button>

            {/* CSV Format */}
            <button
              onClick={() => setSelectedFormat('csv')}
              className={cn(
                "p-4 rounded-2xl border text-left flex flex-col justify-between h-24 cursor-pointer select-none transition-all active:scale-97",
                selectedFormat === 'csv'
                  ? "bg-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-450 font-extrabold ring-2 ring-blue-500/10"
                  : "bg-white border-gray-250 dark:bg-gray-900 dark:border-gray-800 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-855"
              )}
            >
              <span className="text-[9px] font-black uppercase tracking-wider bg-blue-500/20 px-2 py-0.5 rounded-md self-start">
                CSV
              </span>
              <div>
                <span className="text-xs font-black block leading-none text-gray-900 dark:text-white mt-2">
                  CSV Spreadsheet
                </span>
                <span className="text-[9px] text-gray-400 font-bold block mt-1">
                  Comma-separated row values (.csv)
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Disclaimer footer */}
        <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-950 border border-gray-150 dark:border-gray-850 text-xs text-gray-500 dark:text-gray-450 leading-relaxed flex gap-2.5 items-start">
          <HelpCircle className="h-4.5 w-4.5 text-blue-500 shrink-0 mt-0.5" />
          <div>
            Reports are generated entirely **client-side** in your browser. All figures are compiled directly from your local peer-to-peer transaction catalog.
          </div>
        </div>

        {/* Actions Button bar */}
        <div className="flex gap-3 pt-3 border-t border-gray-100 dark:border-gray-850">
          <button
            onClick={onClose}
            className="flex-1 h-10 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 text-xs font-black cursor-pointer active:scale-97 select-none transition-colors"
          >
            Cancel
          </button>
          
          <button
            onClick={handleExport}
            className="flex-1 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md cursor-pointer active:scale-97 select-none transition-colors flex items-center justify-center gap-1.5"
          >
            <Download className="h-4 w-4" />
            <span>Generate Report</span>
          </button>
        </div>

      </div>
    </div>
  );
}
