import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal, Stagger, StaggerItem } from './motion';

export const FaqSection: React.FC = () => {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      q: t('faq.1.q'),
      a: t('faq.1.a'),
    },
    {
      q: t('faq.2.q'),
      a: t('faq.2.a'),
    },
    {
      q: t('faq.3.q'),
      a: t('faq.3.a'),
    },
    {
      q: t('faq.4.q'),
      a: t('faq.4.a'),
    },
    {
      q: t('faq.5.q'),
      a: t('faq.5.a'),
    },
  ];

  const filteredFaqs = faqs.filter(
    f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq-section" className="bg-white relative py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Heading Column */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <Reveal>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
                {t('faq.eyebrow')}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-sans leading-tight whitespace-pre-line">
                {t('faq.title')}
              </h2>
            </div>
            </Reveal>

            <Reveal delay={0.1}>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-md">
              {t('faq.description')}
            </p>
            </Reveal>

            {/* Search Input */}
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t('faq.search')}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            <div className="pt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span>{t('faq.help')}</span>
            </div>
          </div>

          {/* Right Accordion Column */}
          <Stagger className="lg:col-span-7 space-y-3" gap={0.06}>
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <StaggerItem key={idx}>
                <div
                  className={`border rounded-2xl transition-colors overflow-hidden ${
                    isOpen
                      ? 'bg-slate-50/80 border-blue-200 shadow-xs'
                      : 'bg-white border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:text-blue-600 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      className={`p-1 rounded-full shrink-0 ${isOpen ? 'bg-blue-100 text-blue-600' : 'text-slate-400'}`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                </StaggerItem>
              );
            })}
          </Stagger>

        </div>

      </div>
    </section>
  );
};

