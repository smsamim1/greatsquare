export const REGULATORY_FRAMEWORKS = [
  {
    id: 'CE',
    code: 'CE MDR (EU 2017/745)',
    badge: 'Most Trusted in Bangladesh',
    title: 'European Union Medical Device Regulation',
    doctorSummary:
      'In Bangladesh’s leading corporate and private hospitals, CE MDR certification is the primary benchmark for clinical safety, surgical precision, and tender eligibility.',
    hospitalBenefit:
      'Guarantees strict European Notified Body auditing and provides the legalized Free Sale Certificate (FSC) required for smooth DGDA import clearance in Bangladesh.',
    keyPoints: [
      'Audited by accredited EU Notified Bodies for Class Im, Ir, Is, IIa, IIb & III devices',
      'Full compliance with General Safety and Performance Requirements (GSPR)',
      'Backed by ISO 14971 Clinical Risk Management & Post-Market Surveillance (PMS)',
      'Directly streamlines DGDA Bangladesh registration and hospital procurement approval'
    ],
    pathwaySteps: [
      { step: '01', label: 'GSPR & Risk Audit', desc: 'Device safety & performance validation under EU MDR Annex VIII.' },
      { step: '02', label: 'Notified Body Review', desc: 'Independent inspection of Technical File and ISO 13485 QMS.' },
      { step: '03', label: 'Declaration & CE Mark', desc: 'Issuance of EU Certificate of Conformity and traceable CE marking.' },
      { step: '04', label: 'DGDA & Hospital Readiness', desc: 'Legalized EU Free Sale Certificate ready for Bangladesh customs.' }
    ],
    approvedLines: [
      { system: 'CranioVelo™ 80K Neurosurgical Drill', specialty: 'Neurosurgery & ENT', classTier: 'Class IIb', docStatus: 'Notified Body CE + FSC Ready' },
      { system: 'AeroMag™ 1.5T Zero-Boil-Off MRI', specialty: 'Diagnostic Radiology', classTier: 'Class IIb', docStatus: 'Notified Body CE + FSC Ready' },
      { system: 'CardioPulse™ Intravascular OCT/FFR', specialty: 'Interventional Cardiology', classTier: 'Class III', docStatus: 'EU Design Dossier + FSC Ready' },
      { system: 'RespiraCore™ V9 ICU Ventilator', specialty: 'Critical Care & ICU', classTier: 'Class IIb', docStatus: 'Notified Body CE + FSC Ready' },
      { system: 'EndoVision™ 4K-ICG Laparoscopy Tower', specialty: 'Minimally Invasive OR', classTier: 'Class IIa', docStatus: 'Notified Body CE + FSC Ready' }
    ]
  },
  {
    id: 'FDA',
    code: 'US FDA (21 CFR)',
    badge: 'Global Gold Standard',
    title: 'U.S. Food & Drug Administration Approval',
    doctorSummary:
      'Recognized worldwide as the highest benchmark for clinical efficacy, particularly valued by tertiary care centers, cardiac institutes, and oncology departments.',
    hospitalBenefit:
      'Every FDA-cleared or PMA-approved device is backed by rigorous preclinical bench testing, cybersecurity validation, and documented clinical outcomes.',
    keyPoints: [
      'FDA 510(k) Clearance demonstrating substantial clinical equivalence for Class II systems',
      'De Novo pathway for novel, next-generation medical technologies',
      'Premarket Approval (PMA) supported by human clinical trials for Class III devices',
      'Annual FDA Establishment Registration & Unique Device Identification (UDI)'
    ],
    pathwaySteps: [
      { step: '01', label: 'Product Code Mapping', desc: 'Assigning official FDA 3-letter classification and regulatory pathway.' },
      { step: '02', label: '510(k) / De Novo / PMA', desc: 'Evaluating biocompatibility, electrical safety, and clinical trial data.' },
      { step: '03', label: 'Establishment Listing', desc: 'Annual FDA facility registration and quality system compliance.' },
      { step: '04', label: 'Global Export Dossier', desc: 'US Certificate to Foreign Government (CFG) for international hospitals.' }
    ],
    approvedLines: [
      { system: 'AeroMag™ 1.5T Zero-Boil-Off MRI', specialty: 'Diagnostic Radiology', classTier: 'Class II (510k)', docStatus: 'FDA Cleared + CFG Available' },
      { system: 'CardioPulse™ Intravascular OCT/FFR', specialty: 'Interventional Cardiology', classTier: 'Class III (PMA/510k)', docStatus: 'FDA Approved + CFG Available' },
      { system: 'EndoVision™ 4K-ICG Laparoscopy Tower', specialty: 'Minimally Invasive OR', classTier: 'Class II (510k)', docStatus: 'FDA Cleared + CFG Available' }
    ]
  },
  {
    id: 'NMPA',
    code: 'NMPA (China)',
    badge: 'Shenzhen R&D Innovation',
    title: 'National Medical Products Administration',
    doctorSummary:
      'China’s premier medical device authority (formerly CFDA) mandates strict laboratory type-testing and clinical trials for advanced technologies engineered in Shenzhen.',
    hospitalBenefit:
      'Great Square selects only top-tier NMPA Class II & III systems that also hold international CE MDR or US FDA dual certifications—giving hospitals cutting-edge R&D at optimal value.',
    keyPoints: [
      'Mandatory Type Testing (EMC, Electrical Safety & Biocompatibility) at NMPA-accredited labs',
      'Compliance with strict Chinese National Standards (GB/T) & ISO 13485 QMS',
      'Clinical Evaluation Report (CER) or GCP clinical trials for Class II & III systems',
      '5-Year NMPA Registration License backed by continuous post-market surveillance'
    ],
    pathwaySteps: [
      { step: '01', label: 'NMPA Catalog Tiering', desc: 'Classification across Class I, II, or III national medical catalogs.' },
      { step: '02', label: 'National Lab Testing', desc: 'Physical, electrical, and biological safety testing in accredited labs.' },
      { step: '03', label: 'CMDE Technical Review', desc: 'Comprehensive review of ISO 14971 risk files and clinical evidence.' },
      { step: '04', label: 'Dual-Cert Selection', desc: 'Great Square selects NMPA systems paired with CE/FDA for export.' }
    ],
    approvedLines: [
      { system: 'CranioVelo™ 80K Neurosurgical Drill', specialty: 'Neurosurgery & ENT', classTier: 'NMPA Class III', docStatus: 'NMPA + CE MDR Dual Certified' },
      { system: 'AeroMag™ 1.5T Zero-Boil-Off MRI', specialty: 'Diagnostic Radiology', classTier: 'NMPA Class III', docStatus: 'NMPA + CE + FDA Triple Certified' },
      { system: 'RespiraCore™ V9 ICU Ventilator', specialty: 'Critical Care & ICU', classTier: 'NMPA Class III', docStatus: 'NMPA + CE MDR Dual Certified' },
      { system: 'PathoSeq™ 600 CLIA Immunoassay', specialty: 'Molecular Pathology', classTier: 'NMPA Class II', docStatus: 'NMPA + CE IVDR Certified' }
    ]
  },
  {
    id: 'ROA',
    code: 'RoA & DGDA Bangladesh',
    badge: 'Turnkey Local Clearance',
    title: 'Rest of Asia & Bangladesh DGDA Readiness',
    doctorSummary:
      'For hospital owners in Bangladesh, importing high-tech medical equipment requires proper DGDA registration, legalized Free Sale Certificates, and authorized local engineering support.',
    hospitalBenefit:
      'With our sourcing office in Shenzhen and regional headquarters in Dhaka, we handle end-to-end regulatory documentation, customs clearance, and biomedical installation.',
    keyPoints: [
      'Authenticated Free Sale Certificate (FSC) from Country of Origin (EU / USA / China)',
      'Complete dossier alignment for Directorate General of Drug Administration (DGDA)',
      'Authorized local representation, port clearance, and cold-chain/safe logistics',
      'On-site installation, calibration, and doctor/technician training in Bangladesh'
    ],
    pathwaySteps: [
      { step: '01', label: 'Origin FSC Verification', desc: 'Authenticating embassy-legalized Free Sale & ISO 13485 certificates.' },
      { step: '02', label: 'DGDA Dossier Filing', desc: 'Submitting technical manuals, clinical safety data, and local agent auth.' },
      { step: '03', label: 'Customs & Port Release', desc: 'Smooth regulatory clearance at Dhaka/Chattogram ports.' },
      { step: '04', label: 'Dhaka Biomedical Care', desc: 'Commissioning, operator certification, and local spare-parts warranty.' }
    ],
    approvedLines: [
      { system: 'All Great Square Exclusive Systems', specialty: 'Hospital-Wide Turnkey', classTier: 'Class I – III', docStatus: '100% FSC & DGDA Dossier Ready' }
    ]
  }
];

