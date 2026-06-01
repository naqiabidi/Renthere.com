'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, BarChart3, PieChart, Percent, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AnalyticsGraphs() {
  const [hoveredNode, setHoveredNode] = useState<{ x: number; y: number; val: string; label: string } | null>(null);

  // June 2026 weekly revenue trend mock data
  const revenueTrend = [
    { label: 'Week 1', val: 3896, priceStr: '₹3,896' },
    { label: 'Week 2', val: 7650, priceStr: '₹7,650' },
    { label: 'Week 3', val: 14200, priceStr: '₹14,200' },
    { label: 'Week 4', val: 23100, priceStr: '₹23,100' },
  ];

  // Monthly volume mock data
  const monthlyBookings = [
    { month: 'Jan', count: 4 },
    { month: 'Feb', count: 7 },
    { month: 'Mar', count: 12 },
    { month: 'Apr', count: 9 },
    { month: 'May', count: 15 },
    { month: 'Jun', count: 18 },
  ];

  // Top listed appliance segments distribution
  const topApplianceData = [
    { category: 'Air Conditioner', share: 45, color: '#2563eb' }, // Blue
    { category: 'Refrigerator', share: 25, color: '#10b981' }, // Emerald
    { category: 'Washing Machine', share: 18, color: '#f59e0b' }, // Amber
    { category: 'Other', share: 12, color: '#8b5cf6' }, // Purple
  ];

  // 1. Line SVG Path Compiler
  const svgW = 400;
  const svgH = 150;
  const padding = 20;

  const getLineCoordinates = () => {
    const maxVal = 25000;
    const xSpacing = (svgW - padding * 2) / (revenueTrend.length - 1);
    
    return revenueTrend.map((node, idx) => {
      const x = padding + idx * xSpacing;
      const y = svgH - padding - (node.val / maxVal) * (svgH - padding * 2);
      return { x, y, val: node.priceStr, label: node.label };
    });
  };

  const coords = getLineCoordinates();

  // Create SVG path string
  const pathD = coords.reduce((acc, coord, idx) => {
    return idx === 0 ? `M ${coord.x} ${coord.y}` : `${acc} L ${coord.x} ${coord.y}`;
  }, '');

  // Create Area SVG path string for fill gradient
  const areaD = coords.length > 0 
    ? `${pathD} L ${coords[coords.length - 1].x} ${svgH - padding} L ${coords[0].x} ${svgH - padding} Z` 
    : '';

  // 2. Occupancy Ring Gauge Calculation
  const occupancyRate = 72;
  const radius = 45;
  const stroke = 6;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (occupancyRate / 100) * circumference;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 select-none">
      
      {/* Chart 1: Revenue Line Graph (7 cols on desktop) */}
      <div className="lg:col-span-8 p-5 rounded-3xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-sm text-left space-y-4 relative flex flex-col justify-between">
        
        {/* Title */}
        <div className="flex justify-between items-center">
          <h4 className="text-xs font-black uppercase tracking-wider text-gray-905 dark:text-white flex items-center gap-1.5 leading-none">
            <DollarSign className="h-4.5 w-4.5 text-blue-600 shrink-0" />
            Revenue Growth Trend
          </h4>
          <span className="text-[10px] text-emerald-600 dark:text-emerald-450 font-black uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded-full select-none border border-emerald-500/10">
            + 62.4% MoM
          </span>
        </div>

        {/* Vector SVG Graph rendering */}
        <div className="relative h-40 w-full mt-2 select-none">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-full w-full overflow-visible">
            {/* Gradients */}
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0.00" />
              </linearGradient>
            </defs>

            {/* Grid Lines */}
            <line x1={padding} y1={padding} x2={svgW - padding} y2={padding} stroke="#f3f4f6" strokeWidth="1" className="dark:stroke-gray-800" />
            <line x1={padding} y1={svgH / 2} x2={svgW - padding} y2={svgH / 2} stroke="#f3f4f6" strokeWidth="1" className="dark:stroke-gray-800" strokeDasharray="3 3" />
            <line x1={padding} y1={svgH - padding} x2={svgW - padding} y2={svgH - padding} stroke="#e5e7eb" strokeWidth="1" className="dark:stroke-gray-800" />

            {/* Filled Area Gradient */}
            <motion.path
              d={areaD}
              fill="url(#areaGrad)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />

            {/* Main Line path */}
            <motion.path
              d={pathD}
              fill="none"
              stroke="#2563eb"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />

            {/* Interactive nodes and circles */}
            {coords.map((coord, idx) => (
              <g key={idx}>
                {/* Node highlight ring on hover */}
                <circle
                  cx={coord.x}
                  cy={coord.y}
                  r="6"
                  fill="white"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  className="cursor-pointer hover:r-7 transition-all duration-150 select-none shadow-sm dark:fill-gray-900"
                  onMouseEnter={() => setHoveredNode(coord)}
                  onMouseLeave={() => setHoveredNode(null)}
                />
              </g>
            ))}
          </svg>

          {/* Floating glassmorphic tooltip card */}
          {hoveredNode && (
            <div
              className="absolute bg-white/90 dark:bg-gray-950/90 border border-gray-150 dark:border-gray-800 rounded-xl p-2 px-3 shadow-xl backdrop-blur-xs text-[10px] space-y-0.5 z-20 pointer-events-none transform -translate-x-1/2 -translate-y-full"
              style={{
                left: `${(hoveredNode.x / svgW) * 100}%`,
                top: `${(hoveredNode.y / svgH) * 100 - 8}%`
              }}
            >
              <span className="text-gray-400 font-bold block select-none uppercase tracking-wider">{hoveredNode.label}</span>
              <span className="font-black text-gray-905 dark:text-white block mt-0.5">{hoveredNode.val} Earnings</span>
            </div>
          )}
        </div>

        {/* Labels checklist */}
        <div className="flex justify-between text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 pt-2 border-t border-gray-100 dark:border-gray-850">
          <span>Week 1 (June 7)</span>
          <span>Week 2 (June 14)</span>
          <span>Week 3 (June 21)</span>
          <span>Week 4 (June 28)</span>
        </div>

      </div>

      {/* Chart 2: Occupancy circular Ring Gauge (4 cols on desktop) */}
      <div className="lg:col-span-4 p-5 rounded-3xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-sm text-left flex flex-col justify-between h-full min-h-[240px]">
        
        {/* Title */}
        <h4 className="text-xs font-black uppercase tracking-wider text-gray-905 dark:text-white flex items-center gap-1.5 leading-none">
          <Percent className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
          Average Occupancy Rate
        </h4>

        {/* Circular Gauge Ring */}
        <div className="relative flex justify-center items-center py-6 select-none">
          <svg width="110" height="110" className="transform -rotate-90">
            {/* Background circular track */}
            <circle
              cx="55"
              cy="55"
              r={radius}
              fill="transparent"
              stroke="#f3f4f6"
              strokeWidth={stroke}
              className="dark:stroke-gray-800"
            />
            {/* Foreground circular track */}
            <motion.circle
              cx="55"
              cy="55"
              r={radius}
              fill="transparent"
              stroke="#10b981"
              strokeWidth={stroke}
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              strokeLinecap="round"
            />
          </svg>

          {/* Center value overlay label */}
          <div className="absolute flex flex-col justify-center items-center text-center leading-none">
            <span className="text-xl font-black text-gray-905 dark:text-white leading-none">
              {occupancyRate}%
            </span>
            <span className="text-[8px] text-gray-400 dark:text-gray-500 uppercase tracking-widest font-black mt-1 select-none">
              Target 80%
            </span>
          </div>
        </div>

        {/* Legend notes */}
        <div className="p-3.5 rounded-2xl bg-gray-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 flex items-start gap-2 text-[10px] text-gray-500 leading-relaxed dark:text-gray-400">
          <Activity className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
          <span>
            Your appliance occupancy rate has grown by **8%** this month since adding detailed listings features.
          </span>
        </div>

      </div>

      {/* Chart 3: Volume bar column chart (6 cols) */}
      <div className="lg:col-span-6 p-5 rounded-3xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-sm text-left space-y-4">
        
        <h4 className="text-xs font-black uppercase tracking-wider text-gray-905 dark:text-white flex items-center gap-1.5 leading-none">
          <BarChart3 className="h-4.5 w-4.5 text-blue-600 shrink-0" />
          Monthly Bookings Volume
        </h4>

        {/* Columns visual grid */}
        <div className="h-32 flex justify-between items-end gap-3 pt-6 select-none">
          {monthlyBookings.map((node, idx) => {
            const maxVal = 20;
            const percentH = (node.count / maxVal) * 100;

            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative">
                {/* Column bar */}
                <div className="w-full h-24 bg-gray-50 dark:bg-gray-950/40 rounded-lg flex items-end overflow-hidden border border-gray-100/50 dark:border-gray-850/50">
                  <motion.div
                    className="w-full bg-blue-600 dark:bg-blue-600 rounded-t-md hover:bg-blue-700 transition-colors shadow-xs"
                    initial={{ height: 0 }}
                    animate={{ height: `${percentH}%` }}
                    transition={{ duration: 1, delay: idx * 0.1, ease: 'easeOut' }}
                  />
                </div>

                {/* Month label */}
                <span className="text-[9px] font-black text-gray-400 dark:text-gray-550 uppercase tracking-widest leading-none">
                  {node.month}
                </span>

                {/* Floating tooltip */}
                <span className="absolute -top-6 bg-gray-950 text-white dark:bg-white dark:text-gray-950 text-[9px] font-black px-1.5 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none select-none z-10">
                  {node.count} Bookings
                </span>
              </div>
            );
          })}
        </div>

      </div>

      {/* Chart 4: Segment top listed categories donut split (6 cols) */}
      <div className="lg:col-span-6 p-5 rounded-3xl border border-gray-150 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-sm text-left space-y-4">
        
        <h4 className="text-xs font-black uppercase tracking-wider text-gray-905 dark:text-white flex items-center gap-1.5 leading-none">
          <PieChart className="h-4.5 w-4.5 text-purple-650 shrink-0" />
          Top Performance Appliance categories
        </h4>

        {/* Categories split flex */}
        <div className="flex flex-col sm:flex-row items-center gap-6 justify-between select-none">
          
          {/* Slices representation visual checklist */}
          <div className="flex-1 space-y-3 w-full">
            {topApplianceData.map((node, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] font-bold text-gray-650 dark:text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-xs shrink-0" style={{ backgroundColor: node.color }} />
                    {node.category}
                  </span>
                  <span className="font-black text-gray-900 dark:text-white">{node.share}% Share</span>
                </div>
                
                {/* Horizontal Progress line */}
                <div className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${node.share}%`,
                      backgroundColor: node.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Mock visual Circular chart */}
          <div className="relative h-28 w-28 flex justify-center items-center shrink-0 select-none">
            <svg width="100" height="100" viewBox="0 0 32 32">
              <circle r="16" cx="16" cy="16" fill="transparent" stroke="#2563eb" strokeWidth="8" strokeDasharray="45 100" strokeDashoffset="0" />
              <circle r="16" cx="16" cy="16" fill="transparent" stroke="#10b981" strokeWidth="8" strokeDasharray="25 100" strokeDashoffset="-45" />
              <circle r="16" cx="16" cy="16" fill="transparent" stroke="#f59e0b" strokeWidth="8" strokeDasharray="18 100" strokeDashoffset="-70" />
              <circle r="16" cx="16" cy="16" fill="transparent" stroke="#8b5cf6" strokeWidth="8" strokeDasharray="12 100" strokeDashoffset="-88" />
            </svg>
            <div className="absolute h-14 w-14 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center border border-gray-100 dark:border-gray-850">
              <span className="text-[9px] font-black uppercase text-gray-400">
                Top List
              </span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
