import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Globe, GraduationCap, Presentation, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ROLE_ICONS = {
  landing: Globe,
  student: GraduationCap,
  instructor: Presentation,
  admin: ShieldCheck,
};

const ROLE_IDS = ['landing', 'student', 'instructor', 'admin'];

export default function RoleSwitcher({ tone = 'light' }) {
  const { activeRole, setActiveRole, tr, isRtl } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const roles = ROLE_IDS.map((id) => ({
    id,
    icon: ROLE_ICONS[id],
    ...tr.roles[id],
  }));

  const current = roles.find((r) => r.id === activeRole) || roles[0];
  const CurrentIcon = current.icon;
  const onBlue = tone === 'onBlue';

  return (
    <div className="relative" ref={ref}>
      {/* Mobile Compact Dropdown Pill */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Switch demo role"
        className={`md:hidden inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-bold border transition ${
          onBlue
            ? 'bg-white/15 hover:bg-white/25 border-white/25 text-white'
            : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800 dark:bg-slate-800 dark:border-slate-700 dark:text-white'
        }`}
      >
        <CurrentIcon
          className={`w-3.5 h-3.5 shrink-0 ${
            onBlue ? 'text-[#FBBF24]' : 'text-[#1D35B3] dark:text-[#FBBF24]'
          }`}
        />
        <span className="truncate max-w-[68px]">{current.short}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className={`md:hidden absolute ${
              isRtl ? 'left-0' : 'right-0'
            } mt-2 w-60 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-elevated p-1.5 z-50`}
          >
            {roles.map((role) => {
              const Icon = role.icon;
              const active = activeRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => {
                    setActiveRole(role.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition ${
                    isRtl ? 'text-right' : 'text-left'
                  } ${
                    active
                      ? 'bg-[#1D35B3] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#FBBF24]' : 'text-[#1D35B3] dark:text-[#FBBF24]'
                    }`}
                  />
                  <div>
                    <p className="font-extrabold">{role.label}</p>
                    <p className={`text-[10px] ${active ? 'text-blue-100' : 'text-slate-400'}`}>
                      {role.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Segmented Pill */}
      <div
        role="tablist"
        aria-label="Quick Role Switcher"
        className={`hidden md:inline-flex items-center gap-1 rounded-full p-1 border ${
          onBlue
            ? 'bg-white/10 border-white/20 backdrop-blur-md'
            : 'bg-slate-100 border-slate-200 dark:bg-slate-800 dark:border-slate-700'
        }`}
      >
        {roles.map((role) => {
          const Icon = role.icon;
          const active = activeRole === role.id;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setActiveRole(role.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                active
                  ? onBlue
                    ? 'bg-white text-[#101E6B] shadow-sm font-extrabold'
                    : 'bg-[#1D35B3] text-white shadow-sm'
                  : onBlue
                  ? 'text-blue-100 hover:text-white hover:bg-white/10'
                  : 'text-slate-600 hover:text-[#1D35B3] hover:bg-white/70 dark:text-slate-300 dark:hover:bg-slate-700/60 dark:hover:text-white'
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 ${
                  active
                    ? onBlue
                      ? 'text-[#1D35B3]'
                      : 'text-[#FBBF24]'
                    : onBlue
                    ? 'text-[#FBBF24]'
                    : ''
                }`}
              />
              <span>{role.short}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
