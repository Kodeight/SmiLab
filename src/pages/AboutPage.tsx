import React from 'react';
import { ShieldCheck, Award, HeartHandshake, Sparkles, ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n';

interface AboutPageProps {
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenBooking }) => {
  const { t } = useI18n();

  const values = [
    { icon: ShieldCheck, title: t('about.v1'), desc: t('about.v1c'), color: 'bg-blue-50 text-blue-600' },
    { icon: Award, title: t('about.v2'), desc: t('about.v2c'), color: 'bg-indigo-50 text-indigo-600' },
    { icon: HeartHandshake, title: t('about.v3'), desc: t('about.v3c'), color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div id="about-page" className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Hero Banner — Apple-style light material, layered depth */}
      <div className="relative rounded-[32px] overflow-hidden bg-white border border-slate-200/70 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,1)]">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/modern_dental_studio_1785945206585.jpg"
            alt={t('about.alt')}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/30" />
        </div>

        <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-3xl">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600 bg-blue-50/80 backdrop-blur-sm border border-blue-100/80 rounded-full px-3.5 py-1.5 w-fit">
              {t('about.eyebrow')}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] font-display text-slate-950">
              {t('about.title')}
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
              {t('about.heroDesc')}
            </p>
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs shadow-lg shadow-slate-950/15 transition-all group"
            >
              <span>{t('about.cta')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {values.map(v => (
          <div key={v.title} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
            <div className={`w-12 h-12 rounded-2xl ${v.color} flex items-center justify-center`}>
              <v.icon className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-slate-900 text-lg">{v.title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {v.desc}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
};
