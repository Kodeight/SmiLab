import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Calendar, ChevronDown, LayoutDashboard, LogIn, LogOut, Menu, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Locale, useI18n } from '../i18n';

interface NavbarProps {
  currentView?: string;
  activeView?: string;
  onNavigate: (view: string) => void;
  onOpenBooking: () => void;
  onOpenAuthModal: (tab?: 'login' | 'signup' | 'forgot' | 'activate') => void;
  /** Gated by the page loader — navbar drops in as the loader dissolves. */
  ready?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  activeView,
  onNavigate,
  onOpenBooking,
  onOpenAuthModal,
  ready = true,
}) => {
  const { user, isAuthenticated, isPatient, isAdminOrStaff, logout } = useAuth();
  const { t, locale, setLocale } = useI18n();
  const active = currentView || activeView || 'home';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [compressed, setCompressed] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setCompressed(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: t('nav.home'), id: 'home' },
    { label: t('nav.about'), id: 'about' },
    { label: t('nav.services'), id: 'services' },
    { label: t('nav.doctors'), id: 'doctors' },
    { label: t('nav.blog'), id: 'blog' },
    { label: t('nav.contact'), id: 'contact' },
  ];

  const go = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const LanguageSwitch = ({ compact = false }: { compact?: boolean }) => (
    <div className="inline-flex rounded-full bg-white/55 p-1 border border-white/70 shadow-inner" aria-label={t('nav.language')}>
      {(['en', 'fr'] as Locale[]).map(item => (
        <button
          key={item}
          type="button"
          aria-pressed={locale === item}
          onClick={() => setLocale(item)}
          className={`min-h-7 px-2.5 rounded-full text-[10px] font-bold transition-all ${locale === item ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'} ${compact ? 'flex-1' : ''}`}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );

  const navItemClasses = (itemId: string) => {
    const isActive = active === itemId;
    return `relative min-h-9 px-4 rounded-full text-sm font-semibold transition-all ${isActive ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600 hover:bg-white/70 hover:text-slate-950'}`;
  };

  const navItemMobileClasses = (itemId: string) => {
    const isActive = active === itemId;
    return `min-h-11 rounded-2xl px-4 text-left text-sm font-bold ${isActive ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`;
  };

  return (
    <motion.header
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18, filter: 'blur(8px)' }}
      animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={reduceMotion ? { duration: 0.2 } : { type: 'spring', stiffness: 220, damping: 28, delay: 0.15 }}
      className="fixed top-3 sm:top-5 left-0 right-0 z-50 px-3 pointer-events-none"
    >      <div
        className={`relative pointer-events-auto mx-auto max-w-6xl rounded-full border border-white/70 backdrop-blur-[28px] saturate-150 transition-all duration-300 ${
          compressed ? 'px-3 py-1 bg-white/[0.82] scale-[.985]' : 'px-3 py-2 bg-white/70'
        }`}
        style={{
          boxShadow: compressed
            ? 'inset 0 1px 0 rgba(255,255,255,0.7), 0 22px 55px rgba(15,23,42,0.14), 0 3px 10px rgba(15,23,42,0.08)'
            : 'inset 0 1px 0 rgba(255,255,255,0.55), 0 18px 50px rgba(15,23,42,0.10), 0 2px 8px rgba(15,23,42,0.06)',
        }}
      >
        {/* liquid sheen — light catching the material, never a flat fill */}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/45 via-white/5 to-transparent" aria-hidden="true" />
        <div className="flex items-center justify-between gap-3">
          <button onClick={() => go('home')} className="flex items-center gap-2.5 rounded-full pr-2 text-left">
            <img src="/smilab.png" alt="SmiLab" className="h-12 w-auto object-contain sm:h-14 -my-2" />
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={navItemClasses(item.id)}
              >
                {item.label}
                {active === item.id && (
                  <span className="absolute -bottom-0.5 left-1/2 h-1 w-5 -translate-x-1/2 rounded-full bg-blue-600" aria-hidden="true" />
                )}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <LanguageSwitch />
            <button onClick={onOpenBooking} className="h-8 shrink-0 whitespace-nowrap px-3.5 rounded-full bg-blue-600 text-white text-[13px] font-bold shadow-lg shadow-blue-600/25 active:scale-95 transition-all inline-flex items-center justify-center">
              <span className="inline-flex items-center gap-2 leading-none"><Calendar className="w-4 h-4 shrink-0" />{t('nav.book')}</span>
            </button>
            {!isAuthenticated ? (
              <button onClick={() => onOpenAuthModal('login')} className="h-8 w-8 shrink-0 rounded-full bg-white text-slate-800 grid place-items-center border border-slate-200 hover:border-blue-200" aria-label={t('nav.login')}>
                <LogIn className="w-4 h-4" />
              </button>
            ) : (
              <div className="relative">
                <button onClick={() => setUserDropdownOpen(v => !v)} className="min-h-8 px-2.5 rounded-full bg-white border border-slate-200 flex items-center gap-2 text-sm font-bold">
                  <span className="w-7 h-7 rounded-full bg-blue-600 text-white grid place-items-center">{user?.firstName?.[0] || 'U'}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-white/80 bg-white/90 p-2 shadow-2xl backdrop-blur-xl">
                    <div className="px-3 py-2 border-b border-slate-100">
                      <p className="text-sm font-bold">{user?.firstName} {user?.lastName}</p>
                      <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                    </div>
                    {isPatient && <button onClick={() => go('account')} className="nav-menu-item"><User className="w-4 h-4" />{t('nav.account')}</button>}
                    {isAdminOrStaff && <button onClick={() => go('admin')} className="nav-menu-item"><LayoutDashboard className="w-4 h-4" />{t('nav.dashboard')}</button>}
                    <button onClick={() => { logout(); setUserDropdownOpen(false); }} className="nav-menu-item text-rose-600"><LogOut className="w-4 h-4" />{t('nav.logout')}</button>
                  </div>
                )}
              </div>
            )}
          </div>

          <motion.button
            onClick={() => setMobileMenuOpen(v => !v)}
            whileTap={reduceMotion ? undefined : { scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="md:hidden h-10 w-10 rounded-full bg-white/75 text-slate-800 grid place-items-center border border-white"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            <motion.span
              key={mobileMenuOpen ? 'close' : 'open'}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.span>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-[28px] apple-material-3 shadow-2xl md:hidden overflow-hidden"
              initial={{ opacity: 0, y: -16, scale: 0.98, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, scale: 0.98, filter: 'blur(6px)' }}
              transition={reduceMotion ? { duration: 0.15 } : { type: 'spring', stiffness: 380, damping: 32, mass: 0.9 }}
            >
              <div className="p-4">
                <div className="grid gap-1">
                  {navItems.map((item, i) => (
                    <motion.button
                      key={item.id}
                      onClick={() => go(item.id)}
                      initial={reduceMotion ? false : { opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduceMotion ? 0 : 0.05 + i * 0.045, type: 'spring', stiffness: 400, damping: 30 }}
                      className={navItemMobileClasses(item.id)}
                    >
                      {item.label}
                    </motion.button>
                  ))}
                </div>
                <motion.div
                  className="mt-4 grid gap-3 border-t border-slate-200/80 pt-4"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduceMotion ? 0 : 0.35, type: 'spring', stiffness: 400, damping: 30 }}
                >
                  <LanguageSwitch compact />
                  <button onClick={onOpenBooking} className="min-h-12 rounded-2xl bg-blue-600 text-white text-sm font-bold">{t('nav.book')}</button>
                  {!isAuthenticated ? (
                    <button onClick={() => onOpenAuthModal('login')} className="min-h-12 rounded-2xl bg-slate-100 text-slate-900 text-sm font-bold">{t('nav.login')}</button>
                  ) : (
                    <>
                      {isPatient && <button onClick={() => go('account')} className="min-h-12 rounded-2xl bg-slate-100 text-slate-900 text-sm font-bold">{t('nav.account')}</button>}
                      {isAdminOrStaff && <button onClick={() => go('admin')} className="min-h-12 rounded-2xl bg-slate-950 text-white text-sm font-bold">{t('nav.dashboard')}</button>}
                      <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="min-h-12 rounded-2xl bg-rose-50 text-rose-700 text-sm font-bold">{t('nav.logout')}</button>
                    </>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};