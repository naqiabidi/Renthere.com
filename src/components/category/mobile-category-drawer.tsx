'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LucideIcon } from 'lucide-react';
import { CategorySearch } from './category-search';

interface CategoryData {
  name: string;
  count: string;
  price: number;
  image: string;
  icon: LucideIcon;
}

interface MobileCategoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeCategory: string;
  onSelect: (category: string) => void;
  categories: CategoryData[];
}

export function MobileCategoryDrawer({
  isOpen,
  onClose,
  activeCategory,
  onSelect,
  categories,
}: MobileCategoryDrawerProps) {
  const [searchVal, setSearchVal] = useState('');

  const filtered = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchVal.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black backdrop-blur-sm lg:hidden"
          />

          {/* Bottom Sheet Body */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-950 rounded-t-[2.5rem] p-6 max-h-[85vh] overflow-y-auto space-y-6 flex flex-col justify-between border-t border-gray-150 dark:border-gray-800 shadow-2xl lg:hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-850">
              <div>
                <h3 className="font-extrabold text-lg">Browse Categories</h3>
                <p className="text-xs text-gray-405 font-medium mt-0.5">Select a category to filter listings</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-xl transition-colors cursor-pointer"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            {/* Search filter input */}
            <div className="px-1">
              <CategorySearch value={searchVal} onChange={setSearchVal} />
            </div>

            {/* Scrollable touchable categories list */}
            <div className="space-y-2 overflow-y-auto max-h-[45vh] pr-1 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
              
              {/* All Categories Option */}
              <button
                onClick={() => {
                  onSelect('All');
                  onClose();
                }}
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all font-bold text-base cursor-pointer text-left ${
                  activeCategory === 'All'
                    ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                    : 'bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-850 text-gray-700 dark:text-gray-200'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl">⭐</span>
                  <span>All Categories</span>
                </span>
                <span className="text-xs font-bold text-gray-400">All</span>
              </button>

              {filtered.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.name;

                return (
                  <button
                    key={cat.name}
                    onClick={() => {
                      onSelect(cat.name);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all font-bold text-base cursor-pointer text-left ${
                      isActive
                        ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                        : 'bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-850 text-gray-700 dark:text-gray-200'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400'}`} />
                      <span>{cat.name}</span>
                    </span>
                    <span className="text-xs font-bold text-gray-400">{cat.count}</span>
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <div className="text-center py-8 text-gray-400 font-semibold text-sm">
                  No matching categories found
                </div>
              )}
            </div>

            {/* Bottom Actions footer */}
            <div className="pt-4 border-t border-gray-100 dark:border-gray-850">
              <button
                onClick={onClose}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm text-center shadow-lg shadow-blue-500/10 cursor-pointer transition-all duration-200"
              >
                Close Drawer
              </button>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
