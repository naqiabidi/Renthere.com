'use client';

import React from 'react';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import { useDashboardStore } from '@/lib/store';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { sidebarOpen, setSidebarOpen } = useDashboardStore();

  return (
    <div className="flex h-[calc(100vh-4rem)] md:h-screen w-full bg-gray-50/50 dark:bg-[#030712] overflow-hidden transition-colors duration-250">
      
      {/* 1. SIDEBAR (Collapsible Drawer on Mobile, Fixed on Desktop) */}
      <DashboardSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      
      {/* 2. MAIN WORKSPACE CONTENT PANE */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <main className="flex-1 overflow-y-auto px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>

    </div>
  );
}
