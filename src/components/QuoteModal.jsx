import React, { useState } from 'react';
import { X, CheckCircle2, Send } from 'lucide-react';

export default function QuoteModal({ isOpen, onClose, selectedProduct }) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-slate-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-navy-900"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center">
            <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-4" />
            <h3 className="text-xl font-extrabold text-navy-900">Technical Dossier Request Logged</h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Our biomedical engineering & regulatory desk (<span className="font-mono text-brand-blue">info@greatsquaremed.com</span>) will share the technical brochure, CE/FDA/NMPA certificate copies, and institutional quotation within 24 hours.
            </p>
          </div>
        ) : (
          <>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-blue">
              Great Square Biomedical & Regulatory Desk
            </span>
            <h3 className="mt-1 text-2xl font-extrabold text-navy-900">
              Request Technical Dossier
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              For hospitals, clinical departments, diagnostic centers, and institutional procurement.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1">
                  System / Regulatory Inquiry
                </label>
                <input
                  type="text"
                  defaultValue={selectedProduct}
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm bg-slate-50 font-semibold text-navy-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1">
                    Name & Clinical/Admin Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Prof. Dr. / Chief Biomedical Eng."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1">
                    Hospital / Institution
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Hospital or Medical Center"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1">
                    Official Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@hospital.org"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1">
                    Direct Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+880 / +86 ..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1">
                  Required Regulatory Certificates & Project Scope
                </label>
                <textarea
                  rows="3"
                  placeholder="Specify required certification (CE MDR / US FDA / NMPA), DGDA documentation, or department setup details..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs sm:text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-navy-900 hover:bg-brand-blue text-white text-xs sm:text-sm font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Send className="w-4 h-4" /> Submit Dossier & Quotation Request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}