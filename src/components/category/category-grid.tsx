'use client';

import React from 'react';
import { CategoryCard } from './category-card';

interface CategoryGridProps {
  categories: Array<{
    name: string;
    count: string;
    price: number;
    image: string;
  }>;
  onSelect: (name: string) => void;
}

export function CategoryGrid({ categories, onSelect }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 p-1.5 max-h-[460px] overflow-y-auto pr-3 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
      {categories.map((cat) => (
        <CategoryCard
          key={cat.name}
          category={cat}
          onClick={() => onSelect(cat.name)}
        />
      ))}
    </div>
  );
}
