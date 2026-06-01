'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Calendar, ShieldCheck, Tag } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

import { useDashboardStore, BookingItem, ListingItem } from '@/lib/store';
import BookingSummary from '@/components/checkout/BookingSummary';
import DeliveryOptions from '@/components/checkout/DeliveryOptions';
import AddressSelector from '@/components/checkout/AddressSelector';
import CouponSection from '@/components/checkout/CouponSection';
import BookingNotes from '@/components/checkout/BookingNotes';
import TermsCheckbox from '@/components/checkout/TermsCheckbox';
import ReviewBookingModal from '@/components/checkout/ReviewBookingModal';
import BookingSuccess from '@/components/checkout/BookingSuccess';
import { cn } from '@/lib/utils';

// Standard fallback listing matching prompt guidelines
const FALLBACK_LISTING: ListingItem = {
  id: 'fallback-ac',
  title: 'LG 1.5 Ton Inverter AC',
  image: '/ac_appliance.png',
  category: 'Air Conditioner',
  pricePerDay: '₹399',
  securityDeposit: '₹2000',
  isAvailable: true,
  views: 245,
  requestsCount: 0,
  brand: 'LG',
  condition: 'Like New',
  location: 'Lucknow, Uttar Pradesh',
  description: 'LG highly energy-efficient split AC with active dual inverter technology and smart app diagnostic support. It provides fast cooling while consuming low power.',
  features: ['Inverter', '5 Star Rated', 'Remote Included', 'Low Power Consumption']
};

