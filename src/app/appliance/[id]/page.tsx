'use client';

import React, { useState, useMemo, useEffect, use } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  Calendar, 
  Share2, 
  Heart, 
  CheckCircle, 
  ChevronDown, 
  ShieldCheck, 
  UserCheck, 
  Clock, 
  ChevronLeft, 
  ChevronRight,
  Maximize2,
  Building2
} from 'lucide-react';
import { Button } from '@/components/common/button';
import { getCurrencyDetails } from '@/utils/currency';
import { toast } from 'sonner';
import { useDashboardStore } from '@/lib/store';

// Curated Mock Listings (Base pricing represents USD; scales by 80 dynamically for INR)
const LISTINGS_DATA = [
  {
    id: 'lg-ac-1',
    title: 'LG 1.5 Ton 5-Star Inverter Split AC',
    category: 'Air Conditioners',
    location: 'Lucknow, Uttar Pradesh',
    price: 5, // ₹400/day
    rating: 4.8,
    reviewsCount: 120,
    owner: {
      name: 'Rahul Sharma',
      memberSince: '2024',
      listingsCount: 12,
      responseRate: '98%',
      photo: 'R'
    },
    condition: 'New',
    availability: true,
    description: 'High-performing 5-star split AC with active air purifiers and rapid cooling technology. Perfect for hot summer months with silent operations and smart energy saving inverter features.',
    features: ['Inverter Technology', '5-Star Rated', 'Low Power Consumption', 'Remote Included', 'Recently Serviced', 'Installation Available'],
    securityDeposit: 25, // ₹2000
    images: ['/ac_appliance.png', '/refrigerator_appliance.png', '/washer_appliance.png', '/television_appliance.png']
  },
  {
    id: 'samsung-fridge-1',
    title: 'Samsung 324L Double Door Refrigerator',
    category: 'Refrigerators',
    location: 'Lucknow, Uttar Pradesh',
    price: 5.6, // ₹450/day
    rating: 4.9,
    reviewsCount: 84,
    owner: {
      name: 'Amit Verma',
      memberSince: '2023',
      listingsCount: 8,
      responseRate: '95%',
      photo: 'A'
    },
    condition: 'Like New',
    availability: true,
    description: 'Frost-free double door refrigerator with digital inverter technology and convertible cooling zones. Features twin cooling plus, anti-bacterial protector, and stabilizer-free operation.',
    features: ['Double Door', '324 Liters', 'Convertible Cooling', 'Anti-Bacterial Guard', 'Convertible 5-in-1', 'Stabilizer-Free'],
    securityDeposit: 31.25, // ₹2500
    images: ['/refrigerator_appliance.png', '/ac_appliance.png', '/washer_appliance.png', '/television_appliance.png']
  },
  {
    id: 'whirlpool-washer-1',
    title: 'Whirlpool 8kg Front Load Washer',
    category: 'Washing Machines',
    location: 'Mumbai, Maharashtra',
    price: 4.4, // ₹350/day
    rating: 4.7,
    reviewsCount: 62,
    owner: {
      name: 'Priya Patel',
      memberSince: '2024',
      listingsCount: 5,
      responseRate: '100%',
      photo: 'P'
    },
    condition: 'Good',
    availability: true,
    description: 'Inbuilt heater washing machine featuring 6th Sense smart scrubbing and allergy care cycle. Delivers 99.9% allergen removal with deep cleaning scrub technology and multiple spin modes.',
    features: ['8kg Front Load', 'Inbuilt Heater', '6th Sense Tech', 'Allergy Care Cycle', 'Smart Touch Control', '1400 RPM Spin'],
    securityDeposit: 25, // ₹2000
    images: ['/washer_appliance.png', '/ac_appliance.png', '/refrigerator_appliance.png', '/television_appliance.png']
  },
  {
    id: 'sony-tv-1',
    title: 'Sony Bravia 55" 4K Smart OLED TV',
    category: 'Televisions',
    location: 'Delhi, DL',
    price: 6.25, // ₹500/day
    rating: 4.9,
    reviewsCount: 95,
    owner: {
      name: 'Karan Singh',
      memberSince: '2022',
      listingsCount: 15,
      responseRate: '94%',
      photo: 'K'
    },
    condition: 'Like New',
    availability: true,
    description: 'Immersive HDR OLED display with acoustic surface audio and dynamic ambient room optimization. Comes with pre-installed streaming platforms, voice controls, and ultra-high dynamic refresh rate.',
    features: ['55" OLED Panel', '4K UHD HDR', 'Acoustic Surface Audio', 'Pre-Installed Apps', 'Google Assistant', '120Hz Gaming Rate'],
    securityDeposit: 37.5, // ₹3000
    images: ['/television_appliance.png', '/ac_appliance.png', '/refrigerator_appliance.png', '/washer_appliance.png']
  }
];

