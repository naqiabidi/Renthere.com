'use client';

import React from 'react';
import { ChevronDown, LucideIcon } from 'lucide-react';

interface CategoryTriggerProps {
  value: string;
  onClick: () => void;
  isOpen: boolean;
  icon?: LucideIcon;
}

export function CategoryTrigger({ value, onClick, isOpen, icon: Icon }: CategoryTriggerProps) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
      className={`flex items-center justify-between w-full text-left px-3 py-2 bg-transparent border-0 outline-none cursor-pointer group`}
    >
      <div className="flex items-center gap-2.5">
        {Icon ? (
          <Icon className="h-5 w-5 text-blue-600 shrink-0" />
        ) : (
          <span className="text-lg text-blue-600 shrink-0">❄</span>
        )}
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider font-extrabold">Category</span>
          <span className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1">
            {value === 'All' ? 'All Categories' : value}
          </span>
        </div>
      </div>
      <ChevronDown
        className={`h-4.5 w-4.5 text-blue-600 shrink-0 transition-transform duration-350 group-hover:scale-110 ${
          isOpen ? 'rotate-180' : ''
        }`}
      />
    </button>
  );
}