function CheckoutWizard() {
  const router = useRouter();
  const params = useParams();
  const listingId = params ? (params.listingId as string) : '';

  const { listings, addBooking, initializeStore } = useDashboardStore();

  const [activeListing, setActiveListing] = useState<ListingItem>(FALLBACK_LISTING);
  const [loading, setLoading] = useState(true);
  
  // Checkout Details Form State
  const [startDate, setStartDate] = useState('2026-06-10');
  const [endDate, setEndDate] = useState('2026-06-15');
  const [duration, setDuration] = useState(5);
  
  const [deliveryRequired, setDeliveryRequired] = useState(true);
  const [installationRequired, setInstallationRequired] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState('');
  
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  
  const [notes, setNotes] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Modals / Success states
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [bookingSuccessId, setBookingSuccessId] = useState('');

  // Initialize Zustand store on mount
  useEffect(() => {
    initializeStore();
  }, []);

  // Fetch listing details corresponding to listingId
  useEffect(() => {
    if (listings.length > 0) {
      const match = listings.find((item) => item.id === listingId);
      if (match) {
        setActiveListing(match);
      } else {
        // Fallback or custom
        setActiveListing({
          ...FALLBACK_LISTING,
          id: listingId || 'fallback-ac',
        });
      }
      setLoading(false);
    }
  }, [listingId, listings]);

  // Calculate rental duration days whenever dates change
  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
        const timeDiff = end.getTime() - start.getTime();
        const days = Math.round(timeDiff / (1000 * 3600 * 24));
        setDuration(Math.max(days, 1));
      }
    }
  }, [startDate, endDate]);

  // Checkout Price Calculations
  const priceNum = parseFloat(activeListing.pricePerDay.replace(/[^0-9]/g, '')) || 399;
  const depositNum = parseFloat(activeListing.securityDeposit.replace(/[^0-9]/g, '')) || 2000;
  
  const subtotal = priceNum * duration;
  const platformFee = 99;
  const deliveryFee = deliveryRequired ? 250 : 0;
  const installationFee = installationRequired ? 150 : 0;
  const finalTotal = subtotal + depositNum + platformFee + deliveryFee + installationFee - discountAmount;

  const handleReviewTrigger = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAddress) {
      toast.error('Address required', { description: 'Please select or add a delivery address.' });
      return;
    }
    if (!termsAccepted) {
      toast.error('Agreement required', { description: 'Please agree to the rental terms.' });
      return;
    }
    setReviewModalOpen(true);
  };

  const handleConfirmBooking = () => {
    setReviewModalOpen(false);
    
    // Map dates to format: "10 Jun - 15 Jun"
    const start = new Date(startDate);
    const end = new Date(endDate);
    const formattedDates = `${start.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })} - ${end.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}`;

    const bookingId = `b-${Math.random().toString(36).substring(2, 9)}`;
    const newBooking: BookingItem = {
      id: bookingId,
      name: activeListing.title,
      image: activeListing.image,
      dates: formattedDates,
      duration: `${duration} Days`,
      status: 'Pending', // P2P workflow is pending until owner approves
      price: `₹${finalTotal}`,
      startDate,
      endDate,
      address: selectedAddress,
      deliveryRequired,
      installationRequired,
      notes: notes.trim() || undefined,
      securityDeposit: activeListing.securityDeposit,
      subtotal: `₹${subtotal}`,
      platformFee: `₹${platformFee}`,
      couponApplied: couponCode || undefined,
      createdAt: new Date().toISOString(),
    };

    addBooking(newBooking);
    setBookingSuccessId(bookingId);
    toast.success('Reservation Submitted Successfully!', {
      description: 'The owner has been notified and will review your request.'
    });
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500 animate-pulse">
        Fetching appliance checkout catalog...
      </div>
    );
  }

  if (bookingSuccessId) {
    return (
      <BookingSuccess
        applianceTitle={activeListing.title}
        bookingId={bookingSuccessId}
      />
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl">
      
      {/* 1. Header & Step timeline */}
      <div className="flex flex-col gap-2">
        <Link
          href="/browse"
          className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors w-fit select-none"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to marketplace</span>
        </Link>

        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gray-150 dark:border-gray-850 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-905 dark:text-white">
              Confirm Reservation
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5 dark:text-gray-450">
              Complete details below to submit a reservation request to the owner.
            </p>
          </div>

          {/* Stepper Timeline pills */}
          <div className="flex gap-2 text-[9px] font-black uppercase tracking-widest leading-none shrink-0 select-none">
            <span className="px-2.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-850 text-gray-400 border border-gray-200/50">
              1. Appliance
            </span>
            <span className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white border border-blue-600 shadow-sm shadow-blue-500/10">
              2. Details
            </span>
            <span className="px-2.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-855 text-gray-400 border border-gray-200/50">
              3. Review
            </span>
            <span className="px-2.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-855 text-gray-400 border border-gray-200/50">
              4. Confirm
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main split page column layout */}
      <form onSubmit={handleReviewTrigger} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Booking Details (Span 7) */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* Dates select section */}
          <div className="space-y-4 rounded-3xl border border-gray-150 dark:border-gray-800 bg-white p-6 shadow-xs">
            <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="h-4.5 w-4.5 text-blue-500 shrink-0" />
              <span>Rental Schedule</span>
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Lease Starts
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full h-10 px-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-xs font-bold focus:border-blue-500 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Lease Ends
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full h-10 px-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-xs font-bold focus:border-blue-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Delivery & installation toggles */}
          <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white p-6 shadow-xs">
            <DeliveryOptions
              deliveryRequired={deliveryRequired}
              setDeliveryRequired={setDeliveryRequired}
              installationRequired={installationRequired}
              setInstallationRequired={setInstallationRequired}
            />
          </div>

          {/* Address selectors */}
          <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white p-6 shadow-xs">
            <AddressSelector
              selectedAddress={selectedAddress}
              setSelectedAddress={setSelectedAddress}
            />
          </div>

          {/* Booking notes optional */}
          <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white p-6 shadow-xs">
            <BookingNotes
              notes={notes}
              setNotes={setNotes}
            />
          </div>

          {/* Rules and checkbox terms */}
          <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white p-6 shadow-xs">
            <TermsCheckbox
              accepted={termsAccepted}
              setAccepted={setTermsAccepted}
            />
          </div>

        </div>

        {/* RIGHT COLUMN: Sticky summary (Span 5) */}
        <div className="lg:col-span-5 space-y-6 sticky top-20">
          
          {/* Main pricing & details billing widget */}
          <div className="rounded-[2.5rem] border border-gray-150 dark:border-gray-800 bg-white p-6 shadow-md text-left space-y-6">
            
            {/* Visual preview */}
            <BookingSummary
              appliance={activeListing}
              startDate={startDate}
              endDate={endDate}
              duration={duration}
            />

            {/* Price breakdown lists */}
            <div className="pt-4 border-t border-gray-100 dark:border-gray-850 space-y-3">
              <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none">
                Billing Invoice
              </span>

              <div className="space-y-2 text-xs font-bold text-gray-650 dark:text-gray-300">
                <div className="flex justify-between">
                  <span className="text-gray-405">Daily Rate Fee ({activeListing.pricePerDay} x {duration} days)</span>
                  <span>₹{subtotal}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-405">Escrow Security Deposit</span>
                  <span>{activeListing.securityDeposit}</span>
                </div>

                {deliveryRequired && (
                  <div className="flex justify-between">
                    <span className="text-gray-405">Home Delivery Shipping</span>
                    <span>₹250</span>
                  </div>
                )}

                {installationRequired && (
                  <div className="flex justify-between">
                    <span className="text-gray-405">Professional Setup</span>
                    <span>₹150</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-405">Platform Fee</span>
                  <span>₹99</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-extrabold bg-emerald-50 dark:bg-emerald-950/20 px-2 py-1 rounded select-none animate-in zoom-in duration-200">
                    <span>Coupon Discount Applied</span>
                    <span>- ₹{discountAmount}</span>
                  </div>
                )}

                <div className="flex justify-between text-sm font-black text-gray-950 dark:text-white pt-3 border-t border-gray-100 dark:border-gray-850">
                  <span>Estimated Total</span>
                  <span className="text-blue-600 dark:text-blue-400 text-lg">₹{finalTotal}</span>
                </div>
              </div>
            </div>

            {/* Coupons manager */}
            <div className="pt-4 border-t border-gray-100 dark:border-gray-850">
              <CouponSection
                couponCode={couponCode}
                setCouponCode={setCouponCode}
                discountAmount={discountAmount}
                setDiscountAmount={setDiscountAmount}
              />
            </div>

            {/* Platform Trust policy badge */}
            <div className="pt-2 border-t border-gray-100 dark:border-gray-850 flex items-start gap-2.5 text-xs text-gray-450 dark:text-gray-400">
              <ShieldCheck className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
              <span>Lenders typical approve in 2 hours. Your reservation is pending until approval.</span>
            </div>

            {/* Main Submit Action CTA */}
            <button
              type="submit"
              disabled={!selectedAddress || !termsAccepted}
              className={cn(
                "w-full h-11 rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer select-none active:scale-98 leading-none",
                (selectedAddress && termsAccepted)
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20"
                  : "bg-gray-100 dark:bg-gray-850 text-gray-400 shadow-none cursor-not-allowed"
              )}
            >
              Continue to Payment
            </button>

          </div>

        </div>

      </form>

      {/* MOBILE STICKY BOTTOM SUMMARY BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-150 p-4 z-40 flex items-center justify-between shadow-2xl animate-in slide-in-from-bottom duration-300 dark:bg-gray-950 dark:border-gray-800">
        <div>
          <span className="text-[10px] text-gray-400 font-extrabold uppercase block select-none">Total Payment</span>
          <span className="text-base font-black text-gray-950 dark:text-white">₹{finalTotal}</span>
        </div>
        
        <button
          type="button"
          onClick={handleReviewTrigger}
          disabled={!selectedAddress || !termsAccepted}
          className={cn(
            "h-10 px-5 rounded-xl text-xs font-black shadow-sm select-none cursor-pointer transition-all active:scale-95 text-center flex items-center justify-center leading-none",
            (selectedAddress && termsAccepted)
              ? "bg-blue-600 text-white"
              : "bg-gray-150 text-gray-400 dark:bg-gray-850 cursor-not-allowed shadow-none"
          )}
        >
          Continue
        </button>
      </div>

      {/* Full Modal Review check overlay */}
      <ReviewBookingModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        onConfirm={handleConfirmBooking}
        details={{
          title: activeListing.title,
          startDate,
          endDate,
          duration,
          pricePerDay: activeListing.pricePerDay,
          subtotal,
          securityDeposit: depositNum,
          platformFee,
          discountAmount,
          deliveryRequired,
          installationRequired,
          address: selectedAddress,
          notes,
        }}
      />

    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="text-center py-20 text-gray-500 animate-pulse">
        Loading appliance checkout catalog...
      </div>
    }>
      <CheckoutWizard />
    </Suspense>
  );
}
