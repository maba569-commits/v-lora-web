import React, { useState } from 'react';
import { Shield, Zap, Target, Award, Users, MapPin, Check } from 'lucide-react';

export const AboutUs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'valors' | 'abast' | 'certificacions'>('valors');

  return (
    <section id="qui-som" className="py-20 lg:py-28 bg-[#faf6f0] border-t border-[#e9decc] text-[#1f120c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Kicker */}
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#6b1724] mb-3">
          <span className="w-5 h-px bg-[#6b1724]" />
          <span>Qui Som · La Filosofia Leopard Hair</span>
        </div>

        {/* 2-Column Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1f120c] tracking-tight mb-6 [text-wrap:balance]">
              La potència de la logística global amb l'elegància i precisió del felí
            </h2>
            <p className="text-base text-[#523323] leading-relaxed mb-4">
              A <strong>Leopard hair Logistics</strong> creiem que el comerç exterior contemporani no ha de ser un laberint burocràtic ni lent. Vam néixer per transformar la cadena de subministrament tradicional en un flux ràpid, flexible i elegant.
            </p>
            <p className="text-base text-[#523323] leading-relaxed mb-6">
              El nostre nom ret homenatge a l'agilitat indòmita del lleopard: un animal capaç d'adaptar-se a qualsevol terreny, actuar amb precisió mil·limètrica i mantenir una elegància natural en cada moviment. Traslladem aquesta mateixa energia a cada contenidor marítim, vol de càrrega o paquet d'e-commerce que gestionem per als nostres clients.
            </p>

            {/* Micro Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white rounded-xl border border-[#e9decc] flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#29080e] text-[#c68b59] flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1f120c]">Resposta Operativa &lt; 60 min</h4>
                  <p className="text-xs text-[#523323]">Cotitzacions i resolució d'incidències en temps rècord.</p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#e9decc] flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#29080e] text-[#c68b59] flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1f120c]">Despatx OEA Circuit Verd</h4>
                  <p className="text-xs text-[#523323]">Agilitat prioritària en duanes i reducció d'inspeccions.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Feature Panel with warm Burgundy & Gold accents */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#1f120c] via-[#29080e] to-[#140b08] text-white p-7 sm:p-9 rounded-2xl border border-[#c68b59]/40 shadow-xl relative overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#c68b59]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-2 mb-6 border-b border-[#3d2519] pb-4">
              <button
                type="button"
                onClick={() => setActiveTab('valors')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'valors'
                    ? 'bg-[#c68b59] text-[#140b08]'
                    : 'text-[#faf6f0]/70 hover:text-white'
                }`}
              >
                Pilars
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('abast')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'abast'
                    ? 'bg-[#c68b59] text-[#140b08]'
                    : 'text-[#faf6f0]/70 hover:text-white'
                }`}
              >
                Hubs Globals
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('certificacions')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'certificacions'
                    ? 'bg-[#c68b59] text-[#140b08]'
                    : 'text-[#faf6f0]/70 hover:text-white'
                }`}
              >
                Garanties
              </button>
            </div>

            {activeTab === 'valors' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#faf6f0] font-heading">
                  Els 3 compromisos irrenunciables:
                </h3>
                <ul className="space-y-3 text-xs text-[#faf6f0]/85">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#c68b59] shrink-0 mt-0.5" />
                    <span><strong>Transparència de costos:</strong> Facturació neta sense costos ocults d'aranzels o despeses portuàries extraordinàries.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#c68b59] shrink-0 mt-0.5" />
                    <span><strong>Interlocutor únic dedicat:</strong> Un assessor expert assignat directament al teu departament de tràfic.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#c68b59] shrink-0 mt-0.5" />
                    <span><strong>Tecnologia de traçabilitat 24/7:</strong> Panell digital amb seguiment satel·litari de vaixell i estats d'albarà.</span>
                  </li>
                </ul>
              </div>
            )}

            {activeTab === 'abast' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#faf6f0] font-heading">
                  Presència estratègica directa:
                </h3>
                <div className="grid grid-cols-2 gap-3 text-xs text-[#faf6f0]/80">
                  <div className="p-2.5 bg-[#2c1a11]/60 rounded-lg border border-[#3d2519]">
                    <span className="font-bold text-[#d4a373] block">Barcelona (Seu)</span>
                    <span>Zona Franca & Port</span>
                  </div>
                  <div className="p-2.5 bg-[#2c1a11]/60 rounded-lg border border-[#3d2519]">
                    <span className="font-bold text-[#d4a373] block">Rotterdam</span>
                    <span>Hub Nord d'Europa</span>
                  </div>
                  <div className="p-2.5 bg-[#2c1a11]/60 rounded-lg border border-[#3d2519]">
                    <span className="font-bold text-[#d4a373] block">Shanghai & Ningbo</span>
                    <span>Control origen Àsia</span>
                  </div>
                  <div className="p-2.5 bg-[#2c1a11]/60 rounded-lg border border-[#3d2519]">
                    <span className="font-bold text-[#d4a373] block">Nova York / Miami</span>
                    <span>Porta Atlàntica Amèriques</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'certificacions' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#faf6f0] font-heading">
                  Acreditacions internacionals:
                </h3>
                <div className="space-y-2.5 text-xs text-[#faf6f0]/85">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#c68b59]" />
                    <span><strong>OEA-F:</strong> Operador Econòmic Autoritzat en Seguretat i Simplificació</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#c68b59]" />
                    <span><strong>IATA Cargo Agent:</strong> Membre acreditat per a reserves aèries</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#c68b59]" />
                    <span><strong>FIATA:</strong> Membre de la Federació Internacional d'Associacions de Transitaris</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#c68b59]" />
                    <span><strong>ISO 9001 / ISO 14001:</strong> Qualitat de servei i sostenibilitat ambiental</span>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 pt-5 border-t border-[#3d2519]/70 flex items-center justify-between text-xs">
              <span className="text-[#c68b59]">Fundada amb seu a Catalunya</span>
              <span className="text-white/70">Xarxa de socis a 5 continents</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
