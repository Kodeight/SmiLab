import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Premium Apple-style startup loader.
 * Fast (~900ms), logo scale/opacity + soft blue glow, then dissolves.
 * Respects prefers-reduced-motion via CSS + instant dismiss.
 */
export const PageLoader: React.FC<{ onDone?: () => void }> = ({ onDone }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, reduced ? 150 : 950);
    return () => window.clearTimeout(t);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#F8FAFC]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-blue-500/20 blur-2xl" />
              <img src="/smilab.png" alt="" className="relative h-16 w-auto object-contain" />
            </div>
            <div className="h-1 w-24 overflow-hidden rounded-full bg-slate-200">
              <motion.div
                className="h-full w-full origin-left rounded-full bg-blue-600"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
