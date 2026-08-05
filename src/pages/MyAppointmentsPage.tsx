import React, { useState, useEffect, useMemo } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  CheckCircle2,
  AlertCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Filter,
  Plus,
  RefreshCw,
  MapPin,
  FileText,
  Phone,
  Download,
  CalendarCheck,
  Search,
  Sparkles,
  Info,
  ChevronDown,
  Stethoscope,
  X,
  Check
} from 'lucide-react';
import { Appointment, Doctor, DentalService, AppointmentStatus } from '../types';

interface MyAppointmentsPageProps {
  doctors: Doctor[];
  services: DentalService[];
  onOpenBooking: (doctorId?: string, serviceId?: string) => void;
}

// Preset patient options for demo portal navigation
const PRESET_PATIENTS = [
  { name: 'Emma Watson', email: 'emma.w@example.com', label: 'Emma Watson (emma.w@example.com)' },
  { name: 'Alexander Wright', email: 'alex.wright@example.com', label: 'Alexander Wright (alex.wright@example.com)' },
  { name: 'Sophia Martinez', email: 'sophia.m@example.com', label: 'Sophia Martinez (sophia.m@example.com)' },
  { name: 'James Miller', email: 'james.m@example.com', label: 'James Miller (james.m@example.com)' },
  { name: 'All Patients', email: 'all', label: 'Show All Demo Appointments' },
];

