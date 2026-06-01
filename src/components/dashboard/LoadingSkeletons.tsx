import React from 'react';

// Single glowing pulse block
function SkeletonPulse({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-gray-200 dark:bg-gray-800 rounded-xl ${className}`} />
  );
}

// 1. Shimmering Stats Cards
export function StatsSkeleton() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl border border-gray-150 p-6 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm space-y-4"
        >
          <div className="flex justify-between items-center">
            <SkeletonPulse className="h-4 w-24" />
            <SkeletonPulse className="h-9 w-9 rounded-xl" />
          </div>
          <SkeletonPulse className="h-8 w-16" />
        </div>
      ))}
    </div>
  );
}

// 2. Shimmering Grid Lists (For Bookings or Listings)
export function ListSkeleton() {
  return (
    <div className="space-y-4">
      <SkeletonPulse className="h-6 w-44 mb-6" />
      <div className="grid sm:grid-cols-2 gap-6">
        {[...Array(2)].map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-gray-150 p-6 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm flex items-center gap-4"
          >
            <SkeletonPulse className="h-16 w-16 rounded-xl shrink-0" />
            <div className="space-y-2.5 flex-1">
              <SkeletonPulse className="h-4.5 w-1/2" />
              <SkeletonPulse className="h-3 w-1/3" />
              <SkeletonPulse className="h-3 w-1/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 3. Shimmering Small Widgets (For Earnings, Notifications, Requests, etc.)
export function WidgetSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="rounded-2xl border border-gray-150 p-6 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm space-y-4">
      <SkeletonPulse className="h-5 w-32" />
      <div className="space-y-3 pt-2">
        {[...Array(rows)].map((_, idx) => (
          <div key={idx} className="flex gap-3 items-center">
            <SkeletonPulse className="h-8 w-8 rounded-full shrink-0" />
            <div className="space-y-1.5 flex-1">
              <SkeletonPulse className="h-3.5 w-3/4" />
              <SkeletonPulse className="h-2.5 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 4. Full Dashboard Loading View
export default function DashboardLoading() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gray-100 dark:border-gray-900 pb-6">
        <div className="space-y-2.5">
          <SkeletonPulse className="h-8 w-60" />
          <SkeletonPulse className="h-4 w-44" />
        </div>
        <div className="flex items-center gap-3">
          <SkeletonPulse className="h-10 w-10 rounded-full" />
          <SkeletonPulse className="h-10 w-10 rounded-full" />
        </div>
      </div>

      {/* Stats Skeleton */}
      <StatsSkeleton />

      {/* Layout grid columns */}
      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left main skeleton */}
        <div className="lg:col-span-8 space-y-8">
          <ListSkeleton />
          <ListSkeleton />
        </div>
        
        {/* Right side widgets skeleton */}
        <div className="lg:col-span-4 space-y-8">
          <WidgetSkeleton rows={2} />
          <WidgetSkeleton rows={4} />
        </div>
      </div>
    </div>
  );
}
