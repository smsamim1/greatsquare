import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS } from '../data/equipmentData';

export default function Hero({ onOpenQuote }) {
  return (
    <section id="home" className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50/40 text-slate-900 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Concise Copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-brand-blue text-xs font-bold tracking-wider uppercase mb-5">
            Global Medical Equipment Sourcing & Supply
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-navy-900 leading-[1.15]">
            Global Sourcing for{' '}
            <span className="text-brand-blue">Certified Medical Technology.</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
            We connect hospitals, diagnostic centers, and healthcare institutions directly with verified international manufacturers—handling OEM sourcing, quality assurance, and turnkey equipment delivery.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#catalog"
              className="bg-brand-blue hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-lg inline-flex items-center gap-2 transition shadow-sm"
            >
              Browse Equipment <ArrowRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => onOpenQuote('Custom Equipment Sourcing Request')}
              className="bg-white hover:bg-slate-50 border border-slate-300 text-navy-900 font-semibold px-6 py-3.5 rounded-lg transition"
            >
              Submit Sourcing Request
            </button>
          </div>

          {/* Minimal Certification Strip */}
          <div className="mt-12 pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.code} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                <div>
                  <div className="text-xs font-bold text-navy-900">{cert.code}</div>
                  <div className="text-[11px] text-slate-500">{cert.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Clean Equipment Showcase Visual */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white p-2">
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80"
              alt="Medical Diagnostic and Surgical Equipment Sourcing"
              className="w-full h-[380px] object-cover rounded-xl"
            />
            <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-slate-200/80 shadow-md">
              <div className="text-xs font-bold text-brand-blue uppercase tracking-wider">
                End-to-End Procurement
              </div>
              <div className="text-sm font-bold text-navy-900 mt-0.5">
                Shenzhen Factory Direct • Regulatory Compliance • Local Installation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}