// Reusable date calculator helpers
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



const calculateDays = (start: string, end: string) => {
  if (!start || !end) return 0;
  const s = new Date(start);
  const e = new Date(end);
  const diffTime = Math.abs(e.getTime() - s.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

// 1. Image lightbox component
function ImageLightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext
}: {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-6"
        >
          {/* Top Actions */}
          <div className="flex justify-between items-center text-white select-none">
            <span className="font-bold text-sm tracking-wide">
              {currentIndex + 1} / {images.length}
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-xs font-bold transition-all cursor-pointer"
            >
              Close
            </button>
          </div>

          {/* Main Visual */}
          <div className="relative flex-1 flex items-center justify-center max-w-4xl mx-auto w-full select-none">
            <button
              onClick={onPrev}
              className="absolute left-0 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.img
              key={currentIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              src={images[currentIndex]}
              alt={`Appliance details view ${currentIndex + 1}`}
              className="max-h-[70vh] max-w-full object-contain rounded-xl"
            />

            <button
              onClick={onNext}
              className="absolute right-0 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Bottom Thumbnails */}
          <div className="flex justify-center gap-2 pb-4 overflow-x-auto select-none">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => {}}
                className={`h-12 w-16 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                  i === currentIndex ? 'border-blue-500 scale-105' : 'border-transparent opacity-60'
                }`}
              >
                <img src={img} alt="Thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 2. Appliance gallery carousel with zoom triggers
function ApplianceGallery({ images }: { images: string[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prevImage = () => {
    setActiveIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setActiveIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-4">
      {/* Featured visual */}
      <div className="aspect-[4/3] relative rounded-3xl overflow-hidden bg-gray-50 border border-gray-150/60 dark:bg-gray-850 dark:border-gray-800 flex items-center justify-center group select-none">
        <img
          src={images[activeIdx]}
          alt="Appliance main view"
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 cursor-pointer"
          onClick={() => setLightboxOpen(true)}
        />

        {/* Floating actions */}
        <button
          onClick={() => setLightboxOpen(true)}
          className="absolute top-4 right-4 p-2 bg-black/45 backdrop-blur-md text-white rounded-full hover:bg-black/60 transition-all cursor-pointer flex items-center justify-center"
          title="Zoom View"
        >
          <Maximize2 className="h-4.5 w-4.5" />
        </button>

        <button
          onClick={prevImage}
          className="absolute left-4 p-2.5 bg-black/35 backdrop-blur-md text-white rounded-full hover:bg-black/55 transition-all cursor-pointer flex items-center justify-center"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          onClick={nextImage}
          className="absolute right-4 p-2.5 bg-black/35 backdrop-blur-md text-white rounded-full hover:bg-black/55 transition-all cursor-pointer flex items-center justify-center"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* thumbnails list */}
      <div className="grid grid-cols-4 gap-3 select-none">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className={`aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all hover:scale-[1.02] cursor-pointer ${
              idx === activeIdx ? 'border-blue-600 shadow-md scale-102' : 'border-gray-150/40 opacity-70 hover:opacity-100'
            }`}
          >
            <img src={img} alt={`Appliance view thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Full-screen Zoom Lightbox overlay */}
      <ImageLightbox
        images={images}
        currentIndex={activeIdx}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </div>
  );
}

// 3. Business Details Card (B2C verified company)
function OwnerCard({ owner, title }: { owner: any; title: string }) {
  const business = useMemo(() => {
    if (title.toLowerCase().includes('ac') || title.toLowerCase().includes('conditioner')) {
      return {
        companyName: 'CoolRent Appliances Pvt Ltd',
        rating: 4.8,
        rentalsCompleted: 245,
        responseRate: '99%',
        photo: 'C'
      };
    } else if (title.toLowerCase().includes('refrigerator') || title.toLowerCase().includes('fridge')) {
      return {
        companyName: 'SmartHome Rentals',
        rating: 4.9,
        rentalsCompleted: 184,
        responseRate: '98%',
        photo: 'S'
      };
    } else if (title.toLowerCase().includes('washer') || title.toLowerCase().includes('machine')) {
      return {
        companyName: 'Mumbai ElectroRent',
        rating: 4.7,
        rentalsCompleted: 112,
        responseRate: '100%',
        photo: 'M'
      };
    } else {
      return {
        companyName: 'Apex Corporate Rentals',
        rating: 4.9,
        rentalsCompleted: 310,
        responseRate: '95%',
        photo: 'A'
      };
    }
  }, [title]);

  return (
    <div className="rounded-3xl border border-gray-150 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 shadow-sm space-y-5">
      <h4 className="text-xs uppercase tracking-wider text-gray-400 font-extrabold block">
        Business Information
      </h4>

      <div className="flex items-start gap-4">
        <div className="h-14 w-14 shrink-0 rounded-2xl bg-blue-600/10 text-blue-600 font-extrabold text-lg flex items-center justify-center border border-blue-500/20 shadow-sm">
          <Building2 className="h-6 w-6 text-blue-600" />
        </div>
        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h5 className="font-extrabold text-base text-gray-950 dark:text-white truncate">
              {business.companyName}
            </h5>
          </div>
          
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-450 px-2 py-0.5 rounded-full border border-emerald-100/50 dark:border-emerald-950/30">
              ✓ GST Verified
            </span>
            <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 dark:bg-blue-950/20 dark:text-blue-400 px-2 py-0.5 rounded-full border border-blue-100/50 dark:border-blue-950/30">
              ✓ Business Verified
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 pt-3.5 text-xs border-t border-gray-50 dark:border-gray-850">
        <div>
          <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider leading-none">Rating</span>
          <strong className="text-gray-900 dark:text-white mt-1.5 block font-black">⭐ {business.rating}</strong>
        </div>
        <div>
          <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider leading-none">Completed</span>
          <strong className="text-gray-900 dark:text-white mt-1.5 block font-black">{business.rentalsCompleted}+</strong>
        </div>
        <div>
          <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider leading-none">Response</span>
          <strong className="text-gray-900 dark:text-white mt-1.5 block font-black">{business.responseRate}</strong>
        </div>
      </div>

      {/* Checklist of Enterprise Trust Badges */}
      <div className="bg-gray-50/50 dark:bg-gray-950/30 rounded-2xl p-4 border border-gray-150/40 dark:border-gray-850 text-[11px] font-bold text-gray-600 dark:text-gray-350 space-y-2 text-left">
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-extrabold text-sm shrink-0">✓</span>
          <span>Professional Installation Included</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-extrabold text-sm shrink-0">✓</span>
          <span>100% Company Owned Appliances</span>
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <Button variant="outline" size="sm" className="flex-1 rounded-xl text-xs font-bold" onClick={() => toast.success(`Corporate portfolio loaded for ${business.companyName}`)}>
          View Profile
        </Button>
        <Button variant="primary" size="sm" className="flex-1 rounded-xl text-xs font-bold" onClick={() => toast.success(`Corporate support chat initiated with ${business.companyName}`)}>
          Contact Partner
        </Button>
      </div>
    </div>
  );
}

// 4. Rating Frequency Breakdown panel
function RatingBreakdown({ rating, count }: { rating: number; count: number }) {
  const STARS_STATS = [
    { star: 5, count: 90, pct: '75%' },
    { star: 4, count: 20, pct: '16%' },
    { star: 3, count: 8, pct: '6%' },
    { star: 2, count: 1, pct: '1%' },
    { star: 1, count: 1, pct: '1%' }
  ];

  return (
    <div className="grid sm:grid-cols-3 gap-6 items-center p-6 bg-gray-50/50 dark:bg-gray-900/20 border border-gray-100 dark:border-gray-850 rounded-3xl">
      <div className="text-center sm:border-r border-gray-150 dark:border-gray-800/80 pr-2 space-y-1">
        <h5 className="text-[10px] uppercase tracking-wider text-gray-400 font-extrabold">
          Overall Score
        </h5>
        <div className="text-5xl font-black text-gray-900 dark:text-white">
          {rating}
        </div>
        <div className="flex justify-center text-amber-500 gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4.5 w-4.5 fill-current" />
          ))}
        </div>
        <p className="text-xs text-gray-400 font-bold pt-1">
          Based on {count} reviews
        </p>
      </div>

      <div className="sm:col-span-2 space-y-2">
        {STARS_STATS.map((item) => (
          <div key={item.star} className="flex items-center gap-3 text-xs font-semibold text-gray-500">
            <span className="w-4 shrink-0 text-right">{item.star}★</span>
            <div className="flex-1 h-2 bg-gray-150 dark:bg-gray-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 rounded-full" 
                style={{ width: item.pct }}
              />
            </div>
            <span className="w-6 shrink-0 text-left text-gray-400">{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 5. guest review list
function ReviewSection({ rating, count }: { rating: number; count: number }) {
  const MOCK_REVIEWS = [
    {
      name: 'Rohan Patel',
      rating: 5,
      date: 'May 24, 2026',
      text: 'The equipment was in pristine condition, very quiet split AC, and the cooling was absolutely exceptional. Serviced recently. Owner was very prompt in answering delivery specs.',
      verified: true
    },
    {
      name: 'Simran Singh',
      rating: 4,
      date: 'April 18, 2026',
      text: 'Very decent cooler. Kept my small living room chilled during high peak heatweeks. Incredibly simple setup. Cancellation policy is very flexible.',
      verified: true
    }
  ];

  return (
    <div id="reviews" className="space-y-6">
      <h3 className="font-extrabold text-2xl tracking-tight">
        Reviews & Ratings
      </h3>

      {/* Stats */}
      <RatingBreakdown rating={rating} count={count} />

      {/* Lists */}
      <div className="space-y-4 pt-2">
        {MOCK_REVIEWS.map((rev, idx) => (
          <div 
            key={idx} 
            className="rounded-3xl border border-gray-150 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 shadow-sm space-y-3 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start gap-4 flex-wrap">
              <div>
                <h5 className="font-extrabold text-sm text-gray-955 dark:text-white flex items-center gap-1.5 flex-wrap">
                  {rev.name}
                  <span className="text-[10px] text-gray-400 font-bold bg-gray-50 dark:bg-gray-850 px-2 py-0.5 rounded border border-gray-150 dark:border-gray-800">
                    Rated: CoolRent Appliances Pvt Ltd ⭐⭐⭐⭐⭐
                  </span>
                </h5>
                <p className="text-[10px] text-gray-400 font-medium mt-0.5">
                  Reviewed on {rev.date}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex text-amber-500 gap-0.5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-current" />
                  ))}
                </div>
                {rev.verified && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400 text-[9px] font-extrabold uppercase tracking-wide rounded">
                    Verified Rental
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed italic">
              &ldquo;{rev.text}&rdquo;
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. Accordion Policy FAQ
function FAQAccordion() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const FAQS = [
    { q: 'Is professional installation included?', a: 'Yes! Standard window or wall mount brackets and pipeline wiring checks are handled directly by the verified owner during delivery operations.' },
    { q: 'What happens if the appliance stops working?', a: 'Every booking features our 24/7 maintenance hold. Contact emergency support and we will send a physical inspector or arrange a swift replacement unit within 12 hours.' },
    { q: 'Can I extend my booking duration?', a: 'Absolutely! You can extend your rental right from your active dashboard under bookings control panels, provided there are no concurrent reservations.' },
    { q: 'When is the security deposit refunded?', a: 'Once the owner physically checks and collects the returned equipment at your city location, the pre-authorized deposit is automatically released back to your bank within 24 hours.' }
  ];

  const toggle = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="space-y-4">
      <h3 className="font-extrabold text-2xl tracking-tight">
        Frequently Asked Questions
      </h3>

      <div className="space-y-2 pt-1">
        {FAQS.map((faq, i) => (
          <div 
            key={i} 
            className="rounded-2xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden"
          >
            <button
              onClick={() => toggle(i)}
              className="w-full flex justify-between items-center px-5 py-4 text-left font-bold text-sm text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-850 transition-colors cursor-pointer"
            >
              <span>{faq.q}</span>
              <ChevronDown className={`h-4.5 w-4.5 text-blue-600 shrink-0 transition-transform duration-200 ${
                activeFaq === i ? 'rotate-180' : ''
              }`} />
            </button>
            <AnimatePresence>
              {activeFaq === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden border-t border-gray-50 dark:border-gray-850"
                >
                  <p className="px-5 py-4 text-xs text-gray-550 dark:text-gray-400 leading-relaxed bg-gray-50/50 dark:bg-gray-900/30">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

// 7. Trust Banner
function TrustBanner() {
  const TRUSTS = [
    { title: 'GST Verified Companies', desc: 'All inventory is supplied by verified corporations', icon: Building2 },
    { title: 'Professional Installation', desc: 'Free setup and health diagnosis by technicians', icon: ShieldCheck },
    { title: 'Company Owned Stock', desc: '100% corporate owned assets, no private unverified items', icon: CheckCircle },
    { title: '24/7 Priority Support', desc: '12-hour emergency appliance replacement hold', icon: Clock }
  ];

  return (
    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 rounded-3xl p-6">
      <h4 className="text-xs uppercase tracking-wider text-blue-650 dark:text-blue-400 font-extrabold mb-4 block select-none">
        Renting.com Protection Guarantee
      </h4>
      <div className="grid sm:grid-cols-2 gap-4">
        {TRUSTS.map((item, idx) => (
          <div key={idx} className="flex gap-3">
            <div className="h-8 w-8 shrink-0 rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <item.icon className="h-4 w-4" />
            </div>
            <div>
              <h5 className="font-extrabold text-xs text-gray-905 dark:text-white">
                {item.title}
              </h5>
              <p className="text-[10px] text-gray-400 mt-0.5">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 8. Similar Appliances recomendations
function SimilarAppliances({ currentId }: { currentId: string }) {
  const conversions = getCurrencyDetails().currency === 'INR';
  
  const matches = useMemo(() => {
    return LISTINGS_DATA
      .filter((x) => x.id !== currentId)
      .slice(0, 4);
  }, [currentId]);

  if (matches.length === 0) return null;

  return (
    <div className="space-y-6">
      <h3 className="font-extrabold text-2xl tracking-tight">
        Similar Appliances Near You
      </h3>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {matches.map((item) => {
          const itemPriceInLocal = conversions ? item.price * 80 : item.price;
          const currencySymbol = conversions ? '₹' : '$';
          
          return (
            <Link
              key={item.id}
              href={`/appliance/${item.id}`}
              className="group rounded-2xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                <img 
                  src={item.images[0]} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h5 className="font-extrabold text-sm text-gray-950 dark:text-white line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h5>
                  <span className="text-[10px] text-gray-400 mt-1 block">📍 Lucknow</span>
                </div>

                <div className="flex justify-between items-center text-xs pt-2 border-t border-gray-50 dark:border-gray-850">
                  <span className="font-black text-blue-600 dark:text-blue-400">
                    {currencySymbol}{itemPriceInLocal.toLocaleString()}
                    <span className="text-[10px] text-gray-400 font-normal">/day</span>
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
    </div>
  );
}

// 9. Sticky Bookings Panel & Calculator
function BookingCard({ 
  priceBase, 
  depositBase, 
  availability 
}: { 
  priceBase: number; 
  depositBase: number; 
  availability: boolean;
}) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isReserved, setIsReserved] = useState(false);
  const { userType } = useDashboardStore();

  const { symbol, rate } = getCurrencyDetails();
  const priceLocal = priceBase * rate;
  const depositLocal = depositBase * rate;

  const duration = useMemo(() => {
    return calculateDays(startDate, endDate);
  }, [startDate, endDate]);

  const subtotal = duration * priceLocal;
  const total = subtotal + depositLocal;

  const handleBook = () => {
    if (!startDate || !endDate) {
      toast.error('Please select both rental start and end dates.');
      return;
    }
    const todayStr = getTodayString();
    if (startDate < todayStr) {
      toast.error('Rental start date must be today or in the future.');
      return;
    }
    const minEndStr = getMinEndDateString(startDate);
    if (endDate < minEndStr) {
      toast.error('Minimum rental duration is 2 days.');
      return;
    }

    setIsReserved(true);
    toast.success('Appliance booking successfully initiated! Redirecting to secure portal...');
  };

  if (userType === 'business') {
    return (
      <div className="rounded-3xl border border-gray-150 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 shadow-xl space-y-4 text-center">
        <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-650 flex items-center justify-center mx-auto">
          <Building2 className="h-6 w-6 animate-pulse" />
        </div>
        <h4 className="text-sm font-black uppercase text-gray-850 dark:text-white tracking-wider leading-none">
          Research View Mode
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed font-semibold">
          Booking is disabled for Business accounts. This catalog view is available for market inventory research.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-gray-150 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 shadow-xl space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <span className="text-2xl font-black text-gray-900 dark:text-white">
            {symbol}{priceLocal.toLocaleString()}
          </span>
          <span className="text-xs text-gray-400"> / day</span>
        </div>
        <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
          availability ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400' : 'bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400'
        }`}>
          {availability ? 'Available Now' : 'Rented'}
        </span>
      </div>

      <hr className="border-gray-50 dark:border-gray-850" />

      {/* Date Select inputs */}
      <div className="space-y-4 text-xs font-bold text-gray-450 dark:text-gray-400">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-extrabold">
              Start Date
            </label>
            <div className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-250/50 dark:bg-gray-900 dark:border-gray-800 rounded-xl relative">
              <Calendar className="h-4 w-4 text-blue-600 shrink-0" />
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
                className="bg-transparent border-0 outline-none w-full cursor-pointer font-semibold text-gray-800 dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-extrabold">
              Return Date
            </label>
            <div className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-250/50 dark:bg-gray-900 dark:border-gray-800 rounded-xl relative">
              <Calendar className="h-4 w-4 text-blue-600 shrink-0" />
              <input
                type="date"
                min={getMinEndDateString(startDate)}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-transparent border-0 outline-none w-full cursor-pointer font-semibold text-gray-800 dark:text-white"
              />
            </div>
          </div>
        </div>

        <span className="text-[10px] text-gray-400 font-medium block">
          Minimum rental period is <strong className="text-blue-600 dark:text-blue-400">2 Days</strong>
        </span>
      </div>

      {/* dynamic calculation summary */}
      {startDate && endDate && duration >= 2 && (
        <div className="space-y-3 pt-2 text-xs border-t border-gray-50 dark:border-gray-850 animate-in fade-in duration-200">
          <div className="flex justify-between items-center text-gray-500">
            <span>Duration:</span>
            <span className="font-extrabold text-gray-800 dark:text-white">{duration} Days</span>
          </div>
          <div className="flex justify-between items-center text-gray-505">
            <span>Subtotal ({symbol}{priceLocal} × {duration} days):</span>
            <span className="font-bold text-gray-800 dark:text-white">{symbol}{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center text-gray-505">
            <span>Refundable Security Deposit:</span>
            <span className="font-bold text-gray-800 dark:text-white">{symbol}{depositLocal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center text-sm font-extrabold text-gray-900 dark:text-white pt-2 border-t border-dashed border-gray-150 dark:border-gray-800">
            <span>Total Payable:</span>
            <span className="text-blue-600 dark:text-blue-400">{symbol}{total.toLocaleString()}</span>
          </div>
        </div>
      )}

      {/* Trigger direct reserve CTA */}
      <Button
        variant="primary"
        size="lg"
        onClick={handleBook}
        disabled={!availability || isReserved}
        className="w-full rounded-2xl font-black h-12 text-sm select-none shadow-lg shadow-blue-500/10 cursor-pointer"
      >
        {isReserved ? 'Booking Confirmed ✓' : 'Book Now'}
      </Button>

      <div className="text-[10px] text-gray-400 font-medium text-center leading-normal select-none">
        No immediate capture. Payment held in secure escrow.
      </div>
    </div>
  );
}

// 10. Main detailing shell Page
interface DetailsPageProps {
  params: Promise<{ id: string }>;
}

export default function ApplianceDetailsPage({ params }: DetailsPageProps) {
  const { id } = use(params);
  const { userType } = useDashboardStore();

  // Sync specific active listing
  const activeListing = useMemo(() => {
    return LISTINGS_DATA.find((x) => x.id === id) || LISTINGS_DATA[0];
  }, [id]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [id]);

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col gap-12 pb-24">
      {/* Back button */}
      <div className="select-none">
        <Link 
          href="/browse" 
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:underline"
        >
          ← Back to Browse Appliances
        </Link>
      </div>

      {/* Main Grid Columns */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (65%) */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Gallery display */}
          <ApplianceGallery images={activeListing.images} />

          {/* Core Info Details */}
          <div className="space-y-4">
            <div className="flex justify-between items-start gap-4 flex-wrap select-none">
              <div>
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] uppercase tracking-wide font-extrabold rounded-full dark:bg-blue-900/30 dark:text-blue-300 mb-2">
                  {activeListing.category}
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
                  {activeListing.title}
                </h1>
                <div className="flex items-center gap-4 mt-3 text-xs text-gray-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    📍 {activeListing.location}
                  </span>
                  <span>•</span>
                  <a href="#reviews" className="flex items-center gap-1 text-amber-500 hover:underline">
                    ★ {activeListing.rating} ({activeListing.reviewsCount} reviews)
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => toast.success('Added to Wishlist!')}
                  className="p-3 bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-850 border border-gray-150 dark:border-gray-800 rounded-2xl transition-all cursor-pointer text-gray-500 dark:text-gray-400"
                  title="Save Listing"
                >
                  <Heart className="h-4.5 w-4.5 hover:fill-red-500 hover:text-red-500" />
                </button>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    toast.success('Listing URL copied to clipboard!');
                  }}
                  className="p-3 bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-850 border border-gray-150 dark:border-gray-800 rounded-2xl transition-all cursor-pointer text-gray-500 dark:text-gray-400"
                  title="Share Listing"
                >
                  <Share2 className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            <hr className="border-gray-100 dark:border-gray-850" />

            {/* Description */}
            <div className="space-y-3">
              <h3 className="font-extrabold text-lg">About This Appliance</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {activeListing.description}
              </p>
            </div>

            {/* Features Tags list */}
            <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-850">
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-400">
                Specification Features
              </h3>
              <div className="flex flex-wrap gap-2 pt-1 select-none">
                {activeListing.features.map((feat) => (
                  <span 
                    key={feat} 
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 border border-gray-150 dark:bg-gray-900 dark:border-gray-800 text-xs font-bold text-gray-650 dark:text-gray-300 rounded-xl"
                  >
                    <CheckCircle className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                    <span>{feat}</span>
                  </span>
                ))}
              </div>
            </div>

          </div>

          <hr className="border-gray-100 dark:border-gray-850" />

          {/* Rental specifications info */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-lg">Rental Details</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs select-none">
              <div className="p-4 bg-gray-50/50 border border-gray-100 dark:bg-gray-900/10 dark:border-gray-850 rounded-2xl">
                <span className="text-gray-400 block font-semibold">Min Rental:</span>
                <strong className="text-gray-800 dark:text-white mt-1 block">2 Days</strong>
              </div>
              <div className="p-4 bg-gray-50/50 border border-gray-100 dark:bg-gray-900/10 dark:border-gray-850 rounded-2xl">
                <span className="text-gray-400 block font-semibold">Security Deposit:</span>
                <strong className="text-gray-800 dark:text-white mt-1 block">₹2000 (Refundable)</strong>
              </div>
              <div className="p-4 bg-gray-50/50 border border-gray-100 dark:bg-gray-900/10 dark:border-gray-850 rounded-2xl">
                <span className="text-gray-400 block font-semibold">Delivery Service:</span>
                <strong className="text-blue-600 dark:text-blue-400 mt-1 block">Available ✓</strong>
              </div>
              <div className="p-4 bg-gray-50/50 border border-gray-100 dark:bg-gray-900/10 dark:border-gray-850 rounded-2xl">
                <span className="text-gray-400 block font-semibold">Cancellation:</span>
                <strong className="text-gray-800 dark:text-white mt-1 block">Flexible Policy</strong>
              </div>
            </div>
          </div>

          <hr className="border-gray-100 dark:border-gray-850" />

          {/* Owner details panel */}
          <OwnerCard owner={activeListing.owner} title={activeListing.title} />

          <hr className="border-gray-100 dark:border-gray-850" />

          {/* verified Reviews panel */}
          <ReviewSection rating={activeListing.rating} count={activeListing.reviewsCount} />

          <hr className="border-gray-100 dark:border-gray-850" />

          {/* FAQAccordion */}
          <FAQAccordion />

        </div>

        {/* Right Column Sticky Booking Card (35%) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <BookingCard 
            priceBase={activeListing.price} 
            depositBase={activeListing.securityDeposit} 
            availability={activeListing.availability} 
          />
          <TrustBanner />
        </aside>

      </div>

      <hr className="border-gray-100 dark:border-gray-850" />

      {/* Similar listings near you recommendations */}
      <SimilarAppliances currentId={activeListing.id} />

      {/* Mobile Sticky Bottom Booking Trigger Bar */}
      {userType !== 'business' && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-gray-950/95 backdrop-blur-md border-t border-gray-150 dark:border-gray-800 p-4 flex items-center justify-between lg:hidden shadow-inner select-none">
          <div>
            <span className="text-lg font-black text-gray-900 dark:text-white">
              {getCurrencyDetails().symbol}{(activeListing.price * getCurrencyDetails().rate).toLocaleString()}
            </span>
            <span className="text-[10px] text-gray-400">/day</span>
            <div className="flex items-center gap-0.5 text-[9px] font-bold text-amber-500 mt-0.5">
              ★ {activeListing.rating}
            </div>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              // Scroll to the main booking card
              window.scrollTo({
                top: document.body.scrollHeight,
                behavior: 'smooth'
              });
              toast.success('Please select rental dates below!');
            }}
            className="rounded-xl px-6 font-bold text-xs h-10 select-none shadow-md"
          >
            Reserve Now
          </Button>
        </div>
      )}

    </div>
  );
}
