import React, { useState, useRef, useEffect } from 'react';
import { Search, User, ShoppingBag, Menu, X, Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage, LANGUAGE_OPTIONS } from '../i18n/LanguageContext';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenAccount,
  activeSection,
  onNavigate
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { id: 'inici', label: t.navbar.links.inici, href: '#inici' },
    { id: 'colleccions', label: t.navbar.links.colleccions, href: '#colleccions' },
    { id: 'sobre-nosaltres', label: t.navbar.links.sobreNosaltres, href: '#sobre-nosaltres' },
    { id: 'blog', label: t.navbar.links.blog, href: '#blog' },
    { id: 'seguiment', label: t.navbar.links.seguiment, href: '#seguiment' },
    { id: 'contacte', label: t.navbar.links.contacte, href: '#contacte' },
  ];

  const handleNavClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  const currentLangOption = LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  const renderLanguageDropdown = (variant: 'topbar' | 'navbar') => (
    <div className="relative shrink-0" ref={langDropdownRef}>
      <button
        type="button"
        onClick={() => setLangMenuOpen((prev) => !prev)}
        className={
          variant === 'topbar'
            ? 'flex items-center gap-1 px-2 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#fffcf7] hover:text-[#c5a36a] bg-[#39251f]/60 hover:bg-[#39251f] border border-[#c5a36a]/45 transition-colors cursor-pointer'
            : 'flex items-center gap-1 px-1.5 sm:px-2 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#39251f] hover:text-[#541b2a] bg-[#f5efe6]/70 hover:bg-[#f5efe6] border border-[#c5a36a]/40 transition-colors cursor-pointer'
        }
        title={t.navbar.languageLabel}
        aria-label={`${t.navbar.languageLabel}: ${currentLangOption.nativeName}`}
        aria-expanded={langMenuOpen}
      >
        <Globe className="w-3 h-3 text-[#c5a36a] shrink-0" />
        <span>{currentLangOption.label}</span>
        <ChevronDown
          className={`w-3 h-3 transition-transform duration-200 ${
            variant === 'topbar' ? 'text-[#c5a36a]' : 'hidden sm:block text-[#541b2a]'
          } ${langMenuOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {langMenuOpen && (
        <div className="absolute right-0 mt-1.5 w-36 bg-[#fffcf7] border border-[#c5a36a]/50 shadow-xl py-1 z-50 animate-in fade-in duration-150">
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = option.code === language;
            return (
              <button
                key={option.code}
                type="button"
                onClick={() => {
                  setLanguage(option.code);
                  setLangMenuOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-left text-xs normal-case tracking-normal flex items-center justify-between transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#541b2a] text-[#fffcf7] font-semibold'
                    : 'text-[#39251f] hover:bg-[#f5efe6]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className={`font-mono text-[10px] font-bold ${isSelected ? 'text-[#c5a36a]' : 'text-[#541b2a]'}`}>
                    {option.label}
                  </span>
                  <span>{option.nativeName}</span>
                </span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#c5a36a]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 bg-[#fffcf7]/95 backdrop-blur-md border-b border-[#c5a36a]/30 transition-all">
      {/* Dismissible top luxury announcement bar */}
      {showAnnouncement && (
        <div className="bg-[#541b2a] text-[#fffcf7] text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-6 tracking-widest uppercase font-medium relative z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
            <div className="hidden sm:block w-24 shrink-0" aria-hidden="true" />

            <div className="flex-1 flex items-center sm:justify-center gap-2 min-w-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a36a] shrink-0" />
              <span className="truncate">{t.navbar.announcement}</span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#c5a36a] shrink-0" />
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {renderLanguageDropdown('topbar')}
              <button
                type="button"
                onClick={() => {
                  setLangMenuOpen(false);
                  setShowAnnouncement(false);
                }}
                className="p-1 text-[#fffcf7]/80 hover:text-[#c5a36a] hover:bg-[#39251f]/50 rounded transition-colors cursor-pointer"
                title={t.navbar.closeAnnouncement}
                aria-label={t.navbar.closeAnnouncement}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-20 sm:h-22 lg:h-24 xl:h-28">
          
          {/* Mobile & small tablet menu trigger */}
          <div className="flex items-center lg:hidden shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#39251f] hover:text-[#541b2a] transition-colors"
              aria-label={t.navbar.openMenu}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Logo Brand Zone */}
          <a
            href="#inici"
            onClick={(e) => handleNavClick(e, 'inici')}
            className="flex items-center gap-2.5 sm:gap-3 group select-none shrink-0"
          >
            <img
              src="/assets/aistudio/velora_logo_transparent.png"
              alt={t.navbar.logoAlt}
              className="h-12 sm:h-14 xl:h-[74px] w-auto object-contain shrink-0"
            />
            <div className="flex flex-col items-start text-left">
              <span className="font-serif text-2xl sm:text-3xl lg:text-2xl xl:text-4xl tracking-[0.18em] xl:tracking-[0.2em] text-[#541b2a] font-bold group-hover:text-[#39251f] transition-colors leading-none">
                VÉLORA
              </span>
              <span className="text-[8px] sm:text-[9px] lg:text-[8px] xl:text-[10px] tracking-[0.16em] sm:tracking-[0.22em] lg:tracking-[0.16em] xl:tracking-[0.26em] text-[#c5a36a] uppercase mt-1 font-medium whitespace-nowrap">
                The Art of Hair Styling
              </span>
            </div>
          </a>

          {/* Nav links (Desktop & Landscape Tablet) */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6 text-[10.5px] xl:text-xs tracking-[0.08em] xl:tracking-[0.12em] uppercase font-semibold text-[#39251f]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`relative py-1 hover:text-[#541b2a] transition-colors cursor-pointer whitespace-nowrap ${
                    isActive ? 'text-[#541b2a] font-bold' : ''
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#c5a36a]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Utility Icons Zone */}
          <div className="flex items-center gap-1 sm:gap-2 text-[#39251f] shrink-0">
            {!showAnnouncement && renderLanguageDropdown('navbar')}

            {/* Search */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="p-1.5 sm:p-2 hover:text-[#541b2a] hover:bg-[#f5efe6] rounded-full transition-colors cursor-pointer"
              title={t.navbar.searchTitle}
              aria-label={t.navbar.searchAria}
            >
              <Search className="w-5 h-5 stroke-[1.8]" />
            </button>

            {/* Account */}
            <button
              type="button"
              onClick={onOpenAccount}
              className="p-1.5 sm:p-2 hover:text-[#541b2a] hover:bg-[#f5efe6] rounded-full transition-colors cursor-pointer"
              title={t.navbar.accountTitle}
              aria-label={t.navbar.accountAria}
            >
              <User className="w-5 h-5 stroke-[1.8]" />
            </button>

            {/* Cart with dynamic badge counter */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative p-1.5 sm:p-2 hover:text-[#541b2a] hover:bg-[#f5efe6] rounded-full transition-colors cursor-pointer"
              title={t.navbar.cartTitle}
              aria-label={`${t.navbar.cartAria} (${cartCount} ${t.navbar.itemsLabel})`}
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.8]" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 flex items-center justify-center min-w-[20px] h-[20px] px-1 text-[10px] font-bold text-white bg-[#541b2a] rounded-full border-2 border-[#fffcf7] animate-in zoom-in duration-200">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#c5a36a]/30 bg-[#fffcf7] animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col space-y-2 px-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`px-4 py-2.5 text-sm tracking-wider uppercase font-semibold rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#541b2a] text-[#fffcf7]'
                        : 'text-[#39251f] hover:bg-[#f5efe6] hover:text-[#541b2a]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              {/* Mobile/Tablet Compact Inline Language Selector */}
              <div className="px-4 py-2.5 border-t border-[#f5efe6] flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#c5a36a] shrink-0">
                  {t.navbar.languageLabel}
                </span>
                <div className="flex items-center gap-1.5">
                  {LANGUAGE_OPTIONS.map((option) => {
                    const isSelected = option.code === language;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        onClick={() => setLanguage(option.code)}
                        className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#541b2a] text-[#fffcf7] border-[#541b2a]'
                            : 'bg-[#f5efe6] text-[#39251f] border-[#c5a36a]/30 hover:border-[#c5a36a]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 px-4 flex items-center justify-between border-t border-[#f5efe6]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSearch();
                  }}
                  className="text-xs uppercase tracking-wider text-[#541b2a] font-semibold py-2"
                >
                  {t.navbar.mobileSearch}
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAccount();
                  }}
                  className="text-xs uppercase tracking-wider text-[#c5a36a] font-semibold py-2"
                >
                  {t.navbar.mobileAccount}
                </button>
              </div>
            </nav>
          </div>
        )}

      </div>
    </header>
  );
};
