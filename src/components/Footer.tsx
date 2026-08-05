import React from 'react';
import { Sparkles, ArrowUp, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-slate-50 border-t border-slate-200/80 pt-16 pb-12 text-slate-600 text-xs">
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
              className="flex items-center gap-3 cursor-pointer select-none"
            >
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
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

            <p className="text-slate-500 text-xs leading-relaxed max-w-sm">
              SmiLab is an enterprise Apple-inspired dental clinic platform engineered for zero-wait appointment scheduling, gentle laser procedures, and radiant smile transformations.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-slate-900 text-xs tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-blue-600 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-blue-600 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-600 transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('doctors')} className="hover:text-blue-600 transition-colors">
                  Doctors
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('my-appointments')} className="hover:text-blue-600 transition-colors font-semibold text-blue-600">
                  My Appointments
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blog')} className="hover:text-blue-600 transition-colors">
                  Blog & News
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-blue-600 transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-slate-900 text-xs tracking-wider uppercase">Services</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-600 transition-colors">
                  General Dentistry
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-600 transition-colors">
                  Teeth Whitening
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-600 transition-colors">
                  Dental Implants
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-600 transition-colors">
                  Orthodontics & Invisalign
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-600 transition-colors">
                  Cosmetic Dentistry
                </button>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-slate-900 text-xs tracking-wider uppercase">Support & Legal</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-blue-600 transition-colors">
                  FAQs & Help Center
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-blue-600 transition-colors">
                  Online Appointment
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy-terms')} className="hover:text-blue-600 transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy-terms')} className="hover:text-blue-600 transition-colors">
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-[11px]">
          <p>© 2026 SmiLab Dental Clinic. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-md shadow-blue-500/20 transition-all hover:-translate-y-0.5"
            title="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
