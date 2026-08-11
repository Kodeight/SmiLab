import { Transition, Variants } from 'motion/react';

/**
 * Standardized Framer Motion / Motion spring configurations for SmiLab.
 * Provides consistent, cohesive Apple-inspired physics and smooth spatial rhythm across UI transitions.
 */

export interface MotionPresetConfig {
  transition: Transition;
  initial?: Record<string, any>;
  animate?: Record<string, any>;
  exit?: Record<string, any>;
  whileHover?: Record<string, any>;
  whileTap?: Record<string, any>;
  variants?: Variants;
}

export const springPhysics = {
  /** Gentle spring for subtle fade & slide-ins (modals, tooltips, subtle popups) */
  gentle: {
    type: 'spring' as const,
    stiffness: 260,
    damping: 28,
    mass: 0.8,
  },
  /** Interactive spring for button clicks, card hovers, tactile feedback */
  interactive: {
    type: 'spring' as const,
    stiffness: 400,
    damping: 25,
    mass: 0.5,
  },
  /** Momentum spring for fluid navigation slide-overs, drawer menus, tab switching */
  momentum: {
    type: 'spring' as const,
    stiffness: 320,
    damping: 32,
    mass: 1.0,
    restDelta: 0.001,
  },
  /** Materialize spring for liquid scale-ups, frosted glass sheets, Apple modal overlays */
  materialize: {
    type: 'spring' as const,
    stiffness: 350,
    damping: 30,
    mass: 0.9,
  },
};

export const motionPresets = {
  gentle: {
    transition: springPhysics.gentle,
    initial: { opacity: 0, y: 12, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 8, scale: 0.98 },
  },
  interactive: {
    transition: springPhysics.interactive,
    whileHover: { scale: 1.02, y: -2 },
    whileTap: { scale: 0.97, y: 0 },
  },
  momentum: {
    transition: springPhysics.momentum,
    initial: { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -16 },
  },
  materialize: {
    transition: springPhysics.materialize,
    initial: { opacity: 0, scale: 0.92, filter: 'blur(8px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, scale: 0.94, filter: 'blur(6px)' },
  },
} as const;

export default motionPresets;
