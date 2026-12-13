export const MEDICAL_SECTORS = [
  {
    id: 'imaging',
    title: 'Diagnostic Imaging & Radiology',
    shortDesc: 'High-precision MRI, CT scanners, digital X-ray, and color Doppler ultrasound systems.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80',
    highlights: ['1.5T & 3.0T MRI Systems', '64/128-Slice CT Scanners', '4D Color Doppler Ultrasound', 'Digital Radiography (DR)']
  },
  {
    id: 'surgical',
    title: 'Surgical & Operating Room (OR)',
    shortDesc: 'Next-generation electro-surgical units, anesthesia workstations, OT tables, and LED surgical lights.',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80',
    highlights: ['High-Speed Surgical Drills', 'Anesthesia Workstations', 'Shadowless LED OT Lights', 'Laparoscopic Towers']
  },
  {
    id: 'critical-care',
    title: 'Critical Care & ICU Systems',
    shortDesc: 'Life-support ICU ventilators, multi-parameter patient monitors, defibrillators, and infusion pumps.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80',
    highlights: ['Invasive/Non-Invasive Ventilators', '15" Modular Patient Monitors', 'Biphasic Defibrillators', 'Smart Syringe & Infusion Pumps']
  },
  {
    id: 'laboratory',
    title: 'Clinical Laboratory & Pathology',
    shortDesc: 'Fully automated biochemistry, hematology, immunoassay analyzers, and biosafety cabinets.',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80',
    highlights: ['5-Part Hematology Analyzers', 'Automated Biochemistry Systems', 'PCR & Molecular Diagnostics', 'Class II Biosafety Cabinets']
  },
  {
    id: 'sterilization',
    title: 'CSSD & Infection Control',
    shortDesc: 'Hospital-grade steam autoclaves, plasma sterilizers, ultrasonic cleaners, and washer-disinfectors.',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=900&q=80',
    highlights: ['Horizontal Steam Autoclaves', 'Low-Temp Hydrogen Peroxide Plasma', 'Automated Endoscope Reprocessors', 'Medical Air Purifiers']
  },
  {
    id: 'cardiology-dental',
    title: 'Cardiology, Dental & Ophthalmology',
    shortDesc: '12-channel ECGs, CathLab systems, ergonomic dental chairs, and ophthalmic surgical microscopes.',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
    highlights: ['12-Channel Digital ECG & Holter', 'Ophthalmic Operating Microscopes', 'Integrated Dental Care Units', 'Fetal & Maternal Monitors']
  }
];

export const PRODUCTS_LIST = [
  {
    id: 'gs-mri-300',
    name: 'AeroScan™ 1.5T Superconducting MRI',
    category: 'imaging',
    categoryLabel: 'Diagnostic Imaging',
    badge: 'CE & FDA Certified',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    summary: 'Zero-boil-off helium technology with AI-accelerated fast scan sequences and ultra-wide 70cm patient bore.',
    specs: ['Field Strength: 1.5 Tesla', 'Bore Diameter: 70 cm', 'Gradient Amplitude: 45 mT/m', 'AI Noise Reduction Engine']
  },
  {
    id: 'gs-drill-80k',
    name: 'VeloSurg® 80,000 RPM High-Speed Surgical Drill',
    category: 'surgical',
    categoryLabel: 'Surgical & OR',
    badge: 'Neuro & ENT Flagship',
    image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=800&q=80',
    summary: 'Precision brushless micromotor system engineered for cranial, spinal, and otolaryngology microsurgery.',
    specs: ['Max Speed: 80,000 RPM', '7-Inch Touch Console', 'Dual Irrigation Pump', 'Autoclavable Handpieces']
  },
  {
    id: 'gs-vent-v9',
    name: 'RespiraPro™ V9 ICU Critical Care Ventilator',
    category: 'critical-care',
    categoryLabel: 'Critical Care & ICU',
    badge: 'Adult / Pediatric / Neonatal',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80',
    summary: 'Turbine-driven multi-mode ventilator with integrated capnography, lung recruitment tools, and 18.5" touchscreen.',
    specs: ['Tidal Volume: 2ml – 2500ml', '18.5" Detachable TFT Display', 'Dual Hot-Swappable Batteries', 'Auto-Weaning Intelligence']
  },
  {
    id: 'gs-bio-800',
    name: 'ChemAuto™ 800 Clinical Chemistry Analyzer',
    category: 'laboratory',
    categoryLabel: 'Laboratory & Pathology',
    badge: 'High Throughput',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
    summary: 'Random-access automated biochemistry analyzer delivering up to 800 photometric tests per hour with ISE module.',
    specs: ['Throughput: 800 Tests/Hour', '120 Refrigerated Reagent Positions', 'Holographic Concave Grating', 'LIS Bidirectional Ready']
  },
  {
    id: 'gs-us-4d',
    name: 'SonoClear™ X9 4D Color Doppler Ultrasound',
    category: 'imaging',
    categoryLabel: 'Diagnostic Imaging',
    badge: 'CE Approved',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
    summary: 'Next-gen beamforming architecture offering crystal-clear vascular, OB/GYN, cardiac, and elastography imaging.',
    specs: ['23.8" Medical LED Monitor', '4 Active Probe Ports', 'Shear-Wave Elastography', 'Auto-IMT & EF Measurement']
  },
  {
    id: 'gs-mon-m15',
    name: 'VitaGuard™ M15 Modular Patient Monitor',
    category: 'critical-care',
    categoryLabel: 'Critical Care & ICU',
    badge: 'ISO 13485 Certified',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
    summary: 'Plug-and-play modular monitor supporting 12-lead ECG, Masimo SpO2, IBP, EtCO2, and cardiac output.',
    specs: ['15.6" Capacitive Touchscreen', 'Fanless Silent Design', 'Central Station Wi-Fi Sync', '5-Hour Lithium Backup']
  },
  {
    id: 'gs-auto-500',
    name: 'SterilMax™ 500L Double-Door Steam Autoclave',
    category: 'sterilization',
    categoryLabel: 'CSSD & Infection Control',
    badge: 'Hospital CSSD Grade',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=800&q=80',
    summary: '316L stainless steel chamber vacuum sterilizer with automated sliding doors for sterile/unsterile zone separation.',
    specs: ['Chamber Volume: 500 Liters', '316L Medical Stainless Steel', 'Bowie-Dick & Vacuum Test', 'PLC Touchscreen Control']
  },
  {
    id: 'gs-anes-a7',
    name: 'AnesCore™ A7 Digital Anesthesia Workstation',
    category: 'surgical',
    categoryLabel: 'Surgical & OR',
    badge: 'Precision Gas Delivery',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80',
    summary: 'Electronic flowmeter anesthesia system with heated breathing circuit and low-flow optimization.',
    specs: ['Electronic Fresh Gas Mixer', 'Integrated AGSS Scavenging', '15" Full-Color Ventilator UI', '3 Auxiliary Power Outlets']
  }
];

export const CERTIFICATIONS = [
  { code: 'ISO 13485', label: 'Medical Devices QMS' },
  { code: 'CE MDR', label: 'European Conformity' },
  { code: 'US FDA', label: 'Registered Facility' },
  { code: 'DGDA', label: 'Bangladesh Compliant' },
];