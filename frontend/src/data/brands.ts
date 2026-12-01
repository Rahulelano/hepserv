export type BrandInfo = {
  id: string;
  name: string;
  slug: string;
  logoUrl: string;
  color: string;
  accentColor: string;
  textColor: string;
  bgLight: string;
  borderLight: string;
  tagline: string;
  description: string;
  founded: string;
  origin: string;
  specialty: string;
  popularAppliances: {
    serviceSlug: string;
    applianceName: string;
    headline: string;
    technologies: string[];
    commonIssues: string[];
    errorCodes: { code: string; meaning: string }[];
  }[];
};

export const brands: BrandInfo[] = [
  {
    id: 'samsung',
    name: 'Samsung',
    slug: 'samsung-service',
    logoUrl: '/images/brands/samsung.svg',
    color: '#034EA2',
    accentColor: '#1428A0',
    textColor: 'text-blue-700',
    bgLight: 'bg-blue-50/70',
    borderLight: 'border-blue-200',
    tagline: 'Digital Inverter & AI Smart Home Care',
    description:
      'Coimbatore’s top-rated specialized service center for Samsung home appliances. We handle EcoBubble washers, WindFree ACs, SpaceMax refrigerators, QLED TVs, and convection microwaves with 100% genuine Samsung spare parts.',
    founded: '1938',
    origin: 'South Korea',
    specialty: 'Digital Inverter Motors, AI Control, Twin Cooling Plus',
    popularAppliances: [
      {
        serviceSlug: 'washing-machine-service',
        applianceName: 'Washing Machine',
        headline: 'Samsung EcoBubble, AddWash & Wobble Washer Repair',
        technologies: ['EcoBubble Technology', 'Hygiene Steam', 'Digital Inverter DD', 'Wobble Pulsator', 'Smart Check'],
        commonIssues: [
          '4C / 4E Water supply check error',
          '5C / 5E Water drainage failure',
          'dE / dE1 Door lock switch malfunction',
          'Ub / UE Drum unbalanced spin vibration',
          '3C Motor Hall sensor or PCB board fault',
          'Water leaking from detergent drawer or tub',
        ],
        errorCodes: [
          { code: '4C / 4E', meaning: 'Water inlet valve clogged or low tap pressure' },
          { code: '5C / 5E', meaning: 'Drain pump filter blockage or pump motor seized' },
          { code: 'dE / dE1', meaning: 'Door latch lock switch failure' },
          { code: 'Ub / UE', meaning: 'Unbalanced laundry load or worn shock absorbers' },
          { code: '3C / 3E', meaning: 'Motor drive PCB or tachometer error' },
        ],
      },
      {
        serviceSlug: 'ac-service',
        applianceName: 'Air Conditioner',
        headline: 'Samsung WindFree, Inverter & Split AC Repair',
        technologies: ['WindFree Cooling', 'Digital Inverter Boost', 'Triple Protector Plus', 'Copper Condenser'],
        commonIssues: [
          'E1 / 21 Indoor temperature sensor fault',
          'C4 / 45 Outdoor condenser sensor error',
          'Water dripping from indoor unit louvers',
          'Gas leakage from flared joints or coil',
          'Compressor tripping after 5-10 minutes',
          'Remote control display not responding',
        ],
        errorCodes: [
          { code: 'C1 / 54', meaning: 'Indoor blower motor failure' },
          { code: 'C4 / 45', meaning: 'Outdoor coil temperature sensor issue' },
          { code: 'E1 / 21', meaning: 'Indoor room thermistor open/short circuit' },
        ],
      },
      {
        serviceSlug: 'refrigerator-service',
        applianceName: 'Refrigerator',
        headline: 'Samsung Curd Maestro, SpaceMax & French Door Repair',
        technologies: ['Twin Cooling Plus', 'SpaceMax Technology', 'Curd Maestro', 'Digital Inverter Compressor'],
        commonIssues: [
          'Freezer working but fridge lower compartment warm',
          'Ice maker not ejecting cubes or jammed',
          'Strange clicking or humming noise from back compressor',
          'Excess frost accumulation in air duct vents',
          'Water pooling under vegetable crisper box',
          'Display panel flashing temperature reading',
        ],
        errorCodes: [
          { code: '22E', meaning: 'Refrigerator defrost fan motor fault' },
          { code: '25E', meaning: 'Defrost heating element or bimetal failure' },
          { code: '41C', meaning: 'Inverter compressor communication error' },
        ],
      },
      {
        serviceSlug: 'tv-service',
        applianceName: 'Smart TV',
        headline: 'Samsung Crystal 4K, QLED, OLED & The Frame TV Repair',
        technologies: ['Quantum Processor 4K', 'Tizen OS', 'Dual LED', 'Object Tracking Sound'],
        commonIssues: [
          'Sound playing clearly but no picture (Backlight LED failure)',
          'Horizontal or vertical color lines across panel',
          'TV stuck on Samsung Smart TV boot logo loop',
          'No power / Red standby LED blinking repeatedly',
          'HDMI ports not detecting set-top box or console',
          'Wi-Fi connection disconnecting intermittently',
        ],
        errorCodes: [
          { code: '2 Blinks', meaning: 'Main motherboard power supply failure' },
          { code: '5 Blinks', meaning: 'Display panel timing controller (T-Con) fault' },
          { code: '6 Blinks', meaning: 'Backlight LED driver inverter error' },
        ],
      },
      {
        serviceSlug: 'microwave-oven-service',
        applianceName: 'Microwave Oven',
        headline: 'Samsung Convection, Grill & Slim Fry Microwave Repair',
        technologies: ['Ceramic Enamel Cavity', 'Slim Fry Technology', 'TDS Triple Distribution System'],
        commonIssues: [
          'Microwave running timer but food completely cold',
          'Sparks, arcing, or burnt smell from mica wave-guide',
          'Glass turntable not rotating or jumping jerky',
          'Touchpad keypad buttons unresponsive',
          'Fuse blows immediately when door is closed',
        ],
        errorCodes: [
          { code: 'E-24', meaning: 'Gas sensor or humidity sensor fault' },
          { code: 'E-32', meaning: 'Weight sensor / turntable motor issue' },
          { code: 'C-d0', meaning: 'Touch panel membrane short circuit' },
        ],
      },
    ],
  },
  {
    id: 'lg',
    name: 'LG',
    slug: 'lg-service',
    logoUrl: '/images/brands/lg.svg',
    color: '#A50034',
    accentColor: '#C4003E',
    textColor: 'text-rose-700',
    bgLight: 'bg-rose-50/70',
    borderLight: 'border-rose-200',
    tagline: "Life's Good — Inverter Direct Drive & ThinQ Care",
    description:
      'Certified repair specialists for LG Direct Drive washing machines, Dual Inverter ACs, Smart Inverter refrigerators, OLED TVs, and Charcoal microwaves in Coimbatore.',
    founded: '1958',
    origin: 'South Korea',
    specialty: '6 Motion Direct Drive, Smart Inverter, ThinQ Smart Diagnosis',
    popularAppliances: [
      {
        serviceSlug: 'washing-machine-service',
        applianceName: 'Washing Machine',
        headline: 'LG Inverter Direct Drive & TurboWash Machine Repair',
        technologies: ['6 Motion DD', 'AI DD Wash', 'TurboWash 360', 'Steam Hygiene', 'Smart Diagnosis'],
        commonIssues: [
          'OE Drain error (drain pump clogged or failed)',
          'IE Water inlet error (water valve or filter choked)',
          'dE Door error (door switch latch defective)',
          'LE Motor lock error (overload or rotor position sensor)',
          'UE Unbalanced error (uneven load distribution)',
        ],
        errorCodes: [
          { code: 'OE', meaning: 'Drain water timeout — pump clogged or drain hose kinked' },
          { code: 'IE', meaning: 'Water fill timeout — inlet valve or mesh filter blocked' },
          { code: 'LE', meaning: 'Drive motor locked — Hall RPS sensor issue' },
          { code: 'UE', meaning: 'Unbalanced spin load detection' },
        ],
      },
      {
        serviceSlug: 'ac-service',
        applianceName: 'Air Conditioner',
        headline: 'LG DUAL Inverter & AI Convertible Split AC Repair',
        technologies: ['DUAL Inverter Compressor', 'AI 6-in-1 Cooling', 'Ocean Black Protection', '100% Copper'],
        commonIssues: [
          'CH 05 Communication error between indoor and outdoor unit',
          'CH 38 Refrigerant low gas warning indicator',
          'CH 21 DC peak current IPM module fault',
          'Indoor blower fan noisy or squeaking',
          'Water overflow from condensate tray',
        ],
        errorCodes: [
          { code: 'CH 05', meaning: 'Indoor / Outdoor communication harness fault' },
          { code: 'CH 38', meaning: 'Low refrigerant charge detected by pressure sensor' },
          { code: 'CH 21', meaning: 'IPM inverter power board overcurrent' },
        ],
      },
      {
        serviceSlug: 'refrigerator-service',
        applianceName: 'Refrigerator',
        headline: 'LG InstaView, Door-in-Door & Smart Inverter Fridge Repair',
        technologies: ['Linear Inverter Compressor', 'InstaView Door-in-Door', 'DoorCooling+', 'Hygiene Fresh+'],
        commonIssues: [
          'Linear compressor running continuously but poor cooling',
          'Clicking noise from inverter control board',
          'Defrost heater not clearing ice from evaporator coil',
          'Door seal gasket loose or torn causing sweating',
        ],
        errorCodes: [
          { code: 'Er dH', meaning: 'Defrost heater or bimetal thermostat failure' },
          { code: 'Er FF', meaning: 'Freezer fan motor blocked with ice' },
          { code: 'Er CF', meaning: 'Condenser cooling fan motor seized' },
        ],
      },
      {
        serviceSlug: 'tv-service',
        applianceName: 'Smart TV',
        headline: 'LG OLED, NanoCell & QNED 4K Smart TV Repair',
        technologies: ['OLED Self-lit Pixels', 'Alpha 9 AI Processor', 'webOS', 'Magic Remote'],
        commonIssues: [
          'Red power indicator blinks 3 times and TV won’t turn on',
          'Display completely blank with blue standby glow',
          'Burn-in or ghosting image retention on OLED screen',
          'Magic Remote pointer not appearing or disconnecting',
        ],
        errorCodes: [
          { code: '3 Blinks', meaning: 'Main PCB power supply regulator issue' },
          { code: '5 Blinks', meaning: 'T-Con board or panel LVDS cable loose' },
        ],
      },
      {
        serviceSlug: 'microwave-oven-service',
        applianceName: 'Microwave Oven',
        headline: 'LG Charcoal Convection & NeoChef Inverter Microwave Repair',
        technologies: ['Smart Inverter Technology', 'Charcoal Lighting Heater', 'Anti-Bacterial EasyClean'],
        commonIssues: [
          'Food spins but doesn’t heat up (Magnetron or High Voltage Diode)',
          'F-3 Key short error on touch membrane',
          'Door latch switch broken preventing start',
        ],
        errorCodes: [
          { code: 'F-3', meaning: 'Key membrane shorted out from steam/humidity' },
          { code: 'F-1', meaning: 'Thermistor sensor open circuit' },
        ],
      },
    ],
  },
  {
    id: 'bosch',
    name: 'Bosch',
    slug: 'bosch-service',
    logoUrl: '/images/brands/bosch.svg',
    color: '#EA1B23',
    accentColor: '#C4003E',
    textColor: 'text-red-700',
    bgLight: 'bg-red-50/70',
    borderLight: 'border-red-200',
    tagline: 'German Engineering Precision Appliance Repair',
    description:
      'Premier Coimbatore service for Bosch Series 4, 6, and 8 washing machines, Inverter ACs, and VarioInverter refrigerators with genuine spare parts.',
    founded: '1886',
    origin: 'Germany',
    specialty: 'EcoSilence Drive Motors, ActiveWater Plus, VarioPerfect',
    popularAppliances: [
      {
        serviceSlug: 'washing-machine-service',
        applianceName: 'Washing Machine',
        headline: 'Bosch Series 4, 6 & 8 EcoSilence Washer Repair',
        technologies: ['EcoSilence Drive', 'ActiveWater Plus', 'AntiVibration Design', 'SpeedPerfect', 'VarioDrum'],
        commonIssues: [
          'E18 / F18 Drain pump blocked or failed',
          'E17 / F17 Water supply timeout error',
          'E23 / F23 AquaStop leak protection sensor triggered',
          'E29 / F29 Water pressure sensor anomaly',
          'Drum making loud roaring jet-engine sound during spin',
        ],
        errorCodes: [
          { code: 'E18 / F18', meaning: 'Drain pump filter jammed with lint/coins or pump seized' },
          { code: 'E17 / F17', meaning: 'Water intake timeout or inlet solenoid filter blocked' },
          { code: 'E23 / F23', meaning: 'AquaStop base tray leak float activated' },
          { code: 'E21 / F21', meaning: 'Motor carbon brushes worn or motor control module fault' },
        ],
      },
    ],
  },
  {
    id: 'ifb',
    name: 'IFB',
    slug: 'ifb-service',
    logoUrl: '/images/brands/ifb.svg',
    color: '#ED1C24',
    accentColor: '#B30E14',
    textColor: 'text-amber-700',
    bgLight: 'bg-amber-50/70',
    borderLight: 'border-amber-200',
    tagline: 'Set Yourself Free — Precision Laundry & Kitchen Solutions',
    description:
      'Coimbatore’s trusted repair specialists for IFB Senator, Elite, Elena, and Serena front-load washers, top-load Deep Clean washers, and IFB convection microwave ovens.',
    founded: '1974',
    origin: 'India / Germany Tech Heritage',
    specialty: 'Aqua Energie, 4D Wash System, Ball Valve Tech, O3 Steam',
    popularAppliances: [
      {
        serviceSlug: 'washing-machine-service',
        applianceName: 'Washing Machine',
        headline: 'IFB Senator, Elite & Elena Front/Top Load Repair',
        technologies: ['Aqua Energie Water Softener', '4D Wash System', 'Ball Valve Technology', 'Crescent Moon Drum', 'O3 Plus Steam'],
        commonIssues: [
          'Er 01 / Er 02 Water inlet flow rate error',
          'Er 03 / Er 04 Drain pump blockage or slow drain',
          'dOr Door open safety switch sensor error',
          'Er 07 Motor triac or motor tacho pulse missing',
          'Heavy thumping noise during high spin cycle (spider arm / bearing wear)',
          'Detergent powder not dissolving due to hard water filter choking',
        ],
        errorCodes: [
          { code: 'dOr', meaning: 'Door is not latched or door lock safety switch defective' },
          { code: 'Er 02', meaning: 'Water not filling within time limit — valve filter choked' },
          { code: 'Er 03', meaning: 'Water not draining within allotted cycle time' },
          { code: 'Er 07', meaning: 'Motor drive speed sensor or PCB triac fault' },
        ],
      },
      {
        serviceSlug: 'microwave-oven-service',
        applianceName: 'Microwave Oven',
        headline: 'IFB 30L / 25L / 20L Convection & Grill Microwave Repair',
        technologies: ['Rotisserie 360', 'Multi-Stage Cooking', 'Disinfect Feature', 'Steam Clean'],
        commonIssues: [
          'Microwave runs countdown but inside remains stone cold',
          'Loud buzzing or humming noise when heating starts',
          'Sparks flying from metallic cavity or wave-guide plate',
          'Door handle or microswitch loose preventing cycle start',
          'Cooling fan running nonstop after cycle finish',
        ],
        errorCodes: [
          { code: 'E-01', meaning: 'Temperature thermistor sensor open circuit' },
          { code: 'E-02', meaning: 'Overheating thermal protector trip' },
        ],
      },
    ],
  },
  {
    id: 'siemens',
    name: 'Siemens',
    slug: 'siemens-service',
    logoUrl: '/images/brands/siemens.svg',
    color: '#00646E',
    accentColor: '#00A3A6',
    textColor: 'text-teal-700',
    bgLight: 'bg-teal-50/70',
    borderLight: 'border-teal-200',
    tagline: 'iSensoric Intelligent German Home Appliance Care',
    description:
      'Specialized Coimbatore repair technicians for Siemens iQ300, iQ500, and iQ700 washing machines, iSensoric Inverter ACs, and hyperFresh refrigerators using authentic German components.',
    founded: '1847',
    origin: 'Germany',
    specialty: 'iSensoric Smart Sensors, iQdrive Inverter, speedPack, hyperFresh',
    popularAppliances: [
      {
        serviceSlug: 'washing-machine-service',
        applianceName: 'Washing Machine',
        headline: 'Siemens iQ300, iQ500 & iQ700 iQdrive Washer Repair',
        technologies: ['iSensoric Sensor Intelligence', 'iQdrive Brushless Motor', 'speedPack Acceleration', 'waveDrum System'],
        commonIssues: [
          'E18 / F18 Pump blocked / filter choked with debris',
          'E17 / F17 Water intake valve low pressure or blocked',
          'E23 / F23 AquaStop water protection switch tripped',
          'E21 / F21 Motor circuit fault or tacho sensor disconnect',
          'Severe rattling sound during 1200/1400 RPM spin',
        ],
        errorCodes: [
          { code: 'E18 / F18', meaning: 'Drain pump filter blockage or impeller blocked' },
          { code: 'E17 / F17', meaning: 'Water supply timeout or valve solenoid issue' },
          { code: 'E23 / F23', meaning: 'AquaStop flood safety switch detected water in base' },
          { code: 'E34', meaning: 'Door locking mechanism failed to secure' },
        ],
      },
      {
        serviceSlug: 'microwave-oven-service',
        applianceName: 'Microwave Oven',
        headline: 'Siemens iQ500 Built-In & Countertop Microwave Repair',
        technologies: ['cookControl Auto Programs', 'Inverter Cooking Technology', 'LED Cavity Illumination'],
        commonIssues: [
          'Inverter microwave circuit not generating heat',
          'Digital rotary dial slipping or skipping increments',
          'Glass touch display uncalibrated',
        ],
        errorCodes: [
          { code: 'E011', meaning: 'Keypad sensor stuck signal' },
          { code: 'E115', meaning: 'Inverter magnetron high temperature trip' },
        ],
      },
    ],
  },
  {
    id: 'godrej',
    name: 'Godrej',
    slug: 'godrej-service',
    logoUrl: '/images/brands/godrej.svg',
    color: '#B8232F',
    accentColor: '#ED1C24',
    textColor: 'text-red-700',
    bgLight: 'bg-red-50/70',
    borderLight: 'border-red-200',
    tagline: 'India’s Trusted Appliance Pioneer — Smart Inverter & Edge Care',
    description:
      'Coimbatore’s dedicated repair specialists for Godrej home appliances. We provide genuine parts and prompt doorstep repairs for Godrej Eon, Allerwash, and Turbo washing machines, as well as Godrej Edge, Eon, and Inverter frost-free refrigerators.',
    founded: '1897',
    origin: 'India',
    specialty: 'Advanced Inverter Technology, ZOP Anti-Rust, 6-Duo Pulsator Wash',
    popularAppliances: [
      {
        serviceSlug: 'washing-machine-service',
        applianceName: 'Washing Machine',
        headline: 'Godrej Eon, Allerwash & Turbo 6-Duo Washer Repair',
        technologies: ['Smart Inverter DD', 'Allerwash Technology', '6-Duo Pulsator', 'GermShield 99.9% Disinfection', 'Zero Pressure Fill'],
        commonIssues: [
          'Water not filling / Zero pressure valve issue',
          'Drain pump error / Water retention in drum',
          'Excessive vibration during high-speed spin cycle',
          'Door lock latch not opening or closing',
          'Motor hums but wash drum does not rotate',
          'Detergent dispenser tray clogging or water splash',
        ],
        errorCodes: [
          { code: 'E1', meaning: 'Water fill failure / Inlet pressure check' },
          { code: 'E2', meaning: 'Drainage timeout / Pump filter blocked' },
          { code: 'E3', meaning: 'Door open or lid switch not engaging' },
          { code: 'E4', meaning: 'Spin cycle unbalance protection' },
        ],
      },
      {
        serviceSlug: 'refrigerator-service',
        applianceName: 'Refrigerator',
        headline: 'Godrej Edge, Eon & Frost-Free Inverter Refrigerator Repair',
        technologies: ['Advanced Inverter Technology', 'ZOP (Zinc Oxide Protection)', 'Cool Shower Technology', 'Anti-Bacterial Technology', 'Aroma Lock'],
        commonIssues: [
          'Cooling loss in lower vegetable / fresh food section',
          'Compressor relay clicking without starting',
          'Ice formation blocking air vent distribution duct',
          'Water accumulation under crisp tray or base',
          'Strange whistling or vibrating noise from condenser fan',
          'Thermostat dial or temperature sensor not adjusting',
        ],
        errorCodes: [
          { code: 'F1', meaning: 'Defrost sensor temperature abnormal' },
          { code: 'F2', meaning: 'Freezer compartment sensor issue' },
          { code: 'F3', meaning: 'Ambient room thermistor fault' },
        ],
      },
      {
        serviceSlug: 'ac-service',
        applianceName: 'Air Conditioner',
        headline: 'Godrej 5-in-1 Convertible Inverter Split AC Service & Repair',
        technologies: ['Heavy Duty Inverter Compressor', '100% Copper Condenser with BlueFin', '5-in-1 Convertible Cooling', 'Anti-Viral Nano Shield Filter', 'Eco-Friendly R32 Refrigerant'],
        commonIssues: [
          'AC running but room cooling is inadequate',
          'Water leaking or dripping from indoor unit tray',
          'E1 or E5 indoor coil / room sensor error',
          'Refrigerant gas low due to flare nut leakage',
          'Outdoor fan motor not spinning or loud vibration',
          'Remote sensor not registering temperature commands',
        ],
        errorCodes: [
          { code: 'E1', meaning: 'Indoor room temperature sensor circuit fault' },
          { code: 'E2', meaning: 'Indoor evaporator coil thermistor abnormal' },
          { code: 'E5', meaning: 'Indoor / outdoor unit communication mismatch' },
          { code: 'EC', meaning: 'Refrigerant leak detection system activated' },
        ],
      },
    ],
  },
  {
    id: 'bajaj',
    name: 'Bajaj',
    slug: 'bajaj-service',
    logoUrl: '/images/brands/bajaj.svg',
    color: '#005A9C',
    accentColor: '#003366',
    textColor: 'text-blue-700',
    bgLight: 'bg-blue-50/70',
    borderLight: 'border-blue-200',
    tagline: 'Built on Trust — Quality Indian Kitchen Appliances',
    description:
      'Coimbatore’s trusted doorstep repair experts for Bajaj Majesty, Grill, Solo, and Convection microwave ovens using authentic replacement components and prompt same-day service.',
    founded: '1938',
    origin: 'India',
    specialty: 'Nutri-Pro Feature, Thermal Overheat Protection, Multi-Stage Cooking',
    popularAppliances: [
      {
        serviceSlug: 'microwave-oven-service',
        applianceName: 'Microwave Oven',
        headline: 'Bajaj Majesty, Grill & Convection Microwave Oven Repair',
        technologies: ['Nutri-Pro Feature', 'Multi-Stage Cooking', 'Thermal Overheat Protection', 'Tact & Jog Dial Control', '30-Sec Express Cooking'],
        commonIssues: [
          'Microwave running but not heating food (magnetron / diode failure)',
          'Turntable glass tray not rotating (roller ring or turntable motor seized)',
          'Keypad buttons or jog dial knob unresponsive',
          'Sparking or arcing inside cavity (mica wave guide cover burnt)',
          'Internal light not working / door latch switch defective',
          'Burning smell or smoke coming from vents',
        ],
        errorCodes: [
          { code: 'E-01', meaning: 'Cavity temperature sensor open circuit or short' },
          { code: 'E-02', meaning: 'Thermal safety cutoff switch activated due to overheating' },
          { code: 'F-03', meaning: 'Membrane touchpad key stuck or shorted' },
          { code: 'H-01', meaning: 'Magnetron high-voltage circuit fault' },
        ],
      },
    ],
  },
  {
    id: 'haier',
    name: 'Haier',
    slug: 'haier-service',
    logoUrl: '/images/brands/haier.svg',
    color: '#005BAB',
    accentColor: '#C7002B',
    textColor: 'text-blue-700',
    bgLight: 'bg-blue-50/70',
    borderLight: 'border-blue-200',
    tagline: 'Smart Living Solutions — Innovative Kitchen & Home Care',
    description:
      'Premier doorstep service for Haier Bezel-Less 4K Google TVs, Bottom Mount refrigerators, and Convection microwave ovens in Coimbatore with authentic replacement parts and 3-month service warranty.',
    founded: '1984',
    origin: 'Global / Multi-National',
    specialty: 'Steam Clean Technology, Twin Inverter, Google TV OS & HQLED Display',
    popularAppliances: [
      {
        serviceSlug: 'microwave-oven-service',
        applianceName: 'Microwave Oven',
        headline: 'Haier Convection, Grill & Smart Inverter Microwave Repair',
        technologies: ['Steam Clean Technology', 'Oil-Free Cooking Mode', 'Triple Distribution System', 'Crisp & Grill Technology', 'Child Safety Lock'],
        commonIssues: [
          'Display powers on but no heating inside chamber',
          'Loud humming noise when start button is pressed (high-voltage capacitor/transformer)',
          'Touch panel unresponsive or erratic error codes',
          'Turntable motor not rotating during cycle',
          'Door sensor error preventing cooking from starting',
          'Excessive condensation or moisture build-up inside door',
        ],
        errorCodes: [
          { code: 'E-1', meaning: 'Temperature sensor open or short circuit' },
          { code: 'E-2', meaning: 'Overheating safety protector triggered' },
          { code: 'E-3', meaning: 'Inverter magnetron high-voltage pulse failure' },
          { code: 'E-4', meaning: 'Door safety lock interlock switch malfunction' },
        ],
      },
      {
        serviceSlug: 'refrigerator-service',
        applianceName: 'Refrigerator',
        headline: 'Haier Bottom Mounted, Side-by-Side & French Door Refrigerator Repair',
        technologies: ['Twin Inverter Technology', 'Bottom Mounted Refrigerator (BMR)', '14-in-1 Convertible Mode', 'Turbo Icing', 'Deo Fresh Technology'],
        commonIssues: [
          'Bottom freezer cooling but top fridge compartment warm',
          'Compressor not kicking in / relay clicking noise',
          'Digital temperature touch display blinking or locked',
          'Water leaking inside crisper or puddling on floor',
          'Excessive ice frost coating the evaporator coil',
          'Turbo icing mode not activating or freezing slowly',
        ],
        errorCodes: [
          { code: 'F1', meaning: 'Freezer temperature sensor open or short circuit' },
          { code: 'F2', meaning: 'Fresh food compartment sensor malfunction' },
          { code: 'F3', meaning: 'Defrost temperature sensor fault' },
          { code: 'E0', meaning: 'Communication failure between mainboard and display PCB' },
        ],
      },
      {
        serviceSlug: 'tv-service',
        applianceName: 'Smart TV',
        headline: 'Haier Bezel-Less 4K Google TV, OLED & QLED Repair',
        technologies: ['HQLED Display Technology', 'Google TV OS', 'Dolby Vision & Atmos', 'MEMC Motion Compensation', 'Hands-Free Voice Control'],
        commonIssues: [
          'Sound playing properly but display screen completely black (Backlight failure)',
          'TV stuck on Haier Android boot logo screen',
          'Vertical or horizontal multicolored lines on LED panel',
          'No power standby light / motherboard power rail breakdown',
          'Wi-Fi disconnecting repeatedly or remote Bluetooth unpairing',
          'HDMI ports displaying "No Signal" from set-top box',
        ],
        errorCodes: [
          { code: 'Blink Code 1', meaning: 'Inverter backlight LED strip driver failure' },
          { code: 'Blink Code 3', meaning: 'Main motherboard power supply rail error' },
          { code: 'Blink Code 6', meaning: 'T-Con timing controller / panel communication fault' },
        ],
      },
    ],
  },
  {
    id: 'whirlpool',
    name: 'Whirlpool',
    slug: 'whirlpool-service',
    logoUrl: '/images/brands/whirlpool.svg',
    color: '#002D62',
    accentColor: '#EDB630',
    textColor: 'text-indigo-900',
    bgLight: 'bg-indigo-50/70',
    borderLight: 'border-indigo-200',
    tagline: 'Everyday Care — 6th Sense Smart Appliance Technology',
    description:
      'Coimbatore’s dedicated repair specialists for Whirlpool 6th Sense 3D Cool Inverter ACs, Intellifresh, NeoFresh, and Protton double door refrigerators with genuine replacement parts and 3-month service warranty.',
    founded: '1911',
    origin: 'United States / India',
    specialty: '6th Sense FastCool, 3D Cool Technology, Microblock Technology, Zeolite Freshness',
    popularAppliances: [
      {
        serviceSlug: 'ac-service',
        applianceName: 'Air Conditioner',
        headline: 'Whirlpool 6th Sense 3D Cool & Magicool Inverter AC Repair',
        technologies: ['6th Sense FastCool Technology', '3D Cool Technology', 'Inverter Intellisense', '100% Copper Coil', 'Self-Clean Function'],
        commonIssues: [
          'AC blowing normal air instead of chilled air',
          'E1 or E2 indoor sensor error code flashing on display',
          'Water overflow dripping down the wall from indoor casing',
          'Outdoor compressor humming loudly then shutting down',
          'Foul musty smell when AC blower is turned on',
          'AC trips the main circuit breaker after running for a few minutes',
        ],
        errorCodes: [
          { code: 'E1', meaning: 'Room ambient temperature thermistor malfunction' },
          { code: 'E2', meaning: 'Indoor evaporator coil thermistor failure' },
          { code: 'E4', meaning: 'Indoor cross-flow blower motor speed feedback error' },
          { code: 'E6', meaning: 'Outdoor unit PCB inverter communication failure' },
        ],
      },
      {
        serviceSlug: 'refrigerator-service',
        applianceName: 'Refrigerator',
        headline: 'Whirlpool Intellifresh, NeoFresh & Protton Frost-Free Repair',
        technologies: ['6th Sense Intellifresh Technology', 'Microblock Technology', 'Zeolite Technology', 'Freshflow Air Tower', 'Active Deo System'],
        commonIssues: [
          'Fridge compartment not cooling while freezer is cold',
          'Defrost cycle failure leading to ice choking the air tower',
          'Compressor relay clicking every few minutes without starting',
          'Water pooling under vegetable crisper box',
          'Door seal gasket loose or torn causing sweating and condensation',
          'Strange humming or vibrating noise from back condenser coil',
        ],
        errorCodes: [
          { code: 'dF', meaning: 'Defrost heating circuit or bimetal thermostat failure' },
          { code: 'Er 01', meaning: 'Freezer temperature thermistor open/short circuit' },
          { code: 'Er 02', meaning: 'Refrigerator fresh compartment sensor anomaly' },
          { code: 'CF', meaning: 'Communication failure between inverter control board and display' },
        ],
      },
    ],
  },
  {
    id: 'sony',
    name: 'Sony',
    slug: 'sony-service',
    logoUrl: '/images/brands/sony.svg',
    color: '#000000',
    accentColor: '#1E293B',
    textColor: 'text-neutral-900',
    bgLight: 'bg-neutral-100/80',
    borderLight: 'border-neutral-300',
    tagline: 'World of Wonder — Bravia XR Masterpiece Care',
    description:
      'Coimbatore’s specialized repair experts for Sony Bravia 4K LED, OLED, XR Cognitive Processor, and Android Google TVs using genuine Sony replacement panels and boards.',
    founded: '1946',
    origin: 'Japan',
    specialty: 'Cognitive Processor XR, Triluminos Pro, Acoustic Surface Audio, X-Protection PRO',
    popularAppliances: [
      {
        serviceSlug: 'tv-service',
        applianceName: 'Smart TV',
        headline: 'Sony Bravia XR, OLED, 4K HDR & Google TV Repair',
        technologies: ['Cognitive Processor XR', 'Triluminos Pro Display', 'Acoustic Surface Audio+', 'XR Motion Clarity', 'X-Protection PRO'],
        commonIssues: [
          'Red standby LED blinking 6 times (Backlight LED strip or inverter failure)',
          'Red standby LED blinking 5 times (T-Con board or LCD panel fault)',
          'Red standby LED blinking 4 times (Power supply board LD fail)',
          'Sound audible but display panel remains pitch dark',
          'Ghosting, vertical colored lines, or double image on screen',
          'TV restarts repeatedly on the Sony Bravia logo loop',
        ],
        errorCodes: [
          { code: '6 Blinks', meaning: 'Backlight LED driver failure or open LED strip' },
          { code: '5 Blinks', meaning: 'T-Con board timing error or LCD panel communication' },
          { code: '4 Blinks', meaning: 'Power supply board overload or backlight inverter power drop' },
          { code: '2 Blinks', meaning: 'Main motherboard DC-DC regulator failure' },
        ],
      },
    ],
  },
  {
    id: 'mi',
    name: 'Mi',
    slug: 'mi-service',
    logoUrl: '/images/brands/mi.svg',
    color: '#FF6700',
    accentColor: '#CC5200',
    textColor: 'text-orange-700',
    bgLight: 'bg-orange-50/70',
    borderLight: 'border-orange-200',
    tagline: 'Innovation for Everyone — PatchWall Smart TV Care',
    description:
      'Prompt doorstep repair service for Mi TV 4A, 4X, 5X, Xiaomi OLED Vision, and X Series 4K Google TVs in Coimbatore with genuine replacement panels, motherboards, and power supplies.',
    founded: '2010',
    origin: 'Global / Multi-National',
    specialty: 'PatchWall OS, Vivid Picture Engine, Dolby Vision, PatchWall+, Bluetooth Remote',
    popularAppliances: [
      {
        serviceSlug: 'tv-service',
        applianceName: 'Smart TV',
        headline: 'Mi TV 4A, 4X, 5X & Xiaomi X Series 4K Smart TV Repair',
        technologies: ['Vivid Picture Engine', 'PatchWall 4K Interface', 'Dolby Vision & Atmos', '64-bit Quad-Core Processor', 'PatchWall Integration'],
        commonIssues: [
          'Sound coming from speakers but display pitch dark (Backlight failure)',
          'TV stuck indefinitely on "Mi" boot logo',
          'Horizontal black lines or flickering picture on display',
          'No power / Standby light off after electricity fluctuation',
          'Bluetooth voice remote not pairing or disconnected',
          'Wi-Fi / YouTube app buffering or crashing to home screen',
        ],
        errorCodes: [
          { code: 'Mi Boot Loop', meaning: 'eMMC flash memory corruption or firmware update failure' },
          { code: 'Status Blink 1', meaning: 'Main power supply switching regulator fault' },
          { code: 'Status Blink 5', meaning: 'Panel LVDS cable loose or T-Con communication error' },
        ],
      },
    ],
  },
  {
    id: 'daikin',
    name: 'Daikin',
    slug: 'daikin-service',
    logoUrl: '/images/brands/daikin.svg',
    color: '#0097E2',
    accentColor: '#006699',
    textColor: 'text-sky-700',
    bgLight: 'bg-sky-50/70',
    borderLight: 'border-sky-200',
    tagline: 'Perfecting the Air — Japanese Inverter Excellence',
    description:
      'Coimbatore’s specialized repair experts for Daikin Inverter, Standard Plus, Dual-Flap, Hot & Cold, and Streamer Discharge Split ACs using authentic Daikin spare parts and copper coils.',
    founded: '1924',
    origin: 'Japan',
    specialty: 'Neo Swing Inverter Compressor, Coanda Airflow, Streamer Discharge, Dew Clean',
    popularAppliances: [
      {
        serviceSlug: 'ac-service',
        applianceName: 'Air Conditioner',
        headline: 'Daikin Inverter Split AC, Dual Flap & Cassette AC Service',
        technologies: ['Neo Swing Inverter Compressor', 'Coanda Airflow Technology', 'Dew Clean Technology', 'PM2.5 Air Filter', 'Econo Mode & Stabilizer Free'],
        commonIssues: [
          'U4 error: Communication error between indoor and outdoor unit',
          'A6 error: Indoor fan motor locked or PCB feedback absent',
          'L5 error: Inverter compressor instantaneous overcurrent protection',
          'Water leaking from front louvers or drain trough blockage',
          'Compressor outdoor fan running but no chilled air produced',
          'Refrigerant gas top-up and flared joint leak sealing',
        ],
        errorCodes: [
          { code: 'U4', meaning: 'Transmission error between indoor unit and outdoor unit' },
          { code: 'A6', meaning: 'Indoor fan motor fault or harness connector loose' },
          { code: 'L5', meaning: 'Inverter compressor instantaneous overcurrent / IPM trip' },
          { code: 'E7', meaning: 'Outdoor fan motor failure or fan blade obstructed' },
          { code: 'C4 / C9', meaning: 'Liquid pipe / air thermistor open or short circuit' },
        ],
      },
    ],
  },
  {
    id: 'o-general',
    name: 'O-General',
    slug: 'o-general-service',
    logoUrl: '/images/brands/o-general.svg',
    color: '#231F20',
    accentColor: '#ED1C24',
    textColor: 'text-neutral-900',
    bgLight: 'bg-neutral-100/80',
    borderLight: 'border-neutral-300',
    tagline: 'Extreme Cooling Performance — Built for 55°C Indian Summers',
    description:
      'Premier doorstep service for O-General Hyper Tropical Inverter, ASGG, CPTB, and Wall Mounted Heavy Duty Split ACs in Coimbatore with authentic replacement parts and 3-month service warranty.',
    founded: '1936',
    origin: 'Japan',
    specialty: 'Hyper Tropical Rotary Compressor, V-PAM Inverter Technology, Coanda Airflow, High Ambient Cooling',
    popularAppliances: [
      {
        serviceSlug: 'ac-service',
        applianceName: 'Air Conditioner',
        headline: 'O-General Hyper Tropical, Inverter & Heavy Duty Split AC Repair',
        technologies: ['Hyper Tropical Rotary Compressor', 'V-PAM Inverter Control', 'High Ambient 55°C Cooling', 'Large Cross-Flow Fan', 'Double Swing Automatic Louvers'],
        commonIssues: [
          'Operation / Timer lamp blinking sequences indicating fault code',
          'Cooling airflow weak or warm air blowing during afternoon heat peak',
          'Indoor unit water condensation spilling behind indoor casing',
          'Refrigerant R32 / R410A gas leak detection and recharge',
          'Outdoor fan motor capacitor failure or compressor thermal cutout',
          'Remote controller unresponsive or temperature locked',
        ],
        errorCodes: [
          { code: 'Operation 2 / Timer 2', meaning: 'Indoor unit room thermistor error' },
          { code: 'Operation 2 / Timer 3', meaning: 'Indoor heat exchanger pipe temperature sensor fault' },
          { code: 'Operation 3 / Timer 2', meaning: 'Main PCB microcontroller communication error' },
          { code: 'Operation 5 / Timer 7', meaning: 'Outdoor discharge pipe temperature abnormal / gas low' },
          { code: 'Operation 5 / Timer 8', meaning: 'Compressor IPM module temperature overheat protection' },
        ],
      },
    ],
  },
];

// Helper to look up a brand by id or name
export function getBrand(brandIdOrName: string): BrandInfo | undefined {
  const norm = brandIdOrName.toLowerCase().trim();
  return brands.find(
    (b) => b.id.toLowerCase() === norm || b.name.toLowerCase() === norm || b.slug.toLowerCase() === norm
  );
}

// Generate URL slug for brand-appliance combinations (e.g. "samsung-washing-machine-service")
export function getBrandApplianceSlug(brandId: string, serviceSlug: string): string {
  const cleanBrand = brandId.toLowerCase().trim();
  // e.g. "samsung" + "washing-machine-service" -> "samsung-washing-machine-service"
  return `${cleanBrand}-${serviceSlug}`;
}

// Generate display title (e.g. "Samsung Washing Machine Service")
export function getBrandApplianceTitle(brandName: string, serviceTitle: string): string {
  return `${brandName} ${serviceTitle}`;
}
