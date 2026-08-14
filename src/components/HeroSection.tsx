import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Award, CalendarCheck, HeartPulse, Sparkles, Star, Users } from 'lucide-react';
import { DentalService, Doctor } from '../types';
import { useI18n } from '../i18n';
import { springPhysics } from '../config/motionPresets';

interface HeroSectionProps {
  doctors?: Doctor[];
  services: DentalService[];
  onOpenBooking: (doctorId?: string, serviceId?: string) => void;
  onOpenAiAssistant?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ doctors = [], services = [], onOpenBooking }) => {
  const { t } = useI18n();
  const prefersReducedMotion = useReducedMotion();

  const avatarSources = doctors.slice(0, 5).map(d => d.avatar).filter(Boolean);
  const stats = [
    { value: '2,000+', label: t('hero.stat1'), icon: Users },
    { value: '15+', label: t('hero.stat2'), icon: Award },
    { value: '12,500+', label: t('hero.stat3'), icon: CalendarCheck },
    { value: '98%', label: t('hero.stat4'), icon: HeartPulse },
  ];

  const fadeUp = {
    hidden: prefersReducedMotion ? undefined : { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: springPhysics.gentle },
  };

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
  };

  return (
    <section className="relative -mt-20 overflow-hidden bg-[#F8FAFC]">
      {/* Subtle blue atmospheric gradients */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-sky-100/80 blur-3xl" />
        <div className="absolute right-0 top-1/4 h-[460px] w-[460px] rounded-full bg-blue-100/60 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-[420px] w-[420px] rounded-full bg-sky-50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[calc(100svh-13rem)] items-center gap-10 pt-28 md:pt-32 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:pb-6">
          {/* LEFT — Content */}
          <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-2xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-xs font-bold text-slate-700 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.15)] backdrop-blur-xl">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-blue-600/10 text-blue-600">
                <Sparkles className="h-3 w-3" />
              </span>
              {t('hero.trust')}
            </motion.div>

            <motion.h1 variants={fadeUp} className="mt-6 text-[clamp(2.75rem,5.5vw,5.25rem)] font-black leading-[1.02] tracking-[-.04em] text-slate-950">
              <span className="block">{t('hero.title1')}</span>
              <span className="block text-blue-600">{t('hero.title2')}</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-5 max-w-[560px] text-lg leading-8 text-slate-600">
              {t('hero.copy')}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-3">
              <button onClick={() => onOpenBooking()} className="apple-btn-primary inline-flex min-h-12 items-center gap-2 px-7 text-sm">
                {t('hero.primary')}
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/25"><ArrowRight className="h-3.5 w-3.5" /></span>
              </button>
              <a href="#services-section" className="apple-btn-secondary inline-flex min-h-12 items-center gap-2.5 px-7 text-sm">
                <span className="grid h-6 w-6 place-items-center rounded-full border border-slate-300/80 bg-white text-blue-600">
                  <Sparkles className="h-3 w-3" />
                </span>
                {t('hero.secondary')}
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  avatarSources[i] ? (
                    <img
                      key={i}
                      src={avatarSources[i]}
                      alt="SmiLab patient"
                      referrerPolicy="no-referrer"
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
                  )
                ))}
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

          {/* RIGHT — Woman */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...springPhysics.gentle, delay: 0.1 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[36px] shadow-[0_40px_80px_-32px_rgba(15,23,42,0.35)]">
              <img
                src="/images/hero_smiling_woman_1785945190226.jpg"
                alt={t('hero.alt')}
                className="h-[440px] w-full object-cover object-top sm:h-[520px] lg:h-[560px] xl:h-[620px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent" aria-hidden="true" />
            </div>
          </motion.div>
        </div>

        {/* Statistics bar — floating glass, slightly overlaps hero bottom */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springPhysics.gentle, delay: 0.28 }}
          className="relative z-10 -mt-8 pb-8 lg:-mt-10"
        >
          <div className="rounded-[32px] border border-white/80 bg-white/75 p-3 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.25)] backdrop-blur-2xl sm:p-4">
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-0">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex items-center gap-4 rounded-2xl px-4 py-3.5 ${i > 0 ? 'lg:border-l lg:border-slate-200/80' : ''}`}
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                    <stat.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-2xl font-black leading-none tracking-tight text-slate-950">{stat.value}</p>
                    <p className="mt-1 truncate text-xs font-semibold text-slate-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
