import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LocaleProvider, useI18n } from './i18n';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ServicesSection } from './components/ServicesSection';
import { DoctorsSection } from './components/DoctorsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactBannerSection } from './components/ContactBannerSection';
import { BlogPreviewSection } from './components/BlogPreviewSection';
import { Footer } from './components/Footer';

import { AppointmentModal } from './components/AppointmentModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { AuthModal } from './components/AuthModal';
import { PageLoader } from './components/PageLoader';
import { AdminDashboard } from './admin/AdminDashboard';
import { PatientPortalPage } from './pages/PatientPortalPage';

import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyTermsPage } from './pages/PrivacyTermsPage';

import { DentalService, Doctor, Testimonial, UserRole } from './types';
import {
  initialServices,
  initialDoctors,
  initialTestimonials,
} from './data/mockData';
import { Sparkles, Shield, Lock } from 'lucide-react';

function AppContent() {
  const { user, isAuthenticated, isPatient, isAdminOrStaff } = useAuth();
  const { t } = useI18n();

  const [activeView, setActiveView] = useState<string>('home');

  // Modals state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup' | 'forgot' | 'activate'>('login');
  const [invitationToken, setInvitationToken] = useState<string>('');

  const [bookingDoctorId, setBookingDoctorId] = useState<string | undefined>();
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>();
  const [bookingDate, setBookingDate] = useState<string | undefined>();
  const [bookingTime, setBookingTime] = useState<string | undefined>();
  const [pageReady, setPageReady] = useState(false);

  // Data loaded from server (seeded with the same demo data the API serves so
  // the homepage sections always have content even if a fetch fails)
  const [services, setServices] = useState<DentalService[]>(initialServices);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    // Check URL parameters for activation token (e.g. ?token=inv_xxx)
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    if (token) {
      setInvitationToken(token);
      setAuthModalTab('activate');
      setIsAuthModalOpen(true);
    }

    Promise.all([
      fetch('/api/services').then(r => r.json()),
      fetch('/api/doctors').then(r => r.json()),
      fetch('/api/testimonials').then(r => r.json()),
    ])
      .then(([srvs, docs, tstms]) => {
        if (Array.isArray(srvs)) setServices(srvs as DentalService[]);
        if (Array.isArray(docs)) setDoctors(docs as Doctor[]);
        if (Array.isArray(tstms)) setTestimonials(tstms as Testimonial[]);
      })
      .catch(err => console.error('Data fetch error:', err))
      .finally(() => setLoadingData(false));
  }, []);

  const handleOpenBooking = (
    docIdOrPrefill?: string | { doctorId?: string; serviceId?: string; date?: string; time?: string },
    srvId?: string,
  ) => {
    if (docIdOrPrefill && typeof docIdOrPrefill === 'object') {
      setBookingDoctorId(docIdOrPrefill.doctorId);
      setBookingServiceId(docIdOrPrefill.serviceId);
      setBookingDate(docIdOrPrefill.date);
      setBookingTime(docIdOrPrefill.time);
    } else {
      setBookingDoctorId(typeof docIdOrPrefill === 'string' ? docIdOrPrefill : undefined);
      setBookingServiceId(srvId);
      setBookingDate(undefined);
      setBookingTime(undefined);
    }
    setIsBookingOpen(true);
  };

  const handleOpenAuthModal = (tab: 'login' | 'signup' | 'forgot' | 'activate' = 'login') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  const navigateTo = (view: string) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If activeView is 'admin', render Admin Workspace with RBAC check
  if (activeView === 'admin') {
    if (!isAuthenticated) {
      return (
        <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 rounded-3xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-blue-400" />
          </div>
          <h2 className="text-2xl font-black mb-2">{t('auth.staffRequired')}</h2>
          <p className="text-slate-400 max-w-md text-sm mb-6 font-medium">
            Administrative workspace requires staff authentication. Administrative accounts are provisioned exclusively by trusted administrators via invitation.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setActiveView('home')}
              className="px-6 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider"
            >
              {t('auth.backHome')}
            </button>
            <button
              onClick={() => handleOpenAuthModal('login')}
              className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider"
            >
              {t('auth.staffSignIn')}
            </button>
          </div>
          <AuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
            initialTab={authModalTab}
            invitationToken={invitationToken}
          />
        </div>
      );
    }

    return (
      <AdminDashboard
        userRole={user?.role || 'staff'}
        onRoleChange={() => {}}
        onBackToClinic={() => setActiveView('home')}
      />
    );
  }

  // If activeView is 'account' or 'my-appointments', render Patient Portal
  if (activeView === 'account' || activeView === 'my-appointments') {
    if (!isAuthenticated) {
      return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 rounded-3xl bg-blue-50 border border-blue-200 flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">{t('auth.portalRequired')}</h2>
          <p className="text-slate-500 max-w-md text-sm mb-6 font-medium">
            Please log in to your patient account to view your medical history, manage appointments, and access digital records.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setActiveView('home')}
              className="px-6 py-2.5 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs uppercase tracking-wider"
            >
              {t('auth.backHome')}
            </button>
            <button
              onClick={() => handleOpenAuthModal('login')}
              className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider"
            >
              {t('auth.patientSignIn')}
            </button>
          </div>
          <AuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
            initialTab={authModalTab}
            invitationToken={invitationToken}
          />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
        <Navbar
          activeView={activeView}
          onNavigate={navigateTo}
          onOpenBooking={() => handleOpenBooking()}
          onOpenAiAssistant={() => setIsAiOpen(true)}
          onOpenAuthModal={handleOpenAuthModal}
          ready={pageReady}
        />
        <main className="flex-1 pt-12">
          <PatientPortalPage
            doctors={doctors}
            services={services}
            onOpenBooking={handleOpenBooking}
          />
        </main>
        <Footer
          onNavigate={navigateTo}
          onOpenBooking={() => handleOpenBooking()}
        />
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          initialTab={authModalTab}
          invitationToken={invitationToken}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col selection:bg-blue-500 selection:text-white">
      {!pageReady && <PageLoader onDone={() => setPageReady(true)} dataReady={!loadingData} />}
      {/* Floating Navigation Bar */}
      <Navbar
        activeView={activeView}
        onNavigate={navigateTo}
        onOpenBooking={() => handleOpenBooking()}
        onOpenAiAssistant={() => setIsAiOpen(true)}
        onOpenAuthModal={handleOpenAuthModal}
        ready={pageReady}
      />

      {/* Main Page View Router */}
      <main className="flex-1 pt-20">
        
        {/* VIEW: HOME PAGE */}
        {activeView === 'home' && (
          <>
            <HeroSection
              doctors={doctors}
              services={services}
              onOpenBooking={handleOpenBooking}
              onOpenAiAssistant={() => setIsAiOpen(true)}
              active={pageReady}
            />

            <ServicesSection
              services={services}
              onSelectService={srv => handleOpenBooking(undefined, srv.id)}
              onViewAllServices={() => navigateTo('services')}
              onBookService={srvId => handleOpenBooking(undefined, srvId)}
            />

            <WhyChooseSection
              onLearnMoreAbout={() => setActiveView('about')}
            />
            <DoctorsSection
              doctors={doctors}
              onBookDoctor={docId => handleOpenBooking(docId, undefined)}
              onViewAllDoctors={() => navigateTo('doctors')}
            />

            <ExperienceSection />

            <BeforeAfterSection />

            <TestimonialsSection testimonials={testimonials} />

            <ContactBannerSection
              onBookAppointment={() => handleOpenBooking()}
            />

            <BlogPreviewSection onViewAll={() => navigateTo('blog')} />

            <FaqSection />
          </>
        )}

        {/* VIEW: ABOUT PAGE */}
        {activeView === 'about' && (
          <AboutPage onOpenBooking={() => handleOpenBooking()} />
        )}

        {/* VIEW: SERVICES PAGE */}
        {activeView === 'services' && (
          <ServicesPage
            services={services}
            onBookService={srvId => handleOpenBooking(undefined, srvId)}
          />
        )}

        {/* VIEW: DOCTORS PAGE */}
        {activeView === 'doctors' && (
          <DoctorsPage
            doctors={doctors}
            onBookDoctor={docId => handleOpenBooking(docId, undefined)}
          />
        )}

        {/* VIEW: BLOG PAGE */}
        {activeView === 'blog' && <BlogPage />}

        {/* VIEW: CONTACT PAGE */}
        {activeView === 'contact' && <ContactPage />}

        {/* VIEW: PRIVACY / TERMS PAGE */}
        {activeView === 'privacy-terms' && <PrivacyTermsPage />}

      </main>

      {/* Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Floating AI Triage Widget Button (Fixed Bottom-Right) */}
      <button
        id="floating-ai-triage-btn"
        onClick={() => setIsAiOpen(true)}
        className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-bold text-xs shadow-2xl shadow-blue-500/30 border border-white/20 flex items-center gap-2 hover:scale-105 transition-all group"
      >
        <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5 text-white" />
        </div>
        <span>{t('ai.floating')}</span>
      </button>

      {/* Online Booking Modal */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        doctors={doctors}
        services={services}
        initialDoctorId={bookingDoctorId}
        initialServiceId={bookingServiceId}
        initialDate={bookingDate}
        initialTime={bookingTime}
      />

      {/* Gemini AI Triage Modal */}
      <AiAssistantModal
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        onBookService={serviceTitle => {
          const matched = services.find(
            s => s.title.toLowerCase().includes((serviceTitle || '').toLowerCase())
          );
          handleOpenBooking(undefined, matched?.id);
        }}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialTab={authModalTab}
        invitationToken={invitationToken}
      />

    </div>
  );
}

export function App() {
  return (
    <LocaleProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LocaleProvider>
  );
}

export default App;

