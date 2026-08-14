import React from 'react';
import { useI18n } from '../i18n';

export const PrivacyTermsPage: React.FC = () => {
  const { t } = useI18n();

  return (
    <div id="privacy-terms-page" className="py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 text-xs sm:text-sm leading-relaxed">
      
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t('privacy.heading')}</h1>
        <p className="text-xs text-slate-400 mt-1">{t('privacy.effective')}</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">{t('privacy.s1')}</h2>
        <p>
          {t('privacy.s1c')}
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">{t('privacy.s2')}</h2>
        <p>
          {t('privacy.s2c')}
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">{t('privacy.s3')}</h2>
        <p>
          {t('privacy.s3c')}
        </p>
      </div>

    </div>
  );
};