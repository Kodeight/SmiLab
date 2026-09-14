import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, useInView } from 'motion/react';
import { ArrowRight, Award, CalendarCheck, HeartPulse, Star, Users } from 'lucide-react';
import type { DentalService, Doctor } from '../types';
import { useI18n } from '../i18n';
import { HeroBookingWidget, type BookingPrefill } from './HeroBookingWidget';

interface HeroSectionProps {
  doctors?: Doctor[];
  services: DentalService[];
  onOpenBooking: (prefill?: BookingPrefill | string, serviceId?: string) => void;
  onOpenAiAssistant?: () => void;
  /** Gated by the page loader — entrances play as the loader dissolves. */
  active?: boolean;
}

function useCountUp(target: number, start: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  const reduceMotion = useReducedMotion();
  React.useEffect(() => {
    if (!start) return;
    if (reduceMotion) {
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration, reduceMotion]);
  return value;
}

const StatItem: React.FC<{ target: number; suffix: string; label: string; Icon: React.ElementType; tint: string; index: number; started: boolean }> = ({
  target, suffix, label, Icon, tint, index, started,
}) => {
  const reduceMotion = useReducedMotion();
  const value = useCountUp(target, started, 1200 + index * 150);
  const display = `${value.toLocaleString('en-US')}${suffix}`;
  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={started ? { opacity: 1, y: 0 } : {}}
      transition={{ type: 'spring', stiffness: 260, damping: 28, delay: index * 0.08 }}
      className={`flex items-center gap-4 rounded-2xl px-4 py-3 ${index > 0 ? 'lg:border-l lg:border-slate-200/80' : ''}`}
    >
      <motion.span
        initial={reduceMotion ? false : { scale: 0.7 }}
        animate={started ? { scale: 1 } : {}}
        transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 + index * 0.08 }}
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${tint}`}
      >
        <Icon className="h-5 w-5" />
      </motion.span>
      <div className="min-w-0">
        <p className="text-2xl font-black leading-none tracking-tight text-slate-950" aria-label={`${display} ${label}`}>{display}</p>
        <p className="mt-1 truncate text-xs font-semibold text-slate-500">{label}</p>
      </div>
    </motion.div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({ doctors = [], services = [], onOpenBooking, active = true }) => {
  const { t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  // Failsafe: entrances must play even if the loader signal ever stalls.
  const [forceOn, setForceOn] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setForceOn(true), 4500);
    return () => window.clearTimeout(t);
  }, []);
  const on = active || forceOn;

  // Scroll-linked: background drifts slower than foreground (subtle).
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '12%']);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -36]);

  // Pointer glow (desktop, restrained).
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const handlePointerMove = (e: React.PointerEvent) => {
    if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPointer({ x: (e.clientX - rect.left) / rect.width - 0.5, y: (e.clientY - rect.top) / rect.height - 0.5 });
  };

  const avatarSources = doctors.slice(0, 5).map(d => d.avatar).filter(Boolean);
  // Real portrait photos for any empty slot (never initial-letter placeholders).
  const FALLBACK_PFPS = [
    '/images/remote/photo-1494790108377-be9c29b29330.jpg',
    '/images/remote/photo-1507003211169-0a1dd7228f2d.jpg',
    '/images/remote/photo-1534528741775-53994a69daeb.jpg',
    '/images/remote/photo-1517841905240-472988babdf9.jpg',
  ];
  const heroAvatars = Array.from(
    { length: 5 },
    (_, i) => avatarSources[i] || FALLBACK_PFPS[i % FALLBACK_PFPS.length],
  );
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-40px' });
  const stats = [
    { target: 2000, suffix: '+', label: t('hero.stat1'), icon: Users, tint: 'bg-blue-50 text-blue-600' },
    { target: 15, suffix: '+', label: t('hero.stat2'), icon: Award, tint: 'bg-sky-50 text-sky-600' },
    { target: 12500, suffix: '+', label: t('hero.stat3'), icon: CalendarCheck, tint: 'bg-emerald-50 text-emerald-600' },
    { target: 98, suffix: '%', label: t('hero.stat4'), icon: HeartPulse, tint: 'bg-violet-50 text-violet-600' },
  ];

  // Headline split into staggered reveal lines:
  // "Votre sourire." / "Parfaitement" / "planifié."
  const title2Words = t('hero.title2').split(' ').filter(Boolean);
  const headlineLines = [t('hero.title1')];
  if (title2Words.length <= 1) headlineLines.push(t('hero.title2'));
  else if (title2Words.length === 2) headlineLines.push(title2Words[0], title2Words[1]);
  else headlineLines.push(title2Words.slice(0, -1).join(' '), title2Words[title2Words.length - 1]);

  const lineReveal = {
    hidden: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: '110%', filter: 'blur(6px)' },
    show: (i: number) => ({
      opacity: 1,
      y: '0%',
      filter: 'blur(0px)',
      transition: { type: 'spring' as const, stiffness: 210, damping: 27, delay: 0.1 + i * 0.12 },
    }),
  };
  // Cinematic sequence plays as the loader dissolves.
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.09, delayChildren: 0.15 } },
  };
  const fadeBlurUp = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, filter: 'blur(8px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { type: 'spring' as const, stiffness: 230, damping: 27 } },
  };

  return (
    <section ref={sectionRef} onPointerMove={handlePointerMove} className="relative -mt-20 overflow-hidden bg-[#F8FAFC]">
      {/* ============ FULL-BLEED PHOTOGRAPHIC LAYER (desktop) ============ */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 hidden lg:block" aria-hidden="true">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0.55, scale: 1.06, filter: 'blur(20px)' }}
          animate={on ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          className="absolute inset-0"
        >
          <motion.img
            src="/hero.webp"
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover"
            style={{ objectPosition: '60% 20%' }}
            animate={on && !prefersReducedMotion ? { scale: [1, 1.03, 1] } : undefined}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        {/* Directional readability gradient: solid white LEFT, soft CENTER, clear RIGHT */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F8FAFC_0%,rgba(248,250,252,0.7)_30%,rgba(248,250,252,0)_60%,rgba(248,250,252,0)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F8FAFC]/50 via-transparent to-transparent" />
        {!prefersReducedMotion && (
          <div
            className="absolute h-[420px] w-[420px] rounded-full bg-blue-200/25 blur-3xl transition-transform duration-300 ease-out"
            style={{ transform: `translate(calc(60vw + ${pointer.x * 50}px), calc(10vh + ${pointer.y * 36}px))` }}
          />
        )}
      </motion.div>

      {/* Mobile light wash (content sits on light bg, image is an inline block below) */}
      <div className="pointer-events-none absolute inset-0 lg:hidden" aria-hidden="true">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-sky-100/80 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      </div>

      {/* ============ FOREGROUND ============ */}
      <motion.div
        style={{ y: contentY }}
        className="relative mx-auto flex min-h-[100svh] w-full max-w-[1320px] flex-col justify-center px-4 pb-8 pt-24 sm:px-6 lg:px-8 lg:pt-28"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* LEFT — headline column over clean light space */}
          <motion.div variants={container} initial="hidden" animate={on ? 'show' : 'hidden'} className="max-w-2xl lg:col-span-6">
            <h1 className="mt-5 text-[clamp(2.6rem,5.2vw,4.9rem)] font-black leading-[1.04] tracking-[-0.04em] text-slate-950">
              {headlineLines.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${i === 0 ? '' : 'text-blue-600'}`}
                    variants={lineReveal}
                    initial="hidden"
                    animate={on ? 'show' : 'hidden'}
                    custom={i}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p variants={fadeBlurUp} className="mt-4 max-w-[540px] text-base leading-7 text-body sm:text-lg sm:leading-8">
              {t('hero.copy')}
            </motion.p>

            <motion.div variants={fadeBlurUp} className="mt-6 flex flex-wrap items-center gap-3">
              <button onClick={() => onOpenBooking()} className="apple-btn-primary inline-flex min-h-12 items-center gap-2 px-7 text-sm">
                {t('hero.primary')}
                <motion.span
                  className="grid h-6 w-6 place-items-center rounded-full bg-white/25"
                  animate={prefersReducedMotion ? undefined : { x: [0, 4, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </motion.span>
              </button>
            </motion.div>

            <motion.div variants={fadeBlurUp} className="mt-7 flex items-center gap-4">
              <div className="flex -space-x-3">
                {heroAvatars.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="SmiLab patient"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={e => {
                      const el = e.currentTarget;
                      if (!el.dataset.fbk) {
                        el.dataset.fbk = '1';
                        el.src = FALLBACK_PFPS[(i + 1) % FALLBACK_PFPS.length];
                      }
                    }}
                    className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
                  />
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 text-amber-400" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-600">{t('hero.rating')}</p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT — studio interior; widget sits low, clear of the chair/monitor focal area */}
          <div className="lg:col-span-6">
            {/* Mobile inline image (order: after social proof, before widget) */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, filter: 'blur(16px)' }}
              animate={on ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
              className="relative overflow-hidden rounded-[28px] shadow-[0_32px_64px_-28px_rgba(15,23,42,0.4)] lg:hidden"
            >
              <img src="/hero.webp" alt={t('hero.alt')} loading="eager" className="h-[300px] w-full object-cover object-top sm:h-[380px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-white/25 via-transparent to-transparent" aria-hidden="true" />
            </motion.div>

            {/* Desktop widget: low-right over the cabinetry, gently floating */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 30, scale: 0.96 }}
              animate={on ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ type: 'spring', stiffness: 220, damping: 26, delay: 0.7 }}
              className="mt-4 flex justify-start lg:mt-0 lg:justify-end lg:pt-24"
            >
              <div style={prefersReducedMotion ? undefined : { transform: `translate(${pointer.x * 6}px, ${pointer.y * 6}px)` }}>
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -9, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <HeroBookingWidget doctors={doctors} services={services} onBook={prefill => onOpenBooking(prefill)} />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating glass statistics bar */}
        <motion.div
          ref={statsRef}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 26, filter: 'blur(8px)' }}
          animate={statsInView && on ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ type: 'spring', stiffness: 230, damping: 27 }}
          className="relative z-10 mt-8"
        >
          <div className="rounded-[28px] border border-white/80 bg-white/75 p-3 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.25)] backdrop-blur-2xl sm:p-4">
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-0">
              {stats.map((stat, i) => (
                <StatItem key={stat.label} target={stat.target} suffix={stat.suffix} label={stat.label} Icon={stat.icon} tint={stat.tint} index={i} started={statsInView && on} />
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

    </section>
  );
};
