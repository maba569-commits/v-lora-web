import React, { useState } from 'react';
import { X, Lock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { t } = useLanguage();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setLoggedInUser(email.split('@')[0] || t.account.defaultClient);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#39251f]/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#fffcf7] max-w-md w-full border border-[#c5a36a]/40 shadow-2xl relative p-6 sm:p-8">
        
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#39251f]/60 hover:text-[#541b2a] transition-colors"
          aria-label={t.account.closeAria}
        >
          <X className="w-5 h-5" />
        </button>

        {loggedInUser ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#541b2a] text-[#c5a36a] flex items-center justify-center mx-auto border-2 border-[#c5a36a]">
              <CheckCircle2 className="w-8 h-8 text-[#fffcf7]" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#39251f]">
              {t.account.loggedInTitle}
            </h3>
            <p className="text-xs text-[#39251f]/75 leading-relaxed">
              {t.account.loggedInDesc1} <strong>{loggedInUser}</strong>. {t.account.loggedInDesc2}
            </p>
            <button
              type="button"
              onClick={() => {
                setLoggedInUser(null);
                onClose();
              }}
              className="mt-2 px-6 py-2.5 bg-[#541b2a] text-[#fffcf7] text-xs font-semibold tracking-widest uppercase hover:bg-[#39251f] transition-colors cursor-pointer"
            >
              {t.account.logoutBtn}
            </button>
          </div>
        ) : (
          <div>
            <div className="text-center mb-6">
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#c5a36a] font-bold block mb-1">
                {t.account.clubLabel}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#39251f]">
                {isRegister ? t.account.createTitle : t.account.loginTitle}
              </h3>
              <p className="text-xs text-[#39251f]/70 mt-1 font-light">
                {t.account.subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#39251f] mb-1">
                  {t.account.emailLabel}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c5a36a]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.account.emailPlaceholder}
                    className="w-full pl-10 pr-3 py-2.5 bg-[#f5efe6]/60 border border-[#c5a36a]/30 text-xs text-[#39251f] focus:outline-none focus:border-[#541b2a]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#39251f] mb-1">
                  {t.account.passwordLabel}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c5a36a]" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-3 py-2.5 bg-[#f5efe6]/60 border border-[#c5a36a]/30 text-xs text-[#39251f] focus:outline-none focus:border-[#541b2a]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#541b2a] hover:bg-[#39251f] text-[#fffcf7] text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md mt-2"
              >
                <span>{isRegister ? t.account.createBtn : t.account.loginBtn}</span>
                <ArrowRight className="w-4 h-4 text-[#c5a36a]" />
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-[#f5efe6] text-center text-xs text-[#39251f]/70">
              {isRegister ? (
                <span>
                  {t.account.alreadyMember}{' '}
                  <button
                    type="button"
                    onClick={() => setIsRegister(false)}
                    className="text-[#541b2a] font-bold underline cursor-pointer"
                  >
                    {t.account.signInLink}
                  </button>
                </span>
              ) : (
                <span>
                  {t.account.notMember}{' '}
                  <button
                    type="button"
                    onClick={() => setIsRegister(true)}
                    className="text-[#541b2a] font-bold underline cursor-pointer"
                  >
                    {t.account.registerLink}
                  </button>
                </span>
              )}
            </div>

            <div className="mt-4 p-2.5 bg-[#f5efe6] border border-[#c5a36a]/20 text-[10px] text-[#39251f]/60 text-center">
              {t.account.academicNote}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
