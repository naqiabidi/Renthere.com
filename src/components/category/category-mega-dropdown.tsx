'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CategorySidebar } from './category-sidebar';
import { CategoryGrid } from './category-grid';
import { LucideIcon } from 'lucide-react';

interface CategoryData {
  name: string;
  count: string;
  price: number;
  image: string;
  icon: LucideIcon;
}

interface CategoryMegaDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  activeCategory: string;
  onSelect: (category: string) => void;
  categories: CategoryData[];
}

export function CategoryMegaDropdown({
  isOpen,
  onClose,
  activeCategory,
  onSelect,
  categories,
}: CategoryMegaDropdownProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop for click out */}
          <div
            className="fixed inset-0 z-40 bg-transparent"
            onClick={onClose}
          />
          
          {/* Mega Dropdown Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-4 z-50 w-[950px] bg-white/90 dark:bg-gray-950/90 backdrop-blur-xl border border-gray-150 dark:border-gray-800 rounded-[24px] shadow-2xl p-6 flex gap-8 overflow-hidden select-none"
          >
            {/* Left Sidebar navigation (35%) */}
            <div className="w-[32%] shrink-0 pr-4 border-r border-gray-100 dark:border-gray-850">
              <CategorySidebar
                categories={categories}
                activeCategory={activeCategory}
                onSelect={(cat) => {
                  onSelect(cat);
                  onClose();
                }}
                onViewAll={() => {
                  onSelect('All');
                  onClose();
                }}
              />
            </div>

            {/* Right content grids (65%) */}
            <div className="flex-1 space-y-4">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs uppercase tracking-wider text-gray-400 font-bold">
                  Featured Category Units
                </label>
                <span className="text-[10px] text-gray-405 text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full font-bold">
                  Click to Filter Instantly
                </span>
              </div>
              <CategoryGrid
                categories={categories}
                onSelect={(cat) => {
                  onSelect(cat);
                  onClose();
                }}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
