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
    url: 'www.greatsquare.com',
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
    code: 'RoA & Import Readiness',
    badge: 'International Export & Customs Support',
    title: 'Rest of Asia (RoA) & Hospital Import Readiness',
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