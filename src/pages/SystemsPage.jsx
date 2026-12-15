import React, { useState, useEffect, useMemo } from 'react';
import {
  ShieldCheck,
  FileText,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
} from 'lucide-react';
import { getMedtechData } from '../data/medtechData';

// Exact mapping for all 24 devices in /public/equipment/ (Index 0 to 23)
const EQUIPMENT_BASE_PATHS = [
  '/equipment/ultrasound-1',
  '/equipment/ultrasound-2',
  '/equipment/xray-1',
  '/equipment/xray-2',
  '/equipment/cardiology-1',
  '/equipment/cardiology-2',
  '/equipment/icu-1',
  '/equipment/icu-2',
  '/equipment/ot-1',
  '/equipment/ot-2',
  '/equipment/anesthesia-1',
  '/equipment/anesthesia-2',
  '/equipment/lab-1',
  '/equipment/lab-2',
  '/equipment/cssd-1',
  '/equipment/cssd-2',
  '/equipment/dental-1',
  '/equipment/dental-2',
  '/equipment/ophthalmology-1',
  '/equipment/ophthalmology-2',
  '/equipment/physio-1',
  '/equipment/physio-2',
  '/equipment/obgyn-1',
  '/equipment/obgyn-2',
];

// Rich clinical descriptions & key specs for all 24 systems so cards are never empty
const DEVICE_SPECS_CATALOG = [
  {
    summary:
      'All-purpose trolley Color Doppler delivering sharp abdominal, OB/GYN, vascular, and small-parts imaging for busy diagnostic centers and outpatient hospitals.',
    specs: [
      '21.5" High-Resolution Medical LED + 13.3" Touch Panel',
      '4 Active Probe Ports (Convex, Linear, Transvaginal, Phased)',
      'PW / CW / Color / Power Doppler & Elastography',
      'DICOM 3.0 PACS Connectivity & Built-in Reporting',
    ],
  },
  {
    summary:
      'Lightweight notebook-style Color Doppler ultrasound engineered for bedside ICU scanning, emergency triage, anesthesia nerve blocks, and mobile outreach clinics.',
    specs: [
      '15.6" Anti-Glare HD Monitor with Backlit Keyboard',
      'Dual Transducer Connectors & Speckle Reduction Imaging',
      '2.5-Hour Rechargeable Li-Ion Battery for Bedside Use',
      'Auto IMT, OB Measurement & Tissue Harmonic Imaging',
    ],
  },
  {
    summary:
      'High-frequency mobile Digital Radiography (DR) system with wireless flat-panel detector for rapid bedside chest, orthopedic, and trauma imaging.',
    specs: [
      '32kW High-Frequency Inverter X-Ray Generator',
      '17"×17" Wireless Cesium Iodide (CsI) Flat Panel Detector',
      'Motorized Compact Column for Narrow ICU Corridors',
      'Low-Dose Pediatric & Adult AEC Exposure Protocols',
    ],
  },
  {
    summary:
      'Ultra-compact portable high-frequency X-ray unit designed for ward rounds, home healthcare, orthopedic clinics, and emergency field deployment.',
    specs: [
      '5kW High-Frequency Monoblock Tube Head (40–125 kV)',
      'Compatible with CR Cassettes & Wireless DR Detectors',
      'Touchscreen Anatomical APR Parameter Selection',
      'Foldable Mobile Stand with Dual-Brake Wheels',
    ],
  },
  {
    summary:
      '12-lead resting ECG workstation with a 10.1-inch touchscreen, automatic arrhythmia interpretation, and built-in thermal printer for cardiology and OPD screening.',
    specs: [
      'Simultaneous 12-Lead Acquisition & Glasgow Algorithm',
      '10.1" Capacitive Color Touchscreen with Grid Display',
      '210mm Built-in High-Speed Thermal Array Printer',
      'Internal Storage for 1,000+ Patient ECG Records (PDF/XML)',
    ],
  },
  {
    summary:
      'Compact 3/12-channel ambulatory Holter ECG recorder and PC analysis workstation for continuous 24 to 72-hour outpatient arrhythmia and ST-segment monitoring.',
    specs: [
      'Up to 72 Hours Continuous Recording on Single AAA Battery',
      'Pacemaker Detection & Heart Rate Variability (HRV) Analysis',
      'IP65 Splash-Resistant Lightweight Patient Recorder (<65g)',
      'Automated Atrial Fibrillation & Pause Event Template Review',
    ],
  },
  {
    summary:
      'Bedside multiparameter patient monitor tracking ECG, SpO2, NIBP, Respiration, Dual-Temp, and optional EtCO2 with clear visual and audio ICU alarms.',
    specs: [
      '15" Anti-Glare TFT Display with 8-Waveform Layout',
      'Masimo / Nellcor Compatible Low-Perfusion SpO2 Module',
      'Arrhythmia, ST-Segment & Drug Dose Calculation Suite',
      'Central Nursing Station LAN/Wi-Fi & 4-Hour Battery Backup',
    ],
  },
  {
    summary:
      'Modular stackable syringe and volumetric infusion pump station ensuring micro-precision IV medication and fluid delivery in ICU, NICU, and oncology wards.',
    specs: [
      '±2% Flow Rate Accuracy (0.1 to 1,500 mL/h)',
      'Auto-Recognition of 5mL, 10mL, 20mL, 30mL & 50mL Syringes',
      'Dynamic Pressure Sensing (DPS) & Anti-Bolus Protection',
      'Stackable Central Power Dock (2 to 8 Channels)',
    ],
  },
  {
    summary:
      'Microprocessor-controlled monopolar and bipolar electrosurgical generator offering smooth tissue cutting and safe coagulation across general and laparoscopic surgery.',
    specs: [
      '350W Pure Cut, Blend, Coag & Micro-Bipolar Modes',
      'Return Electrode Contact Quality Monitoring (REM)',
      'Auto Tissue Impedance Feedback for Minimal Thermal Spread',
      '10 Programmable Surgeon Memory Profiles & Foot Switch',
    ],
  },
  {
    summary:
      'Ceiling-mounted dual-dome shadowless LED surgical operating light delivering cold, high-CRI illumination for deep-cavity and general operating theaters.',
    specs: [
      '160,000 + 140,000 Lux Adjustable Illuminance Intensity',
      'Color Rendering Index (Ra) ≥ 96 for True Tissue Contrast',
      'Endoscopic Mode & Removable Autoclavable Sterile Handles',
      '60,000-Hour German OSRAM Medical LED Lifespan',
    ],
  },
  {
    summary:
      'Integrated anesthesia delivery workstation featuring dual-vaporizer mounts, electronic PEEP, tidal volume control, and multi-mode ventilation for adult and pediatric surgery.',
    specs: [
      'VCV, PCV, SIMV, PSV & Manual/Spontaneous Ventilation Modes',
      '10.4" Touchscreen with Real-Time Pressure-Volume Loops',
      'Heated Autoclavable CO2 Absorber Breathing Circuit',
      'Dual Selectatec Vaporizer Manifold with Interlock Safety',
    ],
  },
  {
    summary:
      'Turbine-driven ICU and intra-hospital transport ventilator supporting invasive and non-invasive (NIV) respiratory therapy without needing compressed air.',
    specs: [
      'Built-In High-Performance Turbine (No Air Compressor Needed)',
      'Adult, Pediatric & Infant Tidal Volume (20 to 2,000 mL)',
      'High-Flow Nasal Cannula (HFNC) O2 Therapy Mode Included',
      'Dual Hot-Swappable Batteries Offering 6 Hours Autonomy',
    ],
  },
  {
    summary:
      'High-throughput 5-part differential auto hematology analyzer utilizing tri-angle laser scatter and flow cytometry for complete CBC blood profiling.',
    specs: [
      '60 Samples/Hour Throughput with 29 Reportable Parameters',
      'Tri-Angle Laser Scatter + Chemical Dye Flow Cytometry',
      'Low 15 µL Whole-Blood / Capillary Sample Aspiration',
      '10.4" Touchscreen & Bi-Directional LIS Integration',
    ],
  },
  {
    summary:
      'Random-access fully automated clinical chemistry analyzer designed for routine hepatic, renal, lipid, cardiac, and diabetes panels in hospital laboratories.',
    specs: [
      '240 Tests/Hour Constant Throughput with STAT Priority',
      '40 Refrigerated Reagent Positions & 40 Sample Positions',
      'Automatic Probe Washing & Liquid-Level Collision Protection',
      'Low Reaction Volume (120 µL) to Minimize Reagent Cost',
    ],
  },
  {
    summary:
      '23-liter Class B pre- and post-vacuum tabletop steam sterilizer engineered for dental handpieces, ophthalmic instruments, and outpatient surgical packs.',
    specs: [
      'Triple Pre-Vacuum Cycle (EN 13060 Class B Standard)',
      'Bowie & Dick, Helix, and Vacuum Leak Test Programs',
      'Built-in Thermal Printer & USB Cycle Log Export',
      '304 Medical-Grade Stainless Steel Seamless Chamber',
    ],
  },
  {
    summary:
      '100-liter vertical hospital steam autoclave built for central sterile supply departments (CSSD) sterilizing wrapped surgical trays, linens, and glassware.',
    specs: [
      '100L Heavy-Duty 316L Stainless Steel Pressure Chamber',
      'Microprocessor PID Temperature Control (105°C–134°C)',
      'Automatic Over-Pressure, Over-Temp & Low-Water Safety Lock',
      'Integrated Drying Function & Validation Sensor Port',
    ],
  },
  {
    summary:
      'Ergonomic electro-mechanical dental chair unit equipped with silent DC motor, LED sensor operating lamp, and full assistant instrumentation.',
    specs: [
      'Silent 24V DC Motor with 3 Programmable Chair Positions',
      'Rotatable Ceramic Spittoon & Purified Water Bottle System',
      '3-Way Syringes, Scaler Prep & High/Low Suction Tubing',
      'Shadowless LED Oral Lamp with Touchless Sensor Control',
    ],
  },
  {
    summary:
      'Comprehensive ENT diagnosis and treatment workstation integrating positive/negative pressure spray, LED cold light source, and endoscopic camera system.',
    specs: [
      'Oil-Free Quiet Vacuum Suction & Compressed Air Spray',
      'Dual-Channel LED Cold Light Source & Pre-Heating Mirror',
      'Built-in Endoscope Holder & Instrument Disinfection Tray',
      'Optional Full-HD ENT Endoscopy Camera & Monitor Arm',
    ],
  },
  {
    summary:
      '5-step Galilean converging binocular slit lamp biomicroscope with integrated digital imaging module for anterior segment and corneal diagnostics.',
    specs: [
      '5-Step Magnification Drum (6x, 10x, 16x, 25x, 40x)',
      'Warm-White High-Luminance LED Slit Illumination',
      'Integrated Digital Camera Beam Splitter & Capture Software',
      'Smooth 3D Joystick Control & Yellow Barrier Filter',
    ],
  },
  {
    summary:
      'High-speed automated refractometer and keratometer featuring Hartmann wavefront sensor technology for accurate refractive error and corneal curvature measurement.',
    specs: [
      'Auto-Tracking 3D Motorized Chinrest & Pupil Alignment',
      'IOL Mode for Cataract & Pseudophakic Eye Measurement',
      '7" Tilting Color LCD Touchscreen & Auto-Cutter Printer',
      'Fast 0.3-Second Measurement per Eye with Keratometry',
    ],
  },
  {
    summary:
      'Extracorporeal radial shockwave therapy (ESWT) system for non-invasive orthopedic pain relief, tendinopathy, plantar fasciitis, and sports rehabilitation.',
    specs: [
      'Adjustable Energy (1.0–5.0 Bar) & Frequency (1–22 Hz)',
      '5 Interchangeable Titanium Transmitters (6mm to 36mm)',
      'Over 2 Million Shock Lifespan Handpiece Bullet Kit',
      'Preset Clinical Protocols with Anatomical Body Guide',
    ],
  },
  {
    summary:
      '4-channel electrotherapy and dual-frequency therapeutic ultrasound combination unit for neuromuscular stimulation, pain management, and post-op rehab.',
    specs: [
      '1 MHz & 3 MHz Waterproof Ergonomic Ultrasound Head',
      '4 Independent TENS, Interferential (IFC), EMS & Russian Channels',
      '7" Color Touchscreen with 100+ Evidence-Based Presets',
      'Contact Control Indicator & Vacuum Electrode Ready',
    ],
  },
  {
    summary:
      'Dual-ultrasound twin fetal and maternal CTG monitor with high-sensitivity waterproof FHR transducers and auto fetal movement scoring for labor wards.',
    specs: [
      '12.1" Folding Color Screen with Twin FHR Cross-Channel Check',
      '1 MHz Waterproof Pulsed-Wave Doppler Probes + TOCO',
      'Maternal SpO2, NIBP, ECG & Temp Monitoring Options',
      '152mm Wide Thermal Printer & Central OB Station Ready',
    ],
  },
  {
    summary:
      'Servo-controlled infant radiant warmer with APGAR timer, skin temperature feedback, and phototherapy readiness for NICU and delivery room stabilization.',
    specs: [
      'Pre-Warm, Manual & Baby Skin Servo Control Modes',
      'Far-Infrared Ceramic Heater with ±0.2°C Accuracy',
      'X-Ray Cassette Tray Under Tiltable Infant Bassinet',
      'Integrated APGAR Timer (1, 5, 10 Min) & LED Exam Light',
    ],
  },
];

