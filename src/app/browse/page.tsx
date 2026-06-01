'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  MapPin,
  Calendar,
  Star,
  X,
  SlidersHorizontal,
  ShieldCheck,
  UserCheck,
  Clock,
  CheckCircle,
  Wind,
  Refrigerator,
  Tv,
  Flame,
  Droplet,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/common/button';
import { useFormattedPrice, getCurrencyDetails } from '@/utils/currency';
import { CategoryTrigger } from '@/components/category/category-trigger';
import { CategoryMegaDropdown } from '@/components/category/category-mega-dropdown';
import { MobileCategoryDrawer } from '@/components/category/mobile-category-drawer';
import { toast } from 'sonner';
import { useDashboardStore } from '@/lib/store';
import { 
  EmptyResultsState, 
  AppliedFilters, 
  SuggestionSection 
} from '@/components/browse/empty-results-state';

// Shared category definitions with counts, assets, and base rate price parameters
const CATEGORIES_DATA = [
  { name: 'Air Conditioners', count: '120+', price: 3.75, image: '/ac_appliance.png', icon: Wind },
  { name: 'Refrigerators', count: '98+', price: 5, image: '/refrigerator_appliance.png', icon: Refrigerator },
  { name: 'Washing Machines', count: '85+', price: 4.375, image: '/washer_appliance.png', icon: Wind },
  { name: 'Televisions', count: '150+', price: 6.25, image: '/television_appliance.png', icon: Tv },
  { name: 'Coolers', count: '60+', price: 1.875, image: '/ac_appliance.png', icon: Wind },
  { name: 'Microwaves', count: '45+', price: 2.5, image: '/refrigerator_appliance.png', icon: Flame },
  { name: 'Water Purifiers', count: '35+', price: 1.5, image: '/washer_appliance.png', icon: Droplet },
  { name: 'Generators', count: '28+', price: 10, image: '/television_appliance.png', icon: Zap },
];

// Curated Mock Listings (Base pricing represents USD; scales by 80 dynamically for INR)
const MOCK_ITEMS = [
  {
    id: 'lg-ac-1',
    title: 'LG 1.5 Ton Inverter Split AC',
    category: 'Air Conditioners',
    location: 'Lucknow, UP',
    price: 5, // scales to ₹400 or $5
    rating: 4.8,
    reviewsCount: 120,
    owner: 'Rahul Sharma',
    condition: 'New',
    availability: true,
    duration: 'Daily',
    description: 'High-performing 5-star split AC with active air purifiers and rapid cooling technology.',
    image: '/ac_appliance.png',
    featured: true,
  },
  {
    id: 'samsung-fridge-1',
    title: 'Samsung 324L Double Door Refrigerator',
    category: 'Refrigerators',
    location: 'Lucknow, UP',
    price: 5.6, // scales to ₹450 or $5.60
    rating: 4.9,
    reviewsCount: 84,
    owner: 'Amit Verma',
    condition: 'Like New',
    availability: true,
    duration: 'Monthly',
    description: 'Frost-free double door refrigerator with digital inverter technology and convertible cooling zones.',
    image: '/refrigerator_appliance.png',
    featured: true,
  },
  {
    id: 'whirlpool-washer-1',
    title: 'Whirlpool 8kg Front Load Washer',
    category: 'Washing Machines',
    location: 'Mumbai, MH',
    price: 4.4, // scales to ₹350 or $4.40
    rating: 4.7,
    reviewsCount: 62,
    owner: 'Priya Patel',
    condition: 'Good',
    availability: true,
    duration: 'Weekly',
    description: 'Inbuilt heater washing machine featuring 6th Sense smart scrubbing and allergy care cycle.',
    image: '/washer_appliance.png',
    featured: false,
  },
  {
    id: 'sony-tv-1',
    title: 'Sony Bravia 55" 4K Smart OLED TV',
    category: 'Televisions',
    location: 'Delhi, DL',
    price: 6.25, // scales to ₹500 or $6.25
    rating: 4.9,
    reviewsCount: 95,
    owner: 'Karan Singh',
    condition: 'Like New',
    availability: true,
    duration: 'Daily',
    description: 'Immersive HDR OLED display with acoustic surface audio and dynamic ambient room optimization.',
    image: '/television_appliance.png',
    featured: true,
  },
  {
    id: 'bajaj-cooler-1',
    title: 'Bajaj 36L Personal Air Cooler',
    category: 'Coolers',
    location: 'Lucknow, UP',
    price: 1.9, // scales to ₹150 or $1.90
    rating: 4.6,
    reviewsCount: 41,
    owner: 'Rahul Sharma',
    condition: 'Good',
    availability: true,
    duration: 'Daily',
    description: 'Hexacool technology air cooler with powerful air throw and dynamic speed adjustment.',
    image: '/ac_appliance.png',
    featured: false,
  },
  {
    id: 'panasonic-micro-1',
    title: 'Panasonic 27L Convection Microwave',
    category: 'Microwaves',
    location: 'Bangalore, KA',
    price: 2.5, // scales to ₹200 or $2.50
    rating: 4.8,
    reviewsCount: 33,
    owner: 'Neha Rao',
    condition: 'New',
    availability: true,
    duration: 'Monthly',
    description: '360 Heat Wrap convection microwave ideal for baking, grilling, and swift defrosting operations.',
    image: '/refrigerator_appliance.png',
    featured: false,
  },
  {
    id: 'kent-purifier-1',
    title: 'Kent Grand RO Water Purifier',
    category: 'Water Purifiers',
    location: 'Chennai, TN',
    price: 1.5, // scales to ₹120 or $1.50
    rating: 4.5,
    reviewsCount: 29,
    owner: 'Suresh Kumar',
    condition: 'Good',
    availability: true,
    duration: 'Monthly',
    description: 'RO+UV+UF multi-stage alkaline mineral water purifier guaranteeing crystal clear safety.',
    image: '/washer_appliance.png',
    featured: false,
  },
  {
    id: 'honda-gen-1',
    title: 'Honda 2200W Portable Generator',
    category: 'Generators',
    location: 'Lucknow, UP',
    price: 10, // scales to ₹800 or $10
    rating: 4.9,
    reviewsCount: 57,
    owner: 'Vikram Aditya',
    condition: 'New',
    availability: true,
    duration: 'Daily',
    description: 'Super-quiet inverter generator with low emissions and advanced overload protection.',
    image: '/television_appliance.png',
    featured: true,
  },
  {
    id: 'voltas-ac-2',
    title: 'Voltas 1.5 Ton Window AC',
    category: 'Air Conditioners',
    location: 'Delhi, DL',
    price: 3.75, // scales to ₹300
    rating: 4.4,
    reviewsCount: 18,
    owner: 'Sanjay Kumar',
    condition: 'Fair',
    availability: false,
    duration: 'Weekly',
    description: 'Window AC featuring auto-restart and turbo cooling mode. Ideal for compact bedrooms.',
    image: '/ac_appliance.png',
    featured: false,
  },
];

