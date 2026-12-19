import { SYSTEMS_I18N } from './systemsTranslations';
import { PAGES_I18N } from './pagesTranslations';
export const EQUIPMENT_CATEGORIES = [
  {
    id: 'Diagnostic Ultrasound',
    num: '01',
    name: 'Diagnostic Ultrasound',
    iconType: 'ultrasound',
    subtitle: 'Trolley & portable Color Doppler scanners',
  },
  {
    id: 'Digital X-Ray & Imaging',
    num: '02',
    name: 'Digital X-Ray & Imaging',
    iconType: 'xray',
    subtitle: 'Mobile DR X-ray & dental imaging units',
  },
  {
    id: 'Cardiology & ECG',
    num: '03',
    name: 'Cardiology & ECG',
    iconType: 'cardiology',
    subtitle: '12-channel ECG, Holter & ABPM systems',
  },
  {
    id: 'Critical Care & ICU',
    num: '04',
    name: 'Critical Care & ICU',
    iconType: 'icu',
    subtitle: 'Multiparameter monitors & infusion pumps',
  },
  {
    id: 'Operating Theater & Surgery',
    num: '05',
    name: 'Operating Theater & Surgery',
    iconType: 'surgery',
    subtitle: 'Electrosurgical units & shadowless OT lights',
  },
  {
    id: 'Anesthesia & Respiratory',
    num: '06',
    name: 'Anesthesia & Respiratory',
    iconType: 'anesthesia',
    subtitle: 'Anesthesia machines & BiPAP ventilators',
  },
  {
    id: 'Laboratory & Pathology',
    num: '07',
    name: 'Laboratory & Pathology',
    iconType: 'lab',
    subtitle: '5-part hematology & chemistry analyzers',
  },
  {
    id: 'Sterilization & CSSD',
    num: '08',
    name: 'Sterilization & CSSD',
    iconType: 'sterilization',
    subtitle: 'Class B autoclaves & plasma sterilizers',
  },
  {
    id: 'Dentistry & ENT',
    num: '09',
    name: 'Dentistry & ENT',
    iconType: 'dentistry',
    subtitle: 'Dental chairs & ENT treatment stations',
  },
  {
    id: 'Ophthalmology & Vision',
    num: '10',
    name: 'Ophthalmology & Vision',
    iconType: 'ophthalmology',
    subtitle: 'Slit lamps & auto refractometers',
  },
  {
    id: 'Physiotherapy & Rehab',
    num: '11',
    name: 'Physiotherapy & Rehab',
    iconType: 'rehab',
    subtitle: 'Shockwave ESWT & electrotherapy units',
  },
  {
    id: 'Gynecology & Pediatrics',
    num: '12',
    name: 'Gynecology & Pediatrics',
    iconType: 'obgyn',
    subtitle: 'Fetal CTG monitors & infant warmers',
  },
];

