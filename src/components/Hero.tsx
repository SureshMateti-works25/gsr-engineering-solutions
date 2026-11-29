import React from 'react';
import { 
  ArrowRight, 
  Pill, 
  FlaskConical, 
  Utensils, 
  Factory, 
  Cpu, 
  Droplets,
  CheckCircle2,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { industryDomainsData } from '../data/domains';

interface HeroProps {
  onSelectDomain: (domainId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  onSelectDomain
}) => {
  const getDomainIcon = (iconName: string) => {
    switch (iconName) {
      case 'Pill': return Pill;
      case 'FlaskConical': return FlaskConical;
      case 'Utensils': return Utensils;
      case 'Factory': return Factory;
      case 'Cpu': return Cpu;
      case 'Droplets': return Droplets;
      default: return Factory;
    }
  };

  const scrollToSelectIndustry = () => {
    const el = document.getElementById('select-industry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative bg-gradient-to-b from-blue-50/70 via-white to-slate-50 border-b border-slate-200">
      
      {/* TOP HERO BRANDING: Logo, Company Name & Mission Statement (Full mobile screen height before scroll/tap) */}
      <div className="relative min-h-[calc(100svh-4rem)] sm:min-h-0 sm:py-10 lg:py-14 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Subtle Ambient Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-64 bg-gradient-to-r from-blue-100/60 via-cyan-100/50 to-amber-100/50 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center space-y-5 sm:space-y-6">
          
          {/* Logo */}
          <div className="w-28 h-28 sm:w-32 sm:h-32 bg-white rounded-3xl border-2 border-slate-200/80 shadow-xl flex items-center justify-center p-2.5 sm:p-3 transition-transform hover:scale-105">
            <img 
              src="./gsr-logo.png?v=20261125-v2" 
              alt="GSR Engineering Solutions Logo" 
              className="w-full h-full object-contain"
            />
          </div>

          {/* Company Name */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              <span className="text-[#0a2569]">GSR</span> Engineering Solutions
            </h1>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0a2569] text-[11px] sm:text-xs font-extrabold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Industrial Spares • OEM Automation • Turnkey Utilities</span>
            </div>
          </div>

          {/* Mission Statement */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 font-medium leading-relaxed max-w-2xl px-1">
            Empowering manufacturing plants, process refineries, and industrial utilities with 100% genuine OEM components, precision power transmission, and rapid technical support—delivering reliability, zero downtime, and end-to-end engineering excellence.
          </p>

          {/* Tap / Scroll CTA to Select Industry */}
          <button
            type="button"
            onClick={scrollToSelectIndustry}
            className="pt-2 group inline-flex flex-col items-center gap-2 focus:outline-none cursor-pointer"
          >
            <span className="px-6 py-3 rounded-2xl bg-[#0a2569] hover:bg-blue-800 text-white font-extrabold text-sm shadow-lg shadow-blue-900/20 flex items-center gap-2 transition-all group-hover:scale-105 active:scale-95">
              <span>Select Your Industry</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </span>
            <span className="text-[11px] font-semibold text-slate-400 sm:hidden">
              Tap or scroll down to explore industries
            </span>
          </button>

        </div>
      </div>

      {/* SELECT YOUR INDUSTRY SECTION */}
      <div id="select-industry" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-10 sm:pb-16 border-t border-slate-200/70 scroll-mt-16 sm:scroll-mt-20">
        
        {/* Simpler, Compact Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Select Your <span className="text-[#0a2569]">Industry</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
            Choose your industry to explore certified process components, high-torque machinery spares, and plant maintenance consumables.
          </p>
        </div>

        {/* DOMAIN CARDS GRID - 6 Industry Verticals */}
        <div id="domains" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {industryDomainsData.map((domain) => {
            const Icon = getDomainIcon(domain.iconName);
            const totalItems = domain.specificProductIds.length + domain.commonProductIds.length;

            return (
              <div
                key={domain.id}
                onClick={() => onSelectDomain(domain.id)}
                className="group relative bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 hover:border-blue-400 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-1"
              >
                <div>
                  {/* Top Header inside card */}
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${domain.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-base sm:text-lg text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1">
                          {domain.name.split(',')[0]}
                        </h3>
                        <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md inline-block">
                          {domain.badge}
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-lg shrink-0">
                      {totalItems} Items
                    </span>
                  </div>

                  {/* Tagline / Key Spares */}
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                    {domain.tagline}
                  </p>
                </div>

                {/* Bottom Action CTA */}
                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0a2569] group-hover:text-blue-600 transition-colors">
                  <span className="flex items-center gap-1.5 text-slate-500 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Process + Common Spares</span>
                  </span>
                  <span className="flex items-center gap-1 text-blue-700 font-extrabold group-hover:translate-x-1 transition-transform">
                    <span>Open Catalog</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Trust Pillars Bar */}
        <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          <div className="p-3 bg-white/70 rounded-xl border border-slate-200/60 shadow-2xs">
            <div className="font-extrabold text-sm sm:text-base text-[#0a2569]">6 Core Industries</div>
            <div className="text-[11px] text-slate-500">Industry-Tailored Spares</div>
          </div>
          <div className="p-3 bg-white/70 rounded-xl border border-slate-200/60 shadow-2xs">
            <div className="font-extrabold text-sm sm:text-base text-[#0a2569]">60+ Product Lines</div>
            <div className="text-[11px] text-slate-500">Ready Stock & Custom Fab</div>
          </div>
          <div className="p-3 bg-white/70 rounded-xl border border-slate-200/60 shadow-2xs">
            <div className="font-extrabold text-sm sm:text-base text-[#0a2569]">Genuine Spares</div>
            <div className="text-[11px] text-slate-500">100% Original MTC 3.1</div>
          </div>
          <div className="p-3 bg-white/70 rounded-xl border border-slate-200/60 shadow-2xs">
            <div className="font-extrabold text-sm sm:text-base text-emerald-700">Supply + Install + AMC</div>
            <div className="text-[11px] text-slate-500">Turnkey Plant Support</div>
          </div>
        </div>

      </div>
    </section>
  );
};
