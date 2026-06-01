'use client';

import React, { useState, useEffect } from 'react';
import StatsCards from '@/components/dashboard/StatsCards';
import MyListings from '@/components/dashboard/MyListings';
import QuickActions from '@/components/dashboard/QuickActions';
import ProfileCompletion from '@/components/dashboard/ProfileCompletion';
import BookingRequests from '@/components/dashboard/BookingRequests';
import EarningsWidget from '@/components/dashboard/EarningsWidget';
import NotificationsPanel from '@/components/dashboard/NotificationsPanel';
import DashboardLoading from '@/components/dashboard/LoadingSkeletons';
import EnterpriseSimulator from '@/components/dashboard/EnterpriseSimulator';
import BusinessVerificationPortal from '@/components/dashboard/BusinessVerificationPortal';
import { useDashboardStore } from '@/lib/store';

export default function BusinessDashboardPage() {
  const { role, setRole, userType, setUserType, verificationStatus } = useDashboardStore();
  const [isLoading, setIsLoading] = useState(true);

  // Force business userType & owner role sync
  useEffect(() => {
    if (userType !== 'business') {
      setUserType('business');
    }
    if (role !== 'owner') {
      setRole('owner');
    }
  }, [userType, role, setUserType, setRole]);

  // Simulate premium dashboard loading sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <DashboardLoading />;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-gray-150 dark:border-gray-800 pb-5">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-gray-955 dark:text-white">
            Enterprise Operations Dashboard
          </h1>
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mt-1">
            Review incoming bookings, list new appliances, track revenues, and download financial statements.
          </p>
        </div>
      </div>

      {/* Floating Enterprise Sandbox Simulator */}
      <EnterpriseSimulator />

      {/* 2. Verification gating / dashboard unlock */}
      {verificationStatus !== 'Approved' ? (
        <BusinessVerificationPortal />
      ) : (
        <>
          <StatsCards role="owner" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column (Inventory Catalog summary) */}
            <div className="lg:col-span-8 space-y-8">
              <MyListings />
            </div>

            {/* Right Column (Earnings, Requests list, notifications) */}
            <div className="lg:col-span-4 space-y-8">
              <QuickActions />
              <ProfileCompletion />
              <BookingRequests />
              <EarningsWidget />
              <NotificationsPanel />
            </div>

          </div>
        </>
      )}

    </div>
  );
}