// 2 Practical, High-Demand Mid-Range Systems per Category (24 Total)
export const EXCLUSIVE_SYSTEMS = [
  // 01. Diagnostic Ultrasound (2)
  {
    id: 'us-trolley-4d',
    name: 'SonoVista™ S60 Trolley Color Doppler Ultrasound',
    category: 'Diagnostic Ultrasound',
    certifications: ['EU MDR', 'US FDA', 'China NMPA'],
    classTier: 'Class IIa',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'All-purpose trolley Color Doppler delivering sharp abdominal, OB/GYN, vascular, and small-parts imaging for busy diagnostic centers.',
    specs: [
      '21.5-inch Full HD medical monitor + 13.3-inch touch panel',
      '4 active probe ports with Convex, Linear & Transvaginal probes',
      'Speckle reduction & spatial compounding for crisp tissue borders',
      'One-key image optimization & DICOM 3.0 connectivity',
    ],
    hospitalValue:
      'Includes 3 standard probes, gel warmer, on-site installation, and application training.',
  },
  {
    id: 'us-portable-doppler',
    name: 'SonoGo™ P20 Laptop Color Doppler Scanner',
    category: 'Diagnostic Ultrasound',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIa',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Portable laptop-style Color Doppler built for bedside ICU rounds, emergency rooms, anesthesia nerve blocks, and mobile clinics.',
    specs: [
      '15.6-inch anti-glare wide-angle HD display (5.5 kg weight)',
      'Fast 25-second boot time for emergency bedside scanning',
      'Dual probe connectors with needle-visualization mode',
      'Integrated lithium battery for 2.5 hours unplugged scanning',
    ],
    hospitalValue:
      'Includes travel case, mobile height-adjustable cart, and 24-month warranty.',
  },

  // 02. Digital X-Ray & Imaging (2)
  {
    id: 'xray-mobile-dr',
    name: 'RayFlex™ 32kW Mobile Digital Radiography (DR) System',
    category: 'Digital X-Ray & Imaging',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIb',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Compact high-frequency mobile X-ray unit paired with a wireless Cesium Iodide flat-panel detector for instant bedside chest and orthopedic imaging.',
    specs: [
      '32kW high-frequency generator with low patient radiation dose',
      '17×17-inch wireless flat-panel detector (3-second image preview)',
      '19-inch touchscreen workstation with built-in PACS/DICOM export',
      'Motor-assisted compact wheelbase for narrow ward corridors',
    ],
    hospitalValue:
      'Includes wireless detector, lead aprons, calibration, and radiation safety setup.',
  },
  {
    id: 'xray-portable-hf',
    name: 'AeroRay™ 5kW Portable High-Frequency X-Ray Unit',
    category: 'Digital X-Ray & Imaging',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIb',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Lightweight portable X-ray system ideal for orthopedic clinics, trauma rooms, and satellite diagnostic centers requiring reliable extremity and chest films.',
    specs: [
      '5kW micro-focus X-ray tube for sharp bone and joint detail',
      'Digital anatomical program memory for fast exposure settings',
      'Foldable mobile stand with effortless vertical tube positioning',
      'Compatible with both CR cassettes and wireless DR detectors',
    ],
    hospitalValue:
      'Supplied with mobile stand, hand exposure switch, and 2-year warranty.',
  },

  // 03. Cardiology & ECG (2)
  {
    id: 'cardio-ecg12',
    name: 'CardioTrack™ 12-Channel Digital ECG Workstation',
    category: 'Cardiology & ECG',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIa',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      '12-lead resting ECG machine with a 10.1-inch touchscreen, automatic arrhythmia interpretation, and built-in thermal printer for fast OPD and ward screening.',
    specs: [
      '12-lead simultaneous acquisition with Glasgow analysis algorithm',
      '10.1-inch high-resolution color touchscreen',
      'Built-in rechargeable battery for 4+ hours mobile ward rounds',
      'Direct PDF/XML export via USB, Wi-Fi & hospital network',
    ],
    hospitalValue:
      'Includes 12-lead patient cable, chest/limb electrodes, trolley, and 2-year warranty.',
  },
  {
    id: 'cardio-holter',
    name: 'RhythmPulse™ 24/48-Hour Ambulatory Holter & ABPM',
    category: 'Cardiology & ECG',
    certifications: ['EU MDR', 'US FDA'],
    classTier: 'Class IIa',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Pocket-sized 3/12-channel ambulatory ECG recorder paired with fast PC analysis software to detect intermittent arrhythmias and silent ischemia.',
    specs: [
      'Compact 50g waterproof recorder for comfortable daily wear',
      'Continuous 24 to 72-hour recording on single AAA battery',
      'Automated ST-segment, HRV & pacemaker spike detection',
      'Generates clear one-click physician summary reports',
    ],
    hospitalValue:
      'Supplied with 2 recorders, analysis software license, carry pouches, and training.',
  },

  // 04. Critical Care & ICU (2)
  {
    id: 'icu-monitor-15',
    name: 'VitalGuard™ M15 15-Inch Multiparameter ICU Monitor',
    category: 'Critical Care & ICU',
    certifications: ['EU MDR', 'US FDA', 'China NMPA'],
    classTier: 'Class IIb',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Bedside patient monitor tracking ECG, SpO2, NIBP, Respiration, Dual-Temp, and optional EtCO2 with clear visual/audio alarms for ICU and recovery rooms.',
    specs: [
      '15-inch anti-glare touchscreen with 8-waveform display',
      'Low-perfusion SpO2 sensor & clinical-grade NIBP accuracy',
      'Fanless silent cooling design ideal for quiet ICU wards',
      'Central nursing station Wi-Fi/LAN monitoring ready',
    ],
    hospitalValue:
      'Includes adult/pediatric cuffs, SpO2 probe, ECG cable, and wall/rolling mount.',
  },
  {
    id: 'icu-infusion-station',
    name: 'FlowSafe™ Stackable Syringe & Volumetric Infusion Pump',
    category: 'Critical Care & ICU',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIb',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Precision medication delivery workstation combining syringe and volumetric infusion pumps with anti-bolus protection and dose error reduction.',
    specs: [
      '±2% flow accuracy from 0.1 mL/h to 1,200 mL/h',
      'Auto-recognition of 5mL to 60mL standard syringe brands',
      'Dual-CPU safety monitoring with air-in-line & occlusion alarms',
      'Modular stackable docking station for 4 to 8 ICU channels',
    ],
    hospitalValue:
      'Includes pole clamp, power docking rack, and nurse hands-on calibration training.',
  },

  // 05. Operating Theater & Surgery (2)
  {
    id: 'ot-esu-350',
    name: 'SurgiCut™ 350W Digital Electrosurgical Generator (ESU)',
    category: 'Operating Theater & Surgery',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIb',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Microprocessor-controlled monopolar and bipolar diathermy unit offering smooth tissue cutting and safe coagulation across general and gynecological surgeries.',
    specs: [
      '350W max output with Pure Cut, Blend, Spray & Bipolar modes',
      'Real-time patient return electrode contact quality monitor',
      'Minimal thermal spread for faster post-op tissue healing',
      'Waterproof dual foot-switch & hand-control pencil support',
    ],
    hospitalValue:
      'Supplied with reusable/disposable pencils, bipolar forceps, neutral plates, and cart.',
  },
  {
    id: 'ot-led-light',
    name: 'LumiSurg™ Dual-Dome Shadowless LED OT Light',
    category: 'Operating Theater & Surgery',
    certifications: ['EU MDR', 'US FDA'],
    classTier: 'Class I',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Ceiling-mounted dual-dome surgical LED lighting system with adjustable color temperature, deep-cavity illumination, and sterilizable handles.',
    specs: [
      'Up to 160,000 Lux illumination with 96+ Color Rendering Index (Ra)',
      'Adjustable color temperature (3,800K – 5,000K) to reduce eye strain',
      'Endoscopy ambient mode for laparoscopic procedures',
      '50,000+ hour German Osram LED bulb lifespan',
    ],
    hospitalValue:
      'Includes ceiling mounting kit, sterilizable handles, and installation support.',
  },

  // 06. Anesthesia & Respiratory (2)
  {
    id: 'anes-workstation',
    name: 'AeroVent™ A600 Anesthesia Workstation with Ventilator',
    category: 'Anesthesia & Respiratory',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIb',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Integrated anesthesia delivery system featuring dual-vaporizer mounts, electronic PEEP, tidal volume compensation, and a 12.1-inch ventilation monitor.',
    specs: [
      'Supports VCV, PCV, SIMV, PSV & Manual ventilation modes',
      'Heated breathing circuit reducing water condensation',
      'Selectatec-compatible dual vaporizer manifold (Sevoflurane/Isoflurane)',
      'Built-in backup battery for 120+ minutes uninterrupted surgery',
    ],
    hospitalValue:
      'Includes 1 vaporizer, patient breathing circuits, O2/N2O hoses, and installation.',
  },
  {
    id: 'resp-bipap-icu',
    name: 'BreatheCare™ V30 Non-Invasive & Transport Ventilator',
    category: 'Anesthesia & Respiratory',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIb',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Turbine-driven respiratory ventilator supporting adult and pediatric patients in HDU, emergency wards, and intra-hospital ambulance transfers.',
    specs: [
      'High-flow oxygen therapy (HFNC) + CPAP, BiPAP, SIMV & PCV modes',
      'Internal quiet medical turbine (no external air compressor required)',
      '10.4-inch color touchscreen with real-time pressure/flow loops',
      '4-hour swappable lithium battery for safe patient transport',
    ],
    hospitalValue:
      'Includes mobile trolley, humidifier, NIV masks, and clinical staff training.',
  },

  // 07. Laboratory & Pathology (2)
  {
    id: 'lab-hema-5part',
    name: 'HemaCount™ H50 5-Part Auto Hematology Analyzer',
    category: 'Laboratory & Pathology',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class II',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Automated 5-part differential CBC analyzer using tri-angle laser scatter to process 60 samples per hour with low reagent consumption.',
    specs: [
      '29 reportable CBC parameters + 3D scattergrams & histograms',
      'Throughput: 60 samples/hour with only 15 µL whole blood',
      'Built-in reagent storage & automated clog-clearing',
      'Bi-directional LIS laboratory software integration',
    ],
    hospitalValue:
      'Includes starter reagent pack, quality controls, LIS setup, and maintenance.',
  },
  {
    id: 'lab-biochem-240',
    name: 'BioChem™ A240 Fully Automated Chemistry Analyzer',
    category: 'Laboratory & Pathology',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class II',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Benchtop random-access clinical chemistry analyzer performing 240 tests/hour across liver, kidney, lipid, cardiac, and diabetes panels.',
    specs: [
      'Constant 240 tests/hour throughput with STAT sample priority',
      '40 refrigerated reagent positions (2°C – 8°C onboard cooling)',
      'Automatic probe washing & liquid-level collision protection',
      'Low reaction volume (120 µL) reducing per-test cost',
    ],
    hospitalValue:
      'Supplied with reusable reaction cuvettes, barcode reader, and full lab training.',
  },

  // 08. Sterilization & CSSD (2)
  {
    id: 'cssd-autoclave-23l',
    name: 'SteriPure™ 23L Class B Tabletop Steam Autoclave',
    category: 'Sterilization & CSSD',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIb',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'European Class B triple-vacuum steam sterilizer engineered for dental clinics, minor OTs, ophthalmology centers, and wrapped hollow instruments.',
    specs: [
      '3-time pre-vacuum cycle meeting EN 13060 Class B standard',
      'Bowie & Dick, Helix, and Vacuum leak self-test programs',
      'Built-in thermal cycle printer & USB sterilization log export',
      '304 medical-grade stainless steel chamber with double safety lock',
    ],
    hospitalValue:
      'Includes 3 instrument trays, tray holder, drain hose, and 2-year warranty.',
  },
  {
    id: 'cssd-vertical-100l',
    name: 'SteriVault™ 100L Vertical Hospital Steam Sterilizer',
    category: 'Sterilization & CSSD',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIb',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Heavy-duty 100-liter vertical autoclave with handwheel quick-open door, automated drying cycle, and digital PID control for hospital CSSD departments.',
    specs: [
      '100L capacity ideal for surgical linen packs, gowns & instrument sets',
      'Automated water-level protection, over-pressure & over-temp cutoffs',
      'Integrated pulsed vacuum drying for moisture-free surgical packs',
      'Heavy-duty casters with brake locks for CSSD room placement',
    ],
    hospitalValue:
      'Includes dual stainless sterilization baskets, pressure gauge calibration, and setup.',
  },

  // 09. Dentistry & ENT (2)
  {
    id: 'dent-chair-unit',
    name: 'DentaPro™ E500 Ergonomic Dental Chair & Delivery Unit',
    category: 'Dentistry & ENT',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIa',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Complete dental treatment unit featuring silent DC motor positioning, microfiber upholstery, sensor LED operating lamp, and integrated ultrasonic scaler.',
    specs: [
      'Smooth, quiet 24V DC motor chair with 3 memory positions',
      'Touch-free sensor LED dental light with shadowless beam',
      'Built-in ultrasonic scaler, LED curing light & X-ray viewer',
      'Rotatable ceramic spittoon & distilled water bottle system',
    ],
    hospitalValue:
      'Includes doctor stool, suction system, air compressor option, and 2-year warranty.',
  },
  {
    id: 'ent-workstation',
    name: 'OtoClear™ ENT Treatment & Endoscopy Workstation',
    category: 'Dentistry & ENT',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIa',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Integrated ENT outpatient workstation equipped with positive/negative pressure spray guns, LED cold light source, endoscope warmer, and camera option.',
    specs: [
      '3 spray guns + 1 suction gun with adjustable pressure gauge',
      'Built-in pre-heater for rigid laryngoscopes & otoscopes',
      'Integrated LED cold light source & instrument warming tray',
      'Corian medical-grade stain-resistant worktop',
    ],
    hospitalValue:
      'Includes ENT examination chair option, rigid endoscopes, and installation.',
  },

  // 10. Ophthalmology & Vision (2)
  {
    id: 'oph-slit-lamp',
    name: 'OptiView™ S350 Digital Slit Lamp Biomicroscope',
    category: 'Ophthalmology & Vision',
    certifications: ['EU MDR', 'US FDA'],
    classTier: 'Class I',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1579684453423-f84349ef60b0?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      '5-step Galilean convergent optical slit lamp delivering high-contrast anterior segment imaging with optional digital camera module for patient records.',
    specs: [
      '5-step magnification drum (6x, 10x, 16x, 25x, 40x) with German optics',
      'Warm-white LED illumination eliminating heat discomfort',
      'Built-in cobalt blue, red-free green, and neutral density filters',
      'Smooth 3D joystick control with motorized instrument table option',
    ],
    hospitalValue:
      'Includes spare LED module, dust cover, calibration rod, and 2-year warranty.',
  },
  {
    id: 'oph-auto-ref',
    name: 'VisioScan™ AR800 Auto Refractometer & Keratometer',
    category: 'Ophthalmology & Vision',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIa',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Fast Hartmann-Shack wavefront auto-refractometer and keratometer featuring motorized chinrest, auto-tracking, and instant thermal prescription printout.',
    specs: [
      '0.3-second high-speed Sphere, Cylinder, Axis & Corneal curvature measurement',
      '8-inch tiltable color touchscreen with auto eye-tracking',
      'Minimum 2.0mm pupil diameter measurement capability',
      'Built-in auto-cutter thermal printer & EMR data output',
    ],
    hospitalValue:
      'Supplied with model eye, chinrest papers, printer rolls, and installation.',
  },

  // 11. Physiotherapy & Rehab (2)
  {
    id: 'rehab-shockwave',
    name: 'PhysioWave™ Radial Shockwave Therapy System (ESWT)',
    category: 'Physiotherapy & Rehab',
    certifications: ['EU MDR', 'US FDA'],
    classTier: 'Class IIa',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Pneumatic radial shockwave unit for fast pain relief and tissue regeneration in plantar fasciitis, tennis elbow, shoulder tendinitis, and sports injuries.',
    specs: [
      'Adjustable energy from 1.0 to 5.0 Bar & frequency up to 22 Hz',
      'Pre-set clinical protocols with anatomical treatment guide',
      'Ergonomic handpiece with 5 interchangeable transmitter heads',
      '2-million-shock bullet lifespan for heavy daily clinic use',
    ],
    hospitalValue:
      'Includes 5 applicator heads, spare bullet kit, carrying case, and manual.',
  },
  {
    id: 'rehab-combo-electro',
    name: 'RehabStim™ 4-Channel Electrotherapy & Ultrasound Unit',
    category: 'Physiotherapy & Rehab',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIa',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Combination rehabilitation console uniting 1MHz/3MHz therapeutic ultrasound with TENS, IFT, and neuromuscular electrical stimulation.',
    specs: [
      '4 independent electrotherapy channels + dual-frequency ultrasound',
      'Over 60 built-in orthopedic & neurological rehab programs',
      'Waterproof ergonomic ultrasound applicator with contact control',
      'Color touchscreen with simultaneous dual-patient capability',
    ],
    hospitalValue:
      'Supplied with electrodes, straps, ultrasound head, and mobile clinic cart.',
  },

  // 12. Gynecology & Pediatrics (2)
  {
    id: 'obgyn-fetal-monitor',
    name: 'MaternaCare™ Twin Fetal & Maternal CTG Monitor',
    category: 'Gynecology & Pediatrics',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIa',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Antepartum and intrapartum CTG monitor tracking twin fetal heart rates (FHR), uterine contractions (TOCO), and fetal movement with thermal recorder.',
    specs: [
      '12.1-inch foldable color screen with large numeric view',
      'High-sensitivity 1MHz waterproof pulsed Doppler transducers',
      'Automatic CTG scoring & twin signal overlap verification',
      '152mm wide thermal printer + 24-hour trace memory',
    ],
    hospitalValue:
      'Includes twin FHR probes, TOCO probe, event marker, belts, and rolling stand.',
  },
  {
    id: 'peds-infant-warmer',
    name: 'NeoWarm™ Servo-Controlled Infant Radiant Warmer',
    category: 'Gynecology & Pediatrics',
    certifications: ['EU MDR', 'China NMPA'],
    classTier: 'Class IIb',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=900&q=80',
    simpleSummary:
      'Neonatal resuscitation and thermal care warmer featuring microprocessor skin-temperature servo control, Apgar timer, and integrated examination light.',
    specs: [
      'Pre-warm, Manual & Baby Skin Servo temperature modes (±0.2°C)',
      'Swiveling heater head for convenient X-ray C-arm access',
      'Built-in Apgar timer (1, 5, 10 min) & examination LED light',
      'Transparent fold-down acrylic panels with IV pole & tray',
    ],
    hospitalValue:
      'Includes skin temp sensors, gel mattress, oxygen cylinder holder, and warranty.',
  },
];

