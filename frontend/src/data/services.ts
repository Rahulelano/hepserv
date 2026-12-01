import {
  Wind,
  WashingMachine,
  Microwave,
  Tv,
  Refrigerator,
  type LucideIcon,
} from 'lucide-react';

export type ServiceInfo = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  gradient: string;
  iconBg: string;
  features: string[];
  commonIssues: string[];
  brands: string[];
  process: { step: string; detail: string }[];
};

export const services: ServiceInfo[] = [
  {
    slug: 'ac-service',
    title: 'AC Service',
    shortTitle: 'AC Service',
    icon: Wind,
    tagline: 'Cool comfort restored fast',
    description:
      'Comprehensive air conditioner repair and maintenance for split, window, and inverter AC units. From gas refilling to deep cleaning, we keep your cooling efficient and your bills low.',
    gradient: 'from-blue-50/60 via-white to-slate-50',
    iconBg: 'bg-blue-50 text-[#004fa0] border border-blue-200',
    features: [
      'Split & Window AC Repair',
      'Gas Refilling & Recharging',
      'Deep Cleaning & Coil Service',
      'Cooling Performance Check',
      'Compressor Replacement',
      'Annual Maintenance Contracts',
    ],
    commonIssues: [
      'AC not cooling properly',
      'Water leakage from indoor unit',
      'Strange noises or vibrations',
      'Bad odour when AC is on',
      'Remote or display not working',
      'High electricity consumption',
    ],
    brands: ['Samsung', 'LG', 'Daikin', 'Whirlpool', 'Godrej', 'O-General'],
    process: [
      { step: 'Inspection', detail: 'Full diagnostic of the unit to identify the root cause.' },
      { step: 'Quote', detail: 'Transparent pricing shared before any work begins.' },
      { step: 'Repair', detail: 'Genuine parts and skilled technicians fix the issue.' },
      { step: 'Test', detail: 'Performance verified before we leave your home.' },
    ],
  },
  {
    slug: 'washing-machine-service',
    title: 'Washing Machine Service',
    shortTitle: 'Washing Machine',
    icon: WashingMachine,
    tagline: 'Clean clothes, zero hassle',
    description:
      'Expert repair for top-load, front-load, semi-automatic, and fully automatic washing machines. We fix spinning, draining, and motor problems so your laundry never stops.',
    gradient: 'from-orange-50/60 via-white to-slate-50',
    iconBg: 'bg-orange-50 text-[#fc6102] border border-orange-200',
    features: [
      'Top-Load & Front-Load Repair',
      'Motor & Drum Replacement',
      'Drainage & Spin Cycle Fix',
      'Door & Lock Repair',
      'Control Panel Service',
      'Vibration & Noise Reduction',
    ],
    commonIssues: [
      'Drum not spinning',
      'Water not draining',
      'Machine shaking violently',
      'Door not locking or opening',
      'Buttons or display not responding',
      'Clothes not cleaning properly',
    ],
    brands: ['IFB', 'LG', 'Samsung', 'Bosch', 'Siemens', 'Godrej'],
    process: [
      { step: 'Diagnosis', detail: 'We check the motor, drum, sensors, and water flow.' },
      { step: 'Estimate', detail: 'Upfront cost with no hidden charges.' },
      { step: 'Repair', detail: 'Genuine spare parts fitted by trained technicians.' },
      { step: 'Verify', detail: 'Test wash cycle run to confirm everything works.' },
    ],
  },
  {
    slug: 'microwave-oven-service',
    title: 'Microwave Oven Service',
    shortTitle: 'Microwave Oven',
    icon: Microwave,
    tagline: 'Quick heat, quick fix',
    description:
      'Reliable microwave oven repair for solo, grill, and convection models. We handle heating failure, spark issues, and magnetron problems with genuine parts and safety-first service.',
    gradient: 'from-orange-50/60 via-white to-slate-50',
    iconBg: 'bg-orange-50 text-[#fc6102] border border-orange-200',
    features: [
      'Solo, Grill & Convection Repair',
      'Magnetron Replacement',
      'Heating Element Service',
      'Door Switch & Latch Fix',
      'Control Board Repair',
      'Turntable Motor Service',
    ],
    commonIssues: [
      'Microwave not heating',
      'Sparks or arcing inside',
      'Turntable not rotating',
      'Door not closing properly',
      'Buttons or touchpad not working',
      'Unusual buzzing sound',
    ],
    brands: ['Samsung', 'LG', 'IFB', 'Siemens', 'Bajaj', 'Haier', 'Godrej'],
    process: [
      { step: 'Inspect', detail: 'Safety check and fault identification of the unit.' },
      { step: 'Estimate', detail: 'Clear quote for parts and labour.' },
      { step: 'Repair', detail: 'Genuine brand parts and certified repair work.' },
      { step: 'Safety Test', detail: 'Leakage and heating test for safe operation.' },
    ],
  },
  {
    slug: 'tv-service',
    title: 'TV (LCD, LED) Service',
    shortTitle: 'TV (LCD/LED)',
    icon: Tv,
    tagline: 'Bring your screen back to life',
    description:
      'Professional LCD, LED, and Smart TV repair for all major brands. We fix display issues, sound problems, and power faults so you can enjoy your entertainment without interruption.',
    gradient: 'from-blue-50/60 via-white to-slate-50',
    iconBg: 'bg-blue-50 text-[#004fa0] border border-blue-200',
    features: [
      'LCD, LED & Smart TV Repair',
      'Screen & Panel Replacement',
      'Sound & Audio Board Service',
      'Power Supply Board Repair',
      'HDMI & Port Fix',
      'Software & Firmware Update',
    ],
    commonIssues: [
      'No display or blank screen',
      'Horizontal or vertical lines on screen',
      'No sound from speakers',
      'TV not turning on',
      'Remote not working',
      'Cracked or damaged panel',
    ],
    brands: ['Samsung', 'LG', 'Sony', 'Haier', 'Mi'],
    process: [
      { step: 'Diagnose', detail: 'Display, sound, and power board testing.' },
      { step: 'Quote', detail: 'Honest assessment of repair vs. replacement cost.' },
      { step: 'Repair', detail: 'Genuine panels and boards from verified brand sources.' },
      { step: 'Calibrate', detail: 'Picture and sound tuned for best performance.' },
    ],
  },
  {
    slug: 'refrigerator-service',
    title: 'Refrigerator Service',
    shortTitle: 'Refrigerator',
    icon: Refrigerator,
    tagline: 'Keep your food fresh',
    description:
      'Complete refrigerator repair for single-door, double-door, and side-by-side models. We fix cooling problems, gas leaks, and compressor issues to keep your food fresh and safe.',
    gradient: 'from-blue-50/60 via-white to-slate-50',
    iconBg: 'bg-blue-50 text-[#004fa0] border border-blue-200',
    features: [
      'Single, Double & Side-by-Side Repair',
      'Compressor & Gas Refilling',
      'Cooling & Freezer Fix',
      'Thermostat & Sensor Service',
      'Defrost Timer Repair',
      'Door & Gasket Replacement',
    ],
    commonIssues: [
      'Fridge not cooling',
      'Freezer over freezing',
      'Water leakage at the base',
      'Compressor making loud noise',
      'Frost build-up in freezer',
      'Light or fan not working',
    ],
    brands: ['Samsung', 'LG', 'Whirlpool', 'Haier', 'Godrej'],
    process: [
      { step: 'Assess', detail: 'Full cooling and electrical system check.' },
      { step: 'Quote', detail: 'Transparent estimate for repair work.' },
      { step: 'Repair', detail: 'Genuine compressors and parts installed.' },
      { step: 'Monitor', detail: 'Cooling performance verified over time.' },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceInfo | undefined {
  return services.find((s) => s.slug === slug);
}

export const contactInfo = {
  phones: ['9944817412', '9943893668'],
  emails: ['hapserv@gmail.com', 'info@homeapplianceservice.co.in'],
  serviceAreas: ['Coimbatore', 'Pollachi', 'Mettupalayam'],
  addresses: [
    {
      label: 'Branch 1',
      lines: [
        '137 Kandasamy Gounder St',
        'V.C.K.N Layout, Sivanatha Colony',
        'Coimbatore 641012',
      ],
    },
    {
      label: 'Branch 2',
      lines: [
        '3C Ganapati Layout, KK Puthur',
        'Sai Baba Colony',
        'Coimbatore 641038',
      ],
    },
  ],
};
