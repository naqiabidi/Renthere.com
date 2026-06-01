import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock, UserCheck, Wind, Tv, Refrigerator, Zap } from 'lucide-react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[calc(100vh-4rem)] w-full flex flex-col lg:flex-row bg-gray-50/50 dark:bg-gray-950/20">
      
      {/* LEFT SECTION (Branding) - Hidden on Mobile or shifted below, Split on Desktop */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-8 sm:p-12 lg:p-16 bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white relative overflow-hidden order-2 lg:order-1">
        {/* Glowing visual effect circles */}
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-cyan-400/20 rounded-full blur-3xl -mr-40 -mt-40 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-indigo-500/30 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>
        
        {/* Content wrapper */}
        <div className="relative z-10 space-y-12">
          {/* Renting.com Logo Link */}
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white font-black text-blue-600 text-2xl transition-all duration-300 group-hover:scale-105 shadow-lg shadow-white/10">
              R
            </span>
            <span className="text-2xl font-bold tracking-tight text-white transition-all">
              Renting<span className="text-cyan-300">.com</span>
            </span>
          </Link>

          {/* Value Prop Headlines */}
          <div className="space-y-4 max-w-xl">
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.15]">
              Rent Appliances.<br />
              <span className="bg-gradient-to-r from-cyan-200 to-emerald-200 bg-clip-text text-transparent">
                Earn Money.
              </span>
            </h1>
            <p className="text-base text-blue-100 leading-relaxed font-medium">
              Join thousands of users renting and listing appliances across India. Save high purchase costs or monetize your idle gear.
            </p>
          </div>

          {/* Appliance Illustrations Grid */}
          <div className="grid grid-cols-2 gap-4 max-w-lg pt-4">
            
            {/* Appliance Item 1: AC */}
            <div className="group rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md p-5 shadow-lg hover:bg-white/10 transition-all duration-300">
              <div className="h-10 w-10 rounded-xl bg-cyan-400/20 flex items-center justify-center text-cyan-200 mb-4 group-hover:scale-110 transition-transform">
                <Wind className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-extrabold text-sm text-white">Smart ACs</h3>
              <p className="text-[11px] text-blue-150 mt-1">Flexible summer rentals checked & delivered</p>
            </div>

            {/* Appliance Item 2: Refrigerator */}
            <div className="group rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md p-5 shadow-lg hover:bg-white/10 transition-all duration-300">
              <div className="h-10 w-10 rounded-xl bg-emerald-400/20 flex items-center justify-center text-emerald-200 mb-4 group-hover:scale-110 transition-transform">
                <Refrigerator className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-extrabold text-sm text-white">Refrigerators</h3>
              <p className="text-[11px] text-blue-150 mt-1">Double-doors & single-doors for local rooms</p>
            </div>

            {/* Appliance Item 3: Washing Machine */}
            <div className="group rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md p-5 shadow-lg hover:bg-white/10 transition-all duration-300">
              <div className="h-10 w-10 rounded-xl bg-indigo-400/20 flex items-center justify-center text-indigo-200 mb-4 group-hover:scale-110 transition-transform">
                <Zap className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-extrabold text-sm text-white">Washing Machines</h3>
              <p className="text-[11px] text-blue-150 mt-1">Smart washers with quick express dry cycles</p>
            </div>

            {/* Appliance Item 4: TV */}
            <div className="group rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md p-5 shadow-lg hover:bg-white/10 transition-all duration-300">
              <div className="h-10 w-10 rounded-xl bg-purple-400/20 flex items-center justify-center text-purple-200 mb-4 group-hover:scale-110 transition-transform">
                <Tv className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-extrabold text-sm text-white">4K OLED TVs</h3>
              <p className="text-[11px] text-blue-150 mt-1">Stunning home theater setups for movie nights</p>
            </div>
            
          </div>
        </div>

        {/* BOTTOM Security trust section */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-blue-100 font-semibold relative z-10">
          <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5">
            <ShieldCheck className="h-4.5 w-4.5 text-cyan-300 shrink-0" />
            <span>Secure Authentication</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5">
            <Lock className="h-4.5 w-4.5 text-cyan-300 shrink-0" />
            <span>Encrypted Data</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5">
            <UserCheck className="h-4.5 w-4.5 text-cyan-300 shrink-0" />
            <span>Verified Users</span>
          </div>
        </div>

      </div>

      {/* RIGHT SECTION (Forms) - Visible on both Mobile & Desktop */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 order-1 lg:order-2">
        <div className="w-full max-w-[28rem] space-y-8">
          {children}
        </div>
      </div>
      
    </div>
  );
}
