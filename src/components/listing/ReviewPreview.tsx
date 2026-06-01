'use client';

import React, { useState } from 'react';
import { ShieldCheck, Truck, Wrench, Calendar, Info, Layers, Award, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReviewPreviewProps {
  formData: {
    category?: string;
    title?: string;
    brand?: string;
    modelNumber?: string;
    condition?: string;
    description?: string;
    features?: string[];
    pricePerDay?: string;
    weeklyPrice?: string;
    monthlyPrice?: string;
    securityDeposit?: string;
    blockedDates?: string[];
    minRental?: number;
    maxRental?: number;
    deliveryAvailable?: boolean;
    installationAvailable?: boolean;
    images?: string[];
  };
  onPublish: () => void;
  onPrev: () => void;
  onSaveDraft: () => void;
}

export default function ReviewPreview({
  formData,
  onPublish,
  onPrev,
  onSaveDraft,
}: ReviewPreviewProps) {
  const images = formData.images && formData.images.length > 0
    ? formData.images
    : ['https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80'];

  const [activeImageIdx, setActiveImageIdx] = useState(0);

  return (
    <div className="space-y-6">
      
      {/* 1. Header Details */}
      <div>
        <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          Review & Publish
        </h3>
        <p className="text-[11px] text-gray-455 dark:text-gray-400 mt-0.5">
          Verify all technical specifications and rental pricing before launching your appliance listing.
        </p>
      </div>

      {/* 2. Public product details split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Visual and specs (Span 7) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Visual Carousel with side clickers */}
          <div className="space-y-2">
            <div className="aspect-[4/3] rounded-3xl border border-gray-150 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 overflow-hidden relative shadow-inner flex items-center justify-center">
              <img
                src={images[activeImageIdx]}
                alt={formData.title || 'Appliance Preview'}
                className="h-full w-full object-cover transition-transform duration-300"
              />
              
              {/* Cover visual overlay badge */}
              <div className="absolute top-4 left-4 bg-black/45 backdrop-blur-md px-3 py-1 rounded-xl text-white text-[10px] font-black uppercase tracking-wider select-none">
                📸 Preview Mode
              </div>

              {/* Verified Owner tag */}
              <div className="absolute bottom-4 left-4 bg-emerald-500 text-white px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 fill-white text-emerald-500" />
                <span>Verified Lender</span>
              </div>
            </div>

            {/* Thumbnail selector grid */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={cn(
                      "h-14 w-18 shrink-0 rounded-xl overflow-hidden border transition-all cursor-pointer relative",
                      activeImageIdx === idx ? "border-blue-600 ring-2 ring-blue-500/10" : "border-gray-200 dark:border-gray-800 hover:border-gray-300"
                    )}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                    {idx === 0 && (
                      <span className="absolute bottom-0 inset-x-0 bg-blue-600/90 text-white text-[8px] font-black text-center uppercase tracking-wider py-0.5 leading-none">
                        Cover
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Description Block */}
          <div className="space-y-2">
            <h4 className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
              Lender Specifications
            </h4>
            <h2 className="text-xl font-black text-gray-905 dark:text-white leading-tight">
              {formData.title || 'Samsung Double Door Refrigerator'}
            </h2>
            
            <div className="flex flex-wrap gap-2 text-[10px] text-gray-450 dark:text-gray-400 font-extrabold uppercase tracking-wide py-1">
              <span className="px-2 py-1 rounded-lg bg-gray-100 dark:bg-gray-850 border border-gray-200/50 dark:border-gray-800">
                Category: {formData.category}
              </span>
              <span className="px-2 py-1 rounded-lg bg-gray-100 dark:bg-gray-850 border border-gray-200/50 dark:border-gray-800">
                Brand: {formData.brand}
              </span>
              <span className="px-2 py-1 rounded-lg bg-gray-100 dark:bg-gray-850 border border-gray-200/50 dark:border-gray-800">
                Condition: {formData.condition}
              </span>
              {formData.modelNumber && (
                <span className="px-2 py-1 rounded-lg bg-gray-100 dark:bg-gray-850 border border-gray-200/50 dark:border-gray-800">
                  Model: {formData.modelNumber}
                </span>
              )}
            </div>

            <p className="text-sm font-semibold text-gray-650 dark:text-gray-300 leading-relaxed pt-2 border-t border-gray-100 dark:border-gray-850">
              {formData.description}
            </p>
          </div>

          {/* Features Tag block */}
          {formData.features && formData.features.length > 0 && (
            <div className="space-y-2.5 pt-4 border-t border-gray-100 dark:border-gray-850">
              <span className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
                Highlight Features
              </span>
              <div className="flex flex-wrap gap-2">
                {formData.features.map((feat, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 text-xs font-bold text-gray-700 dark:text-gray-250 hover:shadow-xs transition-shadow"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span>{feat}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Price Card & Logistics (Span 5) */}
        <div className="lg:col-span-5 space-y-5 sticky top-20">
          
          {/* Checkout Mock Summary Card */}
          <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-md space-y-5">
            
            {/* Daily pricing banner */}
            <div className="flex justify-between items-baseline border-b border-gray-100 dark:border-gray-850 pb-4">
              <div className="space-y-0.5">
                <span className="text-2xl font-black text-gray-900 dark:text-white">
                  {formData.pricePerDay}
                </span>
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block">
                  Daily Rental Fee
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100/50 block">
                  Security Optimized
                </span>
                <span className="text-[10px] text-gray-450 mt-1 block">
                  Deposit: {formData.securityDeposit}
                </span>
              </div>
            </div>

            {/* Duration and block dates specs */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-gray-650 dark:text-gray-300">
                <span className="flex items-center gap-1 text-gray-400">
                  <Calendar className="h-4 w-4" />
                  Lease Duration Limits
                </span>
                <span>{formData.minRental}–{formData.maxRental} Days</span>
              </div>

              <div className="flex items-center justify-between text-xs font-bold text-gray-650 dark:text-gray-300">
                <span className="flex items-center gap-1 text-gray-400">
                  <Info className="h-4 w-4" />
                  Blocked Days count
                </span>
                <span>{formData.blockedDates?.length || 0} Days Blocked</span>
              </div>
            </div>

            {/* Discount savings row list */}
            {(formData.weeklyPrice || formData.monthlyPrice) && (
              <div className="bg-blue-500/[0.02] dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-950/20 rounded-2xl p-4 space-y-2">
                <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest block leading-none mb-1">
                  Tenants Savings Tiers
                </span>
                
                {formData.weeklyPrice && (
                  <div className="flex justify-between items-center text-xs font-extrabold text-gray-800 dark:text-gray-200">
                    <span>Weekly Rent</span>
                    <span className="text-blue-600 dark:text-blue-400">{formData.weeklyPrice}</span>
                  </div>
                )}

                {formData.monthlyPrice && (
                  <div className="flex justify-between items-center text-xs font-extrabold text-gray-800 dark:text-gray-200">
                    <span>Monthly Rent</span>
                    <span className="text-blue-600 dark:text-blue-400">{formData.monthlyPrice}</span>
                  </div>
                )}
              </div>
            )}

            {/* Logistics summary indicators */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="text-gray-400 flex items-center gap-1.5">
                  <Truck className="h-4.5 w-4.5 text-blue-500" />
                  Home Delivery Available
                </span>
                <span className={formData.deliveryAvailable ? 'text-emerald-600' : 'text-red-500'}>
                  {formData.deliveryAvailable ? 'Yes' : 'No'}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="text-gray-400 flex items-center gap-1.5">
                  <Wrench className="h-4.5 w-4.5 text-blue-500" />
                  Setup & Installation Included
                </span>
                <span className={formData.installationAvailable ? 'text-emerald-600' : 'text-red-500'}>
                  {formData.installationAvailable ? 'Yes' : 'No'}
                </span>
              </div>
            </div>

            {/* Location placeholder alert */}
            <div className="pt-2 border-t border-gray-100 dark:border-gray-850 text-center">
              <span className="text-[10px] text-gray-400 font-bold block">
                📍 Listing Location: Lucknow, Uttar Pradesh, India
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Button Controls */}
      <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrev}
          className="h-11 px-5 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all flex items-center gap-1"
        >
          <span>← Back</span>
        </button>

        <button
          type="button"
          onClick={onSaveDraft}
          className="h-11 px-5 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-855 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all"
        >
          📁 Save Draft
        </button>

        <button
          type="button"
          onClick={onPublish}
          className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-lg shadow-blue-500/20 cursor-pointer active:scale-98 transition-all flex items-center gap-1.5 animate-pulse hover:animate-none"
        >
          <span>🚀 Publish Listing</span>
        </button>
      </div>

    </div>
  );
}
