import React from 'react';
import { Star } from 'lucide-react';
import { Testimonial } from '../types';
import { useI18n } from '../i18n';

export const TestimonialsSection: React.FC<{ testimonials: Testimonial[] }> = ({ testimonials }) => {
  const { t } = useI18n();
  const story = testimonials[0];
  return (
    <section className="bg-[#F8FAFC] py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[.82fr_1.18fr] lg:px-8">
        <div className="overflow-hidden rounded-[36px]">
          <img src={story?.avatar || '/images/remote/photo-1494790108377-be9c29b29330.jpg'} alt={story?.patientName || 'SmiLab patient'} className="aspect-[4/5] h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[.22em] text-blue-600">{t('stories.eyebrow')}</p>
          <h2 className="mt-4 text-[clamp(2.2rem,4vw,4.5rem)] font-black leading-none tracking-[-.04em] text-slate-950">{t('stories.title')}</h2>
          <blockquote className="mt-8 text-2xl font-semibold leading-10 text-slate-700">"{story?.comment || t('stories.quote')}"</blockquote>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="font-extrabold text-slate-950">{story?.patientName || 'Maya R.'}</span>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">{story?.treatment || t('stories.treatment')}</span>
            <span className="flex text-blue-600">{[0, 1, 2, 3, 4].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
