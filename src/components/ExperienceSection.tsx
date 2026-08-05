import React from 'react';
import { Calendar, Building2, Sparkles, Smile } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Book',
      desc: 'Schedule your appointment online in minutes with instant slot availability.',
      icon: Calendar,
      iconBg: 'bg-blue-100 text-blue-600',
    },
    {
      num: '02',
      title: 'Visit',
      desc: 'Enjoy a warm welcome in our serene, Apple-inspired patient lounge.',
      icon: Building2,
      iconBg: 'bg-indigo-100 text-indigo-600',
    },
    {
      num: '03',
      title: 'Treat',
      desc: 'Receive expert, gentle care with laser dentistry and 3D precision tools.',
      icon: Sparkles,
      iconBg: 'bg-sky-100 text-sky-600',
    },
    {
      num: '04',
      title: 'Smile',
      desc: 'Leave with renewed confidence, zero pain, and a radiant healthy smile.',
      icon: Smile,
      iconBg: 'bg-rose-100 text-rose-600',
    },
  ];

  return (
    <section id="experience-section" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Container Panel */}
        <div className="bg-slate-50/80 border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-lg shadow-slate-900/5">
          
          {/* Header */}
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans mb-3">
              A Seamless Experience
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              From booking to your perfect smile, we make the journey simple, transparent, and stress-free.
            </p>
          </div>

          {/* Timeline Grid */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Horizontal Line behind icons for Desktop */}
            <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-0.5 border-t-2 border-dashed border-slate-200 z-0" />

            {steps.map((step, idx) => {
              const IconComp = step.icon;
              return (
                <div key={idx} className="relative z-10 space-y-4 text-left group">
                  <div className="flex items-center gap-3">
                    <div className={`w-14 h-14 rounded-2xl ${step.iconBg} flex items-center justify-center shrink-0 shadow-sm border border-white group-hover:scale-110 transition-transform`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-400 font-mono tracking-wider">
                      {step.num}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
};
