import React from 'react';
import { Building2, ShieldCheck, Globe2, Wrench } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* PART 1: MOTHER COMPANY (SQUARE MEDTECH GROUP) */}
        <div className="bg-slate-50 rounded-2xl p-8 sm:p-10 border border-slate-200/90">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="inline-block text-xs font-bold tracking-[0.18em] text-brand-blue uppercase bg-blue-50 px-3 py-1 rounded-md border border-blue-200/60">
                Our Parent Holding Organization
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-navy-900">
                Backed by Square MedTech Group
              </h2>
              <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <strong>Square Medical Technology (Shenzhen) Co., Ltd (Square MedTech)</strong> is an international healthcare and medical technology holding group headquartered in Shenzhen, China, with a regional hub in Dhaka, Bangladesh. Founded by a multidisciplinary board of clinical specialists—spanning Cardiovascular Medicine, Medical Imaging, Orthopedic Surgery, Dentistry, and Biomedical Engineering—Square MedTech governs five specialized healthcare enterprises uniting clinical precision with global innovation.
              </p>
            </div>

            <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm space-y-4">
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase">Parent Entity</div>
                <div className="text-sm font-bold text-navy-900 mt-0.5">Square Medical Technology (Shenzhen) Co., Ltd</div>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <div className="text-xs font-bold text-slate-400 uppercase">Global Ecosystem</div>
                <div className="text-xs text-slate-600 mt-1">
                  Clinical Care • Medical Device R&D • Scientific Publishing • Equipment Sourcing • Global Education
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PART 2: ABOUT GREAT SQUARE (EQUIPMENT SOURCING & SUPPLY) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-4">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold tracking-[0.2em] text-brand-blue uppercase">
              About Great Square
            </span>
            <h3 className="mt-2 text-3xl font-extrabold text-navy-900 leading-tight">
              Dedicated Medical Equipment Sourcing & Supply Division
            </h3>
            <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <strong>Great Square</strong> operates as the specialized global sourcing, procurement, and biomedical supply arm of Square MedTech. Leveraging our direct presence inside Shenzhen’s medical manufacturing ecosystem, we source certified, hospital-grade equipment across every clinical discipline.
            </p>
            <p className="mt-3 text-slate-600 text-sm leading-relaxed">
              From single diagnostic instruments to complete turnkey hospital setups, our biomedical engineers verify factory compliance, handle international logistics, and provide on-site installation and after-sales maintenance.
            </p>

            {/* Key Metrics */}
            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
              <div>
                <div className="text-2xl font-extrabold text-navy-900">150+</div>
                <div className="text-xs text-slate-500 mt-0.5">Product Categories</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-brand-blue">OEM</div>
                <div className="text-xs text-slate-500 mt-0.5">Direct Factory Sourcing</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-navy-900">24/7</div>
                <div className="text-xs text-slate-500 mt-0.5">Engineering Support</div>
              </div>
            </div>
          </div>

          {/* 4 Clean White Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-6 rounded-xl bg-white border border-slate-200 hover:border-brand-blue/40 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center mb-4">
                <Globe2 className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-navy-900">Global Strategic Sourcing</h4>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Direct procurement from audited ISO 13485, CE, and FDA-certified manufacturers in China, Germany, Japan, and the USA.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-slate-200 hover:border-brand-blue/40 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-navy-900">Pre-Shipment Quality Audit</h4>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Every medical device undergoes strict clinical specification verification and factory testing before dispatch.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-slate-200 hover:border-brand-blue/40 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center mb-4">
                <Building2 className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-navy-900">Turnkey Hospital Projects</h4>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                End-to-end equipment planning for new hospitals, ICU wards, diagnostic imaging centers, and modular operating theaters.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-slate-200 hover:border-brand-blue/40 hover:shadow-md transition">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center mb-4">
                <Wrench className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-navy-900">Local Biomedical Service</h4>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                On-site installation, clinical operator training, calibration, and rapid spare-parts availability via our Dhaka hub.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}