export const USP_SUPPORT_STEPS = [
  {
    step: '01',
    uspBadge: 'Direct Factory Access',
    title: 'Shenzhen Factory Audit',
    desc: 'We inspect manufacturing lines and ISO 13485 quality systems directly in Shenzhen—eliminating unverified middlemen.',
  },
  {
    step: '02',
    uspBadge: 'Verified Certificates',
    title: 'Regulatory & Quality Check',
    desc: 'Our QA/RA specialists verify authentic EU MDR, US FDA, and China NMPA certificates before any device enters our catalog.',
  },
  {
    step: '03',
    uspBadge: 'Clinician Approved',
    title: 'Pre-Shipment Testing',
    desc: 'Every unit undergoes electrical safety, calibration, and functional bench testing prior to international dispatch.',
  },
  {
    step: '04',
    uspBadge: 'Turnkey Setup',
    title: 'Delivery & On-Site Installation',
    desc: 'Safe door-to-door logistics followed by professional on-site installation and hands-on training for doctors and nurses.',
  },
  {
    step: '05',
    uspBadge: 'Biomedical Support',
    title: 'Warranty & Spare Parts Care',
    desc: 'Dedicated biomedical engineering support, preventive maintenance, and genuine spare parts availability.',
  },
];

export const MULTIDISCIPLINARY_TEAM = [
  'Cardiovascular Medicine',
  'Ultrasonography & Imaging',
  'Orthopedic Surgery',
  'Dentistry & Oral Care',
  'General Practitioners',
  'Biomedical Engineers',
  'Critical Care & Anesthesiology',
  'Clinical Pathology & Diagnostics',
  'Clinical Research & Trials',
  'Regulatory Affairs (QA/RA)',
  'Surgical Instrumentation',
  'Medical Data Management',
];

export const SQUARE_DIVISIONS = [
  {
    num: '01',
    id: 'great',
    name: 'GREAT SQUARE',
    logo: '/logos/great-square.png',
    tag: 'Certified Medical Equipment',
    summary:
      'Direct manufacturer sourcing and supply of EU MDR, US FDA, and China NMPA certified hospital and diagnostic equipment.',
    url: 'www.greatsquaremed.com',
    isCurrent: true,
  },
  {
    num: '02',
    id: 'medtrust',
    name: 'SQUARE MEDTRUST',
    logo: '/logos/square-medtrust.png',
    tag: 'Patients & Physicians',
    summary:
      'International patient care coordination, multi-specialist second opinions, and hands-on clinical fellowships for doctors.',
    url: 'www.squaremedtrust.com',
    isCurrent: false,
  },
  {
    num: '03',
    id: 'advisory',
    name: 'SQUARE ADVISORY',
    logo: '/logos/square-advisory.png',
    tag: 'R&D & Regulatory CRO',
    summary:
      'Clinical trial management (ISO 14155), QMS implementation, and regulatory approvals for EU MDR, US FDA, and China NMPA.',
    url: 'www.squareadvisory.org',
    isCurrent: false,
  },
  {
    num: '04',
    id: 'jismt',
    name: 'JNLSMT JOURNAL',
    logo: '/logos/jismt.png',
    tag: 'Peer-Reviewed Journal',
    summary:
      'Open-access peer-reviewed medical and biomedical engineering journal supported by 380+ international researchers.',
    url: 'www.jnlsmt.org',
    isCurrent: false,
  },
  {
    num: '05',
    id: 'edutrust',
    name: 'SQUARE EDUTRUST',
    logo: '/logos/square-edutrust.png',
    tag: 'Global Medical Education',
    summary:
      'International medical university admissions, scholarship advisory, and cross-border academic exchange programs.',
    url: 'www.squareedutrust.com',
    isCurrent: false,
  },
];

export const REGULATORY_FRAMEWORKS = [
  {
    id: 'EU_MDR',
    code: 'EU MDR',
    badge: 'European Union Standard (EU 2017/745)',
    title: 'European Union Medical Device Regulation (EU MDR)',
    forDoctors:
      'Ensures every instrument and diagnostic machine has passed strict European clinical safety evaluations, giving doctors reliable accuracy and patient safety in daily practice.',
    forOwners:
      'Provides official European Notified Body certification and Free Sale Certificates—widely trusted by hospital boards, accreditation bodies, and healthcare tenders.',
    checklist: [
      'Audited by accredited European Notified Bodies',
      'Full compliance with General Safety & Performance Requirements (GSPR)',
      'Backed by ISO 13485 Quality Management & ISO 14971 Risk Control',
      'Continuous post-market clinical follow-up and device traceability',
    ],
    steps: [
      {
        step: '01',
        label: 'Safety & Performance Audit',
        desc: 'Verifying electrical, mechanical, and clinical safety under EU MDR rules.',
      },
      {
        step: '02',
        label: 'Notified Body Inspection',
        desc: 'Independent European audit of manufacturing quality and technical files.',
      },
      {
        step: '03',
        label: 'EU Certificate Issuance',
        desc: 'Official CE marking and Declaration of Conformity granted.',
      },
      {
        step: '04',
        label: 'Hospital Ready Dossier',
        desc: 'Verified certificate copies and Free Sale Certificates ready for buyers.',
      },
    ],
  },
  {
    id: 'US_FDA',
    code: 'US FDA',
    badge: 'United States Gold Standard (21 CFR)',
    title: 'U.S. Food & Drug Administration (US FDA)',
    forDoctors:
      'Recognized globally as a benchmark for proven clinical performance, ensuring diagnostic readings and therapeutic outputs meet strict U.S. medical standards.',
    forOwners:
      'Protects long-term hospital investment with systems validated for durability, software safety, and international clinical acceptance.',
    checklist: [
      'FDA 510(k) clearance or Premarket Approval (PMA) verification',
      'Strict electrical safety, biocompatibility, and software validation',
      'Annual FDA facility registration and Good Manufacturing Practices (GMP)',
      'Unique Device Identification (UDI) for complete equipment traceability',
    ],
    steps: [
      {
        step: '01',
        label: 'Device Classification',
        desc: 'Mapping equipment to official FDA product codes and controls.',
      },
      {
        step: '02',
        label: 'Bench & Clinical Testing',
        desc: 'Validating substantial equivalence and clinical performance.',
      },
      {
        step: '03',
        label: 'FDA Clearance / Listing',
        desc: 'Official 510(k) clearance and establishment registration.',
      },
      {
        step: '04',
        label: 'Export Documentation',
        desc: 'Authenticated FDA registration and export certificates provided.',
      },
    ],
  },
  {
    id: 'CHINA_NMPA',
    code: 'China NMPA',
    badge: 'National Medical Products Administration',
    title: 'China NMPA Medical Device Approval',
    forDoctors:
      'Mandates rigorous national laboratory type-testing and hospital clinical validation across Shenzhen and China’s leading medical R&D centers.',
    forOwners:
      'Enables hospitals to access modern, high-precision medical technology directly from audited top-tier Chinese manufacturers at practical budgets.',
    checklist: [
      'Mandatory testing in NMPA-accredited national medical laboratories',
      'Compliance with strict GB/T national safety and EMC standards',
      'Clinical Evaluation Reports (CER) for Class II and Class III devices',
      'Great Square selects NMPA systems paired with EU MDR or US FDA',
    ],
    steps: [
      {
        step: '01',
        label: 'Catalog Categorization',
        desc: 'Assigning Class I, II, or III status under NMPA regulations.',
      },
      {
        step: '02',
        label: 'Accredited Lab Testing',
        desc: 'Physical, electrical, and biocompatibility verification.',
      },
      {
        step: '03',
        label: 'Technical Evaluation',
        desc: 'CMDE review of manufacturing quality and clinical data.',
      },
      {
        step: '04',
        label: 'Dual-Certified Selection',
        desc: 'Curated by Great Square with international export credentials.',
      },
    ],
  },
  {
    id: 'ROA',
    code: 'Rest of Area (RoA)',
    badge: 'International Export & Customs Support',
    title: 'Rest of Area (RoA) & Hospital Import Readiness',
    forDoctors:
      'Ensures the exact model, probes, language interface, and clinical accessories requested by your department arrive ready for immediate use.',
    forOwners:
      'Eliminates customs delays and paperwork headaches with complete legalized Free Sale Certificates, origin documents, and local installation.',
    checklist: [
      'Authenticated Free Sale Certificates (FSC) & ISO 13485 copies',
      'Complete commercial invoice, packing list, and origin certificates',
      'Pre-shipment voltage, plug, and language configuration check',
      'Turnkey delivery, commissioning, and operator training',
    ],
    steps: [
      {
        step: '01',
        label: 'Document Verification',
        desc: 'Preparing legalized FSC, ISO, and regulatory certificates.',
      },
      {
        step: '02',
        label: 'Pre-Shipment QC',
        desc: 'Final inspection of accessories, manuals, and calibration.',
      },
      {
        step: '03',
        label: 'Smooth Customs Clearance',
        desc: 'Aligned documentation for hassle-free port release.',
      },
      {
        step: '04',
        label: 'On-Site Commissioning',
        desc: 'Installation, user training, and warranty activation.',
      },
    ],
  },
];

