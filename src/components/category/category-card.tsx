'use client';

import React from 'react';
import { useFormattedPrice } from '@/utils/currency';

interface CategoryCardProps {
  category: {
    name: string;
    count: string;
    price: number;
    image: string;
  };
  onClick: () => void;
}

export function CategoryCard({ category, onClick }: CategoryCardProps) {
  const formattedPrice = useFormattedPrice(category.price);

  return (
    <div
      onClick={onClick}
      className="group w-[180px] h-[220px] shrink-0 cursor-pointer rounded-2xl border border-gray-150 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-350 flex flex-col justify-between"
    >
      {/* Visual Container */}
      <div className="h-[110px] w-full overflow-hidden bg-gray-50 dark:bg-gray-850 relative">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Info Content */}
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h4 className="font-extrabold text-sm text-gray-900 dark:text-white line-clamp-1 group-hover:text-blue-600 transition-colors">
            {category.name}
          </h4>
          <p className="text-[10px] text-gray-400 font-medium mt-0.5">
            {category.count} available
          </p>
        </div>

        <div className="pt-2 border-t border-gray-50 dark:border-gray-850 flex items-center justify-between">
          <span className="text-[10px] text-gray-450 dark:text-gray-500 font-bold uppercase tracking-wider">
            From
          </span>
          <span className="text-xs font-black text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform duration-350">
            {formattedPrice}/day
          </span>
        </div>
      </div>
    </div>
  );
}
