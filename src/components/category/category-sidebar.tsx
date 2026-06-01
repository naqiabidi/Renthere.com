'use client';

import React from 'react';
import { ArrowRight, LucideIcon } from 'lucide-react';

interface SidebarCategory {
  name: string;
  count: string;
  icon: LucideIcon;
}

interface CategorySidebarProps {
  categories: SidebarCategory[];
  activeCategory: string;
  onSelect: (name: string) => void;
  onViewAll: () => void;
}

export function CategorySidebar({
  categories,
  activeCategory,
  onSelect,
  onViewAll,
}: CategorySidebarProps) {
  return (
    <div className="flex flex-col justify-between h-full space-y-6">
      <div className="space-y-1 overflow-y-auto max-h-[400px] pr-2 scrollbar-thin scrollbar-thumb-gray-250 scrollbar-track-transparent">
        <label className="text-[10px] uppercase tracking-wider text-gray-450 dark:text-gray-500 font-extrabold px-3 mb-2 block">
          Appliance Categories
        </label>
        
        {/* All Categories Trigger Option */}
        <button
          onClick={() => onSelect('All')}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 text-left font-bold text-sm cursor-pointer group ${
            activeCategory === 'All'
              ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 scale-[1.02] border-l-4 border-blue-600 shadow-sm'
              : 'hover:bg-gray-50 text-gray-600 dark:hover:bg-gray-900 dark:text-gray-305'
          }`}
        >
          <span className="flex items-center gap-3">
            <span className="text-base group-hover:scale-110 transition-transform">⭐</span>
            <span>All Categories</span>
          </span>
          <span className="text-[10px] text-gray-400 font-bold bg-gray-100 dark:bg-gray-800 px-2.5 py-0.5 rounded-lg group-hover:bg-blue-600/10 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            All
          </span>
        </button>

        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.name;

          return (
            <button
              key={cat.name}
              onClick={() => onSelect(cat.name)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 text-left font-bold text-sm cursor-pointer group ${
                isActive
                  ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 scale-[1.02] border-l-4 border-blue-600 shadow-sm'
                  : 'hover:bg-gray-50 text-gray-650 dark:hover:bg-gray-900 dark:text-gray-300'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className={`h-4.5 w-4.5 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-450 group-hover:text-blue-600'
                }`} />
                <span className="line-clamp-1">{cat.name}</span>
              </span>
              <span className="text-[10px] text-gray-400 font-bold bg-gray-100 dark:bg-gray-800 px-2.5 py-0.5 rounded-lg group-hover:bg-blue-600/10 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <button
        onClick={(e) => {
          e.preventDefault();
          onViewAll();
        }}
        className="flex items-center gap-2 text-sm font-extrabold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 group cursor-pointer transition-colors pt-4 px-3 border-t border-gray-100 dark:border-gray-850"
      >
        <span>View All Categories</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5 duration-300" />
      </button>
    </div>
  );
}