export const CLASSIFICATION_TIERS = [
  {
    tier: 'General & Low-Complexity Devices',
    levelLabel: 'Class I',
    examples:
      'LED surgical examination & OT lights, slit lamp optical units, reusable surgical instruments, and clinical measuring tools.',
    euMdr:
      'Class I (Self-declaration for standard tools; Notified Body audit required for sterile Class Is or measuring Class Im devices).',
    usFda:
      'Class I (Subject to General Controls, Good Manufacturing Practices, and annual FDA establishment registration).',
    chinaNmpa:
      'Class I (Managed through regulatory filing, product technical specifications, and quality safety records).',
    greatSquareNote:
      'We supply only hospital-grade, durable Class I clinical equipment backed by ISO 13485 manufacturing.',
  },
  {
    tier: 'Diagnostic, Monitoring & Therapeutic Systems',
    levelLabel: 'Class II / IIa / IIb',
    examples:
      'Color Doppler Ultrasound, Mobile Digital X-Ray, 12-Channel ECG, ICU Monitors, Electrosurgical Units, Anesthesia Machines, Lab Analyzers, and Class B Autoclaves.',
    euMdr:
      'Class IIa (Moderate) & Class IIb (Moderate-High) — Requires mandatory European Notified Body audit and Clinical Evaluation Report.',
    usFda:
      'Class II (Special Controls) — Requires FDA 510(k) Premarket Notification proving clinical safety and accuracy.',
    chinaNmpa:
      'Class II — Requires accredited national laboratory type-testing, technical review, and registration license.',
    greatSquareNote:
      'Core focus of Great Square: Practical, reliable mid-range hospital equipment vetted for daily clinical performance.',
  },
  {
    tier: 'Critical Life-Support & Specialized Systems',
    levelLabel: 'Class III',
    examples:
      'High-end intensive care life-support platforms, implantable cardiac/orthopedic devices, and advanced interventional consoles.',
    euMdr:
      'Class III — Highest level of European Notified Body design dossier scrutiny and clinical investigation review.',
    usFda:
      'Class III — Requires Premarket Approval (PMA) supported by comprehensive human clinical evidence.',
    chinaNmpa:
      'Class III — Evaluated directly by the National Center for Medical Device Evaluation (CMDE) with strict clinical validation.',
    greatSquareNote:
      'Supplied selectively on institutional request with full specialist consultation and dedicated engineering support.',
  },
];

