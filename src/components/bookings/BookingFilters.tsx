'use client';

import React, { useState } from 'react';
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BookingFiltersProps {
  search: string;
  setSearch: (val: string) => void;
  selectedCategory: string;
  setSelectedCategory: (val: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
}

const CATEGORIES = [
  'All Categories',
  'Air Conditioner',
  'Refrigerator',
  'Washing Machine',
  'Television',
  'Cooler',
  'Microwave',
  'Water Purifier',
  'Generator',
];

export default function BookingFilters({
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
}: BookingFiltersProps) {
  const [expandFilters, setExpandFilters] = useState(false);

  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('All Categories');
    setPriceRange([0, 10000]);
  };

  const activeFiltersCount = 
    (selectedCategory !== 'All Categories' ? 1 : 0) + 
    (priceRange[0] > 0 || priceRange[1] < 10000 ? 1 : 0);

  return (
    <div className="space-y-4">
      {/* Search Input and Collapsible toggle trigger row */}
      <div className="flex gap-3">
        {/* Text Search */}
        <div className="relative flex-1">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 shrink-0 select-none">
            <Search className="h-4.5 w-4.5" />
          </span>
          <input
            type="text"
            placeholder="Search by Booking ID (e.g. b-1), appliance name, or owner..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 pl-11 pr-10 rounded-2xl border bg-white dark:bg-gray-900 border-gray-250 dark:border-gray-800 text-xs font-semibold focus:border-blue-500 outline-none transition-all shadow-xs"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-md hover:bg-gray-50 dark:hover:bg-gray-850 flex items-center justify-center text-gray-400 hover:text-gray-900 cursor-pointer select-none transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Collapsible filters panel trigger */}
        <button
          type="button"
          onClick={() => setExpandFilters(!expandFilters)}
          className={cn(
            "h-11 px-4 rounded-2xl border flex items-center justify-center gap-2 text-xs font-black transition-all cursor-pointer select-none active:scale-95 shadow-xs shrink-0",
            expandFilters || activeFiltersCount > 0
              ? "bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-955/20 dark:border-blue-900"
              : "bg-white border-gray-200 text-gray-600 dark:bg-gray-900 dark:border-gray-800 dark:text-gray-300"
          )}
        >
          <SlidersHorizontal className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">Filters</span>
          {activeFiltersCount > 0 && (
            <span className="h-5 w-5 rounded-full bg-blue-600 text-white text-[9px] font-black flex items-center justify-center shadow-sm">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {/* Advanced Filters Expand Panel */}
      {expandFilters && (
        <div className="p-5 rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900/50 shadow-inner grid sm:grid-cols-2 gap-6 text-left animate-in slide-in-from-top-4 duration-300">
          
          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block leading-none">
              Category Specification
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full h-10 px-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-xs font-bold focus:border-blue-500 outline-none cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Price Range Filter Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest leading-none">
              <span>Max Booking Cost</span>
              <span className="text-blue-600 dark:text-blue-400">Under ₹{priceRange[1]}</span>
            </div>
            
            <input
              type="range"
              min="0"
              max="10000"
              step="250"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            
            <div className="flex justify-between text-[9px] text-gray-400 font-bold">
              <span>₹0</span>
              <span>₹10,000+</span>
            </div>
          </div>

          {/* Action Row inside filters */}
          <div className="sm:col-span-2 pt-4 border-t border-gray-100 dark:border-gray-850 flex justify-between items-center gap-4">
            <span className="text-[10px] text-gray-450 dark:text-gray-500 font-medium">
              Category and price bounds modify booking logs reactively.
            </span>
            
            <button
              type="button"
              onClick={handleResetFilters}
              className="h-8 px-4 rounded-xl border border-gray-200 hover:bg-gray-50 dark:border-gray-850 dark:hover:bg-gray-800 text-[10px] font-black uppercase tracking-wider text-gray-550 cursor-pointer active:scale-98"
            >
              Reset Filters
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
