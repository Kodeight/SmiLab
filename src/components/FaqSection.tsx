import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      q: 'How does online appointment booking work at SmiLab?',
      a: 'Booking is instant and effortless! Choose your preferred doctor, treatment service, date, and time slot. Our real-time engine automatically verifies availability, confirms your slot, and sends email/SMS notifications.',
    },
    {
      q: 'Is laser teeth whitening safe for sensitive enamel?',
      a: 'Yes! Our Philips Zoom laser whitening system uses medical-grade ACP (Amorphous Calcium Phosphate) technology engineered specifically to protect enamel and eliminate sensitivity.',
    },
    {
      q: 'Do you accept dental insurance plans?',
      a: 'We accept major PPO insurance plans including Delta Dental, Cigna, MetLife, Aetna, and Guardian. Our team files claims directly on your behalf for hassle-free reimbursement.',
    },
    {
      q: 'What makes SmiLab different from traditional dental clinics?',
      a: 'SmiLab combines Apple-inspired sleek design, zero-wait time scheduling, 3D intraoral guided technology, and laser dentistry in a serene, stress-free environment.',
    },
    {
      q: 'Can I reschedule or cancel my appointment online?',
      a: 'Absolutely! You can modify or cancel your booking up to 24 hours in advance directly through your patient portal link or by calling our desk.',
    },
  ];

  const filteredFaqs = faqs.filter(
    f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq-section" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans mb-3">
            Got Questions? We Have Answers.
          </h2>
          <p className="text-slate-600 text-sm">
            Everything you need to know about our modern clinic, treatment options, and insurance.
          </p>

          {/* Search Bar */}
          <div className="mt-6 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search FAQ keywords..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl pl-11 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-slate-200/80 rounded-2xl bg-white overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:text-blue-600 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-in fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
