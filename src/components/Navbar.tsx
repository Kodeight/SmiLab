import React, { useState } from 'react';
import { Sparkles, Calendar, Menu, X, Shield, ChevronRight, User } from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  currentView?: string;
  activeView?: string;
  onNavigate: (view: string) => void;
  onOpenBooking: () => void;
  onOpenAiAssistant: () => void;
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  activeView,
  onNavigate,
  onOpenBooking,
  onOpenAiAssistant,
  userRole,
  onRoleChange,
}) => {
  const active = currentView || activeView || 'home';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleSelectorOpen, setRoleSelectorOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Doctors', id: 'doctors' },
    { label: 'My Visits', id: 'my-appointments' },
    { label: 'About', id: 'about' },
    { label: 'Blog', id: 'blog' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="main-header" className="sticky top-4 z-50 px-4 max-w-7xl mx-auto transition-all">
      <div className="bg-white/80 backdrop-blur-2xl border border-slate-200/80 shadow-lg shadow-slate-900/5 rounded-full px-5 py-3 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group select-none"
          id="brand-logo"
        >
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-blue-600 via-blue-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight text-slate-900 font-sans block leading-none">
              Smi<span className="text-blue-600">Lab</span>
            </span>
            <span className="text-[10px] tracking-widest text-slate-400 font-medium uppercase block mt-0.5">
              Modern Dental Care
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

        {/* Right CTA Group */}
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
            <span>Book Appointment</span>
          </button>

          {/* Admin / Persona Switcher */}
          <div className="relative">
            <button
              id="role-switcher-btn"
              onClick={() => setRoleSelectorOpen(!roleSelectorOpen)}
              className={`p-2 rounded-full transition-all border ${
                currentView === 'admin'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200 border-slate-200'
              }`}
              title="Switch Workspace Persona or Access Dashboard"
            >
              <Shield className="w-4 h-4" />
            </button>

            {roleSelectorOpen && (
              <div className="absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95">
                <div className="px-3 py-2 border-b border-slate-100 mb-1">
                  <p className="text-xs font-semibold text-slate-800">Select Role Persona</p>
                  <p className="text-[11px] text-slate-500">Preview RBAC permissions</p>
                </div>
                {(['super_admin', 'receptionist', 'dentist', 'patient'] as UserRole[]).map(role => (
                  <button
                    key={role}
                    onClick={() => {
                      onRoleChange(role);
                      setRoleSelectorOpen(false);
                      if (role !== 'patient') onNavigate('admin');
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                      userRole === role
                        ? 'bg-blue-50 text-blue-700 font-semibold'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="capitalize">{role.replace('_', ' ')}</span>
                    {userRole === role && <span className="w-2 h-2 rounded-full bg-blue-600" />}
                  </button>
                ))}
                <div className="border-t border-slate-100 mt-1 pt-1">
                  <button
                    onClick={() => {
                      onNavigate('admin');
                      setRoleSelectorOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-blue-600 hover:bg-blue-50 flex items-center justify-between"
                  >
                    <span>Open Admin Workspace</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 bg-white/95 backdrop-blur-2xl border border-slate-200/80 rounded-3xl p-5 shadow-2xl space-y-3 animate-in slide-in-from-top-3">
          <div className="flex flex-col gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                  active === item.id
                    ? 'bg-blue-50 text-blue-600 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenAiAssistant();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-2xl text-xs font-semibold bg-sky-50 text-sky-700 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-sky-600" />
              <span>AI Triage Consultation</span>
            </button>
            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-2xl text-xs font-semibold bg-blue-600 text-white shadow-md shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Online Appointment</span>
            </button>
            <button
              onClick={() => {
                onNavigate('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-2xl text-xs font-semibold bg-slate-100 text-slate-700 flex items-center justify-center gap-2"
            >
              <Shield className="w-4 h-4 text-slate-500" />
              <span>Admin / Staff Dashboard</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
