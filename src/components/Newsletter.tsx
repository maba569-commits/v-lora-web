import React, { useState } from 'react';
import { Mail, CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xzerljqo';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { language, t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          form_type: 'Subscripció Newsletter VÉLORA',
          email: trimmedEmail,
          language,
          _subject: 'Nova subscripció al Club Privé VÉLORA',
        }),
      });

      if (!response.ok) {
        throw new Error('Formspree request failed');
      }

      setIsSubscribed(true);
    } catch {
      setErrorMessage(t.newsletter.errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-[#541b2a] text-[#fffcf7] relative overflow-hidden">
      {/* Elegant animal print pattern background overlay */}
      <div className="absolute inset-0 opacity-15 velora-leopard-accent pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#c5a36a] block mb-3">
          {t.newsletter.kicker}
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          {t.newsletter.title}
        </h2>

        <p className="text-sm sm:text-base text-[#fffcf7]/80 font-light max-w-xl mx-auto mb-8 leading-relaxed">
          {t.newsletter.subtitle}
        </p>

        {isSubscribed ? (
          <div className="max-w-md mx-auto p-6 bg-[#39251f]/90 border border-[#c5a36a]/60 shadow-xl flex flex-col items-center animate-in zoom-in-95 duration-200">
            <CheckCircle2 className="w-10 h-10 text-[#c5a36a] mb-2" />
            <h4 className="font-serif text-xl font-bold text-[#fffcf7]">
              {t.newsletter.successTitle}
            </h4>
            <p className="text-xs text-[#fffcf7]/80 mt-1">
              {t.newsletter.successMsgBefore} <strong>{email}</strong>. {t.newsletter.successMsgAfter}{' '}
              <span className="text-[#c5a36a] font-mono font-bold">VELORA10</span>.
            </p>
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c5a36a]" />
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder={t.newsletter.placeholder}
                  className="w-full pl-11 pr-4 py-3.5 bg-[#fffcf7]/10 border border-[#c5a36a]/40 text-xs text-[#fffcf7] placeholder-[#fffcf7]/50 focus:outline-none focus:border-[#c5a36a] focus:bg-[#fffcf7]/15 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3.5 bg-[#c5a36a] hover:bg-[#d8be92] text-[#39251f] text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? t.newsletter.submittingBtn : t.newsletter.submitBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {errorMessage && (
              <div className="mt-3 p-3 bg-[#39251f]/90 border border-red-400/50 text-red-200 text-xs flex items-center justify-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>
        )}

        <span className="block text-[11px] text-[#fffcf7]/50 mt-4">
          {t.newsletter.disclaimer}
        </span>

      </div>
    </section>
  );
};
