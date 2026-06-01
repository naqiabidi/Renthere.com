'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Plus, X, HelpCircle, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DetailsData {
  category: string;
  title: string;
  brand: string;
  modelNumber?: string;
  condition: string;
  description: string;
  features: string[];
}

interface ApplianceDetailsFormProps {
  data: Partial<DetailsData>;
  onChange: (updates: Partial<DetailsData>) => void;
  onNext: () => void;
  onSaveDraft: () => void;
}

const CATEGORIES = [
  'Air Conditioner',
  'Refrigerator',
  'Washing Machine',
  'Television',
  'Cooler',
  'Microwave',
  'Water Purifier',
  'Generator',
];

const CONDITIONS = [
  { value: 'New', label: 'New', desc: 'Brand new, never used, original box with seal.' },
  { value: 'Like New', label: 'Like New', desc: 'Minimal usage, zero scratches, flawless shape.' },
  { value: 'Good', label: 'Good', desc: 'Mild cosmetic wear, runs flawlessly, well-maintained.' },
  { value: 'Fair', label: 'Fair', desc: 'Visible cosmetic wear, works perfectly, affordable.' },
];

const FEATURE_RECOMMENDATIONS = [
  'Inverter Technology',
  '5 Star Rated',
  'Remote Included',
  'Low Power Consumption',
  'Smart App Control',
  'Anti-Bacterial Filter',
  'Silent Operation',
  'Fast Cooling',
  'Touch Controls',
];