// Multilingual Localization Overlay for All 8 Supported Languages
const LOCALIZED_DATA = {
  bn: {
    categories: {
      'Diagnostic Ultrasound': {
        name: 'ডায়াগনস্টিক আল্ট্রাসাউন্ড',
        subtitle: 'ট্রলি ও পোর্টেবল কালার ডপলার স্ক্যানার',
      },
      'Digital X-Ray & Imaging': {
        name: 'ডিজিটাল এক্স-রে ও ইমেজিং',
        subtitle: 'মোবাইল DR এক্স-রে ও ডেন্টাল ইমেজিং ইউনিট',
      },
      'Cardiology & ECG': {
        name: 'কার্ডিওলজি ও ইসিজি',
        subtitle: '১২-চ্যানেল ইসিজি, হল্টার ও ABPM সিস্টেম',
      },
      'Critical Care & ICU': {
        name: 'ক্রিটিক্যাল কেয়ার ও আইসিইউ',
        subtitle: 'মাল্টিপ্যারামিটার মনিটর ও ইনফিউশন পাম্প',
      },
      'Operating Theater & Surgery': {
        name: 'অপারেশন থিয়েটার ও সার্জারি',
        subtitle: 'ইলেকট্রোসার্জিক্যাল ইউনিট ও শ্যাডোলেস ওটি লাইট',
      },
      'Anesthesia & Respiratory': {
        name: 'অ্যানেস্থেশিয়া ও রেসপিরেটরি',
        subtitle: 'অ্যানেস্থেশিয়া মেশিন ও BiPAP ভেন্টিলেটর',
      },
      'Laboratory & Pathology': {
        name: 'ল্যাবরেটরি ও প্যাথলজি',
        subtitle: '৫-পার্ট হেমাটোলজি ও বায়োকেমিস্ট্রি অ্যানালাইজার',
      },
      'Sterilization & CSSD': {
        name: 'স্টেরিলাইজেশন ও CSSD',
        subtitle: 'ক্লাস বি অটোক্লেভ ও প্লাজমা স্টেরিলাইজার',
      },
      'Dentistry & ENT': {
        name: 'ডেন্টিস্ট্রি ও ইএনটি (ENT)',
        subtitle: 'ডেন্টাল চেয়ার ও ইএনটি ট্রিটমেন্ট স্টেশন',
      },
      'Ophthalmology & Vision': {
        name: 'অপথ্যালমোলজি ও ভিশন',
        subtitle: 'স্লিট ল্যাম্প ও অটো রিফ্র্যাক্টোমিটার',
      },
      'Physiotherapy & Rehab': {
        name: 'ফিজিওথেরাপি ও রিহ্যাব',
        subtitle: 'শকওয়েভ ESWT ও ইলেকট্রোথেরাপি ইউনিট',
      },
      'Gynecology & Pediatrics': {
        name: 'গাইনোকোলজি ও পেডিয়াট্রিক্স',
        subtitle: 'ফিটাল CTG মনিটর ও ইনফ্যান্ট ওয়ার্মার',
      },
    },
    uspSteps: [
      {
        step: '01',
        uspBadge: 'সরাসরি ফ্যাক্টরি অ্যাক্সেস',
        title: 'শেনজেন ফ্যাক্টরি অডিট',
        desc: 'আমরা সরাসরি শেনজেনে উৎপাদন লাইন এবং ISO 13485 মান ব্যবস্থা পরিদর্শন করি—অযাচাইকৃত মধ্যস্বত্বভোগীদের বাদ দিয়ে।',
      },
      {
        step: '02',
        uspBadge: 'যাচাইকৃত সার্টিফিকেট',
        title: 'রেগুলেটরি ও মান যাচাই',
        desc: 'ক্যাটালগে যুক্ত করার আগে আমাদের QA/RA বিশেষজ্ঞরা আসল EU MDR, US FDA এবং China NMPA সনদ যাচাই করেন।',
      },
      {
        step: '03',
        uspBadge: 'চিকিৎসক অনুমোদিত',
        title: 'প্রি-শিপমেন্ট টেস্টিং',
        desc: 'আন্তর্জাতিক শিপমেন্টের আগে প্রতিটি ইউনিটের ইলেকট্রিক্যাল সেফটি, ক্যালিব্রেশন এবং ফাংশনাল বেঞ্চ টেস্টিং সম্পন্ন হয়।',
      },
      {
        step: '04',
        uspBadge: 'টার্নকি সেটআপ',
        title: 'ডেলিভারি ও অন-সাইট ইনস্টলেশন',
        desc: 'নিরাপদ ডোর-টু-ডোর লজিস্টিকস এবং চিকিৎসক ও নার্সদের জন্য পেশাদার অন-সাইট ইনস্টলেশন ও হাতে-কলমে প্রশিক্ষণ।',
      },
      {
        step: '05',
        uspBadge: 'বায়োমেডিকেল সাপোর্ট',
        title: 'ওয়ারেন্টি ও স্পেয়ার পার্টস কেয়ার',
        desc: 'নিবেদিত বায়োমেডিকেল ইঞ্জিনিয়ারিং সাপোর্ট, নিয়মিত রক্ষণাবেক্ষণ এবং আসল খুচরা যন্ত্রাংশের নিশ্চয়তা।',
      },
    ],
    team: [
      'কার্ডিওভাসকুলার মেডিসিন',
      'আল্ট্রাসনোগ্রাফি ও ইমেজিং',
      'অর্থোপেডিক সার্জারি',
      'ডেন্টিস্ট্রি ও ওরাল কেয়ার',
      'জেনারেল প্র্যাকটিশনারস',
      'বায়োমেডিকেল ইঞ্জিনিয়ারস',
      'ক্রিটিক্যাল কেয়ার ও অ্যানেস্থেসিওলজি',
      'ক্লিনিক্যাল প্যাথলজি ও ডায়াগনস্টিকস',
      'ক্লিনিক্যাল রিসার্চ ও ট্রায়ালস',
      'রেগুলেটরি অ্যাফেয়ার্স (QA/RA)',
      'সার্জিক্যাল ইনস্ট্রুমেন্টেশন',
      'মেডিকেল ডেটা ম্যানেজমেন্ট',
    ],
    divisions: {
      great: {
        tag: 'সার্টিফাইড মেডিকেল ইকুইপমেন্ট',
        summary:
          'সরাসরি নির্মাতার কাছ থেকে EU MDR, US FDA এবং China NMPA অনুমোদিত হাসপাতাল ও ডায়াগনস্টিক যন্ত্রপাতি সরবরাহ।',
      },
      medtrust: {
        tag: 'রোগী ও চিকিৎসক সেবা',
        summary:
          'আন্তর্জাতিক রোগী চিকিৎসা সমন্বয়, মাল্টি-স্পেশালিস্ট সেকেন্ড ওপিনিয়ন এবং চিকিৎসকদের জন্য ক্লিনিক্যাল ফেলোশিপ।',
      },
      advisory: {
        tag: 'R&D এবং রেগুলেটরি CRO',
        summary:
          'ক্লিনিক্যাল ট্রায়াল ম্যানেজমেন্ট (ISO 14155), QMS বাস্তবায়ন এবং EU MDR, US FDA ও China NMPA অনুমোদন সহায়তা।',
      },
      jismt: {
        tag: 'পিয়ার-রিভিউড জার্নাল',
        summary:
          '৩৮০+ আন্তর্জাতিক গবেষকের সমর্থনে পরিচালিত ওপেন-অ্যাক্সেস পিয়ার-রিভিউড মেডিকেল ও বায়োমেডিকেল জার্নাল।',
      },
      edutrust: {
        tag: 'গ্লোবাল মেডিকেল এডুকেশন',
        summary:
          'আন্তর্জাতিক মেডিকেল বিশ্ববিদ্যালয়ে ভর্তি, স্কলারশিপ পরামর্শ এবং আন্তঃদেশীয় একাডেমিক এক্সচেঞ্জ প্রোগ্রাম।',
      },
    },
  },

  zh: {
    categories: {
      'Diagnostic Ultrasound': {
        name: '超声诊断设备',
        subtitle: '推车式及便携式彩色多普勒超声系统',
      },
      'Digital X-Ray & Imaging': {
        name: '数字化X射线与影像',
        subtitle: '移动式DR数字X光机与口腔影像设备',
      },
      'Cardiology & ECG': {
        name: '心内科与心电诊断',
        subtitle: '12导联数字心电图机、动态心电与血压监测',
      },
      'Critical Care & ICU': {
        name: '重症监护与ICU设备',
        subtitle: '多参数病人监护仪与注射泵/输液泵工作站',
      },
      'Operating Theater & Surgery': {
        name: '手术室与外科设备',
        subtitle: '高频电刀系统与LED无影手术灯',
      },
      'Anesthesia & Respiratory': {
        name: '麻醉科与呼吸支持',
        subtitle: '多功能麻醉工作站与无创/转运呼吸机',
      },
      'Laboratory & Pathology': {
        name: '临床检验与病理',
        subtitle: '五分类血细胞分析仪与全自动生化分析仪',
      },
      'Sterilization & CSSD': {
        name: '消毒供应与灭菌 (CSSD)',
        subtitle: '欧标B级脉动真空灭菌器与立式压力蒸汽灭菌器',
      },
      'Dentistry & ENT': {
        name: '口腔科与耳鼻喉 (ENT)',
        subtitle: '综合牙科治疗椅与耳鼻喉内窥镜诊疗台',
      },
      'Ophthalmology & Vision': {
        name: '眼科与视光设备',
        subtitle: '裂隙灯显微镜与全自动电脑验光仪',
      },
      'Physiotherapy & Rehab': {
        name: '物理治疗与康复医学',
        subtitle: '体外冲击波治疗仪 (ESWT) 与多通道电疗仪',
      },
      'Gynecology & Pediatrics': {
        name: '妇产科与新生儿科',
        subtitle: '双胎胎儿监护仪 (CTG) 与婴儿辐射保暖台',
      },
    },
    uspSteps: [
      {
        step: '01',
        uspBadge: '深圳源头直采',
        title: '深圳工厂实地审核',
        desc: '我们直接深入深圳核查生产线与 ISO 13485 质量管理体系——彻底剔除未经核实的中间商。',
      },
      {
        step: '02',
        uspBadge: '注册资质核验',
        title: '法规与质量准入核查',
        desc: '产品纳入目录前，由 QA/RA 法规专家逐一核验真实的 EU MDR、US FDA 与中国 NMPA 注册证书。',
      },
      {
        step: '03',
        uspBadge: '临床医师把关',
        title: '出厂前严格台架测试',
        desc: '每台设备在国际发运前均须通过电气安全、参数校准及全功能台架性能测试。',
      },
      {
        step: '04',
        uspBadge: '交钥匙部署',
        title: '国际物流与现场安装培训',
        desc: '安全的门到门跨境物流，并由工程师提供现场安装调试及医生护士实操培训。',
      },
      {
        step: '05',
        uspBadge: '生物医学工程保障',
        title: '原厂质保与备件支持',
        desc: '专属生物医学工程技术团队支持、预防性维护保养及原厂正品备件持续供应。',
      },
    ],
    team: [
      '心血管内科学',
      '超声医学与医学影像',
      '骨科与创伤外科',
      '口腔医学与种植修复',
      '全科临床医学',
      '生物医学工程师',
      '重症医学与麻醉学',
      '临床检验与病理诊断',
      '临床试验与医学研究',
      '医疗器械法规事务 (QA/RA)',
      '外科手术器械工程',
      '医疗数据与信息化管理',
    ],
    divisions: {
      great: {
        tag: '国际认证医疗设备',
        summary:
          '源头直采并向全球供应通过 EU MDR、US FDA 及中国 NMPA 认证的医院与诊断中心医疗设备。',
      },
      medtrust: {
        tag: '跨境医疗与医师进修',
        summary:
          '国际患者跨境转诊协调、多学科专家远程会诊及临床医师实操进修项目。',
      },
      advisory: {
        tag: '研发与法规注册 CRO',
        summary:
          'ISO 14155 临床试验管理、质量体系建设及 EU MDR、US FDA 与中国 NMPA 注册申报服务。',
      },
      jismt: {
        tag: '同行评审学术期刊',
        summary:
          '由 380 余位国际学者支持的开放获取同行评审医学与生物医学工程学术期刊。',
      },
      edutrust: {
        tag: '全球医学教育合作',
        summary:
          '国际医学院校招生咨询、奖学金申请指导及跨国医学学术交流项目。',
      },
    },
  },

  ar: {
    categories: {
      'Diagnostic Ultrasound': {
        name: 'الموجات فوق الصوتية التشخيصية',
        subtitle: 'أجهزة دوبلر ملونة بعربة ومحمولة',
      },
      'Digital X-Ray & Imaging': {
        name: 'الأشعة السينية الرقمية والتصوير',
        subtitle: 'وحدات الأشعة الرقمية المتنقلة وتصوير الأسنان',
      },
      'Cardiology & ECG': {
        name: 'أمراض القلب وتخطيط القلب',
        subtitle: 'أجهزة تخطيط القلب 12 قناة وهولتر وضغط الدم',
      },
      'Critical Care & ICU': {
        name: 'العناية المركزة والطوارئ',
        subtitle: 'شاشات مراقبة المرضى ومضخات الحقن الوريدي',
      },
      'Operating Theater & Surgery': {
        name: 'غرف العمليات والجراحة',
        subtitle: 'وحدات الجراحة الكهربائية ومصابيح العمليات بدون ظل',
      },
      'Anesthesia & Respiratory': {
        name: 'التخدير وأجهزة التنفس',
        subtitle: 'محطات التخدير وأجهزة التنفس الصناعي BiPAP',
      },
      'Laboratory & Pathology': {
        name: 'المختبرات وعلم الأمراض',
        subtitle: 'محللات أمراض الدم الخماسية والكيمياء الحيوية',
      },
      'Sterilization & CSSD': {
        name: 'التعقيم المركزي (CSSD)',
        subtitle: 'أجهزة التعقيم بالبخار الفئة B ومعقمات البلازما',
      },
      'Dentistry & ENT': {
        name: 'طب الأسنان والأنف والأذن والحنجرة',
        subtitle: 'كراسي الأسنان ومحطات علاج الأنف والأذن والحنجرة',
      },
      'Ophthalmology & Vision': {
        name: 'طب العيون والبصريات',
        subtitle: 'المصابيح الشقية وأجهزة قياس الانكسار الآلية',
      },
      'Physiotherapy & Rehab': {
        name: 'العلاج الطبيعي وإعادة التأهيل',
        subtitle: 'أجهزة الموجات التصادمية ESWT والعلاج الكهربائي',
      },
      'Gynecology & Pediatrics': {
        name: 'أمراض النساء والأطفال',
        subtitle: 'أجهزة مراقبة الجنين CTG وحاضنات تدفئة الرضع',
      },
    },
    uspSteps: [
      {
        step: '01',
        uspBadge: 'وصول مباشر للمصنع',
        title: 'تدقيق مصانع شنتشن',
        desc: 'نفحص خطوط الإنتاج وأنظمة الجودة ISO 13485 مباشرة في شنتشن—لإلغاء الوسطاء غير المعتمدين.',
      },
      {
        step: '02',
        uspBadge: 'شهادات موثقة',
        title: 'الفحص التنظيمي وفحص الجودة',
        desc: 'يتحقق متخصصو الجودة لدينا من شهادات EU MDR و US FDA و China NMPA الأصلية قبل إدراج أي جهاز.',
      },
      {
        step: '03',
        uspBadge: 'معتمد من الأطباء',
        title: 'اختبار ما قبل الشحن',
        desc: 'تخضع كل وحدة لاختبارات السلامة الكهربائية والمعايرة والأداء الوظيفي قبل الشحن الدولي.',
      },
      {
        step: '04',
        uspBadge: 'تجهيز متكامل',
        title: 'التوصيل والتركيب في الموقع',
        desc: 'خدمات لوجستية آمنة من الباب إلى الباب يليها تركيب احترافي وتدريب عملي للأطباء والممرضين.',
      },
      {
        step: '05',
        uspBadge: 'دعم هندسي طبي',
        title: 'الضمان ورعاية قطع الغيار',
        desc: 'دعم هندسي طبي مخصص، وصيانة وقائية، وتوافر مستمر لقطع الغيار الأصلية.',
      },
    ],
    team: [
      'طب القلب والأوعية الدموية',
      'التصوير بالموجات فوق الصوتية',
      'جراحة العظام والمفاصل',
      'طب الأسنان وصحة الفم',
      'الممارسون العامون',
      'مهندسو الطب الحيوي',
      'العناية المركزة والتخدير',
      'المختبرات السريرية والتشخيص',
      'الأبحاث والتجارب السريرية',
      'الشؤون التنظيمية وضمان الجودة',
      'الأدوات الجراحية الدقيقة',
      'إدارة البيانات الطبية',
    ],
    divisions: {
      great: {
        tag: 'معدات طبية معتمدة',
        summary:
          'توريد مباشر من المصانع لمعدات المستشفيات والتشخيص المعتمدة من EU MDR و US FDA و China NMPA.',
      },
      medtrust: {
        tag: 'المرضى والأطباء',
        summary:
          'تنسيق رعاية المرضى الدوليين، والاستشارات الطبية المتخصصة، والزمالات السريرية للأطباء.',
      },
      advisory: {
        tag: 'البحث والتطوير والشؤون التنظيمية',
        summary:
          'إدارة التجارب السريرية (ISO 14155)، وأنظمة الجودة، والحصول على اعتمادات EU MDR و US FDA و China NMPA.',
      },
      jismt: {
        tag: 'مجلة علمية محكّمة',
        summary:
          'مجلة طبية وهندسية محكّمة مفتوحة الوصول بدعم من أكثر من 380 باحثاً دولياً.',
      },
      edutrust: {
        tag: 'التعليم الطبي العالمي',
        summary:
          'القبول في كليات الطب الدولية، واستشارات المنح الدراسية، وبرامج التبادل الأكاديمي.',
      },
    },
  },

  fr: {
    categories: {
      'Diagnostic Ultrasound': {
        name: 'Échographie Diagnostique',
        subtitle: 'Échographes Doppler couleur sur chariot et portables',
      },
      'Digital X-Ray & Imaging': {
        name: 'Radiologie Numérique & Imagerie',
        subtitle: 'Unités de radiographie mobile DR et imagerie dentaire',
      },
      'Cardiology & ECG': {
        name: 'Cardiologie & ECG',
        subtitle: 'ECG 12 pistes, Holter et systèmes MAPA',
      },
      'Critical Care & ICU': {
        name: 'Soins Intensifs & Réanimation',
        subtitle: 'Moniteurs multiparamétriques et pousse-seringues',
      },
      'Operating Theater & Surgery': {
        name: 'Bloc Opératoire & Chirurgie',
        subtitle: 'Bistouris électriques et scialytiques LED sans ombre',
      },
      'Anesthesia & Respiratory': {
        name: 'Anesthésie & Respiratoire',
        subtitle: 'Stations d’anesthésie et ventilateurs BiPAP',
      },
      'Laboratory & Pathology': {
        name: 'Laboratoire & Pathologie',
        subtitle: 'Analyseurs d’hématologie 5 populations et biochimie',
      },
      'Sterilization & CSSD': {
        name: 'Stérilisation & CSSD',
        subtitle: 'Autoclaves Classe B et stérilisateurs plasma',
      },
      'Dentistry & ENT': {
        name: 'Dentisterie & ORL',
        subtitle: 'Fauteuils dentaires et unités de traitement ORL',
      },
      'Ophthalmology & Vision': {
        name: 'Ophtalmologie & Vision',
        subtitle: 'Lampes à fente et auto-réfractomètres',
      },
      'Physiotherapy & Rehab': {
        name: 'Physiothérapie & Rééducation',
        subtitle: 'Ondes de choc ESWT et électrothérapie',
      },
      'Gynecology & Pediatrics': {
        name: 'Gynécologie & Pédiatrie',
        subtitle: 'Moniteurs fœtaux CTG et tables radiantes néonatales',
      },
    },
    uspSteps: [
      {
        step: '01',
        uspBadge: 'Accès Direct Usine',
        title: 'Audit des Usines à Shenzhen',
        desc: 'Nous inspectons directement les lignes de production et systèmes ISO 13485 à Shenzhen—sans intermédiaires non vérifiés.',
      },
      {
        step: '02',
        uspBadge: 'Certificats Vérifiés',
        title: 'Contrôle Réglementaire & Qualité',
        desc: 'Nos spécialistes QA/RA vérifient l’authenticité des certificats EU MDR, US FDA et China NMPA avant référencement.',
      },
      {
        step: '03',
        uspBadge: 'Approuvé par les Cliniciens',
        title: 'Tests Avant Expédition',
        desc: 'Chaque unité subit des tests de sécurité électrique, d’étalonnage et de fonctionnement avant l’expédition.',
      },
      {
        step: '04',
        uspBadge: 'Installation Clé en Main',
        title: 'Livraison & Installation sur Site',
        desc: 'Logistique porte-à-porte sécurisée suivie d’une installation professionnelle et d’une formation pratique.',
      },
      {
        step: '05',
        uspBadge: 'Support Biomédical',
        title: 'Garantie & Pièces Détachées',
        desc: 'Assistance dédiée d’ingénieurs biomédicaux, maintenance préventive et disponibilité des pièces d’origine.',
      },
    ],
    team: [
      'Médecine Cardiovasculaire',
      'Échographie & Imagerie Médicale',
      'Chirurgie Orthopédique',
      'Dentisterie & Soins Bucco-Dentaires',
      'Médecins Généralistes',
      'Ingénieurs Biomédicaux',
      'Soins Intensifs & Anesthésiologie',
      'Biologie Clinique & Diagnostic',
      'Recherche & Essais Cliniques',
      'Affaires Réglementaires (QA/RA)',
      'Instrumentation Chirurgicale',
      'Gestion des Données Médicales',
    ],
    divisions: {
      great: {
        tag: 'Équipements Médicaux Certifiés',
        summary:
          'Approvisionnement direct auprès des fabricants d’équipements hospitaliers certifiés EU MDR, US FDA et China NMPA.',
      },
      medtrust: {
        tag: 'Patients & Médecins',
        summary:
          'Coordination internationale des soins aux patients, seconds avis multidisciplinaires et stages cliniques pour médecins.',
      },
      advisory: {
        tag: 'R&D & CRO Réglementaire',
        summary:
          'Gestion d’essais cliniques (ISO 14155), mise en œuvre SMQ et homologations EU MDR, US FDA et China NMPA.',
      },
      jismt: {
        tag: 'Revue Scientifique à Comité de Lecture',
        summary:
          'Revue médicale et biomédicale en libre accès soutenue par plus de 380 chercheurs internationaux.',
      },
      edutrust: {
        tag: 'Éducation Médicale Mondiale',
        summary:
          'Admissions aux universités médicales internationales, conseil en bourses et échanges académiques.',
      },
    },
  },

  hi: {
    categories: {
      'Diagnostic Ultrasound': {
        name: 'डायग्नोस्टिक अल्ट्रासाउंड',
        subtitle: 'ट्रॉली और पोर्टेबल कलर डॉपलर स्कैनर',
      },
      'Digital X-Ray & Imaging': {
        name: 'डिजिटल एक्स-रे और इमेजिंग',
        subtitle: 'मोबाइल DR एक्स-रे और डेंटल इमेजिंग यूनिट्स',
      },
      'Cardiology & ECG': {
        name: 'कार्डियोलॉजी और ईसीजी',
        subtitle: '12-चैनल ईसीजी, होल्टर और ABPM सिस्टम्स',
      },
      'Critical Care & ICU': {
        name: 'क्रिटिकल केयर और आईसीयू',
        subtitle: 'मल्टीपैरामीटर मॉनिटर और इन्फ्यूजन पंप',
      },
      'Operating Theater & Surgery': {
        name: 'ऑपरेशन थिएटर और सर्जरी',
        subtitle: 'इलेक्ट्रोसर्जिकल यूनिट्स और शैडोलेस ओटी लाइट्स',
      },
      'Anesthesia & Respiratory': {
        name: 'एनेस्थीसिया और रेस्पिरेटरी',
        subtitle: 'एनेस्थीसिया मशीनें और BiPAP वेंटिलेटर',
      },
      'Laboratory & Pathology': {
        name: 'लैबोरेटरी और पैथोलॉजी',
        subtitle: '5-पार्ट हेमेटोलॉजी और बायोकेमिस्ट्री एनालाइजर',
      },
      'Sterilization & CSSD': {
        name: 'स्टरलाइजेशन और CSSD',
        subtitle: 'क्लास बी ऑटोक्लेव और प्लाज्मा स्टरलाइजर',
      },
      'Dentistry & ENT': {
        name: 'डेंटिस्ट्री और ईएनटी (ENT)',
        subtitle: 'डेंटल चेयर और ईएनटी ट्रीटमेंट स्टेशन',
      },
      'Ophthalmology & Vision': {
        name: 'ऑप्थल्मोलॉजी और विजन',
        subtitle: 'स्लिट लैंप और ऑटो रिफ्रैक्टोमीटर',
      },
      'Physiotherapy & Rehab': {
        name: 'फिजियोथेरेपी और रिहैब',
        subtitle: 'शॉकवेव ESWT और इलेक्ट्रोथेरेपी यूनिट्स',
      },
      'Gynecology & Pediatrics': {
        name: 'गायनेकोलॉजी और पीडियाट्रिक्स',
        subtitle: 'फीटल CTG मॉनिटर और इन्फेंट वार्मर',
      },
    },
    uspSteps: [
      {
        step: '01',
        uspBadge: 'सीधी फैक्ट्री पहुंच',
        title: 'शेन्ज़ेन फैक्ट्री ऑडिट',
        desc: 'हम सीधे शेन्ज़ेन में उत्पादन लाइनों और ISO 13485 गुणवत्ता प्रणालियों का निरीक्षण करते हैं—असत्यापित बिचौलियों को समाप्त करते हुए।',
      },
      {
        step: '02',
        uspBadge: 'सत्यापित प्रमाणपत्र',
        title: 'नियामक और गुणवत्ता जांच',
        desc: 'हमारे QA/RA विशेषज्ञ किसी भी उपकरण को सूचीबद्ध करने से पहले EU MDR, US FDA और China NMPA प्रमाणपत्रों की पुष्टि करते हैं।',
      },
      {
        step: '03',
        uspBadge: 'डॉक्टरों द्वारा अनुमोदित',
        title: 'प्री-शिपमेंट परीक्षण',
        desc: 'अंतरराष्ट्रीय प्रेषण से पहले प्रत्येक यूनिट का विद्युत सुरक्षा, कैलिब्रेशन और कार्यक्षमता परीक्षण किया जाता है।',
      },
      {
        step: '04',
        uspBadge: 'टर्नकी सेटअप',
        title: 'डिलीवरी और ऑन-साइट इंस्टॉलेशन',
        desc: 'सुरक्षित डोर-टू-डोर लॉजिस्टिक्स के बाद डॉक्टरों और नर्सों के लिए पेशेवर ऑन-साइट इंस्टॉलेशन और प्रशिक्षण।',
      },
      {
        step: '05',
        uspBadge: 'बायोमेडिकल सपोर्ट',
        title: 'वारंटी और स्पेयर पार्ट्स देखभाल',
        desc: 'समर्पित बायोमेडिकल इंजीनियरिंग सहायता, निवारक रखरखाव और असली स्पेयर पार्ट्स की उपलब्धता।',
      },
    ],
    team: [
      'कार्डियोवस्कुलर मेडिसिन',
      'अल्ट्रासोनोग्राफी और इमेजिंग',
      'ऑर्थोपेडिक सर्जरी',
      'डेंटिस्ट्री और ओरल केयर',
      'जनरल प्रैक्टिशनर्स',
      'बायोमेडिकल इंजीनियर्स',
      'क्रिटिकल केयर और एनेस्थिसियोलॉजी',
      'क्लिनिकल पैथोलॉजी और डायग्नोस्टिक्स',
      'क्लिनिकल रिसर्च और ट्रायल्स',
      'रेगुलेटरी अफेयर्स (QA/RA)',
      'सर्जिकल इंस्ट्रूमेंटेशन',
      'मेडिकल डेटा मैनेजमेंट',
    ],
    divisions: {
      great: {
        tag: 'प्रमाणित चिकित्सा उपकरण',
        summary:
          'EU MDR, US FDA और China NMPA प्रमाणित अस्पताल और डायग्नोस्टिक उपकरणों की सीधी निर्माता सोर्सिंग और आपूर्ति।',
      },
      medtrust: {
        tag: 'रोगी और चिकित्सक',
        summary:
          'अंतरराष्ट्रीय रोगी देखभाल समन्वय, मल्टी-स्पेशलिस्ट सेकंड ओपिनियन और डॉक्टरों के लिए क्लिनिकल फेलोशिप।',
      },
      advisory: {
        tag: 'R&D और रेगुलेटरी CRO',
        summary:
          'क्लिनिकल ट्रायल प्रबंधन (ISO 14155), QMS कार्यान्वयन और EU MDR, US FDA व China NMPA अनुमोदन।',
      },
      jismt: {
        tag: 'पीयर-रिव्यूड जर्नल',
        summary:
          '380+ अंतरराष्ट्रीय शोधकर्ताओं द्वारा समर्थित ओपन-एक्सेस पीयर-रिव्यूड मेडिकल और बायोमेडिकल जर्नल।',
      },
      edutrust: {
        tag: 'वैश्विक चिकित्सा शिक्षा',
        summary:
          'अंतरराष्ट्रीय मेडिकल विश्वविद्यालय प्रवेश, छात्रवृत्ति सलाह और सीमा-पार शैक्षणिक विनिमय कार्यक्रम।',
      },
    },
  },

  id: {
    categories: {
      'Diagnostic Ultrasound': {
        name: 'USG Diagnostik',
        subtitle: 'Pemindai Color Doppler troli & portabel',
      },
      'Digital X-Ray & Imaging': {
        name: 'X-Ray Digital & Pencitraan',
        subtitle: 'Unit X-ray DR mobile & pencitraan gigi',
      },
      'Cardiology & ECG': {
        name: 'Kardiologi & EKG',
        subtitle: 'Sistem EKG 12-saluran, Holter & ABPM',
      },
      'Critical Care & ICU': {
        name: 'Perawatan Kritis & ICU',
        subtitle: 'Monitor multiparameter & pompa infus',
      },
      'Operating Theater & Surgery': {
        name: 'Ruang Operasi & Bedah',
        subtitle: 'Unit bedah listrik & lampu operasi LED tanpa bayangan',
      },
      'Anesthesia & Respiratory': {
        name: 'Anestesi & Respirasi',
        subtitle: 'Mesin anestesi & ventilator BiPAP',
      },
      'Laboratory & Pathology': {
        name: 'Laboratorium & Patologi',
        subtitle: 'Alat analisis hematologi 5-bagian & kimia klinik',
      },
      'Sterilization & CSSD': {
        name: 'Sterilisasi & CSSD',
        subtitle: 'Autoklaf Kelas B & sterilisator plasma',
      },
      'Dentistry & ENT': {
        name: 'Kedokteran Gigi & THT',
        subtitle: 'Kursi gigi & unit perawatan THT',
      },
      'Ophthalmology & Vision': {
        name: 'Oftalmologi & Penglihatan',
        subtitle: 'Slit lamp & auto refraktometer',
      },
      'Physiotherapy & Rehab': {
        name: 'Fisioterapi & Rehabilitasi',
        subtitle: 'Unit terapi gelombang kejut ESWT & elektroterapi',
      },
      'Gynecology & Pediatrics': {
        name: 'Ginekologi & Pediatri',
        subtitle: 'Monitor CTG janin & penghangat bayi',
      },
    },
    uspSteps: [
      {
        step: '01',
        uspBadge: 'Akses Langsung Pabrik',
        title: 'Audit Pabrik Shenzhen',
        desc: 'Kami memeriksa lini produksi dan sistem mutu ISO 13485 langsung di Shenzhen—menghilangkan perantara yang tidak terverifikasi.',
      },
      {
        step: '02',
        uspBadge: 'Sertifikat Terverifikasi',
        title: 'Pemeriksaan Regulasi & Mutu',
        desc: 'Spesialis QA/RA kami memverifikasi sertifikat asli EU MDR, US FDA, dan China NMPA sebelum perangkat masuk katalog.',
      },
      {
        step: '03',
        uspBadge: 'Disetujui Klinisi',
        title: 'Pengujian Pra-Pengiriman',
        desc: 'Setiap unit menjalani uji keamanan listrik, kalibrasi, dan uji fungsi sebelum pengiriman internasional.',
      },
      {
        step: '04',
        uspBadge: 'Instalasi Siap Pakai',
        title: 'Pengiriman & Instalasi di Lokasi',
        desc: 'Logistik pintu-ke-pintu yang aman diikuti instalasi profesional dan pelatihan langsung bagi dokter dan perawat.',
      },
      {
        step: '05',
        uspBadge: 'Dukungan Biomedis',
        title: 'Garansi & Suku Cadang',
        desc: 'Dukungan teknik biomedis khusus, pemeliharaan preventif, dan ketersediaan suku cadang asli.',
      },
    ],
    team: [
      'Kedokteran Kardiovaskular',
      'Ultrasonografi & Pencitraan',
      'Bedah Ortopedi',
      'Kedokteran Gigi & Perawatan Mulut',
      'Dokter Umum',
      'Insinyur Biomedis',
      'Perawatan Kritis & Anestesiologi',
      'Patologi Klinis & Diagnostik',
      'Riset & Uji Klinis',
      'Urusan Regulasi (QA/RA)',
      'Instrumentasi Bedah',
      'Manajemen Data Medis',
    ],
    divisions: {
      great: {
        tag: 'Peralatan Medis Bersertifikat',
        summary:
          'Pengadaan langsung dari produsen dan pasokan peralatan rumah sakit bersertifikat EU MDR, US FDA, dan China NMPA.',
      },
      medtrust: {
        tag: 'Pasien & Dokter',
        summary:
          'Koordinasi perawatan pasien internasional, opini kedua multidisiplin, dan program fellowship klinis untuk dokter.',
      },
      advisory: {
        tag: 'R&D & CRO Regulasi',
        summary:
          'Manajemen uji klinis (ISO 14155), penerapan QMS, dan persetujuan regulasi EU MDR, US FDA, serta China NMPA.',
      },
      jismt: {
        tag: 'Jurnal Tinjauan Sejawat',
        summary:
          'Jurnal medis dan teknik biomedis akses terbuka yang didukung oleh 380+ peneliti internasional.',
      },
      edutrust: {
        tag: 'Pendidikan Medis Global',
        summary:
          'Penerimaan universitas kedokteran internasional, konsultasi beasiswa, dan program pertukaran akademik.',
      },
    },
  },

  ru: {
    categories: {
      'Diagnostic Ultrasound': {
        name: 'Диагностическое УЗИ',
        subtitle: 'Стационарные и портативные УЗИ-сканеры с цветным допплером',
      },
      'Digital X-Ray & Imaging': {
        name: 'Цифровой рентген и визуализация',
        subtitle: 'Мобильные DR-рентгены и стоматологическая визуализация',
      },
      'Cardiology & ECG': {
        name: 'Кардиология и ЭКГ',
        subtitle: '12-канальные ЭКГ, холтеровское мониторирование и СМАД',
      },
      'Critical Care & ICU': {
        name: 'Реанимация и интенсивная терапия',
        subtitle: 'Мультипараметрические мониторы и инфузионные насосы',
      },
      'Operating Theater & Surgery': {
        name: 'Операционный блок и хирургия',
        subtitle: 'Электрохирургические аппараты и бестеневые LED-светильники',
      },
      'Anesthesia & Respiratory': {
        name: 'Анестезия и респираторная поддержка',
        subtitle: 'Наркозно-дыхательные станции и аппараты ИВЛ / BiPAP',
      },
      'Laboratory & Pathology': {
        name: 'Лаборатория и патоморфология',
        subtitle: '5-diff гематологические и биохимические анализаторы',
      },
      'Sterilization & CSSD': {
        name: 'Стерилизация и ЦСО',
        subtitle: 'Автоклавы класса B и плазменные стерилизаторы',
      },
      'Dentistry & ENT': {
        name: 'Стоматология и ЛОР',
        subtitle: 'Стоматологические установки и ЛОР-комбайны',
      },
      'Ophthalmology & Vision': {
        name: 'Офтальмология и оптометрия',
        subtitle: 'Щелевые лампы и авторефрактометры',
      },
      'Physiotherapy & Rehab': {
        name: 'Физиотерапия и реабилитация',
        subtitle: 'Ударно-волновая терапия (УВТ) и электротерапия',
      },
      'Gynecology & Pediatrics': {
        name: 'Гинекология и педиатрия',
        subtitle: 'Фетальные мониторы КТГ и реанимационные столики для новорождённых',
      },
    },
    uspSteps: [
      {
        step: '01',
        uspBadge: 'Прямой доступ к заводам',
        title: 'Аудит заводов в Шэньчжэне',
        desc: 'Мы лично инспектируем производственные линии и системы качества ISO 13485 в Шэньчжэне, исключая непроверенных посредников.',
      },
      {
        step: '02',
        uspBadge: 'Проверенные сертификаты',
        title: 'Регуляторный и технический контроль',
        desc: 'Специалисты QA/RA проверяют подлинность сертификатов EU MDR, US FDA и China NMPA до включения оборудования в каталог.',
      },
      {
        step: '03',
        uspBadge: 'Одобрено врачами',
        title: 'Предпродажное тестирование',
        desc: 'Каждый аппарат проходит проверку электробезопасности, калибровку и функциональное тестирование перед отправкой.',
      },
      {
        step: '04',
        uspBadge: 'Ввод под ключ',
        title: 'Доставка и монтаж на месте',
        desc: 'Надёжная логистика «от двери до двери», профессиональный монтаж и практическое обучение врачей и медсестёр.',
      },
      {
        step: '05',
        uspBadge: 'Биомедицинский сервис',
        title: 'Гарантия и запчасти',
        desc: 'Инженерная поддержка, профилактическое обслуживание и постоянное наличие оригинальных запасных частей.',
      },
    ],
    team: [
      'Сердечно-сосудистая медицина',
      'Ультразвуковая диагностика и визуализация',
      'Травматология и ортопедия',
      'Стоматология и челюстно-лицевая хирургия',
      'Врачи общей практики',
      'Биомедицинские инженеры',
      'Анестезиология и реаниматология',
      'Клиническая лабораторная диагностика',
      'Клинические исследования и испытания',
      'Регуляторные вопросы (QA/RA)',
      'Хирургический инструментарий',
      'Управление медицинскими данными',
    ],
    divisions: {
      great: {
        tag: 'Сертифицированное медоборудование',
        summary:
          'Прямые поставки с заводов больничного и диагностического оборудования с сертификатами EU MDR, US FDA и China NMPA.',
      },
      medtrust: {
        tag: 'Пациенты и врачи',
        summary:
          'Координация международного лечения пациентов, консилиумы специалистов и клинические стажировки для врачей.',
      },
      advisory: {
        tag: 'R&D и регуляторная CRO',
        summary:
          'Управление клиническими испытаниями (ISO 14155), внедрение СМК и регистрация по стандартам EU MDR, US FDA и China NMPA.',
      },
      jismt: {
        tag: 'Рецензируемый научный журнал',
        summary:
          'Медицинский и биомедицинский рецензируемый журнал открытого доступа при поддержке более 380 исследователей.',
      },
      edutrust: {
        tag: 'Международное медобразование',
        summary:
          'Поступление в зарубежные медицинские вузы, стипендиальные программы и академические обмены.',
      },
    },
  },
};

