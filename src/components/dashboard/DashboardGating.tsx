'use client';

import React from 'react';
import { useDashboardStore } from '@/lib/store';
import BusinessVerificationPortal from './BusinessVerificationPortal';
import { ShieldAlert, ArrowLeft, Building2 } from 'lucide-react';
import Link from 'next/link';

interface DashboardGatingProps {
  children: React.ReactNode;
  allowedType?: 'customer' | 'business';
}

export default function DashboardGating({ children, allowedType = 'business' }: DashboardGatingProps) {
  const { userType, verificationStatus } = useDashboardStore();

  // 1. Gating for Business-only sections
  if (allowedType === 'business') {
    // If the active simulated account type is a Customer
    if (userType === 'customer') {
      return (
        <div className="min-h-[60vh] flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-xl text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="inline-flex h-16 w-16 rounded-2xl bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-500 items-center justify-center mb-2 shadow-md">
              <ShieldAlert className="h-8 w-8 animate-pulse" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-xl font-black text-gray-950 dark:text-white tracking-tight leading-none">
                Access Restricted
              </h2>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 border border-red-200/50 rounded-full text-[10px] font-extrabold uppercase tracking-wide">
                Business Accounts Only
              </div>
            </div>
            
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Standard Customer accounts are not authorized to upload appliances, list inventory, or access company operations dashboards.
            </p>

            <div className="pt-2 flex flex-col gap-3">
              <Link href="/dashboard" className="w-full">
                <button className="w-full flex items-center justify-center gap-2 h-11 text-xs font-bold bg-gray-100 hover:bg-gray-200/80 dark:bg-gray-850 dark:hover:bg-gray-800 text-gray-700 dark:text-white rounded-xl transition-all cursor-pointer">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Return to Customer Dashboard</span>
                </button>
              </Link>
              
              <div className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
                💡 Need to test partner dashboards? Toggle **Business Account** in the Sandbox Simulator!
              </div>
            </div>
          </div>
        </div>
      );
    }

    // If it is a Business, but verificationStatus is NOT approved, block access and render Verification Portal
    if (verificationStatus !== 'Approved') {
      return (
        <div className="space-y-6">
          {/* Header notification indicating block */}
          <div className="bg-amber-500/10 border border-amber-500/25 rounded-2xl p-4 flex items-center gap-3 text-left">
            <Building2 className="h-5 w-5 text-amber-500 shrink-0" />
            <div>
              <h5 className="font-extrabold text-xs text-amber-700 dark:text-amber-400 leading-none">
                Compliance Gating Active
              </h5>
              <p className="text-[10px] text-gray-505 dark:text-gray-400 font-medium mt-1 leading-normal">
                Your listings, inventory configurations, and booking queries are securely locked until your business profile status transitions to <strong>Approved</strong>.
              </p>
            </div>
          </div>

          <BusinessVerificationPortal />
        </div>
      );
    }
  }

  // 2. Gating for Customer-only sections
  if (allowedType === 'customer') {
    if (userType === 'business') {
      return (
        <div className="min-h-[60vh] flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-xl text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="inline-flex h-16 w-16 rounded-2xl bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 items-center justify-center mb-2 shadow-md">
              <ShieldAlert className="h-8 w-8" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-xl font-black text-gray-950 dark:text-white tracking-tight leading-none">
                Access Restricted
              </h2>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-450 border border-blue-200/50 rounded-full text-[10px] font-extrabold uppercase tracking-wide">
                Customer Accounts Only
              </div>
            </div>
            
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Business partner accounts are restricted from booking items directly or managing personal renter trip records.
            </p>

            <div className="pt-2 flex flex-col gap-3">
              <Link href="/dashboard" className="w-full">
                <button className="w-full flex items-center justify-center gap-2 h-11 text-xs font-bold bg-gray-100 hover:bg-gray-200/80 dark:bg-gray-850 dark:hover:bg-gray-800 text-gray-700 dark:text-white rounded-xl transition-all cursor-pointer">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Return to Enterprise Dashboard</span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      );
    }
  }

  // Bypass checks if criteria satisfied
  return <>{children}</>;
}
