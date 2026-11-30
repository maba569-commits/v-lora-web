import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, AlertCircle, FileText, MessageSquare } from 'lucide-react';
import { ContactForm, QuotePrefill } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProducts } from '../i18n/productsTranslations';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xzerljqo';

interface ContactSectionProps {
  quotePrefill?: QuotePrefill | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ quotePrefill }) => {
  const { language, t } = useLanguage();
  const b2bProducts = getLocalizedProducts(language).filter((p) => Boolean(p.b2bLogistics));

  const [formData, setFormData] = useState<ContactForm>({
    inquiryType: 'general',
    name: '',
    email: '',
    company: '',
    productRef: 'VLR-001',
    units: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (quotePrefill) {
      setIsSuccess(false);
      setErrorMessage(null);
      setFormData((prev) => ({
        ...prev,
        inquiryType: 'quote',
        productRef: quotePrefill.productRef || prev.productRef,
        subject: `${t.contact.quoteSubjectPrefix} ${quotePrefill.productName} (${quotePrefill.productRef})`
      }));
    }
  }, [quotePrefill, t.contact.quoteSubjectPrefix]);

  const handleInquiryTypeChange = (type: 'general' | 'quote') => {
    setErrorMessage(null);
    setFormData((prev) => ({
      ...prev,
      inquiryType: type
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      return;
    }
    if (formData.inquiryType === 'quote' && (!formData.company.trim() || !formData.units.trim())) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const isQuote = formData.inquiryType === 'quote';
    const payload: Record<string, string> = {
      form_type: isQuote ? 'Sol·licitud de pressupost B2B VÉLORA' : 'Formulari de Contacte VÉLORA',
      inquiry_type: formData.inquiryType,
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      language,
      _subject: isQuote
        ? `[Pressupost B2B VÉLORA] ${formData.subject.trim()}`
        : `[Contacte VÉLORA] ${formData.subject.trim()}`
    };

    if (isQuote) {
      payload.company = formData.company.trim();
      payload.product_reference = formData.productRef;
      payload.estimated_units = formData.units.trim();
    }

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Formspree submission failed');
      }

      setIsSuccess(true);
    } catch {
      setErrorMessage(t.contact.errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      inquiryType: 'general',
      name: '',
      email: '',
      company: '',
      productRef: 'VLR-001',
      units: '',
      subject: '',
      message: ''
    });
    setErrorMessage(null);
    setIsSuccess(false);
  };

  return (
    <section id="contacte" className="py-20 lg:py-28 bg-[#f5efe6] border-t border-[#c5a36a]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#c5a36a] block mb-2">
            {t.contact.kicker}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#39251f] tracking-tight mb-4">
            {t.contact.title}
          </h2>
          <p className="text-sm sm:text-base text-[#39251f]/75 font-light leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        {/* 2-Column Grid: Contact Information & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Column 1: Fictitious Contact Information */}
          <div className="lg:col-span-5 bg-[#39251f] text-[#fffcf7] p-8 sm:p-10 border border-[#c5a36a]/40 shadow-xl space-y-6">
            
            <div>
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#c5a36a] block mb-1">
                {t.contact.hqKicker}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#fffcf7]">
                {t.contact.hqTitle}
              </h3>
              <p className="text-xs text-[#fffcf7]/70 mt-1 font-light leading-relaxed">
                {t.contact.hqDesc}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#c5a36a]/30 text-xs">
              
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#c5a36a] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#fffcf7] block text-xs">{t.contact.addressLabel}</span>
                  <p className="text-[#fffcf7]/75 font-light mt-0.5 leading-snug">
                    {t.contact.addressLine1}<br />
                    {t.contact.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#c5a36a] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#fffcf7] block text-xs">{t.contact.phoneLabel}</span>
                  <p className="text-[#fffcf7]/75 font-mono mt-0.5">
                    (+34) 93 481 92 20
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#c5a36a] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#fffcf7] block text-xs">{t.contact.emailLabel}</span>
                  <p className="text-[#fffcf7]/75 font-light mt-0.5">
                    atelier@velora-beauty.com<br />
                    suport@velora-beauty.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#c5a36a] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#fffcf7] block text-xs">{t.contact.hoursLabel}</span>
                  <p className="text-[#fffcf7]/75 font-light mt-0.5">
                    {t.contact.hoursLine1}<br />
                    {t.contact.hoursLine2}
                  </p>
                </div>
              </div>

            </div>

            <div className="p-3 bg-[#541b2a] border border-[#c5a36a]/30 text-[11px] text-[#c5a36a] text-center font-medium">
              {t.contact.demoNotice}
            </div>

          </div>

          {/* Column 2: Contact & B2B Quote Request Form */}
          <div className="lg:col-span-7 bg-[#fffcf7] p-8 sm:p-10 border border-[#c5a36a]/30 shadow-sm">
            
            {isSuccess ? (
              <div className="text-center py-10 flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#541b2a] text-[#c5a36a] flex items-center justify-center shadow-md border-2 border-[#c5a36a]">
                  <CheckCircle2 className="w-9 h-9 text-[#fffcf7]" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#39251f]">
                  {t.contact.successTitle}
                </h3>
                <p className="text-xs text-[#39251f]/75 max-w-md leading-relaxed font-light">
                  {t.contact.successDesc1} <strong>{formData.name}</strong>. {t.contact.successDesc2}{' '}
                  <em>"{formData.subject}"</em>. {t.contact.successDesc3} <strong>{formData.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 px-6 py-2.5 bg-[#541b2a] text-[#fffcf7] text-xs font-semibold tracking-widest uppercase hover:bg-[#39251f] transition-colors cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Inquiry Type Switcher (Contact vs Quote Request) */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#39251f] mb-2">
                    {t.contact.inquiryTypeLabel}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleInquiryTypeChange('general')}
                      className={`px-4 py-3 text-xs font-semibold tracking-wider uppercase border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        formData.inquiryType === 'general'
                          ? 'bg-[#541b2a] text-[#fffcf7] border-[#541b2a] shadow-sm'
                          : 'bg-[#f5efe6]/60 text-[#39251f] border-[#c5a36a]/30 hover:bg-[#f5efe6]'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#c5a36a]" />
                      <span>{t.contact.generalOption}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleInquiryTypeChange('quote')}
                      className={`px-4 py-3 text-xs font-semibold tracking-wider uppercase border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        formData.inquiryType === 'quote'
                          ? 'bg-[#39251f] text-[#c5a36a] border-[#c5a36a] shadow-sm'
                          : 'bg-[#f5efe6]/60 text-[#39251f] border-[#c5a36a]/30 hover:bg-[#f5efe6]'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5 text-[#c5a36a]" />
                      <span>{t.contact.quoteOption}</span>
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#39251f] mb-1.5">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-4 py-3 bg-[#f5efe6]/50 border border-[#c5a36a]/30 text-xs text-[#39251f] focus:outline-none focus:border-[#541b2a] focus:bg-[#fffcf7] transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#39251f] mb-1.5">
                      {t.contact.emailFieldLabel}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full px-4 py-3 bg-[#f5efe6]/50 border border-[#c5a36a]/30 text-xs text-[#39251f] focus:outline-none focus:border-[#541b2a] focus:bg-[#fffcf7] transition-all"
                    />
                  </div>
                </div>

                {/* Extra B2B Quote Request Fields */}
                {formData.inquiryType === 'quote' && (
                  <div className="p-4 bg-[#f5efe6]/70 border border-[#c5a36a]/40 space-y-4">
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wider text-[#39251f] mb-1.5">
                        {t.contact.companyLabel}
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder={t.contact.companyPlaceholder}
                        className="w-full px-4 py-3 bg-[#fffcf7] border border-[#c5a36a]/35 text-xs text-[#39251f] focus:outline-none focus:border-[#541b2a] transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-product" className="block text-xs font-semibold uppercase tracking-wider text-[#39251f] mb-1.5">
                          {t.contact.productLabel}
                        </label>
                        <select
                          id="contact-product"
                          name="product_reference"
                          value={formData.productRef}
                          onChange={(e) => setFormData({ ...formData, productRef: e.target.value })}
                          className="w-full px-4 py-3 bg-[#fffcf7] border border-[#c5a36a]/35 text-xs text-[#39251f] focus:outline-none focus:border-[#541b2a] transition-all"
                        >
                          {b2bProducts.map((item) => (
                            <option key={item.id} value={item.b2bLogistics?.reference || item.id}>
                              {item.b2bLogistics?.reference} — {item.name}
                            </option>
                          ))}
                          <option value="CATALEG-COMPLET">{t.contact.otherProductOption}</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-units" className="block text-xs font-semibold uppercase tracking-wider text-[#39251f] mb-1.5">
                          {t.contact.unitsLabel}
                        </label>
                        <input
                          id="contact-units"
                          name="estimated_units"
                          type="text"
                          required
                          value={formData.units}
                          onChange={(e) => setFormData({ ...formData, units: e.target.value })}
                          placeholder={t.contact.unitsPlaceholder}
                          className="w-full px-4 py-3 bg-[#fffcf7] border border-[#c5a36a]/35 text-xs text-[#39251f] focus:outline-none focus:border-[#541b2a] transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-[#39251f] mb-1.5">
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={t.contact.subjectPlaceholder}
                    className="w-full px-4 py-3 bg-[#f5efe6]/50 border border-[#c5a36a]/30 text-xs text-[#39251f] focus:outline-none focus:border-[#541b2a] focus:bg-[#fffcf7] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#39251f] mb-1.5">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-4 py-3 bg-[#f5efe6]/50 border border-[#c5a36a]/30 text-xs text-[#39251f] focus:outline-none focus:border-[#541b2a] focus:bg-[#fffcf7] transition-all"
                  />
                </div>

                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-[11px] text-[#39251f]/50">
                    {t.contact.requiredNote}
                  </span>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3.5 bg-[#541b2a] hover:bg-[#39251f] text-[#fffcf7] text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5 text-[#c5a36a]" />
                    <span>
                      {isSubmitting
                        ? t.contact.sendingBtn
                        : formData.inquiryType === 'quote'
                        ? t.contact.sendQuoteBtn
                        : t.contact.sendBtn}
                    </span>
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
