import React from 'react';
import { ArrowUp, Instagram, Facebook, Twitter, Youtube, Clock, Phone, MapPin } from 'lucide-react';
import { useI18n } from '../i18n';

interface FooterProps {
  onNavigate: (view: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  const { t } = useI18n();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const go = (view: string) => {
    onNavigate(view);
    scrollToTop();
  };

  const socials = [
    { icon: Instagram, href: 'https://www.instagram.com/', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com/', label: 'Twitter / X' },
    { icon: Youtube, href: 'https://www.youtube.com/', label: 'YouTube' },
  ];

  return (
    <footer id="main-footer" className="bg-slate-100 border-t border-slate-200 pt-16 pb-12 text-blue-900 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div
              onClick={() => {
                onNavigate('home');
                scrollToTop();
              }}
              className="flex items-center cursor-pointer group select-none"
            >
              <img src="/smilab.png" alt="SmiLab" className="h-14 w-auto object-contain" />
            </div>

            <p className="text-blue-900 text-xs leading-relaxed max-w-sm">
              Architectural Dentistry for Modern Smiles. Engineered for painless care, instant online booking, and radiant restorations.
            </p>

            <div className="space-y-2 pt-1 text-blue-900">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-700 shrink-0" />
                <span>{t('cta.address')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-700 shrink-0" />
                <span>{t('cta.phone')}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full bg-white border border-slate-300 hover:bg-blue-700 hover:text-white flex items-center justify-center transition-colors text-blue-900"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Operating Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-blue-950 text-xs tracking-wider uppercase flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-700" />
              <span>Clinic Hours</span>
            </h4>
            <div className="space-y-2 text-xs text-blue-900 border-l border-slate-300 pl-3">
              <div>
                <strong className="text-blue-950 block">Monday - Friday</strong>
                <span>8:00 AM - 7:00 PM</span>
              </div>
              <div>
                <strong className="text-blue-950 block">Saturday</strong>
                <span>9:00 AM - 4:00 PM</span>
              </div>
              <div>
                <strong className="text-blue-950 block">Sunday</strong>
                <span className="text-blue-800/70">Closed (Emergency On-Call)</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-blue-950 text-xs tracking-wider uppercase">{t('footer.nav')}</h4>
            <ul className="space-y-2 text-blue-900">
              <li>
                <button onClick={() => go('home')} className="hover:text-blue-700 transition-colors">
                  {t('nav.home')}
                </button>
              </li>
              <li>
                <button onClick={() => go('about')} className="hover:text-blue-700 transition-colors">
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button onClick={() => go('services')} className="hover:text-blue-700 transition-colors">
                  {t('nav.services')}
                </button>
              </li>
              <li>
                <button onClick={() => go('doctors')} className="hover:text-blue-700 transition-colors">
                  {t('nav.doctors')}
                </button>
              </li>
              <li>
                <button onClick={() => go('my-appointments')} className="hover:text-blue-700 transition-colors text-blue-700 font-semibold">
                  {t('portal.appointments')}
                </button>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-blue-950 text-xs tracking-wider uppercase">{t('footer.services')}</h4>
            <ul className="space-y-2 text-blue-900">
              <li>
                <button onClick={() => go('services')} className="hover:text-blue-700 transition-colors">
                  General Dentistry
                </button>
              </li>
              <li>
                <button onClick={() => go('services')} className="hover:text-blue-700 transition-colors">
                  Laser Teeth Whitening
                </button>
              </li>
              <li>
                <button onClick={() => go('services')} className="hover:text-blue-700 transition-colors">
                  Dental Implants
                </button>
              </li>
              <li>
                <button onClick={() => go('services')} className="hover:text-blue-700 transition-colors">
                  Orthodontics & Invisalign
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-blue-700 transition-colors text-blue-700 font-semibold">
                  {t('nav.book')} →
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-blue-900 text-[11px]">
          <p>© 2026 {t('footer.copyright')}</p>

          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate('privacy-terms')} className="hover:text-blue-700 transition-colors">
              {t('footer.privacy')}
            </button>
            <button onClick={() => onNavigate('privacy-terms')} className="hover:text-blue-700 transition-colors">
              {t('footer.terms')}
            </button>

            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-full bg-blue-700 hover:bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-700/30 transition-all hover:-translate-y-0.5"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};