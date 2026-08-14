import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { DentalService } from '../types';
import { useI18n } from '../i18n';

interface ServicesSectionProps {
  services: DentalService[];
  onSelectService: (service: DentalService) => void;
  onViewAllServices: () => void;
  onBookService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services, onSelectService, onViewAllServices, onBookService }) => {
  const { t, localizeService } = useI18n();
  const featured = services.slice(0, 6);
  const [activeId, setActiveId] = useState(featured[0]?.id || '');
  const active = featured.find(service => service.id === activeId) || featured[0];
  const localized = active ? localizeService(active) : null;

  useEffect(() => {
    if (!activeId && featured[0]) setActiveId(featured[0].id);
  }, [activeId, featured]);

  return (
    <section id="services-section" className="bg-[#F8FAFC] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[.22em] text-blue-600">{t('services.eyebrow')}</p>
            <h2 className="mt-4 text-[clamp(2.3rem,4vw,4.8rem)] font-black leading-none tracking-[-.04em] text-slate-950">{t('services.title')}</h2>
          </div>
          <button onClick={onViewAllServices} className="inline-flex items-center gap-2 text-sm font-bold text-blue-600">{t('services.viewAll')} <ArrowRight className="h-4 w-4" /></button>
        </div>
        {active && localized && (
          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:block lg:space-y-2 lg:overflow-visible lg:px-0">
              {featured.map(service => {
                const loc = localizeService(service);
                return (
                  <button key={service.id} onClick={() => setActiveId(service.id)} className={`min-w-[250px] rounded-2xl px-5 py-4 text-left transition-all lg:w-full ${active.id === service.id ? 'bg-slate-950 text-white shadow-xl' : 'bg-white text-slate-700 shadow-sm hover:bg-blue-50'}`}>
                    <span className="block text-sm font-black">{loc.title}</span>
                    <span className={`mt-1 block text-xs font-semibold ${active.id === service.id ? 'text-slate-300' : 'text-slate-500'}`}>{loc.category}</span>
                  </button>
                );
              })}
            </div>
            <div className="overflow-hidden rounded-[36px] bg-white shadow-xl shadow-slate-900/5">
              <div className="grid lg:grid-cols-2">
                <div className="relative min-h-[340px] overflow-hidden">
                  <img key={active.image} src={active.image} alt={localized.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                </div>
                <div className="flex flex-col justify-center p-7 md:p-10">
                  <span className="mb-4 w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">{localized.category}</span>
                  <h3 className="text-4xl font-black tracking-[-.03em] text-slate-950">{localized.title}</h3>
                  <p className="mt-5 text-lg leading-8 text-slate-600">{localized.fullDesc}</p>
                  <div className="mt-6 space-y-3">
                    {localized.benefits.slice(0, 3).map(benefit => (
                      <p key={benefit} className="flex items-center gap-3 text-sm font-semibold text-slate-700"><CheckCircle2 className="h-4 w-4 text-blue-600" />{benefit}</p>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6 text-sm font-semibold text-slate-500">
                    <span>{t('services.cost')}: <strong className="text-slate-950">{active.priceEstimate}</strong></span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{active.durationMinutes} {t('services.minutes')}</span>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button onClick={() => onBookService(active.id)} className="apple-btn-primary min-h-11 px-5 text-sm">{t('services.book')}</button>
                    <button onClick={() => onSelectService(active)} className="apple-btn-secondary min-h-11 px-5 text-sm">{t('services.details')}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