// Reusable Trust Banner
function TrustBanner() {
  const TRUST_ITEMS = [
    { title: 'Verified Owners', icon: UserCheck, desc: 'Lenders are fully identity-screened' },
    { title: 'Secure Payments', icon: ShieldCheck, desc: 'Integrated encryption hold releases' },
    { title: 'Checked Appliances', icon: CheckCircle, desc: 'Every unit is physically checked' },
    { title: '24/7 Support', icon: Clock, desc: 'Prompt emergency replacements' },
  ];

  return (
    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 rounded-3xl p-8 my-12">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {TRUST_ITEMS.map((item, idx) => (
          <div key={idx} className="flex gap-3">
            <div className="h-10 w-10 shrink-0 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <item.icon className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-900 dark:text-white">{item.title}</h4>
              <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Reusable Rating Badge with hover tooltip
function RatingBadge({ rating, reviews }: { rating: number; reviews: number }) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div 
      className="relative flex items-center gap-1 text-xs font-semibold text-amber-500 cursor-pointer"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <Star className="h-4 w-4 fill-current" />
      <span>{rating}</span>
      <span className="text-gray-400">({reviews} reviews)</span>

      {showTooltip && (
        <div className="absolute z-30 bottom-6 left-0 bg-gray-900 text-white text-[10px] py-1.5 px-3 rounded-lg shadow-xl w-40 font-normal leading-relaxed animate-in fade-in slide-in-from-bottom-1 duration-150">
          Based on verified rentals. Only verified renters submit reviews.
        </div>
      )}
    </div>
  );
}

