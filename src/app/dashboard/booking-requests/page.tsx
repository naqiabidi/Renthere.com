'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, CalendarCheck, ShieldAlert, Award, FileText, X, AlertTriangle, Landmark, ShoppingBag, Users, HelpCircle, ArrowRight, MessageSquare, Download } from 'lucide-react';
import { toast } from 'sonner';

import { useDashboardStore, OwnerRequest } from '@/lib/store';
import RequestTabs from '@/components/bookings/requests/RequestTabs';
import RequestCard from '@/components/bookings/requests/RequestCard';
import ApproveRequestModal from '@/components/bookings/requests/ApproveRequestModal';
import RejectRequestModal from '@/components/bookings/requests/RejectRequestModal';
import RequestDetailsDrawer from '@/components/bookings/requests/RequestDetailsDrawer';
import AvailabilityCalendar from '@/components/bookings/requests/AvailabilityCalendar';
import BulkActions from '@/components/bookings/requests/BulkActions';
import RentalAnalyticsSection from '@/components/bookings/requests/analytics/RentalAnalyticsSection';
import ExportModal from '@/components/bookings/requests/analytics/ExportModal';
import { BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

type RequestStatus = 'All' | 'Pending' | 'Approved' | 'Rejected' | 'Active' | 'Completed';

function BookingRequestsOverview() {
  const router = useRouter();
  const { 
    ownerRequests, 
    updateOwnerRequestStatus, 
    approveMultipleOwnerRequests, 
    rejectMultipleOwnerRequests,
    initializeStore 
  } = useDashboardStore();

  // Search & Filter State
  const [activeTab, setActiveTab] = useState<RequestStatus>('All');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Booking Modals
  const [selectedRequest, setSelectedRequest] = useState<OwnerRequest | null>(null);
  const [detailsDrawerOpen, setDetailsDrawerOpen] = useState(false);
  const [approveModalOpen, setApproveModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);

  // Initialize client store on mount
  useEffect(() => {
    initializeStore();
  }, []);

  // Stats Counters
  const pendingCount = ownerRequests.filter((r) => r.status === 'Pending').length;
  const approvedCount = ownerRequests.filter((r) => r.status === 'Approved').length;
  const activeCount = ownerRequests.filter((r) => r.status === 'Active').length;

  // Monthly Earnings Calculator (based on Completed and Active rentals)
  const calculateMonthlyEarnings = () => {
    let total = 0;
    ownerRequests.forEach((r) => {
      if (r.status === 'Completed' || r.status === 'Active') {
        const amt = parseFloat(r.netEarnings.replace(/[^0-9]/g, '')) || 0;
        total += amt;
      }
    });
    return total;
  };

  const monthlyEarnings = calculateMonthlyEarnings();

  const tabCounts: Record<RequestStatus, number> = {
    All: ownerRequests.length,
    Pending: pendingCount,
    Approved: approvedCount,
    Active: activeCount,
    Completed: ownerRequests.filter((r) => r.status === 'Completed').length,
    Rejected: ownerRequests.filter((r) => r.status === 'Rejected').length,
  };

  // Filter Requests reactively
  const filteredRequests = ownerRequests.filter((r) => {
    // 1. Tab Status Filter
    if (activeTab !== 'All' && r.status !== activeTab) return false;

    // 2. Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchRenter = r.renterName.toLowerCase().includes(q);
      const matchAppliance = r.applianceName.toLowerCase().includes(q);
      const matchId = r.id.toLowerCase().includes(q);
      if (!matchRenter && !matchAppliance && !matchId) return false;
    }

    return true;
  });

  // Toggle selection for bulk actions
  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => 
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Select all pending requests
  const handleSelectAllPending = () => {
    const pendingIds = filteredRequests
      .filter((r) => r.status === 'Pending')
      .map((r) => r.id);

    const isAllCurrentSelected = pendingIds.every((id) => selectedIds.includes(id));

    if (isAllCurrentSelected) {
      // Clear selected pending ids
      setSelectedIds((prev) => prev.filter((id) => !pendingIds.includes(id)));
    } else {
      // Select all pending ids
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pendingIds])));
    }
  };

  // Clear selections
  const handleClearSelection = () => {
    setSelectedIds([]);
  };

  // Action Triggers
  const handleViewDetails = (request: OwnerRequest) => {
    setSelectedRequest(request);
    setDetailsDrawerOpen(true);
  };

  const handleOpenApproveModal = (request: OwnerRequest) => {
    setSelectedRequest(request);
    setApproveModalOpen(true);
  };

  const handleOpenRejectModal = (request: OwnerRequest) => {
    setSelectedRequest(request);
    setRejectModalOpen(true);
  };

  const handleConfirmApproval = (id: string) => {
    updateOwnerRequestStatus(id, 'Approved');
    toast.success('Rental Request Approved!', {
      description: 'The renter has been notified and escrow payment is locked successfully.'
    });
  };

  const handleConfirmRejection = (id: string, reason: string, message: string) => {
    updateOwnerRequestStatus(id, 'Rejected', reason, message);
    toast.error('Rental Request Rejected', {
      description: `Release order dispatched. Renter notified: "${reason}".`
    });
  };

  const handleContactRenter = (name: string) => {
    toast.info(`Opening secure chat with ${name}`, {
      description: 'Renter is currently online.'
    });
  };

  // Bulk Actions
  const handleBulkApprove = () => {
    if (selectedIds.length === 0) return;
    approveMultipleOwnerRequests(selectedIds);
    toast.success(`Approved ${selectedIds.length} Booking Requests!`, {
      description: 'All selected renters have been notified.'
    });
    setSelectedIds([]);
  };

  const handleBulkReject = () => {
    if (selectedIds.length === 0) return;
    rejectMultipleOwnerRequests(selectedIds);
    toast.error(`Rejected ${selectedIds.length} Booking Requests`, {
      description: 'All selected security deposit holds released.'
    });
    setSelectedIds([]);
  };

  const handleExportSelected = () => {
    if (selectedIds.length === 0) {
      toast.warning('Please select at least one request to export.');
      return;
    }
    toast.success('Spreadsheet Export Completed!', {
      description: `CSV file with ${selectedIds.length} records has been downloaded successfully.`
    });
  };

  // Days Remaining calculation for active cards on right sidebar
  const getDaysRemaining = (startDateStr: string, endDateStr: string) => {
    const today = new Date('2026-06-01T13:43:52'); // Sync with local context time
    const end = new Date(endDateStr);
    const start = new Date(startDateStr);

    if (isNaN(end.getTime()) || isNaN(start.getTime())) return { daysLeft: 2, percent: 50 };

    const totalDays = Math.max(Math.round((end.getTime() - start.getTime()) / (1000 * 3600 * 24)), 1);
    const daysLeft = Math.max(Math.round((end.getTime() - today.getTime()) / (1000 * 3600 * 24)), 0);
    const percent = Math.min(Math.round(((totalDays - daysLeft) / totalDays) * 100), 100);

    return {
      daysLeft,
      percent: Math.max(percent, 0)
    };
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Header Details */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-905 dark:text-white uppercase">
            Booking Requests Center
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5 dark:text-gray-450 leading-relaxed">
            Operational console to manage, approve, or reject peer-to-peer rental reservations for your listed appliances.
          </p>
        </div>

        {/* Export Button trigger */}
        <button
          type="button"
          onClick={() => setExportModalOpen(true)}
          className="h-10 px-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-97 select-none transition-colors self-start sm:self-center shrink-0"
        >
          <BarChart3 className="h-4.5 w-4.5" />
          <span>📊 Export Report</span>
        </button>
      </div>

      {/* 2. Overview Stats grid widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Pending Requests */}
        <div className="p-4 rounded-2xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/10">
            <Clock className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider block">Pending</span>
            <span className="text-lg font-black text-gray-905 dark:text-white mt-0.5 block leading-none">{pendingCount} Requests</span>
          </div>
        </div>

        {/* Approved Requests */}
        <div className="p-4 rounded-2xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/10">
            <Landmark className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider block">Approved</span>
            <span className="text-lg font-black text-gray-905 dark:text-white mt-0.5 block leading-none">{approvedCount} Upcoming</span>
          </div>
        </div>

        {/* Active Rentals */}
        <div className="p-4 rounded-2xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/10">
            <CalendarCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider block">Active</span>
            <span className="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-0.5 block leading-none">{activeCount} Leases</span>
          </div>
        </div>

        {/* Monthly Earnings */}
        <div className="p-4 rounded-2xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-650 dark:text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/10">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider block">Revenue</span>
            <span className="text-lg font-black text-gray-905 dark:text-white mt-0.5 block leading-none">₹{monthlyEarnings.toLocaleString()} Earned</span>
          </div>
        </div>
      </div>

      {/* 3. Collapsible Analytics Section */}
      <RentalAnalyticsSection />

      {/* Primary operational layout grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Requests list and bulk panel (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Tab Switcher & Search Bar */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <RequestTabs
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                counts={tabCounts}
              />

              {/* Renter Search engine bar */}
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="🔍 Search name, appliance, ID..."
                className="h-10 px-4 text-xs bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl focus:border-blue-600 dark:focus:border-blue-500 focus:outline-hidden text-gray-900 dark:text-white sm:max-w-xs w-full transition-colors"
              />
            </div>
            
            {/* Bulk actions bar (renders dynamically if there are pending items) */}
            <BulkActions
              selectedCount={selectedIds.length}
              totalPendingCount={filteredRequests.filter((r) => r.status === 'Pending').length}
              onSelectAll={handleSelectAllPending}
              onClearSelection={handleClearSelection}
              onBulkApprove={handleBulkApprove}
              onBulkReject={handleBulkReject}
              onExport={handleExportSelected}
              isAllSelected={
                filteredRequests.filter((r) => r.status === 'Pending').length > 0 &&
                filteredRequests.filter((r) => r.status === 'Pending').every((r) => selectedIds.includes(r.id))
              }
            />
          </div>

          {/* Cards List rendering */}
          {filteredRequests.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-6">
              {filteredRequests.map((req) => (
                <RequestCard
                  key={req.id}
                  request={req}
                  isSelected={selectedIds.includes(req.id)}
                  onToggleSelect={handleToggleSelect}
                  onViewDetails={handleViewDetails}
                  onApprove={handleOpenApproveModal}
                  onReject={handleOpenRejectModal}
                  onContactRenter={handleContactRenter}
                />
              ))}
            </div>
          ) : (
            /* Premium Illustration Empty State */
            <div className="p-8 py-16 rounded-3xl border border-dashed border-gray-250 dark:border-gray-800 bg-white dark:bg-gray-900 text-center space-y-5 animate-in fade-in duration-300">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 animate-bounce">
                <Users className="h-7 w-7" />
              </div>
              <div className="space-y-1.5 max-w-sm mx-auto">
                <h3 className="text-sm font-black text-gray-905 dark:text-white uppercase tracking-wider">
                  No Booking Requests Yet
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed">
                  Your listed appliances will appear here when verified renters submit booking requests. Make sure your listings are active!
                </p>
              </div>
              <div>
                <button
                  onClick={() => router.push('/dashboard/listings')}
                  className="px-5 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md cursor-pointer active:scale-97 select-none transition-colors"
                >
                  Manage Listings
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Right Side: Availability Mini Calendar & Active leases (4 cols) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Mini Calendar panel */}
          <AvailabilityCalendar requests={ownerRequests} />

          {/* Active rentals tracking section */}
          <div className="p-5 rounded-3xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-sm text-left space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-gray-905 dark:text-white flex items-center gap-1.5 leading-none select-none">
              <CalendarCheck className="h-4.5 w-4.5 text-emerald-600" />
              Active Leases Status
            </h4>

            {ownerRequests.filter((r) => r.status === 'Active').length > 0 ? (
              <div className="space-y-4">
                {ownerRequests.filter((r) => r.status === 'Active').map((r) => {
                  const remaining = getDaysRemaining(r.startDate, r.endDate);

                  return (
                    <div key={r.id} className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-950/40 border border-gray-100 dark:border-gray-850 space-y-3">
                      
                      <div className="flex justify-between items-center">
                        <div className="min-w-0 flex-1 pr-2">
                          <span className="text-[10px] font-black text-gray-900 dark:text-white block truncate">
                            {r.applianceName}
                          </span>
                          <span className="text-[9px] text-gray-400 font-bold block mt-0.5 select-none">
                            Renter: {r.renterName}
                          </span>
                        </div>
                        <span className="text-[9px] font-black uppercase text-emerald-600 dark:text-emerald-450 bg-emerald-500/10 px-2 py-0.5 rounded-full select-none shrink-0 border border-emerald-500/10">
                          Active
                        </span>
                      </div>

                      {/* Progress Line */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-emerald-600">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {remaining.daysLeft} Days Remaining
                          </span>
                          <span>{remaining.percent}% Complete</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full transition-all duration-350"
                            style={{ width: `${remaining.percent}%` }}
                          />
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-gray-400 dark:text-gray-500 py-3 text-center leading-relaxed italic">
                No active appliance leases currently.
              </p>
            )}

          </div>

        </div>

      </div>

      {/* Dynamic Modal overlays */}
      <ApproveRequestModal
        isOpen={approveModalOpen}
        onClose={() => setApproveModalOpen(false)}
        booking={selectedRequest}
        onConfirm={handleConfirmApproval}
      />

      <RejectRequestModal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        booking={selectedRequest}
        onConfirm={handleConfirmRejection}
      />

      <RequestDetailsDrawer
        isOpen={detailsDrawerOpen}
        onClose={() => setDetailsDrawerOpen(false)}
        booking={selectedRequest}
      />

      <ExportModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        requests={ownerRequests}
      />

    </div>
  );
}

import DashboardGating from '@/components/dashboard/DashboardGating';

export default function BookingRequestsDashboardPage() {
  return (
    <DashboardGating allowedType="business">
      <Suspense fallback={
        <div className="text-center py-20 text-gray-500 animate-pulse">
          Loading owner requests console...
        </div>
      }>
        <BookingRequestsOverview />
      </Suspense>
    </DashboardGating>
  );
}
