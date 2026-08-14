import React, { useState } from 'react';
import { DentalService } from '../types';
import { useI18n } from '../i18n';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';

interface ServicesPageProps {
  services: DentalService[];
  onBookService: (serviceId: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ services, onBookService }) => {
  const { t, localizeService } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    { id: 'All', label: t('servicesPage.catAll') },
    { id: 'General', label: t('servicesPage.catGeneral') },
    { id: 'Cosmetic', label: t('servicesPage.catCosmetic') },
    { id: 'Surgical', label: t('servicesPage.catSurgical') },
    { id: 'Orthodontics', label: t('servicesPage.catOrthodontics') },
  ];

  const filtered = services.filter(
    s => selectedCategory === 'All' || s.category === selectedCategory
  );

  return (
    <div id="services-page" className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block">
          {t('servicesPage.eyebrow')}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
          {t('servicesPage.heading')}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          {t('servicesPage.copy')}
        </p>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(service => {
          const loc = localizeService(service);
          return (
          <div
            key={service.id}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="rounded-2xl overflow-hidden aspect-video border border-slate-100 relative">
                <img
                  src={service.image}
                  alt={loc.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold">
                {loc.category}
              </div>

              <h3 className="font-extrabold text-slate-900 text-xl">{loc.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{loc.fullDesc}</p>

              <div className="space-y-1.5 pt-2">
                {loc.benefits.map((b, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block font-medium">{t('servicesPage.cost')}</span>
                <span className="font-bold text-slate-900 text-sm">{service.priceEstimate}</span>
              </div>

              <button
                onClick={() => onBookService(service.id)}
                className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
              >
                <span>{t('servicesPage.book')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          );
        })}
      </div>

    </div>
  );
};