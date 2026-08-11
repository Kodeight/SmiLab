import React from 'react';
import { ArrowUp, Instagram, Facebook, Twitter, Youtube, Clock, Phone, MapPin } from 'lucide-react';
import { ToothLogoBadge } from './ToothLogo';

interface FooterProps {
  onNavigate: (view: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-slate-950 border-t border-slate-800 pt-16 pb-12 text-slate-400 text-xs">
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
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              <ToothLogoBadge />
              <div>
                <span className="font-bold text-xl tracking-tight text-white font-sans block leading-none">
                  Smi<span className="text-blue-500">Lab</span>
                </span>
                <span className="text-[10px] tracking-widest text-slate-400 font-medium uppercase block mt-0.5">
                  Dental Clinic & Studio
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Architectural Dentistry for Modern Smiles. Engineered for painless care, instant online booking, and radiant restorations.
            </p>

            <div className="space-y-2 pt-1 text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>100 Apple Park Way, Suite 400, Cupertino, CA</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Emergency Desk: +1 (800) 555-SMILE</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors text-slate-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors text-slate-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors text-slate-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors text-slate-300">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-white text-xs tracking-wider uppercase flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>Clinic Hours</span>
            </h4>
            <div className="space-y-2 text-xs text-slate-400 border-l border-slate-800 pl-3">
              <div>
                <strong className="text-slate-200 block">Monday – Friday</strong>
                <span>8:00 AM – 7:00 PM</span>
              </div>
              <div>
                <strong className="text-slate-200 block">Saturday</strong>
                <span>9:00 AM – 4:00 PM</span>
              </div>
              <div>
                <strong className="text-slate-200 block">Sunday</strong>
                <span className="text-slate-500">Closed (Emergency On-Call)</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-white text-xs tracking-wider uppercase">Navigation</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-blue-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-blue-400 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-400 transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('doctors')} className="hover:text-blue-400 transition-colors">
                  Doctors
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('my-appointments')} className="hover:text-blue-400 transition-colors text-blue-400 font-semibold">
                  My Appointments
                </button>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-white text-xs tracking-wider uppercase">Care Services</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-400 transition-colors">
                  General Dentistry
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-400 transition-colors">
                  Laser Teeth Whitening
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-400 transition-colors">
                  Dental Implants
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-blue-400 transition-colors">
                  Orthodontics & Invisalign
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-blue-400 transition-colors text-blue-400 font-semibold">
                  Schedule Online →
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© 2026 SmiLab Dental Clinic. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate('privacy-terms')} className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => onNavigate('privacy-terms')} className="hover:text-slate-300 transition-colors">
              Terms of Service
            </button>

            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5"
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

