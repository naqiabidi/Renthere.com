'use client';

import React from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import {
  LayoutDashboard,
  CalendarCheck,
  ClipboardList,
  Heart,
  Bell,
  Settings,
  LogOut,
  UserCheck,
} from 'lucide-react';
import UserAvatar from './UserAvatar';

interface MobileUserMenuProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
  onClose: () => void;
}

export default function MobileUserMenu({ user, onClose }: MobileUserMenuProps) {
  const handleLogout = async () => {
    onClose();
    await signOut({ callbackUrl: '/' });
  };

  const menuItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Bookings', href: '/dashboard/bookings', icon: CalendarCheck },
    { name: 'My Listings', href: '/dashboard/listings', icon: ClipboardList },
    { name: 'Wishlist', href: '/dashboard#wishlist-preview-section', icon: Heart },
    { name: 'Notifications', href: '/dashboard#notifications', icon: Bell },
    { name: 'Settings', href: '/dashboard#settings', icon: Settings },
  ];

  return (
    <div className="space-y-6 pt-4 text-left animate-in fade-in duration-300">
      
      {/* 1. Profile mini panel */}
      <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-850">
        <UserAvatar name={user.name} image={user.image} size="md" className="ring-2 ring-blue-500/10" />
        <div className="min-w-0">
          <h4 className="text-sm font-black text-gray-950 dark:text-white truncate">
            {user.name || 'Renting Member'}
          </h4>
          <p className="text-[11px] text-gray-500 dark:text-gray-450 truncate mt-0.5">
            {user.email || 'member@renting.com'}
          </p>
        </div>
      </div>

      <hr className="border-gray-100 dark:border-gray-900" />

      {/* 2. Menu Links */}
      <nav className="flex flex-col gap-1.5">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={onClose}
            className="flex items-center gap-3.5 px-3 py-2.5 text-sm font-extrabold text-gray-650 hover:bg-gray-50 hover:text-gray-950 dark:text-gray-350 dark:hover:bg-gray-900 dark:hover:text-white rounded-xl transition-all duration-200"
          >
            <item.icon className="h-4.5 w-4.5 text-gray-400 shrink-0" />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <hr className="border-gray-100 dark:border-gray-900" />

      {/* 3. Mobile Logout Button */}
      <button
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 h-10 rounded-xl border border-red-200 hover:bg-red-50 text-red-600 text-xs font-bold active:scale-98 transition-all duration-250 cursor-pointer"
      >
        <LogOut className="h-4 w-4 text-red-500 shrink-0" />
        <span>Logout</span>
      </button>

    </div>
  );
}
