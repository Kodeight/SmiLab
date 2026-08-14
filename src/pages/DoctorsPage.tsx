import React from 'react';
import { Doctor } from '../types';
import { useI18n } from '../i18n';
import { Star, Calendar, Phone, Award, Globe } from 'lucide-react';

interface DoctorsPageProps {
  doctors: Doctor[];
  onBookDoctor: (doctorId: string) => void;
}

export const DoctorsPage: React.FC<DoctorsPageProps> = ({ doctors, onBookDoctor }) => {
  const { t } = useI18n();
  return (
    <div id="doctors-page" className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block">
          {t('doctorsPage.eyebrow')}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
          {t('doctorsPage.heading')}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          {t('doctorsPage.copy')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {doctors.map(doc => (
          <div
            key={doc.id}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs hover:shadow-xl hover:border-blue-200 transition-all grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
          >
            <div className="sm:col-span-5">
              <img
                src={doc.avatar}
                alt={doc.name}
                className="w-full aspect-square rounded-2xl object-cover border border-slate-200 shadow-md"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="sm:col-span-7 space-y-3">
              <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                {doc.specialization}
              </div>

              <h3 className="font-extrabold text-slate-900 text-2xl">{doc.name}</h3>
              <p className="text-xs font-semibold text-slate-500">{doc.title}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{doc.bio}</p>

              <div className="flex items-center gap-3 text-xs text-slate-600 pt-1">
                <span className="flex items-center gap-1 font-bold text-slate-900">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  {doc.rating}
                </span>
                <span>•</span>
                <span>{doc.experienceYears} {t('doctorsPage.exp')}</span>
              </div>

              <div className="pt-3 flex items-center gap-3">
                <button
                  onClick={() => onBookDoctor(doc.id)}
                  className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md flex items-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{t('doctorsPage.book')}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
