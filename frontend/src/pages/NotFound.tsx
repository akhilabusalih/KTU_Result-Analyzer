import React from 'react';
import { useNavigate, useLocation } from 'react-router';
import { motion } from 'motion/react';
import {
  SearchX,
  Home,
  LayoutDashboard,
  TrendingUp,
  FileText,
  Users,
  ArrowLeft,
  Compass,
  GraduationCap,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const quickLinks = [
  {
    icon: LayoutDashboard,
    label: 'Dashboard',
    description: 'Return to your main hub',
    path: '/dashboard',
    color: 'blue',
  },
  {
    icon: FileText,
    label: 'Results',
    description: 'Upload & analyze PDFs',
    path: '/dashboard/results',
    color: 'indigo',
  },
  {
    icon: TrendingUp,
    label: 'Analytics',
    description: 'Performance insights',
    path: '/dashboard/analytics',
    color: 'violet',
  },
  {
    icon: Users,
    label: 'Students',
    description: 'Manage student records',
    path: '/dashboard/students',
    color: 'sky',
  },
];

const floatingOrbs = [
  { size: 320, top: '-10%', left: '-8%', delay: 0, duration: 8 },
  { size: 240, top: '55%', right: '-6%', delay: 1.5, duration: 10 },
  { size: 180, bottom: '5%', left: '30%', delay: 0.8, duration: 9 },
  { size: 140, top: '20%', right: '22%', delay: 2.2, duration: 7 },
];

export function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDarkMode } = useTheme();

  const attemptedPath = location.pathname;

  return (
    <div
      className={`relative min-h-screen overflow-hidden transition-colors ${
        isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
      }`}
    >
      {/* ── Ambient orbs ── */}
      {floatingOrbs.map((orb, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: (orb as { left?: string }).left,
            right: (orb as { right?: string }).right,
            bottom: (orb as { bottom?: string }).bottom,
            background: isDarkMode
              ? 'radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(59,130,246,0.10) 0%, transparent 70%)',
          }}
          animate={{ y: [0, -18, 0], scale: [1, 1.04, 1] }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* ── Dot grid ── */}
      <div
        className="pointer-events-none absolute inset-0 dot-grid-bg"
        data-dark={isDarkMode ? 'true' : 'false'}
        style={{
          backgroundImage: `radial-gradient(circle, ${
            isDarkMode ? 'rgba(148,163,184,0.08)' : 'rgba(100,116,139,0.12)'
          } 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />

      {/* ── Top-left brand mark ── */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute top-8 left-8 flex items-center gap-3 cursor-pointer"
        onClick={() => navigate('/')}
      >
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <span
          className={`text-sm font-semibold tracking-tight ${
            isDarkMode ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          ScoreSight
        </span>
      </motion.div>

      {/* ── Main content ── */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-24">

        {/* Icon block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
          className="mb-8 w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30"
        >
          <SearchX className="w-8 h-8 text-white" />
        </motion.div>

        {/* Giant 404 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative select-none mb-2"
        >
          {/* Shadow layer */}
          <span
            className="absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
            style={{
              fontSize: 'clamp(7rem, 18vw, 13rem)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: 'transparent',
              WebkitTextStroke: isDarkMode
                ? '1px rgba(59,130,246,0.12)'
                : '1px rgba(59,130,246,0.08)',
              filter: 'blur(1px)',
              transform: 'translate(3px, 4px)',
            }}
          >
            404
          </span>

          {/* Main text */}
          <motion.span
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              fontSize: 'clamp(7rem, 18vw, 13rem)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              background: isDarkMode
                ? 'linear-gradient(135deg, #60a5fa 0%, #818cf8 40%, #a78bfa 100%)'
                : 'linear-gradient(135deg, #2563eb 0%, #4f46e5 50%, #7c3aed 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              display: 'block',
            }}
          >
            404
          </motion.span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className={`mb-3 text-center ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
          style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em' }}
        >
          Page Not Found
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className={`mb-4 max-w-md text-center text-base leading-relaxed ${
            isDarkMode ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          The page you're looking for doesn't exist or has been moved. Let's
          get you back on track.
        </motion.p>

        {/* Attempted path pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className={`mb-10 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono border ${
            isDarkMode
              ? 'bg-slate-800 border-slate-700 text-slate-400'
              : 'bg-white border-slate-200 text-slate-500 shadow-sm'
          }`}
        >
          <Compass className="w-3.5 h-3.5 flex-shrink-0 text-blue-500" />
          <span className="truncate max-w-[260px]">{attemptedPath}</span>
          <span
            className={`ml-1 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
              isDarkMode
                ? 'bg-red-500/20 text-red-400'
                : 'bg-red-50 text-red-500'
            }`}
          >
            NOT FOUND
          </span>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.46 }}
          className="flex items-center gap-3 mb-14"
        >
          <button
            onClick={() => navigate(-1 as never)}
            className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium border transition-colors ${
              isDarkMode
                ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>

          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Dashboard
          </button>
        </motion.div>

        {/* Quick-links grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="w-full max-w-2xl"
        >
          <p
            className={`mb-4 text-center text-xs font-semibold uppercase tracking-widest ${
              isDarkMode ? 'text-slate-600' : 'text-slate-400'
            }`}
          >
            Quick Navigation
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {quickLinks.map((link, i) => (
              <motion.button
                key={link.path}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(link.path)}
                className={`flex flex-col items-center gap-2.5 rounded-2xl border p-4 text-center transition-colors ${
                  isDarkMode
                    ? 'bg-slate-800/60 border-slate-700 hover:bg-slate-800 hover:border-blue-500/40'
                    : 'bg-white border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isDarkMode ? 'bg-blue-500/15' : 'bg-blue-50'
                  }`}
                >
                  <link.icon
                    className={`w-5 h-5 ${
                      isDarkMode ? 'text-blue-400' : 'text-blue-600'
                    }`}
                  />
                </div>
                <div>
                  <p
                    className={`text-xs font-semibold ${
                      isDarkMode ? 'text-slate-200' : 'text-slate-800'
                    }`}
                  >
                    {link.label}
                  </p>
                  <p
                    className={`text-[11px] mt-0.5 ${
                      isDarkMode ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    {link.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
