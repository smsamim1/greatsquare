import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { RESEARCH_PROTOCOL_STEPS, EXCLUSIVE_SYSTEMS } from '../data/medtechData';

const HERO_SLIDES = [
  {
    id: 1,
    tag: 'SQUARE MEDTECH GROUP • EXCLUSIVE MEDTECH',
    titleLine1: 'Research-Validated',
    titleHighlight: 'Medical Technology.',
    description:
      'Delivering CE MDR, US FDA, and NMPA certified clinical systems to hospitals in Bangladesh—vetted through rigorous biomedical and regulatory science.',
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1920&q=85',
    caption: 'Diagnostic Imaging • 1.5T Superconducting MRI',
  },
  {
    id: 2,
    tag: 'NEUROSURGERY • SPINE • MINIMALLY INVASIVE OR',
    titleLine1: 'Precision Surgical &',
    titleHighlight: 'Operating Systems.',
    description:
      '80,000 RPM neurosurgical drills and 4K-ICG fluorescence laparoscopy towers backed by European Notified Body CE MDR compliance.',
    image:
      'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1920&q=85',
    caption: 'Operating Theater • Neuro & 4K Endoscopic Platforms',
  },
  {
    id: 3,
    tag: 'CRITICAL CARE • CARDIOLOGY • MOLECULAR LAB',
    titleLine1: 'Advanced ICU &',
    titleHighlight: 'Diagnostic Platforms.',
    description:
      'Intravascular OCT/FFR consoles, servo-turbine ICU ventilators, and automated CLIA analyzers with full DGDA & FSC readiness.',
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1920&q=85',
    caption: 'Clinical Diagnostics • Automated CLIA & Critical Care',
  },
];

