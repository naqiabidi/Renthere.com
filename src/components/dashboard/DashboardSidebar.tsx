'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  LayoutDashboard,
  CalendarCheck,
  ClipboardList,
  Heart,
  Bell,
  User,
  Settings,
  LogOut,
  X,
  Inbox,
  FileText,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDashboardStore } from '@/lib/store';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
}

export default function DashboardSidebar({ isOpen, onClose, className }: SidebarProps) {
  const pathname = usePathname();
  const { userType, setWishlistOpen } = useDashboardStore();

  const menuItems = userType === 'customer' 
    ? [
        { name: 'Customer Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'My Bookings', href: '/dashboard/bookings', icon: CalendarCheck },
        { name: 'Wishlist', onClick: () => { setWishlistOpen(true); if (onClose) onClose(); }, icon: Heart },
        { name: 'Notifications', href: '/dashboard#notifications', icon: Bell },
      ]
    : [
        { name: 'Enterprise Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Inventory Management', href: '/dashboard/listings', icon: ClipboardList },
        { name: 'Booking Requests', href: '/dashboard/booking-requests', icon: Inbox },
        { name: 'Rental Analytics', href: '/dashboard/booking-requests', icon: LayoutDashboard },
        { name: 'Revenue Reports', href: '/dashboard/booking-requests', icon: FileText },
        { name: 'Business Settings', href: '/settings', icon: Settings },
      ];

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/' });
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-150 dark:border-gray-800">
      
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100 dark:border-gray-850">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-black text-white text-lg transition-transform group-hover:scale-105">
            R
          </span>
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            Renting<span className="text-blue-600">.com</span>
          </span>
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800 text-gray-500 hover:text-gray-950 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const isLink = 'href' in item && item.href;
          const isActive = isLink && pathname === item.href;
          
          const LinkWrapper = ({ children }: { children: React.ReactNode }) => {
            if ('onClick' in item && item.onClick) {
              return (
                <button
                  onClick={item.onClick}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold rounded-xl transition-all duration-200 active:scale-98 group cursor-pointer text-left',
                    'text-gray-650 hover:bg-gray-50 hover:text-gray-950 dark:text-gray-350 dark:hover:bg-gray-850/50 dark:hover:text-white'
                  )}
                >
                  {children}
                </button>
              );
            }
            return (
              <Link
                href={(item as any).href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 px-4 py-2.5 text-sm font-bold rounded-xl transition-all duration-200 active:scale-98 group',
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                    : 'text-gray-650 hover:bg-gray-50 hover:text-gray-950 dark:text-gray-350 dark:hover:bg-gray-850/50 dark:hover:text-white'
                )}
              >
                {children}
              </Link>
            );
          };

          return (
            <LinkWrapper key={item.name}>
              <item.icon className={cn(
                'h-4.5 w-4.5 shrink-0 transition-transform group-hover:scale-105',
                isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-200'
              )} />
              <span>{item.name}</span>
            </LinkWrapper>
          );
        })}
      </nav>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-850">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 active:scale-98 transition-all duration-200 cursor-pointer"
        >
          <LogOut className="h-4.5 w-4.5 shrink-0 text-red-500" />
          <span>Logout</span>
        </button>
      </div>

    </div>
  );

  return (
    <>
      {/* 1. DESKTOP VIEW SIDEBAR */}
      <aside className={cn('hidden md:block w-64 h-full shrink-0 sticky top-0', className)}>
        {navContent}
      </aside>

      {/* 2. MOBILE DRAWER SIDEBAR */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
          ></div>
          
          {/* Drawer content */}
          <aside className="relative flex flex-col w-64 max-w-xs h-full bg-white dark:bg-gray-900 shadow-2xl animate-in slide-in-from-left duration-300 z-10">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
