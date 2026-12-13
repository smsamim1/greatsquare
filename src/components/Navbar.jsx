import React, { useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { CLINICAL_SPECIALTIES } from '../data/medtechData';

export default function Navbar({
  currentPage,
  onNavigate,
  onSelectRegTab,
  onSelectSpecialty,
  onOpenQuote,
}) {
  const [regMenuOpen, setRegMenuOpen] = useState(false);
  const [sysMenuOpen, setSysMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (pageId) => {
    setRegMenuOpen(false);
    setSysMenuOpen(false);
    setMobileMenuOpen(false);
    onNavigate(pageId);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-[74px] flex items-center justify-between">
        {/* LOGO PLACEHOLDER - Put public/logo.png to display automatically */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="h-10 min-w-[42px] px-2 rounded-lg bg-navy-900 text-white flex items-center justify-center overflow-hidden shadow-sm">
            <img
              src="/logo.png"
              alt="Great Square Logo"
              className="h-8 w-auto object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextSibling.style.display = 'block';
              }}
            />
            <span className="hidden text-xs font-extrabold tracking-tighter text-blue-300">
              GS
            </span>
          </div>
          <div>
            <span className="text-lg font-extrabold tracking-wider text-navy-900 block leading-none">
              GREAT SQUARE
            </span>
            <span className="text-[10px] tracking-[0.16em] text-brand-blue font-bold uppercase block mt-1">
              Square MedTech Group
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-2 text-[13px] font-semibold">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`px-3.5 py-2 rounded-lg transition focus:outline-none ${
              currentPage === 'home'
                ? 'bg-navy-900 text-white font-bold shadow-sm'
                : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => handleNav('about')}
            className={`px-3.5 py-2 rounded-lg transition focus:outline-none ${
              currentPage === 'about'
                ? 'bg-navy-900 text-white font-bold shadow-sm'
                : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
            }`}
          >
            About Us
          </button>

          {/* 1. REGULATORY STANDARDS DROPDOWN (Purely CE, FDA, NMPA, RoA/DGDA) */}
          <div
            className="relative py-4"
            onMouseEnter={() => setRegMenuOpen(true)}
            onMouseLeave={() => setRegMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleNav('regulatory')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition focus:outline-none ${
                currentPage === 'regulatory'
                  ? 'bg-navy-900 text-white font-bold shadow-sm'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
              }`}
            >
              Regulatory Standards <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {regMenuOpen && (
              <div className="fixed left-0 right-0 top-[74px] bg-white border-t border-b border-slate-200 shadow-2xl py-8 px-6 z-50">
                <div className="max-w-7xl mx-auto">
                  <div className="flex items-center justify-between pb-3 mb-5 border-b border-slate-100">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                      Global Medical Device Approvals & Bangladesh DGDA Alignment
                    </span>
                    <button
                      type="button"
                      onClick={() => handleNav('regulatory')}
                      className="text-xs font-bold text-brand-blue hover:underline flex items-center gap-1"
                    >
                      Compare All Regulatory Pathways <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-5">
                    <button
                      type="button"
                      onClick={() => {
                        setRegMenuOpen(false);
                        onSelectRegTab('CE');
                      }}
                      className="text-left p-5 rounded-xl bg-blue-50/80 hover:bg-blue-100/70 border border-blue-200 transition group"
                    >
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-brand-blue text-white">
                        BD Hospital Priority
                      </span>
                      <h4 className="mt-2.5 text-base font-bold text-navy-900 group-hover:text-brand-blue">
                        CE MDR (EU 2017/745)
                      </h4>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        European Notified Body certified systems—most widely accepted by corporate hospitals in Bangladesh.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setRegMenuOpen(false);
                        onSelectRegTab('FDA');
                      }}
                      className="text-left p-5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition group"
                    >
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-navy-900 text-white">
                        US Gold Standard
                      </span>
                      <h4 className="mt-2.5 text-base font-bold text-navy-900 group-hover:text-brand-blue">
                        US FDA Cleared / PMA
                      </h4>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        FDA 510(k) & Premarket Approved technologies for tertiary cardiac, neuro, and imaging centers.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setRegMenuOpen(false);
                        onSelectRegTab('NMPA');
                      }}
                      className="text-left p-5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition group"
                    >
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-700 text-white">
                        Shenzhen R&D Hub
                      </span>
                      <h4 className="mt-2.5 text-base font-bold text-navy-900 group-hover:text-brand-blue">
                        NMPA (China) Approved
                      </h4>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        National lab type-tested & clinically validated high-tech systems from Shenzhen’s R&D hub.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setRegMenuOpen(false);
                        onSelectRegTab('ROA');
                      }}
                      className="text-left p-5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition group"
                    >
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-emerald-700 text-white">
                        Local Import Ready
                      </span>
                      <h4 className="mt-2.5 text-base font-bold text-navy-900 group-hover:text-brand-blue">
                        RoA & DGDA Bangladesh
                      </h4>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        Legalized Free Sale Certificates (FSC) & full DGDA regulatory registration support in Dhaka.
                      </p>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. DEDICATED DEVICE CLASSIFICATION LINK */}
          <button
            type="button"
            onClick={() => handleNav('classification')}
            className={`px-3.5 py-2 rounded-lg transition focus:outline-none ${
              currentPage === 'classification'
                ? 'bg-navy-900 text-white font-bold shadow-sm'
                : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
            }`}
          >
            Device Classification
          </button>

          {/* 3. EXCLUSIVE SYSTEMS DROPDOWN (By Clinical Specialty) */}
          <div
            className="relative py-4"
            onMouseEnter={() => setSysMenuOpen(true)}
            onMouseLeave={() => setSysMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleNav('systems')}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition focus:outline-none ${
                currentPage === 'systems'
                  ? 'bg-navy-900 text-white font-bold shadow-sm'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-navy-900'
              }`}
            >
              Exclusive Systems <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {sysMenuOpen && (
              <div className="fixed left-0 right-0 top-[74px] bg-white border-t border-b border-slate-200 shadow-2xl py-8 px-6 z-50">
                <div className="max-w-7xl mx-auto">
                  <div className="flex items-center justify-between pb-3 mb-5 border-b border-slate-100">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                      Browse Exclusive Clinical Equipment by Medical Specialty
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSysMenuOpen(false);
                        onSelectSpecialty('All Specialties');
                      }}
                      className="text-xs font-bold text-brand-blue hover:underline flex items-center gap-1"
                    >
                      View All Exclusive Systems <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {CLINICAL_SPECIALTIES.filter((s) => s !== 'All Specialties').map((spec) => (
                      <button
                        key={spec}
                        type="button"
                        onClick={() => {
                          setSysMenuOpen(false);
                          onSelectSpecialty(spec);
                        }}
                        className="text-left p-4 rounded-xl bg-slate-50 hover:bg-blue-50/80 border border-slate-200/80 hover:border-brand-blue/40 transition flex items-center justify-between group"
                      >
                        <span className="text-sm font-bold text-navy-900 group-hover:text-brand-blue">
                          {spec}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-blue transition" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center">
          <button
            type="button"
            onClick={() => onOpenQuote('Technical Dossier & Hospital Procurement Inquiry')}
            className="bg-brand-blue hover:bg-blue-700 text-white text-xs font-bold tracking-wide px-5 py-2.5 rounded-lg transition shadow-sm flex items-center gap-2 focus:outline-none"
          >
            <ShieldCheck className="w-4 h-4" />
            Request Dossier
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="lg:hidden text-navy-900 p-2 focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-5 space-y-2 shadow-xl">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About Us' },
            { id: 'regulatory', label: 'Regulatory Standards (CE / FDA / NMPA)' },
            { id: 'classification', label: 'Device Classification (Class I – III)' },
            { id: 'systems', label: 'Exclusive Systems' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold ${
                currentPage === item.id
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-800 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote('Technical Dossier & Hospital Procurement Inquiry');
              }}
              className="w-full bg-brand-blue text-white py-3 rounded-lg text-sm font-bold"
            >
              Request Technical Dossier
            </button>
          </div>
        </div>
      )}
    </header>
  );
}