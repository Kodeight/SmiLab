import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Premium SmiLab startup sequence — intentionally visible (~1400ms):
 * light backdrop → logo fades/scales in → blue glow ring → brief hold
 * → homepage reveals as the loader dissolves. No spinner.
 */
export const PageLoader: React.FC<{ onDone?: () => void }> = ({ onDone }) => {
  const [visible, setVisible] = useState(true);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const t = window.setTimeout(() => {
        setVisible(false);
        onDone?.();
      }, 200);
      return () => window.clearTimeout(t);
    }
    const timers = [
      window.setTimeout(() => setStage(1), 120), // logo in
      window.setTimeout(() => setStage(2), 480), // glow ring
      window.setTimeout(() => setStage(3), 1050), // hold + reveal
      window.setTimeout(() => {
        setVisible(false);
        onDone?.();
      }, 1400), // dissolve
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#F8FAFC]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center">
            {/* glow ring */}
            <motion.div
              className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={stage >= 2 ? { opacity: [0, 1, 0.55], scale: 1 } : {}}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.22) 0%, rgba(37,99,235,0) 70%)' }}
            />
            <motion.img
              src="/smilab.png"
              alt=""
              initial={{ opacity: 0, scale: 0.88, filter: 'blur(6px)' }}
              animate={stage >= 1 ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              className="relative h-20 w-auto object-contain"
            />
            <motion.div
              className="mt-5 h-1 w-28 overflow-hidden rounded-full bg-slate-200"
              initial={{ opacity: 0 }}
              animate={stage >= 1 ? { opacity: 1 } : {}}
            >
              <motion.div
                className="h-full w-full origin-left rounded-full bg-blue-600"
                initial={{ scaleX: 0 }}
                animate={stage >= 1 ? { scaleX: stage >= 3 ? 1 : 0.7 } : {}}
                transition={{ duration: stage >= 3 ? 0.35 : 0.9, ease: 'easeInOut' }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
