import React, { useRef } from 'react';
import { motion, useReducedMotion, useMotionValue, useSpring } from 'motion/react';
import { springPhysics } from '../config/motionPresets';

/* ------------------------------------------------------------------ */
/* Reveal — scroll-triggered entrance with direction + blur personality */
/* ------------------------------------------------------------------ */
type RevealDir = 'up' | 'left' | 'right' | 'none' | 'scale';

export const Reveal: React.FC<{
  dir?: RevealDir;
  delay?: number;
  y?: number;
  className?: string;
  children: React.ReactNode;
}> = ({ dir = 'up', delay = 0, y = 28, className, children }) => {
  const reduce = useReducedMotion();
  const offset =
    dir === 'up' ? { y } : dir === 'left' ? { x: -36 } : dir === 'right' ? { x: 36 } : {};
  const scale = dir === 'scale' ? { scale: 0.94 } : {};
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, filter: 'blur(10px)', ...offset, ...scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-64px' }}
      transition={{ ...springPhysics.gentle, delay }}
    >
      {children}
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/* Stagger — container + items that reveal sequentially                 */
/* ------------------------------------------------------------------ */
export const Stagger: React.FC<{
  className?: string;
  gap?: number;
  children: React.ReactNode;
}> = ({ className, gap = 0.09, children }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-64px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : gap } } }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  className?: string;
  dir?: RevealDir;
  children: React.ReactNode;
}> = ({ className, dir = 'up', children }) => {
  const reduce = useReducedMotion();
  const offset =
    dir === 'up' ? { y: 26 } : dir === 'left' ? { x: -30 } : dir === 'right' ? { x: 30 } : {};
  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, filter: 'blur(8px)', ...offset },
        show: {
          opacity: 1,
          x: 0,
          y: 0,
          filter: 'blur(0px)',
          transition: springPhysics.gentle,
        },
      }}
    >
      {children}
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/* TiltCard — restrained Apple-like pointer tilt (±4deg max).           */
/* Springs retarget from live values so the effect is interruptible.    */
/* Fine pointers only; touch devices get plain static cards.            */
/* ------------------------------------------------------------------ */
export const TiltCard: React.FC<{
  className?: string;
  max?: number;
  children: React.ReactNode;
}> = ({ className = '', max = 4, children }) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 320, damping: 26, mass: 0.6 });
  const sry = useSpring(ry, { stiffness: 320, damping: 26, mass: 0.6 });

  const canTilt = () =>
    !reduce &&
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches;

  const onMove = (e: React.PointerEvent) => {
    if (!canTilt() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduce ? undefined : { rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      className={`${className} will-change-transform`}
    >
      {children}
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/* SectionHeading — eyebrow / title / copy with blur-rise hierarchy     */
/* ------------------------------------------------------------------ */
export const SectionHeading: React.FC<{
  eyebrow: string;
  title: string;
  copy?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}> = ({ eyebrow, title, copy, align = 'left', dark = false }) => (
  <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
    <Reveal>
      <p className="text-xs font-black uppercase tracking-[0.22em] text-blue-600">{eyebrow}</p>
    </Reveal>
    <Reveal delay={0.08}>
      <h2
        className={`mt-4 whitespace-pre-line text-[clamp(2rem,4vw,3.75rem)] font-black leading-[1.02] tracking-[-0.03em] ${
          dark ? 'text-white' : 'text-slate-950'
        }`}
      >
        {title}
      </h2>
    </Reveal>
    {copy && (
      <Reveal delay={0.16}>
        <p className={`mt-4 text-base leading-7 sm:text-lg ${dark ? 'text-white/70' : 'text-slate-600'}`}>
          {copy}
        </p>
      </Reveal>
    )}
  </div>
);
