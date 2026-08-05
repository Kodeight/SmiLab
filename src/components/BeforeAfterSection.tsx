import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export const BeforeAfterSection: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const transformations = [
    {
      title: 'Porcelain Veneer Smile Makeover',
      treatment: '8 Upper Porcelain Veneers',
      beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
      afterImage: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
      details: 'Corrected discoloration and minor alignment gaps in 2 visits.'
    }
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percent);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percent);
  };

  return (
    <section id="smile-transformations-section" className="py-16 md:py-24 bg-slate-50/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
            REAL RESULTS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans mb-3">
            Smile Transformations
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Drag the slider control left and right to compare real before & after dental restorations.
          </p>
        </div>

        {/* Interactive Comparison Slider */}
        <div className="max-w-3xl mx-auto liquid-glass rounded-[28px] border border-slate-200/80 p-4 sm:p-6 shadow-2xl space-y-4">
          
          <div className="flex items-center justify-between px-2">
            <div>
              <h3 className="font-bold text-slate-900 text-base">{transformations[0].title}</h3>
              <p className="text-xs text-slate-500">{transformations[0].treatment}</p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Verified Patient Result</span>
            </div>
          </div>

          {/* Slider Container */}
          <div
            className="relative h-72 sm:h-96 rounded-2xl overflow-hidden cursor-ew-resize select-none border border-slate-200"
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* After Image (Background) */}
            <img
              src={transformations[0].afterImage}
              alt="After Smile Transformation"
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold">
              AFTER
            </div>

            {/* Before Image (Clipped Overlay) */}
            <div
              className="absolute top-0 left-0 bottom-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={transformations[0].beforeImage}
                alt="Before Smile Transformation"
                className="absolute top-0 left-0 h-full max-w-none object-cover"
                style={{ width: '100%', height: '100%' }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold">
                BEFORE
              </div>
            </div>

            {/* Slider Divider Line & Thumb */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-xl cursor-ew-resize z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-blue-600 shadow-xl border-2 border-blue-600 flex items-center justify-center text-xs font-bold">
                ↔
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 text-center italic">
            "{transformations[0].details}"
          </p>

        </div>

      </div>
    </section>
  );
};
