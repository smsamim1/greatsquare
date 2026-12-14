import React from 'react';
import { Layers, FileCheck2, ArrowRight, Stethoscope } from 'lucide-react';
import { CLASSIFICATION_TIERS } from '../data/medtechData';

export default function ClassificationPage({ onNavigate, onOpenQuote, t }) {
  return (
    <div className="bg-slate-50">
      {/* Banner */}
      <section className="relative bg-[#071120] text-white overflow-hidden border-b border-slate-200">
        <img
          src="[https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1920&q=80](https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1920&q=80)"
          alt="Medical Device Classification"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071120]/95 via-[#071120]/85 to-[#071120]/50" />

        <div className="relative max-w-7xl mx-auto px-6 py-14">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
            {t.classPageTag}
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold max-w-3xl">
            {t.classPageTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            {t.classPageSub}
          </p>
        </div>
      </section>

      {/* Classification Tiers */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {CLASSIFICATION_TIERS.map((row, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Tier Header */}
              <div className="bg-[#0B192C] text-white px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Layers className="w-5 h-5 text-sky-400" />
                  <h2 className="text-lg font-extrabold">{row.tier}</h2>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded bg-blue-600 text-white">
                  {row.levelLabel}
                </span>
              </div>

              {/* Practical Mid-Range Examples Strip */}
              <div className="px-6 sm:px-8 py-3.5 bg-blue-50/70 border-b border-blue-100 flex items-start sm:items-center gap-2.5 text-xs text-[#0B192C]">
                <Stethoscope className="w-4 h-4 text-blue-700 shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  <strong>Common Hospital Equipment:</strong> {row.examples}
                </span>
              </div>

              {/* 3 Authorities Comparison */}
              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[11px] font-bold text-blue-700 uppercase">
                    European Union (EU MDR)
                  </span>
                  <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {row.euMdr}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-600 uppercase">
                    United States (US FDA)
                  </span>
                  <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {row.usFda}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-600 uppercase">
                    China (China NMPA)
                  </span>
                  <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {row.chinaNmpa}
                  </p>
                </div>
              </div>

              {/* Great Square Note */}
              <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center gap-2.5 text-xs text-[#0B192C]">
                <FileCheck2 className="w-4 h-4 text-blue-700 shrink-0" />
                <span>
                  <strong>Great Square Quality Standard:</strong> {row.greatSquareNote}
                </span>
              </div>
            </div>
          ))}

          {/* Bottom CTA */}
          <div className="bg-white p-7 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0B192C]">
                Need Help Selecting Certified Equipment for Your Hospital?
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Request our complete product catalog with EU MDR, US FDA, and China NMPA specifications.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('systems')}
                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B192C] text-xs font-bold transition"
              >
                {t.viewAllSystems}
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote('Product Catalog & Classification Guide')}
                className="px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
              >
                {t.requestCatalog} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}