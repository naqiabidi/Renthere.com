'use client';

import React, { useState } from 'react';
import { MapPin, Plus, X, Home, Briefcase, Compass } from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface AddressSelectorProps {
  selectedAddress: string;
  setSelectedAddress: (address: string) => void;
}

export default function AddressSelector({
  selectedAddress,
  setSelectedAddress,
}: AddressSelectorProps) {
  const { addresses, addAddress } = useDashboardStore();
  const [modalOpen, setModalOpen] = useState(false);
  
  // New address form fields
  const [streetAddress, setStreetAddress] = useState('');
  const [area, setArea] = useState('');
  const [pincode, setPincode] = useState('');
  const [addressTag, setAddressTag] = useState<'Home' | 'Office' | 'Other'>('Home');

  const handleAddNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!streetAddress.trim() || !area.trim() || !pincode.trim()) {
      toast.error('Validation failed', { description: 'Please fill out all address fields.' });
      return;
    }

    const fullAddress = `${addressTag}: ${streetAddress.trim()}, ${area.trim()}, Lucknow, UP - ${pincode.trim()}`;
    addAddress(fullAddress);
    setSelectedAddress(fullAddress);
    
    // Reset and close
    setStreetAddress('');
    setArea('');
    setPincode('');
    setModalOpen(false);
    
    toast.success('Address Added Successfully!', {
      description: 'Your new delivery address is now selected.'
    });
  };

  const getAddressIcon = (addr: string) => {
    if (addr.toLowerCase().startsWith('home')) return Home;
    if (addr.toLowerCase().startsWith('office')) return Briefcase;
    return Compass;
  };

  return (
    <div className="space-y-3 relative">
      <div className="flex justify-between items-center">
        <label className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
          Delivery Address <span className="text-red-500">*</span>
        </label>
        
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="text-xs font-black text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer select-none"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add New Address</span>
        </button>
      </div>

      {/* Select Dropdown */}
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 shrink-0 select-none">
          <MapPin className="h-4.5 w-4.5" />
        </span>
        
        <select
          value={selectedAddress}
          onChange={(e) => setSelectedAddress(e.target.value)}
          className="w-full h-11 pl-11 pr-10 rounded-xl border bg-white dark:bg-gray-900 border-gray-250 dark:border-gray-800 text-gray-800 dark:text-gray-200 text-xs font-black focus:border-blue-500 outline-none cursor-pointer transition-all appearance-none"
        >
          <option value="" disabled>Select a Delivery Address</option>
          {addresses.map((addr, idx) => (
            <option key={idx} value={addr}>
              {addr}
            </option>
          ))}
        </select>
        
        {/* Custom select arrow overlay */}
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-xs">
          ▼
        </span>
      </div>

      {/* Selected Address Display Card */}
      {selectedAddress && (
        <div className="p-4 rounded-2xl border border-blue-100 bg-blue-500/[0.01] dark:border-blue-950/20 text-left flex items-start gap-3 animate-in fade-in duration-200">
          {(() => {
            const Icon = getAddressIcon(selectedAddress);
            return (
              <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 flex items-center justify-center shrink-0">
                <Icon className="h-4 w-4" />
              </div>
            );
          })()}
          <div className="space-y-0.5">
            <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
              Deliver To
            </span>
            <p className="text-xs font-bold text-gray-700 dark:text-gray-300 leading-relaxed">
              {selectedAddress}
            </p>
          </div>
        </div>
      )}

      {/* Add New Address Popover Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-6 shadow-2xl text-left animate-in zoom-in duration-300">
            
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-850">
              <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
                Add Delivery Address
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="h-8 w-8 rounded-full border border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 flex items-center justify-center text-gray-400 hover:text-gray-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleAddNewAddress} className="space-y-4 pt-4">
              {/* Address Tag Selector */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Address Tag
                </label>
                <div className="flex gap-2">
                  {['Home', 'Office', 'Other'].map((tag) => {
                    const isSelected = addressTag === tag;
                    return (
                      <button
                        type="button"
                        key={tag}
                        onClick={() => setAddressTag(tag as any)}
                        className={cn(
                          "flex-1 h-9 rounded-xl border text-xs font-black transition-all cursor-pointer active:scale-98 select-none",
                          isSelected
                            ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                            : "bg-white border-gray-200 text-gray-600 dark:bg-gray-900 dark:border-gray-800 dark:text-gray-400"
                        )}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Flat/Street info */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Flat / House No / Street Address
                </label>
                <input
                  type="text"
                  placeholder="e.g. Flat 302, Block C, Riverview Apts"
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  className="w-full h-10 px-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-xs font-bold focus:border-blue-500 outline-none"
                />
              </div>

              {/* Area/Locality */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Locality / Landmark / Area
                </label>
                <input
                  type="text"
                  placeholder="e.g. Sector 14, Indiranagar"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full h-10 px-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-xs font-bold focus:border-blue-500 outline-none"
                />
              </div>

              {/* Pincode & City */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    Pincode
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="e.g. 226016"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full h-10 px-4 rounded-xl border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-xs font-bold focus:border-blue-500 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider opacity-60">
                    City / State
                  </label>
                  <input
                    type="text"
                    disabled
                    value="Lucknow, UP"
                    className="w-full h-10 px-4 rounded-xl border border-gray-150 bg-gray-50 dark:bg-gray-850 dark:border-gray-800 text-xs font-bold text-gray-450 opacity-80 select-none outline-none"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 flex gap-3 border-t border-gray-100 dark:border-gray-850">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 h-10 rounded-xl border border-gray-200 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-xs font-black cursor-pointer active:scale-98"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md cursor-pointer active:scale-98"
                >
                  Save Address
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
