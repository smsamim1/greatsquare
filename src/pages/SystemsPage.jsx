import React, { useState } from 'react';
import { Search, ShieldCheck, ArrowRight, Check, Building2 } from 'lucide-react';
import { EXCLUSIVE_SYSTEMS, CLINICAL_SPECIALTIES } from '../data/medtechData';

export default function SystemsPage({ selectedSpecialty, setSelectedSpecialty, onOpenQuote }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSystems = EXCLUSIVE_SYSTEMS.filter((sys) => {
    const matchesSpec =
      selectedSpecialty === 'All Specialties' || sys.specialty === selectedSpecialty;
    const matchesSearch =
      sys.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sys.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sys.clinicalFocus.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSpec && matchesSearch;
  });

  return (
    <div className="bg-slate-100">
      {/* Compact Dark Architectural Header */}
      <section className="relative bg-navy-950 text-white overflow-hidden border-b border-slate-800">
        <img
          src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1920&q=80"
          alt="Operating Room & Clinical Systems"
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/80" />

        <div className="relative max-w-7xl mx-auto px-6 py-14">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-400">
            Clinical Department Solutions
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            Exclusive Medical Systems by Specialty
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Explore high-precision surgical, imaging, critical care, and diagnostic systems engineered for tertiary hospitals and specialized medical centers.
          </p>

          {/* Clinical Specialty Filter Pills + Search */}
          <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CLINICAL_SPECIALTIES.map((spec) => (
                <button
                  key={spec}
                  type="button"
                  onClick={() => setSelectedSpecialty(spec)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition border ${
                    selectedSpecialty === spec
                      ? 'bg-brand-blue text-white border-brand-blue shadow-md'
                      : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/15'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search system or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/20 bg-white/10 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-blue-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Clinical System Cards */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          {filteredSystems.map((sys) => (
            <div
              key={sys.id}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Image Column */}
              <div className="lg:col-span-4 bg-slate-200 relative min-h-[250px]">
                <img src={sys.image} alt={sys.name} className="w-full h-full object-cover" />
                <div className="absolute top-3.5 left-3.5 bg-navy-900/95 text-white text-[11px] font-mono font-bold px-3 py-1 rounded-md flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  {sys.riskClass}
                </div>
              </div>

              {/* Specs & Hospital Readiness Column */}
              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold uppercase text-brand-blue">
                      {sys.specialty}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {sys.certLabels.map((lbl, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-blue-50 text-brand-blue border border-blue-200"
                        >
                          {lbl}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-navy-900">
                    {sys.name}
                  </h2>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {sys.clinicalFocus}
                  </p>

                  {/* Technical Specs */}
                  <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {sys.techHighlights.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                        <Check className="w-4 h-4 text-brand-blue shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                  {/* Hospital Deployment & Support Strip */}
                  <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2 text-xs text-slate-700">
                    <Building2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                    <span>
                      <strong>Hospital Deployment:</strong> {sys.hospitalReadiness}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-slate-400">
                    Includes: CE/FDA/NMPA Copy • FSC • Dhaka Engineering Support
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(sys.name)}
                    className="bg-navy-900 hover:bg-brand-blue text-white text-xs font-bold px-6 py-3 rounded-xl inline-flex items-center gap-2 transition"
                  >
                    Request Technical Dossier & Quote <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}