import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n';

export const WhyChooseSection: React.FC<{ onLearnMoreAbout: () => void }> = ({ onLearnMoreAbout }) => {
  const { t } = useI18n();
  const rows = [
    ['why.b1', 'why.b1c'],
    ['why.b2', 'why.b2c'],
    ['why.b3', 'why.b3c'],
  ];

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative min-h-[420px] overflow-hidden rounded-[36px]">
          <img src="/images/modern_dental_studio_1785945206585.jpg" alt="SmiLab calm dental studio" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-xs font-black uppercase tracking-[.22em] text-blue-600">{t('why.eyebrow')}</p>
          <h2 className="mt-4 whitespace-pre-line text-[clamp(2.4rem,5vw,5.5rem)] font-black leading-[.95] tracking-[-.04em] text-slate-950">{t('why.title')}</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{t('why.copy')}</p>
          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {rows.map(([title, copy], index) => (
              <button key={title} onClick={onLearnMoreAbout} className="group flex w-full items-start gap-5 py-5 text-left">
                <span className="text-sm font-black text-blue-600">0{index + 1}</span>
                <span className="flex-1"><strong className="block text-xl font-extrabold text-slate-950">{t(title)}</strong><span className="mt-1 block text-slate-600">{t(copy)}</span></span>
                <ArrowRight className="mt-1 h-5 w-5 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-blue-600" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
