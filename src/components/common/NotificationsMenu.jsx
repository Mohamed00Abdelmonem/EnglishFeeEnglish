import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, Calendar, CheckCheck, FileText, Flame, Info, MessageSquareHeart } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const TYPE_META = {
  session: { icon: Calendar, cls: 'bg-blue-100 text-brand-primary dark:bg-blue-950/60 dark:text-blue-300' },
  feedback: { icon: MessageSquareHeart, cls: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' },
  homework: { icon: FileText, cls: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300' },
  streak: { icon: Flame, cls: 'bg-orange-100 text-orange-600 dark:bg-orange-950/60 dark:text-orange-300' },
  info: { icon: Info, cls: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300' },
};

export default function NotificationsMenu() {
  const { data, markNotificationRead, markAllNotificationsRead, isRtl, tr } = useApp();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  const notifications = data.notifications || [];
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        className="relative inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-brand-primary hover:border-brand-primary/30 transition dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-brand-coral text-white text-[10px] font-bold flex items-center justify-center shadow">
            {unreadCount}
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-16 inset-x-3 sm:absolute sm:top-auto sm:inset-x-auto ${
              isRtl ? 'sm:left-0' : 'sm:right-0'
            } sm:mt-2 sm:w-96 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-elevated z-50 overflow-hidden`}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {tr.common.notifications}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {unreadCount > 0 ? `${unreadCount} ${tr.common.unreadUpdates}` : tr.common.allCaughtUp}
                </p>
              </div>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline dark:text-brand-gold"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  {tr.common.markAllRead}
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">No notifications yet.</div>
              ) : (
                notifications.map((notif) => {
                  const meta = TYPE_META[notif.type] || TYPE_META.info;
                  const Icon = meta.icon;
                  return (
                    <button
                      key={notif.id}
                      type="button"
                      onClick={() => markNotificationRead(notif.id)}
                      className={`w-full text-start px-4 py-3 flex items-start gap-3 transition hover:bg-slate-50 dark:hover:bg-slate-800/60 ${
                        !notif.read ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${meta.cls}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {notif.title}
                          </p>
                          <span className="text-[10px] text-slate-400 shrink-0">{notif.time}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                          {notif.body}
                        </p>
                      </div>
                      {!notif.read && (
                        <span className="w-2 h-2 rounded-full bg-brand-primary shrink-0 mt-2" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