export default function HomePage({ onNavigate, onSelectRegTab, onOpenQuote }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredSystems = EXCLUSIVE_SYSTEMS.slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <div className="bg-slate-100">
      {/* 1. COMPACT, EXECUTIVE HERO SLIDER */}
      <section className="relative bg-slate-950 text-white overflow-hidden border-b border-slate-300">
        {/* Background Slides */}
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
              className="w-full h-full object-cover object-center opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/60 to-slate-950/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30" />
          </div>
        ))}

        {/* Main Hero Content Container — Tight Top Spacing */}
        <div className="relative max-w-7xl mx-auto px-6 pt-10 pb-16 lg:pt-12 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Left Concise Headline & CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-blue-300 text-[11px] font-mono font-semibold mb-3.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                {activeSlide.tag}
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
                {activeSlide.titleLine1}{' '}
                <span className="block text-blue-400">{activeSlide.titleHighlight}</span>
              </h1>

              <p className="mt-3.5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
                {activeSlide.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('regulatory')}
                  className="bg-brand-blue hover:bg-blue-600 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl inline-flex items-center gap-2 transition shadow-lg"
                >
                  Regulatory Standards <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('systems')}
                  className="bg-black/45 hover:bg-black/65 backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition"
                >
                  Exclusive Systems
                </button>
              </div>
            </div>

            {/* Right Compact Frosted-Glass Regulatory Quick-Access Card */}
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="bg-slate-950/65 backdrop-blur-md border border-white/15 rounded-2xl p-4 shadow-xl">
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> Compliance Quick-Select
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold">
                    DGDA READY
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectRegTab('CE')}
                    className="p-2 rounded-lg bg-brand-blue/90 hover:bg-brand-blue text-center transition"
                  >
                    <div className="text-xs font-extrabold text-white">CE MDR</div>
                    <div className="text-[9px] text-blue-100">BD Priority</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectRegTab('FDA')}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-center transition"
                  >
                    <div className="text-xs font-extrabold text-white">US FDA</div>
                    <div className="text-[9px] text-slate-300">510(k)/PMA</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectRegTab('NMPA')}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-center transition"
                  >
                    <div className="text-xs font-extrabold text-white">NMPA</div>
                    <div className="text-[9px] text-slate-300">China R&D</div>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('classification')}
                  className="mt-3 w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-semibold text-slate-200 flex items-center justify-between transition"
                >
                  <span>Device Risk Matrix (Class I – III)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Slider Bar */}
          <div className="mt-10 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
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
                        ? 'w-7 bg-brand-blue'
                        : 'w-2 bg-white/40 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
              <span className="hidden sm:inline-block text-[11px] font-mono text-slate-300">
                {activeSlide.caption}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous Slide"
                className="w-8 h-8 rounded-lg bg-black/45 hover:bg-brand-blue border border-white/15 text-white flex items-center justify-center transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next Slide"
                className="w-8 h-8 rounded-lg bg-black/45 hover:bg-brand-blue border border-white/15 text-white flex items-center justify-center transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US EXECUTIVE SUMMARY (Mother Company First, Then Great Square) */}
      <section className="py-16 bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-7 sm:p-8 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                01 / Parent Holding Group
              </span>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-navy-900">
                Square MedTech Group
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Headquartered in Shenzhen with a regional office in Dhaka, <strong>Square Medical Technology (Shenzhen) Co., Ltd</strong> is led by specialists in Cardiovascular Medicine, Medical Imaging, Orthopedic Surgery, Dentistry, and Biomedical Engineering—governing five specialized healthcare ventures.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Shenzhen HQ • Dhaka Regional Hub</span>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="font-bold text-brand-blue hover:underline inline-flex items-center gap-1"
              >
                Group Profile <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-white p-7 sm:p-8 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-blue">
                02 / Exclusive Medical Equipment Division
              </span>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-navy-900">
                Great Square
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Unlike ordinary trading suppliers, <strong>Great Square</strong> applies our group’s QA/RA regulatory science and clinical board evaluation to bring only verified, high-precision <strong>CE MDR, US FDA, and NMPA</strong> medical equipment to Bangladesh hospitals.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">DGDA & Free Sale Certificate Ready</span>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="font-bold text-brand-blue hover:underline inline-flex items-center gap-1"
              >
                Why Great Square <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. REGULATORY STANDARDS & DEVICE CLASSIFICATION SPLIT CARDS */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-blue">
                Regulatory & Risk Transparency
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-navy-900">
                Built for Hospital Compliance & Clinical Confidence
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('classification')}
              className="text-xs font-bold text-brand-blue hover:underline inline-flex items-center gap-1"
            >
              View Class I – III Risk Matrix <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div
              onClick={() => onSelectRegTab('CE')}
              className="cursor-pointer p-6 rounded-2xl bg-blue-50/70 border-2 border-brand-blue/30 hover:border-brand-blue transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-brand-blue">EU 2017/745</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-blue text-white">
                    BD Priority
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-extrabold text-navy-900">CE MDR Certified</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  European Notified Body audited devices meeting GSPR standards—preferred by top private & corporate hospitals in Bangladesh.
                </p>
              </div>
              <span className="mt-5 text-xs font-bold text-brand-blue inline-flex items-center gap-1">
                Explore CE Standard <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div
              onClick={() => onSelectRegTab('FDA')}
              className="cursor-pointer p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-navy-900 transition flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-mono font-bold text-slate-400">21 CFR PART 807</span>
                <h3 className="mt-3 text-lg font-extrabold text-navy-900">US FDA Cleared</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  510(k) cleared, De Novo, and PMA approved surgical, cardiac, and diagnostic systems.
                </p>
              </div>
              <span className="mt-5 text-xs font-bold text-navy-900 inline-flex items-center gap-1">
                Explore FDA Standard <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div
              onClick={() => onSelectRegTab('NMPA')}
              className="cursor-pointer p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-navy-900 transition flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-mono font-bold text-slate-400">CHINA NMPA / GB-T</span>
                <h3 className="mt-3 text-lg font-extrabold text-navy-900">NMPA Approved</h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  National lab type-tested & clinically validated systems from Shenzhen’s R&D ecosystem.
                </p>
              </div>
              <span className="mt-5 text-xs font-bold text-navy-900 inline-flex items-center gap-1">
                Explore NMPA Standard <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div
              onClick={() => onNavigate('classification')}
              className="cursor-pointer p-6 rounded-2xl bg-slate-900 text-white hover:bg-navy-800 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-blue-300">CLASS I – III</span>
                  <Layers className="w-4 h-4 text-blue-400" />
                </div>
                <h3 className="mt-3 text-lg font-extrabold">Risk Classification</h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  Compare Class I, IIa/IIb, and III risk tiers across EU MDR, US FDA, and NMPA with clinical examples.
                </p>
              </div>
              <span className="mt-5 text-xs font-bold text-blue-300 inline-flex items-center gap-1">
                Open Classification Guide <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 5-STAGE RESEARCH & DEVICE QUALIFICATION PROTOCOL */}
      <section className="py-16 bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-blue">
              Research-Driven Selection
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-navy-900">
              Our 5-Stage Device Qualification Protocol
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {RESEARCH_PROTOCOL_STEPS.map((item) => (
              <div
                key={item.number}
                className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-sm"
              >
                <span className="text-[11px] font-mono font-extrabold text-brand-blue bg-blue-50 px-2 py-0.5 rounded">
                  STEP {item.number}
                </span>
                <h3 className="mt-3 text-sm font-bold text-navy-900">{item.title}</h3>
                <div className="mt-0.5 text-[11px] font-medium text-slate-400">{item.subtitle}</div>
                <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXCLUSIVE SYSTEMS SHOWCASE */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-blue">
                Clinical Specialties
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-navy-900">
                Featured Exclusive Medical Systems
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('systems')}
              className="bg-navy-900 hover:bg-brand-blue text-white text-xs font-bold px-5 py-3 rounded-xl transition inline-flex items-center gap-2 w-fit"
            >
              Explore All Specialties <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredSystems.map((sys) => (
              <div
                key={sys.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 overflow-hidden hover:shadow-lg transition flex flex-col"
              >
                <div className="h-48 bg-slate-200 relative overflow-hidden">
                  <img src={sys.image} alt={sys.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {sys.certLabels.map((lbl, idx) => (
                      <span
                        key={idx}
                        className="bg-navy-900/90 text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded"
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col bg-white">
                  <div className="flex items-center justify-between text-[11px] font-mono font-semibold text-brand-blue">
                    <span>{sys.specialty}</span>
                    <span>{sys.riskClass}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-navy-900 leading-snug">{sys.name}</h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{sys.clinicalFocus}</p>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => onOpenQuote(sys.name)}
                      className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-brand-blue text-white text-xs font-bold transition"
                    >
                      Request Technical Dossier
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}