import React, { useState, useRef } from 'react';
import { Sparkles, ArrowLeftRight } from 'lucide-react';

export const BeforeAfterSection: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const beforeImage = '/src/assets/images/dental_before_smile_1786464368134.jpg';
  const afterImage = '/src/assets/images/dental_after_smile_1786464389897.jpg';

  const updatePositionFromEvent = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percent);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromEvent(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromEvent(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section id="smile-transformations-section" className="py-16 md:py-24 bg-slate-50/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
            SMILE TRANSFORMATIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans mb-3">
            Creating Confident Smiles
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Drag the comparison slider to see the difference modern cosmetic dentistry and whitening make.
          </p>
        </div>

        {/* Large Cinematic Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-[32px] border border-slate-200/80 p-5 sm:p-8 shadow-xl shadow-slate-900/5 space-y-6">
          
          <div className="flex items-center justify-between px-2">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Porcelain Veneers & Laser Whitening</h3>
              <p className="text-xs text-slate-500 font-medium">Actual SmiLab Patient Case Study</p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Verified Clinical Result</span>
            </div>
          </div>

          {/* Interactive Drag Container with Pointer Capture */}
          <div
            ref={containerRef}
            className="relative h-72 sm:h-[420px] rounded-[24px] overflow-hidden cursor-ew-resize select-none border border-slate-200 touch-none"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
          >
            {/* After Image (Full Container) */}
            <img
              src={afterImage}
              alt="After Dental Smile Restoration"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-xs font-bold tracking-wider">
              AFTER
            </div>

            {/* Before Image (Clipped Overlay) */}
            <div
              className="absolute top-0 left-0 bottom-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <div
                className="relative h-full"
                style={{ width: containerRef.current ? containerRef.current.clientWidth : '100%' }}
              >
                <img
                  src={beforeImage}
                  alt="Before Dental Treatment"
                  className="absolute top-0 left-0 h-full w-full object-cover max-w-none"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-xs font-bold tracking-wider">
                BEFORE
              </div>
            </div>

            {/* Draggable Divider Line & Knob */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-blue-600 shadow-2xl border-2 border-blue-600 flex items-center justify-center">
                <ArrowLeftRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Treatment Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100 text-center">
            <div className="p-3 bg-slate-50/80 rounded-2xl">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Treatment</span>
              <strong className="text-xs sm:text-sm text-slate-800 font-bold">Porcelain Veneers</strong>
            </div>
            <div className="p-3 bg-slate-50/80 rounded-2xl">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Duration</span>
              <strong className="text-xs sm:text-sm text-slate-800 font-bold">2–3 visits</strong>
            </div>
            <div className="p-3 bg-slate-50/80 rounded-2xl">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Result</span>
              <strong className="text-xs sm:text-sm text-slate-800 font-bold">Natural Brighter Smile</strong>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