export const CLASSIFICATION_MATRIX = [
  {
    tier: 'Low-Risk Medical Devices',
    riskBadge: 'Class I',
    clinicalExamples: 'Precision surgical hand instruments, sterile single-use micro-accessories, digital diagnostic measuring tools.',
    euMdr: {
      classes: 'Class I, Is (Sterile), Im (Measuring), Ir (Reusable)',
      authority: 'Manufacturer Declaration of Conformity (Notified Body required for Is, Im, Ir)',
      requirements: 'Technical documentation, risk assessment, and signed EU Declaration of Conformity.'
    },
    usFda: {
      classes: 'Class I (General Controls)',
      authority: 'FDA Establishment Registration & Device Listing',
      requirements: 'Good Manufacturing Practices (GMP), labeling compliance, and annual registration.'
    },
    nmpa: {
      classes: 'Class I (Filing Management)',
      authority: 'Municipal Regulatory Filing',
      requirements: 'Product technical specifications, self-declaration, and safety dossier.'
    },
    greatSquareNote: 'We skip ordinary consumables—curating only specialized Class Is/Im/Ir surgical & measuring instruments with full batch traceability.'
  },
  {
    tier: 'Moderate-to-High Risk Devices',
    riskBadge: 'Class II / IIa / IIb',
    clinicalExamples: '1.5T MRI & CT Scanners, ICU Ventilators, 80,000 RPM Neuro Surgical Drills, 4K Laparoscopy Towers, CLIA Pathology Analyzers.',
    euMdr: {
      classes: 'Class IIa (Medium Risk) & Class IIb (Medium-High Risk)',
      authority: 'Mandatory EU Notified Body Conformity Assessment',
      requirements: 'Full GSPR compliance, Clinical Evaluation Report (CER), ISO 13485 QMS, and PMS Plan.'
    },
    usFda: {
      classes: 'Class II (Special Controls)',
      authority: 'FDA 510(k) Premarket Notification or De Novo Pathway',
      requirements: 'Substantial equivalence proof, electrical/EMC safety, and software cybersecurity validation.'
    },
    nmpa: {
      classes: 'Class II (Registration Management)',
      authority: 'Provincial NMPA Technical & Administrative Review',
      requirements: 'NMPA-accredited lab type testing, GB/T standards, ISO 14971 risk file, and CER.'
    },
    greatSquareNote: 'Primary specialty of Great Square: High-precision imaging, ICU life-support, and surgical platforms verified with dual/triple certifications.'
  },
  {
    tier: 'Highest Risk / Life-Sustaining Systems',
    riskBadge: 'Class III',
    clinicalExamples: 'Intravascular OCT/FFR Cardiology Consoles, Cranial Fixation Implants, Neuro-Vascular Systems, AI-Guided Surgical Navigation.',
    euMdr: {
      classes: 'Class III (Implantable & Critical Life-Support)',
      authority: 'Strict Notified Body Design Dossier & Clinical Investigation Review',
      requirements: 'Clinical investigations, Summary of Safety and Clinical Performance (SSCP), and strict PMCF.'
    },
    usFda: {
      classes: 'Class III (Premarket Approval)',
      authority: 'FDA Premarket Approval (PMA) — Most Stringent Global Pathway',
      requirements: 'Independent multi-center clinical trials proving safety and clinical effectiveness.'
    },
    nmpa: {
      classes: 'Class III (National Registration)',
      authority: 'National NMPA Center for Medical Device Evaluation (CMDE)',
      requirements: 'GCP-compliant clinical trials, full biocompatibility/electrical testing, and 5-year national license.'
    },
    greatSquareNote: 'Backed by our Clinical Board of Cardiovascular, Neuro, and Imaging specialists with dedicated 24/7 Dhaka biomedical engineering coverage.'
  }
];

