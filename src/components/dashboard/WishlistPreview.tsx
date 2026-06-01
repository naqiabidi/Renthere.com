'use client';

import React, { useState } from 'react';
import { Heart, Search, Eye, Star, HeartCrack } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

interface WishlistItem {
  id: string;
  name: string;
  image: string;
  price: string;
  rating: string;
  reviews: number;
}

const MOCK_WISHLIST: WishlistItem[] = [
  {
    id: 'w-1',
    name: 'Samsung 324L Refrigerator',
    image: '/refrigerator_appliance.png',
    price: '₹220',
    rating: '4.9',
    reviews: 31,
  },
  {
    id: 'w-2',
    name: 'Sony Bravia 55" OLED TV',
    image: '/television_appliance.png',
    price: '₹200',
    rating: '4.9',
    reviews: 42,
  },
];

export default function WishlistPreview() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>(MOCK_WISHLIST);

  const handleRemove = (id: string, name: string) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
    toast.error(`Removed from Wishlist: ${name}`);
  };

  const handleClear = () => {
    setWishlist([]);
    toast.success('Wishlist cleared to show empty state!');
  };

  const handleRestore = () => {
    setWishlist(MOCK_WISHLIST);
    toast.success('Mock wishlist restored!');
  };

  // EMPTY STATE VIEW
  if (wishlist.length === 0) {
    return (
      <div id="wishlist-preview-section" className="rounded-3xl border border-gray-150 p-6 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm text-center space-y-4 animate-in fade-in duration-300">
        <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider text-gray-400 text-left">
          Saved Wishlist
        </h3>

        <div className="flex justify-center pt-2">
          <HeartCrack className="h-10 w-10 text-gray-450 dark:text-gray-650" />
        </div>

        <div className="space-y-1 max-w-xs mx-auto">
          <h4 className="text-sm font-extrabold text-gray-950 dark:text-white">
            Wishlist is Empty
          </h4>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Save interesting appliance listings here while browsing so you can book them later.
          </p>
        </div>

        <div className="flex justify-center gap-2 pt-1">
          <Link href="/browse">
            <button className="flex items-center gap-1 h-8 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold shadow-sm shadow-blue-500/10 cursor-pointer active:scale-95 transition-all">
              <Search className="h-3 w-3" />
              Explore Appliances
            </button>
          </Link>
          <button
            onClick={handleRestore}
            className="h-8 px-3 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-850 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-350 text-[11px] font-bold cursor-pointer active:scale-95 transition-all"
          >
            Restore
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="wishlist-preview-section" className="rounded-3xl border border-gray-150 p-6 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm space-y-4">
      
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider text-gray-400">
          Saved Wishlist ({wishlist.length})
        </h3>
        <button
          onClick={handleClear}
          className="text-[10px] font-bold text-gray-450 hover:text-red-500 transition-colors cursor-pointer select-none"
        >
          Simulate Empty State
        </button>
      </div>

      <div className="space-y-3.5">
        {wishlist.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-3.5 rounded-2xl bg-gray-50/20 dark:bg-gray-950/10 border border-gray-100 dark:border-gray-850 hover:border-gray-250 transition-all duration-200 group"
          >
            
            <div className="flex gap-3 items-center min-w-0">
              {/* Image box */}
              <div className="h-12 w-12 rounded-xl bg-gray-100 dark:bg-gray-850 border border-gray-100 overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>

              {/* Title & metrics */}
              <div className="space-y-1 min-w-0">
                <h4 className="text-xs font-extrabold text-gray-900 dark:text-white truncate">
                  {item.name}
                </h4>
                
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="font-black text-blue-600 dark:text-blue-400">{item.price}/day</span>
                  
                  <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                    <Star className="h-3 w-3 fill-current shrink-0" />
                    <span>{item.rating}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => handleRemove(item.id, item.name)}
                className="flex h-7.5 w-7.5 items-center justify-center rounded-lg border border-gray-200 hover:bg-red-50 text-gray-400 hover:text-red-500 dark:border-gray-800 dark:hover:bg-red-950/20 transition-all cursor-pointer"
                title="Remove Item"
              >
                <HeartCrack className="h-3.5 w-3.5" />
              </button>

              <Link href={`/browse?q=${item.name}`}>
                <button className="flex h-7.5 w-7.5 items-center justify-center rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold transition-all cursor-pointer" title="View Details">
                  <Eye className="h-3.5 w-3.5" />
                </button>
              </Link>
            </div>

          </div>
        ))}
      </div>
      
    </div>
  );
}
