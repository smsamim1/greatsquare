import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Building2,
  FileCheck2,
  Activity,
  Truck,
  Wrench,
} from 'lucide-react';
import { getMedtechData } from '../data/medtechData';

// Local device photos stored in /public/equipment/ matching EXCLUSIVE_SYSTEMS order (0 to 23)
const EQUIPMENT_IMAGES = [
  '/equipment/ultrasound-1.jpg',
  '/equipment/ultrasound-2.jpg',
  '/equipment/xray-1.jpg',
  '/equipment/xray-2.jpg',
  '/equipment/cardiology-1.jpg',
  '/equipment/cardiology-2.jpg',
  '/equipment/icu-1.jpg',
  '/equipment/icu-2.jpg',
  '/equipment/ot-1.jpg',
  '/equipment/ot-2.jpg',
  '/equipment/anesthesia-1.jpg',
  '/equipment/anesthesia-2.jpg',
  '/equipment/lab-1.jpg',
  '/equipment/lab-2.jpg',
  '/equipment/cssd-1.jpg',
  '/equipment/cssd-2.jpg',
  '/equipment/dental-1.jpg',
  '/equipment/dental-2.jpg',
  '/equipment/ophthalmology-1.jpg',
  '/equipment/ophthalmology-2.jpg',
  '/equipment/physio-1.jpg',
  '/equipment/physio-2.jpg',
  '/equipment/obgyn-1.jpg',
  '/equipment/obgyn-2.jpg',
];

const STEP_GRAPHICS = [Building2, FileCheck2, Activity, Truck, Wrench];

