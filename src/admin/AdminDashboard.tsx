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
  UserPlus,
  KeyRound,
  Lock,
  Mail,
  X,
  AlertCircle,
  CheckCircle2,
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

interface SystemAccount {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: string;
  status: 'ACTIVE' | 'INVITED' | 'SUSPENDED' | 'DISABLED';
  createdAt?: string;
}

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
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'calendar' | 'patients' | 'doctors' | 'blogs' | 'audit' | 'settings' | 'staff'>('overview');

  // Dashboard Data State
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [accounts, setAccounts] = useState<SystemAccount[]>([]);

  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Staff Invitation Modal State
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteFirstName, setInviteFirstName] = useState('');
  const [inviteLastName, setInviteLastName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [invitePhone, setInvitePhone] = useState('');
  const [inviteRole, setInviteRole] = useState<'staff' | 'dentist' | 'receptionist' | 'admin'>('staff');
  const [inviteSubmitting, setInviteSubmitting] = useState(false);
  const [inviteResultMsg, setInviteResultMsg] = useState<string | null>(null);
  const [inviteErrorMsg, setInviteErrorMsg] = useState<string | null>(null);
  const [activeInviteToken, setActiveInviteToken] = useState<string | null>(null);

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
      fetch('/api/admin/users').then(r => r.json()),
    ])
      .then(([apptsData, patData, docData, logsData, settingsData, usersData]) => {
        setAppointments(Array.isArray(apptsData) ? apptsData : []);
        setPatients(Array.isArray(patData) ? patData : []);
        setDoctors(Array.isArray(docData) ? docData : []);
        setAuditLogs(Array.isArray(logsData) ? logsData : []);
        setSettings(settingsData);
        setAccounts(Array.isArray(usersData) ? usersData : []);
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

  // Staff Invitation Submit
  const handleInviteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInviteErrorMsg(null);
    setInviteResultMsg(null);
    setActiveInviteToken(null);

    if (!inviteFirstName || !inviteLastName || !inviteEmail) {
      setInviteErrorMsg('First name, last name, and email address are required.');
      return;
    }

    setInviteSubmitting(true);
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: inviteFirstName,
          lastName: inviteLastName,
          email: inviteEmail,
          phone: invitePhone,
          role: inviteRole,
        }),
      });

      const data = await res.json();
      setInviteSubmitting(false);

      if (res.ok) {
        setInviteResultMsg(`Invitation generated for ${inviteFirstName} ${inviteLastName}!`);
        setActiveInviteToken(data.invitation.token);
        fetchDashboardData();
        setInviteFirstName('');
        setInviteLastName('');
        setInviteEmail('');
        setInvitePhone('');
      } else {
        setInviteErrorMsg(data.error || 'Failed to create staff invitation.');
      }
    } catch (err) {
      setInviteSubmitting(false);
      setInviteErrorMsg('Network error. Please try again.');
    }
  };

  // Toggle Account Status (Suspend/Reactivate)
  const handleToggleAccountStatus = async (user: SystemAccount) => {
    const nextStatus = user.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    try {
      const res = await fetch(`/api/admin/users/${user.id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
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
            <span className="font-extrabold text-sm text-slate-900 tracking-tight">SmiLab Staff Workspace</span>
          </div>
        </div>

        {/* Current Active Persona */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500 hidden md:inline">Current Role:</span>
          <span className="bg-blue-50 border border-blue-200 text-blue-700 font-bold text-xs rounded-full px-3.5 py-1.5 capitalize">
            {userRole.replace('_', ' ')}
          </span>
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
              <span>Doctors Directory</span>
            </button>

            <button
              onClick={() => setActiveTab('staff')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                activeTab === 'staff' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <UserPlus className="w-4 h-4" />
                <span>Staff & Accounts</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px]">
                {accounts.length}
              </span>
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

            {(userRole === 'super_admin' || userRole === 'admin') && (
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
                  <div className="text-2xl font-extrabold text-slate-900">
                    {userRole === 'admin' || userRole === 'super_admin' ? '$74,200' : '🔒 Restricted'}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500">
                    {userRole === 'admin' || userRole === 'super_admin' ? '+14.8% net margin' : 'Requires Admin Role'}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                    <span>Clinical Dentists</span>
                    <div className="p-2 rounded-xl bg-sky-50 text-sky-600">
                      <UserCheck className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900">{doctors.length}</div>
                  <div className="text-[11px] font-semibold text-sky-600">All Specialists Available</div>
                </div>

              </div>

              {/* Revenue & Growth Chart */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">Monthly Appointments & Revenue</h3>
                    <p className="text-xs text-slate-500 font-medium">Clinic performance trajectory</p>
                  </div>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">2026 YTD</span>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueChartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="month" tickLine={false} stroke="#64748B" fontSize={12} />
                      <YAxis tickLine={false} stroke="#64748B" fontSize={12} />
                      <Tooltip />
                      <Area type="monotone" dataKey="revenue" stroke="#2563EB" fill="#DBEAFE" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          )}

          {/* TAB: STAFF & ACCOUNTS MANAGEMENT */}
          {activeTab === 'staff' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">Staff & System Accounts</h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Provision, invite, and manage RBAC roles for clinic staff members.
                  </p>
                </div>

                {(userRole === 'admin' || userRole === 'super_admin') && (
                  <button
                    onClick={() => {
                      setIsInviteModalOpen(true);
                      setInviteResultMsg(null);
                      setInviteErrorMsg(null);
                    }}
                    className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center gap-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Invite Staff Member</span>
                  </button>
                )}
              </div>

              {/* Accounts Directory Table */}
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
                      <tr>
                        <th className="px-6 py-3.5">User</th>
                        <th className="px-6 py-3.5">Email</th>
                        <th className="px-6 py-3.5">Role</th>
                        <th className="px-6 py-3.5">Status</th>
                        <th className="px-6 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {accounts.map(acc => (
                        <tr key={acc.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="px-6 py-4 font-bold text-slate-900">
                            {acc.firstName} {acc.lastName}
                          </td>
                          <td className="px-6 py-4">{acc.email}</td>
                          <td className="px-6 py-4">
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
                              {acc.role.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              acc.status === 'ACTIVE'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : acc.status === 'INVITED'
                                ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200'
                            }`}>
                              {acc.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            {acc.role !== 'super_admin' && (
                              <button
                                onClick={() => handleToggleAccountStatus(acc)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                                  acc.status === 'ACTIVE'
                                    ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                }`}
                              >
                                {acc.status === 'ACTIVE' ? 'Suspend' : 'Reactivate'}
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: APPOINTMENTS LIST */}
          {activeTab === 'appointments' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-xs">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search appointment or patient..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-2xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-blue-500 bg-white"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">Status:</span>
                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="px-3 py-2 rounded-2xl border border-slate-200 text-xs font-bold bg-white focus:outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
                      <tr>
                        <th className="px-6 py-3.5">ID</th>
                        <th className="px-6 py-3.5">Patient</th>
                        <th className="px-6 py-3.5">Service</th>
                        <th className="px-6 py-3.5">Doctor</th>
                        <th className="px-6 py-3.5">Date & Time</th>
                        <th className="px-6 py-3.5">Status</th>
                        <th className="px-6 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {filteredAppointments.map(a => (
                        <tr key={a.id} className="hover:bg-slate-50/60 transition-colors">
                          <td className="px-6 py-4 font-bold text-blue-600">{a.id}</td>
                          <td className="px-6 py-4 font-bold text-slate-900">{a.patientName}</td>
                          <td className="px-6 py-4">{a.serviceTitle}</td>
                          <td className="px-6 py-4">{a.doctorName}</td>
                          <td className="px-6 py-4">{a.date} ({a.time})</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                              a.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                            }`}>
                              {a.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => handleUpdateStatus(a.id, a.status === 'confirmed' ? 'completed' : 'confirmed')}
                              className="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                            >
                              Toggle Status
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB: AUDIT LOGS */}
          {activeTab === 'audit' && (
            <div className="space-y-4 animate-in fade-in">
              <h3 className="font-black text-slate-900 text-base">Security & Audit Logs</h3>
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="divide-y divide-slate-100 text-xs">
                  {auditLogs.map(log => (
                    <div key={log.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                      <div>
                        <span className="font-extrabold text-slate-900">{log.action}</span>
                        <p className="text-slate-500 text-[11px] mt-0.5">{log.details}</p>
                      </div>
                      <div className="text-right text-[11px] text-slate-400 font-semibold">
                        <div>Actor: {log.actorName} ({log.actorRole})</div>
                        <div>{new Date(log.timestamp).toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Staff Invitation Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative space-y-4">
            <button
              onClick={() => setIsInviteModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black text-slate-900">Invite New Staff Member</h3>
            <p className="text-xs text-slate-500 font-medium">
              Create a secure staff invitation. The staff member will receive an activation token to set their password.
            </p>

            {inviteErrorMsg && (
              <div className="p-3 rounded-2xl bg-rose-50 text-rose-700 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{inviteErrorMsg}</span>
              </div>
            )}

            {inviteResultMsg && (
              <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-800 text-xs font-semibold space-y-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{inviteResultMsg}</span>
                </div>
                {activeInviteToken && (
                  <div className="p-2 rounded-xl bg-white border border-emerald-200 text-[11px] font-mono break-all font-bold text-slate-800">
                    Token: {activeInviteToken}
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleInviteSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold uppercase text-slate-700">First Name *</label>
                  <input
                    type="text"
                    required
                    value={inviteFirstName}
                    onChange={e => setInviteFirstName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold uppercase text-slate-700">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={inviteLastName}
                    onChange={e => setInviteLastName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase text-slate-700">Email Address *</label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={e => setInviteEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase text-slate-700">Phone Number</label>
                <input
                  type="tel"
                  value={invitePhone}
                  onChange={e => setInvitePhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase text-slate-700">Assigned Role *</label>
                <select
                  value={inviteRole}
                  onChange={e => setInviteRole(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  <option value="staff">General Staff</option>
                  <option value="dentist">Dentist / Specialist</option>
                  <option value="receptionist">Receptionist</option>
                  {userRole === 'super_admin' && <option value="admin">Clinic Administrator</option>}
                </select>
              </div>

              <button
                type="submit"
                disabled={inviteSubmitting}
                className="w-full py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md"
              >
                {inviteSubmitting ? 'Generating Invitation...' : 'Send Secure Invitation'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
