'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Facebook, Instagram, Linkedin, Globe } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/auth')) {
    return null;
  }
  return (
    <footer className="bg-white border-t border-gray-150 dark:bg-gray-950 dark:border-gray-900 mt-auto">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo & Intro column */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 font-black text-white text-lg">
                R
              </span>
              <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                Renting<span className="text-blue-600">.com</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 max-w-xs">
              Empowering people to rent high-quality household appliances peer-to-peer. Save money, reduce waste, and earn passive income.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-600 transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-700 transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="#" className="text-sm text-gray-550 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-550 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-550 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="#" className="text-sm text-gray-550 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-sm text-gray-550 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="#" className="text-sm text-gray-550 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-550 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider and bottom rights */}
        <div className="mt-12 pt-8 border-t border-gray-150 dark:border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-450 dark:text-gray-500 text-center sm:text-left">
            &copy; 2026 Renting.com. All rights reserved. Peer-to-peer rental network.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <Globe className="h-3.5 w-3.5" />
            <span>English (US)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