// Reusable card for appliance display
function ApplianceCard({ item, onView }: { item: typeof MOCK_ITEMS[0]; onView: (id: string) => void }) {
  const formattedPrice = useFormattedPrice(item.price);
  const { userType } = useDashboardStore();

  return (
    <div className="group rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-350 flex flex-col h-full">
      {/* Photo Container */}
      <div className="aspect-[4/3] relative overflow-hidden bg-gray-100 dark:bg-gray-855 flex items-center justify-center border-b border-gray-100 dark:border-gray-850">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 px-2.5 py-1 bg-black/45 backdrop-blur-md text-white text-[10px] uppercase tracking-wider font-extrabold rounded-full">
          {item.category}
        </div>
        <div className={`absolute top-4 right-4 px-2.5 py-1 backdrop-blur-md text-[10px] uppercase tracking-wider font-extrabold rounded-full ${
          item.availability 
            ? 'bg-emerald-500/80 text-white' 
            : 'bg-red-500/80 text-white'
        }`}>
          {item.availability ? 'Available Now' : 'Rented'}
        </div>
      </div>

      {/* Info Container */}
      <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-blue-600 transition-colors">
            {item.title}
          </h3>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <MapPin className="h-3.5 w-3.5" />
            <span>{item.location}</span>
          </div>
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="space-y-4 pt-2">
          {/* Owner details */}
          <div className="flex items-center justify-between text-xs border-t border-gray-50 dark:border-gray-850 pt-3">
            <span className="text-gray-400">Owner: <strong className="text-gray-700 dark:text-gray-300 font-semibold">{item.owner}</strong></span>
            <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-[10px] font-bold rounded text-gray-500">
              {item.condition}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-xl font-black text-gray-900 dark:text-white">{formattedPrice}</span>
              <span className="text-xs text-gray-455 dark:text-gray-500"> / day</span>
            </div>
            <RatingBadge rating={item.rating} reviews={item.reviewsCount} />
          </div>

          {/* Direct reservation buttons */}
          <div className="flex gap-2 pt-1">
            <Link href={`/appliance/${item.id}`} className="flex-1" onClick={() => onView(item.id)}>
              <Button variant="outline" size="sm" className="w-full text-xs font-bold rounded-xl h-10">
                View Details
              </Button>
            </Link>
            {userType !== 'business' && (
              <Link href={`/appliance/${item.id}`} className="flex-1" onClick={() => onView(item.id)}>
                <Button variant="primary" size="sm" className="w-full text-xs font-bold rounded-xl h-10" disabled={!item.availability}>
                  Book Now
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Loading Pulse Skeleton component
function ListingSkeleton() {
  return (
    <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-sm flex flex-col h-full animate-pulse">
      <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-850"></div>
      <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-5 bg-gray-150 dark:bg-gray-800 rounded-lg w-3/4"></div>
          <div className="h-4 bg-gray-150 dark:bg-gray-800 rounded-lg w-1/2"></div>
          <div className="h-4 bg-gray-150 dark:bg-gray-800 rounded-lg w-full"></div>
          <div className="h-4 bg-gray-150 dark:bg-gray-800 rounded-lg w-full"></div>
        </div>
        <div className="space-y-3 pt-3 border-t border-gray-100 dark:border-gray-850">
          <div className="h-4 bg-gray-150 dark:bg-gray-800 rounded-lg w-1/3"></div>
          <div className="flex justify-between items-center">
            <div className="h-6 bg-gray-150 dark:bg-gray-800 rounded-lg w-1/3"></div>
            <div className="h-4 bg-gray-150 dark:bg-gray-800 rounded-lg w-1/4"></div>
          </div>
          <div className="flex gap-2">
            <div className="h-10 bg-gray-150 dark:bg-gray-800 rounded-xl flex-1"></div>
            <div className="h-10 bg-gray-150 dark:bg-gray-800 rounded-xl flex-1"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Date Logic Utility Helpers for 2-Day Minimum Rental Constraints
const getTodayString = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const getMinEndDateString = (startStr: string) => {
  if (!startStr) {
    const today = new Date();
    today.setDate(today.getDate() + 2);
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }
  const start = new Date(startStr);
  start.setDate(start.getDate() + 2);
  const yyyy = start.getFullYear();
  const mm = String(start.getMonth() + 1).padStart(2, '0');
  const dd = String(start.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const formatDateNicely = (dateStr: string) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

const calculateDays = (start: string, end: string) => {
  if (!start || !end) return 0;
  const s = new Date(start);
  const e = new Date(end);
  const diffTime = Math.abs(e.getTime() - s.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export default function BrowsePage() {
  // 1. FILTER & SEARCH STATE
  const [searchLocation, setSearchLocation] = useState('');
  const [searchCategory, setSearchCategory] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [megaDropdownOpen, setMegaDropdownOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  
  // Filtering selections
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceLimit, setPriceLimit] = useState(5000); // INR slider value
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  
  // Sorting & Pagination
  const [sortBy, setSortBy] = useState('Popular');
  const [currentPage, setCurrentPage] = useState(1);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);

  const activeCategoryIcon = useMemo(() => {
    return CATEGORIES_DATA.find(c => c.name === searchCategory)?.icon;
  }, [searchCategory]);

  const handleTriggerClick = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setMobileDrawerOpen(true);
    } else {
      setMegaDropdownOpen(!megaDropdownOpen);
    }
  };

  const handleSearchClick = () => {
    // 1. Validate start and end dates exist
    if (!startDate || !endDate) {
      toast.error('Please select both rental start and end dates.');
      return;
    }
    // 2. Validate start date is today or future
    const todayStr = getTodayString();
    if (startDate < todayStr) {
      toast.error('Rental start date must be today or in the future.');
      return;
    }
    // 3. Validate end date is at least 2 days after start date
    const minEndStr = getMinEndDateString(startDate);
    if (endDate < minEndStr) {
      toast.error('Minimum rental duration is 2 days.');
      return;
    }

    // Success and trigger loading
    setIsLoading(true);
    toast.success('Search filters applied successfully!');
  };

  // Scale references dynamically
  const isIndia = getCurrencyDetails().currency === 'INR';
  const minSlider = isIndia ? 100 : 2;
  const maxSlider = isIndia ? 5000 : 60;
  const sliderLabelSymbol = isIndia ? '₹' : '$';

  const recommendedSuggestions = useMemo(() => {
    // Return 4 items that are popular or highly rated
    return MOCK_ITEMS
      .filter(x => x.featured || x.rating >= 4.8)
      .slice(0, 4);
  }, []);

  // Read URL parameters on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const queryParams = new URLSearchParams(window.location.search);
      const urlLocation = queryParams.get('location');
      const urlCategory = queryParams.get('category');

      // Sync Recently Viewed from localStorage
      const stored = localStorage.getItem('recently_viewed');

      const initTimer = setTimeout(() => {
        if (urlLocation) setSearchLocation(urlLocation);
        if (urlCategory) {
          setSearchCategory(urlCategory);
          setSelectedCategories([urlCategory]);
        }
        if (stored) {
          setRecentlyViewed(JSON.parse(stored));
        }
      }, 0);

      return () => clearTimeout(initTimer);
    }
  }, []);

  // Save recently viewed tracking
  const trackViewItem = (id: string) => {
    let list = [...recentlyViewed.filter(x => x !== id)];
    list.unshift(id); // push to front
    list = list.slice(0, 4); // cap at 4
    setRecentlyViewed(list);
    localStorage.setItem('recently_viewed', JSON.stringify(list));
  };

  // Toggle helpers
  const handleCategoryCheckbox = (cat: string) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(x => x !== cat) : [...prev, cat]
    );
  };

  const handleDurationCheckbox = (dur: string) => {
    setSelectedDurations(prev =>
      prev.includes(dur) ? prev.filter(x => x !== dur) : [...prev, dur]
    );
  };

  const handleConditionCheckbox = (cond: string) => {
    setSelectedConditions(prev =>
      prev.includes(cond) ? prev.filter(x => x !== cond) : [...prev, cond]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setPriceLimit(maxSlider);
    setSelectedRating(null);
    setAvailableOnly(false);
    setSelectedDurations([]);
    setSelectedConditions([]);
    setSearchLocation('');
    setSearchCategory('All');
    setStartDate('');
    setEndDate('');
    setCurrentPage(1);
  };

  // 2. DYNAMIC FILTER FILTERING (UseMemo)
  const filteredListings = useMemo(() => {
    return MOCK_ITEMS.filter((item) => {
      // 1. Search Location check
      if (searchLocation && !item.location.toLowerCase().includes(searchLocation.toLowerCase())) {
        return false;
      }
      
      // 2. Category Dropdown / Checkboxes check
      if (selectedCategories.length > 0 && !selectedCategories.includes(item.category)) {
        return false;
      }
      if (searchCategory !== 'All' && item.category !== searchCategory) {
        return false;
      }

      // 3. Price slider filter (Check relative scaling)
      const itemPriceInINR = item.price * 80;
      const sliderPriceLimitInINR = isIndia ? priceLimit : priceLimit * 80;
      if (itemPriceInINR > sliderPriceLimitInINR) {
        return false;
      }

      // 4. Rating filter
      if (selectedRating !== null && item.rating < selectedRating) {
        return false;
      }

      // 5. Availability filter
      if (availableOnly && !item.availability) {
        return false;
      }

      // 6. Rental duration filter
      if (selectedDurations.length > 0 && !selectedDurations.includes(item.duration)) {
        return false;
      }

      // 7. Appliance condition filter
      if (selectedConditions.length > 0 && !selectedConditions.includes(item.condition)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      // 8. Sorting checks
      if (sortBy === 'Highest Rated') return b.rating - a.rating;
      if (sortBy === 'Lowest Price') return a.price - b.price;
      if (sortBy === 'Highest Price') return b.price - a.price;
      // Default: Most Popular / reviews count
      return b.reviewsCount - a.reviewsCount;
    });
  }, [
    searchLocation,
    searchCategory,
    selectedCategories,
    priceLimit,
    selectedRating,
    availableOnly,
    selectedDurations,
    selectedConditions,
    sortBy,
    isIndia
  ]);

  // Simulate loader ticks on filter adjustments
  useEffect(() => {
    const startTimer = setTimeout(() => {
      setIsLoading(true);
    }, 0);
    const endTimer = setTimeout(() => {
      setIsLoading(false);
    }, 400);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(endTimer);
    };
  }, [
    selectedCategories,
    priceLimit,
    selectedRating,
    availableOnly,
    selectedDurations,
    selectedConditions,
    sortBy,
  ]);

  // Pagination calculation
  const itemsPerPage = 4;
  const totalPages = Math.ceil(filteredListings.length / itemsPerPage);
  const paginatedListings = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredListings.slice(start, start + itemsPerPage);
  }, [filteredListings, currentPage]);

  const recentViewedObjects = useMemo(() => {
    return MOCK_ITEMS.filter(x => recentlyViewed.includes(x.id));
  }, [recentlyViewed]);

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col gap-8 pb-20">
      
      {/* 1. STICKY HEADER SEARCH BANNER */}
      <div className="sticky top-16 z-40 bg-white dark:bg-gray-950 border border-gray-150 dark:border-gray-800 rounded-3xl p-4 shadow-md backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
          
          {/* Location Search */}
          <div className="flex items-center gap-2.5 px-3 py-2.5 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-850">
            <MapPin className="h-5 w-5 text-blue-600 shrink-0" />
            <input
              type="text"
              placeholder="Lucknow, Mumbai..."
              value={searchLocation}
              onChange={(e) => {
                setSearchLocation(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-transparent border-0 outline-none w-full text-sm font-semibold placeholder:text-gray-400"
            />
          </div>

          {/* Category Dropdown */}
          <div className="relative flex items-center px-3 py-1 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-850">
            <CategoryTrigger
              value={searchCategory}
              isOpen={megaDropdownOpen || mobileDrawerOpen}
              onClick={handleTriggerClick}
              icon={activeCategoryIcon}
            />
            
            {/* Desktop Mega Dropdown Panel */}
            <CategoryMegaDropdown
              isOpen={megaDropdownOpen}
              onClose={() => setMegaDropdownOpen(false)}
              activeCategory={searchCategory}
              onSelect={(cat) => {
                setSearchCategory(cat);
                setSelectedCategories(cat === 'All' ? [] : [cat]);
                setCurrentPage(1);
              }}
              categories={CATEGORIES_DATA}
            />
          </div>

          {/* Date Picker */}
          <div className="flex flex-col gap-1 px-3 py-1.5 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-850">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600 shrink-0" />
              <input
                type="date"
                min={getTodayString()}
                value={startDate}
                onChange={(e) => {
                  const val = e.target.value;
                  setStartDate(val);
                  if (val) {
                    const minEnd = getMinEndDateString(val);
                    if (!endDate || endDate < minEnd) {
                      setEndDate(minEnd);
                    }
                  }
                }}
                className="bg-transparent border-0 outline-none text-xs font-semibold w-full pr-1 cursor-pointer"
              />
              <span className="text-gray-300">→</span>
              <input
                type="date"
                min={getMinEndDateString(startDate)}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-transparent border-0 outline-none text-xs font-semibold w-full pl-1 cursor-pointer"
              />
            </div>
            
            {/* Visual Helper Caption */}
            <span className="text-[10px] text-gray-400 font-medium px-7 block">
              Min duration: <strong className="text-blue-600 dark:text-blue-400 font-extrabold">2 Days</strong>
            </span>
          </div>

          {/* Button or filters switch */}
          <div className="flex gap-2">
            <Button
              variant="primary"
              size="md"
              className="flex-1 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold shadow-md shadow-blue-500/10"
              onClick={handleSearchClick}
            >
              <Search className="h-4.5 w-4.5" />
              Search
            </Button>
            <Button
              variant="outline"
              size="md"
              className="md:hidden rounded-2xl p-3 shrink-0 flex items-center justify-center"
              onClick={() => setMobileFilterOpen(true)}
            >
              <SlidersHorizontal className="h-5 w-5" />
            </Button>
          </div>

          {/* Dynamic Period Summary Box */}
          {startDate && endDate && (
            <div className="col-span-1 md:col-span-4 mt-3 pt-3 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between text-xs font-semibold text-gray-500 animate-in fade-in slide-in-from-top-1 duration-200 flex-wrap gap-2">
              <span className="text-gray-400 font-medium">Selected Rental Period:</span>
              <span className="font-extrabold text-gray-700 dark:text-gray-250 flex items-center gap-1.5 bg-blue-50/50 dark:bg-blue-900/10 px-3 py-1.5 rounded-xl border border-blue-100/50 dark:border-blue-800/20">
                <span>{formatDateNicely(startDate)}</span>
                <span className="text-gray-300">→</span>
                <span>{formatDateNicely(endDate)}</span>
                <span className="text-blue-600 dark:text-blue-400 ml-1 font-black">
                  ({calculateDays(startDate, endDate)} Days)
                </span>
              </span>
            </div>
          )}

        </div>
      </div>

      {/* 2. RESULTS CONTAINER */}
      <div className="flex flex-col lg:flex-row gap-8 mt-4">
        
        {/* DESKTOP SIDEBAR FILTERS */}
        <aside className="hidden lg:block w-72 shrink-0 space-y-6">
          <div className="rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-6 shadow-sm sticky top-44">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-850">
              <h3 className="font-extrabold text-lg">Filters</h3>
              <button 
                onClick={clearAllFilters}
                className="text-xs text-blue-600 hover:text-blue-750 dark:text-blue-450 hover:underline font-semibold"
              >
                Clear All
              </button>
            </div>

            {/* Categories */}
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-wider text-gray-400 font-bold block">Categories</label>
              <div className="space-y-2">
                {['Air Conditioners', 'Refrigerators', 'Washing Machines', 'Televisions', 'Coolers', 'Microwaves', 'Water Purifiers', 'Generators'].map((cat) => (
                  <label key={cat} className="flex items-center gap-3 text-sm font-medium text-gray-650 dark:text-gray-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => handleCategoryCheckbox(cat)}
                      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price slider */}
            <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-850">
              <div className="flex justify-between items-center">
                <label className="text-xs uppercase tracking-wider text-gray-400 font-bold">Price Limit</label>
                <span className="text-sm font-extrabold text-blue-600">
                  {sliderLabelSymbol}{priceLimit.toLocaleString()}/day
                </span>
              </div>
              <input
                type="range"
                min={minSlider}
                max={maxSlider}
                step={isIndia ? 100 : 2}
                value={priceLimit}
                onChange={(e) => {
                  setPriceLimit(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-bold">
                <span>{sliderLabelSymbol}{minSlider.toLocaleString()}</span>
                <span>{sliderLabelSymbol}{maxSlider.toLocaleString()}</span>
              </div>
            </div>

            {/* Ratings */}
            <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-850">
              <label className="text-xs uppercase tracking-wider text-gray-400 font-bold block">Rating</label>
              <div className="space-y-2">
                {[4, 3, 2].map((stars) => (
                  <label key={stars} className="flex items-center gap-3 text-sm font-medium text-gray-655 dark:text-gray-300 cursor-pointer">
                    <input
                      type="radio"
                      name="rating"
                      checked={selectedRating === stars}
                      onChange={() => {
                        setSelectedRating(stars);
                        setCurrentPage(1);
                      }}
                      className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <span className="flex items-center gap-1">
                      ⭐ {stars}+ Stars
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-850">
              <label className="text-xs uppercase tracking-wider text-gray-400 font-bold block">Availability</label>
              <label className="flex items-center gap-3 text-sm font-medium text-gray-655 dark:text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={() => {
                    setAvailableOnly(!availableOnly);
                    setCurrentPage(1);
                  }}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span>Available Now</span>
              </label>
            </div>

            {/* Durations */}
            <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-850">
              <label className="text-xs uppercase tracking-wider text-gray-400 font-bold block">Duration</label>
              <div className="space-y-2">
                {['Daily', 'Weekly', 'Monthly'].map((dur) => (
                  <label key={dur} className="flex items-center gap-3 text-sm font-medium text-gray-655 dark:text-gray-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedDurations.includes(dur)}
                      onChange={() => handleDurationCheckbox(dur)}
                      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <span>{dur}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Conditions */}
            <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-850">
              <label className="text-xs uppercase tracking-wider text-gray-400 font-bold block">Condition</label>
              <div className="space-y-2">
                {['New', 'Like New', 'Good', 'Fair'].map((cond) => (
                  <label key={cond} className="flex items-center gap-3 text-sm font-medium text-gray-655 dark:text-gray-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedConditions.includes(cond)}
                      onChange={() => handleConditionCheckbox(cond)}
                      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                    <span>{cond}</span>
                  </label>
                ))}
              </div>
            </div>

          </div>
        </aside>

        {/* RESULTS GRID & CARDS */}
        <main className="flex-1 space-y-6">
          
          {/* Results Counters and Sorters */}
          <div className="flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/10 p-4 border border-gray-100 dark:border-gray-850 rounded-2xl gap-4 flex-wrap">
            <span className={`font-bold text-sm ${filteredListings.length === 0 ? 'text-amber-600 dark:text-amber-505 font-extrabold flex items-center gap-1.5' : 'text-gray-600 dark:text-gray-300'}`}>
              {filteredListings.length === 0 && <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>}
              {filteredListings.length} Appliances Found
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-1.5 text-xs font-bold outline-none cursor-pointer"
              >
                <option value="Popular">Most Popular</option>
                <option value="Highest Rated">Highest Rated</option>
                <option value="Lowest Price">Lowest Price</option>
                <option value="Highest Price">Highest Price</option>
              </select>
            </div>
          </div>

          {/* Applied Active Filters panel */}
          <AppliedFilters
            searchLocation={searchLocation}
            selectedCategories={selectedCategories}
            priceLimit={priceLimit}
            maxSlider={maxSlider}
            selectedRating={selectedRating}
            availableOnly={availableOnly}
            selectedDurations={selectedDurations}
            selectedConditions={selectedConditions}
            startDate={startDate}
            endDate={endDate}
            isIndia={isIndia}
            onRemoveLocation={() => setSearchLocation('')}
            onRemoveCategory={(cat) => setSelectedCategories(prev => prev.filter(x => x !== cat))}
            onRemovePrice={() => setPriceLimit(maxSlider)}
            onRemoveRating={() => setSelectedRating(null)}
            onRemoveAvailability={() => setAvailableOnly(false)}
            onRemoveDuration={(dur) => setSelectedDurations(prev => prev.filter(x => x !== dur))}
            onRemoveCondition={(cond) => setSelectedConditions(prev => prev.filter(x => x !== cond))}
            onRemoveDates={() => {
              setStartDate('');
              setEndDate('');
            }}
            onClearAll={clearAllFilters}
          />

          {/* Cards Grid */}
          {isLoading ? (
            <div className="grid sm:grid-cols-2 gap-6">
              {[...Array(4)].map((_, idx) => (
                <ListingSkeleton key={idx} />
              ))}
            </div>
          ) : paginatedListings.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-6">
              {paginatedListings.map((item) => (
                <ApplianceCard 
                  key={item.id} 
                  item={item} 
                  onView={trackViewItem} 
                />
              ))}
            </div>
          ) : (
            /* EMPTY STATE */
            <div className="space-y-12">
              <EmptyResultsState
                searchLocation={searchLocation}
                selectedCategories={selectedCategories}
                priceLimit={priceLimit}
                maxSlider={maxSlider}
                startDate={startDate}
                endDate={endDate}
                onClearAll={clearAllFilters}
                onClearDates={() => {
                  setStartDate('');
                  setEndDate('');
                }}
                onClearLocation={() => setSearchLocation('')}
                onClearCategories={() => setSelectedCategories([])}
                onResetPrice={() => setPriceLimit(maxSlider)}
              />
              
              {/* Recommendation Grid Section */}
              <SuggestionSection items={recommendedSuggestions} />
            </div>
          )}

          {/* PAGINATION PANEL */}
          {totalPages > 1 && !isLoading && (
            <div className="flex items-center justify-center gap-2 pt-8">
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl font-bold h-10 pr-4 pl-3"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              >
                ← Prev
              </Button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`h-10 w-10 font-bold rounded-xl text-sm transition-all border ${
                    currentPage === i + 1
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/20'
                      : 'bg-white hover:bg-gray-50 text-gray-650 dark:bg-gray-900 dark:hover:bg-gray-800 border-gray-200 dark:border-gray-800'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl font-bold h-10 pl-4 pr-3"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              >
                Next →
              </Button>
            </div>
          )}

        </main>
      </div>

      {/* 3. MOBILE BOTTOM SHEET DRAWER MODAL */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden flex items-end justify-center animate-in fade-in duration-200">
          <div className="bg-white dark:bg-gray-950 w-full max-h-[85vh] rounded-t-[2rem] p-6 overflow-y-auto space-y-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-bottom duration-250 border-t border-gray-200 dark:border-gray-850">
            <div className="flex justify-between items-center pb-4 border-b border-gray-150 dark:border-gray-800">
              <h3 className="font-extrabold text-lg">Filters</h3>
              <button 
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal fields list */}
            <div className="space-y-6 flex-1">
              {/* Categories check lists */}
              <div className="space-y-3">
                <label className="text-xs uppercase tracking-wider text-gray-400 font-bold block">Categories</label>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {['Air Conditioners', 'Refrigerators', 'Washing Machines', 'Televisions', 'Coolers', 'Microwaves', 'Water Purifiers', 'Generators'].map((cat) => (
                    <label key={cat} className="flex items-center gap-3 font-semibold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat)}
                        onChange={() => handleCategoryCheckbox(cat)}
                        className="h-4.5 w-4.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Limits range */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs uppercase tracking-wider text-gray-400 font-bold">Price Limit</label>
                  <span className="text-sm font-extrabold text-blue-600">
                    {sliderLabelSymbol}{priceLimit.toLocaleString()}/day
                  </span>
                </div>
                <input
                  type="range"
                  min={minSlider}
                  max={maxSlider}
                  step={isIndia ? 100 : 2}
                  value={priceLimit}
                  onChange={(e) => setPriceLimit(Number(e.target.value))}
                  className="w-full h-1.5 bg-gray-250 dark:bg-gray-850 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              {/* Star ratings radio */}
              <div className="space-y-3">
                <label className="text-xs uppercase tracking-wider text-gray-400 font-bold block">Rating</label>
                <div className="flex gap-4">
                  {[4, 3, 2].map((stars) => (
                    <label key={stars} className="flex items-center gap-2.5 text-sm font-bold cursor-pointer bg-gray-50 dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-xl px-3 py-2">
                      <input
                        type="radio"
                        name="mobileRating"
                        checked={selectedRating === stars}
                        onChange={() => setSelectedRating(stars)}
                        className="h-4.5 w-4.5 text-blue-600"
                      />
                      <span>{stars}★+</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-6 border-t border-gray-100 dark:border-gray-850">
              <Button 
                variant="outline" 
                size="md" 
                className="flex-1 rounded-2xl font-bold h-12"
                onClick={() => {
                  clearAllFilters();
                  setMobileFilterOpen(false);
                }}
              >
                Clear All
              </Button>
              <Button 
                variant="primary" 
                size="md" 
                className="flex-1 rounded-2xl font-bold h-12"
                onClick={() => setMobileFilterOpen(false)}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* 4. TRUST BANNER LISTING BELOW */}
      <TrustBanner />

      {/* 5. RECENTLY VIEWED SLIDER CAROUSEL */}
      {recentViewedObjects.length > 0 && (
        <section className="space-y-6 pt-4">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="font-extrabold text-2xl tracking-tight">Recently Viewed</h3>
              <p className="text-sm text-gray-500 mt-1">Pick up where you left off checking these local listings</p>
            </div>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
            {recentViewedObjects.map((item) => {
              // Tiny nested mini-card for horizontal slider
              return (
                <Link
                  key={item.id}
                  href={`/appliance/${item.id}`}
                  onClick={() => trackViewItem(item.id)}
                  className="w-72 shrink-0 group rounded-2xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-gray-100 relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white line-clamp-1 group-hover:text-blue-600">
                      {item.title}
                    </h4>
                    <div className="flex justify-between items-center text-xs pt-1">
                      <span className="font-extrabold text-blue-600">
                        {item.price * (isIndia ? 80 : 1) === item.price ? `$${item.price}` : `₹${item.price * 80}`}
                        <span className="font-normal text-[10px] text-gray-400">/day</span>
                      </span>
                      <span className="flex items-center gap-0.5 text-[10px] font-bold text-amber-500">
                        ★ {item.rating}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 6. MOBILE CATEGORY DRAWER BOTTOM SHEET */}
      <MobileCategoryDrawer
        isOpen={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        activeCategory={searchCategory}
        onSelect={(cat) => {
          setSearchCategory(cat);
          setSelectedCategories(cat === 'All' ? [] : [cat]);
          setCurrentPage(1);
        }}
        categories={CATEGORIES_DATA}
      />

    </div>
  );
}
