import React, { useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight, FileText, Globe } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { getMedtechData } from '../data/medtechData';
import { LANGUAGES, TRANSLATIONS } from '../data/translations';

const NAV_DROPDOWN_I18N = {
  en: {
    regHeader: 'International Medical Device Approvals',
    compareAll: 'Compare All Standards',
    sysHeader: 'Browse Certified Equipment by Clinical Department',
    euBadge: 'EU 2017/745',
    euTitle: 'EU MDR Certified',
    euDesc: 'European Notified Body audited devices meeting strict clinical safety standards.',
    fdaBadge: '21 CFR',
    fdaTitle: 'US FDA Cleared / PMA',
    fdaDesc: 'FDA 510(k) and Premarket Approved systems validated for clinical accuracy.',
    nmpaBadge: 'GB/T & Lab Tested',
    nmpaTitle: 'China NMPA Approved',
    nmpaDesc: 'Accredited lab type-tested and clinically validated systems from Shenzhen.',
    roaBadge: 'Export & FSC',
    roaTitle: 'RoA & Import Readiness',
    roaDesc: 'Legalized Free Sale Certificates (FSC) and turnkey hospital delivery documentation.',
  },
  bn: {
    regHeader: 'আন্তর্জাতিক মেডিকেল ডিভাইস অনুমোদনসমূহ',
    compareAll: 'সব স্ট্যান্ডার্ড তুলনা করুন',
    sysHeader: 'ক্লিনিক্যাল বিভাগ অনুযায়ী সার্টিফাইড ইকুইপমেন্ট দেখুন',
    euBadge: 'EU 2017/745',
    euTitle: 'EU MDR সার্টিফাইড',
    euDesc: 'কঠোর ক্লিনিক্যাল নিরাপত্তা মানদণ্ড পূরণকারী ইউরোপীয় নোটিফায়েড বডি অডিটকৃত ডিভাইস।',
    fdaBadge: '21 CFR',
    fdaTitle: 'US FDA ক্লিয়ার্ড / PMA',
    fdaDesc: 'ক্লিনিক্যাল নির্ভুলতার জন্য বৈধকৃত FDA 510(k) এবং প্রিমার্কেট অনুমোদিত সিস্টেম।',
    nmpaBadge: 'GB/T ও ল্যাব পরীক্ষিত',
    nmpaTitle: 'China NMPA অনুমোদিত',
    nmpaDesc: 'শেনজেন থেকে স্বীকৃত ল্যাবে টাইপ-টেস্টেড এবং ক্লিনিক্যালি যাচাইকৃত সিস্টেম।',
    roaBadge: 'এক্সপোর্ট ও FSC',
    roaTitle: 'RoA ও আমদানি প্রস্তুতি',
    roaDesc: 'সত্যায়িত ফ্রি সেল সার্টিফিকেট (FSC) এবং টার্নকি হাসপাতাল ডেলিভারি ডকুমেন্টেশন।',
  },
  zh: {
    regHeader: '国际医疗器械认证标准',
    compareAll: '对比所有认证标准',
    sysHeader: '按临床科室浏览认证医疗设备',
    euBadge: 'EU 2017/745',
    euTitle: '欧盟 EU MDR 认证',
    euDesc: '经欧盟公告机构审核，符合严格临床安全标准的医疗器械。',
    fdaBadge: '21 CFR',
    fdaTitle: '美国 FDA 510(k) / PMA',
    fdaDesc: '经过临床准确性验证的 FDA 510(k) 及上市前批准（PMA）系统。',
    nmpaBadge: 'GB/T 实验室检测',
    nmpaTitle: '中国 NMPA 认证',
    nmpaDesc: '源自深圳，经权威实验室型式检验及临床验证的医疗系统。',
    roaBadge: '出口与 FSC 认证',
    roaTitle: 'RoA 进口准入支持',
    roaDesc: '经认证的自由销售证明（FSC）及全套医院交钥匙清关文件。',
  },
  ar: {
    regHeader: 'الاعتمادات الدولية للأجهزة الطبية',
    compareAll: 'مقارنة جميع المعايير',
    sysHeader: 'تصفح المعدات المعتمدة حسب القسم السريري',
    euBadge: 'EU 2017/745',
    euTitle: 'معتمد من EU MDR',
    euDesc: 'أجهزة مدققة من الهيئات الأوروبية المبلغة وتلبي معايير السلامة السريرية الصارمة.',
    fdaBadge: '21 CFR',
    fdaTitle: 'مرخص من US FDA / PMA',
    fdaDesc: 'أنظمة حاصلة على ترخيص FDA 510(k) ومعتمدة للدقة السريرية.',
    nmpaBadge: 'GB/T ومختبر معتمد',
    nmpaTitle: 'معتمد من China NMPA',
    nmpaDesc: 'أنظمة من شنتشن مختبرة في مختبرات معتمدة ومجربة سريريًا.',
    roaBadge: 'التصدير و FSC',
    roaTitle: 'جاهزية RoA والاستيراد',
    roaDesc: 'شهادات بيع حر مصدقة (FSC) ووثائق تسليم متكاملة للمستشفيات.',
  },
  ru: {
    regHeader: 'Международные сертификации медизделий',
    compareAll: 'Сравнить все стандарты',
    sysHeader: 'Сертифицированное оборудование по клиническим отделениям',
    euBadge: 'EU 2017/745',
    euTitle: 'Сертификация EU MDR',
    euDesc: 'Оборудование, проверенное нотифицированным органом ЕС по строгим стандартам безопасности.',
    fdaBadge: '21 CFR',
    fdaTitle: 'Одобрение US FDA / PMA',
    fdaDesc: 'Системы с разрешением FDA 510(k) и PMA, подтвердившие клиническую точность.',
    nmpaBadge: 'GB/T и лаб. тесты',
    nmpaTitle: 'Одобрение China NMPA',
    nmpaDesc: 'Системы из Шэньчжэня, прошедшие типовые лабораторные и клинические испытания.',
    roaBadge: 'Экспорт и FSC',
    roaTitle: 'Готовность к импорту (RoA)',
    roaDesc: 'Легализованные сертификаты свободной продажи (FSC) и полный пакет документов для клиник.',
  },
  fr: {
    regHeader: 'Homologations internationales de dispositifs médicaux',
    compareAll: 'Comparer toutes les normes',
    sysHeader: 'Parcourir les équipements certifiés par service clinique',
    euBadge: 'EU 2017/745',
    euTitle: 'Certifié EU MDR',
    euDesc: 'Dispositifs audités par un organisme notifié européen répondant aux normes cliniques strictes.',
    fdaBadge: '21 CFR',
    fdaTitle: 'Homologué US FDA / PMA',
    fdaDesc: 'Systèmes autorisés FDA 510(k) et PMA validés pour leur précision clinique.',
    nmpaBadge: 'GB/T & Testé en labo',
    nmpaTitle: 'Approuvé China NMPA',
    nmpaDesc: 'Systèmes de Shenzhen testés en laboratoire accrédité et validés cliniquement.',
    roaBadge: 'Export & FSC',
    roaTitle: 'Préparation RoA & Import',
    roaDesc: 'Certificats de libre vente (FSC) légalisés et documentation clé en main pour hôpitaux.',
  },
  es: {
    regHeader: 'Aprobaciones internacionales de dispositivos médicos',
    compareAll: 'Comparar todos los estándares',
    sysHeader: 'Explorar equipos certificados por departamento clínico',
    euBadge: 'EU 2017/745',
    euTitle: 'Certificado EU MDR',
    euDesc: 'Dispositivos auditados por organismo notificado europeo bajo estrictas normas clínicas.',
    fdaBadge: '21 CFR',
    fdaTitle: 'Autorizado US FDA / PMA',
    fdaDesc: 'Sistemas con autorización FDA 510(k) y PMA validados en precisión clínica.',
    nmpaBadge: 'GB/T y lab. acreditado',
    nmpaTitle: 'Aprobado China NMPA',
    nmpaDesc: 'Sistemas de Shenzhen probados en laboratorio acreditado y validados clínicamente.',
    roaBadge: 'Exportación y FSC',
    roaTitle: 'Preparación RoA e Importación',
    roaDesc: 'Certificados de libre venta (FSC) legalizados y documentación llave en mano.',
  },
  de: {
    regHeader: 'Internationale Medizinprodukte-Zulassungen',
    compareAll: 'Alle Standards vergleichen',
    sysHeader: 'Zertifizierte Medizintechnik nach Fachabteilung durchsuchen',
    euBadge: 'EU 2017/745',
    euTitle: 'EU MDR-zertifiziert',
    euDesc: 'Von Benannten Stellen geprüfte Geräte nach strengen europäischen Sicherheitsstandards.',
    fdaBadge: '21 CFR',
    fdaTitle: 'US FDA 510(k) / PMA',
    fdaDesc: 'FDA-zugelassene Systeme mit validierter klinischer Mess- und Diagnosegenauigkeit.',
    nmpaBadge: 'GB/T & Laborgeprüft',
    nmpaTitle: 'China NMPA-zugelassen',
    nmpaDesc: 'In akkreditierten Laboren typgeprüfte und klinisch validierte Systeme aus Shenzhen.',
    roaBadge: 'Export & FSC',
    roaTitle: 'RoA & Importbereitschaft',
    roaDesc: 'Legalisierte Freiverkaufszertifikate (FSC) und schlüsselfertige Klinikdokumentation.',
  },
};

