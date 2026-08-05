import React from 'react';
import { ShieldCheck, HeartHandshake, UserCheck, ArrowRight } from 'lucide-react';

interface WhyChooseSectionProps {
  onLearnMoreAbout: () => void;
}

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({ onLearnMoreAbout }) => {
  const features = [
    {
      icon: ShieldCheck,
      iconBg: 'bg-blue-100 text-blue-600',
      title: 'Advanced Technology',
      desc: 'State-of-the-art equipment for precise diagnosis, 3D imaging, and painless treatment.',
    },
    {
      icon: HeartHandshake,
      iconBg: 'bg-purple-100 text-purple-600',
      title: 'Gentle & Painless',
      desc: 'Comfort-first care that puts your well-being at ease with laser dentistry options.',
    },
    {
      icon: UserCheck,
      iconBg: 'bg-sky-100 text-sky-600',
      title: 'Personalized Care',
      desc: 'Custom treatment plans tailored meticulously to your unique smile and budget.',
    },
  ];

  return (
    <section id="why-choose-section" className="py-16 md:py-24 bg-slate-50/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Studio Image Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl group">
              <img
                src="/src/assets/images/modern_dental_studio_1785945206585.jpg"
                alt="SmiLab Dental Studio Chair"
                className="w-full h-[380px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
            </div>

            <button
              id="why-choose-learn-more"
              onClick={onLearnMoreAbout}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group pt-1"
            >
              <span>Learn more about us</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Text & Features Column */}
          <div className="lg:col-span-6 space-y-8 relative">
            
            {/* Subtle Watermark Number */}
            <span className="absolute -top-12 right-0 text-8xl sm:text-9xl font-extrabold text-slate-200/50 select-none pointer-events-none font-sans">
              01
            </span>

            <div className="space-y-3 relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block">
                WHY CHOOSE SMILAB
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight font-sans">
                Care that goes beyond dentistry
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                At SmiLab, we combine advanced technology with a gentle approach to deliver exceptional dental care in a comfortable and relaxing environment.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="space-y-4 relative z-10">
              {features.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-2xl bg-white/80 border border-slate-200/60 shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex items-start gap-4"
                  >
                    <div className={`p-3 rounded-2xl ${feat.iconBg} shrink-0`}>
                      <Icon className="w-6 h-6" />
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
