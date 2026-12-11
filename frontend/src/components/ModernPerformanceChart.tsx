import React from 'react';
import { motion } from 'motion/react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { TrendingDown } from 'lucide-react';

interface ModernPerformanceChartProps {
  isDarkMode: boolean;
}

// Static data outside component — no new array reference on every render
const chartData = [
  { name: 'Sem 1', value: 7.8 },
  { name: 'Sem 2', value: 8.2 },
  { name: 'Sem 3', value: 8.5 },
  { name: 'Sem 4', value: 8.1 },
  { name: 'Sem 5', value: 8.7 },
  { name: 'Sem 6', value: 8.9 },
];

export function ModernPerformanceChart({ isDarkMode }: ModernPerformanceChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className={`rounded-2xl p-6 ${
        isDarkMode ? 'bg-gray-900/50 border border-gray-800' : 'bg-white'
      } shadow-xl`}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Average Performance Trend
        </h3>
        <div className="flex items-center gap-2">
          <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Semester-wise CGPA
          </span>
          <TrendingDown className="w-4 h-4 text-blue-500" />
        </div>
      </div>

      {/*
        Explicit pixel height so recharts always receives a non-zero dimension
        on first paint (avoids the "width(0)/height(0)" warning).

        No <defs> / <linearGradient> inside <AreaChart>: recharts renders its
        own internal <defs> (for clip paths) alongside any user-provided <defs>
        as flat SVG children — both end up with the auto-derived key "defs" →
        duplicate-key warning.  Using fillOpacity on <Area> directly produces
        an identical visual with zero internal-key conflicts.
      */}
      <ResponsiveContainer width="100%" height={256}>
        <AreaChart data={chartData}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={isDarkMode ? '#374151' : '#e5e7eb'}
            vertical={false}
          />
          <XAxis
            dataKey="name"
            stroke={isDarkMode ? '#6b7280' : '#9ca3af'}
            tick={{ fontSize: 12 }}
            axisLine={false}
          />
          <YAxis
            stroke={isDarkMode ? '#6b7280' : '#9ca3af'}
            tick={{ fontSize: 12 }}
            axisLine={false}
            domain={[7, 10]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
              border: 'none',
              borderRadius: '12px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            }}
            labelStyle={{ color: isDarkMode ? '#fff' : '#000' }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#3b82f6"
            strokeWidth={3}
            fill="#3b82f6"
            fillOpacity={0.15}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
