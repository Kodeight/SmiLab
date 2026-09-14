import React, { useCallback, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Sparkles, ArrowLeftRight } from 'lucide-react';
import { useI18n } from '../i18n';

// SINGLE SOURCE OF TRUTH — the same patient, angle, crop, lighting.
// The "before" look is produced from this exact image with a LOCALIZED
// teeth-region tint only (feathered mask over the teeth band). Gums, lips
// and lighting outside the mask are pixel-identical to "after".
const SOURCE_IMAGE = '/images/dental_after_smile_1786464389897.jpg';

export const BeforeAfterSection: React.FC = () => {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePositionFromEvent = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPosition(Math.max(2, Math.min(98, (x / rect.width) * 100)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromEvent(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromEvent(e.clientX);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setSliderPosition(p => Math.max(2, p - 4));
    if (e.key === 'ArrowRight') setSliderPosition(p => Math.min(98, p + 4));
    if (e.key === 'Home') setSliderPosition(2);
    if (e.key === 'End') setSliderPosition(98);
  };

  return (
    <section id="smile-transformations-section" className="relative bg-slate-50/50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 240, damping: 28 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-blue-600">
            {t('before.eyebrow')}
          </span>
          <h2 className="mb-3 font-sans text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t('before.title')}
          </h2>
          <p className="text-sm text-slate-600 sm:text-base">{t('before.copy')}</p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 32, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 220, damping: 28 }}
          className="mx-auto max-w-4xl space-y-6 rounded-[32px] border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8"
        >
          <div className="flex items-center justify-between px-2">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Porcelain Veneers & Laser Whitening</h3>
              <p className="text-xs font-medium text-slate-500">{t('before.caseStudy')}</p>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              <span>{t('before.verified')}</span>
            </div>
          </div>

          {/* Interactive comparison — AFTER base, BEFORE clipped overlay, same geometry */}
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label={`${t('before.before')} / ${t('before.after')}`}
            aria-valuenow={Math.round(sliderPosition)}
            aria-valuemin={0}
            aria-valuemax={100}
            onKeyDown={handleKeyDown}
            className="relative h-72 cursor-ew-resize select-none overflow-hidden rounded-[24px] border border-slate-200 touch-none focus-visible:outline-2 focus-visible:outline-blue-600 sm:h-[420px]"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {/* AFTER — base layer, untouched clinical result */}
            <img
              src={SOURCE_IMAGE}
              alt={t('before.after')}
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute right-4 top-4 rounded-full bg-slate-900/80 px-3.5 py-1 text-xs font-bold tracking-wider text-white backdrop-blur-md">
              {t('before.after')}
            </div>

            {/* BEFORE — clipped layer: IDENTICAL image + localized teeth tint only */}
            <div className="pointer-events-none absolute bottom-0 left-0 top-0 overflow-hidden" style={{ width: `${sliderPosition}%` }}>
              {/* Inner restores full-container geometry so both layers stay pixel-aligned on any resize */}
              <div className="relative h-full" style={{ width: `${sliderPosition > 0 ? (100 / sliderPosition) * 100 : 100}%` }}>
                <img
                  src={SOURCE_IMAGE}
                  alt={t('before.before')}
                  draggable={false}
                  className="absolute left-0 top-0 h-full w-full max-w-none object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Localized "before" tint: feathered mask confined to the teeth band.
                    Gums, lips and lighting outside the mask stay pixel-identical.
                    No full-image yellow filter is applied. */}
                <div
                  aria-hidden="true"
                  className="absolute"
                  style={{
                    left: '6%',
                    right: '6%',
                    top: '26%',
                    bottom: '20%',
                    backdropFilter: 'sepia(0.55) saturate(1.5) hue-rotate(-12deg) brightness(0.95) contrast(0.97)',
                    WebkitBackdropFilter: 'sepia(0.55) saturate(1.5) hue-rotate(-12deg) brightness(0.95) contrast(0.97)',
                    background: 'rgba(196, 148, 44, 0.16)',
                    mixBlendMode: 'multiply',
                    borderRadius: '48% 48% 46% 46% / 34% 34% 38% 38%',
                    maskImage: 'radial-gradient(ellipse 62% 58% at 50% 50%, black 52%, transparent 76%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 62% 58% at 50% 50%, black 52%, transparent 76%)',
                  }}
                />
              </div>
              <div className="absolute left-4 top-4 rounded-full bg-slate-900/80 px-3.5 py-1 text-xs font-bold tracking-wider text-white backdrop-blur-md">
                {t('before.before')}
              </div>
            </div>

            {/* Divider + draggable handle (44px touch target) */}
            <div className="pointer-events-none absolute bottom-0 top-0 z-20 w-0.5 bg-white shadow-2xl" style={{ left: `${sliderPosition}%` }}>
              <div className="absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-blue-600 bg-white text-blue-600 shadow-2xl">
                <ArrowLeftRight className="h-4 w-4" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-2 text-center sm:grid-cols-3">
            {[
              [t('before.treatment'), 'Porcelain Veneers'],
              [t('before.duration'), '2–3 visits'],
              [t('before.result'), 'Natural Brighter Smile'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-slate-50/80 p-3">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</span>
                <strong className="text-xs font-bold text-slate-800 sm:text-sm">{value}</strong>
              </div>
            ))}
          </div>
          <p className="px-2 text-center text-[11px] text-slate-400">
            {t('before.before')} / {t('before.after')}: same photograph — only the teeth shading is adjusted in the “before” view.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
