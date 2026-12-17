import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  CheckCircle2,
  FileText,
  Send,
  User,
  Building2,
  Mail,
  UploadCloud,
  Paperclip,
  Trash2,
} from 'lucide-react';

export const COUNTRY_CODES = [
  // Priority / Most Common Markets
  { code: '+880', label: '+880 (BD - Bangladesh)' },
  { code: '+86', label: '+86 (CN - China)' },
  { code: '+91', label: '+91 (IN - India)' },
  { code: '+971', label: '+971 (AE - UAE)' },
  { code: '+966', label: '+966 (SA - Saudi Arabia)' },
  { code: '+1', label: '+1 (US/CA - USA / Canada)' },
  { code: '+44', label: '+44 (GB - United Kingdom)' },

  // South & Southeast Asia
  { code: '+92', label: '+92 (PK - Pakistan)' },
  { code: '+977', label: '+977 (NP - Nepal)' },
  { code: '+94', label: '+94 (LK - Sri Lanka)' },
  { code: '+975', label: '+975 (BT - Bhutan)' },
  { code: '+960', label: '+960 (MV - Maldives)' },
  { code: '+93', label: '+93 (AF - Afghanistan)' },
  { code: '+62', label: '+62 (ID - Indonesia)' },
  { code: '+60', label: '+60 (MY - Malaysia)' },
  { code: '+65', label: '+65 (SG - Singapore)' },
  { code: '+66', label: '+66 (TH - Thailand)' },
  { code: '+84', label: '+84 (VN - Vietnam)' },
  { code: '+63', label: '+63 (PH - Philippines)' },
  { code: '+95', label: '+95 (MM - Myanmar)' },
  { code: '+855', label: '+855 (KH - Cambodia)' },
  { code: '+856', label: '+856 (LA - Laos)' },
  { code: '+673', label: '+673 (BN - Brunei)' },

  // East & Central Asia
  { code: '+81', label: '+81 (JP - Japan)' },
  { code: '+82', label: '+82 (KR - South Korea)' },
  { code: '+852', label: '+852 (HK - Hong Kong)' },
  { code: '+853', label: '+853 (MO - Macau)' },
  { code: '+886', label: '+886 (TW - Taiwan)' },
  { code: '+976', label: '+976 (MN - Mongolia)' },
  { code: '+7', label: '+7 (KZ/RU - Kazakhstan / Russia)' },
  { code: '+998', label: '+998 (UZ - Uzbekistan)' },
  { code: '+996', label: '+996 (KG - Kyrgyzstan)' },
  { code: '+992', label: '+992 (TJ - Tajikistan)' },
  { code: '+994', label: '+994 (AZ - Azerbaijan)' },

  // Middle East
  { code: '+974', label: '+974 (QA - Qatar)' },
  { code: '+965', label: '+965 (KW - Kuwait)' },
  { code: '+968', label: '+968 (OM - Oman)' },
  { code: '+973', label: '+973 (BH - Bahrain)' },
  { code: '+962', label: '+962 (JO - Jordan)' },
  { code: '+964', label: '+964 (IQ - Iraq)' },
  { code: '+98', label: '+98 (IR - Iran)' },
  { code: '+961', label: '+961 (LB - Lebanon)' },
  { code: '+90', label: '+90 (TR - Turkey)' },

  // Europe
  { code: '+49', label: '+49 (DE - Germany)' },
  { code: '+33', label: '+33 (FR - France)' },
  { code: '+39', label: '+39 (IT - Italy)' },
  { code: '+34', label: '+34 (ES - Spain)' },
  { code: '+31', label: '+31 (NL - Netherlands)' },
  { code: '+41', label: '+41 (CH - Switzerland)' },
  { code: '+46', label: '+46 (SE - Sweden)' },
  { code: '+47', label: '+47 (NO - Norway)' },
  { code: '+48', label: '+48 (PL - Poland)' },
  { code: '+32', label: '+32 (BE - Belgium)' },
  { code: '+43', label: '+43 (AT - Austria)' },
  { code: '+351', label: '+351 (PT - Portugal)' },
  { code: '+30', label: '+30 (GR - Greece)' },

  // Africa
  { code: '+20', label: '+20 (EG - Egypt)' },
  { code: '+234', label: '+234 (NG - Nigeria)' },
  { code: '+27', label: '+27 (ZA - South Africa)' },
  { code: '+254', label: '+254 (KE - Kenya)' },
  { code: '+212', label: '+212 (MA - Morocco)' },
  { code: '+233', label: '+233 (GH - Ghana)' },
  { code: '+251', label: '+251 (ET - Ethiopia)' },

  // Americas & Oceania
  { code: '+55', label: '+55 (BR - Brazil)' },
  { code: '+52', label: '+52 (MX - Mexico)' },
  { code: '+54', label: '+54 (AR - Argentina)' },
  { code: '+61', label: '+61 (AU - Australia)' },
  { code: '+64', label: '+64 (NZ - New Zealand)' },
];

