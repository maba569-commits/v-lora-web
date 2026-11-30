import React from 'react';
import { X, Shield, FileText, Cookie, AlertCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type LegalType = 'avis-legal' | 'privacitat' | 'cookies' | null;

interface LegalModalProps {
  type: LegalType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  const { t } = useLanguage();

  if (!type) return null;

  const contentMap = {
    'avis-legal': {
      title: t.legal.avisLegal.title,
      icon: <FileText className="w-5 h-5 text-[#c5a36a]" />,
      body: (
        <div className="space-y-4 text-xs text-[#39251f] leading-relaxed font-light">
          <div className="p-3 bg-[#f5efe6] border border-[#c5a36a]/40 text-[#541b2a] font-medium flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-[#541b2a] shrink-0 mt-0.5" />
            <span>
              <strong>{t.legal.avisLegal.bannerStrong}</strong> {t.legal.avisLegal.bannerText}
            </span>
          </div>
          <p>
            <strong>{t.legal.avisLegal.p1Title}</strong> {t.legal.avisLegal.p1Text}
          </p>
          <p>
            <strong>{t.legal.avisLegal.p2Title}</strong> {t.legal.avisLegal.p2Text}
          </p>
          <p>
            <strong>{t.legal.avisLegal.p3Title}</strong> {t.legal.avisLegal.p3Text}
          </p>
        </div>
      )
    },
    'privacitat': {
      title: t.legal.privacitat.title,
      icon: <Shield className="w-5 h-5 text-[#c5a36a]" />,
      body: (
        <div className="space-y-4 text-xs text-[#39251f] leading-relaxed font-light">
          <p>{t.legal.privacitat.p1}</p>
          <p>
            <strong>{t.legal.privacitat.p2Title}</strong> {t.legal.privacitat.p2Text}
          </p>
          <p>
            <strong>{t.legal.privacitat.p3Title}</strong> {t.legal.privacitat.p3Text}
          </p>
          <p>
            <strong>{t.legal.privacitat.p4Title}</strong> {t.legal.privacitat.p4Text}
          </p>
        </div>
      )
    },
    'cookies': {
      title: t.legal.cookies.title,
      icon: <Cookie className="w-5 h-5 text-[#c5a36a]" />,
      body: (
        <div className="space-y-4 text-xs text-[#39251f] leading-relaxed font-light">
          <p>{t.legal.cookies.p1}</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>{t.legal.cookies.li1Title}</strong> {t.legal.cookies.li1Text}
            </li>
            <li>
              <strong>{t.legal.cookies.li2Title}</strong> {t.legal.cookies.li2Text}
            </li>
          </ul>
          <p>{t.legal.cookies.p2}</p>
        </div>
      )
    }
  }[type];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#39251f]/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#fffcf7] max-w-lg w-full max-h-[85vh] overflow-y-auto border border-[#c5a36a]/40 shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-[#39251f] text-[#fffcf7] flex items-center justify-between border-b border-[#c5a36a]/30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#541b2a] flex items-center justify-center">
              {contentMap.icon}
            </div>
            <h3 className="font-serif text-lg font-bold text-[#fffcf7]">
              {contentMap.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#fffcf7]/70 hover:text-[#fffcf7] transition-colors"
            aria-label={t.legal.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {contentMap.body}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#f5efe6] border-t border-[#c5a36a]/20 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#541b2a] hover:bg-[#39251f] text-[#fffcf7] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
          >
            {t.legal.confirmBtn}
          </button>
        </div>

      </div>
    </div>
  );
};
