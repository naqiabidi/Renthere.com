'use client';

import React, { useState, useEffect } from 'react';
import { Eye, Edit, Trash2, Power, PowerOff, Landmark, Plus, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { useDashboardStore, MOCK_LISTINGS } from '@/lib/store';

export default function MyListings() {
  const { listings, updateListing, deleteListing, setListings, initializeStore } = useDashboardStore();

  useEffect(() => {
    initializeStore();
  }, []);

  const handlePauseListing = (id: string, title: string, currentStatus: boolean) => {
    updateListing(id, { isAvailable: !currentStatus });
    toast.success(
      currentStatus ? `Paused listing: ${title}` : `Resumed listing: ${title}`,
      {
        description: currentStatus
          ? 'This item will no longer appear in public searches.'
          : 'This item is now active and visible to renters.',
      }
    );
  };

  const handleDeleteListing = (id: string, title: string) => {
    deleteListing(id);
    toast.error(`Deleted listing: ${title}`, {
      description: 'The listing has been permanently removed from Renting.com.',
    });
  };

  const handleEditListing = (title: string) => {
    toast.info(`Opening edit portal for ${title}`, {
      description: 'Loading details in listing editor...',
    });
  };

  const handleClearListings = () => {
    setListings([]);
    toast.success('Listings cleared to showcase Empty State!');
  };

  const handleRestoreListings = () => {
    setListings(MOCK_LISTINGS);
    toast.success('Mock listings restored!');
  };

  // EMPTY STATE VIEW
  if (listings.length === 0) {
    return (
      <div className="rounded-3xl border border-gray-150 p-8 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm text-center space-y-6 animate-in fade-in duration-300">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Landmark className="h-8 w-8" />
          </div>
        </div>

        <div className="space-y-2 max-w-sm mx-auto">
          <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">
            No Active Listings
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-450 leading-relaxed">
            Monetize your unused appliances and start earning passive monthly income. List your refrigerator, cooler, or AC now.
          </p>
        </div>

        <div className="flex justify-center gap-3">
          <Link href="/dashboard/add-appliance">
            <button className="flex items-center gap-1.5 h-10 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-500/10 active:scale-98 transition-transform cursor-pointer">
              <Plus className="h-4 w-4" />
              List Your First Appliance
            </button>
          </Link>
          <button
            onClick={handleRestoreListings}
            className="h-10 px-4 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-850 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-350 text-xs font-bold active:scale-98 transition-transform cursor-pointer"
          >
            Restore Mock Data
          </button>
        </div>
      </div>
    );
  }

  // STANDARD VIEW LIST
  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-black tracking-tight text-gray-900 dark:text-white">
          My Active Listings
        </h2>
        <button
          onClick={handleClearListings}
          className="text-xs font-bold text-gray-450 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400 transition-colors cursor-pointer select-none"
        >
          Simulate Empty State
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <div
            key={listing.id}
            className="rounded-3xl border border-gray-150 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-250 group relative"
          >
            
            {/* Header info */}
            <div className="space-y-4">
              {/* Product preview panel */}
              <div className="aspect-[4/3] w-full rounded-2xl bg-gray-100 dark:bg-gray-850 overflow-hidden flex items-center justify-center border border-gray-100 dark:border-gray-800 relative">
                <img
                  src={listing.image}
                  alt={listing.title}
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                  className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
                
                {/* Views Pill Overlay */}
                <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg text-white text-[10px] font-extrabold flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  <span>{listing.views} views</span>
                </div>

                {/* Availability Badge */}
                <span className={`absolute top-3 right-3 px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider ${
                  listing.isAvailable
                    ? 'bg-emerald-500 text-white'
                    : 'bg-red-500 text-white'
                }`}>
                  {listing.isAvailable ? 'Available' : 'Paused'}
                </span>
              </div>

              {/* Title & stats */}
              <div className="space-y-1">
                <h3 className="font-extrabold text-sm text-gray-900 dark:text-white line-clamp-1">
                  {listing.title}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-black text-gray-900 dark:text-white">{listing.pricePerDay}</span>
                  <span className="text-[10px] text-gray-400"> / day</span>
                </div>
              </div>

              {/* Booking query metrics if > 0 */}
              {listing.requestsCount > 0 && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold animate-pulse">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                  <span>{listing.requestsCount} Booking Requests Pending</span>
                </div>
              )}
            </div>

            {/* Actions Row */}
            <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handlePauseListing(listing.id, listing.title, listing.isAvailable)}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                    listing.isAvailable
                      ? 'border-gray-200 hover:bg-gray-50 text-gray-600 hover:text-amber-500 dark:border-gray-850 dark:hover:bg-gray-800 dark:text-gray-400'
                      : 'border-emerald-250 bg-emerald-500/10 text-emerald-600 dark:border-emerald-950/20 dark:text-emerald-400'
                  }`}
                  title={listing.isAvailable ? 'Pause Listing' : 'Resume Listing'}
                >
                  {listing.isAvailable ? <PowerOff className="h-4 w-4" /> : <Power className="h-4 w-4" />}
                </button>

                <button
                  onClick={() => handleEditListing(listing.title)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600 dark:border-gray-850 dark:hover:bg-gray-800 dark:text-gray-450 hover:text-blue-500 cursor-pointer"
                  title="Edit Listing"
                >
                  <Edit className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                onClick={() => handleDeleteListing(listing.id, listing.title)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 hover:bg-red-50 text-gray-400 hover:text-red-500 dark:border-gray-850 dark:hover:bg-red-950/20 cursor-pointer"
                title="Delete Listing"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>
        ))}
      </div>
      
    </div>
  );
}
