import React from 'react';
import { ShieldCheck, HeartHandshake, UserCheck, ArrowRight } from 'lucide-react';

interface WhyChooseSectionProps {
  onLearnMoreAbout: () => void;
}

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({ onLearnMoreAbout }) => {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Advanced Technology',
      desc: 'State-of-the-art equipment for precise diagnosis, 3D digital imaging, and gentle laser treatment.',
    },
    {
      icon: HeartHandshake,
      title: 'Gentle & Painless',
      desc: 'Comfort-first care designed to eliminate anxiety with soothing lounge amenities and painless procedures.',
    },
    {
      icon: UserCheck,
      title: 'Personalized Care',
      desc: 'Tailored treatment plans created meticulously for your individual health goals, schedule, and budget.',
    },
  ];

  return (
    <section id="why-choose-section" className="py-16 md:py-24 bg-slate-50/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Studio Editorial Image */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-[28px] overflow-hidden border border-slate-200/80 shadow-lg group bg-white">
              <img
                src="/src/assets/images/modern_dental_studio_1785945206585.jpg"
                alt="SmiLab Dental Studio Chair"
                className="w-full h-[400px] sm:h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
            </div>

            <button
              id="why-choose-learn-more"
              onClick={onLearnMoreAbout}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group pt-1"
            >
              <span>Learn more about our practice</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Text & Clean Rows */}
          <div className="lg:col-span-6 space-y-8 relative">
            
            {/* Subtle Watermark Number */}
            <span className="absolute -top-12 right-0 text-8xl sm:text-9xl font-extrabold text-slate-200/60 select-none pointer-events-none font-sans">
              01
            </span>

            <div className="space-y-3 relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block">
                WHY CHOOSE SMILAB
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight font-sans">
                Care that goes beyond dentistry.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                At SmiLab, we combine advanced digital diagnostic technology with a gentle, patient-centered approach to deliver exceptional care in a soothing, comfortable environment.
              </p>
            </div>

            {/* Simple Clean Benefit Rows */}
            <div className="space-y-4 relative z-10">
              {features.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex items-start gap-4"
                  >
                    <div className="p-3 rounded-2xl bg-blue-50 text-blue-600 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base mb-1">{feat.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

