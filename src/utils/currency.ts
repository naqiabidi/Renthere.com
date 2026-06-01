'use client';

import { useState, useEffect } from 'react';

/**
 * Detects regional currency details based on browser location indicators.
 */
export function getCurrencyDetails() {
  if (typeof window === 'undefined') {
    return { locale: 'en-US', currency: 'USD', symbol: '$', rate: 1 };
  }
  
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const isIndia = tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta' || navigator.language === 'en-IN' || navigator.language === 'hi-IN';
    
    if (isIndia) {
      // Scale USD prices dynamically to look natural in Indian Rupees (1 USD ≈ 80 INR)
      return { locale: 'en-IN', currency: 'INR', symbol: '₹', rate: 80 };
    }
  } catch {
    // Fallback
  }
  
  return { locale: 'en-US', currency: 'USD', symbol: '$', rate: 1 };
}

/**
 * Hydration-safe React hook to format currency dynamically based on region.
 */
export function useFormattedPrice(amount: number) {
  const [formatted, setFormatted] = useState(`$${amount}`);

  useEffect(() => {
    const { locale, currency, rate } = getCurrencyDetails();
    const converted = amount * rate;
    const result = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    }).format(converted);
    
    const timer = setTimeout(() => {
      setFormatted(result);
    }, 0);
    return () => clearTimeout(timer);
  }, [amount]);

  return formatted;
}
