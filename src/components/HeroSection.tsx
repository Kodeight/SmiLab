import React, { useState } from 'react';
import { ArrowRight, Compass, Calendar, Users, Star, Heart, Sparkles, X, Building, CheckCircle2 } from 'lucide-react';
import { DentalService, Doctor } from '../types';

interface HeroSectionProps {
  doctors?: Doctor[];
  services: DentalService[];
  onOpenBooking: (doctorId?: string, serviceId?: string) => void;
  onOpenAiAssistant?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  doctors = [],
  services = [],
  onOpenBooking,
  onOpenAiAssistant,
}) => {
  const [selectedDate, setSelectedDate] = useState('2026-08-12');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [selectedService, setSelectedService] = useState(services[0]?.id || 'srv-1');
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [activeTourTab, setActiveTourTab] = useState<'lounge' | '3d_suite' | 'laser_studio'>('lounge');

  const handleQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenBooking(undefined, selectedService);
  };

  const tourHighlights = {
    lounge: {
      title: 'Zen Patient Lounge',
      desc: 'Designed with warm natural textures, acoustic dampening, and complimentary refreshments for a stress-free wait.',
      img: '/src/assets/images/modern_dental_studio_1785945206585.jpg',
      features: ['Acoustic Noise Reduction', 'Organic Teas & Espresso Bar', 'Complimentary iPad Stations'],
    },
    '3d_suite': {
      title: '3D Digital Imaging Suite',
      desc: 'Powered by 3D CBCT intraoral scanners and AI diagnostic software for sub-millimeter surgical accuracy.',
      img: '/src/assets/images/hero_smile_bg_1785947639735.jpg',
      features: ['90% Lower Radiation CBCT', 'Instant 3D Intraoral Scanning', 'AI Cavity Triage Detection'],
    },
    laser_studio: {
      title: 'Laser & Aesthetic Studio',
      desc: 'Equipped with medical-grade diode lasers and Philips Zoom technology for zero-pain procedures.',
      img: '/src/assets/images/dental_after_smile_1786464389897.jpg',
      features: ['Enamel-Safe Philips Zoom Laser', 'Microscopic Endodontic Care', 'Ergonomic Memory Foam Chairs'],
    },
  };

  return (
    <section id="hero-section" className="relative pt-4 pb-12 md:pt-8 md:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Container */}
        <div className="relative rounded-[32px] bg-white border border-slate-200/80 p-6 sm:p-10 md:p-12 shadow-xl shadow-slate-900/5 overflow-hidden min-h-[580px] flex flex-col justify-between">
          
          {/* Background Photography with Subtle Gradient Vignette */}
          <div className="absolute top-0 right-0 w-full md:w-3/5 h-full z-0 opacity-95 pointer-events-none overflow-hidden rounded-r-[32px]">
            <img
              src="/src/assets/images/hero_smile_bg_1785947639735.jpg"
              alt="Radiant Smile Dental Care SmiLab"
              className="w-full h-full object-cover object-center md:object-top"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent md:block hidden" />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent md:hidden" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column Content */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full apple-material-1 border border-slate-200/80 shadow-xs text-xs font-semibold text-slate-800">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Trusted by 2,000+ happy patients</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.06] tracking-tight font-sans">
                Your Smile.{' '}
                <span className="text-blue-600">
                  Perfectly Scheduled.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-slate-600 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
                Experience gentle, world-class dental care with instant online booking, specialist consultations, and AI-assisted care tracking.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  id="hero-book-cta"
                  onClick={() => onOpenBooking()}
                  className="apple-btn-primary px-7 py-3.5 text-sm flex items-center gap-2.5 group"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  id="hero-studio-tour"
                  onClick={() => setTourModalOpen(true)}
                  className="apple-btn-secondary px-6 py-3.5 text-sm flex items-center gap-2.5"
                >
                  <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                    <Compass className="w-3 h-3 stroke-[2.5]" />
                  </div>
                  <span>Explore Studio Tour</span>
                </button>

                {onOpenAiAssistant && (
                  <button
                    onClick={onOpenAiAssistant}
                    className="px-4 py-3.5 rounded-full text-xs font-semibold text-blue-700 bg-blue-50/80 hover:bg-blue-100/80 border border-blue-200/60 transition-all flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span>AI Symptom Triage</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Quick Appointment Widget */}
            <div className="lg:col-span-5">
              <div className="apple-material-3 rounded-[28px] p-6 sm:p-7 border border-white shadow-2xl relative">
                
                <div className="flex items-center justify-between pb-4 border-b border-slate-200/60 mb-5">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">Instant Appointment</h3>
                    <p className="text-xs text-slate-500 font-medium">Select date & service below</p>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
                    <Calendar className="w-5 h-5" />
                  </div>
                </div>

                <form onSubmit={handleQuickBook} className="space-y-4">
                  {/* Select Date */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={e => setSelectedDate(e.target.value)}
                      className="w-full bg-white/90 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>

                  {/* Select Time */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Preferred Time
                    </label>
                    <select
                      value={selectedTime}
                      onChange={e => setSelectedTime(e.target.value)}
                      className="w-full bg-white/90 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    >
                      <option value="09:00 AM">09:00 AM - Morning Slot</option>
                      <option value="10:30 AM">10:30 AM - Morning Slot</option>
                      <option value="02:00 PM">02:00 PM - Afternoon Slot</option>
                      <option value="04:00 PM">04:00 PM - Evening Slot</option>
                    </select>
                  </div>

                  {/* Select Service */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Service
                    </label>
                    <select
                      value={selectedService}
                      onChange={e => setSelectedService(e.target.value)}
                      className="w-full bg-white/90 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    >
                      {services.map(s => (
                        <option key={s.id} value={s.id}>
                          {s.title} ({s.priceEstimate})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Book Now Button */}
                  <button
                    type="submit"
                    id="hero-quick-book-submit"
                    className="apple-btn-primary w-full py-3.5 text-sm flex items-center justify-center gap-2 mt-3"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>

          </div>

          {/* Bottom Stats Panel */}
          <div className="relative z-10 mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 apple-material-2 rounded-2xl p-4 sm:p-5 border border-white/80">
            
            <div className="flex items-center gap-3.5 p-1">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-slate-900 tracking-tight font-sans">2,000+</p>
                <p className="text-xs text-slate-500 font-medium">Happy Patients</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-1">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-slate-900 tracking-tight font-sans">12,500+</p>
                <p className="text-xs text-slate-500 font-medium">Appointments</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-1">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-slate-900 tracking-tight font-sans">98%</p>
                <p className="text-xs text-slate-500 font-medium">Patient Satisfaction</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-1">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-slate-900 tracking-tight font-sans">15+</p>
                <p className="text-xs text-slate-500 font-medium">Years Experience</p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Virtual Studio Tour Modal */}
      {tourModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">SmiLab Studio Tour</h3>
                  <p className="text-xs text-slate-500 font-medium">Explore our state-of-the-art dental care facility</p>
                </div>
              </div>
              <button
                onClick={() => setTourModalOpen(false)}
                className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tour Location Selector Tabs */}
            <div className="flex items-center gap-2 bg-slate-100/70 p-1.5 rounded-2xl">
              <button
                onClick={() => setActiveTourTab('lounge')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTourTab === 'lounge'
                    ? 'bg-white text-blue-600 shadow-xs border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Zen Lounge
              </button>
              <button
                onClick={() => setActiveTourTab('3d_suite')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTourTab === '3d_suite'
                    ? 'bg-white text-blue-600 shadow-xs border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                3D Diagnostic Suite
              </button>
              <button
                onClick={() => setActiveTourTab('laser_studio')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTourTab === 'laser_studio'
                    ? 'bg-white text-blue-600 shadow-xs border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Laser Studio
              </button>
            </div>

            {/* Tour Active Facility Display */}
            <div className="space-y-4">
              <div className="aspect-video bg-slate-100 rounded-2xl overflow-hidden relative border border-slate-200/80 shadow-inner group">
                <img
                  src={tourHighlights[activeTourTab].img}
                  alt={tourHighlights[activeTourTab].title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-6 text-white space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-sky-400">
                    Featured Studio Facility
                  </span>
                  <h4 className="font-extrabold text-xl sm:text-2xl">{tourHighlights[activeTourTab].title}</h4>
                  <p className="text-xs text-slate-200 line-clamp-2 max-w-lg">{tourHighlights[activeTourTab].desc}</p>
                </div>
              </div>

              {/* Facility Technology Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {tourHighlights[activeTourTab].features.map((feat, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-slate-200/60 flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span className="truncate">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                onClick={() => {
                  setTourModalOpen(false);
                  onOpenBooking();
                }}
                className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 font-bold text-xs text-white shadow-md flex items-center gap-2"
              >
                <span>Book Visit at This Studio</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setTourModalOpen(false)}
                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 font-semibold text-xs text-slate-700"
              >
                Close Studio Tour
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