const EXTENSIONS = ['.jpg', '.png', '.webp', '.jpeg'];

function DevicePhoto({ basePath, fallbackSrc, alt, categoryName }) {
  const [extIndex, setExtIndex] = useState(0);
  const [allFailed, setAllFailed] = useState(false);

  useEffect(() => {
    setExtIndex(0);
    setAllFailed(false);
  }, [basePath]);

  const currentSrc = basePath
    ? `${basePath}${EXTENSIONS[extIndex]}`
    : fallbackSrc;

  const handleImgError = () => {
    if (basePath && extIndex < EXTENSIONS.length - 1) {
      setExtIndex((prev) => prev + 1);
    } else {
      setAllFailed(true);
    }
  };

  if (allFailed || !currentSrc) {
    return (
      <div className="w-full h-full min-h-[240px] bg-slate-100 flex flex-col items-center justify-center p-5 text-center">
        <div className="w-11 h-11 rounded-xl bg-white border border-slate-300 text-blue-700 flex items-center justify-center shadow-2xs">
          <ImageIcon className="w-5 h-5" />
        </div>
        <p className="mt-2.5 text-xs font-extrabold text-[#0B192C] line-clamp-2">
          {alt}
        </p>
        <p className="mt-1 text-[11px] font-mono text-slate-700 bg-white px-2.5 py-0.5 rounded border border-slate-300">
          public{basePath}.jpg
        </p>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={`${alt} - ${categoryName} Medical Equipment by Great Square`}
      title={`${alt} (${categoryName})`}
      width="420"
      height="260"
      loading="eager"
      decoding="async"
      onError={handleImgError}
      className="w-full h-[250px] object-contain bg-white p-4"
    />
  );
}

export default function SystemsPage({
  selectedCategory,
  onSelectCategory,
  onOpenQuote,
  lang = 'en',
  t,
}) {
  const { categories, systems } = getMedtechData(lang);
  const defaultCategoryId = categories[0]?.id || 'Diagnostic Ultrasound';

  const [activeCatId, setActiveCatId] = useState(
    selectedCategory && selectedCategory !== 'All'
      ? selectedCategory
      : defaultCategoryId
  );
  const [showAllDepts, setShowAllDepts] = useState(false);

  useEffect(() => {
    if (selectedCategory && selectedCategory !== 'All') {
      setActiveCatId(selectedCategory);
    }
  }, [selectedCategory]);

  useEffect(() => {
    const idx = categories.findIndex((c) => c.id === activeCatId);
    if (idx >= 9) {
      setShowAllDepts(true);
    }
  }, [activeCatId, categories]);

  const handleDepartmentClick = (catId) => {
    setActiveCatId(catId);
    if (typeof onSelectCategory === 'function') {
      onSelectCategory(catId);
    }
  };

  const activeCategoryObj =
    categories.find((c) => c.id === activeCatId) || categories[0];

  const visibleDepartments = showAllDepts
    ? categories
    : categories.slice(0, 9);

  const departmentSystems = systems
    .map((sys, globalIdx) => ({
      ...sys,
      globalIdx,
    }))
    .filter((s) => (s.categoryId || s.category) === activeCatId)
    .slice(0, 2);

  // SEO JSON-LD Schema: Exposes all 24 devices, categories & images to Googlebot regardless of active tab
  const catalogSchema = useMemo(() => {
    const origin =
      typeof window !== 'undefined' ? window.location.origin : '';

    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Great Square Exclusive Certified Medical Equipment Systems',
      description:
        'Clinician-selected, factory-audited mid-range medical devices verified for EU MDR, US FDA, and China NMPA compliance across 12 clinical departments.',
      numberOfItems: systems.length,
      itemListElement: systems.map((sys, idx) => {
        const catObj = categories.find(
          (c) => c.id === (sys.categoryId || sys.category)
        );
        const fallbackInfo = DEVICE_SPECS_CATALOG[idx] || {};
        const descText =
          sys.simpleSummary ||
          sys.summary ||
          sys.description ||
          sys.desc ||
          fallbackInfo.summary ||
          '';
        const imgPath = EQUIPMENT_BASE_PATHS[idx]
          ? `${origin}${EQUIPMENT_BASE_PATHS[idx]}.jpg`
          : sys.image;

        return {
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Product',
            name: sys.name,
            description: descText,
            category: catObj?.name || 'Medical Equipment',
            image: imgPath,
            brand: {
              '@type': 'Brand',
              name: 'Great Square (SQUARE MEDTECH)',
            },
            additionalProperty: (
              sys.certifications || ['EU MDR', 'US FDA', 'China NMPA']
            ).map((cert) => ({
              '@type': 'PropertyValue',
              name: 'Regulatory Certification',
              value: cert,
            })),
          },
        };
      }),
    };
  }, [systems, categories]);

  return (
    <main className="bg-slate-50 min-h-screen">
      {/* Structured Data for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogSchema) }}
      />

      {/* 1. COMPACT & SYMMETRICAL HERO SECTION */}
      <section
        aria-labelledby="exclusive-systems-heading"
        className="bg-[#0B192C] text-white pt-6 pb-6 border-b border-slate-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/15">
            <div>
              <h1
                id="exclusive-systems-heading"
                className="text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight text-white leading-snug"
              >
                {t?.sysHeaderTitle || 'Exclusive Certified Medical Equipment Systems'}
              </h1>
              <p className="mt-1 text-xs sm:text-[13px] text-slate-300 max-w-2xl">
                {t?.sysHeaderSub ||
                  'Choose a clinical department below to explore 2 factory-audited, mid-range medical systems verified for EU MDR, US FDA, and China NMPA standards.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenQuote('Complete 24-System Exclusive Medical Catalog')
              }
              className="bg-blue-700 hover:bg-blue-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 transition shadow-xs shrink-0 self-start sm:self-auto cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{t?.requestCatalog || 'Request Catalog'}</span>
            </button>
          </div>

          {/* 2. UNIFORM EQUAL-WIDTH DEPARTMENT GRID */}
          <nav
            aria-label="Clinical Departments"
            className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2"
          >
            {visibleDepartments.map((cat) => {
              const isSelected = cat.id === activeCatId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleDepartmentClick(cat.id)}
                  className={`h-11 px-3 rounded-xl text-xs font-semibold transition flex items-center gap-2 border text-left cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#0B192C] border-white font-bold shadow-xs'
                      : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  <span
                    className={`text-[11px] font-extrabold shrink-0 ${
                      isSelected ? 'text-blue-700' : 'text-sky-400'
                    }`}
                  >
                    {cat.num}
                  </span>
                  <span className="truncate">{cat.name}</span>
                </button>
              );
            })}

            {categories.length > 9 && (
              <button
                type="button"
                aria-expanded={showAllDepts}
                onClick={() => setShowAllDepts((prev) => !prev)}
                className="h-11 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-1.5 border border-sky-400/50 bg-blue-700/40 hover:bg-blue-700 text-white cursor-pointer"
              >
                <span>
                  {showAllDepts
                    ? t?.sysShowLess || 'Show Less'
                    : `${t?.sysViewAll || 'View All'} (${categories.length})`}
                </span>
                {showAllDepts ? (
                  <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                )}
              </button>
            )}
          </nav>
        </div>
      </section>

      {/* 2. TWO DEDICATED EQUIPMENT CARDS FOR SELECTED DEPARTMENT */}
      <section
        aria-label={`${activeCategoryObj?.name} Exclusive Equipment`}
        className="py-8 sm:py-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
          {departmentSystems.map((sys, idx) => {
            const basePath = EQUIPMENT_BASE_PATHS[sys.globalIdx];
            const fallbackInfo = DEVICE_SPECS_CATALOG[sys.globalIdx] || {};

            const deviceSummary =
              sys.simpleSummary ||
              sys.summary ||
              sys.description ||
              sys.desc ||
              fallbackInfo.summary;

            const deviceSpecs =
              (Array.isArray(sys.highlights) && sys.highlights.length > 0
                ? sys.highlights
                : null) ||
              (Array.isArray(sys.specs) && sys.specs.length > 0
                ? sys.specs
                : null) ||
              (Array.isArray(sys.features) && sys.features.length > 0
                ? sys.features
                : null) ||
              fallbackInfo.specs ||
              [];

            return (
              <article
                key={sys.id || sys.name}
                className="bg-white rounded-2xl border border-slate-300 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-blue-500 transition"
              >
                {/* Left 4 Cols: Local Device Image */}
                <div className="lg:col-span-4 relative bg-white flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200">
                  {sys.riskClass && (
                    <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 bg-[#0B192C] text-white text-[11px] font-bold px-2.5 py-1 rounded-md">
                      <ShieldCheck className="w-3 h-3 text-sky-400" />
                      {sys.riskClass}
                    </span>
                  )}

                  <DevicePhoto
                    basePath={basePath}
                    fallbackSrc={sys.image}
                    alt={sys.name}
                    categoryName={activeCategoryObj?.name || 'Clinical'}
                  />
                </div>

                {/* Right 8 Cols: Clinical Details, Key Specs & Quote CTA */}
                <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                        {activeCategoryObj?.name} • {t?.sysSystemLabel || 'System'} 0{idx + 1}
                      </span>

                      <div className="flex flex-wrap gap-1.5">
                        {(
                          sys.certifications || ['EU MDR', 'US FDA', 'China NMPA']
                        ).map((cert, cIdx) => (
                          <span
                            key={cIdx}
                            className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#0B192C] border border-slate-300"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h2 className="mt-1.5 text-lg sm:text-2xl font-extrabold text-[#0B192C]">
                      {sys.name}
                    </h2>

                    {deviceSummary && (
                      <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {deviceSummary}
                      </p>
                    )}

                    {deviceSpecs.length > 0 && (
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {deviceSpecs.map((feat, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-start gap-2 text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-slate-600">
                      {t?.sysIncludesNote ||
                        'Includes calibration report, installation & clinician training'}
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenQuote(sys.name)}
                      className="bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                    >
                      <span>{t?.getQuoteSpecs || 'Get Quote & Specs'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
