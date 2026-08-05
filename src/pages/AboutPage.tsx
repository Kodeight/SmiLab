import React from 'react';
import { ShieldCheck, Award, HeartHandshake, Sparkles, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenBooking }) => {
  return (
    <div id="about-page" className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Hero Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden border border-slate-800 shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400 block">
            ABOUT SMILAB
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight font-sans">
            Redefining Dental Care with Technology & Compassion
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Founded in 2014, SmiLab was designed from the ground up to eliminate dental anxiety, embrace state-of-the-art 3D imaging, and offer effortless zero-wait appointment booking.
          </p>
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg transition-all"
          >
            <span>Book Your Visit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-30 hidden lg:block pointer-events-none">
          <img
            src="/src/assets/images/modern_dental_studio_1785945206585.jpg"
            alt="Studio Interior"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Values Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">Painless Precision</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            We utilize medical-grade diode lasers, digital intraoral 3D scanners, and gentle air-polishing to deliver zero-vibration procedures.
          </p>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">World-Class Specialists</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Our team comprises Columbia, Harvard, and NYU graduates certified in 3D-guided implantology and Diamond Invisalign status.
          </p>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-slate-900 text-lg">Apple-Style Comfort</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Relax in ambient noise-canceling lounges equipped with high-res display entertainment and complimentary warm beverage bars.
          </p>
        </div>
      </div>

    </div>
  );
};
