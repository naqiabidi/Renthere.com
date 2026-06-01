'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  X, 
  RotateCcw, 
  Grid, 
  MapPin, 
  Calendar, 
  Star
} from 'lucide-react';
import { Button } from '@/components/common/button';
import { useFormattedPrice } from '@/utils/currency';
import Link from 'next/link';

// 1. Premium lightweight SVG Empty State Illustration
export function EmptyStateIllustration() {
  return (
    <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
      {/* Back glow */}
      <div className="absolute inset-0 bg-blue-500/10 dark:bg-blue-400/5 rounded-full blur-3xl animate-pulse"></div>
      
      <svg className="w-full h-full text-blue-600 dark:text-blue-400" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Floating appliance shapes */}
        <motion.path 
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          d="M30 60h25v35H30z" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeDasharray="4 4"
          className="opacity-40"
        />
        <motion.circle 
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          r="12" 
          cx="170" 
          cy="70" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeDasharray="4 4"
          className="opacity-40"
        />
        <motion.path 
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
          d="M150 140h20v20h-20z" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          className="opacity-25"
        />

        {/* Large magnifying glass */}
        <circle cx="95" cy="85" r="35" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <line x1="120" y1="110" x2="155" y2="145" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        
        {/* Sparkles */}
        <path d="M95 30l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6z" fill="currentColor" className="text-amber-500 opacity-80" />
        <path d="M50 110l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" fill="currentColor" className="text-amber-500 opacity-60" />
      </svg>
    </div>
  );
}

// 2. Applied Filters Chips Panel
interface AppliedFiltersProps {
  searchLocation: string;
  selectedCategories: string[];
  priceLimit: number;
  maxSlider: number;
  selectedRating: number | null;
  availableOnly: boolean;
  selectedDurations: string[];
  selectedConditions: string[];
  startDate: string;
  endDate: string;
  isIndia: boolean;
  onRemoveLocation: () => void;
  onRemoveCategory: (cat: string) => void;
  onRemovePrice: () => void;
  onRemoveRating: () => void;
  onRemoveAvailability: () => void;
  onRemoveDuration: (dur: string) => void;
  onRemoveCondition: (cond: string) => void;
  onRemoveDates: () => void;
  onClearAll: () => void;
}

