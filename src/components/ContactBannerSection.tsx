import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MapPin, Phone, Clock, Sparkles } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal, Stagger, StaggerItem } from './motion';

interface ContactBannerSectionProps {
  onBookAppointment: () => void;
}

export const ContactBannerSection: React.FC<ContactBannerSectionProps> = ({ onBookAppointment }) => {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  return (
    <section id="contact-banner-section" className="relative bg-white px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 44, scale: 0.98, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 200, damping: 26 }}
        className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0B2A6B] via-[#1D4ED8] to-[#0EA5E9] p-6 shadow-[0_48px_96px_-32px_rgba(29,78,216,0.55)] sm:p-10 lg:p-14"
      >
        {/* glow + depth */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl" />
          <div className="absolute -bottom-32 -right-16 h-[420px] w-[420px] rounded-full bg-blue-300/20 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.14),transparent_55%)]" />
        </div>

        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          {/* Headline + CTA */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-white/90 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                SmiLab
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 whitespace-pre-line text-[clamp(2.1rem,4.2vw,3.9rem)] font-black leading-[1.02] tracking-[-0.03em] text-white">
                {t('cta.title')}
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <motion.button
                onClick={onBookAppointment}
                whileHover={reduce ? undefined : { scale: 1.03 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="mt-7 inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-black text-blue-700 shadow-2xl shadow-blue-950/30"
              >
                {t('cta.book')}
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </Reveal>
          </div>

          {/* Large dental visual */}
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, filter: 'blur(12px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative overflow-hidden rounded-[24px] shadow-2xl lg:col-span-4"
          >
            <img src="/images/hero_smiling_woman_1785945190226.jpg" alt={t('cta.location')} loading="lazy" className="h-64 w-full object-cover object-top sm:h-72 lg:h-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 via-transparent to-transparent" aria-hidden="true" />
          </motion.div>

          {/* Glass info card */}
          <Stagger className="rounded-[24px] border border-white/20 bg-white/10 p-5 backdrop-blur-xl lg:col-span-3" gap={0.08}>
            <StaggerItem>
              <h4 className="border-b border-white/15 pb-2 text-sm font-bold text-white">{t('cta.location')}</h4>
            </StaggerItem>
            {[
              { Icon: MapPin, text: t('cta.address') },
              { Icon: Phone, text: t('cta.phone') },
              { Icon: Clock, text: t('cta.hours') },
            ].map(({ Icon, text }) => (
              <StaggerItem key={text}>
                <div className="flex items-start gap-3 pt-3 text-xs leading-5 text-white/85">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-sky-200" />
                  <span>{text}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </motion.div>
    </section>
  );
};
