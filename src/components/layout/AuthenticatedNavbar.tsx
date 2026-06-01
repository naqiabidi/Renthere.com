'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import NotificationDropdown from './NotificationDropdown';
import ProfileDropdown from './ProfileDropdown';
import UserAvatar from './UserAvatar';

interface AuthenticatedNavbarProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export default function AuthenticatedNavbar({ user }: AuthenticatedNavbarProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const { setWishlistOpen, wishlistCount, userType } = useDashboardStore();

  return (
    <div className="flex items-center gap-4 relative">
      
      {/* 1. WISHLIST DRAWER TRIGGER WITH DYNAMIC BADGE COUNT */}
      {userType === 'customer' && (
        <button
          onClick={() => setWishlistOpen(true)}
          className="relative flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-950 dark:text-gray-300 dark:hover:text-white transition-colors cursor-pointer select-none active:scale-95"
          title="My Wishlist Drawer"
        >
          <Heart className="h-4.5 w-4.5" />
          {wishlistCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 px-1 items-center justify-center rounded-full bg-rose-500 text-white text-[9px] font-black border-2 border-white dark:border-gray-950 shadow-sm shadow-rose-500/20 animate-in zoom-in duration-200">
              {wishlistCount}
            </span>
          )}
        </button>
      )}

      {/* 2. NOTIFICATIONS BELL DROPDOWN */}
      <NotificationDropdown />

      {/* 3. USER PROFILE AVATAR WITH DROPDOWN */}
      <div className="relative">
        <button
          onClick={() => setProfileOpen(!profileOpen)}
          className="flex items-center rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-950 transition-all select-none cursor-pointer active:scale-95"
          title="Account Menu"
        >
          <UserAvatar name={user.name} image={user.image} size="sm" className="ring-2 ring-transparent hover:ring-blue-500/30 transition-all" />
        </button>

        {/* Account popup drawer */}
        <ProfileDropdown
          user={user}
          isOpen={profileOpen}
          onClose={() => setProfileOpen(false)}
        />
      </div>

    </div>
  );
}