export function AppliedFilters({
  searchLocation,
  selectedCategories,
  priceLimit,
  maxSlider,
  selectedRating,
  availableOnly,
  selectedDurations,
  selectedConditions,
  startDate,
  endDate,
  isIndia,
  onRemoveLocation,
  onRemoveCategory,
  onRemovePrice,
  onRemoveRating,
  onRemoveAvailability,
  onRemoveDuration,
  onRemoveCondition,
  onRemoveDates,
  onClearAll,
}: AppliedFiltersProps) {
  const hasFilters = 
    searchLocation ||
    selectedCategories.length > 0 ||
    priceLimit < maxSlider ||
    selectedRating !== null ||
    availableOnly ||
    selectedDurations.length > 0 ||
    selectedConditions.length > 0 ||
    (startDate && endDate);

  if (!hasFilters) return null;

  return (
    <div className="bg-gray-50/70 dark:bg-gray-900/20 border border-gray-150 dark:border-gray-800/80 rounded-2xl p-4 flex flex-wrap items-center gap-2">
      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-2 select-none">
        Active Filters:
      </span>

      {/* Location */}
      {searchLocation && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50/80 text-blue-600 dark:bg-blue-900/10 dark:text-blue-450 text-xs font-bold rounded-full border border-blue-100/30">
          <MapPin className="h-3 w-3" />
          <span>{searchLocation}</span>
          <button onClick={onRemoveLocation} className="p-0.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full cursor-pointer">
            <X className="h-3 w-3" />
          </button>
        </span>
      )}

      {/* Categories */}
      {selectedCategories.map((cat) => (
        <span key={cat} className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50/80 text-blue-600 dark:bg-blue-900/10 dark:text-blue-450 text-xs font-bold rounded-full border border-blue-100/30">
          <span>{cat}</span>
          <button onClick={() => onRemoveCategory(cat)} className="p-0.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full cursor-pointer">
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}

      {/* Price */}
      {priceLimit < maxSlider && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50/80 text-blue-600 dark:bg-blue-900/10 dark:text-blue-450 text-xs font-bold rounded-full border border-blue-100/30">
          <span>Max {isIndia ? '₹' : '$'}{priceLimit.toLocaleString()}/day</span>
          <button onClick={onRemovePrice} className="p-0.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full cursor-pointer">
            <X className="h-3 w-3" />
          </button>
        </span>
      )}

      {/* Star Rating */}
      {selectedRating !== null && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50/80 text-blue-600 dark:bg-blue-900/10 dark:text-blue-450 text-xs font-bold rounded-full border border-blue-100/30">
          <Star className="h-3 w-3 fill-current text-amber-500" />
          <span>{selectedRating}+ Stars</span>
          <button onClick={onRemoveRating} className="p-0.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full cursor-pointer">
            <X className="h-3 w-3" />
          </button>
        </span>
      )}

      {/* Availability */}
      {availableOnly && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50/80 text-blue-600 dark:bg-blue-900/10 dark:text-blue-450 text-xs font-bold rounded-full border border-blue-100/30">
          <span>Available Now</span>
          <button onClick={onRemoveAvailability} className="p-0.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full cursor-pointer">
            <X className="h-3 w-3" />
          </button>
        </span>
      )}

      {/* Durations */}
      {selectedDurations.map((dur) => (
        <span key={dur} className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50/80 text-blue-600 dark:bg-blue-900/10 dark:text-blue-450 text-xs font-bold rounded-full border border-blue-100/30">
          <span>{dur}</span>
          <button onClick={() => onRemoveDuration(dur)} className="p-0.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full cursor-pointer">
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}

      {/* Conditions */}
      {selectedConditions.map((cond) => (
        <span key={cond} className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50/80 text-blue-600 dark:bg-blue-900/10 dark:text-blue-450 text-xs font-bold rounded-full border border-blue-100/30">
          <span>{cond}</span>
          <button onClick={() => onRemoveCondition(cond)} className="p-0.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full cursor-pointer">
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}

      {/* Dates */}
      {startDate && endDate && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50/80 text-blue-600 dark:bg-blue-900/10 dark:text-blue-450 text-xs font-bold rounded-full border border-blue-100/30">
          <Calendar className="h-3 w-3" />
          <span>Dates Select</span>
          <button onClick={onRemoveDates} className="p-0.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full cursor-pointer">
            <X className="h-3 w-3" />
          </button>
        </span>
      )}

      {/* Clear All Trigger */}
      <button
        onClick={onClearAll}
        className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-extrabold text-blue-600 hover:text-blue-750 dark:text-blue-400 cursor-pointer"
      >
        <RotateCcw className="h-3 w-3" />
        <span>Clear All</span>
      </button>
    </div>
  );
}

// 3. Quick Suggestion chips
interface QuickFilterChipsProps {
  searchLocation: string;
  selectedCategories: string[];
  priceLimit: number;
  maxSlider: number;
  startDate: string;
  endDate: string;
  onClearDates: () => void;
  onClearLocation: () => void;
  onClearCategories: () => void;
  onResetPrice: () => void;
}

export function QuickFilterChips({
  searchLocation,
  selectedCategories,
  priceLimit,
  maxSlider,
  startDate,
  endDate,
  onClearDates,
  onClearLocation,
  onClearCategories,
  onResetPrice,
}: QuickFilterChipsProps) {
  const showDateChip = startDate && endDate;
  const showLocChip = !!searchLocation;
  const showCatChip = selectedCategories.length > 0;
  const showPriceChip = priceLimit < maxSlider;

  if (!showDateChip && !showLocChip && !showCatChip && !showPriceChip) return null;

  return (
    <div className="space-y-2.5">
      <p className="text-[10px] uppercase tracking-wider text-gray-400 font-extrabold block select-none">
        Quick Actions:
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {showDateChip && (
          <button
            onClick={onClearDates}
            className="px-3.5 py-2 bg-gray-50 hover:bg-blue-50 dark:bg-gray-900 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl text-xs font-bold text-gray-650 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-450 cursor-pointer transition-colors shadow-sm"
          >
            Remove Date Filter
          </button>
        )}
        {showLocChip && (
          <button
            onClick={onClearLocation}
            className="px-3.5 py-2 bg-gray-50 hover:bg-blue-50 dark:bg-gray-900 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl text-xs font-bold text-gray-650 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-450 cursor-pointer transition-colors shadow-sm"
          >
            Try Nearby Locations
          </button>
        )}
        {showCatChip && (
          <button
            onClick={onClearCategories}
            className="px-3.5 py-2 bg-gray-50 hover:bg-blue-50 dark:bg-gray-900 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl text-xs font-bold text-gray-650 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-450 cursor-pointer transition-colors shadow-sm"
          >
            Show All Categories
          </button>
        )}
        {showPriceChip && (
          <button
            onClick={onResetPrice}
            className="px-3.5 py-2 bg-gray-50 hover:bg-blue-50 dark:bg-gray-900 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-800 rounded-xl text-xs font-bold text-gray-650 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-450 cursor-pointer transition-colors shadow-sm"
          >
            Expand Price Range
          </button>
        )}
      </div>
    </div>
  );
}

// 4. Standalone Reusable Visual Recommendation Card
interface SuggestionItem {
  id: string;
  title: string;
  category: string;
  location: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  condition: string;
}

function SuggestionCard({ item }: { item: SuggestionItem }) {
  const formattedPrice = useFormattedPrice(item.price);
  return (
    <Link 
      href={`/appliance/${item.id}`}
      className="group flex flex-col bg-white dark:bg-gray-900 rounded-2xl border border-gray-150 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 w-full"
    >
      <div className="aspect-[4/3] relative overflow-hidden bg-gray-100">
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 px-2 py-0.5 bg-black/45 text-[9px] uppercase tracking-wider font-extrabold rounded-md text-white">
          {item.category}
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <h5 className="font-extrabold text-sm text-gray-900 dark:text-white group-hover:text-blue-600 line-clamp-1">
            {item.title}
          </h5>
          <span className="text-[10px] text-gray-400 block mt-1">{item.location}</span>
        </div>
        <div className="flex items-center justify-between border-t border-gray-50 dark:border-gray-850 pt-2 text-xs">
          <span className="font-black text-gray-900 dark:text-white">
            {formattedPrice}
            <span className="text-[10px] text-gray-400 font-normal">/day</span>
          </span>
          <span className="flex items-center gap-0.5 text-[10px] font-extrabold text-amber-500">
            ★ {item.rating}
          </span>
        </div>
      </div>
    </Link>
  );
}

// 5. Suggestions grid section ("You Might Like")
interface SuggestionSectionProps {
  items: SuggestionItem[];
}

export function SuggestionSection({ items }: SuggestionSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="space-y-6 pt-6 border-t border-gray-100 dark:border-gray-850 mt-12 select-none">
      <div className="flex items-end justify-between">
        <div>
          <h3 className="font-extrabold text-xl tracking-tight flex items-center gap-2">
            <Grid className="h-5 w-5 text-blue-600 shrink-0" />
            <span>You Might Like</span>
          </h3>
          <p className="text-xs text-gray-400 mt-1">Highly-rated trending rentals available in other segments</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((item) => (
          <SuggestionCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

// 6. Root Premium Empty State wrapper
interface EmptyResultsStateProps {
  searchLocation: string;
  selectedCategories: string[];
  priceLimit: number;
  maxSlider: number;
  startDate: string;
  endDate: string;
  onClearAll: () => void;
  onClearDates: () => void;
  onClearLocation: () => void;
  onClearCategories: () => void;
  onResetPrice: () => void;
}

export function EmptyResultsState({
  searchLocation,
  selectedCategories,
  priceLimit,
  maxSlider,
  startDate,
  endDate,
  onClearAll,
  onClearDates,
  onClearLocation,
  onClearCategories,
  onResetPrice,
}: EmptyResultsStateProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full text-center space-y-8 select-none"
      role="region"
      aria-label="No appliances found matching selected filters"
    >
      {/* Visual illustration */}
      <EmptyStateIllustration />

      {/* Description headings */}
      <div className="space-y-3 max-w-lg mx-auto">
        <h3 className="font-black text-2xl text-gray-900 dark:text-white tracking-tight">
          No Appliances Found
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed">
          We couldn&apos;t find any appliances matching your selected filters. Try adjusting your filters, changing dates, or exploring other categories.
        </p>
      </div>

      {/* Main Buttons CTAs */}
      <div className="flex flex-wrap justify-center gap-3 max-w-md mx-auto">
        <Button
          variant="primary"
          size="md"
          onClick={onClearAll}
          className="flex-1 rounded-2xl font-bold h-12 flex items-center justify-center gap-2 text-sm shadow-md shadow-blue-500/10 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          Clear All Filters
        </Button>
        <Button
          variant="outline"
          size="md"
          onClick={onClearAll}
          className="flex-1 rounded-2xl font-bold h-12 flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          Browse All Appliances
        </Button>
      </div>

      {/* Suggestions Chips wrapper */}
      <div className="max-w-md mx-auto pt-2 border-t border-gray-50 dark:border-gray-850">
        <QuickFilterChips
          searchLocation={searchLocation}
          selectedCategories={selectedCategories}
          priceLimit={priceLimit}
          maxSlider={maxSlider}
          startDate={startDate}
          endDate={endDate}
          onClearDates={onClearDates}
          onClearLocation={onClearLocation}
          onClearCategories={onClearCategories}
          onResetPrice={onResetPrice}
        />
      </div>
    </motion.div>
  );
}
