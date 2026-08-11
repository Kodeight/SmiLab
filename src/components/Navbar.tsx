import React, { useState } from 'react';
import { Sparkles, Calendar, Menu, X, Shield, ChevronDown, User, LogOut, LayoutDashboard, KeyRound } from 'lucide-react';
import { ToothLogoBadge } from './ToothLogo';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  currentView?: string;
  activeView?: string;
  onNavigate: (view: string) => void;
  onOpenBooking: () => void;
  onOpenAiAssistant: () => void;
  onOpenAuthModal: (tab?: 'login' | 'signup') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  activeView,
  onNavigate,
  onOpenBooking,
  onOpenAiAssistant,
  onOpenAuthModal,
}) => {
  const { user, isAuthenticated, isPatient, isAdminOrStaff, logout } = useAuth();
  const active = currentView || activeView || 'home';

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Doctors', id: 'doctors' },
    { label: 'About', id: 'about' },
    { label: 'Blog', id: 'blog' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="main-header" className="sticky top-4 z-50 px-4 max-w-7xl mx-auto transition-all">
      <div className="liquid-glass rounded-full px-5 py-3 flex items-center justify-between shadow-xl shadow-slate-900/5">
        
        {/* Brand Logo */}
        <div
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group select-none"
          id="brand-logo"
        >
          <ToothLogoBadge />
          <div>
            <span className="font-bold text-lg tracking-tight text-slate-900 font-sans block leading-none">
              Smi<span className="text-blue-600">Lab</span>
            </span>
            <span className="text-[10px] tracking-widest text-slate-400 font-medium uppercase block mt-0.5">
              Modern Dental Studio
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/60 p-1 rounded-full border border-slate-200/50">
          {navItems.map(item => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-white text-blue-600 shadow-xs border border-slate-200/60 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action Group */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* AI Assistant Pill Button */}
          <button
            id="ai-assistant-btn"
            onClick={onOpenAiAssistant}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-sky-50 to-blue-50 text-blue-700 border border-blue-200/60 hover:border-blue-300 hover:bg-blue-100/60 transition-all shadow-2xs group"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600 group-hover:rotate-12 transition-transform" />
            <span>AI Triage</span>
          </button>

          {/* Book Appointment CTA */}
          <button
            id="book-appointment-header-btn"
            onClick={onOpenBooking}
            className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shadow-md shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Visit</span>
          </button>

          {/* Authentication State Button / Menu */}
          {!isAuthenticated ? (
            <div className="flex items-center gap-1.5 pl-1 border-l border-slate-200/80">
              <button
                id="login-header-btn"
                onClick={() => onOpenAuthModal('login')}
                className="px-4 py-2 rounded-full text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 hover:text-blue-600 transition-all"
              >
                Log in
              </button>
              <button
                id="signup-header-btn"
                onClick={() => onOpenAuthModal('signup')}
                className="px-4 py-2 rounded-full text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200/60 transition-all"
              >
                Sign up
              </button>
            </div>
          ) : (
            <div className="relative pl-1 border-l border-slate-200/80">
              <button
                id="user-profile-menu-btn"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all border border-slate-200"
              >
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-[10px]">
                  {user?.firstName ? user.firstName[0].toUpperCase() : 'U'}
                </div>
                <span className="max-w-[90px] truncate">{user?.firstName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1">
                    <p className="text-xs font-bold text-slate-900">{user?.firstName} {user?.lastName}</p>
                    <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
                    <span className="inline-block mt-1 text-[9px] uppercase font-extrabold tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                      Role: {user?.role.replace('_', ' ')}
                    </span>
                  </div>

                  {isPatient && (
                    <button
                      onClick={() => handleNavClick('account')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2 transition-colors"
                    >
                      <User className="w-4 h-4" />
                      <span>My Patient Account</span>
                    </button>
                  )}

                  {isAdminOrStaff && (
                    <button
                      onClick={() => handleNavClick('admin')}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center gap-2 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      <span>Staff Dashboard</span>
                    </button>
                  )}

                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <button
                      onClick={() => { logout(); setUserDropdownOpen(false); }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 liquid-glass rounded-3xl p-4 border border-slate-200 shadow-2xl space-y-3 animate-in fade-in">
          <div className="flex flex-col gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  active === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 space-y-2">
            {!isAuthenticated ? (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenAuthModal('login'); }}
                  className="py-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold"
                >
                  Log in
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenAuthModal('signup'); }}
                  className="py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold"
                >
                  Sign up
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {isPatient && (
                  <button
                    onClick={() => handleNavClick('account')}
                    className="w-full py-2.5 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs flex items-center justify-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    <span>My Patient Account</span>
                  </button>
                )}
                {isAdminOrStaff && (
                  <button
                    onClick={() => handleNavClick('admin')}
                    className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Staff Dashboard</span>
                  </button>
                )}
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full py-2 rounded-xl bg-rose-50 text-rose-700 font-bold text-xs flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
