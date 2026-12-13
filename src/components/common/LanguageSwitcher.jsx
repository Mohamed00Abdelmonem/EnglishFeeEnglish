import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LANGUAGE_OPTIONS } from '../../utils/i18n';

export default function LanguageSwitcher({ variant = 'dropdown', tone = 'default', onSelect }) {
  const { lang, setLang, isRtl } = useApp();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const currentOpt =
    LANGUAGE_OPTIONS.find((opt) => opt.id === lang) || LANGUAGE_OPTIONS[0];

  const handleChoose = (id) => {
    setLang(id);
    setOpen(false);
    if (onSelect) onSelect(id);
  };

  if (variant === 'inline') {
    return (
      <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        {LANGUAGE_OPTIONS.map((opt) => {
          const active = lang === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleChoose(opt.id)}
              className={`py-1.5 px-2 rounded-md text-xs font-bold transition ${
                active
                  ? 'bg-[#1D35B3] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
              }`}
            >
              {opt.short}
            </button>
          );
        })}
      </div>
    );
  }

  const isDarkTrigger = tone === 'onDark';

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Select language or dialect"
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 h-8 sm:h-9 px-2.5 rounded-lg border text-[11px] sm:text-xs font-bold transition ${
          isDarkTrigger
            ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
        }`}
      >
        <Globe
          className={`w-3.5 h-3.5 ${
            isDarkTrigger ? 'text-[#FBBF24]' : 'text-[#1D35B3] dark:text-[#FBBF24]'
          }`}
        />
        <span>{currentOpt.short}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform ${
            isDarkTrigger ? 'text-blue-200' : 'text-slate-400'
          } ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          className={`absolute ${
            isRtl ? 'left-0' : 'right-0'
          } mt-1.5 w-44 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-elevated py-1 z-50`}
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = lang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleChoose(opt.id)}
                className={`w-full px-3 py-2 flex items-center justify-between gap-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#EEF2FF] text-[#1D35B3] dark:bg-slate-800 dark:text-[#FBBF24] font-bold'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <span>{opt.label}</span>
                {active ? (
                  <Check className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <span className="text-[10px] font-bold text-slate-400">{opt.short}</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
