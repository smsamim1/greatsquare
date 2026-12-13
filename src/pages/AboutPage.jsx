import React from 'react';
import { ShieldCheck, Microscope, FileCheck2, Globe2, ArrowRight } from 'lucide-react';

export default function AboutPage({ onNavigate, onOpenQuote }) {
  return (
    <div className="bg-slate-100">
      {/* Compact Balanced Banner with Low-Opacity Medical Backdrop */}
      <section className="relative bg-navy-950 text-white overflow-hidden border-b border-slate-800">
        <img
          src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1920&q=80"
          alt="Clinical Research & Engineering"
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/80" />

        <div className="relative max-w-7xl mx-auto px-6 py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-400">
              Corporate & Scientific Profile
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Clinical Research, Regulatory Science & Engineering Precision.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Bridging Shenzhen’s medical device R&D ecosystem with leading hospitals and clinical specialists across Bangladesh.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
              <div className="text-2xl font-extrabold text-blue-400">5</div>
              <div className="text-xs text-slate-200 mt-1">Specialized MedTech Ventures</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
              <div className="text-2xl font-extrabold text-white">100%</div>
              <div className="text-xs text-slate-200 mt-1">CE / FDA / NMPA Verified</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
              <div className="text-2xl font-extrabold text-white">2 Hubs</div>
              <div className="text-xs text-slate-200 mt-1">Shenzhen HQ & Dhaka Office</div>
            </div>
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
              <div className="text-2xl font-extrabold text-blue-400">DGDA</div>
              <div className="text-xs text-slate-200 mt-1">Full Local Compliance Ready</div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 1: MOTHER COMPANY — SQUARE MEDTECH GROUP */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-slate-50 p-7 rounded-2xl border border-slate-200/90">
            <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-navy-900 text-white">
              Part I • Parent Holding Organization
            </span>
            <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-navy-900">
              Square MedTech Group
            </h2>
            <p className="mt-1 text-xs font-mono text-brand-blue font-semibold">
              SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
            </p>
            <p className="mt-4 text-xs text-slate-600 leading-relaxed">
              Operating from Bao’an, Shenzhen (China) and Mohakhali C/A, Dhaka (Bangladesh) to deliver integrated medical innovation.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p>
              <strong className="text-navy-900">Square MedTech</strong> serves as the parent holding organization governing five specialized healthcare and medical technology ventures.
            </p>
            <p>
              Founded by a multidisciplinary board of clinical specialists—spanning <strong className="text-navy-900">Cardiovascular Medicine, Medical Imaging, Orthopedic Surgery, Dentistry</strong>—and <strong className="text-navy-900">Biomedical Engineers</strong>, our group unifies clinical precision with global innovation.
            </p>

            {/* Group Synergy Cards */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="text-navy-900 block">Square MedTrust</strong>
                <span className="text-slate-600">Cross-Border Clinical Care & Specialist Network</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="text-navy-900 block">Square Advisory</strong>
                <span className="text-slate-600">QA/RA Compliance, CE/FDA/NMPA Dossiers & QMS</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="text-navy-900 block">JNLSMT Journal</strong>
                <span className="text-slate-600">Peer-Reviewed Medical & Biomedical Research</span>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 border border-brand-blue/30">
                <strong className="text-brand-blue block">Great Square (This Division)</strong>
                <span className="text-slate-800">Research-Validated Exclusive Medical Equipment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 2: ABOUT GREAT SQUARE */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-blue-50 text-brand-blue border border-blue-200">
                  Part II • Exclusive MedTech Arm
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-navy-900">
                  How Great Square Serves Hospitals & Doctors
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-4 text-sm text-slate-600 leading-relaxed">
                <p>
                  Conventional medical equipment traders supply generic products without clinical accountability. <strong className="text-navy-900">Great Square</strong> operates on an <strong className="text-navy-900">R&D-grade qualification model</strong>—evaluating every machine’s clinical performance, ISO 14971 risk file, and regulatory certification before offering it to hospitals in Bangladesh.
                </p>
                <p>
                  For hospital owners, this means <strong className="text-navy-900">zero regulatory surprises</strong>: every system comes with authenticated CE MDR, US FDA, or NMPA documentation, legalized Free Sale Certificates (FSC) for DGDA compliance, and dedicated Dhaka biomedical engineering support.
                </p>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80">
                <Microscope className="w-6 h-6 text-brand-blue mb-3" />
                <h3 className="text-sm font-bold text-navy-900">Specialist Board Review</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  Vetted by practicing surgeons and imaging specialists for real clinical efficacy.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80">
                <FileCheck2 className="w-6 h-6 text-brand-blue mb-3" />
                <h3 className="text-sm font-bold text-navy-900">QA/RA Dossier Audit</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  Verified EU Notified Body CE, US FDA, NMPA reports, and DGDA Free Sale Certificates.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80">
                <Globe2 className="w-6 h-6 text-brand-blue mb-3" />
                <h3 className="text-sm font-bold text-navy-900">Shenzhen Factory Direct</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  Pre-shipment factory testing in Shenzhen and direct OEM warranty terms.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80">
                <ShieldCheck className="w-6 h-6 text-brand-blue mb-3" />
                <h3 className="text-sm font-bold text-navy-900">Dhaka Biomedical Care</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  On-site installation, calibration, operator training, and local spare parts.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('regulatory')}
                className="bg-navy-900 hover:bg-brand-blue text-white text-xs font-bold px-6 py-3 rounded-xl transition inline-flex items-center gap-2"
              >
                Explore Regulatory Standards <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote('Hospital Consultation & Equipment Inquiry')}
                className="bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs font-bold px-6 py-3 rounded-xl transition"
              >
                Contact Engineering Desk
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}