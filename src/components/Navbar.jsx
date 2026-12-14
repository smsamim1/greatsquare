import React, { useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight, FileText, Globe } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { EQUIPMENT_CATEGORIES, EXCLUSIVE_SYSTEMS } from '../data/medtechData';
import { LANGUAGES, TRANSLATIONS } from '../data/translations';

export default function Navbar({
  currentPage,
  onNavigate,
  onSelectRegTab,
  onSelectCategory,
  onOpenQuote,
  lang,
  setLang,
  t,
}) {
  const [activeDropdown, setActiveDropdown] = useState(null); // 'reg' | 'sys' | 'lang' | null
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const safeT = t || TRANSLATIONS.en;

  const handleNav = (pageId) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(pageId);
  };

  const currentLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  // Uniform styling for every desktop navigation item
  const getNavButtonClass = (isActive, isHoveredOrOpen = false) => {
    const base =
      'px-3.5 py-2 rounded-lg text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 flex items-center gap-1.5';
    if (isActive) {
      return `${base} bg-[#0B192C] text-white`;
    }
    if (isHoveredOrOpen) {
      return `${base} bg-slate-100 text-[#0B192C]`;
    }
    return `${base} text-slate-800 hover:bg-slate-100 hover:text-[#0B192C]`;
  };

  return (
    <header
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-300 shadow-xs"
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[70px] flex items-center justify-between gap-4">
        {/* Brand Logo (Only Great Square) */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center text-left shrink-0"
          aria-label="Great Square Home"
        >
          <BrandLogo
            src="/logos/great-square.png"
            alt="GREAT SQUARE"
            className="h-4 sm:h-[18px] max-w-[155px] sm:max-w-[175px] w-auto"
          />
        </button>

        {/* Desktop Navigation (Uniform Hover & Active Behavior) */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center space-x-1 shrink-0"
        >
          <button
            type="button"
            onMouseEnter={() => setActiveDropdown(null)}
            onClick={() => handleNav('home')}
            className={getNavButtonClass(currentPage === 'home')}
          >
            <span>{safeT.navHome}</span>
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveDropdown(null)}
            onClick={() => handleNav('about')}
            className={getNavButtonClass(currentPage === 'about')}
          >
            <span>{safeT.navAbout}</span>
          </button>

          {/* Regulatory Standards Trigger */}
          <div className="relative" onMouseEnter={() => setActiveDropdown('reg')}>
            <button
              type="button"
              onClick={() => handleNav('regulatory')}
              className={getNavButtonClass(
                currentPage === 'regulatory',
                activeDropdown === 'reg'
              )}
            >
              <span>{safeT.navRegulatory}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                  activeDropdown === 'reg' ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          <button
            type="button"
            onMouseEnter={() => setActiveDropdown(null)}
            onClick={() => handleNav('classification')}
            className={getNavButtonClass(currentPage === 'classification')}
          >
            <span>{safeT.navClassification}</span>
          </button>

          {/* Exclusive Systems Trigger */}
          <div className="relative" onMouseEnter={() => setActiveDropdown('sys')}>
            <button
              type="button"
              onClick={() => handleNav('systems')}
              className={getNavButtonClass(
                currentPage === 'systems',
                activeDropdown === 'sys'
              )}
            >
              <span>{safeT.navSystems}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                  activeDropdown === 'sys' ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Right Controls: Language Switcher + Request Catalog CTA */}
        <div
          className="hidden lg:flex items-center gap-2.5 shrink-0"
          onMouseEnter={() => {
            if (activeDropdown !== 'lang') setActiveDropdown(null);
          }}
        >
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setActiveDropdown(activeDropdown === 'lang' ? null : 'lang')
              }
              className="px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-100 bg-slate-50 text-xs font-semibold text-[#0B192C] flex items-center gap-1.5 whitespace-nowrap transition-colors duration-150"
            >
              <Globe className="w-3.5 h-3.5 text-blue-700 shrink-0" />
              <span>{currentLangObj.native || currentLangObj.label}</span>
              <ChevronDown
                className={`w-3 h-3 text-slate-600 shrink-0 transition-transform duration-150 ${
                  activeDropdown === 'lang' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {activeDropdown === 'lang' && (
              <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl border border-slate-300 shadow-xl py-1.5 z-50">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setLang(item.code);
                      setActiveDropdown(null);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-semibold flex items-center justify-between hover:bg-slate-100 transition-colors ${
                      lang === item.code
                        ? 'text-blue-700 bg-blue-50/70'
                        : 'text-slate-800'
                    }`}
                  >
                    <span>{item.label}</span>
                    {lang === item.code && <span>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote('Complete Product Catalog & Price List')}
            className="bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors duration-150 shadow-xs flex items-center gap-1.5 whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>{safeT.requestCatalog}</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="lg:hidden text-[#0B192C] p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* MEGA DROPDOWN 1: REGULATORY STANDARDS */}
      {activeDropdown === 'reg' && (
        <div
          className="hidden lg:block bg-white border-t border-b border-slate-300 shadow-2xl py-7 px-6"
          onMouseEnter={() => setActiveDropdown('reg')}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                International Medical Device Approvals
              </span>
              <button
                type="button"
                onClick={() => handleNav('regulatory')}
                className="text-xs font-bold text-blue-700 hover:underline flex items-center gap-1"
              >
                Compare All Standards <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-5">
              <button
                type="button"
                onClick={() => {
                  setActiveDropdown(null);
                  onSelectRegTab('EU_MDR');
                }}
                className="text-left p-5 rounded-xl bg-blue-50/70 hover:bg-blue-100/70 border border-blue-200 transition group"
              >
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-700 text-white">
                  EU 2017/745
                </span>
                <h4 className="mt-2.5 text-base font-bold text-[#0B192C] group-hover:text-blue-700">
                  EU MDR Certified
                </h4>
                <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                  European Notified Body audited devices meeting strict clinical safety standards.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveDropdown(null);
                  onSelectRegTab('US_FDA');
                }}
                className="text-left p-5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-300 transition group"
              >
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#0B192C] text-white">
                  21 CFR
                </span>
                <h4 className="mt-2.5 text-base font-bold text-[#0B192C] group-hover:text-blue-700">
                  US FDA Cleared / PMA
                </h4>
                <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                  FDA 510(k) and Premarket Approved systems validated for clinical accuracy.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveDropdown(null);
                  onSelectRegTab('CHINA_NMPA');
                }}
                className="text-left p-5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-300 transition group"
              >
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-700 text-white">
                  GB/T &amp; Lab Tested
                </span>
                <h4 className="mt-2.5 text-base font-bold text-[#0B192C] group-hover:text-blue-700">
                  China NMPA Approved
                </h4>
                <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                  Accredited lab type-tested and clinically validated systems from Shenzhen.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveDropdown(null);
                  onSelectRegTab('ROA');
                }}
                className="text-left p-5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-300 transition group"
              >
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-700 text-white">
                  Export &amp; FSC
                </span>
                <h4 className="mt-2.5 text-base font-bold text-[#0B192C] group-hover:text-blue-700">
                  RoA &amp; Import Readiness
                </h4>
                <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                  Legalized Free Sale Certificates (FSC) and turnkey hospital delivery documentation.
                </p>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MEGA DROPDOWN 2: EXCLUSIVE SYSTEMS */}
      {activeDropdown === 'sys' && (
        <div
          className="hidden lg:block bg-white border-t border-b border-slate-300 shadow-2xl py-7 px-6"
          onMouseEnter={() => setActiveDropdown('sys')}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Browse Certified Equipment by Clinical Department
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveDropdown(null);
                  onSelectCategory('All');
                }}
                className="text-xs font-bold text-blue-700 hover:underline flex items-center gap-1"
              >
                {safeT.viewAllSystems} ({EXCLUSIVE_SYSTEMS.length}) <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3.5">
              {EQUIPMENT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveDropdown(null);
                    onSelectCategory(cat.id);
                  }}
                  className="text-left p-4 rounded-xl bg-slate-50 hover:bg-blue-50/80 border border-slate-300 hover:border-blue-400 transition flex items-center justify-between group"
                >
                  <div>
                    <span className="text-[10px] font-bold text-blue-700 block">
                      {cat.num}
                    </span>
                    <span className="text-xs font-bold text-[#0B192C] group-hover:text-blue-700">
                      {cat.name}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-700 transition" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-300 px-6 py-5 space-y-2 shadow-xl">
          {[
            { id: 'home', label: safeT.navHome },
            { id: 'about', label: safeT.navAbout },
            { id: 'regulatory', label: safeT.navRegulatory },
            { id: 'classification', label: safeT.navClassification },
            { id: 'systems', label: safeT.navSystems },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold ${
                currentPage === item.id
                  ? 'bg-[#0B192C] text-white'
                  : 'text-slate-800 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}

          {/* Mobile Language Selector */}
          <div className="pt-2 flex flex-wrap gap-1.5">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  lang === l.code
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-slate-50 text-slate-800 border-slate-300'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote('Complete Product Catalog & Price List');
              }}
              className="w-full bg-blue-700 text-white py-3 rounded-lg text-sm font-bold"
            >
              {safeT.requestCatalog}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}