import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  User,
  Calendar,
  Clock,
  FileText,
  Shield,
  KeyRound,
  LogOut,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Plus,
  Phone,
  Mail,
  MapPin,
  X,
  Download,
  Stethoscope,
  Activity,
  Layers,
  Lock,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../i18n';
import { Appointment, Doctor, DentalService } from '../types';
import motionPresets from '../config/motionPresets';

interface PatientPortalPageProps {
  doctors: Doctor[];
  services: DentalService[];
  onOpenBooking: (doctorId?: string, serviceId?: string) => void;
  onNavigateHome: () => void;
}

export interface PatientReport {
  id: string;
  patientId: string;
  patientName: string;
  title: string;
  type: 'Treatment Summary' | '3D Intraoral X-Ray' | 'Periodontal Chart' | 'Aftercare Plan';
  date: string;
  doctorName: string;
  summary: string;
  fileUrl?: string;
}

export const PatientPortalPage: React.FC<PatientPortalPageProps> = ({
  doctors,
  services,
  onOpenBooking,
  onNavigateHome,
}) => {
  const { user, logout, logoutAllSessions } = useAuth();
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<'appointments' | 'reports' | 'security'>('appointments');

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reports, setReports] = useState<PatientReport[]>([]);
  const [loading, setLoading] = useState(true);

  // Security password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [secMsg, setSecMsg] = useState<string | null>(null);
  const [secErr, setSecErr] = useState<string | null>(null);

  // Reschedule & Cancel Modal States
  const [selectedAppt, setSelectedAppt] = useState<Appointment | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleTime, setRescheduleTime] = useState('10:00 AM');
  const [cancelReason, setCancelReason] = useState('');
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const fetchPatientData = async () => {
    setLoading(true);
    try {
      const [apptsRes, reportsRes] = await Promise.all([
        fetch('/api/appointments'),
        fetch('/api/reports'),
      ]);

      if (apptsRes.ok) {
        const apptsData = await apptsRes.json();
        setAppointments(apptsData);
      }

      if (reportsRes.ok) {
        const reportsData = await reportsRes.json();
        setReports(reportsData);
      } else {
        // Fallback patient report mock data for demonstration
        setReports([
          {
            id: 'rep-101',
            patientId: user?.id || 'pat-1',
            patientName: `${user?.firstName || 'Emma'} ${user?.lastName || 'Watson'}`,
            title: 'Annual Comprehensive Dental Examination',
            type: 'Treatment Summary',
            date: '2026-07-15',
            doctorName: 'Dr. Sarah Jenkins, DDS',
            summary: 'Enamel health evaluated as excellent. Prophylactic cleaning performed with fluoride varnish application.',
          },
          {
            id: 'rep-102',
            patientId: user?.id || 'pat-1',
            patientName: `${user?.firstName || 'Emma'} ${user?.lastName || 'Watson'}`,
            title: '3D CBCT Intraoral Scan Analysis',
            type: '3D Intraoral X-Ray',
            date: '2026-05-10',
            doctorName: 'Dr. Marcus Vance, DMD',
            summary: '3D CBCT digital imaging confirmed healthy root canal structures with zero bone loss or apical lesions.',
          },
        ]);
      }
    } catch (err) {
      console.error('Error fetching patient portal data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatientData();
  }, [user]);

  const upcomingAppointments = appointments.filter(
    a => a.status !== 'cancelled' && a.status !== 'completed'
  );
  const pastAppointments = appointments.filter(
    a => a.status === 'completed' || a.status === 'cancelled'
  );

  const nextAppointment = upcomingAppointments[0];

  const handleRescheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppt || !rescheduleDate) return;
    try {
      const res = await fetch(`/api/appointments/${selectedAppt.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: rescheduleDate, time: rescheduleTime, status: 'rescheduled' }),
      });
      if (res.ok) {
        setActionSuccess(t('portal.apptRescheduled'));
        setSelectedAppt(null);
        fetchPatientData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancelSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppt) return;
    try {
      const res = await fetch(`/api/appointments/${selectedAppt.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'cancelled', cancellationReason: cancelReason }),
      });
      if (res.ok) {
        setActionSuccess(t('portal.apptCancelled'));
        setSelectedAppt(null);
        fetchPatientData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecErr(null);
    setSecMsg(null);
    if (newPassword.length < 8) {
      setSecErr(t('portal.passwordTooShort'));
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setSecErr(t('portal.passwordMismatch'));
      return;
    }

    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const text = await res.text();
      let data: any = {};
      try {
        data = JSON.parse(text);
      } catch {
        data = { error: t('portal.serverError') };
      }
      if (res.ok) {
        setSecMsg(t('portal.passwordUpdated'));
        setCurrentPassword('');
        setNewPassword('');
        setConfirmNewPassword('');
      } else {
        setSecErr(data.error || t('portal.passwordFailed'));
      }
    } catch (err) {
      setSecErr(t('portal.networkError'));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-20 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header Banner */}
        <div className="liquid-glass rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 text-white flex items-center justify-center font-black text-2xl shadow-md border border-white/30">
              {user?.firstName ? user.firstName[0].toUpperCase() : 'P'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {t('portal.welcome')}, {user?.firstName || 'Patient'}!
                </h1>
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {t('portal.verifiedPatient')}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-1">
                {user?.email} • {t('portal.patientId')}: {user?.id || 'pat-1001'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => onOpenBooking()}
              className="flex-1 sm:flex-none px-5 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{t('portal.bookAppointment')}</span>
            </button>

            <button
              onClick={logout}
              className="p-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Global Action Banner */}
        {actionSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{actionSuccess}</span>
            </div>
            <button onClick={() => setActionSuccess(null)} className="text-emerald-700 hover:text-emerald-900 font-extrabold">
              ✕
            </button>
          </div>
        )}

        {/* Next Upcoming Appointment Highlight Banner */}
        {nextAppointment && (
          <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-sky-400 bg-sky-950/60 px-3 py-1 rounded-full border border-sky-500/30">
                  {t('portal.nextVisit')}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold">{nextAppointment.serviceTitle}</h3>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-sky-400" />
                    {nextAppointment.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-sky-400" />
                    {nextAppointment.time}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Stethoscope className="w-4 h-4 text-sky-400" />
                    {nextAppointment.doctorName}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-sky-400" />
                    SmiLab Main Studio Suite 400
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedAppt(nextAppointment)}
                  className="px-5 py-2.5 rounded-full bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs transition-all shadow-md"
                >
                  {t('portal.manageReschedule')}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'appointments'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>{t('portal.appointmentsTab')} ({appointments.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'reports'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>{t('portal.reportsTab')} ({reports.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'security'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>{t('portal.security')}</span>
          </button>
        </div>

        {/* TAB 1: APPOINTMENTS */}
        {activeTab === 'appointments' && (
          <div className="space-y-6 animate-in fade-in">
            {/* Upcoming Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider">
                {t('portal.upcoming')} ({upcomingAppointments.length})
              </h3>

              {upcomingAppointments.length === 0 ? (
                <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-3 shadow-2xs">
                  <Calendar className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="text-sm font-bold text-slate-700">{t('portal.noUpcoming')}</p>
                  <button
                    onClick={() => onOpenBooking()}
                    className="px-5 py-2.5 rounded-full bg-blue-600 text-white text-xs font-bold shadow-md"
                  >
                    {t('portal.scheduleNow')}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {upcomingAppointments.map(appt => (
                    <div
                      key={appt.id}
                      className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-blue-300 transition-all space-y-4"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md">
                            {appt.id}
                          </span>
                          <h4 className="font-extrabold text-slate-900 text-base mt-1.5">{appt.serviceTitle}</h4>
                          <p className="text-xs text-slate-500 font-medium">{t('portal.with')} {appt.doctorName}</p>
                        </div>
                        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                          appt.status === 'confirmed'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {appt.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-2xl text-xs text-slate-700 font-semibold">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase block font-bold">{t('portal.date')}</span>
                          {appt.date}
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase block font-bold">{t('portal.time')}</span>
                          {appt.time}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
                        <button
                          onClick={() => setSelectedAppt(appt)}
                          className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
                        >
                          {t('portal.modifyCancel')}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Past History Section */}
            <div className="space-y-3 pt-4">
              <h3 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider">
                {t('portal.completedCare')} ({pastAppointments.length})
              </h3>

              <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
                {pastAppointments.length === 0 ? (
                  <div className="p-8 text-center text-xs font-semibold text-slate-400">
                    {t('portal.noPast')}
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {pastAppointments.map(a => (
                      <div key={a.id} className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-slate-900">{a.serviceTitle}</span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase ${
                              a.status === 'completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {a.status}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 font-medium mt-0.5">
                            {a.doctorName} • {a.date} at {a.time}
                          </p>
                        </div>
                        <button
                          onClick={() => alert(`Downloading care receipt for ${a.id}...`)}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{t('portal.receipt')}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: REPORTS & X-RAYS */}
        {activeTab === 'reports' && (
          <div className="space-y-4 animate-in fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reports.map(rep => (
                <div key={rep.id} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-3">
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md">
                      {rep.type}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">{rep.date}</span>
                  </div>

                  <h4 className="font-extrabold text-slate-900 text-base">{rep.title}</h4>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">{rep.summary}</p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span>{t('portal.practitioner')}: {rep.doctorName}</span>
                    <button
                      onClick={() => alert(`Downloading clinical report ${rep.id}...`)}
                      className="text-blue-600 font-bold hover:underline flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t('portal.downloadPdf')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ACCOUNT & SECURITY */}
        {activeTab === 'security' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in">
            {/* Password Change Box */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <KeyRound className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">{t('portal.updatePassword')}</h4>
                  <p className="text-xs text-slate-500">{t('portal.secureCredentials')}</p>
                </div>
              </div>

              {secErr && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {secErr}
                </div>
              )}

              {secMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                  {secMsg}
                </div>
              )}

              <form onSubmit={handlePasswordChange} className="space-y-3">
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-700 uppercase">{t('portal.currentPassword')}</label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={e => setCurrentPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-700 uppercase">{t('portal.newPassword')}</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-700 uppercase">{t('portal.confirmNewPassword')}</label>
                  <input
                    type="password"
                    required
                    value={confirmNewPassword}
                    onChange={e => setConfirmNewPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-sm"
                >
{t('portal.updatePasswordButton')}
              </button>
              </form>
            </div>

            {/* Active Sessions & Device Security Box */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">{t('portal.activeSessions')}</h4>
                  <p className="text-xs text-slate-500">{t('portal.manageDevices')}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-slate-900">{t('portal.currentDevice')}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Chrome / macOS</span>
                </div>
                <p className="text-[11px] text-slate-500">{t('portal.sessionInfo')}</p>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <button
                  onClick={logoutAllSessions}
                  className="w-full py-2.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs uppercase tracking-wider border border-rose-200 transition-colors"
                >
                  {t('portal.logoutAll')}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Reschedule / Cancel Modal */}
      {selectedAppt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl relative space-y-4">
            <button
              onClick={() => setSelectedAppt(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-black text-slate-900 text-lg">
              {t('portal.manageAppointment')} ({selectedAppt.id})
            </h3>

            <div className="space-y-4">
              <form onSubmit={handleRescheduleSubmit} className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider">{t('portal.rescheduleDateTime')}</h4>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    required
                    value={rescheduleDate}
                    onChange={e => setRescheduleDate(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold"
                  />
                  <select
                    value={rescheduleTime}
                    onChange={e => setRescheduleTime(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold"
                  >
                    {['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase"
                >
                  {t('portal.confirmRescheduleBtn')}
                </button>
              </form>

              <form onSubmit={handleCancelSubmit} className="space-y-3 p-4 rounded-2xl bg-rose-50/50 border border-rose-200">
                <h4 className="font-bold text-xs text-rose-800 uppercase tracking-wider">{t('portal.cancelAppointmentBtn')}</h4>
                <input
                  type="text"
                  placeholder={t('portal.cancelReason')}
                  value={cancelReason}
                  onChange={e => setCancelReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-rose-200 bg-white text-xs font-semibold text-slate-800"
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase"
                >
                  {t('portal.cancelButton')}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
