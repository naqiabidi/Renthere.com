'use client';

import React, { useState, useEffect } from 'react';
import StatsCards from '@/components/dashboard/StatsCards';
import RecentBookings from '@/components/dashboard/RecentBookings';
import QuickActions from '@/components/dashboard/QuickActions';
import NotificationsPanel from '@/components/dashboard/NotificationsPanel';
import WishlistPreview from '@/components/dashboard/WishlistPreview';
import ProfileCompletion from '@/components/dashboard/ProfileCompletion';
import DashboardLoading from '@/components/dashboard/LoadingSkeletons';
import EnterpriseSimulator from '@/components/dashboard/EnterpriseSimulator';
import { useDashboardStore } from '@/lib/store';

export default function CustomerDashboardPage() {
  const { role, setRole, userType, setUserType } = useDashboardStore();
  const [isLoading, setIsLoading] = useState(true);

  // Force customer role & userType sync
  useEffect(() => {
    if (userType !== 'customer') {
      setUserType('customer');
    }
    if (role !== 'renter') {
      setRole('renter');
    }
  }, [userType, role, setUserType, setRole]);

  // Simulate premium dashboard loading sequence to showcase skeletons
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
          <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
            Customer Dashboard
          </h1>
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mt-1">
            Access your bookings, track active rentals, and manage saved wishlists.
          </p>
        </div>
      </div>

      {/* Floating Enterprise Sandbox Simulator */}
      <EnterpriseSimulator />

      {/* Overview Stats Cards */}
      <StatsCards role="renter" />

      {/* Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (Main bookings activity list) */}
        <div className="lg:col-span-8 space-y-8">
          <RecentBookings />
        </div>

        {/* Right Column (Sidebar widgets) */}
        <div className="lg:col-span-4 space-y-8">
          <QuickActions />
          <ProfileCompletion />
          <WishlistPreview />
          <NotificationsPanel />
        </div>

      </div>

    </div>
  );
}
