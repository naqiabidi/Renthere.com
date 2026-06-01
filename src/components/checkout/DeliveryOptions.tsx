'use client';

import React from 'react';
import { Truck, Store, Wrench, Ban } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DeliveryOptionsProps {
  deliveryRequired: boolean;
  setDeliveryRequired: (required: boolean) => void;
  installationRequired: boolean;
  setInstallationRequired: (required: boolean) => void;
}

export default function DeliveryOptions({
  deliveryRequired,
  setDeliveryRequired,
  installationRequired,
  setInstallationRequired,
}: DeliveryOptionsProps) {
  return (
    <div className="space-y-6">
      
      {/* 1. Delivery Options */}
      <div className="space-y-3">
        <h4 className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
          Logistical Fulfillment
        </h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Delivery Card */}
          <div
            onClick={() => setDeliveryRequired(true)}
            className={cn(
              "p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 flex items-start gap-3 bg-white dark:bg-gray-900 select-none hover:border-gray-300 dark:hover:border-gray-700",
              deliveryRequired
                ? "border-blue-600 ring-2 ring-blue-500/10 dark:border-blue-500 bg-blue-500/[0.01]"
                : "border-gray-150 dark:border-gray-850"
            )}
          >
            <div className={cn(
              "h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition-colors",
              deliveryRequired ? "bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400" : "bg-gray-50 text-gray-450 dark:bg-gray-850"
            )}>
              <Truck className="h-5 w-5" />
            </div>
            
            <div className="space-y-0.5">
              <span className="text-xs font-black text-gray-850 dark:text-white uppercase tracking-wider block">
                Home Delivery
              </span>
              <span className="text-[10px] text-gray-400 block leading-normal">
                Convenient doorstep delivery.
              </span>
              <span className="text-[10px] text-blue-600 dark:text-blue-400 font-extrabold block pt-1 leading-none">
                + ₹250 Fulfillment Fee
              </span>
            </div>
          </div>

          {/* Pickup Card */}
          <div
            onClick={() => setDeliveryRequired(false)}
            className={cn(
              "p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 flex items-start gap-3 bg-white dark:bg-gray-900 select-none hover:border-gray-300 dark:hover:border-gray-700",
              !deliveryRequired
                ? "border-blue-600 ring-2 ring-blue-500/10 dark:border-blue-500 bg-blue-500/[0.01]"
                : "border-gray-150 dark:border-gray-855"
            )}
          >
            <div className={cn(
              "h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition-colors",
              !deliveryRequired ? "bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400" : "bg-gray-50 text-gray-450 dark:bg-gray-855"
            )}>
              <Store className="h-5 w-5" />
            </div>
            
            <div className="space-y-0.5">
              <span className="text-xs font-black text-gray-850 dark:text-white uppercase tracking-wider block">
                Self Pickup
              </span>
              <span className="text-[10px] text-gray-400 block leading-normal">
                Collect directly from lender.
              </span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold block pt-1 leading-none">
                FREE (₹0 Fee)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Installation Options */}
      <div className="space-y-3">
        <h4 className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
          Setup & Assembly
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Installation Card */}
          <div
            onClick={() => setInstallationRequired(true)}
            className={cn(
              "p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 flex items-start gap-3 bg-white dark:bg-gray-900 select-none hover:border-gray-300 dark:hover:border-gray-700",
              installationRequired
                ? "border-blue-600 ring-2 ring-blue-500/10 dark:border-blue-500 bg-blue-500/[0.01]"
                : "border-gray-150 dark:border-gray-850"
            )}
          >
            <div className={cn(
              "h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition-colors",
              installationRequired ? "bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400" : "bg-gray-50 text-gray-450 dark:bg-gray-850"
            )}>
              <Wrench className="h-5 w-5" />
            </div>

            <div className="space-y-0.5">
              <span className="text-xs font-black text-gray-855 dark:text-white uppercase tracking-wider block">
                Professional Setup
              </span>
              <span className="text-[10px] text-gray-400 block leading-normal">
                Assembly & testing on site.
              </span>
              <span className="text-[10px] text-blue-600 dark:text-blue-400 font-extrabold block pt-1 leading-none">
                + ₹150 Assembly Fee
              </span>
            </div>
          </div>

          {/* No Installation Card */}
          <div
            onClick={() => setInstallationRequired(false)}
            className={cn(
              "p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 flex items-start gap-3 bg-white dark:bg-gray-900 select-none hover:border-gray-300 dark:hover:border-gray-700",
              !installationRequired
                ? "border-blue-600 ring-2 ring-blue-500/10 dark:border-blue-500 bg-blue-500/[0.01]"
                : "border-gray-150 dark:border-gray-855"
            )}
          >
            <div className={cn(
              "h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition-colors",
              !installationRequired ? "bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400" : "bg-gray-50 text-gray-450 dark:bg-gray-855"
            )}>
              <Ban className="h-5 w-5" />
            </div>

            <div className="space-y-0.5">
              <span className="text-xs font-black text-gray-855 dark:text-white uppercase tracking-wider block">
                No Installation
              </span>
              <span className="text-[10px] text-gray-400 block leading-normal">
                Assemble the appliance yourself.
              </span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold block pt-1 leading-none">
                FREE (₹0 Fee)
              </span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
