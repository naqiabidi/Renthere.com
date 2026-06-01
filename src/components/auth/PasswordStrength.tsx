'use client';

import React from 'react';
import { Check, Dot } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PasswordStrengthProps {
  password?: string;
}

export default function PasswordStrength({ password = '' }: PasswordStrengthProps) {
  const criteria = [
    {
      label: 'Minimum 8 Characters',
      met: password.length >= 8,
    },
    {
      label: 'One Uppercase Letter',
      met: /[A-Z]/.test(password),
    },
    {
      label: 'One Number',
      met: /[0-9]/.test(password),
    },
    {
      label: 'One Special Character',
      met: /[^A-Za-z0-9]/.test(password),
    },
  ];

  return (
    <div className="space-y-2.5 p-3.5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-850/50 transition-all duration-200">
      <span className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
        Password Requirements
      </span>
      
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
        {criteria.map((item, idx) => (
          <li
            key={idx}
            className={cn(
              'flex items-center gap-1.5 font-medium transition-colors duration-250',
              item.met
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-gray-400 dark:text-gray-500'
            )}
          >
            {item.met ? (
              <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 animate-in zoom-in duration-200">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
            ) : (
              <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border border-gray-300 dark:border-gray-700 bg-transparent text-gray-350 dark:text-gray-650">
                <Dot className="h-3.5 w-3.5 stroke-[4]" />
              </span>
            )}
            <span className="truncate">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
