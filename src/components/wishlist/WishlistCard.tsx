'use client';

import React from 'react';
import { MapPin, Star, HeartCrack, Eye } from 'lucide-react';
import Link from 'next/link';

export interface WishlistItem {
  id: string;
  name: string;
  image: string;
  location: string;
  pricePerDay: string;
  rating: string;
  isAvailable: boolean;
}

interface WishlistCardProps {
  item: WishlistItem;
  onRemove: (id: string, name: string) => void;
  onCloseDrawer: () => void;
}

export default function WishlistCard({ item, onRemove, onCloseDrawer }: WishlistCardProps) {
  return (
    <div className="flex gap-4 p-4 rounded-2xl bg-gray-50/30 dark:bg-gray-950/10 border border-gray-150 dark:border-gray-850 hover:border-gray-250 transition-all duration-200 group">
      
      {/* Product Image block */}
      <div className="h-20 w-20 rounded-xl bg-gray-100 dark:bg-gray-850 border border-gray-100 overflow-hidden flex items-center justify-center shrink-0 relative">
        <img
          src={item.image}
          alt={item.name}
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Availability tag overlay */}
        <span className={`absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
          item.isAvailable
            ? 'bg-emerald-500 text-white'
            : 'bg-red-500 text-white'
        }`}>
          {item.isAvailable ? 'Available' : 'Paused'}
        </span>
      </div>

      {/* Details pane */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div className="space-y-1">
          <h4 className="text-xs font-black text-gray-900 dark:text-white truncate">
            {item.name}
          </h4>
          
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] text-gray-450">
            <span className="flex items-center gap-0.5 shrink-0">
              <MapPin className="h-3 w-3" />
              <span>{item.location}</span>
            </span>

            <span className="flex items-center gap-0.5 text-amber-500 font-bold shrink-0">
              <Star className="h-3 w-3 fill-current" />
              <span>{item.rating}</span>
            </span>
          </div>
        </div>

        {/* Pricing details & button row */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100 dark:border-gray-850/50">
          <div>
            <span className="text-xs font-black text-gray-905 dark:text-white">{item.pricePerDay}</span>
            <span className="text-[9px] text-gray-400">/day</span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Remove */}
            <button
              onClick={() => onRemove(item.id, item.name)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 hover:bg-red-50 text-gray-400 hover:text-red-500 dark:border-gray-800 dark:hover:bg-red-950/20 transition-all cursor-pointer"
              title="Remove Item"
            >
              <HeartCrack className="h-3.5 w-3.5" />
            </button>

            {/* View details */}
            <Link href={`/browse?q=${item.name}`} onClick={onCloseDrawer}>
              <button
                className="flex items-center gap-1 h-7 px-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-black cursor-pointer active:scale-95 transition-all shadow-sm shadow-blue-500/5"
                title="View Details"
              >
                <Eye className="h-3 w-3" />
                <span>Details</span>
              </button>
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