export const RESEARCH_PROTOCOL_STEPS = [
  {
    number: '01',
    title: 'Factory QMS Audit',
    subtitle: 'ISO 13485 & Cleanroom Inspection',
    desc: 'Our Shenzhen biomedical team audits manufacturer production lines, QMS compliance, and global export history.'
  },
  {
    number: '02',
    title: 'Technical File GAP Review',
    subtitle: 'ISO 14971 Risk & Cybersecurity',
    desc: 'Leveraging our group’s QA/RA specialists, we inspect Design History Files, GSPR checklists, and risk reports.'
  },
  {
    number: '03',
    title: 'Clinical Evidence Check',
    subtitle: 'Lab Type-Testing & CER',
    desc: 'We verify electrical safety, biocompatibility reports, and peer-reviewed Clinical Evaluation Reports (CER).'
  },
  {
    number: '04',
    title: 'BD DGDA & FSC Alignment',
    subtitle: 'CE MDR / FDA / NMPA Authentication',
    desc: 'Every system is verified for authentic CE/FDA/NMPA certificates and legalized FSC for Bangladesh DGDA clearance.'
  },
  {
    number: '05',
    title: 'Dhaka Biomedical Support',
    subtitle: 'Installation, Training & PMS',
    desc: 'On-site commissioning, doctor/operator training, preventive calibration, and rapid spare-parts support from Dhaka.'
  }
];

