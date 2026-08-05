import React, { useState, useEffect } from 'react';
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
import { Footer } from './components/Footer';

import { AppointmentModal } from './components/AppointmentModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { AdminDashboard } from './admin/AdminDashboard';

import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyTermsPage } from './pages/PrivacyTermsPage';
import { MyAppointmentsPage } from './pages/MyAppointmentsPage';

import { DentalService, Doctor, Testimonial, UserRole } from './types';
import { Sparkles } from 'lucide-react';

export function App() {
  const [activeView, setActiveView] = useState<string>('home');
  const [userRole, setUserRole] = useState<UserRole>('patient');

  // Modals state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);

  const [bookingDoctorId, setBookingDoctorId] = useState<string | undefined>();
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>();

  // Data loaded from server
  const [services, setServices] = useState<DentalService[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/services').then(r => r.json()),
      fetch('/api/doctors').then(r => r.json()),
      fetch('/api/testimonials').then(r => r.json()),
    ])
      .then(([srvs, docs, tstms]) => {
        setServices(srvs);
        setDoctors(docs);
        setTestimonials(tstms);
      })
      .catch(err => console.error('Data fetch error:', err))
      .finally(() => setLoadingData(false));
  }, []);

  const handleOpenBooking = (docId?: string, srvId?: string) => {
    setBookingDoctorId(docId);
    setBookingServiceId(srvId);
    setIsBookingOpen(true);
  };

  // If activeView is 'admin', render the full Admin Workspace
  if (activeView === 'admin') {
    return (
      <AdminDashboard
        userRole={userRole}
        onRoleChange={setUserRole}
        onBackToClinic={() => setActiveView('home')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col selection:bg-blue-500 selection:text-white">
      
      {/* Floating Navigation Bar */}
      <Navbar
        activeView={activeView}
        onNavigate={setActiveView}
        onOpenBooking={() => handleOpenBooking()}
        userRole={userRole}
        onRoleChange={setUserRole}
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
            />

            <WhyChooseSection
              onLearnMoreAbout={() => setActiveView('about')}
            />

            <ServicesSection
              services={services}
              onSelectService={srv => handleOpenBooking(undefined, srv.id)}
              onViewAllServices={() => setActiveView('services')}
              onBookService={srvId => handleOpenBooking(undefined, srvId)}
            />

            <DoctorsSection
              doctors={doctors}
              onBookDoctor={docId => handleOpenBooking(docId, undefined)}
              onViewAllDoctors={() => setActiveView('doctors')}
            />

            <ExperienceSection />

            <BeforeAfterSection />

            <TestimonialsSection testimonials={testimonials} />

            <FaqSection />

            <ContactBannerSection
              onBookAppointment={() => handleOpenBooking()}
            />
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

        {/* VIEW: MY APPOINTMENTS PAGE */}
        {activeView === 'my-appointments' && (
          <MyAppointmentsPage
            doctors={doctors}
            services={services}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {/* VIEW: PRIVACY / TERMS PAGE */}
        {activeView === 'privacy-terms' && <PrivacyTermsPage />}

      </main>

      {/* Footer */}
      <Footer
        onNavigate={setActiveView}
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
        <span>AI Symptom Triage</span>
      </button>

      {/* Online Booking Modal */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        doctors={doctors}
        services={services}
        initialDoctorId={bookingDoctorId}
        initialServiceId={bookingServiceId}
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

    </div>
  );
}

export default App;