function CategorySvgIcon({ type }) {
  switch (type) {
    case 'ultrasound':
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" strokeLinecap="round" />
          <path d="M7 11c2-3 4-3 5 0s3 3 5 0" strokeLinecap="round" />
        </svg>
      );
    case 'xray':
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M12 7v10M8 10h8M9 14h6" strokeLinecap="round" />
        </svg>
      );
    case 'cardiology':
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          <path d="M6 12h3l1.5-3 3 6 1.5-3H18" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'icu':
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="2" y="5" width="20" height="13" rx="2" />
          <path d="M5 12h3l2-4 3 7 2-3h4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 21h6" strokeLinecap="round" />
        </svg>
      );
    case 'surgery':
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="7" cy="18" r="2.5" />
          <circle cx="13" cy="18" r="2.5" />
          <path d="M8.5 16L14 4M11.5 16L6 4" strokeLinecap="round" />
          <path d="M18 4v11l2 2v3h-2V15" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'anesthesia':
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M9 4h6M12 4v4" strokeLinecap="round" />
          <rect x="6" y="8" width="12" height="10" rx="2" />
          <path d="M9 13h6M12 18v3" strokeLinecap="round" />
        </svg>
      );
    case 'lab':
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M9 3h6M10 3v5l-5 9a2 2 0 001.7 3h10.6a2 2 0 001.7-3l-5-9V3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 14h9" strokeLinecap="round" />
        </svg>
      );
    case 'sterilization':
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 8v8M8 12h8" strokeLinecap="round" />
        </svg>
      );
    case 'dentistry':
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M8 3c-2.5 0-4 2-4 4.5 0 2.5 1 4.5 1.5 7.5.4 2.5 1 5 2.5 5s1.8-3 4-3 2.5 3 4 3 2.1-2.5 2.5-5c.5-3 1.5-5 1.5-7.5C20 5 18.5 3 16 3c-1.8 0-2.8 1-4 1s-2.2-1-4-1z" />
        </svg>
      );
    case 'ophthalmology':
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'rehab':
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="5" r="2" />
          <path d="M7 10h10M12 7v7l-3 6M12 14l3 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="7" r="3" />
          <path d="M6 20v-2a6 6 0 0112 0v2" strokeLinecap="round" />
          <path d="M12 13v4M10 15h4" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function HomePage({
  onNavigate,
  onSelectRegTab,
  onSelectCategory,
  onOpenQuote,
  lang = 'en',
  t,
}) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Sequential 5-stage process flow state
  const [activeStep, setActiveStep] = useState(0);
  const [isStepPaused, setIsStepPaused] = useState(false);

  const { categories, systems, uspSteps } = getMedtechData(lang);

  const HERO_SLIDES = [
    {
      id: 1,
      tag: t?.heroSlide1Tag || 'SQUARE MEDTECH • CERTIFIED MEDICAL EQUIPMENT',
      titleLine1: t?.heroSlide1Title1 || 'Globally Certified',
      titleHighlight: t?.heroSlide1Highlight || 'Diagnostic & Imaging Systems.',
      description:
        t?.heroSlide1Desc ||
        'Supplying hospitals and diagnostic centers with EU MDR, US FDA, and China NMPA approved ultrasound, digital X-ray, and cardiology systems.',
      image:
        'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1920&q=85',
      caption:
        t?.heroSlide1Caption || 'Diagnostic Ultrasound, Digital X-Ray & Cardiology',
    },
    {
      id: 2,
      tag: t?.heroSlide2Tag || 'OPERATING THEATER • ANESTHESIA & ICU',
      titleLine1: t?.heroSlide2Title1 || 'Precision Surgical &',
      titleHighlight: t?.heroSlide2Highlight || 'Critical Care Platforms.',
      description:
        t?.heroSlide2Desc ||
        'High-reliability electrosurgical generators, anesthesia workstations, and multiparameter ICU monitors backed by direct factory quality checks.',
      image:
        'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1920&q=85',
      caption:
        t?.heroSlide2Caption || 'Operating Theater, Anesthesia & Intensive Care',
    },
    {
      id: 3,
      tag: t?.heroSlide3Tag || 'LABORATORY • STERILIZATION • OUTPATIENT CARE',
      titleLine1: t?.heroSlide3Title1 || 'Automated Lab &',
      titleHighlight: t?.heroSlide3Highlight || 'Clinical CSSD Equipment.',
      description:
        t?.heroSlide3Desc ||
        '5-part hematology analyzers, automated biochemistry systems, Class B autoclaves, and outpatient specialty units with on-site installation.',
      image:
        'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1920&q=85',
      caption:
        t?.heroSlide3Caption || 'Clinical Laboratory, Sterilization & Specialty Clinics',
    },
  ];

  // Map every system to its exact local photo in /public/equipment/ before filtering featured items
  const systemsWithLocalImages = systems.map((item, globalIdx) => ({
    ...item,
    localImage: EQUIPMENT_IMAGES[globalIdx] || item.image,
  }));

  // Stepped 1-by-1 right-to-left carousel state
  const featuredSystems = systemsWithLocalImages.filter((item) => item.featured);
  const extendedSlides = [...featuredSystems, ...featuredSystems.slice(0, 4)];
  const [slideIndex, setSlideIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  // Hero banner auto-slide (4s)
  useEffect(() => {
    const heroTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(heroTimer);
  }, [HERO_SLIDES.length]);

  // Featured systems stepped 1-card slide every 3.5s (1 enters from right, 1 exits left)
  useEffect(() => {
    if (isCarouselPaused) return;
    const stepTimer = setInterval(() => {
      setIsAnimating(true);
      setSlideIndex((prev) => (prev >= featuredSystems.length ? 1 : prev + 1));
    }, 3500);
    return () => clearInterval(stepTimer);
  }, [isCarouselPaused, featuredSystems.length]);

  // Sequential step-by-step highlight flow (1 -> 2 -> 3 -> 4 -> 5)
  useEffect(() => {
    if (isStepPaused) return;
    const flowTimer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % uspSteps.length);
    }, 2500);
    return () => clearInterval(flowTimer);
  }, [isStepPaused, uspSteps.length]);

  const handleNextFeatured = () => {
    setIsAnimating(true);
    setSlideIndex((prev) => (prev >= featuredSystems.length ? 1 : prev + 1));
  };

  const handlePrevFeatured = () => {
    if (slideIndex === 0) {
      setIsAnimating(false);
      setSlideIndex(featuredSystems.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsAnimating(true);
          setSlideIndex(featuredSystems.length - 1);
        });
      });
    } else {
      setIsAnimating(true);
      setSlideIndex((prev) => prev - 1);
    }
  };

  const handleTrackTransitionEnd = () => {
    if (slideIndex >= featuredSystems.length) {
      setIsAnimating(false);
      setSlideIndex(0);
    }
  };

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <div className="bg-white">
      {/* 1. HERO BANNER */}
      <section aria-label="Hero Showcase" className="relative bg-[#071120] text-white overflow-hidden border-b border-slate-200">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.caption}
              className="w-full h-full object-cover object-center opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071120]/95 via-[#071120]/80 to-[#071120]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071120]/85 via-transparent to-[#071120]/30" />
          </div>
        ))}

        <div className="relative max-w-7xl mx-auto px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/15 backdrop-blur-md border border-white/25 text-sky-300 text-[11px] font-bold tracking-wide mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                {activeSlide.tag}
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
                {activeSlide.titleLine1}{' '}
                <span className="block text-sky-400">{activeSlide.titleHighlight}</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-slate-100 leading-relaxed max-w-xl">
                {activeSlide.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('regulatory')}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-lg inline-flex items-center gap-2 transition shadow-lg"
                >
                  {t?.heroExploreReg || 'Explore Regulatory Standards'} <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('systems')}
                  className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-lg transition"
                >
                  {t?.heroExploreSys || 'Explore Medical Systems'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <div className="bg-[#0B192C]/95 backdrop-blur-md border border-white/25 rounded-xl p-4 shadow-2xl">
                <div className="flex items-center justify-between pb-2.5 border-b border-white/15">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> {t?.heroQuickTitle || 'Global Compliance Verification'}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-bold">
                    {t?.heroQuickVerified || '100% Audited'}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectRegTab('EU_MDR')}
                    className="p-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-center transition"
                  >
                    <div className="text-xs font-extrabold text-white">EU MDR</div>
                    <div className="text-[10px] text-blue-100 mt-0.5">EU 2017/745</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectRegTab('US_FDA')}
                    className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-center transition"
                  >
                    <div className="text-xs font-extrabold text-white">US FDA</div>
                    <div className="text-[10px] text-slate-200 mt-0.5">510(k) / PMA</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectRegTab('CHINA_NMPA')}
                    className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-center transition"
                  >
                    <div className="text-xs font-extrabold text-white">China NMPA</div>
                    <div className="text-[10px] text-slate-200 mt-0.5">Lab Tested</div>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('classification')}
                  className="mt-3 w-full py-2.5 px-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-semibold text-white flex items-center justify-between transition"
                >
                  <span>{t?.heroQuickMatrix || 'View Device Classification Matrix'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-4 border-t border-white/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === currentSlide
                        ? 'w-8 bg-sky-400'
                        : 'w-2 bg-white/50 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
              <span className="hidden sm:inline-block text-xs text-slate-200 font-medium">
                {activeSlide.caption}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous"
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-blue-600 border border-white/20 text-white flex items-center justify-center transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next"
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-blue-600 border border-white/20 text-white flex items-center justify-center transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MEDICAL EQUIPMENT CATEGORIES */}
      <section aria-labelledby="categories-heading" className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2
                id="categories-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] tracking-tight"
              >
                {t?.catSectionTitle || 'Medical Equipment Categories'}
              </h2>
              <p className="mt-2 text-sm text-slate-700 max-w-2xl">
                {t?.catSectionSub ||
                  'Browse globally certified diagnostic, surgical, critical care, and laboratory systems across 12 clinical departments.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="text-xs font-bold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5 shrink-0"
            >
              {t?.viewAllSystems || 'View All Systems'} ({systems.length}) <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="relative bg-[#0B192C] hover:bg-[#132847] text-white rounded-xl p-6 text-center flex flex-col items-center justify-center min-h-[195px] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all group"
              >
                <span className="absolute top-4 left-5 text-2xl font-extrabold text-white/25 group-hover:text-white/35 transition">
                  {cat.num}
                </span>

                <div className="mb-3.5 transform group-hover:scale-105 transition">
                  <CategorySvgIcon type={cat.iconType} />
                </div>

                <h3 className="text-[15px] font-bold text-white tracking-wide">
                  {cat.name}
                </h3>

                <p className="mt-1.5 text-xs text-slate-200 leading-relaxed max-w-[215px]">
                  {cat.subtitle}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED EXCLUSIVE MEDICAL SYSTEMS — Clean 1-by-1 Right-to-Left Stepped Slide */}
      <section
        aria-labelledby="featured-heading"
        className="py-16 bg-slate-100/70 border-b border-slate-200"
        onMouseEnter={() => setIsCarouselPaused(true)}
        onMouseLeave={() => setIsCarouselPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <h2
                id="featured-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] tracking-tight"
              >
                {t?.featSectionTitle || 'Featured Exclusive Medical Systems'}
              </h2>
              <p className="mt-2 text-sm text-slate-700 max-w-2xl">
                {t?.featSectionSub ||
                  'Clinician-selected, factory-audited medical systems ready for hospital and diagnostic center deployment.'}
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handlePrevFeatured}
                aria-label="Previous system"
                className="w-10 h-10 rounded-lg bg-white border border-slate-300 hover:border-blue-600 text-[#0B192C] hover:text-blue-700 flex items-center justify-center shadow-sm transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextFeatured}
                aria-label="Next system"
                className="w-10 h-10 rounded-lg bg-white border border-slate-300 hover:border-blue-600 text-[#0B192C] hover:text-blue-700 flex items-center justify-center shadow-sm transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className="bg-[#0B192C] hover:bg-blue-700 text-white text-xs font-bold px-5 h-10 rounded-lg transition inline-flex items-center gap-2 shadow-sm"
              >
                {t?.viewAllSystems || 'View All Systems'} ({systems.length}) <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden -mx-2.5 py-1">
            <div
              onTransitionEnd={handleTrackTransitionEnd}
              style={{
                transform: `translate3d(calc(-${slideIndex} * (100% / var(--visible-cards))), 0, 0)`,
              }}
              className={`featured-track flex ${
                isAnimating ? 'transition-transform duration-700 ease-in-out' : ''
              }`}
            >
              {extendedSlides.map((sys, idx) => (
                <div
                  key={`${sys.id}-${idx}`}
                  className="w-full sm:w-1/2 lg:w-1/4 shrink-0 px-2.5"
                >
                  <article className="h-full rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                    <div className="h-44 bg-white border-b border-slate-100 relative overflow-hidden flex items-center justify-center p-3">
                      <img
                        src={sys.localImage}
                        alt={sys.name}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          if (e.currentTarget.src !== sys.image) {
                            e.currentTarget.src = sys.image;
                          }
                        }}
                        className="w-full h-full object-contain"
                      />
                      <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                        {sys.certifications.map((cert, i) => (
                          <span
                            key={i}
                            className="bg-[#0B192C] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <span className="text-xs font-bold text-blue-700">
                        {sys.categoryLabel || sys.category}
                      </span>
                      <h3 className="mt-1 text-[15px] font-bold text-[#0B192C] leading-snug">
                        {sys.name}
                      </h3>
                      <p className="mt-2 text-xs text-slate-700 leading-relaxed line-clamp-3">
                        {sys.simpleSummary}
                      </p>

                      <div className="mt-auto pt-4">
                        <button
                          type="button"
                          onClick={() => onOpenQuote(sys.name)}
                          className="w-full py-2.5 px-3 rounded-lg bg-slate-100 hover:bg-blue-700 text-[#0B192C] hover:text-white border border-slate-200 hover:border-blue-700 text-xs font-bold transition"
                        >
                          {t?.getQuoteSpecs || 'Get Quote & Specs'}
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. END-TO-END SOURCING & SUPPORT PROTOCOL (Compact Sequential Graphic Flow) */}
      <section
        aria-labelledby="protocol-heading"
        className="py-14 bg-white border-b border-slate-200"
        onMouseEnter={() => setIsStepPaused(true)}
        onMouseLeave={() => setIsStepPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div className="max-w-2xl">
              <h2
                id="protocol-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] tracking-tight"
              >
                {t?.uspSectionTitle || 'From Factory Verification to After-Sales Care'}
              </h2>
              <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                {t?.uspSectionSub ||
                  'How Great Square protects your clinical investment at every step—from Shenzhen factory screening to installation and long-term biomedical support.'}
              </p>
            </div>

            {/* Compact Interactive Step Indicator Pill */}
            <div className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg self-start md:self-auto">
              {uspSteps.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition ${
                    activeStep === idx
                      ? 'bg-blue-700 text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  {st.step}
                </button>
              ))}
            </div>
          </div>

          {/* Compact 5-Stage Sequential Pipeline with Directional Arrows */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 lg:gap-4 items-stretch">
            {uspSteps.map((item, index) => {
              const StepIcon = STEP_GRAPHICS[index] || ShieldCheck;
              const isActive = activeStep === index;
              const isCompleted = index < activeStep;

              return (
                <div key={item.step} className="relative flex items-stretch">
                  <div
                    onMouseEnter={() => setActiveStep(index)}
                    onClick={() => setActiveStep(index)}
                    className={`w-full rounded-xl p-4 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      isActive
                        ? 'bg-blue-50/60 border-blue-600 shadow-md -translate-y-0.5'
                        : isCompleted
                        ? 'bg-white border-blue-200'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      {/* Compact Side-by-Side Header: Numbered Icon + Badge & Title */}
                      <div className="flex items-start gap-3">
                        <div
                          className={`relative w-10 h-10 rounded-lg shrink-0 flex items-center justify-center transition-colors ${
                            isActive
                              ? 'bg-blue-700 text-white ring-4 ring-blue-100'
                              : isCompleted
                              ? 'bg-[#0B192C] text-sky-400'
                              : 'bg-[#0B192C] text-white'
                          }`}
                        >
                          <StepIcon className="w-4 h-4" />
                          <span
                            className={`absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full text-[9px] font-extrabold flex items-center justify-center border ${
                              isActive
                                ? 'bg-white text-blue-700 border-blue-700'
                                : 'bg-sky-400 text-[#0B192C] border-[#0B192C]'
                            }`}
                          >
                            {index + 1}
                          </span>
                        </div>

                        <div className="min-w-0">
                          <span
                            className={`inline-block text-[11px] font-bold leading-none px-2 py-0.5 rounded ${
                              isActive
                                ? 'bg-blue-700 text-white'
                                : 'bg-blue-50 text-blue-800 border border-blue-200'
                            }`}
                          >
                            {item.uspBadge}
                          </span>
                          <h3 className="mt-1.5 text-sm font-extrabold text-[#0B192C] leading-snug">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      {/* Concise Description */}
                      <p className="mt-3 text-xs text-slate-700 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    {/* Bottom Animated Progress Bar */}
                    <div className="mt-3.5 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isActive
                            ? 'w-full bg-blue-700'
                            : isCompleted
                            ? 'w-full bg-blue-300'
                            : 'w-0'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Directional Flow Arrow Between Cards (Desktop) */}
                  {index < uspSteps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex items-center justify-center -mx-2.5 z-10 pointer-events-none"
                    >
                      <div
                        className={`w-6 h-6 rounded-full border flex items-center justify-center shadow-sm transition-all duration-300 ${
                          isActive || isCompleted
                            ? 'bg-blue-700 border-blue-700 text-white scale-110'
                            : 'bg-white border-slate-300 text-slate-500'
                        }`}
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. UNIFIED INSTITUTIONAL BACKING */}
      <section aria-label="Institutional Backing" className="py-14 bg-slate-100/70">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white p-8 sm:p-10 rounded-xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="text-xs font-bold text-blue-700">
                Square Medical Technology (Shenzhen) Co., Ltd
              </div>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0B192C] tracking-tight">
                {t?.homeCtaTitle || 'Equip Your Hospital with Clinician-Verified Systems'}
              </h2>
              <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">
                {t?.homeCtaDesc ||
                  'Backed by SQUARE MEDTECH’s multidisciplinary board of practicing doctors and biomedical engineers, Great Square sources EU MDR, US FDA, and China NMPA certified equipment directly from Shenzhen with complete installation and warranty support.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenQuote('Complete Product Catalog & Price List')}
                className="bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-lg transition inline-flex items-center gap-2 shadow-sm"
              >
                {t?.requestCatalog || 'Request Catalog'} <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="bg-slate-100 hover:bg-slate-200 text-[#0B192C] border border-slate-300 text-xs sm:text-sm font-bold px-6 py-3.5 rounded-lg transition"
              >
                {t?.homeCtaAboutBtn || 'About Square MedTech'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}