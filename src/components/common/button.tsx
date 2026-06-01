import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center rounded-xl font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-98',
          // Variants
          variant === 'primary' && 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-500/10',
          variant === 'secondary' && 'bg-gray-100 text-gray-900 hover:bg-gray-250 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700',
          variant === 'outline' && 'border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-750 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800',
          variant === 'ghost' && 'hover:bg-gray-100 hover:text-gray-900 text-gray-750 dark:hover:bg-gray-800 dark:text-gray-300 dark:hover:text-white',
          variant === 'link' && 'text-blue-600 underline-offset-4 hover:underline dark:text-blue-400 p-0',
          variant === 'destructive' && 'bg-red-600 text-white hover:bg-red-700 shadow-sm shadow-red-500/10',
          // Sizes
          size === 'sm' && 'h-9 px-4 text-xs',
          size === 'md' && 'h-11 px-5 text-sm',
          size === 'lg' && 'h-12 px-7 text-base rounded-2xl',
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="mr-2 h-4 w-4 animate-spin text-current"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Loading...
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
