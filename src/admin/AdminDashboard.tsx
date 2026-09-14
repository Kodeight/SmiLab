import React, { useState, useEffect, useMemo } from 'react';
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
  ChevronLeft,
  Save,
  BookOpen,
  Stethoscope,
  Phone,
  CalendarDays,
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
import { UserRole, Appointment, Patient, Doctor, AuditLog, ClinicSettings, BlogPost } from '../types';
import { AdminAiAssistant } from './AdminAiAssistant';
import { useI18n } from '../i18n';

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
  const [activeTab, setActiveTab] = useState<'overview' | 'ai' | 'appointments' | 'calendar' | 'patients' | 'doctors' | 'blogs' | 'audit' | 'settings' | 'staff'>('overview');
  const { t } = useI18n();

  // Dashboard Data State
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [accounts, setAccounts] = useState<SystemAccount[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);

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

  // Calendar state
  const [calMonth, setCalMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selectedDateStr, setSelectedDateStr] = useState<string>(
    new Date().toISOString().slice(0, 10)
  );

  // Settings form state
  const [settingsForm, setSettingsForm] = useState<ClinicSettings | null>(null);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Blog editor state
  const [blogDraft, setBlogDraft] = useState<BlogPost | null>(null);
  const [blogSaving, setBlogSaving] = useState(false);
  const [blogMsg, setBlogMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchDashboardData = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/appointments').then(r => r.json()),
      fetch('/api/patients').then(r => r.json()),
      fetch('/api/doctors').then(r => r.json()),
      fetch('/api/audit-logs').then(r => r.json()),
      fetch('/api/settings').then(r => r.json()),
      fetch('/api/admin/users').then(r => r.json()),
      fetch('/api/blogs').then(r => r.json()),
    ])
      .then(([apptsData, patData, docData, logsData, settingsData, usersData, blogsData]) => {
        setAppointments(Array.isArray(apptsData) ? apptsData : []);
        setPatients(Array.isArray(patData) ? patData : []);
        setDoctors(Array.isArray(docData) ? docData : []);
        setAuditLogs(Array.isArray(logsData) ? logsData : []);
        setSettings(settingsData);
        setSettingsForm(settingsData);
        setAccounts(Array.isArray(usersData) ? usersData : []);
        setBlogs(Array.isArray(blogsData) ? blogsData : []);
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

  // Settings Save Handler
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsForm) return;
    setSettingsSaving(true);
    setSettingsMsg(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsForm),
      });
      const data = await res.json();
      if (res.ok) {
        setSettings(data);
        setSettingsMsg({ type: 'success', text: 'Clinic settings saved successfully.' });
      } else {
        setSettingsMsg({ type: 'error', text: data.error || 'Failed to save settings.' });
      }
    } catch (err) {
      setSettingsMsg({ type: 'error', text: 'Network error while saving settings.' });
    } finally {
      setSettingsSaving(false);
    }
  };

  // Blog Publish / Unpublish Handler
  const handleToggleBlogPublish = async (post: BlogPost) => {
    setBlogMsg(null);
    try {
      const res = await fetch(`/api/blogs/${post.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !post.isPublished }),
      });
      const data = await res.json();
      if (res.ok) {
        setBlogMsg({ type: 'success', text: `Blog ${post.isPublished ? 'unpublished' : 'published'} successfully.` });
        fetchDashboardData();
      } else {
        setBlogMsg({ type: 'error', text: data.error || 'Failed to update blog.' });
      }
    } catch (err) {
      setBlogMsg({ type: 'error', text: 'Network error while updating blog.' });
    }
  };

  // Blog Delete Handler
  const handleDeleteBlog = async (post: BlogPost) => {
    if (!window.confirm(`Delete blog "${post.title}"?`)) return;
    setBlogMsg(null);
    try {
      const res = await fetch(`/api/blogs/${post.id}`, { method: 'DELETE' });
      if (res.ok) {
        setBlogMsg({ type: 'success', text: 'Blog post deleted successfully.' });
        fetchDashboardData();
      } else {
        const data = await res.json();
        setBlogMsg({ type: 'error', text: data.error || 'Failed to delete blog.' });
      }
    } catch (err) {
      setBlogMsg({ type: 'error', text: 'Network error while deleting blog.' });
    }
  };

  // Blog Create / Save Handler
  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogDraft) return;
    setBlogSaving(true);
    setBlogMsg(null);
    const isNew = blogDraft.id.startsWith('new-');
    const payload = {
      title: blogDraft.title,
      excerpt: blogDraft.excerpt,
      content: blogDraft.content,
      category: blogDraft.category,
      isPublished: blogDraft.isPublished,
      author: blogDraft.author,
      authorRole: blogDraft.authorRole,
      tags: blogDraft.tags,
      image: blogDraft.image,
    };
    try {
      const res = await fetch(isNew ? '/api/blogs' : `/api/blogs/${blogDraft.id}`, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        setBlogMsg({ type: 'success', text: isNew ? 'Blog post created successfully.' : 'Blog post updated successfully.' });
        setBlogDraft(null);
        fetchDashboardData();
      } else {
        setBlogMsg({ type: 'error', text: data.error || 'Failed to save blog.' });
      }
    } catch (err) {
      setBlogMsg({ type: 'error', text: 'Network error while saving blog.' });
    } finally {
      setBlogSaving(false);
    }
  };

  const openNewBlog = () => {
    setBlogDraft({
      id: `new-${Date.now()}`,
      slug: '',
      title: '',
      excerpt: '',
      content: '',
      author: '',
      authorRole: '',
      authorAvatar: '',
      category: '',
      publishedAt: new Date().toISOString().slice(0, 10),
      readingTime: '3 min read',
      image: '',
      tags: [],
      isPublished: false,
      views: 0,
    });
  };

  // Calendar computations
  const calYear = calMonth.getFullYear();
  const calMonthIdx = calMonth.getMonth();
  const daysInCalMonth = new Date(calYear, calMonthIdx + 1, 0).getDate();
  const firstDow = new Date(calYear, calMonthIdx, 1).getDay();
  const calMonthLabel = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(calMonth);
  const apptsByDate = useMemo(() => {
    const map: Record<string, Appointment[]> = {};
    appointments.forEach(a => {
      if (!map[a.date]) map[a.date] = [];
      map[a.date].push(a);
    });
    return map;
  }, [appointments]);
  const selectedDayAppts = appointments.filter(a => a.date === selectedDateStr);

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
            <img src="/smilab.png" alt="SmiLab" className="h-12 w-auto object-contain" />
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
              onClick={() => setActiveTab('ai')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2.5 transition-all ${
                activeTab === 'ai' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{t('dashboard.aiAssistant')}</span>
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

          {/* TAB: AI OPERATIONS ASSISTANT (domain-guarded, staff only) */}
          {activeTab === 'ai' && <AdminAiAssistant />}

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

          {/* TAB: INTERACTIVE CALENDAR */}
          {activeTab === 'calendar' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">Interactive Clinic Calendar</h3>
                  <p className="text-xs text-slate-500 font-medium">
                    View all scheduled appointments across every provider by month and day.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCalMonth(new Date(calYear, calMonthIdx - 1, 1))}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-extrabold text-slate-900 min-w-40 text-center">
                    {calMonthLabel}
                  </span>
                  <button
                    onClick={() => setCalMonth(new Date(calYear, calMonthIdx + 1, 1))}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6">
                  <div className="grid grid-cols-7 text-center border-b border-slate-100 pb-2 mb-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                      <span key={d} className="text-xs font-bold text-slate-400 uppercase tracking-wider">{d}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1.5">
                    {Array.from({ length: firstDow }).map((_, i) => (
                      <div key={`blank-${i}`} className="h-20 bg-slate-50/40 rounded-2xl border border-transparent" />
                    ))}
                    {Array.from({ length: daysInCalMonth }).map((_, i) => {
                      const dayNum = i + 1;
                      const dateStr = `${calYear}-${String(calMonthIdx + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                      const dayAppts = apptsByDate[dateStr] || [];
                      const isSelected = dateStr === selectedDateStr;
                      const isToday = dateStr === new Date().toISOString().slice(0, 10);
                      return (
                        <div
                          key={dateStr}
                          onClick={() => setSelectedDateStr(dateStr)}
                          className={`h-20 p-2 rounded-2xl border cursor-pointer flex flex-col justify-between transition-all ${
                            isSelected
                              ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20'
                              : isToday
                              ? 'bg-amber-50/40 border-amber-300'
                              : dayAppts.length > 0
                              ? 'bg-white border-slate-200/90 hover:border-blue-300'
                              : 'bg-white border-slate-100 hover:bg-slate-50/80'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                              isSelected ? 'bg-blue-600 text-white' : isToday ? 'bg-amber-500 text-white' : 'text-slate-800'
                            }`}>
                              {dayNum}
                            </span>
                            {dayAppts.length > 0 && (
                              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700">
                                {dayAppts.length}
                              </span>
                            )}
                          </div>
                          <div className="space-y-0.5 overflow-hidden">
                            {dayAppts.slice(0, 2).map(appt => (
                              <div key={appt.id} className="flex items-center gap-1 px-1 py-0.5 rounded bg-slate-100 text-[9px] font-semibold text-slate-700 truncate">
                                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                  appt.status === 'confirmed' ? 'bg-emerald-500'
                                  : appt.status === 'pending' ? 'bg-amber-500'
                                  : appt.status === 'completed' ? 'bg-blue-500'
                                  : appt.status === 'cancelled' ? 'bg-rose-500' : 'bg-purple-500'
                                }`} />
                                <span className="truncate">{appt.time}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <h3 className="font-bold text-base text-slate-900">Agenda for {selectedDateStr}</h3>
                      <p className="text-xs text-slate-500">{selectedDayAppts.length} appointment(s)</p>
                    </div>
                    <CalendarDays className="w-5 h-5 text-blue-600" />
                  </div>
                  {selectedDayAppts.length === 0 ? (
                    <div className="py-10 text-center">
                      <p className="text-sm font-semibold text-slate-800">No Appointments Scheduled</p>
                      <p className="text-xs text-slate-500 mt-1">No visits are booked on this date.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {selectedDayAppts.map(appt => (
                        <div key={appt.id} className="bg-slate-50/80 rounded-2xl p-3.5 border border-slate-200/70 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[10px] font-bold text-blue-600 tracking-wider uppercase">{appt.id}</span>
                              <h4 className="font-bold text-sm text-slate-900 mt-0.5">{appt.serviceTitle}</h4>
                              <p className="text-xs text-slate-600 font-medium flex items-center gap-1 mt-1">
                                <Stethoscope className="w-3.5 h-3.5 text-blue-500" />
                                {appt.doctorName}
                              </p>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                              appt.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700'
                              : appt.status === 'pending' ? 'bg-amber-50 text-amber-700'
                              : appt.status === 'completed' ? 'bg-blue-50 text-blue-700'
                              : appt.status === 'cancelled' ? 'bg-rose-50 text-rose-700'
                              : 'bg-purple-50 text-purple-700'
                            }`}>
                              {appt.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-600 bg-white p-2 rounded-xl border border-slate-200/50">
                            <Clock className="w-3.5 h-3.5 text-blue-600" />
                            <span className="font-semibold">{appt.time}</span>
                            <span className="text-slate-300">|</span>
                            <span>{appt.patientName}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB: PATIENT DIRECTORY */}
          {activeTab === 'patients' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">Patient Directory</h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Complete registry of {patients.length} patients with visit history.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search patients..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 rounded-2xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-blue-500 bg-white"
                    />
                  </div>
                  <button
                    onClick={handleExportPatientsCsv}
                    className="px-4 py-2 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export CSV
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
                      <tr>
                        <th className="px-6 py-3.5">Patient</th>
                        <th className="px-6 py-3.5">Contact</th>
                        <th className="px-6 py-3.5">Date of Birth</th>
                        <th className="px-6 py-3.5">Last Visit</th>
                        <th className="px-6 py-3.5">Total Visits</th>
                        <th className="px-6 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {patients
                        .filter(p =>
                          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.phone.includes(searchQuery)
                        )
                        .map(p => (
                          <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                            <td className="px-6 py-4">
                              <div className="font-bold text-slate-900">{p.name}</div>
                              <div className="text-[11px] text-slate-400">{p.id}</div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-1"><Mail className="w-3 h-3 text-slate-400" /> {p.email}</div>
                              <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1"><Phone className="w-3 h-3 text-slate-400" /> {p.phone}</div>
                            </td>
                            <td className="px-6 py-4">{p.dateOfBirth}</td>
                            <td className="px-6 py-4">{p.lastVisit}</td>
                            <td className="px-6 py-4">
                              <span className="px-2 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-extrabold">{p.totalVisits} visits</span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                                p.status === 'Active'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-slate-100 text-slate-500 border border-slate-200'
                              }`}>
                                {p.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB: DOCTORS DIRECTORY */}
          {activeTab === 'doctors' && (
            <div className="space-y-4 animate-in fade-in">
              <div>
                <h3 className="text-lg font-black text-slate-900">Doctors Directory</h3>
                <p className="text-xs text-slate-500 font-medium">
                  Clinical specialists ({doctors.length}) currently on the SmiLab team.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {doctors.map(doc => (
                  <div key={doc.id} className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-5 space-y-4 hover:shadow-md transition-all">
                    <div className="flex items-center gap-3">
                      <img
                        src={doc.avatar}
                        alt={doc.name}
                        className="w-14 h-14 rounded-2xl object-cover border border-slate-200"
                      />
                      <div>
                        <h4 className="font-extrabold text-slate-900 text-sm">{doc.name}</h4>
                        <p className="text-xs font-bold text-blue-600">{doc.title}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
                          {doc.specialization}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="bg-slate-50 rounded-xl p-2">
                        <span className="block text-[10px] text-slate-400 uppercase font-bold">Experience</span>
                        <span className="font-extrabold text-slate-800">{doc.experienceYears} yrs</span>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-2">
                        <span className="block text-[10px] text-slate-400 uppercase font-bold">Rating</span>
                        <span className="font-extrabold text-slate-800">★ {doc.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <div className="text-[11px] space-y-1">
                      <p className="text-slate-500 font-medium">
                        <span className="font-bold text-slate-700">Hours:</span> {doc.workingHours.start} - {doc.workingHours.end}
                      </p>
                      <p className="text-slate-500 font-medium">
                        <span className="font-bold text-slate-700">Languages:</span> {doc.languages.join(', ')}
                      </p>
                      <p className="text-slate-500 font-medium">
                        <span className="font-bold text-slate-700">Days:</span> {doc.workingDays.join(', ')}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] text-slate-500 font-medium">{doc.email}</span>
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        doc.isAvailableToday ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {doc.isAvailableToday ? 'Available' : 'Busy'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: BLOG & CONTENT CMS */}
          {activeTab === 'blogs' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">Blog & Content CMS</h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Create, publish, and manage clinic blog articles.
                  </p>
                </div>
                <button
                  onClick={openNewBlog}
                  className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  New Article
                </button>
              </div>

              {blogMsg && (
                <div className={`p-3 rounded-2xl text-xs font-semibold flex items-center gap-2 ${
                  blogMsg.type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-700'
                }`}>
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{blogMsg.text}</span>
                </div>
              )}

              {blogDraft && (
                <form onSubmit={handleSaveBlog} className="bg-white rounded-3xl border border-blue-200 shadow-md p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-slate-900 text-sm">
                      {blogDraft.id.startsWith('new-') ? 'Create New Article' : `Edit: ${blogDraft.title}`}
                    </h4>
                    <button type="button" onClick={() => setBlogDraft(null)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-[11px] font-bold uppercase text-slate-700">Title *</label>
                      <input
                        type="text"
                        required
                        value={blogDraft.title}
                        onChange={e => setBlogDraft({ ...blogDraft, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold uppercase text-slate-700">Author</label>
                      <input
                        type="text"
                        value={blogDraft.author}
                        onChange={e => setBlogDraft({ ...blogDraft, author: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold uppercase text-slate-700">Category</label>
                      <input
                        type="text"
                        value={blogDraft.category}
                        onChange={e => setBlogDraft({ ...blogDraft, category: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold uppercase text-slate-700">Featured Image</label>
                      <input
                        type="text"
                        placeholder="/images/remote/photo-xxxx.jpg or https://..."
                        value={blogDraft.image}
                        onChange={e => setBlogDraft({ ...blogDraft, image: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    {blogDraft.image && (
                      <div className="sm:col-span-2 flex items-center gap-3 bg-slate-50 rounded-2xl border border-slate-200 p-3">
                        <img
                          src={blogDraft.image}
                          alt="Featured image preview"
                          className="w-24 h-16 rounded-xl object-cover border border-slate-200"
                          onError={e => { (e.target as HTMLImageElement).style.opacity = '0.2'; }}
                        />
                        <div className="text-[11px] text-slate-500 font-medium">
                          <span className="block font-bold text-slate-700">Current image</span>
                          Pick from the gallery below, or paste an image URL above.
                        </div>
                      </div>
                    )}
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1.5">Or choose from gallery</label>
                      <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
                        {[ 'photo-1588776814546-1ffcf47267a5', 'photo-1598256989800-fe5f95da9787', 'photo-1594708767771-a7502209ff51', 'photo-1559839734-2b71ea197ec2', 'photo-1537368910025-700350fe46c7', 'photo-1606811841689-23dfddce3e95', 'photo-1579684385127-1ef15d508118', 'photo-1609840114035-3c981b782dfe', 'photo-1584466977773-e625c37cdd50', 'photo-1629909613654-28e377c37b09' ].map(key => {
                          const src = `/images/remote/${key}.jpg`;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setBlogDraft({ ...blogDraft, image: src })}
                              className={`rounded-xl overflow-hidden border-2 transition-all ${blogDraft.image === src ? 'border-blue-600 ring-2 ring-blue-500/30' : 'border-transparent hover:border-blue-300'}`}
                              title={key}
                            >
                              <img src={src} alt="" className="w-full h-14 object-cover" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-[11px] font-bold uppercase text-slate-700">Excerpt *</label>
                      <textarea
                        required
                        rows={2}
                        value={blogDraft.excerpt}
                        onChange={e => setBlogDraft({ ...blogDraft, excerpt: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-[11px] font-bold uppercase text-slate-700">Content *</label>
                      <textarea
                        required
                        rows={5}
                        value={blogDraft.content}
                        onChange={e => setBlogDraft({ ...blogDraft, content: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={blogDraft.isPublished}
                        onChange={e => setBlogDraft({ ...blogDraft, isPublished: e.target.checked })}
                        className="w-4 h-4 accent-blue-600"
                      />
                      Published
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={blogSaving}
                    className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md disabled:opacity-50"
                  >
                    {blogSaving ? 'Saving...' : blogDraft.id.startsWith('new-') ? 'Publish Article' : 'Save Changes'}
                  </button>
                </form>
              )}

              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="divide-y divide-slate-100">
                  {blogs.map(post => (
                    <div key={post.id} className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50">
                      <div className="flex items-center gap-3 min-w-0">
                        {post.image ? (
                          <img src={post.image} alt="" className="w-14 h-14 rounded-2xl object-cover border border-slate-200" />
                        ) : (
                          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <BookOpen className="w-5 h-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <h5 className="font-extrabold text-slate-900 text-sm truncate">{post.title}</h5>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{post.excerpt}</p>
                          <div className="flex items-center gap-2 mt-1 text-[10px] font-bold text-slate-400">
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{post.category}</span>
                            <span>{post.publishedAt}</span>
                            <span>· {post.views} views</span>
                            <span>· {post.readingTime}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => setBlogDraft({ ...post })}
                          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleToggleBlogPublish(post)}
                          className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase ${
                            post.isPublished
                              ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                              : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                          }`}
                        >
                          {post.isPublished ? 'Published' : 'Draft'}
                        </button>
                        <button
                          onClick={() => handleDeleteBlog(post)}
                          className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {blogs.length === 0 && (
                    <div className="p-12 text-center text-xs font-semibold text-slate-400">
                      No blog articles yet. Click "New Article" to create your first post.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB: CLINIC SETTINGS */}
          {activeTab === 'settings' && settingsForm && (
            <div className="space-y-4 animate-in fade-in">
              <div>
                <h3 className="text-lg font-black text-slate-900">Clinic Settings</h3>
                <p className="text-xs text-slate-500 font-medium">
                  Manage clinic identity, business hours, and scheduling defaults.
                </p>
              </div>

              {settingsMsg && (
                <div className={`p-3 rounded-2xl text-xs font-semibold flex items-center gap-2 ${
                  settingsMsg.type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-700'
                }`}>
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{settingsMsg.text}</span>
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold uppercase text-slate-700">Clinic Name</label>
                    <input
                      type="text"
                      value={settingsForm.clinicName}
                      onChange={e => setSettingsForm({ ...settingsForm, clinicName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold uppercase text-slate-700">Tagline</label>
                    <input
                      type="text"
                      value={settingsForm.tagline}
                      onChange={e => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold uppercase text-slate-700">Phone</label>
                    <input
                      type="text"
                      value={settingsForm.phone}
                      onChange={e => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold uppercase text-slate-700">Email</label>
                    <input
                      type="email"
                      value={settingsForm.email}
                      onChange={e => setSettingsForm({ ...settingsForm, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold uppercase text-slate-700">Address</label>
                    <input
                      type="text"
                      value={settingsForm.address}
                      onChange={e => setSettingsForm({ ...settingsForm, address: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold uppercase text-slate-700">City, State, Zip</label>
                    <input
                      type="text"
                      value={settingsForm.cityStateZip}
                      onChange={e => setSettingsForm({ ...settingsForm, cityStateZip: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-bold uppercase text-slate-700 mb-3">Business Hours</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-500">Weekdays</label>
                      <input
                        type="text"
                        value={settingsForm.businessHours.weekdays}
                        onChange={e => setSettingsForm({
                          ...settingsForm,
                          businessHours: { ...settingsForm.businessHours, weekdays: e.target.value },
                        })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-500">Saturday</label>
                      <input
                        type="text"
                        value={settingsForm.businessHours.saturday}
                        onChange={e => setSettingsForm({
                          ...settingsForm,
                          businessHours: { ...settingsForm.businessHours, saturday: e.target.value },
                        })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-slate-500">Sunday</label>
                      <input
                        type="text"
                        value={settingsForm.businessHours.sunday}
                        onChange={e => setSettingsForm({
                          ...settingsForm,
                          businessHours: { ...settingsForm.businessHours, sunday: e.target.value },
                        })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row gap-6">
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold uppercase text-slate-700">Default Slot Duration (min)</label>
                    <input
                      type="number"
                      value={settingsForm.defaultSlotDuration}
                      onChange={e => setSettingsForm({ ...settingsForm, defaultSlotDuration: Number(e.target.value) })}
                      className="w-32 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                    />
                  </div>
                  <div className="space-y-2 pt-1">
                    <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={settingsForm.allowOnlineCancellation}
                        onChange={e => setSettingsForm({ ...settingsForm, allowOnlineCancellation: e.target.checked })}
                        className="w-4 h-4 accent-blue-600"
                      />
                      Allow Online Cancellation
                    </label>
                    <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={settingsForm.autoConfirmAppointments}
                        onChange={e => setSettingsForm({ ...settingsForm, autoConfirmAppointments: e.target.checked })}
                        className="w-4 h-4 accent-blue-600"
                      />
                      Auto-Confirm Appointments
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-end pt-4 border-t border-slate-100">
                  <button
                    type="submit"
                    disabled={settingsSaving}
                    className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md flex items-center gap-2 disabled:opacity-50"
                  >
                    <Save className="w-4 h-4" />
                    {settingsSaving ? 'Saving...' : 'Save Settings'}
                  </button>
                </div>
              </form>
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
