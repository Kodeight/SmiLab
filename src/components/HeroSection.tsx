import React, { useState } from 'react';
import { ArrowRight, Play, Calendar, Users, Star, Heart, Clock, Sparkles, CheckCircle, X } from 'lucide-react';
import { DentalService } from '../types';

interface HeroSectionProps {
  onOpenBookingWithParams: (date?: string, time?: string, serviceId?: string) => void;
  services: DentalService[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBookingWithParams, services }) => {
  const [selectedDate, setSelectedDate] = useState('2026-08-10');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [selectedService, setSelectedService] = useState(services[0]?.id || 'srv-1');
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const handleQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenBookingWithParams(selectedDate, selectedTime, selectedService);
  };

  return (
    <section id="hero-section" className="relative pt-6 pb-16 md:pt-10 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Grid */}
        <div className="relative rounded-3xl bg-slate-100/40 border border-slate-200/60 p-6 sm:p-10 md:p-12 backdrop-blur-2xl overflow-hidden min-h-[580px] flex flex-col justify-between">
          
          {/* Background Ambient Glows & Background Image */}
          <div className="absolute top-0 right-0 w-full md:w-3/5 h-full z-0 opacity-90 pointer-events-none overflow-hidden rounded-r-3xl">
            <img
              src="/src/assets/images/hero_smiling_woman_1785945190226.jpg"
              alt="Smiling Woman SmiLab Dental Care"
              className="w-full h-full object-cover object-center md:object-top"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-100/95 via-slate-100/70 to-transparent md:block hidden" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-100 via-transparent to-transparent md:hidden" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-slate-200/80 backdrop-blur-md shadow-2xs text-xs font-semibold text-slate-700">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Trusted by 2,000+ happy patients</span>
              </div>

              {/* Main Keynote Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.08] font-sans">
                Your Smile.{' '}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                  Perfectly Scheduled.
                </span>
              </h1>

              {/* Subtitle Paragraph */}
              <p className="text-slate-600 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
                Experience premium dental care with modern technology, gentle treatment, and effortless online booking.
              </p>

              {/* Hero Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  id="hero-book-cta"
                  onClick={() => onOpenBookingWithParams()}
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all group"
                >
                  <span>Book Appointment</span>
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>

                <button
                  id="hero-watch-video"
                  onClick={() => setVideoModalOpen(true)}
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-800 bg-white/90 hover:bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all group"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </div>
                  <span>Watch Video</span>
                </button>
              </div>
            </div>

            {/* Right Quick Appointment Widget */}
            <div className="lg:col-span-5">
              <div className="bg-white/85 backdrop-blur-2xl border border-white/80 rounded-3xl p-6 sm:p-7 shadow-2xl shadow-blue-900/10 hover:shadow-blue-900/15 transition-all relative">
                
                <div className="flex items-center justify-between pb-5 border-b border-slate-100 mb-5">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">Book Your Appointment</h3>
                    <p className="text-xs text-slate-500">Instant availability checking</p>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/30">
                    <Calendar className="w-5 h-5" />
                  </div>
                </div>

                <form onSubmit={handleQuickBook} className="space-y-4">
                  {/* Select Date */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Select Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={e => setSelectedDate(e.target.value)}
                        className="w-full bg-slate-50/80 border border-slate-200/80 rounded-2xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Select Time */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Select Time
                    </label>
                    <select
                      value={selectedTime}
                      onChange={e => setSelectedTime(e.target.value)}
                      className="w-full bg-slate-50/80 border border-slate-200/80 rounded-2xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    >
                      <option value="09:00 AM">09:00 AM - Morning Slot</option>
                      <option value="10:30 AM">10:30 AM - Morning Slot</option>
                      <option value="02:00 PM">02:00 PM - Afternoon Slot</option>
                      <option value="04:00 PM">04:00 PM - Late Afternoon</option>
                    </select>
                  </div>

                  {/* Select Service */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Select Service
                    </label>
                    <select
                      value={selectedService}
                      onChange={e => setSelectedService(e.target.value)}
                      className="w-full bg-slate-50/80 border border-slate-200/80 rounded-2xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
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
                    className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white font-semibold text-sm shadow-md shadow-blue-500/25 hover:shadow-blue-500/40 hover:opacity-95 transition-all flex items-center justify-center gap-2 group mt-2"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>

          </div>

          {/* Floating Glass Stats Bar */}
          <div className="relative z-10 mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white/70 backdrop-blur-xl border border-white/90 rounded-2xl p-4 sm:p-5 shadow-lg shadow-slate-900/5">
            
            {/* Stat 1 */}
            <div className="flex items-center gap-3.5 p-2">
              <div className="w-11 h-11 rounded-2xl bg-blue-100/80 text-blue-600 flex items-center justify-center shrink-0">
                <Users className="w-5.5 h-5.5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-sans">2,000+</p>
                <p className="text-xs text-slate-500 font-medium">Happy Patients</p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-3.5 p-2">
              <div className="w-11 h-11 rounded-2xl bg-emerald-100/80 text-emerald-600 flex items-center justify-center shrink-0">
                <Calendar className="w-5.5 h-5.5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-sans">12,500+</p>
                <p className="text-xs text-slate-500 font-medium">Appointments</p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-3.5 p-2">
              <div className="w-11 h-11 rounded-2xl bg-purple-100/80 text-purple-600 flex items-center justify-center shrink-0">
                <Star className="w-5.5 h-5.5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-sans">98%</p>
                <p className="text-xs text-slate-500 font-medium">Patient Satisfaction</p>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex items-center gap-3.5 p-2">
              <div className="w-11 h-11 rounded-2xl bg-rose-100/80 text-rose-600 flex items-center justify-center shrink-0">
                <Heart className="w-5.5 h-5.5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-sans">15+</p>
                <p className="text-xs text-slate-500 font-medium">Years of Experience</p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Video Keynote Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full p-6 shadow-2xl relative text-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-400" />
                <h3 className="font-bold text-lg">SmiLab Keynote Experience</h3>
              </div>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="aspect-video bg-slate-950 rounded-2xl overflow-hidden relative flex flex-col items-center justify-center border border-slate-800">
              <img
                src="/src/assets/images/modern_dental_studio_1785945206585.jpg"
                alt="Clinic Video Preview"
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3 bg-slate-950/40">
                <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xl animate-pulse">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
                <h4 className="font-bold text-xl">The SmiLab Apple-Inspired Dental Journey</h4>
                <p className="text-xs text-slate-300 max-w-md">
                  Discover how our 3D guided implants, laser whitening, and zero-anxiety patient lounges deliver the ultimate dental experience.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setVideoModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-xs"
              >
                Close Keynote Video
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
