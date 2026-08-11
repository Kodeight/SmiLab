import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, Sparkles, Smile, Crown, Sparkle, Clock, Activity, Heart, Zap, Shield, UserCheck } from 'lucide-react';
import { DentalService } from '../types';

interface ServicesSectionProps {
  services: DentalService[];
  onSelectService: (service: DentalService) => void;
  onViewAllServices: () => void;
  onBookService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService,
  onViewAllServices,
  onBookService,
}) => {
  const [activeTabId, setActiveTabId] = useState<string>(services[0]?.id || 'srv-1');

  const activeService = services.find(s => s.id === activeTabId) || services[0];

  const handleNextTab = () => {
    const currentIndex = services.findIndex(s => s.id === activeTabId);
    const nextIndex = (currentIndex + 1) % services.length;
    setActiveTabId(services[nextIndex].id);
  };

  const handlePrevTab = () => {
    const currentIndex = services.findIndex(s => s.id === activeTabId);
    const prevIndex = (currentIndex - 1 + services.length) % services.length;
    setActiveTabId(services[prevIndex].id);
  };

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return Sparkles;
      case 'Smile':
        return Smile;
      case 'Crown':
        return Crown;
      case 'Sparkle':
        return Sparkle;
      case 'Activity':
        return Activity;
      case 'Heart':
        return Heart;
      case 'Zap':
        return Zap;
      case 'Shield':
        return Shield;
      case 'UserCheck':
        return UserCheck;
      default:
        return ShieldCheck;
    }
  };

  return (
    <section id="services-section" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
              OUR SERVICES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
              All Your Dental Needs, Under One Roof
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button
              id="services-view-all-btn"
              onClick={onViewAllServices}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              <span>View all services</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Carousel Arrow Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevTab}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200/80 flex items-center justify-center text-slate-700 transition-colors"
                title="Previous Service"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextTab}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200/80 flex items-center justify-center text-slate-700 transition-colors"
                title="Next Service"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Tabbed Service Card Container */}
        <div className="liquid-glass border border-slate-200/80 rounded-[28px] p-4 sm:p-6 lg:p-8 shadow-xl shadow-slate-900/5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Sidebar Tabs */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {services.map(s => {
              const IconComp = getServiceIcon(s.iconName);
              const isActive = s.id === activeTabId;
              return (
                <button
                  key={s.id}
                  id={`service-tab-${s.id}`}
                  onClick={() => setActiveTabId(s.id)}
                  className={`w-full text-left px-5 py-4 rounded-2xl flex items-center gap-3.5 transition-all ${
                    isActive
                      ? 'bg-white text-blue-600 font-bold shadow-md shadow-slate-900/5 border border-slate-200/80'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-blue-600 text-white' : 'bg-slate-200/60 text-slate-600'
                    }`}
                  >
                    <IconComp className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-sm font-semibold truncate">{s.title}</span>
                </button>
              );
            })}
          </div>

          {/* Right Active Service Panel */}
          {activeService && (
            <div className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/70 shadow-2xs flex flex-col justify-between gap-6">
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                
                {/* Text & Specs */}
                <div className="md:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                    <span>{activeService.category} Care</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-sans">
                    {activeService.title}
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {activeService.fullDesc}
                  </p>

                  {/* Highlights Checkmarks */}
                  <div className="space-y-2 pt-2">
                    {activeService.benefits.slice(0, 3).map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price & Duration details */}
                  <div className="flex items-center gap-4 pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
                    <div>
                      <span>Estimated Cost: </span>
                      <strong className="text-slate-900 font-bold">{activeService.priceEstimate}</strong>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{activeService.durationMinutes} mins</span>
                    </div>
                  </div>
                </div>

                {/* Service Image / 3D Render preview */}
                <div className="md:col-span-5">
                  <div className="rounded-2xl overflow-hidden border border-slate-200/80 shadow-md aspect-4/3 relative group">
                    <img
                      src={activeService.image}
                      alt={activeService.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <button
                  id="service-book-this-btn"
                  onClick={() => onBookService(activeService.id)}
                  className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md shadow-blue-500/20 hover:shadow-blue-500/35 transition-all flex items-center gap-2"
                >
                  <span>Book This Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onSelectService(activeService)}
                  className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                >
                  Full Service Details
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
