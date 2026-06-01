'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface UserAvatarProps {
  name?: string | null;
  image?: string | null;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function UserAvatar({ name, image, size = 'sm', className }: UserAvatarProps) {
  // Generate uppercase initials from name (e.g. "Rahul Sharma" -> "RS")
  const getInitials = (userName?: string | null) => {
    if (!userName) return 'U';
    const parts = userName.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const initials = getInitials(name);

  const sizeClasses = {
    sm: 'h-9 w-9 text-xs rounded-xl',
    md: 'h-10 w-10 text-sm rounded-xl',
    lg: 'h-12 w-12 text-base rounded-2xl',
  };

  if (image) {
    return (
      <div className={cn('relative overflow-hidden shrink-0 border border-gray-150 dark:border-gray-800', sizeClasses[size], className)}>
        <img
          src={image}
          alt={name || 'User Profile'}
          className="h-full w-full object-cover"
          onError={(e) => {
            // If image fails to load, force rendering initials avatar
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>
    );
  }

  // Initials Fallback (Vibrant startups gradient)
  return (
    <div
      className={cn(
        'flex items-center justify-center font-extrabold text-white bg-gradient-to-tr from-blue-500 to-indigo-600 shrink-0 select-none shadow-sm shadow-blue-500/10 border border-blue-400/20',
        sizeClasses[size],
        className
      )}
    >
      {initials}
    </div>
  );
}
