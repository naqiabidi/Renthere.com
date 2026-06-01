'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import { ShieldAlert, Key, Laptop, Smartphone, HelpCircle } from 'lucide-react';
import { Button } from '@/components/common/button';

interface DeviceItem {
  id: string;
  device: string;
  browser: string;
  ip: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
}

const MOCK_DEVICES: DeviceItem[] = [
  {
    id: 'dev-1',
    device: 'Windows Desktop PC',
    browser: 'Chrome 125.0',
    ip: '192.168.1.45 (103.45.23.11)',
    location: 'Lucknow, Uttar Pradesh, India',
    lastActive: 'Active Now',
    isCurrent: true,
  },
  {
    id: 'dev-2',
    device: 'iPhone 15 Pro Max',
    browser: 'Safari Mobile 17.2',
    ip: '172.24.12.98 (223.12.85.54)',
    location: 'Lucknow, Uttar Pradesh, India',
    lastActive: '5 hours ago',
    isCurrent: false,
  },
];

export default function SecuritySettings() {
  const [twoFaActive, setTwoFaActive] = useState(false);
  const [devices, setDevices] = useState<DeviceItem[]>(MOCK_DEVICES);

  const handleToggle2Fa = () => {
    const nextState = !twoFaActive;
    setTwoFaActive(nextState);
    toast.success(
      nextState ? 'Two-Factor Authentication Enabled!' : 'Two-Factor Authentication Disabled',
      {
        description: nextState
          ? 'Secure prompts will be sent to your registered email on new logins.'
          : 'Please enable 2FA to keep your earnings wallet secure.',
      }
    );
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Password updated successfully!', {
      description: 'Your session remains active on current device.',
    });
  };

  const handleRevoke = (id: string, name: string) => {
    setDevices((prev) => prev.filter((item) => item.id !== id));
    toast.error(`Session revoked for ${name}`, {
      description: 'This device will be prompted to login again next time.',
    });
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Change Password panel */}
      <div className="p-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-sm space-y-6">
        <div className="pb-4 border-b border-gray-100 dark:border-gray-850 text-left">
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Key className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" />
            Change Password
          </h3>
          <p className="text-[11px] text-gray-450 mt-0.5">Keep your account safe by updating your credential tokens</p>
        </div>

        <form onSubmit={handleSavePassword} className="space-y-4 max-w-md text-left">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-455 dark:text-gray-400 uppercase tracking-wider">Current Password</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-sm focus-visible:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-455 dark:text-gray-400 uppercase tracking-wider">New Password</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-sm focus-visible:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-455 dark:text-gray-400 uppercase tracking-wider">Confirm New Password</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              className="h-10 w-full px-3.5 rounded-xl border border-gray-300 dark:border-gray-800 dark:bg-gray-950 text-sm focus-visible:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="pt-2">
            <Button type="submit" variant="primary" size="sm" className="font-bold cursor-pointer">
              Update Password
            </Button>
          </div>
        </form>
      </div>

      {/* 2. 2-Factor auth panel */}
      <div className="p-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-sm flex items-center justify-between gap-6">
        <div className="space-y-1 text-left">
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <ShieldAlert className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400 shrink-0" />
            Two-Factor Authentication
          </h3>
          <p className="text-[11px] text-gray-500 dark:text-gray-450 leading-relaxed max-w-lg">
            Add a robust layer of security. Verifications will trigger codes to your contact parameters on fresh login configurations.
          </p>
        </div>

        {/* Custom iOS Toggle switch */}
        <button
          onClick={handleToggle2Fa}
          className={`relative inline-flex h-6.5 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-250 ease-in-out focus:outline-none ${
            twoFaActive ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-800'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow-lg ring-0 transition duration-250 ease-in-out ${
              twoFaActive ? 'translate-x-5.5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* 3. Device activity panel */}
      <div className="p-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-sm space-y-5">
        <div className="pb-4 border-b border-gray-100 dark:border-gray-850 text-left">
          <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
            Active Devices & Sessions
          </h3>
          <p className="text-[11px] text-gray-450 mt-0.5">Logs of devices currently logged into your Renting.com profile</p>
        </div>

        <div className="space-y-4 text-left">
          {devices.map((dev) => (
            <div
              key={dev.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-gray-50/50 dark:bg-gray-950/40 border border-gray-100 dark:border-gray-850 gap-4"
            >
              <div className="flex gap-3.5 items-start">
                <span className="h-9 w-9 rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 flex items-center justify-center shrink-0">
                  {dev.device.includes('PC') || dev.device.includes('Desktop') ? (
                    <Laptop className="h-4.5 w-4.5" />
                  ) : (
                    <Smartphone className="h-4.5 w-4.5" />
                  )}
                </span>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-gray-900 dark:text-white">{dev.device}</span>
                    {dev.isCurrent && (
                      <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-emerald-500 text-white shrink-0">
                        Current Device
                      </span>
                    )}
                  </div>

                  <ul className="text-[10px] font-semibold text-gray-450 space-y-0.5">
                    <li>Browser: {dev.browser}</li>
                    <li>IP Address: {dev.ip}</li>
                    <li>Location: {dev.location}</li>
                    <li>Last Active: {dev.lastActive}</li>
                  </ul>
                </div>
              </div>

              {!dev.isCurrent && (
                <button
                  onClick={() => handleRevoke(dev.id, dev.device)}
                  className="h-8 px-3 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 text-xs font-bold shrink-0 transition-all active:scale-95 cursor-pointer"
                >
                  Revoke Session
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
