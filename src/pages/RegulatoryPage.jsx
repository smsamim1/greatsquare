import React from 'react';
import {
  CheckCircle2,
  ArrowRight,
  Stethoscope,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { getMedtechData } from '../data/medtechData';

export default function RegulatoryPage({
  selectedReg,
  setSelectedReg,
  onNavigate,
  onOpenQuote,
  lang = 'en',
  t,
}) {
  const { regulatory, systems } = getMedtechData(lang);
  const activeFramework =
    regulatory.find((f) => f.id === selectedReg) || regulatory[0];

  // Match systems carrying this certification
  const matchedSystems = systems
    .filter((sys) => {
      if (activeFramework.id === 'EU_MDR') return sys.certifications.includes('EU MDR');
      if (activeFramework.id === 'US_FDA') return sys.certifications.includes('US FDA');
      if (activeFramework.id === 'CHINA_NMPA') return sys.certifications.includes('China NMPA');
      return true;
    })
    .slice(0, 6);

  return (
    <div className="bg-slate-50">
      {/* Top Banner */}
      <section className="relative bg-[#071120] text-white overflow-hidden border-b border-slate-200">
        <img
          src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1920&q=80"
          alt="International Regulatory Standards"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071120]/95 via-[#071120]/85 to-[#071120]/50" />

        <div className="relative max-w-7xl mx-auto px-6 py-14">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
            {t?.regPageTag || 'Global Regulatory Standards'}
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold max-w-3xl">
            {t?.regPageTitle || 'International Medical Device Compliance & Quality Assurance'}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            {t?.regPageSub ||
              'How Great Square verifies EU MDR, US FDA, China NMPA, and export import documentation for hospitals, doctors, and healthcare tenders.'}
          </p>

          {/* 4 Authority Tabs */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {regulatory.map((fw) => (
              <button
                key={fw.id}
                type="button"
                onClick={() => setSelectedReg(fw.id)}
                className={`px-5 py-3 rounded-xl text-xs font-bold transition border ${
                  activeFramework.id === fw.id
                    ? 'bg-blue-600 text-white border-blue-500 shadow-lg'
                    : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/20'
                }`}
              >
                {fw.code}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-10 shadow-sm">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  {activeFramework.badge}
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B192C]">
                  {activeFramework.title}
                </h2>
              </div>
              <span className="px-3.5 py-1.5 rounded-lg bg-slate-100 text-[#0B192C] text-xs font-bold">
                {t?.regVerifiedBadge || 'Verified by Square Advisory QA/RA'}
              </span>
            </div>

            {/* CLEARLY DIFFERENTIATED BOXES: DOCTORS VS. HOSPITAL OWNERS */}
            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Box 1: Blue Theme for Doctors */}
              <div className="p-6 rounded-2xl bg-blue-50/80 border-l-4 border-l-blue-700 border border-blue-200">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-blue-700 text-white text-xs font-bold">
                  <Stethoscope className="w-3.5 h-3.5" />
                  {t?.forDoctorsTitle || 'For Practicing Doctors & Clinicians'}
                </div>
                <p className="mt-3.5 text-sm text-slate-800 leading-relaxed">
                  {activeFramework.forDoctors}
                </p>
              </div>

              {/* Box 2: Emerald/Teal Theme for Hospital Owners */}
              <div className="p-6 rounded-2xl bg-emerald-50/70 border-l-4 border-l-emerald-700 border border-emerald-200">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-700 text-white text-xs font-bold">
                  <Building2 className="w-3.5 h-3.5" />
                  {t?.forOwnersTitle || 'For Hospital Owners & Procurement'}
                </div>
                <p className="mt-3.5 text-sm text-slate-800 leading-relaxed">
                  {activeFramework.forOwners}
                </p>
              </div>
            </div>

            {/* Box 3: Distinct Slate Panel for Technical & Quality Checks */}
            <div className="mt-7 p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B192C] mb-4">
                <ShieldCheck className="w-4 h-4 text-blue-700" />
                {t?.coreStandardsTitle || 'Core Standards & Quality Checks'} ({activeFramework.code})
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {activeFramework.checklist.map((pt, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-slate-200/80"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-slate-800">
                      {pt}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4-Step Approval Pathway */}
            <div className="mt-8 pt-7 border-t border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                {activeFramework.code} {t?.regStepsSuffix || 'Verification Steps'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {activeFramework.steps.map((st) => (
                  <div
                    key={st.step}
                    className="p-4 rounded-xl border border-slate-200 bg-white"
                  >
                    <span className="text-xs font-extrabold text-blue-700">
                      {t?.regStepLabel || 'STEP'} {st.step}
                    </span>
                    <h4 className="mt-1 text-sm font-bold text-[#0B192C]">
                      {st.label}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Qualified Systems Table */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase text-blue-700">
                  {t?.regCertOverview || 'Certified Equipment Overview'}
                </span>
                <h3 className="mt-1 text-xl font-extrabold text-[#0B192C]">
                  {t?.regSampleQualified || 'Sample Systems Qualified Under'} {activeFramework.code}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('systems')}
                className="text-xs font-bold text-blue-700 hover:underline inline-flex items-center gap-1"
              >
                {t?.viewAllSystems || 'View All Systems'} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500 bg-slate-50">
                    <th className="py-3.5 px-4">{t?.regColEquip || 'Medical Equipment'}</th>
                    <th className="py-3.5 px-4">{t?.regColCat || 'Clinical Category'}</th>
                    <th className="py-3.5 px-4">{t?.regColClass || 'Classification'}</th>
                    <th className="py-3.5 px-4">{t?.regColCert || 'Certificates'}</th>
                    <th className="py-3.5 px-4 text-right">{t?.regColInq || 'Inquiry'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {matchedSystems.map((sys) => (
                    <tr key={sys.id} className="hover:bg-slate-50 transition">
                      <td className="py-4 px-4 font-bold text-[#0B192C]">{sys.name}</td>
                      <td className="py-4 px-4 text-slate-600">{sys.categoryLabel || sys.category}</td>
                      <td className="py-4 px-4">
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-slate-100 text-[#0B192C]">
                          {sys.classTier}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-emerald-700 font-semibold text-xs">
                        ✓ {sys.certifications.join(' • ')}
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenQuote(`${sys.name} (${activeFramework.code} Certificate)`)
                          }
                          className="text-xs font-bold text-blue-700 hover:underline"
                        >
                          {t?.getQuoteSpecs || 'Get Quote & Specs'} →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}