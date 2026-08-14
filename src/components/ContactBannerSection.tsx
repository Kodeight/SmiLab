import React from 'react';
import { ArrowRight, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useI18n } from '../i18n';

interface ContactBannerSectionProps {
  onBookAppointment: () => void;
}

export const ContactBannerSection: React.FC<ContactBannerSectionProps> = ({ onBookAppointment }) => {
  const { t } = useI18n();

  return (
    <section id="contact-banner-section" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Container */}
        <div className="relative rounded-[28px] overflow-hidden apple-material-dark text-white p-6 sm:p-10 lg:p-12 shadow-2xl">
          
          {/* Background image blur overlay */}
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
            <img
              src="/images/modern_dental_studio_1785945206585.jpg"
              alt="Studio background"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Headline Column */}
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight font-sans text-white">
                {t('cta.title')}
              </h2>
              <button
                id="banner-book-cta"
                onClick={onBookAppointment}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-100 text-blue-700 font-bold text-xs shadow-lg transition-all group"
              >
                <span>{t('cta.book')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Middle Clinic Info Card */}
            <div className="lg:col-span-4 bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl p-5 space-y-3.5 text-xs text-slate-200">
              <h4 className="font-bold text-sm text-white border-b border-white/10 pb-2">
                {t('cta.location')}
              </h4>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{t('cta.address')}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="tel:+12125551234" className="hover:text-white transition-colors">
                  {t('cta.phone')}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{t('cta.hours')}</span>
              </div>
            </div>

            {/* Right Mini Map Preview */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg aspect-square relative flex flex-col items-center justify-center p-4 text-center">
                {/* Blurred background image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src="/images/modern_dental_studio_1785945206585.jpg"
                    alt=""
                    className="w-full h-full object-cover scale-110 blur-md"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-blue-950/50" />
                </div>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg mb-2 animate-bounce">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-xs text-white">Manhattan Clinic</span>
                  <span className="text-[11px] text-slate-300">Valet Parking Available</span>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 px-3 py-1 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-xl border border-white/25 text-[10px] font-semibold text-white shadow-lg shadow-black/10 transition-all hover:scale-105"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