export const CLINICAL_SPECIALTIES = [
  'All Specialties',
  'Neurosurgery & Spine',
  'Diagnostic Imaging',
  'Interventional Cardiology',
  'Critical Care & ICU',
  'Minimally Invasive OR',
  'Molecular Pathology'
];

export const EXCLUSIVE_SYSTEMS = [
  {
    id: 'craniovelo-80k',
    name: 'CranioVelo™ 80K Brushless Neurosurgical Drill System',
    specialty: 'Neurosurgery & Spine',
    certifications: ['CE', 'NMPA'],
    certLabels: ['CE MDR Certified', 'NMPA Class III'],
    riskClass: 'Class IIb (EU MDR)',
    image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=80',
    clinicalFocus: 'Zero-vibration 80,000 RPM brushless micromotor with intelligent torque feedback and dual peristaltic irrigation for delicate craniotomy and skull-base microsurgery.',
    hospitalReadiness: 'Includes autoclavable titanium handpieces, foot pedal, console, and 2-year local biomedical warranty.',
    techHighlights: [
      'Speed Range: 5,000 – 80,000 RPM stepless control',
      'Autoclavable titanium-alloy handpieces (134°C)',
      'Real-time thermal & torque protection algorithm',
      '7-inch capacitive surgical touch console'
    ]
  },
  {
    id: 'aeromag-15t',
    name: 'AeroMag™ 1.5T Zero-Boil-Off Superconducting MRI',
    specialty: 'Diagnostic Imaging',
    certifications: ['CE', 'FDA', 'NMPA'],
    certLabels: ['CE MDR', 'US FDA 510(k)', 'NMPA Class III'],
    riskClass: 'Class IIb (EU MDR) / Class II (FDA)',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80',
    clinicalFocus: 'Ultra-short magnet superconducting MRI featuring AI-accelerated compressed sensing (40% faster scan times) and a 70cm wide bore for claustrophobic and bariatric patients.',
    hospitalReadiness: 'Turnkey RF shielding design, chiller installation, and application specialist training in Dhaka.',
    techHighlights: [
      'Field Strength: 1.5 Tesla with zero helium boil-off',
      'Gradient System: 45 mT/m amplitude, 200 T/m/s slew rate',
      'Deep-learning AI noise suppression & auto-positioning',
      '24-channel high-density neuro & cardiac phased-array coils'
    ]
  },
  {
    id: 'cardiopulse-oct',
    name: 'CardioPulse™ Intravascular OCT & FFR Imaging System',
    specialty: 'Interventional Cardiology',
    certifications: ['CE', 'FDA'],
    certLabels: ['CE MDR Class III', 'US FDA 510(k)'],
    riskClass: 'Class III (High-Risk Precision)',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
    clinicalFocus: 'High-resolution Optical Coherence Tomography (10µm axial resolution) combined with Fractional Flow Reserve (FFR) to guide complex percutaneous coronary interventions (PCI).',
    hospitalReadiness: 'Seamless integration with existing CathLab angiography suites; sterile imaging catheters supplied.',
    techHighlights: [
      'Axial Resolution: 10 µm ultra-high-definition vessel wall view',
      'Automated 3D stent apposition & lumen area quantification',
      'Co-registration with CathLab angiography',
      '180 frames/sec rapid pullback speed'
    ]
  },
  {
    id: 'respiracore-v9',
    name: 'RespiraCore™ V9 Turbine ICU Life-Support Ventilator',
    specialty: 'Critical Care & ICU',
    certifications: ['CE', 'NMPA'],
    certLabels: ['CE MDR', 'NMPA Class III'],
    riskClass: 'Class IIb (Life-Sustaining)',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80',
    clinicalFocus: 'High-performance servo-turbine ventilator supporting neonatal to adult ICU patients with integrated volumetric capnography, transpulmonary pressure monitoring, and lung recruitment tools.',
    hospitalReadiness: 'Independent of central compressed air; includes medical trolley, humidifier, and 6-hour backup battery.',
    techHighlights: [
      'Tidal Volume: 2 mL (Neonatal) to 2,500 mL (Adult)',
      '18.5-inch detachable medical-grade touchscreen UI',
      'Dual hot-swappable Li-ion batteries (6+ hours)',
      'IntelliWean™ automated weaning & SBT protocol'
    ]
  },
  {
    id: 'endovision-4k',
    name: 'EndoVision™ 4K-ICG Fluorescence Laparoscopic Tower',
    specialty: 'Minimally Invasive OR',
    certifications: ['CE', 'FDA'],
    certLabels: ['CE MDR', 'US FDA 510(k)'],
    riskClass: 'Class IIa (EU MDR)',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80',
    clinicalFocus: 'True 4K UHD (3840×2160) CMOS endoscopic camera platform with Near-Infrared Indocyanine Green (NIR/ICG) fluorescence overlay for real-time biliary tract and tumor perfusion mapping.',
    hospitalReadiness: 'Complete mobile OT cart with 32" 4K monitor, LED cold light source, and heated CO2 insufflator.',
    techHighlights: [
      '4K Ultra-HD + NIR/ICG simultaneous overlay modes',
      '32-inch 4K surgical display with BT.2020 wide color gamut',
      '45L/min high-flow heated CO2 insufflator with smoke evacuation',
      'Autoclavable 3-chip camera head'
    ]
  },
  {
    id: 'pathoseq-clia',
    name: 'PathoSeq™ 600 Automated CLIA Immunoassay Analyzer',
    specialty: 'Molecular Pathology',
    certifications: ['CE', 'NMPA'],
    certLabels: ['CE IVDR', 'NMPA Class II'],
    riskClass: 'Class B/C (EU IVDR)',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80',
    clinicalFocus: 'Fully automated magnetic-bead Chemiluminescence Immunoassay (CLIA) system delivering 600 tests/hour across cardiac markers, oncology panels, infectious diseases, and endocrinology.',
    hospitalReadiness: 'Full LIS/HL7 laboratory integration, cold-chain reagent supply, and preventive maintenance contract.',
    techHighlights: [
      'Throughput: Up to 600 tests/hour with STAT priority',
      '150+ validated IVD assay menus (Oncology, Cardiac, Thyroid)',
      'Non-stop reagent & cuvette loading with clot detection',
      'Bidirectional HL7 / LIS hospital integration'
    ]
  }
];