import React from 'react';

export const PrivacyTermsPage: React.FC = () => {
  return (
    <div id="privacy-terms-page" className="py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 text-xs sm:text-sm leading-relaxed">
      
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Privacy Policy & Terms of Service</h1>
        <p className="text-xs text-slate-400 mt-1">Effective Date: January 1, 2026 • SmiLab Dental Group</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">1. HIPAA & Patient Data Security</h2>
        <p>
          At SmiLab, protecting your protected health information (PHI) is our top priority. We adhere to all HIPAA regulations and employ 256-bit AES encryption for electronic health records (EHR) both in transit and at rest.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">2. Online Appointments & Scheduling</h2>
        <p>
          When booking an appointment via SmiLab, your phone number and email are used exclusively for appointment confirmation notices, calendar invites, and clinical reminders. We never share or sell patient data to third-party marketers.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">3. Cancellation Policy</h2>
        <p>
          We request a minimum 24-hour advance notice for appointment cancellations or rescheduling. Cancellations within 24 hours may incur a standard $50 re-booking fee.
        </p>
      </div>

    </div>
  );
};
