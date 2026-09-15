import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { DentalService } from '../types';
import { useI18n } from '../i18n';
import { SectionHeading, Stagger, StaggerItem, TiltCard } from './motion';

interface ServicesSectionProps {
  services: DentalService[];
  onSelectService: (service: DentalService) => void;
  onViewAllServices: () => void;
  onBookService: (serviceId: string) => void;
}

// Spec-mandated editorial lineup (resolved against real backend data).
const LINEUP = ['srv-1', 'srv-5', 'srv-4', 'srv-2', 'srv-3', 'srv-7', 'srv-8'];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services, onSelectService, onViewAllServices, onBookService }) => {
  const { t, localizeService } = useI18n();
  const reduce = useReducedMotion();
  const lineup = LINEUP.map(id => services.find(s => s.id === id)).filter((s): s is DentalService => Boolean(s));
  const pool = lineup.length >= 4 ? lineup : services.slice(0, 7);
  const [activeId, setActiveId] = useState(pool[0]?.id || '');
  const active = pool.find(s => s.id === activeId) || pool[0];
  const localized = active ? localizeService(active) : null;

  useEffect(() => {
    if (!activeId && pool[0]) setActiveId(pool[0].id);
  }, [activeId, pool]);

  if (!active || !localized) return null;
  const supporting = pool.filter(s => s.id !== active.id).slice(0, 3);

  return (
    <section id="services-section" className="bg-[#F8FAFC] py-14 md:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <SectionHeading eyebrow={t('services.eyebrow')} title={t('services.title')} />
          <motion.button
            onClick={onViewAllServices}
            whileHover={reduce ? undefined : { x: 4 }}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue-600"
          >
            {t('services.viewAll')} <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>

        <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
          {/* Selector rail */}
          <div className="relative flex flex-nowrap gap-2 overflow-x-auto pb-2 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0 hidden-scrollbar">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white to-transparent lg:hidden" />
            {pool.map(service => {
              const loc = localizeService(service);
              const isActive = service.id === active.id;
              return (
                <motion.button
                  key={service.id}
                  onClick={() => {
                    setActiveId(service.id);
                    const container = document.querySelector('.service-tab-scroll');
                    container?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                  }}
                  onMouseEnter={() => {
                    if (window.matchMedia('(pointer: fine)').matches) setActiveId(service.id);
                  }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                  className="min-w-[220px] rounded-2xl flex h-[44px] items-center justify-start px-5 transition-colors lg:w-full"
                >
                  <span className="block text-sm font-black whitespace-nowrap text-ellipsis">{loc.title}</span>
                  <span className="block text-xs font-semibold whitespace-nowrap text-slate-500">{loc.category}</span>
                </motion.button>
              );
            })}
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-transparent via-white to-transparent lg:hidden" />
          </div>

          {/* Large featured panel */}
          <TiltCard max={2.5} className="overflow-hidden rounded-[32px] bg-white shadow-xl shadow-slate-900/5">
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[280px] overflow-hidden lg:min-h-[420px]">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={active.image}
                    src={active.image}
                    alt={localized.title}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06, filter: 'blur(12px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent" aria-hidden="true" />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-9">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  >
                    <span className="mb-3 inline-block w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">{localized.category}</span>
                    <h3 className="text-3xl font-black tracking-[-0.03em] text-slate-950 md:text-4xl">{localized.title}</h3>
                    <p className="mt-4 text-base leading-7 text-body">{localized.fullDesc}</p>
                    <div className="mt-5 space-y-2.5">
                      {localized.benefits.slice(0, 3).map(benefit => (
                        <p key={benefit} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />{benefit}
                        </p>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-5 text-sm font-semibold text-slate-500">
                      <span>{t('services.cost')}: <strong className="text-slate-950">{active.priceEstimate}</strong></span>
                      <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{active.durationMinutes} {t('services.minutes')}</span>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button onClick={() => onBookService(active.id)} className="apple-btn-primary min-h-11 px-5 text-sm">{t('services.book')}</button>
                      <button onClick={() => onSelectService(active)} className="apple-btn-secondary min-h-11 px-5 text-sm">{t('services.details')}</button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Supporting cards */}
        <Stagger className="mt-5 grid gap-4 sm:grid-cols-3" gap={0.1}>
          {supporting.map(s => {
            const loc = localizeService(s);
            return (
              <StaggerItem key={s.id}>
                <TiltCard className="group cursor-pointer overflow-hidden rounded-3xl bg-white shadow-sm" max={4}>
                  <button onClick={() => setActiveId(s.id)} className="block w-full text-left">
                    <div className="relative h-36 overflow-hidden">
                      <img src={s.image} alt={loc.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" aria-hidden="true" />
                      <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-black text-slate-800 backdrop-blur">{loc.category}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 p-4">
                      <span className="text-sm font-black text-slate-900 group-hover:text-blue-700">{loc.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-blue-600" />
                    </div>
                  </button>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
};
