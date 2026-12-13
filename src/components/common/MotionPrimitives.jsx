import React from 'react';
import { motion } from 'framer-motion';

export function PageTransition({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = '',
  stagger = 0.06,
  inView = true,
}) {
  const variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: stagger,
      },
    },
  };

  if (!inView) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="show"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 'some' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedProgressBar({
  percent = 0,
  trackClass = 'bg-slate-200 dark:bg-slate-700',
  barClass = 'bg-[#1D35B3] dark:bg-[#FBBF24]',
  heightClass = 'h-2.5',
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className={`${heightClass} rounded-full overflow-hidden ${trackClass}`}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className={`h-full rounded-full ${barClass}`}
      />
    </div>
  );
}

export function AudioEqualizer({
  active = false,
  bars = 10,
  barColor = 'bg-brand-gold',
  idleColor = 'bg-white/35',
  heightClass = 'h-6',
}) {
  return (
    <div className={`inline-flex items-center gap-1 ${heightClass}`} aria-hidden="true">
      {Array.from({ length: bars }, (_, idx) => {
        const peak = 0.45 + ((idx * 3) % 5) * 0.14;
        return (
          <motion.span
            key={idx}
            className={`w-1 rounded-full ${active ? barColor : idleColor}`}
            style={{ height: '100%', transformOrigin: 'center' }}
            animate={
              active
                ? {
                    scaleY: [0.28, peak, 0.35, Math.min(1, peak + 0.2), 0.3],
                  }
                : { scaleY: 0.28 + (idx % 3) * 0.12 }
            }
            transition={
              active
                ? {
                    duration: 0.75 + (idx % 4) * 0.12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: (idx % 5) * 0.06,
                  }
                : { duration: 0.25 }
            }
          />
        );
      })}
    </div>
  );
}
