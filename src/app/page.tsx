'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  MapPin,
  Wind,
  Tv,
  Refrigerator,
  Zap,
  Droplet,
  Flame,
  ArrowRight,
  Star,
  ChevronDown,
  ShieldCheck,
  Calendar,
  Clock,
  ThumbsUp,
  UserCheck,
  CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/common/button';
import { useFormattedPrice, getCurrencyDetails } from '@/utils/currency';

// Categories data helper
const CATEGORIES = [
  { name: 'Air Conditioners', icon: Wind, count: 48, color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
  { name: 'Refrigerators', icon: Refrigerator, count: 32, color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  { name: 'Washing Machines', icon: Wind, count: 27, color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' },
  { name: 'Televisions', icon: Tv, count: 54, color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
  { name: 'Coolers', icon: Wind, count: 18, color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
  { name: 'Microwaves', icon: Flame, count: 21, color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400' },
  { name: 'Water Purifiers', icon: Droplet, count: 15, color: 'bg-sky-500/10 text-sky-600 dark:text-sky-400' },
  { name: 'Generators', icon: Zap, count: 12, color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400' },
];

// Featured Listings data helper
const FEATURED_LISTINGS = [
  {
    id: 'lg-ac-1',
    title: 'LG Dual Inverter 1.5 Ton AC',
    category: 'Air Conditioners',
    location: 'Manhattan, NY',
    price: 15,
    rating: 4.8,
    reviews: 24,
    gradient: 'from-blue-600 to-cyan-500',
    image: '/ac_appliance.png',
  },
  {
    id: 'samsung-fridge-1',
    title: 'Samsung 324L Double Door Refrigerator',
    category: 'Refrigerators',
    location: 'Brooklyn, NY',
    price: 18,
    rating: 4.9,
    reviews: 31,
    gradient: 'from-emerald-600 to-teal-500',
    image: '/refrigerator_appliance.png',
  },
  {
    id: 'whirlpool-washer-1',
    title: 'Whirlpool 8kg Front Load Washer',
    category: 'Washing Machines',
    location: 'Queens, NY',
    price: 12,
    rating: 4.7,
    reviews: 19,
    gradient: 'from-indigo-600 to-purple-500',
    image: '/washer_appliance.png',
  },
  {
    id: 'sony-tv-1',
    title: 'Sony Bravia 55" 4K Smart OLED TV',
    category: 'Televisions',
    location: 'Jersey City, NJ',
    price: 20,
    rating: 4.9,
    reviews: 42,
    gradient: 'from-purple-600 to-pink-500',
    image: '/television_appliance.png',
  },
  {
    id: 'bajaj-cooler-1',
    title: 'Bajaj 36L Desert Air Cooler',
    category: 'Coolers',
    location: 'Staten Island, NY',
    price: 8,
    rating: 4.6,
    reviews: 15,
    gradient: 'from-amber-500 to-orange-500',
    image: '/ac_appliance.png', // reusing AC image
  },
  {
    id: 'panasonic-micro-1',
    title: 'Panasonic 27L Convection Microwave',
    category: 'Microwaves',
    location: 'Bronx, NY',
    price: 10,
    rating: 4.8,
    reviews: 22,
    gradient: 'from-orange-500 to-red-500',
    image: '/refrigerator_appliance.png', // reusing fridge image for microwave placeholder
  },
  {
    id: 'kent-purifier-1',
    title: 'Kent Grand Plus RO Water Purifier',
    category: 'Water Purifiers',
    location: 'Hoboken, NJ',
    price: 6,
    rating: 4.5,
    reviews: 11,
    gradient: 'from-sky-500 to-blue-500',
    image: '/washer_appliance.png', // reusing washer image for purifier placeholder
  },
  {
    id: 'honda-gen-1',
    title: 'Honda 2200W Ultra-Quiet Generator',
    category: 'Generators',
    location: 'Newark, NJ',
    price: 25,
    rating: 4.9,
    reviews: 17,
    gradient: 'from-rose-500 to-red-600',
    image: '/television_appliance.png', // reusing TV image
  },
];

// Steps data helper
const STEPS = [
  { title: 'Search Appliances', desc: 'Browse our massive catalog of local appliances and filter by category or location.', icon: Search },
  { title: 'Choose Duration', desc: 'Select flexible rental days that fit your short-term or seasonal needs perfectly.', icon: Calendar },
  { title: 'Book Instantly', desc: 'Connect directly with verified owners, pay securely online, and schedule delivery.', icon: Clock },
  { title: 'Use & Return', desc: 'Enjoy high-performing appliances. Return it smoothly or extend bookings anytime.', icon: ThumbsUp },
];

// Why choose data helper
const BENEFITS = [
  { title: 'Affordable Rentals', desc: 'Access top-tier premium household brands without high upfront purchase costs.', icon: ShieldCheck },
  { title: 'Verified Owners', desc: 'Every lender goes through comprehensive identity and equipment quality checks.', icon: UserCheck },
  { title: 'Flexible Duration', desc: 'Rent day-by-day, month-by-month, or seasonally with zero long-term commitments.', icon: Clock },
  { title: 'Wide Selection', desc: 'Find everything from summer AC cooling units to heavy-duty power generators.', icon: CheckCircle },
];

// Testimonials data helper
const TESTIMONIALS = [
  { name: 'Sarah Jenkins', role: 'Student', rating: 5, review: 'Renting an AC for my summer semester was incredibly easy! Saved me hundreds of dollars instead of buying a new one.', color: 'from-blue-400 to-purple-400' },
  { name: 'David Miller', role: 'Relocated Professional', rating: 5, review: 'I listed my unused washing machine and refrigerator and now earn $120/month passively. Absolute game changer!', color: 'from-teal-400 to-emerald-400' },
  { name: 'Elena Rostova', role: 'Event Organizer', rating: 5, review: 'Rented three large televisions and two silent generators for a weekend festival. Fantastic owner communication and delivery.', color: 'from-purple-400 to-pink-400' },
];

// FAQ questions helper
const FAQS = [
  { q: 'How does Renting.com work?', a: 'Renting.com is a peer-to-peer marketplace connecting appliance owners with local renters. Lenders list their unused appliances with specific daily rates, and customers search, reserve, and make booking payments through our secure gateway.' },
  { q: 'How are owners verified?', a: 'All owners must submit standard government-issued identifications and connect valid bank information. Furthermore, we verify that listed appliances are fully functional and correspond accurately to uploaded photos.' },
  { q: 'What if an appliance gets damaged?', a: 'We offer an optional Damage Protection Plan for renters to cover minor wear and tear. For major damages, our integrated deposit hold system and lender insurance guarantee that both parties are fairly compensated.' },
  { q: 'Can I rent for just a few days?', a: 'Yes! Owners configure their own minimum booking durations, which typically range from 1 to 3 days, making it ideal for event organizers or temporary relocations.' },
];

// Sub-component for individual featured listings to safely use React hooks inside a loop
function ListingCard({ listing }: { listing: typeof FEATURED_LISTINGS[0] }) {
  const priceString = useFormattedPrice(listing.price);
  
  return (
    <div className="group rounded-3xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-350">
      {/* Product Visual Container */}
      <div className="aspect-[4/3] relative overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center border-b border-gray-100 dark:border-gray-850">
        {listing.image ? (
          <img
            src={listing.image}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${listing.gradient} flex items-center justify-center text-white/90`}>
            <div className="absolute inset-0 bg-black/5 mix-blend-overlay"></div>
            {/* Simulated appliance name */}
            <div className="text-center">
              <span className="font-extrabold text-lg tracking-tight px-4 py-2 border-2 border-white/25 rounded-2xl bg-white/5 backdrop-blur-sm shadow-inner block">
                {listing.title.split(' ')[0]} {listing.title.split(' ')[1] || 'Appliance'}
              </span>
            </div>
          </div>
        )}
        <div className="absolute top-4 left-4 px-2.5 py-1 bg-black/40 backdrop-blur-md text-white text-[10px] uppercase tracking-wider font-extrabold rounded-full">
          {listing.category}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-blue-600 transition-colors">
            {listing.title}
          </h3>
          <div className="flex items-center gap-1 text-xs text-gray-400 mt-1.5">
            <MapPin className="h-3.5 w-3.5" />
            <span>{listing.location}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-850 pt-4">
          <div>
            <span className="text-xl font-black text-gray-900 dark:text-white">{priceString}</span>
            <span className="text-xs text-gray-450 dark:text-gray-500"> / day</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-semibold text-amber-500">
            <Star className="h-4.5 w-4.5 fill-current" />
            <span>{listing.rating}</span>
            <span className="text-gray-400">({listing.reviews})</span>
          </div>
        </div>

        <Link href={`/appliance/${listing.id}`} className="block">
          <Button variant="outline" size="sm" className="w-full rounded-xl text-xs font-bold">
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
}

// Sub-component for individual testimonials to safely resolve dynamic quote scaling
function TestimonialCard({ t }: { t: typeof TESTIMONIALS[0] }) {
  const formattedPrice = useFormattedPrice(120);
  const isIndia = getCurrencyDetails().currency === 'INR';
  const reviewText = isIndia
    ? t.review.replace('$120', formattedPrice)
    : t.review;
  
  return (
    <div className="rounded-3xl border border-gray-150 dark:border-gray-800 p-8 bg-white dark:bg-gray-900 shadow-sm flex flex-col justify-between space-y-6">
      <div className="space-y-4">
        <div className="flex text-amber-500 gap-0.5">
          {[...Array(t.rating)].map((_, i) => (
            <Star key={i} className="h-4.5 w-4.5 fill-current" />
          ))}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 italic leading-relaxed">
          &ldquo;{reviewText}&rdquo;
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className={`h-10 w-10 rounded-full bg-gradient-to-tr ${t.color} flex items-center justify-center font-bold text-white text-sm`}>
          {t.name[0]}
        </div>
        <div>
          <h4 className="font-bold text-sm text-gray-950 dark:text-white">{t.name}</h4>
          <p className="text-xs text-gray-400 mt-0.5">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [searchLocation, setSearchLocation] = useState('');
  const [searchAppliance, setSearchAppliance] = useState('');
  
  const price10 = useFormattedPrice(10);
  const price12 = useFormattedPrice(12);
  const price15 = useFormattedPrice(15);
  const passive100 = useFormattedPrice(100);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="flex flex-col gap-20 pb-20 overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-blue-50/50 via-white to-white dark:from-gray-950 dark:via-gray-950 dark:to-gray-950 pt-16 lg:pt-24 border-b border-gray-100 dark:border-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-650 dark:text-blue-400 rounded-full text-xs font-semibold tracking-wide border border-blue-100/50 dark:border-blue-800/30">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
              P2P Appliance Rental Marketplace
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 dark:text-white leading-[1.1]">
              Rent Appliances <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Near You
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto lg:mx-0">
              Find ACs, Refrigerators, Washing Machines, TVs, Coolers and more from trusted owners in your city. Save money or list your own to earn passive cash.
            </p>

            {/* Premium Search Bar */}
            <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-2xl md:rounded-full p-2.5 md:p-2 shadow-xl shadow-gray-100/40 dark:shadow-none flex flex-col md:flex-row items-stretch md:items-center gap-2 max-w-2xl mx-auto lg:mx-0">
              <div className="flex-1 flex items-center gap-2.5 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-850">
                <MapPin className="h-5 w-5 text-blue-600 shrink-0" />
                <input
                  type="text"
                  placeholder="Where are you located?"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="bg-transparent border-0 outline-none w-full text-sm font-semibold placeholder:text-gray-400"
                />
              </div>
              <div className="flex-1 flex items-center gap-2.5 px-4 py-2">
                <Search className="h-5 w-5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="ACs, Fridge, Washer..."
                  value={searchAppliance}
                  onChange={(e) => setSearchAppliance(e.target.value)}
                  className="bg-transparent border-0 outline-none w-full text-sm font-semibold placeholder:text-gray-400"
                />
              </div>
              <Link href={`/browse?location=${searchLocation}&q=${searchAppliance}`} className="md:shrink-0">
                <Button variant="primary" size="md" className="rounded-full w-full md:w-auto flex items-center gap-2">
                  <Search className="h-4 w-4" />
                  Search
                </Button>
              </Link>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Link href="/browse">
                <Button variant="primary" size="lg" className="rounded-xl flex items-center gap-2">
                  Browse Appliances
                  <ArrowRight className="h-4.5 w-4.5" />
                </Button>
              </Link>
              <Link href="/dashboard/add-appliance">
                <Button variant="outline" size="lg" className="rounded-xl">
                  List Your Appliance
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Right Visuals (Premium Illustration Grid) */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-6 relative">
            <div className="absolute inset-0 bg-blue-500/5 dark:bg-blue-400/5 blur-3xl -z-10 rounded-full"></div>
            
            {/* Column 1 */}
            <div className="space-y-6">
              {/* Box 1: Washing Machine Card */}
              <div className="rounded-3xl border border-gray-150/40 bg-white/70 dark:bg-gray-900/60 dark:border-gray-800/40 p-6 backdrop-blur-md shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                  <Wind className="h-6 w-6" />
                </div>
                <div className="text-xs uppercase tracking-wider font-bold text-gray-400">Renting.com Hot</div>
                <h3 className="font-extrabold text-lg text-gray-900 dark:text-white mt-1">Smart Washers</h3>
                <p className="text-xs text-gray-500 mt-2">Starting at just {price10}/day</p>
              </div>

              {/* Box 3: TV Card */}
              <div className="rounded-3xl border border-gray-150/40 bg-white/70 dark:bg-gray-900/60 dark:border-gray-800/40 p-6 backdrop-blur-md shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="h-12 w-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
                  <Tv className="h-6 w-6" />
                </div>
                <div className="text-xs uppercase tracking-wider font-bold text-gray-400">Premium</div>
                <h3 className="font-extrabold text-lg text-gray-900 dark:text-white mt-1">4K Smart TVs</h3>
                <p className="text-xs text-gray-500 mt-2">Movie nights from {price12}/day</p>
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-6 translate-y-8">
              {/* Box 2: Refrigerator Card */}
              <div className="rounded-3xl border border-gray-150/40 bg-white/70 dark:bg-gray-900/60 dark:border-gray-800/40 p-6 backdrop-blur-md shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6">
                  <Refrigerator className="h-6 w-6" />
                </div>
                <div className="text-xs uppercase tracking-wider font-bold text-gray-400">Seasonal</div>
                <h3 className="font-extrabold text-lg text-gray-900 dark:text-white mt-1">Double Doors</h3>
                <p className="text-xs text-gray-500 mt-2">Keep fresh from {price15}/day</p>
              </div>

              {/* Box 4: Owner Passive Income card */}
              <div className="rounded-3xl border border-gray-150/40 bg-gradient-to-br from-blue-600 to-cyan-500 p-6 shadow-xl text-white hover:-translate-y-1.5 transition-all duration-300">
                <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <div className="text-xs uppercase tracking-wider font-bold text-white/70">Passive Earnings</div>
                <h3 className="font-extrabold text-lg text-white mt-1">List & Earn Cash</h3>
                <p className="text-xs text-white/80 mt-2">Turn unused gear into passive {passive100}+/mo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section id="categories" className="container mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Browse by Category</h2>
          <p className="text-gray-500 mt-3 text-base">Select your desired equipment category to find high performing rentals instantly</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <Link
              key={idx}
              href={`/browse?category=${cat.name}`}
              className="group rounded-2xl border border-gray-150 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 hover:border-blue-500/50 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center hover:scale-103"
            >
              <div className={`h-14 w-14 rounded-2xl ${cat.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <cat.icon className="h-7 w-7" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-base group-hover:text-blue-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-gray-400 mt-1.5">{cat.count} Listings available</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED LISTINGS SECTION */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Popular Rentals Near You</h2>
            <p className="text-gray-500 mt-2 text-base">Top rated household appliances checked and available in your city</p>
          </div>
          <Link href="/browse" className="shrink-0 flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-750 transition-colors group">
            See all listings
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_LISTINGS.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      {/* 4. HOW IT WORKS SECTION */}
      <section id="how-it-works" className="relative scroll-mt-20 py-16 bg-gray-50 dark:bg-gray-950/20 border-y border-gray-100 dark:border-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">How Renting.com Works</h2>
            <p className="text-gray-500 mt-3 text-base">Get set up and rent appliances from verified owners in four simple steps</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {STEPS.map((step, idx) => (
              <div key={idx} className="relative bg-white dark:bg-gray-900 rounded-3xl border border-gray-150 dark:border-gray-800 p-8 shadow-sm space-y-5">
                <div className="absolute -top-5 left-8 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-extrabold text-sm shadow-md shadow-blue-500/20">
                  {idx + 1}
                </div>
                <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE RENTING.COM */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-block px-3 py-1 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold rounded-full">
              Trust & Convenience First
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl leading-tight">
              Why Choose <br /> Renting.com?
            </h2>
            <p className="text-gray-650 dark:text-gray-300 leading-relaxed">
              We provide a safe, insured, and verified platform where community lenders and renters can interact seamlessly with maximum peace of mind.
            </p>
            <div className="pt-2">
              <Link href="/auth/register">
                <Button variant="primary" size="lg" className="rounded-xl">
                  Create Free Account
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {BENEFITS.map((benefit, idx) => (
              <div key={idx} className="rounded-3xl border border-gray-150 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 space-y-4">
                <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-650 dark:text-emerald-400">
                  <benefit.icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">{benefit.title}</h3>
                <p className="text-xs text-gray-550 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OWNER CTA SECTION */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2.5rem] bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-600 p-8 sm:p-12 lg:p-16 text-white overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent"></div>
          
          <div className="relative z-10 max-w-2xl space-y-6">
            <span className="inline-block px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider">
              Earn Passive Income
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Have Unused Appliances?
            </h2>
            <p className="text-lg text-white/80 leading-relaxed max-w-xl">
              Turn your unused air conditioners, refrigerators, or microwave ovens into a highly predictable monthly income source. List them securely on Renting.com today.
            </p>
            <div className="pt-2">
              <Link href="/dashboard/add-appliance">
                <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-50 rounded-xl font-bold shadow-md shadow-blue-900/10">
                  Start Earning Today
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">What Our Community Says</h2>
          <p className="text-gray-500 mt-3 text-base">Real experiences from students, landlords, and working professionals using Renting.com</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <TestimonialCard key={idx} t={t} />
          ))}
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section id="faq" className="container mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
          <p className="text-gray-500 mt-3 text-base">Got questions about deposits, insurance, or verification? We have answers</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between p-6 text-left font-bold text-gray-900 dark:text-white hover:text-blue-600 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-5 w-5 text-gray-400 transition-transform duration-300 shrink-0 ${
                    activeFaq === idx ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </button>
              {activeFaq === idx && (
                <div className="px-6 pb-6 text-sm text-gray-600 dark:text-gray-450 border-t border-gray-50 dark:border-gray-850 pt-4 leading-relaxed animate-in fade-in duration-200">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
