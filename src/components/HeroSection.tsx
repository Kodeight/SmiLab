import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, useInView, AnimatePresence } from 'motion/react';
import { ArrowRight, Award, CalendarCheck, HeartPulse, Play, Sparkles, Star, Users, X } from 'lucide-react';
import type { DentalService, Doctor } from '../types';
import { useI18n } from '../i18n';
import { HeroBookingWidget, type BookingPrefill } from './HeroBookingWidget';

interface HeroSectionProps {
  doctors?: Doctor[];
  services: DentalService[];
  onOpenBooking: (prefill?: BookingPrefill | string, serviceId?: string) => void;
  onOpenAiAssistant?: () => void;
}

function useCountUp(target: number, start: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (!start) return;
    if (reduceMotion) {
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration, reduceMotion]);
  return value;
}

const StatItem: React.FC<{ target: number; suffix: string; label: string; Icon: React.ElementType; index: number; started: boolean }> = ({
  target,
  suffix,
  label,
  Icon,
  index,
  started,
}) => {
  const reduceMotion = useReducedMotion();
  const value = useCountUp(target, started, 1200 + index * 150);
  const display = `${value.toLocaleString('en-US')}${suffix}`;
  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={started ? { opacity: 1, y: 0 } : {}}
      transition={{ type: 'spring', stiffness: 260, damping: 28, delay: index * 0.08 }}
      className={`flex items-center gap-4 rounded-2xl px-4 py-3.5 ${index > 0 ? 'lg:border-l lg:border-slate-200/80' : ''}`}
    >
      <motion.span
        initial={reduceMotion ? false : { scale: 0.8 }}
        animate={started ? { scale: 1 } : {}}
        transition={{ type: 'spring', stiffness: 400, damping: 22, delay: 0.1 + index * 0.08 }}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600"
      >
        <Icon className="h-5 w-5" />
      </motion.span>
      <div className="min-w-0">
        <p className="text-2xl font-black leading-none tracking-tight text-slate-950" aria-label={`${display} ${label}`}>
          {display}
        </p>
        <p className="mt-1 truncate text-xs font-semibold text-slate-500">{label}</p>
      </div>
    </motion.div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({ doctors = [], services = [], onOpenBooking }) => {
  const { t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  // Subtle scroll parallax: image drifts slower than foreground.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 60]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -30]);

  // Subtle pointer interaction (desktop only, extremely restrained).
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const handlePointerMove = (e: React.PointerEvent) => {
    if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const avatarSources = doctors.slice(0, 5).map(d => d.avatar).filter(Boolean);

  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-80px' });

  const stats = [
    { target: 2000, suffix: '+', label: t('hero.stat1'), icon: Users },
    { target: 15, suffix: '+', label: t('hero.stat2'), icon: Award },
    { target: 12500, suffix: '+', label: t('hero.stat3'), icon: CalendarCheck },
    { target: 98, suffix: '%', label: t('hero.stat4'), icon: HeartPulse },
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08, delayChildren: 0.15 } },
  };
  const fadeBlurUp = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22, filter: 'blur(6px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { type: 'spring' as const, stiffness: 240, damping: 28 } },
  };

  return (
    <section ref={sectionRef} onPointerMove={handlePointerMove} className="relative -mt-20 overflow-hidden bg-[#F8FAFC]">
      {/* Subtle cyan/blue atmospheric lighting + pointer-follow glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-sky-100/80 blur-3xl" />
        <div className="absolute right-0 top-1/4 h-[460px] w-[460px] rounded-full bg-blue-100/60 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-[420px] w-[420px] rounded-full bg-sky-50 blur-3xl" />
        {!prefersReducedMotion && (
          <div
            className="absolute h-[380px] w-[380px] rounded-full bg-blue-200/30 blur-3xl transition-transform duration-300 ease-out"
            style={{ transform: `translate(calc(50vw + ${pointer.x * 60}px), calc(120px + ${pointer.y * 40}px))` }}
          />
        )}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 pt-28 md:pt-32 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:pb-24">
          {/* LEFT — Content */}
          <motion.div variants={container} initial="hidden" animate="show" style={{ y: contentY }} className="max-w-2xl">
            <motion.div
              variants={fadeBlurUp}
              className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-xs font-bold text-slate-700 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.15)] backdrop-blur-xl"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-blue-600/10 text-blue-600">
                <Sparkles className="h-3 w-3" />
              </span>
              {t('hero.trust')}
            </motion.div>

            {/* Elegant two-line headline — never the stacked 4-line layout */}
            <motion.h1
              variants={fadeBlurUp}
              className="mt-6 text-[clamp(2.75rem,5.5vw,5.25rem)] font-black leading-[1.02] tracking-[-0.04em] text-slate-950"
            >
              <span className="block">{t('hero.title1')}</span>
              <span className="block text-blue-600">{t('hero.title2')}</span>
            </motion.h1>

            <motion.p variants={fadeBlurUp} className="mt-5 max-w-[560px] text-lg leading-8 text-slate-600">
              {t('hero.copy')}
            </motion.p>

            <motion.div variants={fadeBlurUp} className="mt-7 flex flex-wrap items-center gap-3">
              <button onClick={() => onOpenBooking()} className="apple-btn-primary inline-flex min-h-12 items-center gap-2 px-7 text-sm">
                {t('hero.primary')}
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/25">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
              <button
                onClick={() => setVideoOpen(true)}
                className="apple-btn-secondary inline-flex min-h-12 items-center gap-2.5 px-7 text-sm"
                aria-haspopup="dialog"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-blue-600 text-white">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                {t('hero.watch')}
              </button>
            </motion.div>

            <motion.div variants={fadeBlurUp} className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {Array.from({ length: 5 }).map((_, i) =>
                  avatarSources[i] ? (
                    <img
                      key={i}
                      src={avatarSources[i]}
                      alt="SmiLab patient"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
                    />
                  ) : (
                    <span
                      key={i}
                      className="grid h-10 w-10 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-blue-100 to-sky-200 text-[11px] font-black text-blue-700 shadow-sm"
                      aria-hidden="true"
                    >
                      {(doctors[i]?.firstName?.[0] || doctors[i]?.name?.[0] || 'S').toUpperCase()}
                    </span>
                  ),
                )}
              </div>
              <div>
                <div className="flex gap-0.5 text-amber-400" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-600">{t('hero.rating')}</p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT — hero.webp editorial composition with overlapping widget */}
          <div className="relative">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: imageY, x: pointer.x * -8 }}
              className="relative"
            >
              {/* Cinematic blur-resolve entrance */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, filter: 'blur(18px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="relative overflow-hidden rounded-[36px] shadow-[0_40px_80px_-32px_rgba(15,23,42,0.35)]"
              >
                <img
                  src="/hero.webp"
                  alt={t('hero.alt')}
                  fetchPriority="high"
                  className="h-[440px] w-full object-cover object-top sm:h-[520px] lg:h-[560px] xl:h-[620px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent" aria-hidden="true" />
              </motion.div>

              {/* Floating glass appointment widget — overlaps image, desktop absolute / mobile stacked */}
              <div
                className="mt-4 lg:absolute lg:-bottom-16 lg:-left-12 lg:mt-0"
                style={prefersReducedMotion ? undefined : { transform: `translate(${pointer.x * 6}px, ${pointer.y * 6}px)` }}
              >
                <HeroBookingWidget
                  doctors={doctors}
                  services={services}
                  onBook={prefill => onOpenBooking(prefill)}
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating glass statistics bar */}
        <motion.div
          ref={statsRef}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, filter: 'blur(6px)' }}
          animate={statsInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ type: 'spring', stiffness: 240, damping: 28 }}
          className="relative z-10 pb-8 pt-6 lg:mt-16 lg:pt-0"
        >
          <div className="rounded-[32px] border border-white/80 bg-white/75 p-3 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.25)] backdrop-blur-2xl sm:p-4">
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-0">
              {stats.map((stat, i) => (
                <StatItem key={stat.label} target={stat.target} suffix={stat.suffix} label={stat.label} Icon={stat.icon} index={i} started={statsInView} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Watch Video dialog — honest clinic showcase (no fake external video) */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            className="fixed inset-0 z-[90] grid place-items-center bg-slate-950/60 p-4 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={t('hero.videoTitle')}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-[28px] bg-white shadow-2xl"
            >
              <button
                onClick={() => setVideoOpen(false)}
                className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-700 shadow"
                aria-label={t('hero.videoClose')}
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative h-64 overflow-hidden sm:h-96">
                <motion.img
                  src="/images/modern_dental_studio_1785945206585.jpg"
                  alt={t('hero.videoTitle')}
                  initial={prefersReducedMotion ? false : { scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 6, ease: 'easeOut' }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-lg font-black sm:text-2xl">{t('hero.videoTitle')}</p>
                  <p className="mt-1 text-sm text-white/80">{t('hero.videoCaption')}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