export default function QuoteModal({ isOpen, onClose, selectedProduct, t }) {
  const safeT = t || {};
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phoneCode: '+1',
    phone: '',
    whatsappCode: '+1',
    whatsapp: '',
    sameAsPhone: false,
    interest: '',
    certification: '',
    notes: '',
  });

  const [attachedFiles, setAttachedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      interest:
        selectedProduct ||
        safeT.modalDefaultInterest ||
        'Complete Product Catalog & Price List',
    }));
    setAttachedFiles([]);
    setSubmitted(false);
  }, [selectedProduct, isOpen, safeT.modalDefaultInterest]);

  if (!isOpen) return null;

  const handlePhoneCodeChange = (newCode) => {
    setFormData((prev) => ({
      ...prev,
      phoneCode: newCode,
      whatsappCode: prev.sameAsPhone ? newCode : prev.whatsappCode,
    }));
  };

  const handlePhoneChange = (newPhone) => {
    setFormData((prev) => ({
      ...prev,
      phone: newPhone,
      whatsapp: prev.sameAsPhone ? newPhone : prev.whatsapp,
    }));
  };

  const handleSameAsPhoneToggle = (checked) => {
    setFormData((prev) => ({
      ...prev,
      sameAsPhone: checked,
      whatsappCode: checked ? prev.phoneCode : prev.whatsappCode,
      whatsapp: checked ? prev.phone : prev.whatsapp,
    }));
  };

  const addFiles = (fileList) => {
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;
    setAttachedFiles((prev) => {
      const existingNames = new Set(prev.map((f) => `${f.name}-${f.size}`));
      const uniqueNew = incoming.filter(
        (f) => !existingNames.has(`${f.name}-${f.size}`)
      );
      return [...prev, ...uniqueNew].slice(0, 5); // max 5 files
    });
  };

  const removeFile = (index) => {
    setAttachedFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer?.files) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ready for future API / Database / EmailJS integration:
    // const payload = { ...formData, files: attachedFiles };
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-heading"
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-300 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top Modal Header */}
        <div className="bg-[#0B192C] text-white px-5 sm:px-6 py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-sky-400 shrink-0" />
            <h3 id="quote-modal-heading" className="text-sm font-extrabold">
              {safeT.modalTitle || 'Request Product Catalog & Official Quote'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-slate-300 hover:text-white p-1 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Compact Body */}
        <div className="p-5 sm:p-6 overflow-y-auto">
          {submitted ? (
            <div className="text-center py-6 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-lg font-extrabold text-[#0B192C]">
                {safeT.modalSuccessTitle || 'Inquiry & Catalog Request Received'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-md mx-auto">
                {safeT.modalSuccessMsg1 || 'Thank you,'}{' '}
                <strong>{formData.name}</strong>.{' '}
                {safeT.modalSuccessMsg2 ||
                  'Our biomedical engineering & export team will send the product brochure, certificate copies, and quotation for'}{' '}
                <strong>{formData.interest}</strong>{' '}
                {safeT.modalSuccessMsg3 || 'to'} <strong>{formData.email}</strong>{' '}
                {safeT.modalSuccessMsg4 || 'and WhatsApp'}{' '}
                <strong>
                  {formData.whatsappCode} {formData.whatsapp}
                </strong>
                .
              </p>

              {attachedFiles.length > 0 && (
                <p className="text-xs font-semibold text-blue-700">
                  {attachedFiles.length}{' '}
                  {safeT.modalFilesAttached || 'document(s) attached with your inquiry.'}
                </p>
              )}

              <button
                type="button"
                onClick={onClose}
                className="mt-4 bg-[#0B192C] hover:bg-blue-800 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition"
              >
                {safeT.modalCloseBtn || 'Close Window'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* SECTION 1: APPLICANT & INSTITUTION */}
              <div>
                <div className="flex items-center gap-2 pb-2 mb-2.5 border-b border-slate-200">
                  <span className="w-5 h-5 rounded-full bg-blue-700 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span className="text-xs font-extrabold text-[#0B192C]">
                    {safeT.modalSec1Title || 'Contact & Institution Details'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      {safeT.modalFieldName || 'Your Name *'}
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder={safeT.modalPlaceholderName || 'Dr. / Mr. / Ms.'}
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full pl-8 pr-3 py-2 rounded-lg border border-slate-300 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      {safeT.modalFieldOrg || 'Hospital / Clinic *'}
                    </label>
                    <div className="relative">
                      <Building2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder={
                          safeT.modalPlaceholderOrg || 'Hospital / Company'
                        }
                        value={formData.organization}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            organization: e.target.value,
                          })
                        }
                        className="w-full pl-8 pr-3 py-2 rounded-lg border border-slate-300 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      {safeT.modalFieldEmail || 'Email Address *'}
                    </label>
                    <div className="relative">
                      <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        placeholder={
                          safeT.modalPlaceholderEmail || 'name@hospital.com'
                        }
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full pl-8 pr-3 py-2 rounded-lg border border-slate-300 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 2: CONTACT NUMBERS WITH COUNTRY CODE */}
              <div>
                <div className="flex items-center gap-2 pb-2 mb-2.5 border-b border-slate-200">
                  <span className="w-5 h-5 rounded-full bg-blue-700 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span className="text-xs font-extrabold text-[#0B192C]">
                    {safeT.modalSec2Title || 'Contact Numbers'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Primary Contact Number */}
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      {safeT.modalFieldPhone || 'Contact Number *'}
                    </label>
                    <div className="flex gap-1.5">
                      <select
                        aria-label="Contact country code"
                        value={formData.phoneCode}
                        onChange={(e) => handlePhoneCodeChange(e.target.value)}
                        className="w-[108px] shrink-0 px-2 py-2 rounded-lg border border-slate-300 bg-slate-50 font-semibold text-[#0B192C] focus:border-blue-600 focus:outline-none"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={`p-${c.code}`} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        required
                        placeholder={
                          safeT.modalPlaceholderPhone || 'Phone number'
                        }
                        value={formData.phone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* WhatsApp Number */}
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      {safeT.modalFieldWhatsapp || 'WhatsApp Number *'}
                    </label>
                    <div className="flex gap-1.5">
                      <select
                        aria-label="WhatsApp country code"
                        disabled={formData.sameAsPhone}
                        value={formData.whatsappCode}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            whatsappCode: e.target.value,
                          })
                        }
                        className="w-[108px] shrink-0 px-2 py-2 rounded-lg border border-slate-300 bg-slate-50 font-semibold text-[#0B192C] disabled:opacity-60 focus:border-blue-600 focus:outline-none"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={`w-${c.code}`} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        required
                        disabled={formData.sameAsPhone}
                        placeholder={
                          safeT.modalPlaceholderWhatsapp || 'WhatsApp number'
                        }
                        value={formData.whatsapp}
                        onChange={(e) =>
                          setFormData({ ...formData, whatsapp: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 disabled:bg-slate-100 disabled:text-slate-500 focus:border-blue-600 focus:outline-none"
                      />
                    </div>

                    <label className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={formData.sameAsPhone}
                        onChange={(e) =>
                          handleSameAsPhoneToggle(e.target.checked)
                        }
                        className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                      />
                      <span>
                        {safeT.modalSameAsPhone ||
                          'WhatsApp number is the same as contact number'}
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* SECTION 3: EQUIPMENT & QUOTATION INQUIRY */}
              <div>
                <div className="flex items-center gap-2 pb-2 mb-2.5 border-b border-slate-200">
                  <span className="w-5 h-5 rounded-full bg-blue-700 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span className="text-xs font-extrabold text-[#0B192C]">
                    {safeT.modalSec3Title || 'Equipment & Quotation Inquiry'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <div className="sm:col-span-7">
                    <label className="block font-bold text-slate-700 mb-1">
                      {safeT.modalFieldInterest ||
                        'Equipment or Catalog Requested *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.interest}
                      onChange={(e) =>
                        setFormData({ ...formData, interest: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-blue-200 bg-blue-50/50 font-semibold text-[#0B192C] focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-5">
                    <label className="block font-bold text-slate-700 mb-1">
                      {safeT.modalFieldCert || 'Preferred Standard (Optional)'}
                    </label>
                    <select
                      value={formData.certification}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          certification: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-semibold text-slate-800 focus:border-blue-600 focus:outline-none"
                    >
                      <option value="">
                        {safeT.modalCertAny || 'Any Certified Standard'}
                      </option>
                      <option value="EU MDR">EU MDR (CE 2017/745)</option>
                      <option value="US FDA">US FDA 510(k) / PMA</option>
                      <option value="China NMPA">China NMPA</option>
                      <option value="FSC / Tender">
                        Legalized FSC / Tender Dossier
                      </option>
                    </select>
                  </div>
                </div>

                <div className="mt-2.5">
                  <label className="block font-bold text-slate-700 mb-1">
                    {safeT.modalFieldNotes || 'Specifications / Message (Optional)'}
                  </label>
                  <textarea
                    rows="2"
                    placeholder={
                      safeT.modalPlaceholderNotes ||
                      'Required quantity, destination port (CIF/FOB), or clinical specifications...'
                    }
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* SECTION 4: FILE ATTACHMENT (BOQ / TENDER / FLOOR PLAN) */}
              <div>
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-700 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                      4
                    </span>
                    <span className="text-xs font-extrabold text-[#0B192C]">
                      {safeT.modalSec4Title ||
                        'Attach BOQ, Tender List or Floor Plan'}{' '}
                      <span className="font-normal text-slate-500">
                        ({safeT.modalOptional || 'optional'})
                      </span>
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500">
                    PDF, DOCX, XLSX, JPG, PNG
                  </span>
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl px-4 py-3 text-center cursor-pointer transition ${
                    isDragging
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-slate-300 hover:border-blue-500 bg-slate-50/70'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.jpg,.jpeg,.png"
                    onChange={(e) => addFiles(e.target.files)}
                    className="hidden"
                  />
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                      <UploadCloud className="w-4 h-4" />
                    </div>
                    <div className="text-[11px] text-slate-700">
                      <strong className="text-[#0B192C]">
                        {safeT.modalDropText || 'Drag and drop files here'}
                      </strong>{' '}
                      {safeT.modalOrText || 'or'}{' '}
                      <span className="text-blue-700 font-bold underline">
                        {safeT.modalBrowseText || 'browse from your device'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Attached Files List */}
                {attachedFiles.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {attachedFiles.map((file, idx) => (
                      <li
                        key={`${file.name}-${idx}`}
                        className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-blue-50/70 border border-blue-200 text-[11px] font-semibold text-[#0B192C]"
                      >
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <Paperclip className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                          <span className="truncate">{file.name}</span>
                          <span className="text-[10px] text-slate-500 shrink-0">
                            ({(file.size / 1024).toFixed(0)} KB)
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFile(idx)}
                          aria-label={`Remove ${file.name}`}
                          className="text-slate-500 hover:text-red-600 p-0.5 shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {safeT.modalSubmitBtn || 'Send Catalog & Quote Request'}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}