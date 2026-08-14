import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, Mail, User as UserIcon, Phone, ArrowRight, CheckCircle2, AlertCircle, KeyRound, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import motionPresets from '../config/motionPresets';
import { useI18n } from '../i18n';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'login' | 'signup' | 'forgot' | 'activate';
  onLoginSuccess?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'login',
  onLoginSuccess,
}) => {
  const { login, register, forgotPassword, activateInvitation } = useAuth();
  const { t } = useI18n();

  const [tab, setTab] = useState<'login' | 'signup' | 'forgot' | 'activate'>(initialTab);

  // Form States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regFirstName, setRegFirstName] = useState('');
  const [regLastName, setRegLastName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regTerms, setRegTerms] = useState(false);

  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitted, setForgotSubmitted] = useState(false);
  const [forgotMsg, setForgotMsg] = useState('');

  const [inviteToken, setInviteToken] = useState('');
  const [invitePassword, setInvitePassword] = useState('');

  // Status & Error States
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const resetMessages = () => {
    setError(null);
    setSuccess(null);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    if (!loginEmail || !loginPassword) {
      setError('Please enter both email and password.');
      return;
    }
    setSubmitting(true);
    const result = await login(loginEmail, loginPassword);
    setSubmitting(false);

    if (result.success) {
      setSuccess('Signed in successfully!');
      setTimeout(() => {
        onClose();
        if (onLoginSuccess) onLoginSuccess();
      }, 500);
    } else {
      setError(result.error || 'Invalid email or password.');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();

    if (!regFirstName || !regLastName || !regEmail || !regPhone || !regPassword) {
      setError('Please fill in all required fields.');
      return;
    }

    if (regPassword.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!regTerms) {
      setError('Please accept the Terms of Service & Privacy Policy.');
      return;
    }

    setSubmitting(true);
    const result = await register({
      firstName: regFirstName,
      lastName: regLastName,
      email: regEmail,
      phone: regPhone,
      password: regPassword,
      confirmPassword: regConfirmPassword,
      termsAccepted: regTerms,
    });
    setSubmitting(false);

    if (result.success) {
      setSuccess('Account created successfully! Welcome to SmiLab.');
      setTimeout(() => {
        onClose();
        if (onLoginSuccess) onLoginSuccess();
      }, 750);
    } else {
      setError(result.error || 'Failed to create account.');
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    if (!forgotEmail) {
      setError('Please enter your account email address.');
      return;
    }
    setSubmitting(true);
    const res = await forgotPassword(forgotEmail);
    setSubmitting(false);
    setForgotSubmitted(true);
    setForgotMsg(res.message);
  };

  const handleActivateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    if (!inviteToken || !invitePassword) {
      setError('Please enter both your invitation token and new password.');
      return;
    }
    setSubmitting(true);
    const res = await activateInvitation(inviteToken, invitePassword);
    setSubmitting(false);
    if (res.success) {
      setSuccess('Staff account activated successfully! Logging you in...');
      setTimeout(() => {
        onClose();
        if (onLoginSuccess) onLoginSuccess();
      }, 1000);
    } else {
      setError(res.error || 'Invalid or expired invitation token.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-lg">
      <motion.div
        {...motionPresets.materialize}
        className="apple-material-3 rounded-[28px] max-w-md w-full p-6 sm:p-8 relative space-y-5"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1.5">
          <img src="/smilab.png" alt="SmiLab" className="h-16 w-auto object-contain mx-auto mb-2" />
          <h3 className="text-xl font-black text-slate-900 tracking-tight">
            {tab === 'login' && t('auth.login')}
            {tab === 'signup' && t('auth.signup')}
            {tab === 'forgot' && t('auth.resetPassword')}
            {tab === 'activate' && t('auth.activateTitle')}
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            {tab === 'login' && 'Access your patient portal, appointments, and care history.'}
            {tab === 'signup' && 'Create your patient account for instant online appointment access.'}
            {tab === 'forgot' && 'Enter your email to receive secure password recovery instructions.'}
            {tab === 'activate' && 'Enter your staff invitation token to set up your staff credentials.'}
          </p>
        </div>

        {/* Tab Switching Bar */}
        <div className="flex bg-slate-100 p-1 rounded-2xl text-xs font-bold gap-1">
          <button
            onClick={() => { setTab('login'); resetMessages(); }}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'login'
                ? 'bg-white text-blue-600 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('auth.loginButton')}
          </button>
          <button
            onClick={() => { setTab('signup'); resetMessages(); }}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'signup'
                ? 'bg-white text-blue-600 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('auth.signupButton')}
          </button>
        </div>

        {/* Alert Error / Success Banners */}
        {error && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2.5 animate-in fade-in">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2.5 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{success}</span>
          </div>
        )}

        {/* TAB 1: LOG IN */}
        {tab === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t('auth.email')}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="email"
                  required
                  autoComplete="username"
                  placeholder="name@example.com"
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  {t('auth.password')}
                </label>
                <button
                  type="button"
                  onClick={() => { setTab('forgot'); resetMessages(); }}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  {t('auth.forgot')}
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="apple-btn-primary min-h-12 w-full text-xs inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {submitting ? 'Signing In...' : t('auth.loginButton')}
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-2 text-center border-t border-slate-100">
              <button
                type="button"
                onClick={() => { setTab('activate'); resetMessages(); }}
                className="text-xs text-slate-500 hover:text-blue-600 font-semibold"
              >
                Staff or Doctor? {t('auth.activateTitle')} →
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: PATIENT REGISTRATION */}
        {tab === 'signup' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-3.5 max-h-[60vh] overflow-y-auto pr-1">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  {t('auth.firstName')} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Emma"
                  value={regFirstName}
                  onChange={e => setRegFirstName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  {t('auth.lastName')} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Watson"
                  value={regLastName}
                  onChange={e => setRegLastName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                {t('auth.email')} *
              </label>
              <input
                type="email"
                required
                placeholder="emma.watson@example.com"
                value={regEmail}
                onChange={e => setRegEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                {t('auth.phone')} *
              </label>
              <input
                type="tel"
                required
                placeholder="(555) 234-5678"
                value={regPhone}
                onChange={e => setRegPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  {t('auth.password')} *
                </label>
                <input
                  type="password"
                  required
                  placeholder="Min 8 characters"
                  value={regPassword}
                  onChange={e => setRegPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  {t('auth.confirmPassword')} *
                </label>
                <input
                  type="password"
                  required
                  placeholder="Repeat password"
                  value={regConfirmPassword}
                  onChange={e => setRegConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <label className="flex items-start gap-2 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={regTerms}
                onChange={e => setRegTerms(e.target.checked)}
                className="mt-0.5 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
              />
              <span className="text-[11px] text-slate-600 font-medium leading-snug">
                I agree to SmiLab's Terms of Service and Patient Privacy Policy.
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="apple-btn-primary min-h-12 w-full text-xs inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {submitting ? 'Creating...' : t('auth.signupButton')}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* TAB 3: FORGOT PASSWORD */}
        {tab === 'forgot' && (
          <form onSubmit={handleForgotSubmit} className="space-y-4">
            {forgotSubmitted ? (
              <div className="space-y-3 text-center py-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="text-xs font-semibold text-slate-700">{forgotMsg}</p>
                <button
                  type="button"
                  onClick={() => { setTab('login'); resetMessages(); setForgotSubmitted(false); }}
                  className="apple-btn-primary min-h-10 px-5 text-xs"
                >
                  {t('auth.loginButton')}
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    {t('auth.email')}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={forgotEmail}
                      onChange={e => setForgotEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="apple-btn-primary min-h-12 w-full text-xs inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {submitting ? 'Sending...' : t('auth.resetButton')}
                </button>

                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={() => { setTab('login'); resetMessages(); }}
                    className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
                  >
                    ← {t('auth.loginButton')}
                  </button>
                </div>
              </>
            )}
          </form>
        )}

        {/* TAB 4: ACTIVATE STAFF INVITATION */}
        {tab === 'activate' && (
          <form onSubmit={handleActivateSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Invitation Token / Code
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="e.g. inv_d8f2k9a1"
                  value={inviteToken}
                  onChange={e => setInviteToken(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t('auth.password')}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="password"
                  required
                  placeholder="Minimum 8 characters"
                  value={invitePassword}
                  onChange={e => setInvitePassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-semibold text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="apple-btn-primary min-h-12 w-full text-xs inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {submitting ? 'Activating...' : t('auth.activateButton')}
            </button>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => { setTab('login'); resetMessages(); }}
                className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
              >
                ← {t('auth.loginButton')}
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
