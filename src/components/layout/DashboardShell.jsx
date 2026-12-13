import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Menu, Moon, RotateCcw, Sun, Volume2, VolumeX, X, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import EfeLogo from '../common/EfeLogo';
import NotificationsMenu from '../common/NotificationsMenu';
import RoleSwitcher from '../common/RoleSwitcher';

export default function DashboardShell({
  roleLabel,
  roleSubtitle,
  navItems,
  activeTab,
  onTabChange,
  children,
}) {
  const {
    darkMode,
    toggleDarkMode,
    soundMuted,
    toggleSoundMuted,
    activeRole,
    currentStudent,
    resetDemoData,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryBottomItems = navItems.slice(0, 5);

  return (
    <div className="min-h-screen bg-brand-surface dark:bg-slate-950 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white dark:bg-[#0F172A] text-slate-800 dark:text-slate-100 border-r border-slate-200/90 dark:border-slate-800 z-30">
        <div className="px-5 pt-5 pb-4 border-b border-slate-100 dark:border-slate-800">
          <EfeLogo size="sm" variant="badge" />
          <div className="mt-3.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-slate-900 dark:text-white truncate">{roleLabel}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{roleSubtitle}</p>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              LIVE
            </span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => onTabChange(item.id)}
                className={`relative w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? 'text-[#1D35B3] dark:text-white font-bold'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="efeActiveNav"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#EEF2FF] dark:bg-[#1D35B3]/30 border border-[#1D35B3]/15 dark:border-[#1D35B3]/40"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#1D35B3] dark:text-[#FBBF24]' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge !== null && item.badge !== 0 && (
                  <span
                    className={`relative z-10 px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                      active
                        ? 'bg-[#1D35B3] text-white dark:bg-[#FBBF24] dark:text-[#0F172A]'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-[#FBBF24]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </motion.button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={resetDemoData}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 px-3 py-2 text-xs font-bold transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Data
          </motion.button>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="no-print fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 32 }}
              className="relative z-10 w-72 max-w-[85vw] bg-white dark:bg-[#0F172A] text-slate-800 dark:text-slate-100 border-r border-slate-200 dark:border-slate-800 h-full flex flex-col p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <EfeLogo size="sm" variant="badge" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onTabChange(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                        active
                          ? 'bg-[#EEF2FF] text-[#1D35B3] font-bold dark:bg-[#1D35B3]/30 dark:text-white'
                          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className={`w-4 h-4 ${
                            active ? 'text-[#1D35B3] dark:text-[#FBBF24]' : 'text-slate-400'
                          }`}
                        />
                        {item.label}
                      </span>
                      {item.badge ? (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                            active
                              ? 'bg-[#1D35B3] text-white dark:bg-[#FBBF24] dark:text-[#0F172A]'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-[#FBBF24]'
                          }`}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </nav>
              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={toggleSoundMuted}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 px-3 py-2 text-xs font-bold"
                >
                  {soundMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  {soundMuted ? 'Unmute Game Sounds' : 'Mute Game Sounds'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetDemoData();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 px-3 py-2.5 text-xs font-bold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Demo Data
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Glass Top Bar */}
        <header className="no-print sticky top-0 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 px-3 sm:px-6 h-14 sm:h-16 flex items-center">
          <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shrink-0"
                aria-label="Open navigation menu"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div className="lg:hidden shrink-0">
                <EfeLogo variant="mini" />
              </div>
              <div className="hidden lg:block">
                <RoleSwitcher />
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <div className="lg:hidden">
                <RoleSwitcher />
              </div>

              {activeRole === 'student' && currentStudent && (
                <div className="hidden md:flex items-center gap-2">
                  <motion.span
                    whileHover={{ scale: 1.04 }}
                    className="inline-flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300"
                  >
                    <Flame className="w-3.5 h-3.5 text-orange-500" />
                    {currentStudent.streak}-Day Streak
                  </motion.span>
                  <motion.span
                    whileHover={{ scale: 1.04 }}
                    className="inline-flex items-center gap-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-3 py-1 text-xs font-bold text-brand-primary dark:text-blue-300"
                  >
                    <Zap className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                    {currentStudent.xp.toLocaleString()} XP
                  </motion.span>
                </div>
              )}

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={toggleSoundMuted}
                title={soundMuted ? 'Unmute game sounds' : 'Mute game sounds'}
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-brand-primary transition dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
                aria-label="Toggle sound effects"
              >
                {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </motion.button>

              <NotificationsMenu />

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={toggleDarkMode}
                aria-label="Toggle dark mode"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-brand-primary transition dark:bg-slate-800 dark:border-slate-700 dark:text-brand-gold"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </motion.button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 sm:px-6 py-6 pb-28 lg:pb-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>

      {/* Floating Mobile Bottom Dock */}
      <nav className="no-print lg:hidden fixed bottom-3 inset-x-3 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700/80 rounded-2xl shadow-elevated px-2 py-1.5">
        <div className="grid grid-cols-5 gap-1">
          {primaryBottomItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-[10px] font-bold transition ${
                  active
                    ? 'text-brand-primary dark:text-brand-gold bg-blue-50/80 dark:bg-slate-800'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="truncate max-w-full">{item.shortLabel || item.label}</span>
                {item.badge ? (
                  <span className="absolute top-1 right-2.5 w-2 h-2 rounded-full bg-brand-coral" />
                ) : null}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
