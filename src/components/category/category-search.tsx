'use client';

import React from 'react';
import { Search } from 'lucide-react';

interface CategorySearchProps {
  value: string;
  onChange: (val: string) => void;
}

export function CategorySearch({ value, onChange }: CategorySearchProps) {
  return (
    <div className="relative w-full">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-gray-400" />
      <input
        type="text"
        placeholder="Search categories..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-gray-50 border border-gray-200 dark:bg-gray-900 dark:border-gray-800 rounded-xl py-2.5 pl-10 pr-4 text-sm font-semibold placeholder:text-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
      />
    </div>
  );
}
