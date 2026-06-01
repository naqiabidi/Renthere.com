'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Step {
  number: number;
  name: string;
  description: string;
}

interface ListingStepperProps {
  currentStep: number;
  steps: Step[];
  onStepClick: (stepNumber: number) => void;
  maxVisitedStep: number;
}

export default function ListingStepper({
  currentStep,
  steps,
  onStepClick,
  maxVisitedStep,
}: ListingStepperProps) {
  return (
    <div className="w-full">
      {/* Mobile progress tracker header */}
      <div className="md:hidden flex justify-between items-center mb-4">
        <span className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">
          Step {currentStep} of {steps.length}
        </span>
        <span className="text-sm font-black text-blue-600 dark:text-blue-400">
          {steps[currentStep - 1].name}
        </span>
      </div>
      
      {/* ProgressBar tracker */}
      <div className="md:hidden w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mb-6">
        <div 
          className="h-full bg-blue-600 transition-all duration-300 ease-out" 
          style={{ width: `${(currentStep / steps.length) * 100}%` }}
        />
      </div>

      {/* Desktop Stepper Timeline / Mobile Horizontal scroll list */}
      <div className="flex items-center justify-between gap-4 overflow-x-auto pb-4 md:pb-0 scrollbar-none snap-x snap-mandatory">
        {steps.map((step, idx) => {
          const isCompleted = step.number < currentStep;
          const isActive = step.number === currentStep;
          const isClickable = step.number <= maxVisitedStep + 1 && step.number !== currentStep;

          return (
            <React.Fragment key={step.number}>
              {/* Stepper Node */}
              <button
                onClick={() => isClickable && onStepClick(step.number)}
                disabled={!isClickable}
                className={cn(
                  "flex items-center gap-3 shrink-0 text-left snap-start outline-none transition-all duration-200 select-none group",
                  isClickable ? "cursor-pointer" : "cursor-default opacity-60"
                )}
              >
                {/* Visual Circle */}
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 font-black text-sm transition-all duration-300",
                    isCompleted
                      ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10"
                      : isActive
                      ? "border-blue-600 text-blue-600 ring-4 ring-blue-500/10 bg-white dark:bg-[#0c101d]"
                      : "border-gray-200 text-gray-400 bg-white dark:border-gray-800 dark:bg-[#0c101d]"
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5 stroke-[3px] animate-in zoom-in duration-200" />
                  ) : (
                    <span>{step.number}</span>
                  )}
                </div>

                {/* Step Metadata text */}
                <div className="hidden sm:block">
                  <span
                    className={cn(
                      "text-xs font-black uppercase tracking-widest leading-none block",
                      isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-400 dark:text-gray-500"
                    )}
                  >
                    Step {step.number}
                  </span>
                  <span
                    className={cn(
                      "text-sm font-extrabold tracking-tight block mt-0.5 transition-colors",
                      isActive
                        ? "text-gray-900 dark:text-white"
                        : isCompleted
                        ? "text-gray-650 dark:text-gray-300 group-hover:text-blue-600"
                        : "text-gray-450 dark:text-gray-500"
                    )}
                  >
                    {step.name}
                  </span>
                </div>
              </button>

              {/* Connecting Line (Only between nodes) */}
              {idx < steps.length - 1 && (
                <div
                  className={cn(
                    "hidden md:block flex-1 h-0.5 rounded-full transition-all duration-500",
                    isCompleted ? "bg-blue-600" : "bg-gray-150 dark:bg-gray-800"
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
