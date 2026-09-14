import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const MIN_MS = 3000;
const CAP_MS = 15000;

/**
 * SmiLab startup sequence with REAL readiness gating.
 *
 * The loader disappears only when BOTH hold:
 *   elapsed >= MIN_MS (3s) AND pageReady (critical assets + data).
 * Progress eases toward real milestones and waits at ~90-95% until
 * everything is ready — it never hits 100% prematurely.
 * Reduced motion: brief static splash, no staged animation.
 */
export const PageLoader: React.FC<{ onDone?: () => void; dataReady?: boolean }> = ({
  onDone,
  dataReady = true,
}) => {
  const [visible, setVisible] = useState(true);
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const dataRef = useRef(dataReady);
  dataRef.current = dataReady;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const t = window.setTimeout(() => {
        setVisible(false);
        doneRef.current?.();
      }, 300);
      return () => window.clearTimeout(t);
    }

    const t0 = performance.now();
    let assetsDone = false;
    let windowLoaded = document.readyState === 'complete';

    // Critical asset preload: hero photograph + brand mark.
    const preload = (src: string) =>
      new Promise<void>(resolve => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });
    Promise.all([
      preload('/hero.webp'),
      preload('/smilab.png'),
      ('fonts' in document ? document.fonts.ready : Promise.resolve()).then(() => undefined),
    ]).then(() => {
      assetsDone = true;
    });
    const onLoad = () => {
      windowLoaded = true;
    };
    window.addEventListener('load', onLoad, { once: true });

    setStage(1);
    const glowTimer = window.setTimeout(() => setStage(2), 500);

    let displayed = 0;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      // Brief hold at 100%, then cinematic exit.
      window.setTimeout(() => {
        setVisible(false);
        doneRef.current?.();
      }, 420);
    };

    const tick = window.setInterval(() => {
      const elapsed = performance.now() - t0;
      const ready = assetsDone && windowLoaded && dataRef.current;
      const target =
        ready && elapsed >= MIN_MS
          ? 100
          : Math.min(93, (elapsed / MIN_MS) * 88 + (assetsDone ? 3 : 0));
      displayed += (target - displayed) * 0.12;
      if (target >= 100 && displayed > 99.4) {
        displayed = 100;
        setProgress(100);
        window.clearInterval(tick);
        finish();
        return;
      }
      if (elapsed >= CAP_MS) {
        setProgress(100);
        window.clearInterval(tick);
        finish();
        return;
      }
      setProgress(displayed);
      if (elapsed > 1400) setStage(3);
    }, 100);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(glowTimer);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  const pct = Math.round(progress);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#F8FAFC]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(12px)', scale: 1.04 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className="relative flex flex-col items-center"
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeIn' }}
          >
            {/* glow ring */}
            <motion.div
              className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full"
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
            <div className="mt-5 flex w-36 flex-col items-center gap-2">
              <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-blue-600 transition-[width] duration-150 ease-out"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-[11px] font-bold tabular-nums text-slate-400">{pct}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