export default function Navbar({
  currentPage,
  onNavigate,
  onSelectRegTab,
  onSelectCategory,
  onOpenQuote,
  lang = 'en',
  setLang,
  t,
}) {
  const [activeDropdown, setActiveDropdown] = useState(null); // 'reg' | 'sys' | 'lang' | null
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const safeT = t || TRANSLATIONS.en;
  const dropT = NAV_DROPDOWN_I18N[lang] || NAV_DROPDOWN_I18N.en;
  const { categories, systems } = getMedtechData(lang);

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
                {safeT.navRegDropdownHeader || dropT.regHeader}
              </span>
              <button
                type="button"
                onClick={() => handleNav('regulatory')}
                className="text-xs font-bold text-blue-700 hover:underline flex items-center gap-1"
              >
                {safeT.navCompareStandards || dropT.compareAll}{' '}
                <ArrowRight className="w-3.5 h-3.5" />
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
                  {dropT.euBadge}
                </span>
                <h4 className="mt-2.5 text-base font-bold text-[#0B192C] group-hover:text-blue-700">
                  {safeT.navRegEuTitle || dropT.euTitle}
                </h4>
                <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                  {safeT.navRegEuDesc || dropT.euDesc}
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
                  {dropT.fdaBadge}
                </span>
                <h4 className="mt-2.5 text-base font-bold text-[#0B192C] group-hover:text-blue-700">
                  {safeT.navRegFdaTitle || dropT.fdaTitle}
                </h4>
                <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                  {safeT.navRegFdaDesc || dropT.fdaDesc}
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
                  {dropT.nmpaBadge}
                </span>
                <h4 className="mt-2.5 text-base font-bold text-[#0B192C] group-hover:text-blue-700">
                  {safeT.navRegNmpaTitle || dropT.nmpaTitle}
                </h4>
                <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                  {safeT.navRegNmpaDesc || dropT.nmpaDesc}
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
                  {dropT.roaBadge}
                </span>
                <h4 className="mt-2.5 text-base font-bold text-[#0B192C] group-hover:text-blue-700">
                  {safeT.navRegRoaTitle || dropT.roaTitle}
                </h4>
                <p className="mt-1.5 text-xs text-slate-700 leading-relaxed">
                  {safeT.navRegRoaDesc || dropT.roaDesc}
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
                {safeT.navSysDropdownHeader || dropT.sysHeader}
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveDropdown(null);
                  onSelectCategory('All');
                }}
                className="text-xs font-bold text-blue-700 hover:underline flex items-center gap-1"
              >
                {safeT.viewAllSystems} ({systems.length}){' '}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3.5">
              {categories.map((cat) => (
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