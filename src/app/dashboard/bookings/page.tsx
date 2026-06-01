'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, CalendarCheck, ShieldAlert, Award, FileText, X, AlertTriangle, Landmark } from 'lucide-react';
import { toast } from 'sonner';

import { useDashboardStore, BookingItem } from '@/lib/store';
import BookingTabs from '@/components/bookings/BookingTabs';
import BookingFilters from '@/components/bookings/BookingFilters';
import BookingCard from '@/components/bookings/BookingCard';
import BookingDetailsModal from '@/components/bookings/BookingDetailsModal';
import ExtensionRequestModal from '@/components/bookings/ExtensionRequestModal';
import EmptyBookingsState from '@/components/bookings/EmptyBookingsState';
import { cn } from '@/lib/utils';

type BookingStatus = 'All' | 'Pending' | 'Approved' | 'Active' | 'Completed' | 'Cancelled' | 'Rejected';

function BookingsOverview() {
  const router = useRouter();
  const { bookings, updateBookingStatus, initializeStore } = useDashboardStore();

  // Search & Filter State
  const [activeTab, setActiveTab] = useState<BookingStatus>('All');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);

  // Selected Booking Modals
  const [selectedBooking, setSelectedBooking] = useState<BookingItem | null>(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [extensionModalOpen, setExtensionModalOpen] = useState(false);

  // Cancellation Modal State
  const [cancelTargetId, setCancelTargetId] = useState('');
  const [cancelTargetName, setCancelTargetName] = useState('');
  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  // Initialize client Zustand store
  useEffect(() => {
    initializeStore();
  }, []);

  // Stats Counters
  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
  const upcomingCount = bookings.filter((b) => b.status === 'Approved').length;
  const activeCount = bookings.filter((b) => b.status === 'Active').length;
  const completedCount = bookings.filter((b) => b.status === 'Completed').length;

  const tabCounts: Record<BookingStatus, number> = {
    All: bookings.length,
    Pending: pendingCount,
    Approved: upcomingCount,
    Active: activeCount,
    Completed: completedCount,
    Cancelled: bookings.filter((b) => b.status === 'Cancelled').length,
    Rejected: bookings.filter((b) => b.status === 'Rejected').length,
  };

  // Filter Bookings list reactively
  const filteredBookings = bookings.filter((b) => {
    // 1. Tab Status Filter
    if (activeTab !== 'All' && b.status !== activeTab) return false;

    // 2. Search Text Filter
    if (search.trim()) {
      const query = search.toLowerCase();
      const matchName = b.name.toLowerCase().includes(query);
      const matchId = b.id.toLowerCase().includes(query);
      const matchOwner = 'rahul sharma'.includes(query); // Mock owner check
      if (!matchName && !matchId && !matchOwner) return false;
    }

    // 3. Category Filter
    if (selectedCategory !== 'All Categories') {
      const matchCat = b.name.toLowerCase().includes(selectedCategory.toLowerCase()) || 
                       (selectedCategory === 'Air Conditioner' && b.name.toLowerCase().includes('ac'));
      if (!matchCat) return false;
    }

    // 4. Price bounds filter
    const priceNum = parseFloat(b.price.replace(/[^0-9]/g, '')) || 0;
    if (priceRange[1] < 10000 && priceNum > priceRange[1]) return false;

    return true;
  });

  const handleOpenDetails = (booking: BookingItem) => {
    setSelectedBooking(booking);
    setDetailsModalOpen(true);
  };

  const handleOpenExtension = (booking: BookingItem) => {
    setSelectedBooking(booking);
    setExtensionModalOpen(true);
  };

  const triggerCancelConfirm = (id: string, name: string) => {
    setCancelTargetId(id);
    setCancelTargetName(name);
    setCancelModalOpen(true);
  };

  const handleConfirmCancel = () => {
    updateBookingStatus(cancelTargetId, 'Cancelled');
    setCancelModalOpen(false);
    setCancelTargetId('');
    setCancelTargetName('');
    toast.error('Booking Request Cancelled', {
      description: `Your reservation for "${cancelTargetName}" was successfully cancelled and refunded.`
    });
  };

  const handleContactOwner = (ownerName: string) => {
    toast.info(`Opening secure chat with ${ownerName}`, {
      description: 'Lender typically responds in 15 minutes.'
    });
  };

  const handleLeaveReview = (name: string) => {
    toast.success(`Opening feedback panel for "${name}"`, {
      description: 'Your rating helps build community trust.'
    });
  };

  const handleBookAgain = (name: string) => {
    toast.success(`Checking active listings for "${name}"`, {
      description: 'Loading checkout portal with default parameters...'
    });
    router.push('/browse');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Header Details */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-905 dark:text-white">
          My Bookings Center
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-0.5 dark:text-gray-450 leading-relaxed">
          Manage, verify scheduled dates, request lease prolongations, or cancel reservations in one place.
        </p>
      </div>

      {/* 2. Overview Stats grid widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Pending Requests */}
        <div className="p-4 rounded-2xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider block">Pending</span>
            <span className="text-lg font-black text-gray-900 dark:text-white mt-0.5 block leading-none">{pendingCount} Requests</span>
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div className="p-4 rounded-2xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <Landmark className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider block">Upcoming</span>
            <span className="text-lg font-black text-gray-900 dark:text-white mt-0.5 block leading-none">{upcomingCount} Approved</span>
          </div>
        </div>

        {/* Active Rentals */}
        <div className="p-4 rounded-2xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <CalendarCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider block">Active</span>
            <span className="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-0.5 block leading-none">{activeCount} Rentals</span>
          </div>
        </div>

        {/* Completed Rentals */}
        <div className="p-4 rounded-2xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-xs flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gray-100 text-gray-500 dark:bg-gray-850 dark:text-gray-400 flex items-center justify-center shrink-0">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider block">Completed</span>
            <span className="text-lg font-black text-gray-900 dark:text-white mt-0.5 block leading-none">{completedCount} Historical</span>
          </div>
        </div>
      </div>

      {/* 3. Search inputs collapsible panel */}
      <BookingFilters
        search={search}
        setSearch={setSearch}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
      />

      {/* 4. Tab switcher filter */}
      <BookingTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        counts={tabCounts}
      />

      {/* 5. Booking Cards list display */}
      <div className="space-y-4">
        {filteredBookings.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onViewDetails={handleOpenDetails}
                onCancelRequest={triggerCancelConfirm}
                onRequestExtension={handleOpenExtension}
                onContactOwner={handleContactOwner}
                onLeaveReview={handleLeaveReview}
                onBookAgain={handleBookAgain}
              />
            ))}
          </div>
        ) : (
          <EmptyBookingsState />
        )}
      </div>

      {/* Visual timelines modal sheet details */}
      <BookingDetailsModal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        booking={selectedBooking}
      />

      {/* Extension prolong slider modal */}
      <ExtensionRequestModal
        isOpen={extensionModalOpen}
        onClose={() => setExtensionModalOpen(false)}
        booking={selectedBooking}
      />

      {/* cancellation validation modal check */}
      {cancelModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-6 shadow-2xl text-center animate-in zoom-in duration-300">
            
            <div className="flex justify-center text-red-500 mb-4 animate-bounce">
              <AlertTriangle className="h-12 w-12" />
            </div>

            <h3 className="text-base font-black text-gray-950 dark:text-white uppercase tracking-wider">
              Cancel Reservation Request?
            </h3>
            
            <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed mt-3 max-w-xs mx-auto">
              Are you sure you want to cancel your rental request for <span className="font-extrabold text-gray-800 dark:text-gray-250">&ldquo;{cancelTargetName}&rdquo;</span>? Your escrow security hold will be refunded in full instantly.
            </p>

            {/* Confirmation actions */}
            <div className="pt-6 flex gap-3 border-t border-gray-100 dark:border-gray-850 mt-5">
              <button
                type="button"
                onClick={() => setCancelModalOpen(false)}
                className="flex-1 h-10 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-855 text-xs font-black cursor-pointer active:scale-98"
              >
                No, Keep Booking
              </button>
              
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="flex-1 h-10 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black shadow-md cursor-pointer active:scale-98"
              >
                Yes, Cancel Request
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

import DashboardGating from '@/components/dashboard/DashboardGating';

export default function DashboardBookingsPage() {
  return (
    <DashboardGating allowedType="customer">
      <Suspense fallback={
        <div className="text-center py-20 text-gray-500 animate-pulse">
          Loading renter bookings center...
        </div>
      }>
        <BookingsOverview />
      </Suspense>
    </DashboardGating>
  );
}
