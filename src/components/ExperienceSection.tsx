import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useI18n } from '../i18n';
import { SectionHeading, Stagger, StaggerItem } from './motion';

export const ExperienceSection: React.FC = () => {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const pathRef = useRef<HTMLDivElement>(null);
  // Continuous path draws as the user scrolls through the section.
  const { scrollYProgress } = useScroll({ target: pathRef, offset: ['start 0.85', 'end 0.45'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.6 });
  const steps = [1, 2, 3, 4];

  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t('experience.eyebrow')} title={t('experience.title')} align="center" />

        <div ref={pathRef} className="relative mt-12">
          {/* Track */}
          <div className="absolute bottom-0 left-6 top-6 w-px bg-slate-200 md:bottom-auto md:left-8 md:right-8 md:top-9 md:h-[3px] md:w-auto md:rounded-full" aria-hidden="true" />
          {/* Animated progress path */}
          {!reduce && (
            <>
              <motion.div
                style={{ scaleY: progress }}
                className="absolute bottom-0 left-6 top-6 w-px origin-top bg-gradient-to-b from-blue-600 via-sky-400 to-blue-600 md:hidden"
                aria-hidden="true"
              />
              <motion.div
                style={{ scaleX: progress }}
                className="absolute left-8 right-8 top-9 hidden h-[3px] origin-left rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-blue-600 md:block"
                aria-hidden="true"
              />
            </>
          )}

          <Stagger className="relative grid gap-8 md:grid-cols-4 md:gap-6" gap={0.14}>
            {steps.map(step => (
              <StaggerItem key={step}>
                <div className="flex gap-5 md:block">
                  <motion.span
                    whileHover={reduce ? undefined : { scale: 1.06 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                    className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-full bg-slate-950 text-lg font-black text-white shadow-xl shadow-blue-600/15"
                  >
                    0{step}
                  </motion.span>
                  <div className="mt-1 md:mt-7">
                    <h3 className="text-xl font-black text-slate-950 sm:text-2xl">{t(`experience.${step}`)}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">{t(`experience.${step}c`)}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
};
