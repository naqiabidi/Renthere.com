'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { toast } from 'sonner';
import {
  User,
  Lock,
  Bell,
  MapPin,
  CreditCard,
  Sliders,
  Trash2,
  AlertTriangle,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import ProfileSettings from './ProfileSettings';
import SecuritySettings from './SecuritySettings';
import NotificationSettings from './NotificationSettings';
import AddressManager from './AddressManager';
import PaymentSettings from './PaymentSettings';
import PrivacySettings from './PrivacySettings';

type TabType =
  | 'profile'
  | 'security'
  | 'notifications'
  | 'addresses'
  | 'payments'
  | 'privacy'
  | 'danger';

export default function SettingsLayout() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const initialTab = (searchParams.get('tab') as TabType) || 'profile';

  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteConfirmationText, setDeleteConfirmationText] = useState('');

  // Sync tab with search params
  useEffect(() => {
    const tabParam = searchParams.get('tab') as TabType;
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    // Update URL query parameter relative to current pathname
    router.push(`${pathname}?tab=${tab}`);
  };

  const handleDeleteAccountTrigger = () => {
    if (deleteConfirmationText.trim().toUpperCase() !== 'DELETE') {
      toast.error('Validation mismatch!', {
        description: 'Please type the word "DELETE" exactly to confirm.',
      });
      return;
    }
    
    // Simulate permanent account deletion
    setDeleteConfirmOpen(false);
    toast.error('Account Deleted Successfully', {
      description: 'Your Renting.com profile has been permanently cleared.',
    });
    
    setTimeout(async () => {
      await signOut({ callbackUrl: '/' });
    }, 1500);
  };

  const navItems = [
    { id: 'profile', name: 'Profile Information', icon: User },
    { id: 'security', name: 'Security & Access', icon: Lock },
    { id: 'notifications', name: 'Notification Preferences', icon: Bell },
    { id: 'addresses', name: 'Saved Delivery Addresses', icon: MapPin },
    { id: 'payments', name: 'Payment & Payout Cards', icon: CreditCard },
    { id: 'privacy', name: 'Privacy Configurations', icon: Sliders },
    { id: 'danger', name: 'Danger Zone (Delete Account)', icon: Trash2, color: 'text-red-600 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950/20' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
      
      {/* LEFT COLUMN: Sidebar Navigation */}
      <aside className="lg:col-span-4 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl p-5 shadow-sm space-y-1">
        <h2 className="text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500 font-bold px-4 mb-4 select-none">
          Account Settings
        </h2>
        
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id as TabType)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2.5 text-xs font-extrabold rounded-xl transition-all duration-200 active:scale-[0.99] select-none text-left cursor-pointer group',
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                    : item.color || 'text-gray-650 hover:bg-gray-50 hover:text-gray-950 dark:text-gray-350 dark:hover:bg-gray-850/50 dark:hover:text-white'
                )}
              >
                <item.icon className={cn(
                  'h-4.5 w-4.5 shrink-0 transition-transform group-hover:scale-105',
                  isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                )} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* RIGHT COLUMN: Tab Panel content switcher */}
      <div className="lg:col-span-8">
        
        {/* Render Tab Panels */}
        {activeTab === 'profile' && <ProfileSettings />}
        {activeTab === 'security' && <SecuritySettings />}
        {activeTab === 'notifications' && <NotificationSettings />}
        {activeTab === 'addresses' && <AddressManager />}
        {activeTab === 'payments' && <PaymentSettings />}
        {activeTab === 'privacy' && <PrivacySettings />}

        {/* DANGER ZONE PANEL */}
        {activeTab === 'danger' && (
          <div className="p-6 bg-white border-2 border-red-500/20 dark:bg-gray-900 rounded-3xl shadow-sm space-y-6 animate-in fade-in duration-300">
            
            <div className="pb-4 border-b border-gray-100 dark:border-gray-850 flex items-center gap-2 text-red-600 dark:text-red-400">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <h3 className="text-sm font-black uppercase tracking-wider">
                Permanent Profile Deletion
              </h3>
            </div>

            <div className="p-5 rounded-2xl bg-red-50/50 dark:bg-red-950/10 border border-red-100/50 dark:border-red-950/20 space-y-4">
              <span className="text-xs font-black uppercase text-red-700 dark:text-red-400 tracking-wider">
                Warning Statement
              </span>
              
              <p className="text-xs text-red-650 dark:text-red-300 leading-relaxed font-semibold">
                Once you delete your Renting.com account, there is no going back. All listed equipment details, bookings history ledger, saved addresses, active payout banks, and earnings balance will be permanently wiped out from our databases.
              </p>
            </div>

            <div className="pt-2 text-left">
              <button
                onClick={() => {
                  setDeleteConfirmationText('');
                  setDeleteConfirmOpen(true);
                }}
                className="h-10 px-5 rounded-xl bg-red-650 hover:bg-red-700 text-white text-xs font-bold active:scale-98 transition-all shadow-md shadow-red-500/10 cursor-pointer"
              >
                Delete My Account
              </button>
            </div>

          </div>
        )}

      </div>

      {/* DANGER CONFIRMATION DIALOG MODAL */}
      {deleteConfirmOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          {/* Backdrop overlay */}
          <div
            onClick={() => setDeleteConfirmOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in"
          />

          {/* Modal box */}
          <div className="relative w-full max-w-md rounded-[2rem] border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl p-6 z-10 animate-in zoom-in-95 duration-200 text-left space-y-5">
            
            <div className="flex justify-between items-center">
              <span className="text-xs font-black text-red-600 dark:text-red-400 uppercase tracking-widest flex items-center gap-1.5">
                <AlertTriangle className="h-4.5 w-4.5" />
                Confirm Deletion
              </span>
              <button
                onClick={() => setDeleteConfirmOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-gray-200 dark:border-gray-800 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-650 dark:text-gray-300 leading-relaxed">
                Are you absolutely sure? To confirm account deletion, please type the word{' '}
                <strong className="text-red-600 dark:text-red-400 select-all">DELETE</strong> in the box below:
              </p>
              
              <input
                type="text"
                placeholder="Type DELETE here"
                value={deleteConfirmationText}
                onChange={(e) => setDeleteConfirmationText(e.target.value)}
                className="h-10 w-full px-3.5 rounded-xl border border-gray-300 bg-white text-xs font-bold focus-visible:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-505 dark:bg-gray-950 dark:border-gray-800 dark:text-white"
              />
            </div>

            <div className="flex gap-2 justify-end pt-1">
              <button
                onClick={() => setDeleteConfirmOpen(false)}
                className="h-9 px-4 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-600 dark:text-gray-300 text-xs font-bold active:scale-95 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccountTrigger}
                className="h-9 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold active:scale-95 cursor-pointer shadow-sm shadow-red-500/10"
              >
                Confirm Delete
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
