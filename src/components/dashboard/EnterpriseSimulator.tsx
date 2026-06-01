'use client';

import React from 'react';
import { useDashboardStore } from '@/lib/store';
import { 
  ShoppingBag, 
  Landmark, 
  ShieldCheck, 
  Clock, 
  XCircle, 
  AlertTriangle,
  Sliders,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function EnterpriseSimulator() {
  const { 
    userType, 
    setUserType, 
    verificationStatus, 
    setVerificationStatus 
  } = useDashboardStore();

  const handleRoleToggle = (role: 'customer' | 'business') => {
    setUserType(role);
    toast.success(`Simulator Mode: Active profile switched to ${role === 'customer' ? 'Customer Account (Renter)' : 'Business Account (Partner)'}`);
  };

  const handleStatusToggle = (status: typeof verificationStatus) => {
    setVerificationStatus(status);
    toast.success(`Simulator Mode: Business verification status updated to ${status}`);
  };

  return (
    <div className="w-full bg-slate-900 text-white rounded-3xl border border-slate-800 p-4 sm:p-5 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 select-none relative overflow-hidden group mb-8 animate-in slide-in-from-top-4 duration-300">
      
      {/* Decorative backdrop gradient glow */}
      <div className="absolute -inset-10 bg-gradient-to-r from-blue-600/10 via-indigo-600/5 to-purple-600/10 rounded-[3rem] blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      <div className="flex items-center gap-3.5 relative z-10 text-left shrink-0">
        <div className="h-10 w-10 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center animate-pulse">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h4 className="text-sm font-black tracking-tight text-white flex items-center gap-1.5 leading-none">
            Enterprise Sandbox Simulator
            <span className="text-[9px] font-black uppercase tracking-wider bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/30">
              Admin Mode
            </span>
          </h4>
          <p className="text-[10px] text-slate-400 mt-1 leading-none font-medium">
            Toggle settings to test all B2C portal flows and access gating screens instantly.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 relative z-10 w-full md:w-auto">
        
        {/* Active Account Switcher */}
        <div className="flex flex-col gap-1.5 items-start">
          <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 leading-none">
            Simulate Account Type
          </span>
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 gap-1 text-[11px] font-bold">
            <button
              onClick={() => handleRoleToggle('customer')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer',
                userType === 'customer'
                  ? 'bg-blue-600 text-white font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              <span>Customer</span>
            </button>

            <button
              onClick={() => handleRoleToggle('business')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer',
                userType === 'business'
                  ? 'bg-blue-600 text-white font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              <Landmark className="h-3.5 w-3.5 shrink-0" />
              <span>Business</span>
            </button>
          </div>
        </div>

        {/* Verification Status Switcher (Active only for business role) */}
        <div className={cn(
          "flex flex-col gap-1.5 items-start transition-opacity duration-300",
          userType === 'customer' ? 'opacity-35 pointer-events-none' : 'opacity-100'
        )}>
          <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 leading-none flex items-center gap-1">
            Verification Status
            {userType === 'customer' && <span className="text-[8px] font-normal text-rose-400">(Disabled for Customer)</span>}
          </span>
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 gap-1 text-[11px] font-bold">
            {/* Approved status toggle */}
            <button
              onClick={() => handleStatusToggle('Approved')}
              className={cn(
                'flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer',
                verificationStatus === 'Approved'
                  ? 'bg-emerald-600 text-white font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span>Approved</span>
            </button>

            {/* Pending status toggle */}
            <button
              onClick={() => handleStatusToggle('Pending')}
              className={cn(
                'flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer',
                verificationStatus === 'Pending'
                  ? 'bg-amber-600 text-white font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span>Pending</span>
            </button>

            {/* Rejected status toggle */}
            <button
              onClick={() => handleStatusToggle('Rejected')}
              className={cn(
                'flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer',
                verificationStatus === 'Rejected'
                  ? 'bg-rose-600 text-white font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              <XCircle className="h-3.5 w-3.5 shrink-0" />
              <span>Rejected</span>
            </button>

            {/* Suspended status toggle */}
            <button
              onClick={() => handleStatusToggle('Suspended')}
              className={cn(
                'flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer',
                verificationStatus === 'Suspended'
                  ? 'bg-red-700 text-white font-extrabold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>Suspended</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
