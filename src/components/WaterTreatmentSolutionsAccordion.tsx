import React, { useState } from 'react';
import { waterTreatmentSixSections } from '../data/waterTreatmentData';
import { 
  ChevronDown, 
  Droplets, 
  ShieldCheck, 
  Layers, 
  Gauge, 
  Wrench, 
  FlaskConical, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Maximize2, 
  Minimize2,
  Table,
  Factory
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Droplets,
  ShieldCheck,
  Layers,
  Gauge,
  Wrench,
  FlaskConical
};

interface Props {
  compact?: boolean;
}

export const WaterTreatmentSolutionsAccordion: React.FC<Props> = () => {
  // Start with the first section open by default, or all collapsed if compact
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    'ro-plants': true
  });

  const toggleSection = (id: string) => {
    setOpenSections(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const expandAll = () => {
    const allOpen: Record<string, boolean> = {};
    waterTreatmentSixSections.forEach(s => {
      allOpen[s.id] = true;
    });
    setOpenSections(allOpen);
  };

  const collapseAll = () => {
    setOpenSections({});
  };

  const allExpanded = waterTreatmentSixSections.every(s => openSections[s.id]);

  const handleWhatsApp = (msg: string) => {
    const cleanPhone = '919030999088';
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${cleanPhone}?text=${encoded}`, '_blank');
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-cyan-200/80 shadow-xl overflow-hidden mb-8">
      {/* Visual Header / Banner */}
      <div className="bg-gradient-to-r from-cyan-900 via-blue-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-black uppercase tracking-wider">
                <Droplets className="w-3.5 h-3.5 animate-pulse" />
                <span>Water Technologies Portfolio</span>
              </span>
              <span className="text-xs text-cyan-200 font-medium hidden sm:inline">
                Complete Range of Products & Solutions
              </span>
            </div>

            {/* Expand / Collapse All Button */}
            <button
              onClick={allExpanded ? collapseAll : expandAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-all"
            >
              {allExpanded ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Collapse All Sections</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Expand All 6 Sections</span>
                </>
              )}
            </button>
          </div>

          <div>
            <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight">
              6 Core Water Treatment Systems & Supplies
            </h2>
            <p className="text-sm sm:text-base text-cyan-100/90 leading-relaxed mt-1 max-w-3xl">
              Turnkey engineering, equipment, membrane filtration, chemical programs & spare parts for industrial RO, softeners, effluent treatment and municipal utilities.
            </p>
          </div>

          {/* Graphical 6-Item Banner */}
          <div className="mt-4 rounded-2xl overflow-hidden border border-white/25 shadow-xl bg-black/30">
            <img 
              src="./domains/water-treatment-solutions.jpg" 
              alt="Complete Range of Water Treatment Products & Solutions: RO Plants, Water Softeners, RO Membranes, Dosing Pumps, RO Spares, Chemicals" 
              className="w-full h-auto object-cover max-h-56 select-none"
              loading="lazy"
            />
          </div>

          {/* Quick Jump Strip */}
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="text-xs text-cyan-300 font-bold self-center mr-1">Quick Jump:</span>
            {waterTreatmentSixSections.map((sec) => (
              <button
                key={sec.id}
                onClick={() => {
                  setOpenSections(prev => ({ ...prev, [sec.id]: true }));
                  const el = document.getElementById(`section-${sec.id}`);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  openSections[sec.id]
                    ? 'bg-cyan-500 text-slate-950 shadow-md'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                }`}
              >
                <span>{sec.number}.</span>
                <span>{sec.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Accordion Sections List */}
      <div className="divide-y divide-slate-100 p-4 sm:p-6 space-y-4">
        {waterTreatmentSixSections.map((section) => {
          const isOpen = !!openSections[section.id];
          const IconComponent = iconMap[section.iconName] || Droplets;

          return (
            <div 
              key={section.id} 
              id={`section-${section.id}`}
              className={`rounded-2xl transition-all duration-300 border ${
                isOpen 
                  ? 'border-cyan-400 bg-gradient-to-b from-cyan-50/50 to-white shadow-md' 
                  : 'border-slate-200 bg-white hover:border-cyan-300'
              }`}
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full text-left p-4 sm:p-6 flex items-start sm:items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                  {/* Number Badge */}
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center font-black text-base sm:text-lg shrink-0 transition-colors shadow-xs ${
                    isOpen 
                      ? 'bg-gradient-to-br from-cyan-600 to-blue-700 text-white shadow-cyan-500/20' 
                      : 'bg-slate-100 text-slate-700 group-hover:bg-cyan-100'
                  }`}>
                    {section.number}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-800 text-[11px] font-bold">
                        {section.badge}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                      <IconComponent className="w-5 h-5 text-cyan-600 shrink-0" />
                      <span>{section.title}</span>
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 font-medium line-clamp-1 mt-0.5">
                      {section.subtitle}
                    </p>
                  </div>
                </div>

                {/* Toggle Chevron */}
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all ${
                  isOpen ? 'bg-cyan-600 text-white rotate-180' : 'bg-slate-100 text-slate-500'
                }`}>
                  <ChevronDown className="w-5 h-5" />
                </div>
              </button>

              {/* Accordion Content */}
              {isOpen && (
                <div className="px-4 pb-6 sm:px-6 sm:pb-8 pt-2 border-t border-cyan-100/80 space-y-6 animate-fadeIn">
                  
                  {/* Overview Text */}
                  <div className="p-4 rounded-xl bg-white border border-cyan-200/60 shadow-xs">
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      {section.overview}
                    </p>
                  </div>

                  {/* Key Highlights Bullet Chips */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-800 mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
                      <span>Key Technical Capabilities:</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {section.keyPoints.map((point, idx) => (
                        <div 
                          key={idx} 
                          className="flex items-start gap-2 p-2.5 rounded-xl bg-cyan-50/60 border border-cyan-100 text-xs text-slate-800 font-medium"
                        >
                          <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Specifications Table (if provided) */}
                  {section.specs && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-800 flex items-center gap-1.5">
                        <Table className="w-3.5 h-3.5 text-cyan-600" />
                        <span>Standard Technical Specifications:</span>
                      </h4>
                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                            <tr>
                              {section.specs.headers.map((h, idx) => (
                                <th key={idx} className="p-2.5 whitespace-nowrap">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 bg-white">
                            {section.specs.rows.map((row, rIdx) => (
                              <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                                {row.map((cell, cIdx) => (
                                  <td 
                                    key={cIdx} 
                                    className={`p-2.5 whitespace-nowrap ${
                                      cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-600'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Detailed Feature Blocks */}
                  {section.features && section.features.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {section.features.map((feat, fIdx) => (
                        <div 
                          key={fIdx} 
                          className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2"
                        >
                          <h5 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1.5 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-cyan-500" />
                            <span>{feat.title}</span>
                          </h5>
                          <ul className="space-y-1.5 text-xs text-slate-600">
                            {feat.items.map((item, iIdx) => (
                              <li key={iIdx} className="flex items-start gap-1.5">
                                <span className="text-cyan-600 font-bold">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Applications Chips */}
                  {section.applications && (
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-500 mr-1 flex items-center gap-1">
                        <Factory className="w-3.5 h-3.5" />
                        <span>Industries:</span>
                      </span>
                      {section.applications.map((app, aIdx) => (
                        <span 
                          key={aIdx} 
                          className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* WhatsApp Quick Action Button */}
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => handleWhatsApp(section.whatsappMessage)}
                      className="py-2.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 hover:scale-102 active:scale-98"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Quote for {section.title}</span>
                    </button>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
