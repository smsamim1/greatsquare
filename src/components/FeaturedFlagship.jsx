import React from 'react';
import { Check, FileText } from 'lucide-react';

export default function FeaturedFlagship({ onOpenQuote }) {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Product Visual */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/70">
          <img
            src="https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=1000&q=80"
            alt="VeloSurg 80,000 RPM High-Speed Surgical Drill"
            className="w-full h-80 object-cover rounded-xl"
          />
        </div>

        {/* Right Product Details */}
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
            Flagship Surgical Innovation
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-navy-900 leading-tight">
            VeloSurg® Electric High-Speed Surgical Drill System
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Engineered in collaboration with leading biomedical specialists in Shenzhen, our next-generation 80,000 RPM brushless surgical drill system delivers unmatched torque stability, zero-vibration precision, and intuitive touchscreen control for Neurosurgery, Spine, and ENT procedures.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-navy-900 font-medium">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-brand-blue" /> 80,000 RPM Brushless Motor
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-brand-blue" /> CE MDR & ISO 13485 Certified
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-brand-blue" /> Integrated Dual Irrigation
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-brand-blue" /> 2-Year Comprehensive Warranty
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => onOpenQuote('VeloSurg® Electric High-Speed Surgical Drill System')}
              className="bg-brand-blue hover:bg-blue-600 text-white font-semibold px-7 py-3.5 rounded-lg transition shadow"
            >
              Request Technical Quotation
            </button>
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 text-navy-900 font-semibold hover:bg-white transition"
            >
              <FileText className="w-4 h-4 text-brand-blue" /> View Full Catalog
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}