export default function ApplianceDetailsForm({
  data,
  onChange,
  onNext,
  onSaveDraft,
}: ApplianceDetailsFormProps) {
  const [category, setCategory] = useState(data.category || '');
  const [title, setTitle] = useState(data.title || '');
  const [brand, setBrand] = useState(data.brand || '');
  const [modelNumber, setModelNumber] = useState(data.modelNumber || '');
  const [condition, setCondition] = useState(data.condition || 'Good');
  const [description, setDescription] = useState(data.description || '');
  const [features, setFeatures] = useState<string[]>(data.features || []);
  const [featureInput, setFeatureInput] = useState('');
  
  // Validation state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Sync state upward when components change
  useEffect(() => {
    onChange({
      category,
      title,
      brand,
      modelNumber,
      condition,
      description,
      features,
    });
  }, [category, title, brand, modelNumber, condition, description, features]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!category) newErrors.category = 'Please choose a category.';
    if (!title.trim()) newErrors.title = 'Appliance name is required.';
    if (title.length < 5) newErrors.title = 'Title must be at least 5 characters.';
    if (!brand.trim()) newErrors.brand = 'Brand name is required.';
    if (!description.trim()) {
      newErrors.description = 'Description is required.';
    } else if (description.length < 100) {
      newErrors.description = `Must be at least 100 characters. Enter ${100 - description.length} more characters.`;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onNext();
    } else {
      // Mark all as touched to trigger inline error layouts
      setTouched({
        category: true,
        title: true,
        brand: true,
        description: true,
      });
    }
  };

  const addFeatureTag = (tag: string) => {
    const trimmed = tag.trim();
    if (trimmed && !features.includes(trimmed)) {
      setFeatures([...features, trimmed]);
    }
    setFeatureInput('');
  };

  const removeFeatureTag = (indexToRemove: number) => {
    setFeatures(features.filter((_, idx) => idx !== indexToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addFeatureTag(featureInput);
    }
  };

  return (
    <form onSubmit={handleNextClick} className="space-y-6">
      
      {/* 1. Category */}
      <div className="space-y-2">
        <label className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-1">
          <Layers className="h-4 w-4 text-blue-500 shrink-0" />
          <span>Category</span>
          <span className="text-red-500">*</span>
        </label>
        
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setTouched({ ...touched, category: true });
          }}
          className={cn(
            "w-full h-11 px-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-250 dark:border-gray-800 text-gray-800 dark:text-gray-200 text-sm font-bold focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all cursor-pointer",
            errors.category && touched.category && "border-red-500 focus:border-red-500 focus:ring-red-500/10"
          )}
        >
          <option value="" disabled>Choose Appliance Category</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        
        {errors.category && touched.category && (
          <p className="text-[11px] text-red-500 font-extrabold select-none">{errors.category}</p>
        )}
      </div>

      {/* 2. Title & Brand Grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        
        {/* Name */}
        <div className="space-y-2">
          <label className="text-sm font-extrabold text-gray-900 dark:text-white">
            Appliance Listing Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. LG 1.5 Ton Inverter Split AC"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setTouched({ ...touched, title: true });
            }}
            className={cn(
              "w-full h-11 px-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-250 dark:border-gray-800 text-gray-800 dark:text-gray-200 text-sm font-bold focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all",
              errors.title && touched.title && "border-red-500 focus:border-red-500 focus:ring-red-500/10"
            )}
          />
          {errors.title && touched.title && (
            <p className="text-[11px] text-red-500 font-extrabold select-none">{errors.title}</p>
          )}
        </div>

        {/* Brand */}
        <div className="space-y-2">
          <label className="text-sm font-extrabold text-gray-900 dark:text-white">
            Brand <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. LG, Samsung, Whirlpool"
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              setTouched({ ...touched, brand: true });
            }}
            className={cn(
              "w-full h-11 px-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-250 dark:border-gray-800 text-gray-800 dark:text-gray-200 text-sm font-bold focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all",
              errors.brand && touched.brand && "border-red-500 focus:border-red-500 focus:ring-red-500/10"
            )}
          />
          {errors.brand && touched.brand && (
            <p className="text-[11px] text-red-500 font-extrabold select-none">{errors.brand}</p>
          )}
        </div>

      </div>

      {/* 3. Model Number (Optional) */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-sm font-extrabold text-gray-900 dark:text-white">
            Model Number <span className="text-gray-400 font-normal">(Optional)</span>
          </label>
          <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
            <HelpCircle className="h-3.5 w-3.5" />
            Helps verify specifications
          </span>
        </div>
        <input
          type="text"
          placeholder="e.g. MS-Q18YNZA"
          value={modelNumber}
          onChange={(e) => setModelNumber(e.target.value)}
          className="w-full h-11 px-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-250 dark:border-gray-800 text-gray-850 dark:text-gray-200 text-sm font-bold focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
        />
      </div>

      {/* 4. Condition radio grids */}
      <div className="space-y-2">
        <label className="text-sm font-extrabold text-gray-900 dark:text-white block">
          Appliance Condition <span className="text-red-500">*</span>
        </label>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CONDITIONS.map((cond) => {
            const isSelected = condition === cond.value;
            return (
              <label
                key={cond.value}
                onClick={() => setCondition(cond.value)}
                className={cn(
                  "p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 flex flex-col justify-between hover:border-gray-300 dark:hover:border-gray-700 bg-white dark:bg-gray-900",
                  isSelected
                    ? "border-blue-600 ring-2 ring-blue-500/10 dark:border-blue-500 bg-blue-500/[0.02]"
                    : "border-gray-150 dark:border-gray-850"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">
                    {cond.label}
                  </span>
                  
                  {/* Custom Radio check */}
                  <div className={cn(
                    "h-4 w-4 rounded-full border flex items-center justify-center shrink-0 transition-all",
                    isSelected ? "border-blue-600 bg-blue-600" : "border-gray-300"
                  )}>
                    {isSelected && <div className="h-1.5 w-1.5 rounded-full bg-white animate-in zoom-in duration-200" />}
                  </div>
                </div>
                
                <p className="text-[11px] text-gray-450 dark:text-gray-400 mt-2 font-medium leading-relaxed">
                  {cond.desc}
                </p>
              </label>
            );
          })}
        </div>
      </div>

      {/* 5. Description character limit */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-sm font-extrabold text-gray-900 dark:text-white">
            Appliance Description <span className="text-red-500">*</span>
          </label>
          
          <span className={cn(
            "text-[10px] font-black tracking-wider uppercase",
            description.length >= 100 ? "text-emerald-600" : "text-gray-400"
          )}>
            {description.length} / 100 min characters
          </span>
        </div>
        
        <textarea
          rows={4}
          placeholder="Describe features, usage frequency, cooling speed, energy efficiency details, or key benefits for tenants..."
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            setTouched({ ...touched, description: true });
          }}
          className={cn(
            "w-full p-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-250 dark:border-gray-800 text-gray-800 dark:text-gray-200 text-sm font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all resize-none leading-relaxed",
            errors.description && touched.description && "border-red-500 focus:border-red-500 focus:ring-red-500/10"
          )}
        />
        
        {errors.description && touched.description && (
          <p className="text-[11px] text-red-500 font-extrabold select-none leading-none">{errors.description}</p>
        )}
      </div>

      {/* 6. Tag Feature input */}
      <div className="space-y-3">
        <label className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-1.5">
          <Sparkles className="h-4 w-4 text-blue-500 shrink-0" />
          <span>Special Features & Highlights</span>
        </label>
        
        {/* Custom chip container */}
        <div className="flex flex-wrap gap-2 min-h-11 p-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-950/20 items-center">
          {features.map((feat, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/25 px-2.5 py-1 rounded-lg border border-blue-100/50 dark:border-blue-950/30 animate-in zoom-in duration-150"
            >
              <span>{feat}</span>
              <button
                type="button"
                onClick={() => removeFeatureTag(idx)}
                className="hover:text-red-500 transition-colors p-0.5 rounded cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
          
          <input
            type="text"
            placeholder={features.length === 0 ? "Type feature and press Enter (e.g. Remote Included)" : "Add more..."}
            value={featureInput}
            onChange={(e) => setFeatureInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none text-xs font-semibold outline-none focus:ring-0 text-gray-800 dark:text-gray-200 px-2 min-w-[120px]"
          />
          
          {featureInput.trim() && (
            <button
              type="button"
              onClick={() => addFeatureTag(featureInput)}
              className="h-7 w-7 rounded-lg bg-blue-600 text-white flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Dynamic chip recommend helper clickers */}
        <div className="space-y-1.5">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-black block">
            Click Recommendations to add:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {FEATURE_RECOMMENDATIONS.map((rec) => {
              const isAdded = features.includes(rec);
              return (
                <button
                  type="button"
                  key={rec}
                  onClick={() => !isAdded && addFeatureTag(rec)}
                  disabled={isAdded}
                  className={cn(
                    "text-[10px] font-extrabold px-2.5 py-1 rounded-full border transition-all cursor-pointer",
                    isAdded
                      ? "bg-gray-100 dark:bg-gray-850 text-gray-400 dark:text-gray-600 border-gray-200/50 dark:border-gray-800 cursor-default"
                      : "bg-white hover:bg-gray-50 border-gray-200 dark:border-gray-800 dark:bg-gray-900 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white dark:hover:border-gray-700"
                  )}
                >
                  + {rec}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Button controls */}
      <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onSaveDraft}
          className="h-11 px-5 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all"
        >
          📁 Save Draft
        </button>

        <button
          type="submit"
          className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/10 cursor-pointer active:scale-98 transition-all flex items-center gap-1.5"
        >
          <span>Continue</span>
          <span>→</span>
        </button>
      </div>

    </form>
  );
}
