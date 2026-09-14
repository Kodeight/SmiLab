import React, { useState } from 'react';
import { Sparkles, X, AlertTriangle, CheckCircle, Clock, Calendar, Shield, ArrowRight } from 'lucide-react';
import { AiSymptomResult } from '../types';
import { useI18n } from '../i18n';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookService: (serviceTitle?: string) => void;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  onBookService,
}) => {
  const [symptomText, setSymptomText] = useState('');
  const [duration, setDuration] = useState('1-3 days');
  const [painLevel, setPainLevel] = useState<number>(3);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiSymptomResult | null>(null);
  const [notice, setNotice] = useState<{ kind: 'refusal' | 'info'; text: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { t, locale } = useI18n();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptomText.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setNotice(null);

    try {
      const res = await fetch('/api/ai/symptom-checker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: symptomText,
          duration,
          painLevel,
          lang: locale,
        }),
      });

      if (!res.ok) {
        throw new Error(res.status === 500 ? 'Server error. Please try again shortly.' : 'Server request failed.');
      }

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error('Server error. Please try again shortly.');
      }
      // Server-side domain guard verdicts: refusal / redirect / clarification
      // carry ZERO clinical fields and are rendered as-is, never triaged.
      if (data.refusal) {
        setNotice({ kind: 'refusal', text: data.refusal });
      } else if (data.redirect) {
        setNotice({ kind: 'info', text: data.redirect });
      } else if (data.question) {
        setNotice({ kind: 'info', text: data.question });
      } else {
        setResult(data);
      }
    } catch (err: any) {
      setError(err?.message || 'Could not perform AI symptom triage. Please try again or book directly.');
    } finally {
      setLoading(false);
    }
  };

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case 'Emergency':
      case 'High':
        return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'Medium':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      default:
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-lg animate-in fade-in">
      <div className="apple-material-3 rounded-[28px] max-w-2xl w-full p-6 sm:p-8 relative space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-900 text-lg">{t('ai.title')}</h3>
          </div>
        </div>

        {!result && !notice ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                {t('ai.placeholder')}
              </label>
              <textarea
                rows={3}
                required
                value={symptomText}
                onChange={e => setSymptomText(e.target.value)}
                placeholder={t('ai.placeholder')}
                className="w-full bg-white/60 border border-slate-200 rounded-2xl p-3.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Duration:
                </label>
                <select
                  value={duration}
                  onChange={e => setDuration(e.target.value)}
                  className="w-full bg-white/60 border border-slate-200 rounded-2xl p-3 text-xs font-medium text-slate-800"
                >
                  <option value="Just started today">Just started today</option>
                  <option value="1-3 days">1-3 days</option>
                  <option value="1-2 weeks">1-2 weeks</option>
                  <option value="Over a month">Over a month</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Pain Level (1-10): <span className="text-blue-600 font-bold">{painLevel}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={painLevel}
                  onChange={e => setPainLevel(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer mt-2"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="apple-btn-primary min-h-12 w-full text-xs inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>{t('ai.thinking')}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{t('ai.title')}</span>
                </>
              )}
            </button>
          </form>
        ) : notice ? (
          <div className="space-y-4 animate-in fade-in">
            <div className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed ${notice.kind === 'refusal' ? 'bg-slate-50 border-slate-200 text-slate-700' : 'bg-blue-50/70 border-blue-100 text-blue-900'}`}>
              <p>{notice.text}</p>
            </div>
            <button
              onClick={() => {
                setNotice(null);
                setSymptomText('');
              }}
              className="px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
            >
              Start Over
            </button>
          </div>
        ) : result ? (
          <div className="space-y-5 animate-in fade-in max-h-[52vh] overflow-y-auto pr-1">
            
            {/* Urgency Pill */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-400">Triage Assessment</span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getUrgencyBadge(result.urgency)}`}>
                {result.urgency} Urgency
              </span>
            </div>

            {/* AI Summary */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Clinical Summary</h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{result.summary}</p>
            </div>

            {/* Recommended Services & Causes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-2">
                <h5 className="font-bold text-blue-900 text-xs">Recommended Services</h5>
                <ul className="space-y-1 text-xs text-blue-800">
                  {result.recommendedServices?.map((s, idx) => (
                    <li key={idx} className="flex items-center gap-1.5 font-medium">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <h5 className="font-bold text-slate-900 text-xs">Possible Causes</h5>
                <ul className="space-y-1 text-xs text-slate-600">
                  {result.possibleCauses?.map((c, idx) => (
                    <li key={idx}>• {c}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* At Home Care Tips */}
            <div className="space-y-2">
              <h5 className="font-bold text-slate-900 text-xs">Recommended At-Home Care</h5>
              <div className="space-y-1 text-xs text-slate-600">
                {result.homeCareTips?.map((tip, idx) => (
                  <p key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    ✓ {tip}
                  </p>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-slate-400 italic bg-amber-50/50 p-2.5 rounded-xl border border-amber-100">
              ⚠️ {result.disclaimer}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                onClick={() => setResult(null)}
                className="px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Start Over
              </button>

              <button
                onClick={() => {
                  onClose();
                  onBookService(result.recommendedServices?.[0]);
                }}
                className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Priority Appointment</span>
              </button>
            </div>

          </div>
        ) : null}

      </div>
    </div>
  );
};
