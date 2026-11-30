import React from 'react';
import { ArrowUp, Instagram, Youtube, ShieldAlert } from 'lucide-react';
import { LegalType } from './LegalModal';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onOpenLegal: (type: LegalType) => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal, onNavigate }) => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <footer className="bg-[#39251f] text-[#fffcf7] border-t border-[#c5a36a]/30 relative overflow-hidden">
      
      {/* Subtle leopard background pattern overlay on chocolate brown */}
      <div className="absolute inset-0 opacity-12 velora-leopard-accent pointer-events-none" />

      {/* Prominent Academic Project Notice Banner */}
      <div className="relative z-10 bg-[#541b2a] py-3.5 px-4 border-b border-[#c5a36a]/30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2.5 text-xs text-[#fffcf7]">
            <ShieldAlert className="w-4 h-4 text-[#c5a36a] shrink-0" />
            <span className="font-medium tracking-wide">
              <strong>{t.footer.academicBannerStrong}</strong> {t.footer.academicBannerRest}
            </span>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-[#c5a36a] font-bold">
            VÉLORA Atelier Beauty Demo
          </span>
        </div>
      </div>

      {/* Main Footer Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-14">
          
          {/* Brand & Concept */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex flex-col">
              <span className="font-serif text-3xl tracking-[0.22em] text-[#fffcf7] font-bold pl-0.5">
                VÉLORA
              </span>
              <span className="text-[9px] tracking-[0.35em] text-[#c5a36a] uppercase font-medium">
                The Art of Hair Styling
              </span>
            </div>

            <p className="text-xs text-[#fffcf7]/75 font-light leading-relaxed max-w-sm">
              {t.footer.brandDesc}
            </p>

            {/* Social links */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="#inici"
                onClick={(e) => handleLinkClick(e, 'inici')}
                className="w-8 h-8 rounded-full bg-[#541b2a] hover:bg-[#c5a36a] text-[#fffcf7] hover:text-[#39251f] flex items-center justify-center transition-colors border border-[#c5a36a]/30"
                aria-label="Instagram de VÉLORA"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#colleccions"
                onClick={(e) => handleLinkClick(e, 'colleccions')}
                className="w-8 h-8 rounded-full bg-[#541b2a] hover:bg-[#c5a36a] text-[#fffcf7] hover:text-[#39251f] flex items-center justify-center transition-colors border border-[#c5a36a]/30"
                aria-label="Pinterest de VÉLORA"
              >
                <span className="font-serif font-bold text-xs">P</span>
              </a>
              <a
                href="#productes"
                onClick={(e) => handleLinkClick(e, 'productes')}
                className="w-8 h-8 rounded-full bg-[#541b2a] hover:bg-[#c5a36a] text-[#fffcf7] hover:text-[#39251f] flex items-center justify-center transition-colors border border-[#c5a36a]/30"
                aria-label="TikTok de VÉLORA"
              >
                <span className="text-xs font-bold">TT</span>
              </a>
              <a
                href="#blog"
                onClick={(e) => handleLinkClick(e, 'blog')}
                className="w-8 h-8 rounded-full bg-[#541b2a] hover:bg-[#c5a36a] text-[#fffcf7] hover:text-[#39251f] flex items-center justify-center transition-colors border border-[#c5a36a]/30"
                aria-label="YouTube de VÉLORA"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#c5a36a]">
              {t.footer.navTitle}
            </h4>
            <ul className="space-y-2 text-xs text-[#fffcf7]/80 font-light">
              <li>
                <a href="#inici" onClick={(e) => handleLinkClick(e, 'inici')} className="hover:text-[#c5a36a] transition-colors">
                  {t.navbar.links.inici}
                </a>
              </li>
              <li>
                <a href="#colleccions" onClick={(e) => handleLinkClick(e, 'colleccions')} className="hover:text-[#c5a36a] transition-colors">
                  {t.navbar.links.colleccions}
                </a>
              </li>
              <li>
                <a href="#sobre-nosaltres" onClick={(e) => handleLinkClick(e, 'sobre-nosaltres')} className="hover:text-[#c5a36a] transition-colors">
                  {t.navbar.links.sobreNosaltres}
                </a>
              </li>
              <li>
                <a href="#blog" onClick={(e) => handleLinkClick(e, 'blog')} className="hover:text-[#c5a36a] transition-colors">
                  {t.navbar.links.blog}
                </a>
              </li>
              <li>
                <a href="#seguiment" onClick={(e) => handleLinkClick(e, 'seguiment')} className="hover:text-[#c5a36a] transition-colors">
                  {t.footer.trackingLink}
                </a>
              </li>
              <li>
                <a href="#contacte" onClick={(e) => handleLinkClick(e, 'contacte')} className="hover:text-[#c5a36a] transition-colors">
                  {t.navbar.links.contacte}
                </a>
              </li>
            </ul>
          </div>

          {/* Categories Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#c5a36a]">
              {t.footer.collectionsTitle}
            </h4>
            <ul className="space-y-2 text-xs text-[#fffcf7]/80 font-light">
              {t.footer.collectionsItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3 text-xs text-[#fffcf7]/80 font-light">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#c5a36a]">
              {t.footer.contactTitle}
            </h4>
            <p className="leading-snug">
              {t.contact.addressLine1}<br />
              {t.contact.addressLine2}
            </p>
            <p>
              {t.footer.phonePrefix} <span className="font-mono text-[#c5a36a]">(+34) 93 481 92 20</span>
            </p>
            <p>
              {t.footer.emailPrefix} <span className="text-[#c5a36a]">atelier@velora-beauty.com</span>
            </p>
          </div>

        </div>

        {/* Bottom Legal links bar */}
        <div className="pt-8 border-t border-[#c5a36a]/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#fffcf7]/60">
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 font-light">
            <span>{t.footer.copyright}</span>
            <span className="hidden sm:inline">·</span>
            <span className="inline-flex items-center px-2.5 py-0.5 bg-[#541b2a]/80 border border-[#c5a36a]/35 text-[#c5a36a] font-mono text-[11px] font-medium tracking-wide">
              {t.footer.versionInfo}
            </span>
            <span className="hidden sm:inline">·</span>

            <button
              type="button"
              onClick={() => onOpenLegal('avis-legal')}
              className="text-[#fffcf7]/90 hover:text-[#c5a36a] underline transition-colors cursor-pointer"
            >
              {t.footer.legalNotice}
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => onOpenLegal('privacitat')}
              className="text-[#fffcf7]/90 hover:text-[#c5a36a] underline transition-colors cursor-pointer"
            >
              {t.footer.privacy}
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="text-[#fffcf7]/90 hover:text-[#c5a36a] underline transition-colors cursor-pointer"
            >
              {t.footer.cookies}
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#541b2a] hover:bg-[#39251f] border border-[#c5a36a]/30 text-[#c5a36a] text-xs transition-colors cursor-pointer"
            aria-label={t.footer.scrollTopAria}
          >
            <span>{t.footer.scrollTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>
    </footer>
  );
};
