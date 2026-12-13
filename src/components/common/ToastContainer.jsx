import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="no-print fixed top-[70px] sm:top-20 inset-x-3 sm:inset-x-auto sm:end-4 z-[70] flex flex-col gap-2 sm:w-full sm:max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const isGold = toast.variant === 'gold';
          const isInfo = toast.variant === 'info';
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className={`w-full pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-elevated border ${
                isGold
                  ? 'bg-[#0F172A] text-white border-brand-gold/50'
                  : isInfo
                  ? 'bg-slate-900 text-white border-slate-700'
                  : 'bg-emerald-600 text-white border-emerald-500'
              }`}
            >
              {isGold ? (
                <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" />
              ) : isInfo ? (
                <Info className="w-4 h-4 text-blue-300 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
              )}
              <p className="text-xs sm:text-sm font-semibold flex-1 min-w-0 break-words">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="p-0.5 rounded hover:bg-white/15"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
