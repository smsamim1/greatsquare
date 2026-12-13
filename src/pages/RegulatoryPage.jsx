import React from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck, Building2, Stethoscope } from 'lucide-react';
import { REGULATORY_FRAMEWORKS } from '../data/medtechData';

export default function RegulatoryPage({ selectedReg, setSelectedReg, onNavigate, onOpenQuote }) {
  const activeFramework =
    REGULATORY_FRAMEWORKS.find((f) => f.id === selectedReg) || REGULATORY_FRAMEWORKS[0];

  return (
    <div className="bg-slate-100">
      {/* Compact Dark Architectural Header */}
      <section className="relative bg-navy-950 text-white overflow-hidden border-b border-slate-800">
        <img
          src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1920&q=80"
          alt="Medical Regulatory Compliance"
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/80" />

        <div className="relative max-w-7xl mx-auto px-6 py-14">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-400">
            Regulatory Approvals & Hospital Procurement Compliance
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl">
            Global Regulatory Standards Explained
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Select a regulatory authority below to see what its certification guarantees for clinicians, how it supports DGDA clearance in Bangladesh, and which device lines qualify.
          </p>

          {/* Regulatory Authority Selector Tabs */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {REGULATORY_FRAMEWORKS.map((fw) => (
              <button
                key={fw.id}
                type="button"
                onClick={() => setSelectedReg(fw.id)}
                className={`px-5 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
                  activeFramework.id === fw.id
                    ? 'bg-brand-blue text-white border-brand-blue shadow-lg'
                    : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/15'
                }`}
              >
                <span>{fw.code}</span>
                {fw.id === 'CE' && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-navy-900 font-extrabold">
                    BD Priority
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Regulatory Deep-Dive & Doctor/Hospital Value Cards */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-10 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100">
              <div>
                <span className="text-xs font-mono font-bold text-brand-blue uppercase">
                  {activeFramework.badge}
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-navy-900">
                  {activeFramework.title} ({activeFramework.code})
                </h2>
              </div>
              <span className="px-3.5 py-1.5 rounded-lg bg-slate-100 text-navy-900 text-xs font-mono font-bold">
                Verified by Square MedTech QA/RA
              </span>
            </div>

            {/* Easy-to-Understand 2-Column Summary for Doctors & Hospital Owners */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl bg-blue-50/70 border border-blue-200/80">
                <div className="flex items-center gap-2 text-xs font-bold text-brand-blue uppercase">
                  <Stethoscope className="w-4 h-4" /> For Doctors & Clinical Heads
                </div>
                <p className="mt-2 text-sm text-slate-800 leading-relaxed">
                  {activeFramework.doctorSummary}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-bold text-navy-900 uppercase">
                  <Building2 className="w-4 h-4 text-brand-blue" /> For Hospital Owners & Procurement
                </div>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  {activeFramework.hospitalBenefit}
                </p>
              </div>
            </div>

            {/* Key Verification Checklist */}
            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {activeFramework.keyPoints.map((pt, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-slate-800">{pt}</span>
                </div>
              ))}
            </div>

            {/* 4-Step Conformity Pathway */}
            <div className="mt-9 pt-7 border-t border-slate-100">
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 mb-4">
                {activeFramework.code} Compliance & Registration Steps
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {activeFramework.pathwaySteps.map((st) => (
                  <div key={st.step} className="p-4 rounded-xl border border-slate-200 bg-slate-50/40">
                    <span className="text-xs font-mono font-extrabold text-brand-blue">
                      STEP {st.step}
                    </span>
                    <h4 className="mt-1 text-sm font-bold text-navy-900">{st.label}</h4>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Regulatory Compliance Table (Clean Structured Table instead of duplicate catalog cards) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-mono font-bold uppercase text-brand-blue">
                  Regulatory Dossier Matrix
                </span>
                <h3 className="mt-1 text-xl font-extrabold text-navy-900">
                  Systems Qualified Under {activeFramework.code}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('systems')}
                className="text-xs font-bold text-brand-blue hover:underline inline-flex items-center gap-1"
              >
                View Full Technical Specs in Exclusive Systems <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-mono uppercase text-slate-500 bg-slate-50">
                    <th className="py-3.5 px-4">Medical System</th>
                    <th className="py-3.5 px-4">Clinical Specialty</th>
                    <th className="py-3.5 px-4">Risk Tier</th>
                    <th className="py-3.5 px-4">Regulatory Dossier Status</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeFramework.approvedLines.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 transition">
                      <td className="py-4 px-4 font-bold text-navy-900">{row.system}</td>
                      <td className="py-4 px-4 text-slate-600">{row.specialty}</td>
                      <td className="py-4 px-4">
                        <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-navy-900">
                          {row.classTier}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-emerald-700 font-semibold text-xs">
                        ✓ {row.docStatus}
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenQuote(`${row.system} — ${activeFramework.code} Certificate`)}
                          className="text-xs font-bold text-brand-blue hover:underline"
                        >
                          Request Cert →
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