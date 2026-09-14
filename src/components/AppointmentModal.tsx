import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Calendar, CheckCircle2, ArrowRight, ArrowLeft, AlertCircle, Clock } from 'lucide-react';
import { Doctor, DentalService, Appointment } from '../types';
import motionPresets from '../config/motionPresets';
import { useI18n } from '../i18n';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctors: Doctor[];
  services: DentalService[];
  initialDoctorId?: string;
  initialServiceId?: string;
  initialDate?: string;
  initialTime?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  doctors,
  services,
  initialDoctorId,
  initialServiceId,
  initialDate,
  initialTime,
}) => {
  const { t } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedDoctorId, setSelectedDoctorId] = useState(initialDoctorId || doctors[0]?.id || '');
  const [selectedServiceId, setSelectedServiceId] = useState(initialServiceId || services[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState(initialDate || '2026-08-07');
  const [selectedTime, setSelectedTime] = useState(initialTime || '10:00 AM');

  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [availableSlots, setAvailableSlots] = useState<{ time: string; isAvailable: boolean }[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [confirmedAppointment, setConfirmedAppointment] = useState<Appointment | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialDoctorId) setSelectedDoctorId(initialDoctorId);
    if (initialServiceId) setSelectedServiceId(initialServiceId);
    if (initialDate) setSelectedDate(initialDate);
    if (initialTime) setSelectedTime(initialTime);
  }, [initialDoctorId, initialServiceId, initialDate, initialTime]);

  useEffect(() => {
    if (step === 2 && selectedDoctorId && selectedDate) {
      setLoadingSlots(true);
      fetch(`/api/availability?doctorId=${selectedDoctorId}&date=${selectedDate}`)
        .then(res => res.json())
        .then(data => {
          if (data.slots) setAvailableSlots(data.slots);
        })
        .catch(() => {})
        .finally(() => setLoadingSlots(false));
    }
  }, [step, selectedDoctorId, selectedDate]);

  if (!isOpen) return null;

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientEmail || !patientPhone) {
      setErrorMsg(t('booking.errorRequired'));
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName,
          patientEmail,
          patientPhone,
          doctorId: selectedDoctorId,
          serviceId: selectedServiceId,
          date: selectedDate,
          time: selectedTime,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t('booking.errorFailed'));

      setConfirmedAppointment(data.appointment);
      setStep(4);
    } catch (err: any) {
      setErrorMsg(err.message || t('booking.errorGeneric'));
    } finally {
      setSubmitting(false);
    }
  };

  const selectedDoctor = doctors.find(d => d.id === selectedDoctorId);
  const selectedService = services.find(s => s.id === selectedServiceId);

  const stepLabels = [
    t('booking.stepService'),
    t('booking.stepTime'),
    t('booking.stepPatient'),
    t('booking.stepDone'),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-lg">
      <motion.div
        {...motionPresets.materialize}
        className="apple-material-3 rounded-[28px] max-w-2xl w-full p-6 sm:p-8 relative space-y-5 max-h-[92vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100/80 text-slate-500 hover:bg-slate-200 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-md shadow-blue-600/25">
              <Calendar className="w-4 h-4" />
            </span>
            <h3 className="font-extrabold text-slate-900 text-lg">{t('booking.title')}</h3>
          </div>

          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map(sNum => (
              <div key={sNum} className="flex items-center gap-2 flex-1">
                <div className={`h-1.5 flex-1 rounded-full transition-all ${step >= sNum ? 'bg-blue-600' : 'bg-slate-200'}`} />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            {stepLabels.map((label, i) => (
              <span key={i} className={step === i + 1 ? 'text-blue-600' : ''}>{label}</span>
            ))}
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-5 animate-in fade-in">
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t('booking.chooseService')}
              </label>
              <select
                value={selectedServiceId}
                onChange={e => setSelectedServiceId(e.target.value)}
                className="w-full bg-white/60 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer smilab-select"
              >
                {services.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.title} ({s.category}) — {s.priceEstimate} ({s.durationMinutes} {t('booking.mins')})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t('booking.chooseDoctor')}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {doctors.map(d => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDoctorId(d.id)}
                    className={`p-3 rounded-2xl border flex items-center gap-3 text-left transition-all ${
                      selectedDoctorId === d.id
                        ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold shadow-xs'
                        : 'border-slate-200 bg-white/60 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <img src={d.avatar} alt={d.name} className="w-10 h-10 rounded-xl object-cover shrink-0" referrerPolicy="no-referrer" />
                    <div className="overflow-hidden">
                      <div className="text-xs font-bold truncate">{d.name}</div>
                      <div className="text-[11px] text-slate-500 font-normal truncate">{d.specialization}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setStep(2)}
                className="apple-btn-primary min-h-11 px-6 text-xs inline-flex items-center gap-2"
              >
                <span>{t('booking.continueTime')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5 animate-in fade-in">
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t('booking.selectDate')}
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                className="w-full bg-white/60 border border-slate-200 rounded-2xl p-3.5 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t('booking.availableSlots')} {selectedDate}
              </label>

              {loadingSlots ? (
                <div className="p-8 text-center text-xs text-slate-500 font-medium">
                  {t('booking.checkingSlots')}
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(availableSlots.length > 0 ? availableSlots : [
                    { time: '09:00 AM', isAvailable: true },
                    { time: '10:00 AM', isAvailable: true },
                    { time: '11:00 AM', isAvailable: false },
                    { time: '01:00 PM', isAvailable: true },
                    { time: '02:00 PM', isAvailable: true },
                    { time: '03:00 PM', isAvailable: true },
                    { time: '04:00 PM', isAvailable: true },
                    { time: '05:00 PM', isAvailable: true },
                  ]).map((slot, idx) => (
                    <button
                      key={idx}
                      disabled={!slot.isAvailable}
                      onClick={() => setSelectedTime(slot.time)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all inline-flex items-center justify-center gap-1.5 ${
                        !slot.isAvailable
                          ? 'opacity-40 bg-slate-100 line-through cursor-not-allowed border-slate-200 text-slate-400'
                          : selectedTime === slot.time
                          ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                          : 'border-slate-200 bg-white/60 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      {slot.time}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button onClick={() => setStep(1)} className="apple-btn-secondary min-h-10 px-5 text-xs inline-flex items-center gap-1.5">
                <ArrowLeft className="w-4 h-4" /><span>{t('booking.back')}</span>
              </button>
              <button onClick={() => setStep(3)} className="apple-btn-primary min-h-11 px-6 text-xs inline-flex items-center gap-2">
                <span>{t('booking.patientInfo')}</span><ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleBookingSubmit} className="space-y-4 animate-in fade-in">
            <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 text-xs text-slate-700 space-y-1">
              <p><strong>{t('booking.doctor')}:</strong> {selectedDoctor?.name}</p>
              <p><strong>{t('booking.service')}:</strong> {selectedService?.title} ({selectedService?.priceEstimate})</p>
              <p><strong>{t('booking.dateTime')}:</strong> {selectedDate} {t('booking.at')} {selectedTime}</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">{t('booking.fullName')} *</label>
                <input type="text" required placeholder={t('booking.fullNamePlaceholder')} value={patientName} onChange={e => setPatientName(e.target.value)}
                  className="w-full bg-white/60 border border-slate-200 rounded-2xl p-3 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">{t('booking.email')} *</label>
                  <input type="email" required placeholder={t('booking.emailPlaceholder')} value={patientEmail} onChange={e => setPatientEmail(e.target.value)}
                    className="w-full bg-white/60 border border-slate-200 rounded-2xl p-3 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">{t('booking.phone')} *</label>
                  <input type="tel" required placeholder={t('booking.phonePlaceholder')} value={patientPhone} onChange={e => setPatientPhone(e.target.value)}
                    className="w-full bg-white/60 border border-slate-200 rounded-2xl p-3 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">{t('booking.notes')}</label>
                <textarea rows={2} placeholder={t('booking.notesPlaceholder')} value={notes} onChange={e => setNotes(e.target.value)}
                  className="w-full bg-white/60 border border-slate-200 rounded-2xl p-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" /><span>{errorMsg}</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button type="button" onClick={() => setStep(2)} className="apple-btn-secondary min-h-10 px-5 text-xs inline-flex items-center gap-1.5">
                <ArrowLeft className="w-4 h-4" /><span>{t('booking.back')}</span>
              </button>
              <button type="submit" disabled={submitting} className="apple-btn-primary min-h-11 px-7 text-xs inline-flex items-center gap-2 disabled:opacity-50">
                {submitting ? t('booking.confirming') : t('booking.completeBooking')}
              </button>
            </div>
          </form>
        )}

        {step === 4 && confirmedAppointment && (
          <div className="text-center space-y-6 py-4 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-lg">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs mb-2">
                {t('booking.bookingId')}: {confirmedAppointment.id}
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900">{t('booking.confirmed')}</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                {t('booking.confirmationSent')} <strong>{confirmedAppointment.patientEmail}</strong>.
              </p>
            </div>

            <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100 text-xs text-left max-w-md mx-auto space-y-2">
              <p className="flex justify-between"><span className="text-slate-500">{t('booking.patient')}:</span><strong className="text-slate-900">{confirmedAppointment.patientName}</strong></p>
              <p className="flex justify-between"><span className="text-slate-500">{t('booking.doctor')}:</span><strong className="text-slate-900">{confirmedAppointment.doctorName}</strong></p>
              <p className="flex justify-between"><span className="text-slate-500">{t('booking.service')}:</span><strong className="text-slate-900">{confirmedAppointment.serviceTitle}</strong></p>
              <p className="flex justify-between"><span className="text-slate-500">{t('booking.dateTime')}:</span><strong className="text-blue-600">{confirmedAppointment.date} {t('booking.at')} {confirmedAppointment.time}</strong></p>
            </div>

            <div className="pt-2">
              <button onClick={onClose} className="apple-btn-primary min-h-11 px-8 text-xs">{t('booking.done')}</button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};