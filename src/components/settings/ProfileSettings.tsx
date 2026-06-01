'use client';

import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { toast } from 'sonner';
import { Camera, ShieldCheck, Mail, Phone, MapPin, Calendar, Edit2, Check } from 'lucide-react';
import { Button } from '@/components/common/button';
import UserAvatar from '../layout/UserAvatar';

export default function ProfileSettings() {
  const { data: session } = useSession();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(session?.user?.name || 'Rahul Sharma');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [location, setLocation] = useState('Lucknow, Uttar Pradesh, India');

  const handleUploadPhoto = () => {
    toast.success('Photo upload portal opened!', {
      description: 'Supports PNG, JPG up to 5MB.',
    });
  };

  const handleSave = () => {
    setIsEditing(false);
    toast.success('Profile information updated successfully!', {
      description: 'Changes will reflect across all platforms instantly.',
    });
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Profile Picture Row */}
      <div className="p-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl flex flex-col sm:flex-row items-center gap-6 shadow-sm">
        <div className="relative group">
          <UserAvatar name={name} image={session?.user?.image} size="lg" className="h-20 w-20 ring-4 ring-blue-500/10" />
          <button
            onClick={handleUploadPhoto}
            className="absolute inset-0 bg-black/45 hover:bg-black/60 rounded-2xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            title="Upload Photo"
          >
            <Camera className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-2 text-center sm:text-left">
          <h3 className="text-base font-extrabold text-gray-900 dark:text-white">Profile Photo</h3>
          <p className="text-xs text-gray-450 dark:text-gray-450 leading-relaxed">
            Upload a clear passport-sized photo to build verification trust.
          </p>
          <div className="flex gap-2 justify-center sm:justify-start pt-1">
            <button
              onClick={handleUploadPhoto}
              className="h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold active:scale-95 transition-all cursor-pointer"
            >
              Upload New Photo
            </button>
            <button className="h-8 px-3 rounded-lg border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800 text-gray-650 dark:text-gray-300 text-xs font-bold active:scale-95 transition-all cursor-pointer">
              Remove
            </button>
          </div>
        </div>
      </div>

      {/* 2. Personal Information details */}
      <div className="p-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-sm space-y-6">
        <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-850">
          <div>
            <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
              Personal Information
            </h3>
            <p className="text-[11px] text-gray-450 mt-0.5">Manage your public platform directory credentials</p>
          </div>
          
          <button
            onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
            className="flex items-center gap-1.5 h-8 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-650 dark:bg-blue-950/20 dark:text-blue-400 dark:hover:bg-blue-950/40 text-xs font-bold transition-all active:scale-95 cursor-pointer"
          >
            {isEditing ? <Check className="h-3.5 w-3.5" /> : <Edit2 className="h-3.5 w-3.5" />}
            <span>{isEditing ? 'Save Changes' : 'Edit Profile'}</span>
          </button>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 text-left">
          
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider">
              Full Name
            </label>
            {isEditing ? (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 w-full px-3.5 rounded-xl border border-gray-350 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-505 dark:bg-gray-950 dark:border-gray-800 dark:text-white"
              />
            ) : (
              <p className="text-sm font-bold text-gray-850 dark:text-white">{name}</p>
            )}
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider">
              Email Address
            </label>
            <div className="flex items-center gap-2">
              <p className="text-sm font-bold text-gray-850 dark:text-white truncate">
                {session?.user?.email || 'rahul@gmail.com'}
              </p>
              <span className="inline-flex items-center gap-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-450 px-2 py-0.5 rounded-full shrink-0">
                <ShieldCheck className="h-3 w-3 text-emerald-500 shrink-0" />
                Verified
              </span>
            </div>
          </div>

          {/* Phone Number */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider">
              Phone Number
            </label>
            {isEditing ? (
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-10 w-full px-3.5 rounded-xl border border-gray-350 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-505 dark:bg-gray-950 dark:border-gray-800 dark:text-white"
              />
            ) : (
              <p className="text-sm font-bold text-gray-855 dark:text-white">{phone}</p>
            )}
          </div>

          {/* Location */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider">
              Location
            </label>
            {isEditing ? (
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="h-10 w-full px-3.5 rounded-xl border border-gray-350 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-blue-505 dark:bg-gray-950 dark:border-gray-800 dark:text-white"
              />
            ) : (
              <p className="text-sm font-bold text-gray-855 dark:text-white">{location}</p>
            )}
          </div>

          {/* Member since info */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-gray-400" />
              Member Since
            </label>
            <p className="text-sm font-bold text-gray-855 dark:text-white">June 1, 2026</p>
          </div>

        </div>
      </div>

    </div>
  );
}
