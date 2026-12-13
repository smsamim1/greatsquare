import React from 'react';
import { Layers, FileCheck2, ArrowRight, Stethoscope } from 'lucide-react';
import { CLASSIFICATION_MATRIX } from '../data/medtechData';

export default function ClassificationPage({ onNavigate, onOpenQuote }) {
  return (
    <div className="bg-slate-100">
      {/* Compact Dark Architectural Banner */}
      <section className="relative bg-navy-950 text-white overflow-hidden border-b border-slate-800">
        <img
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1920&q=80"
          alt="Medical Device Classification"
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/80" />

        <div className="relative max-w-7xl mx-auto px-6 py-14">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-400">
            Regulatory Risk Architecture
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl">
            Medical Device Risk Classification
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            A clear guide for hospital directors and clinicians on how <strong className="text-white">EU MDR, US FDA, and NMPA</strong> classify medical devices from low-risk instruments (Class I) to critical life-sustaining systems (Class III).
          </p>
        </div>
      </section>

      {/* Classification Tiers */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {CLASSIFICATION_MATRIX.map((row, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Tier Header */}
              <div className="bg-navy-900 text-white px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Layers className="w-5 h-5 text-blue-400" />
                  <h2 className="text-lg font-extrabold">{row.tier}</h2>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 rounded bg-brand-blue text-white">
                  {row.riskBadge}
                </span>
              </div>

              {/* Clinical Examples Strip (Easy to understand for Doctors & Hospital Owners) */}
              <div className="px-6 sm:px-8 py-3.5 bg-blue-50/70 border-b border-blue-100 flex items-start sm:items-center gap-2.5 text-xs text-navy-900">
                <Stethoscope className="w-4 h-4 text-brand-blue shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  <strong>Clinical Examples:</strong> {row.clinicalExamples}
                </span>
              </div>

              {/* 3 Authorities Comparison */}
              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/90">
                  <span className="text-[11px] font-mono font-bold text-brand-blue uppercase">
                    European Union (EU MDR 2017/745)
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-navy-900">{row.euMdr.classes}</h3>
                  <div className="mt-3 text-xs text-slate-700">
                    <strong>Conformity Body:</strong> {row.euMdr.authority}
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    <strong>Requirements:</strong> {row.euMdr.requirements}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/90">
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">
                    United States (US FDA 21 CFR)
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-navy-900">{row.usFda.classes}</h3>
                  <div className="mt-3 text-xs text-slate-700">
                    <strong>Approval Pathway:</strong> {row.usFda.authority}
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    <strong>Requirements:</strong> {row.usFda.requirements}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/90">
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">
                    China (NMPA / Formerly CFDA)
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-navy-900">{row.nmpa.classes}</h3>
                  <div className="mt-3 text-xs text-slate-700">
                    <strong>Review Authority:</strong> {row.nmpa.authority}
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    <strong>Requirements:</strong> {row.nmpa.requirements}
                  </p>
                </div>
              </div>

              {/* Great Square Vetting Note */}
              <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center gap-2.5 text-xs text-navy-900">
                <FileCheck2 className="w-4 h-4 text-brand-blue shrink-0" />
                <span>
                  <strong>Great Square Standard:</strong> {row.greatSquareNote}
                </span>
              </div>
            </div>
          ))}

          {/* Bottom CTA Box */}
          <div className="bg-white p-7 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-navy-900">
                Preparing a Hospital Tender or DGDA Import Application?
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Our QA/RA and biomedical engineers provide full risk classification dossiers and Free Sale Certificates.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('systems')}
                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs font-bold transition"
              >
                Explore Exclusive Systems
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote('DGDA & Risk Classification Support')}
                className="px-5 py-3 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
              >
                Consult QA/RA Desk <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}