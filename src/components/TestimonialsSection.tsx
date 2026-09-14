import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, BadgeCheck } from 'lucide-react';
import { Testimonial } from '../types';
import { useI18n } from '../i18n';
import { SectionHeading, TiltCard } from './motion';

export const TestimonialsSection: React.FC<{ testimonials: Testimonial[] }> = ({ testimonials }) => {
  const { t, locale } = useI18n();
  const reduce = useReducedMotion();
  const stories = testimonials.length > 0 ? testimonials : [];
  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]);

  const go = useCallback(
    (dir: number) => {
      if (stories.length === 0) return;
      setIndex(([i]) => [(i + dir + stories.length) % stories.length, dir]);
    },
    [stories.length],
  );

  // Gentle auto-advance, paused for reduced motion.
  useEffect(() => {
    if (reduce || stories.length < 2) return;
    const t = window.setInterval(() => go(1), 7000);
    return () => window.clearInterval(t);
  }, [go, reduce, stories.length, locale]);

  if (stories.length === 0) return null;
  const story = stories[index];
  const visible = [0, 1, 2].map(o => stories[(index + o) % stories.length]);

  return (
    <section className="overflow-hidden bg-[#F8FAFC] py-14 md:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading eyebrow={t('stories.eyebrow')} title={t('stories.title')} />
          {stories.length > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              <button onClick={() => go(-1)} aria-label="Previous story" className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-all hover:border-blue-300 hover:text-blue-600 active:scale-95">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={() => go(1)} aria-label="Next story" className="grid h-11 w-11 place-items-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 active:scale-95">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        {/* Featured story — editorial, swipeable */}
        <div className="relative mt-8">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={story.id + locale}
              custom={direction}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: direction >= 0 ? 60 : -60, filter: 'blur(6px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction >= 0 ? -60 : 60, filter: 'blur(6px)' }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              drag={reduce ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(1);
                else if (info.offset.x > 80) go(-1);
              }}
              className="grid cursor-grab items-center gap-8 rounded-[32px] border border-white/70 bg-white/80 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl active:cursor-grabbing sm:p-10 lg:grid-cols-[300px_1fr]"
            >
              <div className="relative mx-auto w-full max-w-[280px] overflow-hidden rounded-[24px]">
                <img src={story.avatar} alt={story.patientName} loading="lazy" referrerPolicy="no-referrer" className="aspect-[4/5] w-full object-cover" draggable={false} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" aria-hidden="true" />
              </div>
              <div>
                <Quote className="h-8 w-8 text-blue-200" aria-hidden="true" />
                <blockquote className="mt-3 text-xl font-semibold leading-9 text-slate-800 sm:text-2xl sm:leading-10">
                  “{story.comment}”
                </blockquote>
                <figcaption className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="font-extrabold text-slate-950">{story.patientName}</span>
                  {story.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      <BadgeCheck className="h-3.5 w-3.5" />Verified
                    </span>
                  )}
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">{story.treatment}</span>
                  <span className="flex text-amber-400" aria-label={`${story.rating} star rating`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.round(story.rating) ? 'fill-current' : 'text-slate-300'}`} />
                    ))}
                  </span>
                </figcaption>
              </div>
            </motion.figure>
          </AnimatePresence>

          {stories.length > 1 && (
            <div className="mt-5 flex justify-center gap-2">
              {stories.slice(0, Math.min(stories.length, 8)).map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setIndex([i, i > index ? 1 : -1])}
                  aria-label={`Go to story ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-blue-600' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Supporting strip */}
        {visible.length > 1 && (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {visible.map((s, i) => (
              <TiltCard key={s.id} max={3} className={`rounded-3xl border p-5 ${i === 0 ? 'border-blue-200 bg-blue-50/60' : 'border-slate-200/70 bg-white'}`}>
                <button onClick={() => setIndex([(index + i) % stories.length, 1])} className="flex w-full items-start gap-3 text-left">
                  <img src={s.avatar} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-11 w-11 shrink-0 rounded-full object-cover" />
                  <span>
                    <span className="block text-sm font-extrabold text-slate-900">{s.patientName}</span>
                    <span className="mt-0.5 line-clamp-2 block text-xs leading-5 text-slate-600">“{s.comment}”</span>
                    <span className="mt-1.5 flex text-amber-400">
                      {Array.from({ length: 5 }).map((_, k) => (
                        <Star key={k} className={`h-3 w-3 ${k < Math.round(s.rating) ? 'fill-current' : 'text-slate-300'}`} />
                      ))}
                    </span>
                  </span>
                </button>
              </TiltCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
