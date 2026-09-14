import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CalendarCheck, CalendarDays } from 'lucide-react';
import type { DentalService, Doctor } from '../types';
import { useI18n } from '../i18n';

export interface BookingPrefill {
  doctorId?: string;
  serviceId?: string;
  date?: string;
  time?: string;
}

interface HeroBookingWidgetProps {
  doctors: Doctor[];
  services: DentalService[];
  onBook: (prefill: BookingPrefill) => void;
}

const toISODate = (d: Date) => d.toISOString().slice(0, 10);

/**
 * Floating glass appointment panel that overlaps the hero image.
 * Connects to the REAL backend: checks /api/availability server-side
 * and hands the selection to the full booking modal (which enforces
 * server-side double-booking protection).
 */
export const HeroBookingWidget: React.FC<HeroBookingWidgetProps> = ({ doctors, services, onBook }) => {
  const { t, locale, localizeService } = useI18n();
  const reduceMotion = useReducedMotion();

  const tomorrow = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return toISODate(d);
  }, []);

  const [date, setDate] = useState(tomorrow);
  const [time, setTime] = useState('');
  const [serviceId, setServiceId] = useState(services[0]?.id ?? '');
  const [doctorId, setDoctorId] = useState(doctors[0]?.id ?? '');
  const [slots, setSlots] = useState<{ time: string; isAvailable: boolean }[]>([]);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    setServiceId(prev => prev || services[0]?.id || '');
  }, [services]);

  useEffect(() => {
    setDoctorId(prev => prev || doctors[0]?.id || '');
  }, [doctors]);

  // Server-side availability check whenever doctor/date changes.
  useEffect(() => {
    if (!doctorId || !date) return;
    let cancelled = false;
    setChecking(true);
    fetch(`/api/availability?doctorId=${encodeURIComponent(doctorId)}&date=${encodeURIComponent(date)}`)
      .then(r => r.json())
      .then(data => {
        if (cancelled) return;
        const list = Array.isArray(data.slots) ? data.slots : [];
        setSlots(list);
        const firstFree = list.find((s: { time: string; isAvailable: boolean }) => s.isAvailable);
        setTime(prev => (prev && list.some((s: { time: string; isAvailable: boolean }) => s.time === prev && s.isAvailable) ? prev : firstFree?.time ?? ''));
      })
      .catch(() => {
        if (!cancelled) setSlots([]);
      })
      .finally(() => {
        if (!cancelled) setChecking(false);
      });
    return () => {
      cancelled = true;
    };
  }, [doctorId, date]);

  const freeCount = slots.filter(s => s.isAvailable).length;

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 28, delay: 0.55 }}
      className="w-full max-w-sm rounded-[28px] border border-white/80 bg-white/[0.78] p-5 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.35)] backdrop-blur-2xl sm:p-6"
      role="form"
      aria-label={`${t('hero.widgetTitle1')} ${t('hero.widgetTitle2')}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('hero.widgetTitle1')}
          </p>
          <h3 className="mt-1.5 text-[26px] font-extrabold leading-none tracking-tight text-slate-900">{t('hero.widgetTitle2')}</h3>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30">
          <CalendarDays className="h-5 w-5" />
        </span>
      </div>

      <div className="mt-5 space-y-3.5">
        <label className="widget-field">
          {t('hero.widgetDate')}
          <input
            type="date"
            value={date}
            min={toISODate(new Date())}
            onChange={e => setDate(e.target.value)}
            className="min-h-11"
          />
        </label>

        <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
          <label className="widget-field">
            {t('hero.widgetTime')}
            <select value={time} onChange={e => setTime(e.target.value)} className="min-h-11 smilab-select">
              {slots.filter(s => s.isAvailable).map(s => (
                <option key={s.time} value={s.time}>
                  {s.time}
                </option>
              ))}
              {slots.filter(s => s.isAvailable).length === 0 && <option value="">—</option>}
            </select>
          </label>
          <label className="widget-field">
            {t('hero.widgetDoctor')}
            <select value={doctorId} onChange={e => setDoctorId(e.target.value)} className="min-h-11 smilab-select">
              {doctors.map(d => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="widget-field">
          {t('hero.widgetService')}
          <select value={serviceId} onChange={e => setServiceId(e.target.value)} className="min-h-11 smilab-select">
            {services.map(s => (
              <option key={s.id} value={s.id}>
                {localizeService(s).title || s.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-slate-500" aria-live="polite">
        <CalendarCheck className="h-3.5 w-3.5 text-blue-600" />
        {checking ? t('hero.widgetChecking') : doctorId && date ? `${freeCount} ${t('hero.widgetAvailable')}` : ''}
      </p>

      <button
        onClick={() => onBook({ doctorId: doctorId || undefined, serviceId: serviceId || undefined, date, time: time || undefined })}
        disabled={checking || !time}
        className="apple-btn-primary mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 px-6 text-sm disabled:opacity-50"
      >
        {t('hero.widgetBook')}
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-2 text-center text-[11px] font-medium text-slate-400">
        {locale === 'fr' ? 'Disponibilité vérifiée en temps réel.' : 'Real-time availability, no double booking.'}
      </p>
    </motion.div>
  );
};
