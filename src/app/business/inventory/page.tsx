'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { PlusCircle, Layers, FileText } from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import MyListings from '@/components/dashboard/MyListings';
import DraftManager from '@/components/listing/DraftManager';
import { cn } from '@/lib/utils';
import DashboardGating from '@/components/dashboard/DashboardGating';

export default function BusinessInventoryPage() {
  const { listings, drafts, initializeStore } = useDashboardStore();
  const [activeTab, setActiveTab] = useState<'active' | 'drafts'>('active');

  // Initialize client store on mount
  useEffect(() => {
    initializeStore();
  }, [initializeStore]);

  return (
    <DashboardGating allowedType="business">
      <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Header Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-gray-905 dark:text-white">
            Inventory & Appliances Catalog
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5 dark:text-gray-455 leading-relaxed">
            Manage your corporate listings catalog, monitor customer demand, and update active hardware descriptions.
          </p>
        </div>
        
        <Link href="/business/add-appliance">
          <button className="flex items-center gap-1.5 h-11 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/10 active:scale-98 transition-all cursor-pointer select-none">
            <PlusCircle className="h-4.5 w-4.5" />
            <span>Add Rental Appliance</span>
          </button>
        </Link>
      </div>

      {/* 2. Custom Dual Navigation Tabs */}
      <div className="flex border-b border-gray-150 dark:border-gray-800 gap-6">
        {/* Active Tab */}
        <button
          onClick={() => setActiveTab('active')}
          className={cn(
            "pb-3.5 text-sm font-extrabold transition-all border-b-2 cursor-pointer relative flex items-center gap-1.5",
            activeTab === 'active'
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-450 hover:text-gray-955 dark:hover:text-white"
          )}
        >
          <Layers className="h-4.5 w-4.5 shrink-0" />
          <span>Active Inventory</span>
          
          {listings.length > 0 && (
            <span className={cn(
              "h-5 min-w-5 px-1 flex items-center justify-center text-[10px] font-black rounded-lg leading-none border shadow-xs transition-colors",
              activeTab === 'active'
                ? "bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-950/20 dark:border-blue-900"
                : "bg-gray-50 border-gray-200 text-gray-400 dark:bg-gray-850 dark:border-gray-800"
            )}>
              {listings.length}
            </span>
          )}
        </button>

        {/* Drafts Tab */}
        <button
          onClick={() => setActiveTab('drafts')}
          className={cn(
            "pb-3.5 text-sm font-extrabold transition-all border-b-2 cursor-pointer relative flex items-center gap-1.5",
            activeTab === 'drafts'
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-455 hover:text-gray-955 dark:hover:text-white"
          )}
        >
          <FileText className="h-4.5 w-4.5 shrink-0" />
          <span>Incomplete Drafts</span>
          
          {drafts.length > 0 && (
            <span className={cn(
              "h-5 min-w-5 px-1 flex items-center justify-center text-[10px] font-black rounded-lg leading-none border shadow-xs transition-colors animate-pulse",
              activeTab === 'drafts'
                ? "bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-950/20 dark:border-blue-900"
                : "bg-gray-50 border-gray-200 text-gray-400 dark:bg-gray-850 dark:border-gray-800"
            )}>
              {drafts.length}
            </span>
          )}
        </button>
      </div>

      {/* 3. Render Active Widget tabs */}
      <div className="space-y-4">
        {activeTab === 'active' ? (
          <MyListings />
        ) : (
          <DraftManager />
        )}
      </div>
      </div>
    </DashboardGating>
  );
}
