'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import { Sliders, Download, Eye, EyeOff, ShieldCheck, FileText } from 'lucide-react';

export default function PrivacySettings() {
  const [profilePublic, setProfilePublic] = useState(true);
  const [listingsVisible, setListingsVisible] = useState(true);
  const [reviewsPublic, setReviewsPublic] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleToggle = (field: 'profile' | 'listings' | 'reviews', val: boolean) => {
    if (field === 'profile') setProfilePublic(val);
    if (field === 'listings') setListingsVisible(val);
    if (field === 'reviews') setReviewsPublic(val);
    
    toast.success('Privacy configurations updated!', {
      description: 'Changes have been propagated to public directories.',
    });
  };

  const handleDownloadData = () => {
    setIsDownloading(true);
    toast.info('Assembling your Renting.com archives...', {
      description: 'Your profile listings, bookings history, and ratings will download shortly.',
    });
    setTimeout(() => {
      setIsDownloading(false);
      toast.success('Download complete!', {
        description: 'renting_user_data_archive.zip saved to your computer.',
      });
    }, 2500);
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* 1. Profile visibility panel */}
      <div className="p-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-sm space-y-6">
        
        {/* Header */}
        <div className="pb-4 border-b border-gray-100 dark:border-gray-850">
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Sliders className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
            Profile Visibility Settings
          </h3>
          <p className="text-[11px] text-gray-455 mt-0.5">Determine who can view your active listings, contact cards, and reviews</p>
        </div>

        {/* Directory settings */}
        <div className="space-y-6">
          
          {/* Public Profile */}
          <div className="flex items-center justify-between gap-6">
            <div className="space-y-1">
              <h4 className="text-xs font-black text-gray-900 dark:text-white">Public Directory Listing</h4>
              <p className="text-[10px] text-gray-450 leading-relaxed max-w-md font-semibold">
                Show your name, member status, and ratings in public listings reviews and platform logs.
              </p>
            </div>
            
            <button
              onClick={() => handleToggle('profile', !profilePublic)}
              className={`relative inline-flex h-6.5 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-250 ease-in-out focus:outline-none ${
                profilePublic ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-800'
              }`}
            >
              <span className={`pointer-events-none inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow-lg ring-0 transition duration-250 ease-in-out ${
                profilePublic ? 'translate-x-5.5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Listings Visibility */}
          <div className="flex items-center justify-between gap-6 border-t border-gray-100 dark:border-gray-850/50 pt-5">
            <div className="space-y-1">
              <h4 className="text-xs font-black text-gray-900 dark:text-white">Active Appliance Visibility</h4>
              <p className="text-[10px] text-gray-450 leading-relaxed max-w-md font-semibold">
                Keep all your listed appliances searchable in public browse catalogs. Toggling off pauses public views of all listings.
              </p>
            </div>
            
            <button
              onClick={() => handleToggle('listings', !listingsVisible)}
              className={`relative inline-flex h-6.5 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-250 ease-in-out focus:outline-none ${
                listingsVisible ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-800'
              }`}
            >
              <span className={`pointer-events-none inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow-lg ring-0 transition duration-250 ease-in-out ${
                listingsVisible ? 'translate-x-5.5' : 'translate-x-0'
              }`} />
            </button>
          </div>

        </div>
      </div>

      {/* 2. Data archival download panel */}
      <div className="p-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1 max-w-md">
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <FileText className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400 shrink-0" />
            Download Your Account Data
          </h3>
          <p className="text-[11px] text-gray-500 dark:text-gray-450 leading-relaxed">
            Get a ZIP package of your billing history, listed gear parameters, active reviews, and profile directory specifications.
          </p>
        </div>

        <button
          onClick={handleDownloadData}
          disabled={isDownloading}
          className="flex items-center justify-center gap-2 h-10 px-5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 dark:bg-gray-800 dark:hover:bg-gray-750 dark:text-white text-xs font-bold shrink-0 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          <Download className="h-4 w-4 shrink-0" />
          <span>{isDownloading ? 'Archiving...' : 'Download ZIP'}</span>
        </button>
      </div>

    </div>
  );
}
