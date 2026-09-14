import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Phone, Calendar, Star, X, Award, Globe } from 'lucide-react';
import { Doctor } from '../types';
import { useI18n } from '../i18n';
import { SectionHeading, Stagger, StaggerItem, TiltCard } from './motion';

interface DoctorsSectionProps {
  doctors: Doctor[];
  onBookDoctor: (doctorId: string) => void;
  onViewAllDoctors: () => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({ doctors, onBookDoctor, onViewAllDoctors }) => {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const list = doctors.slice(0, 4);

  return (
    <section id="doctors-section" className="relative bg-slate-50/60 py-14 md:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <SectionHeading eyebrow={t('doctors.eyebrow')} title={t('doctors.title')} />
          <motion.button
            onClick={onViewAllDoctors}
            whileHover={reduce ? undefined : { x: 4 }}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-blue-600"
          >
            {t('doctors.viewAll')}
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>

        <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
          {list.map(doc => (
            <StaggerItem key={doc.id}>
              <TiltCard className="liquid-glass-card group flex h-full flex-col justify-between rounded-[28px] p-4" max={4}>
                <div className="cursor-pointer space-y-3" onClick={() => setSelectedDoctor(doc)}>
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-100">
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-107"
                    />
                    <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full border border-slate-200 bg-white/90 px-2.5 py-1 text-[11px] font-bold text-slate-800 backdrop-blur-md">
                      <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                      <span>{doc.rating}</span>
                    </div>
                    {/* CTA reveals on hover */}
                    <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span
                        onClick={e => {
                          e.stopPropagation();
                          onBookDoctor(doc.id);
                        }}
                        className="flex min-h-10 items-center justify-center gap-2 rounded-2xl bg-blue-600/95 text-xs font-bold text-white shadow-lg backdrop-blur"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        {t('doctors.book')}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 transition-colors group-hover:text-blue-600">{doc.name}</h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">{doc.specialization}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                  <a
                    href={`tel:${doc.phone}`}
                    onClick={e => e.stopPropagation()}
                    className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200"
                    title={`Call ${doc.name}`}
                    aria-label={`Call ${doc.name}`}
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                  <button
                    onClick={() => onBookDoctor(doc.id)}
                    className="grid h-10 w-10 place-items-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600 transition-all hover:bg-blue-600 hover:text-white"
                    title={t('doctors.book')}
                    aria-label={`${t('doctors.book')}: ${doc.name}`}
                  >
                    <Calendar className="h-4 w-4" />
                  </button>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selectedDoctor && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedDoctor(null)}
          >
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-xl space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
              role="dialog" aria-modal="true" aria-label={selectedDoctor.name}
            >
              <button onClick={() => setSelectedDoctor(null)} className="absolute right-5 top-5 rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
              <div className="flex flex-col items-center gap-6 sm:flex-row">
                <img src={selectedDoctor.avatar} alt={selectedDoctor.name} referrerPolicy="no-referrer" className="h-28 w-28 shrink-0 rounded-2xl border border-slate-200 object-cover shadow-md" />
                <div className="space-y-1 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                    <span>{selectedDoctor.title}</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900">{selectedDoctor.name}</h3>
                  <p className="text-xs font-medium text-slate-500">{selectedDoctor.specialization}</p>
                  <div className="flex items-center justify-center gap-2 pt-1 text-xs text-slate-600 sm:justify-start">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    <span className="font-bold">{selectedDoctor.rating}</span>
                    <span>({selectedDoctor.reviewsCount} {t('doctors.reviews')})</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900">Biography</h4>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">{selectedDoctor.bio}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/60 bg-slate-50 p-4 text-xs">
                <div className="flex items-center gap-2 text-slate-700">
                  <Award className="h-4 w-4 text-blue-600" />
                  <span>{selectedDoctor.experienceYears} {t('doctors.experience')}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Globe className="h-4 w-4 text-blue-600" />
                  <span>Languages: {selectedDoctor.languages.join(', ')}</span>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button onClick={() => setSelectedDoctor(null)} className="rounded-full bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200">
                  Close
                </button>
                <button
                  onClick={() => {
                    const id = selectedDoctor.id;
                    setSelectedDoctor(null);
                    onBookDoctor(id);
                  }}
                  className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-500/25 hover:bg-blue-700"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Appointment</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
