import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, LogOut, Menu, Moon, RotateCcw, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { usePwa } from '../../context/PwaContext';
import EfeLogo from '../common/EfeLogo';
import LanguageSwitcher from '../common/LanguageSwitcher';
import NotificationsMenu from '../common/NotificationsMenu';

export default function DashboardShell({
  roleLabel,
  roleSubtitle,
  navItems,
  bottomNavIds = null,
  activeTab,
  onTabChange,
  children,
}) {
  const {
    darkMode,
    toggleDarkMode,
    soundMuted,
    toggleSoundMuted,
    lang,
    isRtl,
    tr,
    activeRole,
    currentStudent,
    resetDemoData,
    logout,
  } = useApp();
  const { isStandalone, openInstallModal } = usePwa();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const installLabel = lang === 'en' ? 'Install App' : 'تثبيت التطبيق';
  const activeNavItem = navItems.find((n) => n.id === activeTab);

  const primaryBottomItems = bottomNavIds
    ? bottomNavIds.map((id) => navItems.find((n) => n.id === id)).filter(Boolean)
    : navItems.slice(0, 5);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-brand-surface dark:bg-slate-950 flex flex-col lg:flex-row">
      {/* Desktop Sidebar (RTL-aware) */}
      <aside
        className={`no-print hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 ${
          isRtl
            ? 'lg:right-0 border-l border-slate-200/90 dark:border-slate-800'
            : 'lg:left-0 border-r border-slate-200/90 dark:border-slate-800'
        } bg-white dark:bg-[#0F172A] text-slate-800 dark:text-slate-100 z-30`}
      >
        <div className="px-5 pt-5 pb-4 border-b border-slate-100 dark:border-slate-800">
          <EfeLogo size="sm" variant="badge" />
          <div className="mt-3.5 min-w-0">
            <p className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
              {roleLabel}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {roleSubtitle}
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                  active
                    ? 'bg-[#EEF2FF] text-[#1D35B3] dark:bg-slate-800 dark:text-white font-semibold border border-[#1D35B3]/15 dark:border-slate-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white font-medium'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#1D35B3] dark:text-[#FBBF24]' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge !== null && item.badge !== 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-bold tabular-nums ${
                      active
                        ? 'bg-[#1D35B3] text-white dark:bg-[#FBBF24] dark:text-[#0F172A]'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
          {!isStandalone && (
            <button
              type="button"
              onClick={openInstallModal}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#EEF2FF] hover:bg-blue-100 text-[#1D35B3] border border-[#1D35B3]/20 dark:bg-blue-950/50 dark:hover:bg-blue-950/80 dark:text-[#FBBF24] dark:border-blue-400/25 px-3 py-2 text-xs font-bold transition"
            >
              <Download className="w-3.5 h-3.5" />
              {installLabel}
            </button>
          )}
          <button
            type="button"
            onClick={resetDemoData}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 px-3 py-2 text-xs font-bold transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {tr.common.resetDemo}
          </button>
          <button
            type="button"
            onClick={logout}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/60 hover:bg-red-100 text-red-600 dark:bg-red-950/30 dark:hover:bg-red-950/60 dark:text-red-300 px-3 py-2 text-xs font-bold transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            {tr.auth.logout}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Overlay (RTL-aware) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="no-print fixed inset-0 z-50 lg:hidden flex justify-start">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: isRtl ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '100%' : '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 32 }}
              className="relative z-10 w-72 max-w-[85vw] border-e bg-white dark:bg-[#0F172A] text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-800 h-full flex flex-col p-4 shadow-2xl"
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
              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800 safe-bottom">
                <LanguageSwitcher variant="inline" onSelect={() => setMobileMenuOpen(false)} />
                {!isStandalone && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openInstallModal();
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#EEF2FF] hover:bg-blue-100 text-[#1D35B3] border border-[#1D35B3]/20 dark:bg-blue-950/50 dark:text-[#FBBF24] dark:border-blue-400/25 px-3 py-2.5 text-xs font-bold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {installLabel}
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleSoundMuted}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 px-3 py-2 text-xs font-bold"
                >
                  {soundMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  {soundMuted ? tr.common.unmuteSounds : tr.common.muteSounds}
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
                  {tr.common.resetDemo}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:hover:bg-red-950/70 dark:text-red-300 px-3 py-2.5 text-xs font-bold"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {tr.auth.logout}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area (RTL-aware padding) */}
      <div className={`flex-1 ${isRtl ? 'lg:pr-64' : 'lg:pl-64'} flex flex-col min-w-0`}>
        {/* Frosted Translucent Native App Top Bar */}
        <header className="no-print sticky top-0 z-20 bg-white/92 dark:bg-[#0F172A]/92 backdrop-blur-xl safe-top border-b border-slate-200/80 dark:border-slate-800 px-2.5 sm:px-6 min-h-14 sm:min-h-16 flex items-center">
          <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-1.5 sm:gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shrink-0"
                aria-label="Open navigation menu"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div className="lg:hidden shrink-0">
                <EfeLogo variant="mini" />
              </div>
              {activeNavItem && (
                <span className="lg:hidden text-xs font-extrabold text-slate-900 dark:text-white truncate max-w-[100px] sm:max-w-[160px]">
                  {activeNavItem.shortLabel || activeNavItem.label}
                </span>
              )}
              <div className="hidden lg:flex items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200">
                  {tr.auth.portals[activeRole] || roleLabel}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {activeRole === 'student' && currentStudent && (
                <div className="hidden md:flex items-center px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                  {currentStudent.streak}d streak · {currentStudent.xp.toLocaleString()} XP
                </div>
              )}

              {/* Language / Dialect Switcher (EN / مصري / سعودي) */}
              <LanguageSwitcher />

              <button
                type="button"
                onClick={toggleSoundMuted}
                title={soundMuted ? tr.common.unmuteSounds : tr.common.muteSounds}
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-brand-primary transition dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
                aria-label="Toggle sound effects"
              >
                {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <NotificationsMenu />

              <button
                type="button"
                onClick={toggleDarkMode}
                aria-label="Toggle dark mode"
                className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-brand-primary transition dark:bg-slate-800 dark:border-slate-700 dark:text-brand-gold"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={logout}
                title={tr.auth.logout}
                aria-label={tr.auth.logout}
                className="inline-flex items-center justify-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 text-red-600 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-950/60 text-xs font-bold transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{tr.auth.logout}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 min-w-0 w-full px-3 sm:px-6 py-5 sm:py-6 pb-app-nav lg:pb-8">
          <div className="max-w-7xl w-full min-w-0 mx-auto">{children}</div>
        </main>
      </div>

      {/* Native-Style Mobile Bottom Tab Bar */}
      <nav className="no-print lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800 shadow-[0_-6px_24px_-8px_rgba(15,23,42,0.12)] px-1.5 pt-1.5 pb-1.5 safe-bottom select-none">
        <div className="grid grid-cols-5 gap-1">
          {primaryBottomItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => onTabChange(item.id)}
                className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-[10px] font-bold transition ${
                  active
                    ? 'text-[#1D35B3] dark:text-[#FBBF24] bg-blue-50/90 dark:bg-slate-800/90'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobileBottomTabIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute -top-1.5 inset-x-4 h-0.5 rounded-full bg-[#1D35B3] dark:bg-[#FBBF24]"
                  />
                )}
                <Icon className="w-[18px] h-[18px] mb-0.5" strokeWidth={active ? 2.4 : 1.9} />
                <span className="truncate max-w-full">{item.shortLabel || item.label}</span>
                {item.badge ? (
                  <span className="absolute top-1 end-2.5 w-2 h-2 rounded-full bg-brand-coral ring-2 ring-white dark:ring-[#0F172A]" />
                ) : null}
              </motion.button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
