import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MEDICAL_SECTORS } from '../data/equipmentData';

export default function Sectors({ onSelectCategory }) {
  return (
    <section id="sectors" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Centered Header matching Adeor Medical style */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-[0.2em] text-brand-blue uppercase">
            Comprehensive Clinical Portfolio
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-navy-900">
            What We Do
          </h2>
          <p className="mt-4 text-slate-600 text-base leading-relaxed">
            Our portfolio encompasses diagnostic radiology, neurosurgical & OR instruments, critical care life-support systems, automated pathology analyzers, and hospital CSSD infrastructure.
          </p>
        </div>

        {/* 6 Sector Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MEDICAL_SECTORS.map((sector) => (
            <div
              key={sector.id}
              onClick={() => onSelectCategory(sector.id)}
              className="group cursor-pointer bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/80 hover:border-brand-blue/40 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="h-52 overflow-hidden bg-slate-200 relative">
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-navy-900 flex items-center justify-center shadow group-hover:bg-brand-blue group-hover:text-white transition">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-navy-900 group-hover:text-brand-blue transition">
                  {sector.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {sector.shortDesc}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-200/70 space-y-1.5">
                  {sector.highlights.map((item, i) => (
                    <div key={i} className="text-xs font-medium text-slate-700 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}