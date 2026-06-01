'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Menu, X } from 'lucide-react';
import AuthenticatedNavbar from './AuthenticatedNavbar';
import GuestNavbar from './GuestNavbar';
import MobileUserMenu from './MobileUserMenu';
import UserAvatar from './UserAvatar';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Browse Appliances', href: '/browse' },
    { name: 'Categories', href: '/#categories' },
    { name: 'How It Works', href: '/#how-it-works' },
  ];

  // Do not render global navbar inside full-screen authentication routes
  if (pathname?.startsWith('/auth')) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-150 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        
        {/* LOGO LINK */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-black text-white text-xl transition-all duration-300 group-hover:scale-105 shadow-md shadow-blue-500/20">
            R
          </span>
          <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white transition-all group-hover:text-blue-600">
            Renting<span className="text-blue-600">.com</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-blue-600 ${
                pathname === link.href ? 'text-blue-600' : 'text-gray-650 dark:text-gray-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* DESKTOP ACTION CONTROLS (Authenticated vs Guest) */}
        <div className="hidden md:flex items-center gap-4">
          {status === 'loading' ? (
            // Shimmering session placeholder
            <div className="animate-pulse bg-gray-200 dark:bg-gray-800 h-9.5 w-24 rounded-xl shrink-0"></div>
          ) : session ? (
            <AuthenticatedNavbar user={session.user} />
          ) : (
            <GuestNavbar />
          )}
        </div>

        {/* MOBILE CONTROLS */}
        <div className="flex md:hidden items-center gap-3 shrink-0">
          
          {/* ☰ Hamburger Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-transparent text-gray-600 dark:border-gray-800 dark:text-gray-300 active:scale-95 transition-all cursor-pointer"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Initials / Profile avatar display when logged in */}
          {session?.user && (
            <Link href="/dashboard" onClick={() => setIsOpen(false)}>
              <UserAvatar
                name={session.user.name}
                image={session.user.image}
                size="sm"
                className="ring-2 ring-blue-500/10 active:scale-95 transition-all shrink-0"
              />
            </Link>
          )}

        </div>

      </div>

      {/* MOBILE DRAWER MENU */}
      {isOpen && (
        <div className="border-t border-gray-150 bg-white px-4 py-6 dark:border-gray-800 dark:bg-gray-950 md:hidden space-y-4 shadow-inner animate-in slide-in-from-top duration-250">
          {session ? (
            <MobileUserMenu user={session.user} onClose={() => setIsOpen(false)} />
          ) : (
            <>
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-base font-semibold px-2 py-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 ${
                      pathname === link.href ? 'text-blue-600' : 'text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              <hr className="border-gray-100 dark:border-gray-900" />
              <div className="flex flex-col gap-3">
                <Link href="/auth/login" onClick={() => setIsOpen(false)} className="w-full">
                  <button className="w-full flex items-center justify-center font-semibold rounded-xl border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-750 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 h-9.5 text-xs cursor-pointer">
                    Login
                  </button>
                </Link>
                <Link href="/auth/register" onClick={() => setIsOpen(false)} className="w-full">
                  <button className="w-full flex items-center justify-center font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 h-9.5 text-xs shadow-sm cursor-pointer">
                    Sign Up
                  </button>
                </Link>
              </div>
            </>
          )}
        </div>
      )}

    </header>
  );
}
