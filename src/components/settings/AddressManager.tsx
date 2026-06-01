'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import { MapPin, Plus, Trash2, Edit2, Check, X } from 'lucide-react';

interface AddressItem {
  id: string;
  tag: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
}

const INITIAL_ADDRESSES: AddressItem[] = [
  {
    id: 'addr-1',
    tag: 'Home Address',
    fullName: 'Rahul Sharma',
    street: '12/45, Hazratganj Bypass Road',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    pincode: '226001',
    phone: '+91 98765 43210',
  },
  {
    id: 'addr-2',
    tag: 'Office Address',
    fullName: 'Rahul Sharma',
    street: 'Cyber City, Phase 3, Sector 24',
    city: 'Gurugram',
    state: 'Haryana',
    pincode: '122002',
    phone: '+91 98765 88888',
  },
];

export default function AddressManager() {
  const [addresses, setAddresses] = useState<AddressItem[]>(INITIAL_ADDRESSES);
  const [isAdding, setIsAdding] = useState(false);

  // New Address Form State
  const [tag, setTag] = useState('Other Address');
  const [fullName, setFullName] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [phone, setPhone] = useState('');

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !street || !city || !stateName || !pincode) {
      toast.error('Please fill in all required address fields.');
      return;
    }

    const newAddr: AddressItem = {
      id: `addr-${Date.now()}`,
      tag,
      fullName,
      street,
      city,
      state: stateName,
      pincode,
      phone: phone || '+91 98765 43210',
    };

    setAddresses((prev) => [...prev, newAddr]);
    setIsAdding(false);
    toast.success('New address added successfully!', {
      description: 'You can select this shipping address on future bookings.',
    });

    // Reset Form
    setFullName('');
    setStreet('');
    setCity('');
    setStateName('');
    setPincode('');
    setPhone('');
  };

  const handleDelete = (id: string, tag: string) => {
    setAddresses((prev) => prev.filter((item) => item.id !== id));
    toast.error(`Removed Address: ${tag}`);
  };

  return (
    <div className="p-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-sm space-y-6">
      
      {/* Header row */}
      <div className="pb-4 border-b border-gray-100 dark:border-gray-850 flex justify-between items-center text-left">
        <div>
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <MapPin className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
            Saved Delivery Addresses
          </h3>
          <p className="text-[11px] text-gray-455 mt-0.5">Manage delivery locations for quick appliance shipping</p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1.5 h-8 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-650 dark:bg-blue-950/20 dark:text-blue-400 dark:hover:bg-blue-950/40 text-xs font-bold transition-all active:scale-95 cursor-pointer"
        >
          {isAdding ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span>{isAdding ? 'Cancel' : 'Add New'}</span>
        </button>
      </div>

      {/* 1. Add Address Quick Form Box */}
      {isAdding && (
        <form onSubmit={handleAddAddress} className="p-5 rounded-2xl bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 space-y-4 text-left animate-in slide-in-from-top-3 duration-250">
          <div className="text-xs font-black uppercase text-gray-450 tracking-wider">New Location</div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-450 uppercase tracking-widest">Tag Type</label>
              <select
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-xs font-bold"
              >
                <option value="Home Address">Home Address</option>
                <option value="Office Address">Office Address</option>
                <option value="Other Address">Other Address</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-455 uppercase tracking-widest">Full Name</label>
              <input
                type="text"
                placeholder="Rahul Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-xs font-semibold"
              />
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="text-[10px] font-bold text-gray-455 uppercase tracking-widest">Street / Address Area</label>
              <input
                type="text"
                placeholder="Apartment, building numbers, area street name"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                required
                className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-xs font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-455 uppercase tracking-widest">City</label>
              <input
                type="text"
                placeholder="Lucknow"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
                className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-xs font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-455 uppercase tracking-widest">State</label>
              <input
                type="text"
                placeholder="Uttar Pradesh"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                required
                className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-xs font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-455 uppercase tracking-widest">Pincode</label>
              <input
                type="text"
                placeholder="226001"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                required
                className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-xs font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-455 uppercase tracking-widest">Contact Phone</label>
              <input
                type="text"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-xs font-semibold"
              />
            </div>

          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="flex items-center justify-center gap-1.5 h-9.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/10 cursor-pointer"
            >
              <Check className="h-4 w-4 shrink-0" />
              <span>Save Location</span>
            </button>
          </div>
        </form>
      )}

      {/* 2. Saved list of addresses */}
      <div className="grid sm:grid-cols-2 gap-6 text-left">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className="rounded-2xl border border-gray-150 p-5 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-xs flex flex-col justify-between hover:border-gray-250 transition-colors"
          >
            <div className="space-y-3">
              {/* Tag indicator */}
              <div className="flex justify-between items-center">
                <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-blue-50 dark:bg-blue-950/20 text-blue-605">
                  {addr.tag}
                </span>
                <span className="text-[10px] text-gray-400 font-bold">Verified Location</span>
              </div>

              {/* Address detail list */}
              <div className="space-y-1">
                <h4 className="text-xs font-extrabold text-gray-950 dark:text-white">{addr.fullName}</h4>
                <p className="text-[11px] text-gray-500 leading-normal">{addr.street}</p>
                <p className="text-[11px] text-gray-500 leading-normal">
                  {addr.city}, {addr.state} - {addr.pincode}
                </p>
                <p className="text-[10px] font-bold text-gray-450 mt-1">Phone: {addr.phone}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-5 pt-3.5 border-t border-gray-100 dark:border-gray-850 flex items-center justify-end gap-1.5">
              <button
                onClick={() => toast.info('Address edit modal opened!')}
                className="flex h-7.5 w-7.5 items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-400 hover:text-blue-500 dark:border-gray-800 dark:hover:bg-gray-800 transition-all cursor-pointer"
                title="Edit Address"
              >
                <Edit2 className="h-3.5 w-3.5" />
              </button>
              
              <button
                onClick={() => handleDelete(addr.id, addr.tag)}
                className="flex h-7.5 w-7.5 items-center justify-center rounded-lg border border-gray-200 hover:bg-red-50 text-gray-400 hover:text-red-500 dark:border-gray-800 dark:hover:bg-red-950/20 transition-all cursor-pointer"
                title="Delete Address"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
