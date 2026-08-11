import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, CheckCircle2, User, ShieldCheck, ArrowRight, ArrowLeft, Mail, Phone, AlertCircle } from 'lucide-react';
import { Doctor, DentalService, Appointment } from '../types';
import motionPresets from '../config/motionPresets';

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
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedDoctorId, setSelectedDoctorId] = useState(initialDoctorId || doctors[0]?.id || '');
  const [selectedServiceId, setSelectedServiceId] = useState(initialServiceId || services[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState(initialDate || '2026-08-07');
  const [selectedTime, setSelectedTime] = useState(initialTime || '10:00 AM');
  
  // Patient details
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [notes, setNotes] = useState('');

  // Slots availability state
  const [availableSlots, setAvailableSlots] = useState<{ time: string; isAvailable: boolean }[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [confirmedAppointment, setConfirmedAppointment] = useState<Appointment | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialDoctorId) setSelectedDoctorId(initialDoctorId);
    if (initialServiceId) setSelectedServiceId(initialServiceId);
    if (initialDate) setSelectedDate(initialDate);
    if (initialTime) setSelectedTime(initialTime);
  }, [initialDoctorId, initialServiceId, initialDate, initialTime]);

  // Fetch real slot availability when doctor or date changes in Step 2
  useEffect(() => {
    if (step === 2 && selectedDoctorId && selectedDate) {
      setLoadingSlots(true);
      fetch(`/api/availability?doctorId=${selectedDoctorId}&date=${selectedDate}`)
        .then(res => res.json())
        .then(data => {
          if (data.slots) setAvailableSlots(data.slots);
        })
        .catch(err => console.error(err))
        .finally(() => setLoadingSlots(false));
    }
  }, [step, selectedDoctorId, selectedDate]);

  if (!isOpen) return null;

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientEmail || !patientPhone) {
      setErrorMsg('Please fill in your name, email, and phone number.');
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

      if (!res.ok) {
        throw new Error(data.error || 'Failed to complete appointment booking.');
      }

      setConfirmedAppointment(data.appointment);
      setStep(4);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error processing your booking. Please try another time slot.');
    } finally {
      setSubmitting(false);
    }
  };

  const selectedDoctor = doctors.find(d => d.id === selectedDoctorId);
  const selectedService = services.find(s => s.id === selectedServiceId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
      <motion.div
        {...motionPresets.materialize}
        className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative space-y-6 max-h-[92vh] overflow-y-auto"
      >
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header & Step Tracker */}
        <div className="border-b border-slate-100 pb-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
              S
            </div>
            <h3 className="font-extrabold text-slate-900 text-lg">Online Appointment Booking</h3>
          </div>

          {/* Steps Indicator Bar */}
          <div className="grid grid-cols-4 gap-2 pt-1">
            {[1, 2, 3, 4].map(sNum => (
              <div
                key={sNum}
                className={`h-1.5 rounded-full transition-all ${
                  step >= sNum ? 'bg-blue-600' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: Select Service & Doctor */}
        {step === 1 && (
          <div className="space-y-5 animate-in fade-in">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  1. Choose Treatment Service
                </label>
                <span className="text-[11px] text-blue-600 font-bold bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200/60">
                  {services.length} Services Available
                </span>
              </div>

              {/* Service Quick Dropdown */}
              <select
                id="modal-service-dropdown"
                value={selectedServiceId}
                onChange={e => setSelectedServiceId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
              >
                {services.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.title} ({s.category}) — {s.priceEstimate} ({s.durationMinutes} mins)
                  </option>
                ))}
              </select>

              {/* Service Option Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                {services.map(s => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedServiceId(s.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      selectedServiceId === s.id
                        ? 'border-blue-600 bg-blue-50/80 text-blue-900 font-bold shadow-2xs'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <div className="text-xs font-bold truncate">{s.title}</div>
                      <span className="text-[10px] uppercase font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-md">
                        {s.category}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1 font-normal">{s.priceEstimate} • {s.durationMinutes}m</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                2. Choose Specialist Doctor
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {doctors.map(d => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDoctorId(d.id)}
                    className={`p-3 rounded-2xl border flex items-center gap-3 text-left transition-all ${
                      selectedDoctorId === d.id
                        ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold shadow-xs'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <img
                      src={d.avatar}
                      alt={d.name}
                      className="w-10 h-10 rounded-xl object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="overflow-hidden">
                      <div className="text-xs font-bold truncate">{d.name}</div>
                      <div className="text-[11px] text-slate-500 font-normal truncate">{d.specialization}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-3">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md flex items-center gap-2"
              >
                <span>Continue to Date & Time</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Select Date & Slot */}
        {step === 2 && (
          <div className="space-y-5 animate-in fade-in">
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-sm font-semibold text-slate-800"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Available Time Slots for {selectedDate}
              </label>

              {loadingSlots ? (
                <div className="p-8 text-center text-xs text-slate-500 font-medium">
                  Checking real-time doctor schedule...
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(availableSlots.length > 0
                    ? availableSlots
                    : [
                        { time: '09:00 AM', isAvailable: true },
                        { time: '10:00 AM', isAvailable: true },
                        { time: '11:00 AM', isAvailable: false },
                        { time: '01:00 PM', isAvailable: true },
                        { time: '02:00 PM', isAvailable: true },
                        { time: '03:00 PM', isAvailable: true },
                        { time: '04:00 PM', isAvailable: true },
                        { time: '05:00 PM', isAvailable: true },
                      ]
                  ).map((slot, idx) => (
                    <button
                      key={idx}
                      disabled={!slot.isAvailable}
                      onClick={() => setSelectedTime(slot.time)}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                        !slot.isAvailable
                          ? 'opacity-40 bg-slate-100 line-through cursor-not-allowed border-slate-200 text-slate-400'
                          : selectedTime === slot.time
                          ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                onClick={() => setStep(3)}
                className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md flex items-center gap-2"
              >
                <span>Patient Information</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Patient Details Form */}
        {step === 3 && (
          <form onSubmit={handleBookingSubmit} className="space-y-4 animate-in fade-in">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-1">
              <p>
                <strong>Doctor:</strong> {selectedDoctor?.name}
              </p>
              <p>
                <strong>Service:</strong> {selectedService?.title} ({selectedService?.priceEstimate})
              </p>
              <p>
                <strong>Date & Time:</strong> {selectedDate} at {selectedTime}
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jane Doe"
                  value={patientName}
                  onChange={e => setPatientName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs sm:text-sm font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jane@example.com"
                    value={patientEmail}
                    onChange={e => setPatientEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs sm:text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={patientPhone}
                    onChange={e => setPatientPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs sm:text-sm font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Notes or Symptoms (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Any specific requests, allergies, or concerns..."
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-medium"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 flex items-center gap-2 disabled:opacity-50"
              >
                {submitting ? 'Confirming Booking...' : 'Complete & Confirm Booking'}
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: Confirmation Screen */}
        {step === 4 && confirmedAppointment && (
          <div className="text-center space-y-6 py-4 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-lg">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs mb-2">
                Booking ID: {confirmedAppointment.id}
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900">Appointment Confirmed!</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                A confirmation receipt and calendar invitation has been dispatched to <strong>{confirmedAppointment.patientEmail}</strong>.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs text-left max-w-md mx-auto space-y-2">
              <p className="flex justify-between">
                <span className="text-slate-500">Patient:</span>
                <strong className="text-slate-900">{confirmedAppointment.patientName}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-slate-500">Doctor:</span>
                <strong className="text-slate-900">{confirmedAppointment.doctorName}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-slate-500">Service:</span>
                <strong className="text-slate-900">{confirmedAppointment.serviceTitle}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-slate-500">Date & Time:</span>
                <strong className="text-blue-600">{confirmedAppointment.date} at {confirmedAppointment.time}</strong>
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
};
