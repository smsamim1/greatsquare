import React from 'react';
import {
  ArrowRight,
  Stethoscope,
  Globe2,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
  Factory,
  Wrench,
  Award,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import {
  SQUARE_DIVISIONS,
  MULTIDISCIPLINARY_TEAM,
} from '../data/medtechData';

export default function AboutPage({ onNavigate, onOpenQuote, t }) {
  const gsPillars = [
    {
      icon: Factory,
      title: t.aboutGsPillar1Title || 'Direct Shenzhen Factory Screening',
      desc:
        t.aboutGsPillar1Desc ||
        'We audit ISO 13485 production lines directly in Shenzhen—eliminating unverified trading middlemen.',
    },
    {
      icon: ShieldCheck,
      title: t.aboutGsPillar2Title || 'Verified EU MDR, US FDA & NMPA',
      desc:
        t.aboutGsPillar2Desc ||
        'Every device certificate and test report is verified by our QA/RA specialists before listing.',
    },
    {
      icon: Award,
      title: t.aboutGsPillar3Title || 'Clinician-Selected Practical Systems',
      desc:
        t.aboutGsPillar3Desc ||
        'Practicing doctors evaluate usability so hospitals get reliable daily-use machines at fair budgets.',
    },
    {
      icon: Wrench,
      title: t.aboutGsPillar4Title || 'Installation, Training & Spare Parts',
      desc:
        t.aboutGsPillar4Desc ||
        'Complete door-to-door logistics, on-site clinician training, and long-term biomedical warranty care.',
    },
  ];

  return (
    <main className="bg-white">
      {/* 1. SEO-FRIENDLY PAGE HEADER */}
      <section
        aria-labelledby="about-page-heading"
        className="bg-[#0B192C] text-white py-12 sm:py-14 border-b border-slate-300"
      >
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-extrabold uppercase tracking-widest text-sky-400">
            {t.aboutHeaderTag || 'About Us • Corporate Overview'}
          </p>
          <h1
            id="about-page-heading"
            className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight max-w-3xl text-white leading-tight"
          >
            {t.aboutHeaderTitle ||
              'Clinician-Led Medical Equipment & Healthcare Ecosystem'}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            {t.aboutHeaderSub ||
              'Learn about our parent holding company SQUARE MEDTECH, its five specialized healthcare divisions, and how Great Square supplies certified medical equipment worldwide.'}
          </p>
        </div>
      </section>

      {/* 2. PART A: PARENT HOLDING COMPANY (SQUARE MEDTECH) & ITS 5 SUBSIDIARIES */}
      <section
        aria-labelledby="parent-company-heading"
        className="py-14 bg-slate-100/70 border-b border-slate-300"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Top Two-Column Overview of SQUARE MEDTECH */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left Box: SQUARE MEDTECH Identity & Clinical Team (Kept clean as requested) */}
            <article className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-2xl border border-slate-300 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
                  <BrandLogo
                    src="/logos/square-medtech.png"
                    alt="SQUARE MEDTECH Parent Company Logo"
                    className="h-6 sm:h-7 max-w-[175px] w-auto"
                  />
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-white bg-[#0B192C] px-2.5 py-1 rounded-md shrink-0 whitespace-nowrap">
                    {t.aboutParentBadge || 'Parent Company'}
                  </span>
                </div>

                <p className="text-xs font-bold text-blue-700 mt-3">
                  SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
                </p>

                <div className="mt-4">
                  <h2 className="text-xs font-extrabold text-[#0B192C] flex items-center gap-1.5 mb-3">
                    <Stethoscope className="w-4 h-4 text-blue-700 shrink-0" />
                    <span>
                      {t.aboutTeamTitle ||
                        'Multidisciplinary Clinical & Engineering Team'}
                    </span>
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {MULTIDISCIPLINARY_TEAM.map((role, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs font-semibold text-[#0B192C] bg-slate-50 border border-slate-300 px-3 py-2 rounded-lg"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-700 shrink-0" />
                        <span className="leading-snug">{role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* Right Box: Detailed Story of SQUARE MEDTECH First */}
            <article className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-300 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                  {t.aboutParentStoryTag || 'About Parent Holding Company'}
                </span>
                <h2
                  id="parent-company-heading"
                  className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0B192C] tracking-tight leading-snug"
                >
                  {t.aboutParentStoryTitle ||
                    'Founded by Practicing Doctors & Biomedical Engineers in Shenzhen'}
                </h2>

                <p className="mt-4 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                  {t.aboutParentPara1 ||
                    'SQUARE MEDTECH (Square Medical Technology Shenzhen Co., Ltd) is an international medical technology and healthcare group built by practicing physicians, clinical researchers, and biomedical engineers.'}
                </p>

                <p className="mt-3.5 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                  {t.aboutParentPara2 ||
                    'Our goal is simple: connect frontline clinical expertise with global medical engineering, regulatory compliance, academic publishing, and international healthcare access.'}
                </p>

                <p className="mt-3.5 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                  {t.aboutParentPara3 ||
                    'To serve hospitals, doctors, researchers, and patients with dedicated focus, SQUARE MEDTECH operates five specialized subsidiaries under one unified clinical governance:'}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700">
                <span>Headquarters: Bao&apos;an, Shenzhen, China</span>
                <span className="text-blue-700">5 Specialized Group Divisions</span>
              </div>
            </article>
          </div>

          {/* 5 Subsidiaries Under SQUARE MEDTECH — Balanced 3 Top + 2 Centered Bottom */}
          <div className="mt-8">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px flex-1 bg-slate-300" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B192C] bg-white border border-slate-300 px-4 py-1.5 rounded-full shadow-2xs text-center">
                {t.aboutDivBadge ||
                  '5 Specialized Companies Operating Under SQUARE MEDTECH'}
              </span>
              <div className="h-px flex-1 bg-slate-300" />
            </div>

            <div className="flex flex-wrap justify-center gap-5">
              {SQUARE_DIVISIONS.map((div) => (
                <article
                  key={div.num}
                  className={`w-full md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)] p-5 sm:p-6 rounded-2xl border flex flex-col justify-between transition ${
                    div.isCurrent
                      ? 'bg-white text-[#0B192C] border-2 border-blue-700 shadow-md ring-2 ring-blue-100'
                      : 'bg-white text-[#0B192C] border-slate-300 shadow-xs hover:border-blue-500'
                  }`}
                >
                  <div>
                    {/* Header: Number + Tag + Current Badge */}
                    <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-200">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`text-xs font-extrabold px-2 py-0.5 rounded shrink-0 ${
                            div.isCurrent
                              ? 'bg-blue-700 text-white'
                              : 'bg-[#0B192C] text-white'
                          }`}
                        >
                          {div.num}
                        </span>
                        <span className="text-xs font-bold text-blue-700 truncate">
                          {div.tag}
                        </span>
                      </div>

                      {div.isCurrent && (
                        <span className="inline-flex items-center gap-1 bg-blue-50 border border-blue-200 text-blue-800 px-2 py-0.5 rounded text-[11px] font-extrabold shrink-0 whitespace-nowrap">
                          <CheckCircle2 className="w-3 h-3 text-blue-700" />
                          {t.aboutThisWebsite || 'This Website'}
                        </span>
                      )}
                    </div>

                    {/* Proportional Subsidiary Logo (Wider scale for wide Journal logo) */}
                    <div className="mt-4 min-h-[38px] flex items-center">
                    <BrandLogo
                        src={div.logo}
                        alt={div.name}
                        className={
                        div.id === 'great'
                            ? 'h-4 sm:h-[18px] max-w-[165px] w-auto'
                            : div.id === 'jismt'
                            ? 'w-full max-w-[330px] h-auto max-h-10'
                            : 'h-6 sm:h-7 max-w-[180px] w-auto'
                        }
                    />
                    </div>

                    <p className="mt-2 text-[11px] font-semibold text-slate-600">
                      {t.aboutSubsidiaryOf || 'Subsidiary of'}{' '}
                      <strong className="text-[#0B192C]">SQUARE MEDTECH</strong>
                    </p>

                    <p className="mt-2 text-xs sm:text-[13px] text-slate-800 leading-relaxed">
                      {div.summary}
                    </p>
                  </div>

                  {/* Website Footer Link */}
                  <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-[#0B192C]">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <Globe2 className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                      <span className="truncate">{div.url}</span>
                    </span>

                    {div.isCurrent ? (
                      <span className="text-blue-700 font-extrabold shrink-0 ml-2 whitespace-nowrap">
                        {t.aboutCurrentWebsite || 'Current Website'}
                      </span>
                    ) : (
                      <a
                        href={`https://${div.url}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 hover:underline inline-flex items-center gap-1 shrink-0 ml-2 whitespace-nowrap"
                      >
                        {t.aboutVisitWebsite || 'Visit Website'}{' '}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PART B: DEDICATED DEEP-DIVE ABOUT GREAT SQUARE */}
      <section
        aria-labelledby="greatsquare-detail-heading"
        className="py-14 sm:py-16 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-slate-50 rounded-2xl border border-slate-300 p-7 sm:p-10 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-300">
              <div className="flex flex-wrap items-center gap-4">
                <BrandLogo
                  src="/logos/great-square.png"
                  alt="GREAT SQUARE Medical Equipment Division"
                  className="h-5 sm:h-6 max-w-[190px] w-auto"
                />
                <span className="text-xs font-extrabold text-blue-800 bg-blue-50 border border-blue-200 px-3 py-1 rounded-md">
                  {t.aboutGsBadge || 'Certified Medical Equipment Division'}
                </span>
              </div>

              <span className="text-xs font-bold text-slate-700">
                www.greatsquare.com
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 7 Cols: Detailed Narrative About Great Square */}
              <div className="lg:col-span-7">
                <h2
                  id="greatsquare-detail-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] tracking-tight leading-snug"
                >
                  {t.aboutGsTitle ||
                    'How Great Square Equips Hospitals & Clinics with Reliable Medical Systems'}
                </h2>

                <p className="mt-4 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                  {t.aboutGsPara1 ||
                    'Great Square is the dedicated medical equipment sourcing and supply division of SQUARE MEDTECH. We help hospitals, diagnostic centers, and specialty clinics procure dependable medical devices directly from audited manufacturers in Shenzhen and across China.'}
                </p>

                <p className="mt-3.5 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                  {t.aboutGsPara2 ||
                    'Instead of pushing overpriced or overly complex machines, our practicing doctors and biomedical engineers select practical, high-value mid-range systems built for everyday clinical workloads—covering diagnostic ultrasound, digital X-ray, cardiology, ICU monitoring, operating theater, sterilization, and clinical laboratories.'}
                </p>

                <p className="mt-3.5 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                  {t.aboutGsPara3 ||
                    'Every system supplied by Great Square carries verified EU MDR, US FDA, or China NMPA documentation, passes pre-shipment bench testing, and includes on-site installation, clinician training, and genuine spare parts support.'}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('systems')}
                    className="bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl inline-flex items-center gap-2 transition shadow-xs"
                  >
                    <span>{t.heroExploreSys || 'Explore Medical Systems'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('regulatory')}
                    className="bg-white hover:bg-slate-100 text-[#0B192C] border border-slate-300 text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition"
                  >
                    {t.navRegulatory || 'Regulatory Standards'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuote('Institutional Equipment & Hospital Sourcing Inquiry')
                    }
                    className="bg-[#0B192C] hover:bg-[#132847] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition"
                  >
                    {t.navRequestQuote || 'Request Quote'}
                  </button>
                </div>
              </div>

              {/* Right 5 Cols: 4 Core Value Pillars of Great Square */}
              <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
                {gsPillars.map((pillar, idx) => {
                  const PillarIcon = pillar.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-white p-4 rounded-xl border border-slate-300 flex items-start gap-3.5"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#0B192C] text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                        <PillarIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-[#0B192C]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}