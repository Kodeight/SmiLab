import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Calendar as CalendarIcon,
  Users,
  UserCheck,
  FileText,
  Shield,
  Settings,
  Plus,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  Eye,
  Trash2,
  Edit,
  Sparkles,
  ChevronRight,
  TrendingUp,
  DollarSign,
  Activity,
  ArrowUpRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { UserRole, Appointment, Patient, Doctor, AuditLog, ClinicSettings } from '../types';

interface AdminDashboardProps {
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onBackToClinic: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  userRole,
  onRoleChange,
  onBackToClinic,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'calendar' | 'patients' | 'doctors' | 'blogs' | 'audit' | 'settings'>('overview');

  // Dashboard Data State
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);

  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Selected appointment for modal
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const fetchDashboardData = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/appointments').then(r => r.json()),
      fetch('/api/patients').then(r => r.json()),
      fetch('/api/doctors').then(r => r.json()),
      fetch('/api/audit-logs').then(r => r.json()),
      fetch('/api/settings').then(r => r.json()),
    ])
      .then(([apptsData, patData, docData, logsData, settingsData]) => {
        setAppointments(apptsData);
        setPatients(patData);
        setDoctors(docData);
        setAuditLogs(logsData);
        setSettings(settingsData);
      })
      .catch(err => console.error('Dashboard fetch error:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Update appointment status inline
  const handleUpdateStatus = (id: string, newStatus: string) => {
    fetch(`/api/appointments/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    })
      .then(res => res.json())
      .then(() => fetchDashboardData())
      .catch(err => console.error(err));
  };

  // Export Patients CSV
  const handleExportPatientsCsv = () => {
    const headers = ['ID,Name,Email,Phone,DOB,LastVisit,TotalVisits,Status\n'];
    const rows = patients.map(
      p => `"${p.id}","${p.name}","${p.email}","${p.phone}","${p.dateOfBirth}","${p.lastVisit}",${p.totalVisits},"${p.status}"\n`
    );
    const blob = new Blob([...headers, ...rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smilab_patients_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Chart data
  const revenueChartData = [
    { month: 'Jan', appointments: 140, revenue: 28000 },
    { month: 'Feb', appointments: 165, revenue: 34000 },
    { month: 'Mar', appointments: 190, revenue: 41000 },
    { month: 'Apr', appointments: 210, revenue: 48000 },
    { month: 'May', appointments: 235, revenue: 52000 },
    { month: 'Jun', appointments: 270, revenue: 61000 },
    { month: 'Jul', appointments: 310, revenue: 74000 },
  ];

  const filteredAppointments = appointments.filter(a => {
    const matchesSearch =
      a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div id="admin-dashboard" className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans">
      
      {/* Top Floating Glass Header */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-2xl border-b border-slate-200/80 px-6 py-3.5 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToClinic}
            className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-blue-600 bg-slate-100 px-3 py-1.5 rounded-full transition-colors"
          >
            ← Back to Public Website
          </button>
          <div className="h-4 w-px bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
              S
            </div>
            <span className="font-extrabold text-sm text-slate-900 tracking-tight">SmiLab Workspace</span>
          </div>
        </div>

        {/* Role Switcher Pill */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500 hidden md:inline">Current Persona:</span>
          <select
            value={userRole}
            onChange={e => onRoleChange(e.target.value as UserRole)}
            className="bg-blue-50 border border-blue-200 text-blue-700 font-bold text-xs rounded-full px-3 py-1.5 focus:outline-none"
          >
            <option value="super_admin">Super Admin</option>
            <option value="receptionist">Receptionist</option>
            <option value="dentist">Dentist</option>
            <option value="patient">Patient View</option>
          </select>
        </div>
      </header>

      {/* Main Admin Workspace Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Floating Sidebar */}
        <aside className="lg:col-span-3 space-y-2">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-3 shadow-xs space-y-1 sticky top-20">
            <p className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              Navigation
            </p>

            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                activeTab === 'overview' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview Analytics</span>
            </button>

            <button
              onClick={() => setActiveTab('appointments')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                activeTab === 'appointments' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <CalendarIcon className="w-4 h-4" />
                <span>Appointments</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px]">
                {appointments.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('calendar')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                activeTab === 'calendar' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Interactive Calendar</span>
            </button>

            <button
              onClick={() => setActiveTab('patients')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                activeTab === 'patients' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Patient Directory</span>
            </button>

            <button
              onClick={() => setActiveTab('doctors')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                activeTab === 'doctors' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Doctors & Staff</span>
            </button>

            <button
              onClick={() => setActiveTab('blogs')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                activeTab === 'blogs' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Blog & Content CMS</span>
            </button>

            <p className="px-3 pt-3 pb-1 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              Security & System
            </p>

            <button
              onClick={() => setActiveTab('audit')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                activeTab === 'audit' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Security Audit Logs</span>
            </button>

            {userRole === 'super_admin' && (
              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                  activeTab === 'settings' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Clinic Settings</span>
              </button>
            )}
          </div>
        </aside>

        {/* Right Main Content Panel */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* TAB 1: OVERVIEW ANALYTICS */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-in fade-in">
              
              {/* Top KPI Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>Total Appointments</span>
                    <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                      <CalendarIcon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900">{appointments.length}</div>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>+18.4% from last month</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>Active Patients</span>
                    <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900">{patients.length}</div>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>+12.1% growth rate</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>Estimated Revenue</span>
                    <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                      <DollarSign className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900">$74,250</div>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>+24.8% vs Q2 target</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>Conversion Rate</span>
                    <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
                      <Activity className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900">94.2%</div>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-blue-600">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Optimal online booking</span>
                  </div>
                </div>

              </div>

              {/* Charts Section */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">Monthly Revenue & Bookings Trend</h3>
                    <p className="text-xs text-slate-500">Live operational throughput for SmiLab Clinic</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-bold text-xs">
                    Year 2026
                  </span>
                </div>

                <div className="h-72 w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueChartData}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                      <YAxis stroke="#94a3b8" fontSize={12} />
                      <Tooltip />
                      <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: APPOINTMENTS MANAGER */}
          {activeTab === 'appointments' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6 animate-in fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">Appointment Management</h3>
                  <p className="text-xs text-slate-500">Manage, confirm, reschedule, or cancel patient bookings</p>
                </div>

                {/* Filter Controls */}
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search patient or doctor..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs focus:outline-none"
                    />
                  </div>

                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl px-3 py-1.5 focus:outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                      <th className="py-3 px-3">ID</th>
                      <th className="py-3 px-3">Patient</th>
                      <th className="py-3 px-3">Doctor</th>
                      <th className="py-3 px-3">Service</th>
                      <th className="py-3 px-3">Date & Time</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAppointments.map(appt => (
                      <tr key={appt.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3 px-3 font-mono font-bold text-slate-900">{appt.id}</td>
                        <td className="py-3 px-3">
                          <div className="font-bold text-slate-900">{appt.patientName}</div>
                          <div className="text-[10px] text-slate-400">{appt.patientPhone}</div>
                        </td>
                        <td className="py-3 px-3 font-medium text-slate-700">{appt.doctorName}</td>
                        <td className="py-3 px-3 font-medium text-slate-700">{appt.serviceTitle}</td>
                        <td className="py-3 px-3">
                          <div className="font-bold text-slate-900">{appt.date}</div>
                          <div className="text-[10px] text-blue-600 font-semibold">{appt.time}</div>
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold capitalize ${
                              appt.status === 'confirmed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : appt.status === 'pending'
                                ? 'bg-amber-100 text-amber-800'
                                : appt.status === 'completed'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {appt.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right space-x-1">
                          {appt.status === 'pending' && (
                            <button
                              onClick={() => handleUpdateStatus(appt.id, 'confirmed')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[10px] hover:bg-emerald-700"
                            >
                              Confirm
                            </button>
                          )}
                          {appt.status === 'confirmed' && (
                            <button
                              onClick={() => handleUpdateStatus(appt.id, 'completed')}
                              className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-bold text-[10px] hover:bg-blue-700"
                            >
                              Complete
                            </button>
                          )}
                          <button
                            onClick={() => setSelectedAppointment(appt)}
                            className="p-1 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200"
                            title="View Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CALENDAR VIEW */}
          {activeTab === 'calendar' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">Interactive Schedule Calendar</h3>
                  <p className="text-xs text-slate-500">Live timeline slot management for SmiLab dental chairs</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-bold text-xs">
                  Week of Aug 05 - Aug 11
                </span>
              </div>

              {/* Day Grid Mock */}
              <div className="grid grid-cols-5 gap-3 pt-2">
                {['Mon 05', 'Tue 06', 'Wed 07', 'Thu 08', 'Fri 09'].map((day, idx) => (
                  <div key={idx} className="bg-slate-50 p-3 rounded-2xl border border-slate-200/60 space-y-2 min-h-[300px]">
                    <span className="text-xs font-bold text-slate-800 block border-b border-slate-200 pb-1">
                      {day}
                    </span>
                    {appointments
                      .filter(a => idx % 2 === 0 ? a.status !== 'cancelled' : true)
                      .slice(0, 2)
                      .map((a, aIdx) => (
                        <div key={aIdx} className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs space-y-1 text-[11px]">
                          <span className="font-bold text-slate-900 block truncate">{a.patientName}</span>
                          <span className="text-blue-600 font-semibold block">{a.time}</span>
                          <span className="text-slate-400 text-[10px] block truncate">{a.serviceTitle}</span>
                        </div>
                      ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PATIENTS DIRECTORY */}
          {activeTab === 'patients' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">Patient Medical Directory</h3>
                  <p className="text-xs text-slate-500">Complete patient profiles, medical alerts, and visit records</p>
                </div>

                <button
                  onClick={handleExportPatientsCsv}
                  className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                      <th className="py-3 px-3">Name</th>
                      <th className="py-3 px-3">Contact</th>
                      <th className="py-3 px-3">Medical Alerts</th>
                      <th className="py-3 px-3">Last Visit</th>
                      <th className="py-3 px-3">Total Visits</th>
                      <th className="py-3 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {patients.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3 px-3 font-bold text-slate-900">{p.name}</td>
                        <td className="py-3 px-3">
                          <div>{p.email}</div>
                          <div className="text-[10px] text-slate-400">{p.phone}</div>
                        </td>
                        <td className="py-3 px-3">
                          {p.medicalAlerts && p.medicalAlerts.length > 0 ? (
                            <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-[10px]">
                              {p.medicalAlerts.join(', ')}
                            </span>
                          ) : (
                            <span className="text-slate-400">None</span>
                          )}
                        </td>
                        <td className="py-3 px-3 text-slate-700">{p.lastVisit}</td>
                        <td className="py-3 px-3 font-bold text-slate-900">{p.totalVisits}</td>
                        <td className="py-3 px-3">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: AUDIT LOGS */}
          {activeTab === 'audit' && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6 animate-in fade-in">
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Security & System Audit Trail</h3>
                <p className="text-xs text-slate-500">Immutable record of all clinic actions, administrative updates, and IP logs</p>
              </div>

              <div className="space-y-3">
                {auditLogs.map(log => (
                  <div key={log.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start justify-between text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{log.actorName}</span>
                        <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-mono text-[10px]">
                          {log.actorRole}
                        </span>
                        <span className="font-bold text-slate-700">{log.action}</span>
                      </div>
                      <p className="text-slate-600">{log.details}</p>
                    </div>
                    <div className="text-right text-[10px] text-slate-400 space-y-0.5">
                      <div>{new Date(log.timestamp).toLocaleString()}</div>
                      <div className="font-mono">IP: {log.ipAddress}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: SETTINGS */}
          {activeTab === 'settings' && settings && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6 animate-in fade-in">
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Clinic System Settings</h3>
                <p className="text-xs text-slate-500">Manage business hours, auto-confirmation, and notification defaults</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Clinic Name</label>
                  <input
                    type="text"
                    value={settings.clinicName}
                    onChange={e => setSettings({ ...settings, clinicName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Default Slot Duration (Mins)</label>
                  <input
                    type="number"
                    value={settings.defaultSlotDuration}
                    onChange={e => setSettings({ ...settings, defaultSlotDuration: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2 text-xs pt-2">
                <label className="flex items-center gap-2 font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={settings.autoConfirmAppointments}
                    onChange={e => setSettings({ ...settings, autoConfirmAppointments: e.target.checked })}
                    className="rounded text-blue-600"
                  />
                  <span>Auto-confirm new online appointments</span>
                </label>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Appointment Details Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="font-bold text-slate-900 text-sm">Appointment {selectedAppointment.id}</h4>
              <button onClick={() => setSelectedAppointment(null)} className="p-1 rounded-full hover:bg-slate-100">
                <XCircle className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="text-xs space-y-2 text-slate-700">
              <p>
                <strong>Patient Name:</strong> {selectedAppointment.patientName}
              </p>
              <p>
                <strong>Email:</strong> {selectedAppointment.patientEmail}
              </p>
              <p>
                <strong>Phone:</strong> {selectedAppointment.patientPhone}
              </p>
              <p>
                <strong>Doctor:</strong> {selectedAppointment.doctorName}
              </p>
              <p>
                <strong>Service:</strong> {selectedAppointment.serviceTitle}
              </p>
              <p>
                <strong>Date & Time:</strong> {selectedAppointment.date} at {selectedAppointment.time}
              </p>
              <p>
                <strong>Notes:</strong> {selectedAppointment.notes || 'None'}
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedAppointment(null)}
                className="px-5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