export const MyAppointmentsPage: React.FC<MyAppointmentsPageProps> = ({
  doctors,
  services,
  onOpenBooking,
}) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPatientEmail, setSelectedPatientEmail] = useState<string>('emma.w@example.com');
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'all'>('upcoming');
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');

  // Month navigation for calendar view (Defaulting to August 2026 for mock data alignment)
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1)); // August 2026
  const [selectedDateStr, setSelectedDateStr] = useState<string>('2026-08-06');

  // Action Modals State
  const [rescheduleModalAppt, setRescheduleModalAppt] = useState<Appointment | null>(null);
  const [newDate, setNewDate] = useState<string>('');
  const [newTime, setNewTime] = useState<string>('10:00 AM');
  const [cancelModalAppt, setCancelModalAppt] = useState<Appointment | null>(null);
  const [cancelReason, setCancelReason] = useState<string>('');
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);
  const [actionErrorMsg, setActionErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch appointments from API
  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/appointments');
      if (res.ok) {
        const data: Appointment[] = await res.json();
        setAppointments(data);
      }
    } catch (err) {
      console.error('Error fetching appointments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Filtered appointments by selected patient email
  const patientAppointments = useMemo(() => {
    if (selectedPatientEmail === 'all') return appointments;
    return appointments.filter(
      a => a.patientEmail.toLowerCase() === selectedPatientEmail.toLowerCase()
    );
  }, [appointments, selectedPatientEmail]);

  // Tab filtering (Upcoming vs Past)
  const todayStr = '2026-08-05'; // Clinic current date baseline
  const filteredAppointments = useMemo(() => {
    return patientAppointments.filter(appt => {
      if (activeTab === 'upcoming') {
        return appt.date >= todayStr && appt.status !== 'cancelled' && appt.status !== 'completed';
      }
      if (activeTab === 'past') {
        return appt.date < todayStr || appt.status === 'completed' || appt.status === 'cancelled';
      }
      return true;
    });
  }, [patientAppointments, activeTab]);

  // Calendar calculations
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 = Sun

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date(2026, 7, 1));
    setSelectedDateStr('2026-08-06');
  };

  // Map dates to appointments for calendar view dots/badges
  const appointmentsByDate = useMemo(() => {
    const map: Record<string, Appointment[]> = {};
    patientAppointments.forEach(appt => {
      if (!map[appt.date]) {
        map[appt.date] = [];
      }
      map[appt.date].push(appt);
    });
    return map;
  }, [patientAppointments]);

  // Selected Day Appointments
  const selectedDayAppointments = useMemo(() => {
    return patientAppointments.filter(a => a.date === selectedDateStr);
  }, [patientAppointments, selectedDateStr]);

  // Status Badge Helper
  const renderStatusBadge = (status: AppointmentStatus) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Confirmed</span>
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/80 shadow-2xs">
            <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
            <span>Pending Review</span>
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/80 shadow-2xs">
            <CalendarCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Completed</span>
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200/80 shadow-2xs">
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
            <span>Cancelled</span>
          </span>
        );
      case 'rescheduled':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200/80 shadow-2xs">
            <RefreshCw className="w-3.5 h-3.5 text-purple-600" />
            <span>Rescheduled</span>
          </span>
        );
      default:
        return null;
    }
  };

  // Status Dot helper for calendar grid cells
  const getStatusDotColor = (status: AppointmentStatus) => {
    switch (status) {
      case 'confirmed':
        return 'bg-emerald-500';
      case 'pending':
        return 'bg-amber-500';
      case 'completed':
        return 'bg-blue-500';
      case 'cancelled':
        return 'bg-rose-500';
      case 'rescheduled':
        return 'bg-purple-500';
      default:
        return 'bg-slate-400';
    }
  };

  // Reschedule submit handler
  const handleRescheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleModalAppt || !newDate || !newTime) return;

    setIsSubmitting(true);
    setActionErrorMsg(null);

    try {
      const res = await fetch(`/api/appointments/${rescheduleModalAppt.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: newDate,
          time: newTime,
          status: 'rescheduled',
          notes: `${rescheduleModalAppt.notes || ''} [Rescheduled by patient to ${newDate} at ${newTime}]`,
        }),
      });

      if (res.ok) {
        setActionSuccessMsg(`Appointment ${rescheduleModalAppt.id} successfully rescheduled to ${newDate} at ${newTime}!`);
        setRescheduleModalAppt(null);
        fetchAppointments();
        setTimeout(() => setActionSuccessMsg(null), 5000);
      } else {
        const err = await res.json();
        setActionErrorMsg(err.error || 'Failed to reschedule appointment.');
      }
    } catch (err: any) {
      setActionErrorMsg(err?.message || 'Network error while rescheduling.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Cancel submit handler
  const handleCancelSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cancelModalAppt) return;

    setIsSubmitting(true);
    setActionErrorMsg(null);

    try {
      const res = await fetch(`/api/appointments/${cancelModalAppt.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'cancelled',
          cancellationReason: cancelReason || 'Cancelled by patient in user portal.',
        }),
      });

      if (res.ok) {
        setActionSuccessMsg(`Appointment ${cancelModalAppt.id} has been cancelled.`);
        setCancelModalAppt(null);
        setCancelReason('');
        fetchAppointments();
        setTimeout(() => setActionSuccessMsg(null), 5000);
      } else {
        const err = await res.json();
        setActionErrorMsg(err.error || 'Failed to cancel appointment.');
      }
    } catch (err: any) {
      setActionErrorMsg(err?.message || 'Network error while cancelling.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Download iCal (.ics) file
  const handleDownloadIcal = (appt: Appointment) => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//SmiLab Dental Clinic//My Appointments//EN
BEGIN:VEVENT
SUMMARY:SmiLab Visit - ${appt.serviceTitle} with ${appt.doctorName}
DESCRIPTION:Dental appointment for ${appt.serviceTitle} with ${appt.doctorName} at SmiLab Dental Clinic.\\nNotes: ${appt.notes || 'None'}
LOCATION:SmiLab Dental Clinic, 123 Smile Street, Suite 400, New York, NY
DTSTART:${appt.date.replace(/-/g, '')}T090000Z
DTEND:${appt.date.replace(/-/g, '')}T100000Z
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `SmiLab-Appointment-${appt.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Seed DB with demo appointments handler
  const handleSeedData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setAppointments(data.appointments || []);
        setActionSuccessMsg(`Database seeded with ${data.count || 12} demo appointments!`);
        setTimeout(() => setActionSuccessMsg(null), 5000);
      }
    } catch (err) {
      console.error('Error seeding data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Top Header Banner */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100/40 via-sky-50/20 to-transparent rounded-full blur-3xl -z-0 pointer-events-none" />

          <div className="relative z-10 space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <CalendarCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>Patient Portal Schedule</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              My Appointments & Calendar
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Track upcoming visits, manage appointment schedules, check preparation details, and view your complete dental care history.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              id="my-appointments-book-btn"
              onClick={() => onOpenBooking()}
              className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            >
              <Plus className="w-4 h-4" />
              <span>Book New Visit</span>
            </button>

            <button
              onClick={handleSeedData}
              className="px-4 py-3 rounded-2xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-semibold text-xs border border-purple-200/80 flex items-center justify-center gap-1.5 transition-colors"
              title="Reset and Seed Demo Appointments"
            >
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="hidden sm:inline">Seed Demo Data</span>
            </button>

            <button
              onClick={fetchAppointments}
              className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200/60 flex items-center justify-center gap-1.5 transition-colors"
              title="Refresh Appointments Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-blue-600' : ''}`} />
            </button>
          </div>
        </div>

        {/* Global Action Notification Toast */}
        {actionSuccessMsg && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-4 flex items-center justify-between shadow-sm animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <p className="text-sm font-semibold">{actionSuccessMsg}</p>
            </div>
            <button
              onClick={() => setActionSuccessMsg(null)}
              className="p-1 hover:bg-emerald-100 rounded-lg text-emerald-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* User Identity / Patient Switcher Bar */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Active Patient View</p>
              <div className="relative inline-block mt-0.5">
                <select
                  id="patient-email-selector"
                  value={selectedPatientEmail}
                  onChange={e => setSelectedPatientEmail(e.target.value)}
                  aria-label="Select patient profile to view appointments"
                  className="appearance-none bg-slate-50 hover:bg-slate-100 text-slate-900 text-sm font-bold pr-8 pl-3 py-1.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors cursor-pointer"
                >
                  {PRESET_PATIENTS.map(p => (
                    <option key={p.email} value={p.email}>
                      {p.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-2.5 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Quick Stats Summary */}
          <div className="flex items-center gap-3 border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
            <div className="px-3.5 py-1.5 rounded-xl bg-slate-100/80 text-center">
              <span className="block text-[10px] font-semibold uppercase text-slate-500">Total Visits</span>
              <span className="text-sm font-extrabold text-slate-900">{patientAppointments.length}</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 text-center border border-emerald-100">
              <span className="block text-[10px] font-semibold uppercase text-emerald-600">Confirmed</span>
              <span className="text-sm font-extrabold text-emerald-700">
                {patientAppointments.filter(a => a.status === 'confirmed').length}
              </span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-amber-50 text-center border border-amber-100">
              <span className="block text-[10px] font-semibold uppercase text-amber-600">Pending</span>
              <span className="text-sm font-extrabold text-amber-700">
                {patientAppointments.filter(a => a.status === 'pending').length}
              </span>
            </div>
          </div>
        </div>

        {/* View Mode & Filter Switcher */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {/* Tabs: Upcoming / Past / All */}
          <div className="flex items-center gap-1.5 bg-slate-200/60 p-1 rounded-2xl border border-slate-200/80">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'upcoming'
                  ? 'bg-white text-blue-600 shadow-xs border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Upcoming Visits ({patientAppointments.filter(a => a.date >= todayStr && a.status !== 'cancelled' && a.status !== 'completed').length})
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'past'
                  ? 'bg-white text-blue-600 shadow-xs border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Past & Cancelled ({patientAppointments.filter(a => a.date < todayStr || a.status === 'completed' || a.status === 'cancelled').length})
            </button>
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'all'
                  ? 'bg-white text-blue-600 shadow-xs border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Records ({patientAppointments.length})
            </button>
          </div>

          {/* Calendar vs List Layout Toggle */}
          <div className="flex items-center gap-1.5 bg-slate-200/60 p-1 rounded-2xl border border-slate-200/80 self-end sm:self-auto">
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'calendar'
                  ? 'bg-white text-blue-600 shadow-xs border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>Calendar Layout</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'list'
                  ? 'bg-white text-blue-600 shadow-xs border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>List View</span>
            </button>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* CALENDAR LAYOUT VIEW */}
        {/* ---------------------------------------------------- */}
        {viewMode === 'calendar' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Main Calendar Grid Card (8 Columns on Desktop) */}
            <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">

              {/* Month Header Navigation */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                    {monthNames[month]} {year}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Click any day cell to highlight scheduled appointments
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleToday}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                  >
                    Today
                  </button>
                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                    <button
                      onClick={handlePrevMonth}
                      className="p-1.5 hover:bg-white rounded-lg text-slate-700 transition-colors"
                      title="Previous Month"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNextMonth}
                      className="p-1.5 hover:bg-white rounded-lg text-slate-700 transition-colors"
                      title="Next Month"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Calendar Days Header */}
              <div className="grid grid-cols-7 text-center border-b border-slate-100 pb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <span key={day} className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {day}
                  </span>
                ))}
              </div>

              {/* Calendar Month Grid */}
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                {/* Blank lead cells */}
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <div key={`blank-${i}`} className="h-20 sm:h-24 bg-slate-50/40 rounded-2xl border border-transparent" />
                ))}

                {/* Days of Month */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                  const dayAppts = appointmentsByDate[dateStr] || [];
                  const isToday = dateStr === todayStr;
                  const isSelected = dateStr === selectedDateStr;

                  return (
                    <div
                      key={dateStr}
                      onClick={() => setSelectedDateStr(dateStr)}
                      className={`h-20 sm:h-24 p-2 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between group relative ${
                        isSelected
                          ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20 shadow-xs'
                          : isToday
                          ? 'bg-amber-50/40 border-amber-300'
                          : dayAppts.length > 0
                          ? 'bg-white border-slate-200/90 hover:border-blue-300 hover:shadow-2xs'
                          : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50/80'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                            isSelected
                              ? 'bg-blue-600 text-white'
                              : isToday
                              ? 'bg-amber-500 text-white'
                              : 'text-slate-800'
                          }`}
                        >
                          {dayNum}
                        </span>
                        {dayAppts.length > 0 && (
                          <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700">
                            {dayAppts.length} {dayAppts.length === 1 ? 'visit' : 'visits'}
                          </span>
                        )}
                      </div>

                      {/* Status Indicator Badges / Dots inside Cell */}
                      <div className="space-y-1 overflow-hidden">
                        {dayAppts.slice(0, 2).map(appt => (
                          <div
                            key={appt.id}
                            className="flex items-center gap-1.5 px-1.5 py-0.5 rounded-lg bg-slate-100/90 text-[10px] font-semibold text-slate-800 truncate"
                          >
                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${getStatusDotColor(appt.status)}`} />
                            <span className="truncate">{appt.time} - {appt.serviceTitle}</span>
                          </div>
                        ))}
                        {dayAppts.length > 2 && (
                          <p className="text-[9px] font-bold text-blue-600 px-1">
                            +{dayAppts.length - 2} more
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Status Color Legend */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs">
                <span className="font-semibold text-slate-500">Status Indicators:</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-slate-700 font-medium">Confirmed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="text-slate-700 font-medium">Pending Review</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <span className="text-slate-700 font-medium">Completed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                  <span className="text-slate-700 font-medium">Rescheduled</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="text-slate-700 font-medium">Cancelled</span>
                </div>
              </div>

            </div>

            {/* Sidebar Day Agenda & Selected Day Detail (4 Columns Desktop) */}
            <div className="lg:col-span-4 space-y-6">

              {/* Selected Day Agenda Box */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-bold text-base text-slate-900">
                      Agenda for {selectedDateStr}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {selectedDayAppointments.length} appointment(s) scheduled
                    </p>
                  </div>
                  <CalendarIcon className="w-5 h-5 text-blue-600" />
                </div>

                {selectedDayAppointments.length === 0 ? (
                  <div className="py-8 text-center space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
                      <CalendarIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">No Visits Scheduled</p>
                      <p className="text-xs text-slate-500">There are no appointments on this selected date.</p>
                    </div>
                    <button
                      onClick={() => onOpenBooking()}
                      className="px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Book on {selectedDateStr}</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {selectedDayAppointments.map(appt => (
                      <div
                        key={appt.id}
                        className="bg-slate-50/80 rounded-2xl p-4 border border-slate-200/70 space-y-3 transition-all hover:bg-slate-50"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold text-blue-600 tracking-wider uppercase block">
                              {appt.id}
                            </span>
                            <h4 className="font-bold text-sm text-slate-900">{appt.serviceTitle}</h4>
                            <p className="text-xs text-slate-600 font-medium flex items-center gap-1 mt-0.5">
                              <Stethoscope className="w-3.5 h-3.5 text-blue-500" />
                              <span>{appt.doctorName}</span>
                            </p>
                          </div>
                          {renderStatusBadge(appt.status)}
                        </div>

                        <div className="flex items-center gap-3 text-xs text-slate-600 bg-white p-2.5 rounded-xl border border-slate-200/50">
                          <span className="font-semibold flex items-center gap-1 text-slate-900">
                            <Clock className="w-3.5 h-3.5 text-blue-600" />
                            {appt.time}
                          </span>
                          <span className="text-slate-300">|</span>
                          <span className="flex items-center gap-1 text-slate-600">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            Suite 400
                          </span>
                        </div>

                        {appt.notes && (
                          <p className="text-xs text-slate-600 bg-white/60 p-2 rounded-xl border border-slate-100 italic">
                            "{appt.notes}"
                          </p>
                        )}

                        {/* Interactive Actions */}
                        {appt.status !== 'cancelled' && appt.status !== 'completed' && (
                          <div className="pt-2 border-t border-slate-200/60 flex items-center gap-2">
                            <button
                              onClick={() => {
                                setRescheduleModalAppt(appt);
                                setNewDate(appt.date);
                                setNewTime(appt.time);
                              }}
                              className="flex-1 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors flex items-center justify-center gap-1"
                            >
                              <RefreshCw className="w-3 h-3 text-purple-600" />
                              <span>Reschedule</span>
                            </button>
                            <button
                              onClick={() => handleDownloadIcal(appt)}
                              className="p-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition-colors"
                              title="Add to iCal / Calendar"
                            >
                              <Download className="w-3.5 h-3.5 text-blue-600" />
                            </button>
                            <button
                              onClick={() => setCancelModalAppt(appt)}
                              className="p-1.5 rounded-xl bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-rose-600 transition-colors"
                              title="Cancel Appointment"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Patient Preparation Guidance Card */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-6 text-white space-y-4 shadow-md">
                <div className="flex items-center gap-2 text-blue-100 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-blue-200" />
                  <span>Pre-Visit Preparation Guide</span>
                </div>
                <h3 className="text-lg font-bold leading-tight">
                  Preparing for your dental appointment
                </h3>
                <ul className="space-y-2.5 text-xs text-blue-50">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-sky-300 flex-shrink-0 mt-0.5" />
                    <span>Arrive 10 minutes before your scheduled time for contactless digital check-in.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-sky-300 flex-shrink-0 mt-0.5" />
                    <span>Bring a valid photo ID and updated dental insurance card.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-sky-300 flex-shrink-0 mt-0.5" />
                    <span>Brush and floss thoroughly prior to your examination.</span>
                  </li>
                </ul>
              </div>

            </div>

          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* LIST VIEW (CARDS & TIMELINE) */}
        {/* ---------------------------------------------------- */}
        {viewMode === 'list' && (
          <div className="space-y-4">
            {filteredAppointments.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center">
                  <CalendarIcon className="w-8 h-8" />
                </div>
                <div className="max-w-md mx-auto space-y-1">
                  <h3 className="text-xl font-bold text-slate-900">No Appointments Found</h3>
                  <p className="text-sm text-slate-500">
                    There are no {activeTab} visits matching your filter criteria.
                  </p>
                </div>
                <button
                  onClick={() => onOpenBooking()}
                  className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-md transition-all inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Book Appointment Now</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredAppointments.map(appt => (
                  <div
                    key={appt.id}
                    className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4 hover:border-blue-300 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-extrabold text-blue-600 tracking-wider block">
                          {appt.id}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 mt-0.5">{appt.serviceTitle}</h3>
                        <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5 mt-1">
                          <Stethoscope className="w-4 h-4 text-blue-600" />
                          <span>{appt.doctorName}</span>
                        </p>
                      </div>
                      {renderStatusBadge(appt.status)}
                    </div>

                    <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/60 text-xs">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Date & Time</span>
                        <p className="font-extrabold text-slate-900 flex items-center gap-1.5">
                          <CalendarIcon className="w-3.5 h-3.5 text-blue-600" />
                          <span>{appt.date}</span>
                        </p>
                        <p className="font-semibold text-slate-700 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{appt.time}</span>
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Location</span>
                        <p className="font-semibold text-slate-900 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-blue-600" />
                          <span>SmiLab Plaza</span>
                        </p>
                        <p className="text-slate-500">Suite 400, NY 10001</p>
                      </div>
                    </div>

                    {appt.notes && (
                      <div className="bg-blue-50/50 p-3 rounded-2xl border border-blue-100/60 text-xs text-slate-700">
                        <span className="font-bold text-blue-800 block mb-0.5">Clinical / Patient Note:</span>
                        <p>{appt.notes}</p>
                      </div>
                    )}

                    {/* Card Actions */}
                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <button
                        onClick={() => handleDownloadIcal(appt)}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5 text-blue-600" />
                        <span>Add to Calendar</span>
                      </button>

                      {appt.status !== 'cancelled' && appt.status !== 'completed' && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setRescheduleModalAppt(appt);
                              setNewDate(appt.date);
                              setNewTime(appt.time);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200/80 text-xs font-semibold transition-colors flex items-center gap-1"
                          >
                            <RefreshCw className="w-3.5 h-3.5 text-purple-600" />
                            <span>Reschedule</span>
                          </button>
                          <button
                            onClick={() => setCancelModalAppt(appt)}
                            className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200/80 text-xs font-semibold transition-colors flex items-center gap-1"
                          >
                            <XCircle className="w-3.5 h-3.5 text-rose-600" />
                            <span>Cancel</span>
                          </button>
                        </div>
                      )}
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* ---------------------------------------------------- */}
      {/* RESCHEDULE MODAL */}
      {/* ---------------------------------------------------- */}
      {rescheduleModalAppt && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-6 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">Reschedule Appointment</h3>
                  <p className="text-xs text-slate-500">ID: {rescheduleModalAppt.id}</p>
                </div>
              </div>
              <button
                onClick={() => setRescheduleModalAppt(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRescheduleSubmit} className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 space-y-1 text-xs text-slate-700">
                <p><strong>Service:</strong> {rescheduleModalAppt.serviceTitle}</p>
                <p><strong>Doctor:</strong> {rescheduleModalAppt.doctorName}</p>
                <p><strong>Current Date/Time:</strong> {rescheduleModalAppt.date} at {rescheduleModalAppt.time}</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  New Preferred Date
                </label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={e => setNewDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  New Preferred Time Slot
                </label>
                <select
                  value={newTime}
                  onChange={e => setNewTime(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {actionErrorMsg && (
                <p className="text-xs text-rose-600 font-semibold bg-rose-50 p-2.5 rounded-xl border border-rose-200">
                  {actionErrorMsg}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setRescheduleModalAppt(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-md transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                  <span>Confirm Reschedule</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* CANCEL MODAL */}
      {/* ---------------------------------------------------- */}
      {cancelModalAppt && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-6 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                  <XCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">Cancel Appointment</h3>
                  <p className="text-xs text-slate-500">ID: {cancelModalAppt.id}</p>
                </div>
              </div>
              <button
                onClick={() => setCancelModalAppt(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCancelSubmit} className="space-y-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                Are you sure you want to cancel your visit for <strong>{cancelModalAppt.serviceTitle}</strong> on <strong>{cancelModalAppt.date} at {cancelModalAppt.time}</strong>?
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Reason for cancellation (optional)
                </label>
                <textarea
                  rows={3}
                  value={cancelReason}
                  onChange={e => setCancelReason(e.target.value)}
                  placeholder="e.g. Schedule conflict, feeling unwell, or changed plans..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none"
                />
              </div>

              {actionErrorMsg && (
                <p className="text-xs text-rose-600 font-semibold bg-rose-50 p-2.5 rounded-xl border border-rose-200">
                  {actionErrorMsg}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCancelModalAppt(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                >
                  Keep Appointment
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-md transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                  <span>Confirm Cancellation</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
