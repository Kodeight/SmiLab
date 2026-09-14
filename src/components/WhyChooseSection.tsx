import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Cpu, HeartHandshake, Users, Armchair, CalendarCheck } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal, Stagger, StaggerItem } from './motion';

export const WhyChooseSection: React.FC<{ onLearnMoreAbout: () => void }> = ({ onLearnMoreAbout }) => {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imgWrapRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%']);

  const rows = [
    { title: 'why.b1', copy: 'why.b1c', Icon: Cpu },
    { title: 'why.b2', copy: 'why.b2c', Icon: HeartHandshake },
    { title: 'why.b3', copy: 'why.b3c', Icon: Users },
    { title: 'why.b4', copy: 'why.b4c', Icon: Armchair },
    { title: 'why.b5', copy: 'why.b5c', Icon: CalendarCheck },
  ];

  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8">
        {/* Large clinic imagery — offset asymmetric, blur reveal + parallax */}
        <motion.div
          ref={imgWrapRef}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, filter: 'blur(14px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative min-h-[320px] overflow-hidden rounded-[32px] shadow-2xl shadow-slate-900/10 sm:min-h-[420px] lg:min-h-[560px] lg:rounded-[40px]"
        >
          <motion.img
            src="/images/modern_dental_studio_1785945206585.jpg"
            alt="SmiLab calm dental studio"
            style={{ y: imgY }}
            loading="lazy"
            className="absolute inset-0 h-[116%] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" aria-hidden="true" />
          <div className="absolute bottom-5 left-5 rounded-2xl border border-white/40 bg-white/75 px-4 py-3 shadow-lg backdrop-blur-xl">
            <p className="text-2xl font-black text-slate-950">15+</p>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{t('hero.stat2')}</p>
          </div>
        </motion.div>

        {/* Editorial copy + staggered benefits */}
        <div>
          <Reveal>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-blue-600">{t('why.eyebrow')}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 whitespace-pre-line text-[clamp(2.2rem,4.5vw,4rem)] font-black leading-[1.0] tracking-[-0.035em] text-slate-950">
              {t('why.title')}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{t('why.copy')}</p>
          </Reveal>

          <Stagger className="mt-7 border-t border-slate-200" gap={0.07}>
            {rows.map(({ title, copy, Icon }, index) => (
              <StaggerItem key={title} dir="right">
                <button
                  onClick={onLearnMoreAbout}
                  className="group flex w-full items-start gap-4 border-b border-slate-200 py-4 text-left"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <strong className="block text-base font-extrabold text-slate-950 sm:text-lg">
                      <span className="mr-2 text-sm font-black text-blue-600">0{index + 1}</span>{t(title)}
                    </strong>
                    <span className="mt-0.5 block text-sm text-slate-600">{t(copy)}</span>
                  </span>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-blue-600" />
                </button>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <button onClick={onLearnMoreAbout} className="apple-btn-secondary mt-6 inline-flex min-h-11 items-center gap-2 px-6 text-sm">
              {t('why.learnMore')}
              <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
