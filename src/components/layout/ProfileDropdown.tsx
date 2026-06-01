'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import {
  User,
  LayoutDashboard,
  CalendarCheck,
  ClipboardList,
  Heart,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  ShieldCheck,
  CreditCard,
  MapPin,
  LifeBuoy,
  ShieldAlert,
  Sliders,
  Lock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import UserAvatar from './UserAvatar';
import { useDashboardStore } from '@/lib/store';

interface ProfileDropdownProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileDropdown({ user, isOpen, onClose }: ProfileDropdownProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { setWishlistOpen, userType, businessPartner } = useDashboardStore();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLogout = async () => {
    onClose();
    await signOut({ callbackUrl: '/' });
  };

  const handleWishlistTrigger = () => {
    onClose();
    setWishlistOpen(true);
  };

  // 1. Dashboard Shortcuts grid (Amazon Quick Access)
  const shortcuts = userType === 'customer'
    ? [
        { name: 'My Dashboard', href: '/customer/dashboard', icon: LayoutDashboard, color: 'text-blue-600 bg-blue-500/5 dark:text-blue-400 dark:bg-blue-900/10' },
        { name: 'My Bookings', href: '/customer/bookings', icon: CalendarCheck, color: 'text-indigo-600 bg-indigo-500/5 dark:text-indigo-400 dark:bg-indigo-900/10' },
        { name: 'Wishlist', onClick: handleWishlistTrigger, icon: Heart, color: 'text-rose-600 bg-rose-500/5 dark:text-rose-400 dark:bg-rose-900/10' },
        { name: 'Notifications', href: '/customer/dashboard#notifications', icon: Bell, color: 'text-amber-600 bg-amber-500/5 dark:text-amber-405 dark:bg-amber-955/10' },
        { name: 'Settings', href: '/customer/settings', icon: Settings, color: 'text-purple-600 bg-purple-500/5 dark:text-purple-400 dark:bg-purple-900/10' },
      ]
    : [
        { name: 'My Dashboard', href: '/business/dashboard', icon: LayoutDashboard, color: 'text-blue-600 bg-blue-500/5 dark:text-blue-400 dark:bg-blue-900/10' },
        { name: 'Inventory', href: '/business/inventory', icon: ClipboardList, color: 'text-emerald-600 bg-emerald-500/5 dark:text-emerald-400 dark:bg-emerald-900/10' },
        { name: 'Requests', href: '/business/booking-requests', icon: Sliders, color: 'text-indigo-600 bg-indigo-500/5 dark:text-indigo-400 dark:bg-indigo-900/10' },
        { name: 'Business Settings', href: '/business/settings', icon: Settings, color: 'text-purple-600 bg-purple-500/5 dark:text-purple-400 dark:bg-purple-900/10' },
      ];

  return (
    <div
      ref={containerRef}
      className="absolute right-0 mt-3.5 w-[380px] max-h-[calc(100vh-90px)] flex flex-col rounded-[2rem] border border-gray-150 bg-white dark:border-gray-800 dark:bg-[#0c101d] shadow-2xl overflow-hidden py-0 text-left z-50 animate-in fade-in slide-in-from-top-4 duration-300"
    >
      
      {/* 1. TOP USER CARD (Amazon Account Greeting) */}
      <div className="p-6 bg-gray-50/50 dark:bg-[#070a14]/60 border-b border-gray-100 dark:border-gray-850 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <UserAvatar name={user.name} image={user.image} size="lg" className="ring-4 ring-blue-500/10" />
          
          <div className="space-y-1.5 flex-1 min-w-0">
            <h4 className="text-base font-black text-gray-950 dark:text-white truncate">
              {userType === 'business' ? businessPartner.companyName : (user.name || 'Rahul Sharma')}
            </h4>
            
            <p className="text-xs text-gray-450 dark:text-gray-500 truncate leading-none">
              {userType === 'business' ? businessPartner.businessEmail : (user.email || 'rahul@gmail.com')}
            </p>
            
            {/* Verification Tag */}
            {userType === 'business' ? (
              <span className={cn(
                "inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border",
                businessPartner.verificationStatus === 'Approved'
                  ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-450 border-emerald-100/50 dark:border-emerald-950/30"
                  : "text-amber-600 bg-amber-50 dark:bg-amber-950/20 dark:text-amber-450 border-amber-250/50 dark:border-amber-850/30"
              )}>
                <ShieldCheck className="h-3 w-3 text-emerald-500 shrink-0" />
                {businessPartner.verificationStatus === 'Approved' ? 'GST Verified' : `${businessPartner.verificationStatus} Partner`}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-450 px-2 py-0.5 rounded-full border border-emerald-100/50 dark:border-emerald-950/30">
                <ShieldCheck className="h-3 w-3 text-emerald-500 shrink-0" />
                Verified User
              </span>
            )}
          </div>
        </div>

        <Link href={userType === 'customer' ? '/customer/settings' : '/business/settings'} onClick={onClose} className="w-full">
          <button className="w-full h-10 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-700 dark:text-gray-200 text-xs font-extrabold cursor-pointer active:scale-98 transition-all">
            View Profile Settings
          </button>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
        
        {/* 2. QUICK ACTIONS DASHBOARD SHORTCUTS GRID */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
            Dashboard Shortcuts
          </span>
          <div className="grid grid-cols-3 gap-2.5">
            {shortcuts.map((card, idx) => {
              const ActionButton = (
                <button
                  className="w-full flex flex-col items-center justify-center p-3 rounded-2xl border border-gray-100 hover:border-gray-200 dark:border-gray-850 dark:hover:border-gray-800 hover:shadow-xs active:scale-95 transition-all duration-200 text-center gap-1.5 cursor-pointer bg-white dark:bg-[#0c101d] group"
                >
                  <span className={cn('h-8 w-8 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shrink-0', card.color)}>
                    <card.icon className="h-4 w-4" />
                  </span>
                  <span className="text-[10px] font-bold text-gray-650 dark:text-gray-300 leading-normal block group-hover:text-blue-600 transition-colors">
                    {card.name}
                  </span>
                </button>
              );

              return card.href ? (
                <Link key={idx} href={card.href} onClick={onClose} className="block w-full">
                  {ActionButton}
                </Link>
              ) : (
                <div key={idx} onClick={card.onClick} className="block w-full">
                  {ActionButton}
                </div>
              );
            })}
          </div>
        </div>

        <hr className="border-gray-100 dark:border-gray-850" />

        {/* 3. ACCOUNT SECTION LINKS */}
        <div className="space-y-2">
          <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
            Account Section
          </span>
          
          <div className="grid grid-cols-1 gap-1">
            <Link href={userType === 'customer' ? '/customer/settings' : '/business/settings'} onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
              <span className="flex items-center gap-2.5">
                <User className="h-4 w-4 text-gray-400" />
                My Profile
              </span>
            </Link>

            {userType === 'customer' ? (
              <>
                <Link href="/customer/bookings" onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
                  <span className="flex items-center gap-2.5">
                    <CalendarCheck className="h-4 w-4 text-gray-400" />
                    My Bookings
                  </span>
                </Link>

                <Link href="/customer/settings?tab=payments" onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
                  <span className="flex items-center gap-2.5">
                    <CreditCard className="h-4 w-4 text-gray-400" />
                    Payment Methods
                  </span>
                </Link>

                <Link href="/customer/settings?tab=addresses" onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
                  <span className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    Saved Addresses
                  </span>
                </Link>
              </>
            ) : (
              <>
                <Link href="/business/inventory" onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
                  <span className="flex items-center gap-2.5">
                    <ClipboardList className="h-4 w-4 text-gray-400" />
                    Inventory Catalog
                  </span>
                </Link>

                <Link href="/business/booking-requests" onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
                  <span className="flex items-center gap-2.5">
                    <Sliders className="h-4 w-4 text-gray-400" />
                    Booking Requests
                  </span>
                </Link>
              </>
            )}
          </div>
        </div>

        <hr className="border-gray-100 dark:border-gray-855" />

        {/* 4. SETTINGS & PREFERENCES SECTION */}
        <div className="space-y-2">
          <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
            Settings & Preferences
          </span>
          <div className="grid grid-cols-1 gap-1">
            <Link href={userType === 'customer' ? '/customer/settings?tab=notifications' : '/business/settings?tab=notifications'} onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
              <span className="flex items-center gap-2.5">
                <Bell className="h-4 w-4 text-gray-400" />
                Notification Settings
              </span>
            </Link>

            <Link href={userType === 'customer' ? '/customer/settings?tab=security' : '/business/settings?tab=security'} onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
              <span className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 text-gray-400" />
                Security Settings
              </span>
            </Link>

            <Link href={userType === 'customer' ? '/customer/settings?tab=privacy' : '/business/settings?tab=privacy'} onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
              <span className="flex items-center gap-2.5">
                <Sliders className="h-4 w-4 text-gray-400" />
                Privacy Settings
              </span>
            </Link>
          </div>
        </div>

        <hr className="border-gray-155 dark:border-gray-855" />

        {/* 5. SUPPORT SECTION */}
        <div className="space-y-2">
          <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
            Support Section
          </span>
          <div className="grid grid-cols-1 gap-1">
            <Link href="/#faq" onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
              <span className="flex items-center gap-2.5">
                <HelpCircle className="h-4 w-4 text-gray-400" />
                Help Center
              </span>
            </Link>
            <Link href={userType === 'customer' ? '/customer/settings' : '/business/settings'} onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
              <span className="flex items-center gap-2.5">
                <LifeBuoy className="h-4 w-4 text-gray-400" />
                Contact Support
              </span>
            </Link>
            <Link href={userType === 'customer' ? '/customer/settings' : '/business/settings'} onClick={onClose} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 text-xs font-bold text-gray-655 dark:text-gray-300 transition-colors">
              <span className="flex items-center gap-2.5">
                <ShieldAlert className="h-4 w-4 text-gray-400" />
                Report Problem
              </span>
            </Link>
          </div>
        </div>

      </div>

      {/* 6. LOGOUT BOTTOM ROW */}
      <div className="p-3 border-t border-gray-100 dark:border-gray-850 bg-gray-50/50 dark:bg-[#070a14]/60">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 h-10 rounded-xl bg-red-50 hover:bg-red-100/60 dark:bg-red-950/15 dark:hover:bg-red-950/30 text-red-600 dark:text-red-400 text-xs font-extrabold active:scale-98 transition-all cursor-pointer"
        >
          <LogOut className="h-4 w-4 text-red-500 shrink-0" />
          <span>🚪 Logout</span>
        </button>
      </div>

    </div>
  );
}
