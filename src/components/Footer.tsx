import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Instagram, Facebook, Twitter, Youtube, MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';
import { useI18n, type Locale } from '../i18n';
import { Reveal, Stagger, StaggerItem } from './motion';

interface FooterProps {
  onNavigate: (view: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  const { t, locale, setLocale } = useI18n();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setSubmitting(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Newsletter subscriber', email: email.trim(), message: 'Newsletter subscription request from footer.' }),
      });
    } catch {
      /* newsletter intent recorded best-effort; still confirm locally */
    } finally {
      setSubmitting(false);
      setSubscribed(true);
    }
  };

  return (
    <footer id="main-footer" className="relative overflow-hidden bg-slate-950 text-slate-300">
      {/* identity: subtle blue atmosphere, distinct from every other section */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="absolute -bottom-24 right-1/5 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1320px] space-y-10 px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <Stagger className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12" gap={0.08}>
          {/* Brand */}
          <StaggerItem className="lg:col-span-4">
            <div className="space-y-4">
              <button onClick={() => go('home')} className="flex items-center" aria-label="SmiLab home">
                <img src="/smilab.png" alt="SmiLab" className="h-14 w-auto object-contain brightness-0 invert" />
              </button>
              <p className="max-w-sm text-sm leading-6 text-slate-400">
                SmiLab — {t('brand.tagline')}
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-blue-400" /><span>{t('cta.address')}</span></div>
                <div className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-blue-400" /><span>{t('cta.phone')}</span></div>
                <div className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0 text-blue-400" /><a href="mailto:hello@smilab.com" className="transition-colors hover:text-white">hello@smilab.com</a></div>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                {socials.map(s => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.92 }}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-blue-400 hover:bg-blue-600 hover:text-white"
                  >
                    <s.icon className="h-4 w-4" />
                  </motion.a>
                ))}
              </div>
            </div>
          </StaggerItem>

          {/* Quick Links */}
          <StaggerItem className="lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">{t('footer.nav')}</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: t('nav.home'), view: 'home' },
                { label: t('nav.about'), view: 'about' },
                { label: t('nav.services'), view: 'services' },
                { label: t('nav.doctors'), view: 'doctors' },
                { label: t('nav.blog'), view: 'blog' },
                { label: t('nav.contact'), view: 'contact' },
              ].map(l => (
                <li key={l.view}>
                  <button onClick={() => go(l.view)} className="transition-colors hover:text-white">{l.label}</button>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Services */}
          <StaggerItem className="lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">{t('footer.services')}</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[t('srv-1.title'), t('srv-2.title'), t('srv-3.title'), t('srv-4.title')].map(s => (
                <li key={s}><button onClick={() => go('services')} className="transition-colors hover:text-white">{s}</button></li>
              ))}
              <li>
                <button onClick={onOpenBooking} className="font-bold text-blue-400 transition-colors hover:text-blue-300">
                  {t('nav.book')} →
                </button>
              </li>
            </ul>
          </StaggerItem>

          {/* Newsletter + language */}
          <StaggerItem className="lg:col-span-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">{t('footer.newsletter')}</h4>
            <p className="mt-4 text-sm leading-6 text-slate-400">{t('footer.newsletterCopy')}</p>
            {subscribed ? (
              <p className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />{t('footer.subscribed')}
              </p>
            ) : (
              <form onSubmit={subscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder={t('footer.emailPh')}
                  aria-label={t('footer.emailPh')}
                  className="min-h-11 min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                />
                <button type="submit" disabled={submitting} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-blue-500 active:scale-95 disabled:opacity-50" aria-label={t('footer.subscribe')}>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
            <div className="mt-5 flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Language</span>
              <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-1" role="group" aria-label={t('nav.language')}>
                {(['en', 'fr'] as Locale[]).map(l => (
                  <button
                    key={l}
                    onClick={() => setLocale(l)}
                    aria-pressed={locale === l}
                    className={`min-h-8 rounded-full px-3 text-[11px] font-bold transition-all ${locale === l ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </StaggerItem>
        </Stagger>

        {/* Legal bar */}
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 {t('footer.copyright')}</p>
            <div className="flex items-center gap-5">
              <button onClick={() => onNavigate('privacy-terms')} className="transition-colors hover:text-white">{t('footer.privacy')}</button>
              <button onClick={() => onNavigate('privacy-terms')} className="transition-colors hover:text-white">{t('footer.terms')}</button>
              <button onClick={() => onNavigate('privacy-terms')} className="transition-colors hover:text-white">{t('footer.cookies')}</button>
              <button onClick={scrollToTop} className="grid h-9 w-9 place-items-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-blue-500 hover:-translate-y-0.5" aria-label="Scroll to top">
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};