export function getMedtechData(lang = 'en') {
  const code = (lang || 'en').toLowerCase();
  const loc = LOCALIZED_DATA[code];
  const pageTr = PAGES_I18N[code] || {};
  const sysTrList = SYSTEMS_I18N[code] || [];

  const localizedCategories = EQUIPMENT_CATEGORIES.map((cat) => ({
    ...cat,
    name: loc?.categories?.[cat.id]?.name || cat.name,
    subtitle: loc?.categories?.[cat.id]?.subtitle || cat.subtitle,
  }));

  const localizedSystems = EXCLUSIVE_SYSTEMS.map((sys, idx) => {
    const tr = sysTrList[idx];
    const catObj = localizedCategories.find((c) => c.id === sys.category);
    return {
      ...sys,
      categoryLabel: catObj ? catObj.name : sys.category,
      simpleSummary: tr?.simpleSummary || sys.simpleSummary,
      specs: tr?.specs || sys.specs,
    };
  });

  const localizedDivisions = SQUARE_DIVISIONS.map((div, idx) => ({
    ...div,
    tag: loc?.divisions?.[div.id]?.tag || pageTr.divisions?.[idx]?.tag || div.tag,
    summary:
      loc?.divisions?.[div.id]?.summary ||
      pageTr.divisions?.[idx]?.summary ||
      div.summary,
  }));

  const localizedRegulatory = REGULATORY_FRAMEWORKS.map((item) => {
    const regTr = pageTr.regulatory?.[item.id];
    if (!regTr) return item;
    return {
      ...item,
      badge: regTr.subtitle || item.badge,
      forDoctors: regTr.forDoctors || item.forDoctors,
      forOwners: regTr.forOwners || item.forOwners,
      checklist: regTr.checklist || item.checklist,
      steps: Array.isArray(regTr.steps)
        ? item.steps.map((s, i) =>
            typeof regTr.steps[i] === 'string'
              ? { ...s, desc: regTr.steps[i] }
              : { ...s, ...regTr.steps[i] }
          )
        : item.steps,
    };
  });

  const localizedClassification = CLASSIFICATION_TIERS.map((tier, idx) => ({
    ...tier,
    ...(pageTr.classification?.[idx] || {}),
  }));

  return {
    categories: localizedCategories,
    systems: localizedSystems,
    uspSteps: loc?.uspSteps || USP_SUPPORT_STEPS,
    team: loc?.team || pageTr.team || MULTIDISCIPLINARY_TEAM,
    divisions: localizedDivisions,
    regulatory: localizedRegulatory,
    classification: localizedClassification,
  };
}