'use client';

import React, { useState, useEffect } from 'react';
import { X, Heart, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { useDashboardStore } from '@/lib/store';
import WishlistCard, { WishlistItem } from './WishlistCard';
import EmptyWishlistState from './EmptyWishlistState';

const INITIAL_WISHLIST: WishlistItem[] = [
  {
    id: 'w-1',
    name: 'LG Dual Inverter 1.5 Ton AC',
    image: '/ac_appliance.png',
    location: 'Lucknow',
    pricePerDay: '₹399',
    rating: '4.8',
    isAvailable: true,
  },
  {
    id: 'w-2',
    name: 'Samsung 324L Double Door Refrigerator',
    image: '/refrigerator_appliance.png',
    location: 'Lucknow',
    pricePerDay: '₹420',
    rating: '4.9',
    isAvailable: true,
  },
  {
    id: 'w-3',
    name: 'Whirlpool 8kg Front Load Washer',
    image: '/washer_appliance.png',
    location: 'Lucknow',
    pricePerDay: '₹320',
    rating: '4.7',
    isAvailable: false,
  },
  {
    id: 'w-4',
    name: 'Sony Bravia 55" 4K OLED TV',
    image: '/television_appliance.png',
    location: 'Delhi NCR',
    pricePerDay: '₹550',
    rating: '4.9',
    isAvailable: true,
  },
  {
    id: 'w-5',
    name: 'Kent Grand Plus RO Water Purifier',
    image: '/washer_appliance.png',
    location: 'Noida',
    pricePerDay: '₹140',
    rating: '4.5',
    isAvailable: true,
  },
];

export default function WishlistDrawer() {
  const { wishlistOpen, setWishlistOpen, setWishlistCount } = useDashboardStore();
  const [wishlist, setWishlist] = useState<WishlistItem[]>(INITIAL_WISHLIST);

  // Set the store count reactively whenever this state changes
  useEffect(() => {
    setWishlistCount(wishlist.length);
  }, [wishlist, setWishlistCount]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (wishlistOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [wishlistOpen]);

  if (!wishlistOpen) return null;

  const handleRemoveItem = (id: string, name: string) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
    toast.error(`Removed from Wishlist: ${name}`, {
      description: 'Your wishlist count has been updated.',
    });
  };

  const handleClose = () => {
    setWishlistOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      
      {/* 1. Backdrop Overlay */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
      />

      {/* 2. Slide In Drawer Panel */}
      <aside className="relative w-full max-w-full sm:max-w-[380px] md:max-w-[420px] h-full bg-white dark:bg-gray-900 shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        
        {/* DRAWER HEADER */}
        <div className="px-6 py-5 border-b border-gray-150 dark:border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 text-red-500">
              <Heart className="h-4.5 w-4.5 fill-current" />
            </span>
            <div>
              <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
                My Wishlist
              </h3>
              <p className="text-[10px] text-gray-450 dark:text-gray-500 font-bold mt-0.5">
                {wishlist.length} Saved Appliances
              </p>
            </div>
          </div>
          
          <button
            onClick={handleClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-950 dark:hover:text-white cursor-pointer transition-colors active:scale-95"
            aria-label="Close Wishlist"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* DRAWER CARDS CONTAINER (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {wishlist.length === 0 ? (
            <EmptyWishlistState onClose={handleClose} />
          ) : (
            wishlist.map((item) => (
              <WishlistCard
                key={item.id}
                item={item}
                onRemove={handleRemoveItem}
                onCloseDrawer={handleClose}
              />
            ))
          )}
        </div>

        {/* DRAWER FOOTER */}
        {wishlist.length > 0 && (
          <div className="p-6 border-t border-gray-150 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/30">
            <Link href="/dashboard" onClick={handleClose} className="block">
              <button className="w-full flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-md shadow-blue-500/10 hover:shadow-lg active:scale-98 transition-all cursor-pointer">
                <span>View Full Wishlist</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </Link>
          </div>
        )}

      </aside>

    </div>
  );
}
