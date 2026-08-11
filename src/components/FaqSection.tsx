import React, { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      q: 'How does online appointment booking work at SmiLab?',
      a: 'Booking is instant and simple. Choose your doctor, treatment, date, and preferred time slot. Our real-time engine confirms your slot immediately and sends automated calendar invites.',
    },
    {
      q: 'Is laser teeth whitening safe for sensitive enamel?',
      a: 'Yes! Our medical-grade whitening system uses ACP (Amorphous Calcium Phosphate) technology specifically engineered to protect enamel and eliminate sensitivity.',
    },
    {
      q: 'Do you accept dental insurance plans?',
      a: 'We accept major PPO insurance plans including Delta Dental, Cigna, MetLife, Aetna, and Guardian. Our team files all claims directly on your behalf.',
    },
    {
      q: 'What makes SmiLab different from traditional dental clinics?',
      a: 'SmiLab combines Apple-inspired design, zero-wait time scheduling, 3D intraoral guided technology, and painless laser dentistry in a tranquil, relaxing lounge.',
    },
    {
      q: 'Can I reschedule or cancel my appointment online?',
      a: 'Yes, you can modify or reschedule your booking up to 24 hours in advance through your patient portal link.',
    },
  ];

  const filteredFaqs = faqs.filter(
    f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq-section" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Heading Column */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
                FREQUENTLY ASKED QUESTIONS
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-sans leading-tight">
                Questions?<br />We have answers.
              </h2>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-md">
              Everything you need to know about our modern clinic, treatment procedures, insurance coverage, and zero-anxiety patient lounges.
            </p>

            {/* Search Input */}
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search keywords..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            <div className="pt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span>Need help? Contact our care desk 24/7</span>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-7 space-y-3">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-slate-50/80 border-blue-200 shadow-xs'
                      : 'bg-white border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:text-blue-600 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <div className={`p-1 rounded-full transition-transform duration-300 ${isOpen ? 'bg-blue-100 text-blue-600 rotate-180' : 'text-slate-400'}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3 animate-in fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

