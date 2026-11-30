'use client';

import React, { useState } from 'react';
import {
  Search,
  Package,
  MapPin,
  Calendar,
  Truck,
  CheckCircle2,
  Warehouse,
  AlertCircle,
  ShieldCheck,
  Navigation,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface SheetDBShipmentRecord {
  tracking_code?: string;
  client?: string;
  origin?: string;
  origen?: string;
  Origin?: string;
  Origen?: string;
  destination?: string;
  desti?: string;
  'destí'?: string;
  destino?: string;
  Destination?: string;
  'Destí'?: string;
  eta?: string;
  ETA?: string;
  data_prevista?: string;
  Data_prevista?: string;
  current_location?: string;
  ubicacio_actual?: string;
  'ubicació_actual'?: string;
  ubicacio?: string;
  location?: string;
  Ubicacio_actual?: string;
  status?: string;
  estat?: string;
  estado?: string;
  Status?: string;
  Estat?: string;
  [key: string]: string | undefined;
}

const SHEETDB_BASE_URL = 'https://sheetdb.io/api/v1/ss0g9ddywaoay';

function getFieldValue(record: SheetDBShipmentRecord, keys: string[], fallback: string): string {
  for (const key of keys) {
    const val = record[key];
    if (val && val.trim() !== '') {
      return val.trim();
    }
  }
  return fallback;
}

export default function TrackingPage() {
  const [trackingCode, setTrackingCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [shipment, setShipment] = useState<SheetDBShipmentRecord | null>(null);
  const { t } = useLanguage();

  const getTimelineMetrics = (rawStatus: string) => {
    const normalized = rawStatus
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

    if (normalized.includes('lliurat') || normalized.includes('entregat') || normalized.includes('entregado') || normalized.includes('delivered') || normalized.includes('livre')) {
      return {
        label: t.tracking.statusDelivered,
        percentage: 100,
        barColorClass: 'bg-[#3D5A45]',
        dotColorClass: 'bg-[#3D5A45]',
        badgeClass: 'bg-[#EBF2ED] text-[#2B4031] border-[#3D5A45]/25',
        activeIconClass: 'bg-[#3D5A45] text-[#fffcf7] border-[#3D5A45]',
        stepIndex: 2,
      };
    }

    if (normalized.includes('transit') || normalized.includes('trànsit') || normalized.includes('cami')) {
      return {
        label: t.tracking.statusTransit,
        percentage: 50,
        barColorClass: 'bg-[#2C4C5B]',
        dotColorClass: 'bg-[#2C4C5B]',
        badgeClass: 'bg-[#E8EFF2] text-[#1F3642] border-[#2C4C5B]/25',
        activeIconClass: 'bg-[#2C4C5B] text-[#fffcf7] border-[#2C4C5B]',
        stepIndex: 1,
      };
    }

    return {
      label: t.tracking.statusWarehouse,
      percentage: 15,
      barColorClass: 'bg-[#B87D4B]',
      dotColorClass: 'bg-[#B87D4B]',
      badgeClass: 'bg-[#F7EFE8] text-[#7A4E28] border-[#B87D4B]/30',
      activeIconClass: 'bg-[#B87D4B] text-[#fffcf7] border-[#B87D4B]',
      stepIndex: 0,
    };
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedCode = trackingCode.trim();

    if (!cleanedCode) {
      setShipment(null);
      setHasError(true);
      return;
    }

    setIsLoading(true);
    setHasError(false);
    setShipment(null);

    try {
      const response = await fetch(
        `${SHEETDB_BASE_URL}/search?tracking_code=${encodeURIComponent(cleanedCode)}`
      );

      if (!response.ok) {
        setHasError(true);
        return;
      }

      const data = await response.json();

      if (Array.isArray(data) && data.length > 0) {
        setShipment(data[0]);
      } else {
        setHasError(true);
      }
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const origin = shipment
    ? getFieldValue(shipment, ['origin', 'origen', 'Origin', 'Origen'], t.tracking.notSpecified)
    : '';
  const destination = shipment
    ? getFieldValue(shipment, ['destination', 'desti', 'destí', 'destino', 'Destination', 'Destí'], t.tracking.notSpecified)
    : '';
  const eta = shipment
    ? getFieldValue(shipment, ['eta', 'ETA', 'data_prevista', 'Data_prevista', 'fecha_prevista'], t.tracking.notSpecified)
    : '';
  const currentLocation = shipment
    ? getFieldValue(
        shipment,
        [
          'current_location',
          'ubicacio_actual',
          'ubicació_actual',
          'ubicacio',
          'location',
          'Ubicacio_actual',
          'Ubicació_actual',
        ],
        t.tracking.notSpecified
      )
    : '';
  const rawStatus = shipment
    ? getFieldValue(shipment, ['status', 'estat', 'estado', 'Status', 'Estat'], 'En magatzem')
    : '';
  const clientName = shipment
    ? getFieldValue(shipment, ['client', 'Client', 'destinatari'], '')
    : '';
  const displayCode = shipment
    ? getFieldValue(shipment, ['tracking_code', 'codi', 'code'], trackingCode.trim())
    : '';

  const timeline = getTimelineMetrics(rawStatus);

  const milestones = [
    {
      title: t.tracking.statusWarehouse,
      percentLabel: '15%',
      icon: Warehouse,
    },
    {
      title: t.tracking.statusTransit,
      percentLabel: '50%',
      icon: Truck,
    },
    {
      title: t.tracking.statusDelivered,
      percentLabel: '100%',
      icon: CheckCircle2,
    },
  ];

  return (
    <section
      id="seguiment"
      className="py-16 lg:py-24 bg-[#f5efe6] min-h-[70vh] border-t border-[#c5a36a]/25"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#541b2a] mb-3">
            <span className="w-6 h-px bg-[#c5a36a]" />
            <span>{t.tracking.kicker}</span>
            <span className="w-6 h-px bg-[#c5a36a]" />
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#39251f] tracking-tight mb-4">
            {t.tracking.title}
          </h1>

          <p className="text-sm sm:text-base text-[#39251f]/75 font-light leading-relaxed">
            {t.tracking.subtitle}
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-[#fffcf7] border border-[#c5a36a]/40 shadow-lg p-6 sm:p-8 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[#c5a36a] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder={t.tracking.placeholder}
                aria-label={t.tracking.inputAria}
                className="w-full pl-12 pr-4 py-3.5 bg-[#f5efe6]/60 border border-[#c5a36a]/40 focus:border-[#541b2a] focus:bg-[#fffcf7] outline-none text-sm text-[#39251f] placeholder:text-[#39251f]/45 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="px-8 py-3.5 bg-[#541b2a] hover:bg-[#39251f] text-[#fffcf7] text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-60 shrink-0"
            >
              <span>{isLoading ? t.tracking.searchingBtn : t.tracking.searchBtn}</span>
              <ArrowRight className="w-4 h-4 text-[#c5a36a]" />
            </button>
          </form>

          {/* Trust Note */}
          <div className="mt-4 pt-3 border-t border-[#f5efe6] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#39251f]/65">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#c5a36a]" />
              <span>{t.tracking.trustLeft}</span>
            </span>
            <span className="uppercase tracking-wider font-medium text-[#541b2a]/80">
              {t.tracking.trustRight}
            </span>
          </div>
        </div>

        {/* Red Error Message */}
        {hasError && (
          <div
            role="alert"
            className="bg-red-50 border border-red-300 text-red-700 px-6 py-4 shadow-sm flex items-center gap-3 animate-in fade-in duration-200"
          >
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <div>
              <p className="text-sm font-bold">{t.tracking.notFoundError}</p>
              <p className="text-xs text-red-600/90 mt-0.5">
                {t.tracking.notFoundHelp}
              </p>
            </div>
          </div>
        )}

        {/* Shipment Result Card */}
        {shipment && (
          <div className="bg-[#fffcf7] border border-[#c5a36a]/45 shadow-xl overflow-hidden animate-in fade-in duration-300">
            
            {/* Card Header */}
            <div className="bg-[#39251f] text-[#fffcf7] px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#c5a36a]/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#541b2a] border border-[#c5a36a]/50 flex items-center justify-center shrink-0">
                  <Package className="w-5 h-5 text-[#c5a36a]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#c5a36a] font-bold block">
                    {t.tracking.locatedLabel}
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#fffcf7] tracking-wide">
                    {t.tracking.codePrefix} {displayCode}
                  </h2>
                  {clientName && (
                    <p className="text-xs text-[#f5efe6]/80 mt-0.5">
                      {t.tracking.clientPrefix} <span className="font-semibold text-[#fffcf7]">{clientName}</span>
                    </p>
                  )}
                </div>
              </div>

              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider border transition-colors duration-300 ${timeline.badgeClass}`}
              >
                <span className={`w-2 h-2 rounded-full ${timeline.dotColorClass}`} />
                <span>{timeline.label}</span>
              </div>
            </div>

            {/* Visual Progress Timeline */}
            <div className="p-6 sm:p-8 bg-[#f5efe6]/45 border-b border-[#c5a36a]/25">
              <div className="flex items-center justify-between text-xs font-semibold text-[#39251f] mb-3">
                <span className="uppercase tracking-wider text-[11px] text-[#541b2a]">
                  {t.tracking.timelineLabel}
                </span>
                <span className="font-mono font-bold text-sm text-[#39251f]">
                  {timeline.percentage}{t.tracking.completedSuffix}
                </span>
              </div>

              {/* Progress Track */}
              <div className="w-full h-3.5 bg-[#e6dfd3] rounded-full overflow-hidden border border-[#c5a36a]/30 mb-6">
                <div
                  className={`h-full transition-[width,background-color] duration-700 ease-out rounded-full ${timeline.barColorClass}`}
                  style={{ width: `${timeline.percentage}%` }}
                />
              </div>

              {/* Timeline Steps */}
              <div className="grid grid-cols-3 gap-3">
                {milestones.map((step, idx) => {
                  const Icon = step.icon;
                  const isReached = idx <= timeline.stepIndex;
                  const isCurrent = idx === timeline.stepIndex;

                  const activeIconBg = timeline.activeIconClass;

                  return (
                    <div
                      key={step.title}
                      className={`p-3 border transition-colors flex flex-col items-center text-center ${
                        isCurrent
                          ? 'bg-[#fffcf7] border-[#c5a36a] shadow-xs'
                          : isReached
                          ? 'bg-[#fffcf7]/70 border-[#c5a36a]/30'
                          : 'bg-transparent border-[#c5a36a]/15 opacity-55'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center border mb-2 ${
                          isReached
                            ? activeIconBg
                            : 'bg-[#f5efe6] text-[#39251f]/50 border-[#c5a36a]/30'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-[#39251f]">{step.title}</span>
                      <span className="text-[10px] font-mono text-[#39251f]/65">{step.percentLabel}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shipment Details Grid */}
            <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-4 bg-[#f5efe6]/50 border border-[#c5a36a]/25 flex items-start gap-3.5">
                <div className="w-9 h-9 bg-[#fffcf7] border border-[#c5a36a]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#541b2a]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#c5a36a] block mb-0.5">
                    {t.tracking.originLabel}
                  </span>
                  <span className="text-sm font-semibold text-[#39251f]">
                    {origin}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-[#f5efe6]/50 border border-[#c5a36a]/25 flex items-start gap-3.5">
                <div className="w-9 h-9 bg-[#fffcf7] border border-[#c5a36a]/30 flex items-center justify-center shrink-0">
                  <Navigation className="w-4 h-4 text-[#541b2a]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#c5a36a] block mb-0.5">
                    {t.tracking.destinationLabel}
                  </span>
                  <span className="text-sm font-semibold text-[#39251f]">
                    {destination}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-[#f5efe6]/50 border border-[#c5a36a]/25 flex items-start gap-3.5">
                <div className="w-9 h-9 bg-[#fffcf7] border border-[#c5a36a]/30 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-[#541b2a]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#c5a36a] block mb-0.5">
                    {t.tracking.etaLabel}
                  </span>
                  <span className="text-sm font-semibold text-[#39251f]">
                    {eta}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-[#f5efe6]/50 border border-[#c5a36a]/25 flex items-start gap-3.5">
                <div className="w-9 h-9 bg-[#fffcf7] border border-[#c5a36a]/30 flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4 text-[#541b2a]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#c5a36a] block mb-0.5">
                    {t.tracking.locationLabel}
                  </span>
                  <span className="text-sm font-semibold text-[#39251f]">
                    {currentLocation}
                  </span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
