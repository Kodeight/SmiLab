import React from 'react';
import { useI18n } from '../i18n';

export const ExperienceSection: React.FC = () => {
  const { t } = useI18n();
  const steps = [1, 2, 3, 4];
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-black uppercase tracking-[.22em] text-blue-600">{t('experience.eyebrow')}</p>
        <h2 className="mt-4 max-w-3xl text-[clamp(2.4rem,5vw,5rem)] font-black leading-none tracking-[-.04em] text-slate-950">{t('experience.title')}</h2>
        <div className="relative mt-14 grid gap-8 md:grid-cols-4">
          <div className="absolute left-8 right-8 top-9 hidden h-px bg-gradient-to-r from-blue-600 via-sky-300 to-blue-600 md:block" />
          {steps.map(step => (
            <div key={step} className="relative flex gap-5 md:block">
              <span className="grid h-18 w-18 shrink-0 place-items-center rounded-full bg-slate-950 text-lg font-black text-white shadow-2xl shadow-blue-600/15">0{step}</span>
              <div className="mt-1 md:mt-8">
                <h3 className="text-2xl font-black text-slate-950">{t(`experience.${step}`)}</h3>
                <p className="mt-2 text-base leading-7 text-slate-600">{t(`experience.${step}c`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
