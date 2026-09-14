import React, { useEffect, useRef, useState } from 'react';
import { Send, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useI18n } from '../i18n';

interface ChatMsg {
  role: 'user' | 'assistant';
  text: string;
  intent?: string;
}

/**
 * Staff-only operations chat. All domain enforcement happens server-side
 * (POST /api/ai/admin-assistant); this UI only renders authorized replies.
 */
export const AdminAiAssistant: React.FC = () => {
  const { t, locale } = useI18n();
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: 'assistant', text: t('ai.adminGreeting') }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  const send = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    setInput('');
    setError(null);
    const history = [...messages, { role: 'user' as const, text }].slice(-6).map(m => ({ role: m.role, text: m.text }));
    setMessages(prev => [...prev, { role: 'user', text }]);
    setLoading(true);
    try {
      const res = await fetch('/api/ai/admin-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, lang: locale, history }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed.');
      setMessages(prev => [...prev, { role: 'assistant', text: data.reply || '', intent: data.intent }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed.');
    } finally {
      setLoading(false);
    }
  };

  const suggestions = locale === 'fr'
    ? ["Rendez-vous de demain", 'Rendez-vous urgents', 'Rendez-vous annulés', 'Trier par urgence']
    : ['Tomorrow’s appointments', 'Urgent appointments', 'Cancelled appointments', 'Sort by urgency'];

  return (
    <div className="space-y-4 animate-in fade-in">
      <div>
        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-600" />
          {t('ai.adminTitle')}
        </h3>
        <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          {t('ai.adminHint')}
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col" style={{ minHeight: 420 }}>
        <div className="flex-1 space-y-3 p-5 overflow-y-auto" style={{ maxHeight: 480 }} aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                  m.role === 'user' ? 'bg-blue-600 text-white rounded-br-md' : 'bg-slate-100 text-slate-800 rounded-bl-md'
                }`}
              >
                {m.text}
                {m.intent && m.role === 'assistant' && (
                  <span className="mt-1.5 block text-[10px] font-bold uppercase tracking-wider opacity-60">{m.intent}</span>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-slate-100 rounded-2xl rounded-bl-md px-4 py-2.5 text-xs text-slate-500 font-semibold animate-pulse">
                {locale === 'fr' ? 'Réflexion...' : 'Thinking...'}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {error && (
          <div className="mx-5 mb-2 p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="px-5 pb-2 flex flex-wrap gap-2">
          {suggestions.map(s => (
            <button
              key={s}
              onClick={() => setInput(s)}
              className="px-3 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-bold transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        <form onSubmit={send} className="p-4 border-t border-slate-100 flex items-center gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={t('ai.adminPlaceholder')}
            maxLength={2000}
            className="flex-1 px-4 py-2.5 rounded-2xl border border-slate-200 text-xs font-medium focus:outline-none focus:border-blue-500 bg-white min-h-11"
            aria-label={t('ai.adminPlaceholder')}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-md disabled:opacity-50 min-h-11 min-w-11 grid place-items-center"
            aria-label="Send"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
