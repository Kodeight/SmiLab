import React, { useState } from 'react';
import { ArrowRight, Phone, Calendar, Star, X, Check, Award, Globe } from 'lucide-react';
import { Doctor } from '../types';

interface DoctorsSectionProps {
  doctors: Doctor[];
  onBookDoctor: (doctorId: string) => void;
  onViewAllDoctors: () => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({
  doctors,
  onBookDoctor,
  onViewAllDoctors,
}) => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  return (
    <section id="doctors-section" className="py-16 md:py-24 bg-slate-50/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
              MEET OUR EXPERTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
              Your Smile is in the Best Hands
            </h2>
          </div>

          <button
            id="doctors-view-all-btn"
            onClick={onViewAllDoctors}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            <span>View all doctors</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Doctors Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map(doc => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl border border-slate-200/80 p-4 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3 cursor-pointer" onClick={() => setSelectedDoctor(doc)}>
                {/* Avatar Photo */}
                <div className="rounded-2xl overflow-hidden aspect-square border border-slate-100 relative">
                  <img
                    src={doc.avatar}
                    alt={doc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-slate-800 border border-slate-200 flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    <span>{doc.rating}</span>
                  </div>
                </div>

                {/* Info */}
                <div>
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">{doc.specialization}</p>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-4">
                <a
                  href={`tel:${doc.phone}`}
                  onClick={e => e.stopPropagation()}
                  className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                  title={`Call ${doc.name}`}
                >
                  <Phone className="w-4 h-4" />
                </a>

                <button
                  id={`book-doctor-${doc.id}`}
                  onClick={() => onBookDoctor(doc.id)}
                  className="p-2.5 rounded-2xl bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-600 transition-all border border-blue-100 shadow-2xs"
                  title={`Book Appointment with ${doc.name}`}
                >
                  <Calendar className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Doctor Detail Profile Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-slate-200 shadow-2xl space-y-6 relative">
            <button
              onClick={() => setSelectedDoctor(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <img
                src={selectedDoctor.avatar}
                alt={selectedDoctor.name}
                className="w-28 h-28 rounded-2xl object-cover border border-slate-200 shadow-md shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                  <span>{selectedDoctor.title}</span>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">{selectedDoctor.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{selectedDoctor.specialization}</p>
                <div className="flex items-center gap-2 justify-center sm:justify-start pt-1 text-xs text-slate-600">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="font-bold">{selectedDoctor.rating}</span>
                  <span>({selectedDoctor.reviewsCount} patient reviews)</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 text-sm">Biography</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{selectedDoctor.bio}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
              <div className="flex items-center gap-2 text-slate-700">
                <Award className="w-4 h-4 text-blue-600" />
                <span>{selectedDoctor.experienceYears} Years Experience</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Globe className="w-4 h-4 text-blue-600" />
                <span>Languages: {selectedDoctor.languages.join(', ')}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedDoctor(null)}
                className="px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const id = selectedDoctor.id;
                  setSelectedDoctor(null);
                  onBookDoctor(id);
                }}
                className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-500/25 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
