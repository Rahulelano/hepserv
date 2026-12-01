import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wind,
  WashingMachine,
  Refrigerator,
  Microwave,
  Tv,
  Wrench,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Phone,
  MessageSquare,
  MapPin,
  X,
  ExternalLink,
  ChevronRight,
  ZoomIn,
  Camera,
  Layers,
  ArrowRight,
  PhoneCall,
  Play,
} from 'lucide-react';
import { contactInfo } from '@/data/services';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import RunningWording from '@/components/RunningWording';
import BrandLogo from '@/components/BrandLogo';
import CTASection from '@/components/CTASection';
import { fetchGalleryItems, getMediaUrl, BackendGalleryItem } from '@/lib/api';

type GalleryItem = {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  brandId?: string;
  brandName?: string;
  image: string;
  mediaType?: 'image' | 'video';
  description: string;
  repairHighlights: string[];
  location: string;
  turnaroundTime: string;
  warranty: string;
};

const galleryItems: GalleryItem[] = [
  // Air Conditioners
  {
    id: 'daikin-ac-service',
    title: 'Daikin Inverter Split AC Gas Recharge & Coil Overhaul',
    category: 'ac',
    categoryLabel: 'Air Conditioner',
    brandId: 'daikin',
    brandName: 'Daikin',
    image: '/images/appliances/daikin-ac.png',
    description: 'Complete high-pressure nitrogen leak test, vacuuming, and authentic R32 eco-friendly refrigerant recharge with cooling coil chemical foam wash.',
    repairHighlights: ['Nitrogen Pressure Leak Test', 'R32 Refrigerant Gas Top-Up', 'Deep Chemical Foam Wash', 'Current Draw Ampere Audit'],
    location: 'Gandhipuram, Coimbatore',
    turnaroundTime: '55 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'lg-ac-pcb-service',
    title: 'LG Dual Inverter Split AC Outdoor PCB & Compressor Tuning',
    category: 'ac',
    categoryLabel: 'Air Conditioner',
    brandId: 'lg',
    brandName: 'LG',
    image: '/images/appliances/lg-ac.png',
    description: 'Diagnosed and rectified CH05 communication error on inverter outdoor PCB board. Calibrated twin-rotary compressor motor sensor.',
    repairHighlights: ['CH05 Error Rectification', 'Inverter PCB Board Repair', 'Blower Bearing Lubrication', 'Anti-Rust Coating on Coils'],
    location: 'RS Puram, Coimbatore',
    turnaroundTime: '60 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'samsung-ac-service',
    title: 'Samsung WindFree AC Jet Cleaning & Sensor Calibration',
    category: 'ac',
    categoryLabel: 'Air Conditioner',
    brandId: 'samsung',
    brandName: 'Samsung',
    image: '/images/appliances/samsung-ac.png',
    description: 'Disassembled 23,000 micro-holes WindFree front panel for ultra-sonic cleansing. Replaced faulty room temperature thermistor probe.',
    repairHighlights: ['WindFree Panel Sonic Clean', 'Thermistor Probe Replacement', 'Drain Pipe Clearance', 'Remote Sensor Synchronisation'],
    location: 'Saibaba Colony, Coimbatore',
    turnaroundTime: '45 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'ogeneral-ac-service',
    title: 'O-General Heavy Duty Tropical AC Condenser Servicing',
    category: 'ac',
    categoryLabel: 'Air Conditioner',
    brandId: 'o-general',
    brandName: 'O-General',
    image: '/images/appliances/o-general-ac.png',
    description: 'High-ambient condenser cleaning and copper brazing leak rectification on an O-General heavy-duty 2.0-ton unit.',
    repairHighlights: ['Copper Brazing & Leak Seal', 'Condenser Fin Straightening', 'Compressor Capacitance Check', 'Vibration Dampener Mounts'],
    location: 'Peelamedu, Coimbatore',
    turnaroundTime: '70 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'whirlpool-ac-service',
    title: 'Whirlpool 3D Cool Inverter AC Blower Motor Repair',
    category: 'ac',
    categoryLabel: 'Air Conditioner',
    brandId: 'whirlpool',
    brandName: 'Whirlpool',
    image: '/images/appliances/whirlpool-ac.png',
    description: 'Eliminated loud whirring sound by replacing genuine brushless DC (BLDC) indoor blower motor and dynamic balancing.',
    repairHighlights: ['BLDC Blower Replacement', 'Vibration Elimination', 'Indoor Unit Deep Jet Cleaning', 'Refrigerant Pressure Audit'],
    location: 'Ramanathapuram, Coimbatore',
    turnaroundTime: '50 Mins',
    warranty: '90 Days Warranty',
  },

  // Washing Machines
  {
    id: 'bosch-washing-machine-service',
    title: 'Bosch Series 6 Front Load Drum Bearing & Shock Absorber Overhaul',
    category: 'washing-machine',
    categoryLabel: 'Washing Machine',
    brandId: 'bosch',
    brandName: 'Bosch',
    image: '/images/appliances/bosch-washing-machine.png',
    description: 'Eliminated high-speed spin cycle rattling noise by installing OEM Bosch sealed bearings, double-lip oil seals, and heavy-duty friction dampers.',
    repairHighlights: ['OEM Heavy-Duty Bearings', 'Friction Dampers Renewal', 'Tub Gasket Sterilisation', 'Balance Calibration Check'],
    location: 'Saravanampatti, Coimbatore',
    turnaroundTime: '60 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'ifb-washing-machine-service',
    title: 'IFB Senator Front Load Drain Pump & Door Interlock Replacement',
    category: 'washing-machine',
    categoryLabel: 'Washing Machine',
    brandId: 'ifb',
    brandName: 'IFB',
    image: '/images/appliances/ifb-washing-machine.png',
    description: 'Resolved E03 drain timeout error and stuck door mechanism using 100% genuine IFB magnetic drain motor pump and thermal door latch lock.',
    repairHighlights: ['E03 Error Permanent Fix', 'OEM IFB Magnetic Drain Pump', 'Safety Door Switch Renewal', 'Descaling & De-linting'],
    location: 'Singanallur, Coimbatore',
    turnaroundTime: '45 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'lg-washing-machine-service',
    title: 'LG AI Direct Drive Inverter Washing Machine Sensor Tune-Up',
    category: 'washing-machine',
    categoryLabel: 'Washing Machine',
    brandId: 'lg',
    brandName: 'LG',
    image: '/images/appliances/lg-washing-machine.png',
    description: 'Fixed LE (Motor Overload) error code by servicing the direct-drive hall sensor assembly and tightening rotor magnet stator bolts.',
    repairHighlights: ['Hall Effect Sensor Replacement', 'Direct Drive Stator Service', 'Smart Diagnosis Re-calibration', 'Water Level Pressure Test'],
    location: 'Vadavalli, Coimbatore',
    turnaroundTime: '50 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'samsung-washing-machine-service',
    title: 'Samsung EcoBubble Washing Machine Pulsator & Belt Calibration',
    category: 'washing-machine',
    categoryLabel: 'Washing Machine',
    brandId: 'samsung',
    brandName: 'Samsung',
    image: '/images/appliances/samsung-washing-machine.jpg',
    description: 'Restored vigorous washing motion by replacing worn center pulsator gear teeth and adjusting optical speed sensor.',
    repairHighlights: ['Center Pulsator Mechanism', 'Drive Belt Tensioning', 'EcoBubble Generator Flush', 'Tub Clean Sanitisation'],
    location: 'Kovaipudur, Coimbatore',
    turnaroundTime: '40 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'siemens-washing-machine-service',
    title: 'Siemens iQ700 Front Load Inverter Motor & PCB Diagnostics',
    category: 'washing-machine',
    categoryLabel: 'Washing Machine',
    brandId: 'siemens',
    brandName: 'Siemens',
    image: '/images/appliances/siemens-washing-machine.png',
    description: 'Precision component-level troubleshooting on the Siemens iQdrive power inverter circuit board. Full cycle operational test.',
    repairHighlights: ['Inverter IGBT Circuit Fix', 'Siemens OEM Water Inlet Valve', 'Anti-Vibration Side Wall Check', 'Full Diagnostic Cycle Test'],
    location: 'Race Course, Coimbatore',
    turnaroundTime: '75 Mins',
    warranty: '90 Days Warranty',
  },

  // Refrigerators
  {
    id: 'whirlpool-refrigerator-service',
    title: 'Whirlpool Intellifresh Frost-Free Refrigerator Defrost System Fix',
    category: 'refrigerator',
    categoryLabel: 'Refrigerator',
    brandId: 'whirlpool',
    brandName: 'Whirlpool',
    image: '/images/appliances/whirlpool-refrigerator.png',
    description: 'Diagnosed ice accumulation on the freezer coil preventing lower chamber airflow. Replaced bi-metal defrost thermostat and quartz heater.',
    repairHighlights: ['Bi-Metal Defrost Sensor', 'Evaporator Fan Motor Tune', 'Lower Vent Flap Calibration', 'Energy Consumption Check'],
    location: 'Town Hall, Coimbatore',
    turnaroundTime: '45 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'haier-refrigerator-service',
    title: 'Haier Bottom Mount Inverter Refrigerator Gas Top-Up & Relay Renewal',
    category: 'refrigerator',
    categoryLabel: 'Refrigerator',
    brandId: 'haier',
    brandName: 'Haier',
    image: '/images/appliances/haier-refrigerator.png',
    description: 'Resolved insufficient cooling issue by clearing micro-blockage in copper capillary line and recharging precise R600a eco-gas.',
    repairHighlights: ['Capillary Line Flushing', 'R600a Precision Gas Recharge', 'PTC Starter Relay Renewal', 'Door Gasket Magnet Seal Test'],
    location: 'Ukkadam, Coimbatore',
    turnaroundTime: '55 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'godrej-refrigerator-service',
    title: 'Godrej Eon Double Door Refrigerator Temperature Control Repair',
    category: 'refrigerator',
    categoryLabel: 'Refrigerator',
    brandId: 'godrej',
    brandName: 'Godrej',
    image: '/images/appliances/godrej-refrigerator.png',
    description: 'Replaced erratic mechanical thermostat controller and overhauled internal air circulation duct for balanced multi-zone cooling.',
    repairHighlights: ['OEM Thermostat Replacement', 'Air Circulation Channel Clean', 'Compressor Starting Capacitor', 'Deodorising Filter Service'],
    location: 'Thudiyalur, Coimbatore',
    turnaroundTime: '40 Mins',
    warranty: '90 Days Warranty',
  },

  // Microwave Ovens
  {
    id: 'ifb-microwave-service',
    title: 'IFB 30L Convection Microwave Magnetron & Capacitor Overhaul',
    category: 'microwave',
    categoryLabel: 'Microwave Oven',
    brandId: 'ifb',
    brandName: 'IFB',
    image: '/images/appliances/ifb-microwave.png',
    description: 'Rectified no-heat symptom by replacing high-voltage 2M219J magnetron tube, diode, and 0.95uF high-voltage capacitor.',
    repairHighlights: ['OEM Magnetron Tube Fitment', 'High-Voltage Diode Renewal', 'Mica Waveguide Sheet Change', 'RF Microwave Radiation Test'],
    location: 'Hopes College, Coimbatore',
    turnaroundTime: '45 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'samsung-microwave-service',
    title: 'Samsung Ceramic Grill Microwave Touch Membrane Panel Repair',
    category: 'microwave',
    categoryLabel: 'Microwave Oven',
    brandId: 'samsung',
    brandName: 'Samsung',
    image: '/images/appliances/samsung-microwave.png',
    description: 'Fixed non-responsive key buttons by replacing the micro-switch touch membrane key-sheet and turntable synchronous motor.',
    repairHighlights: ['Keypad Touch Membrane Repair', 'Turntable Synchronous Motor', 'Door Interlock Safety Switches', 'Ceramic Cavity Sanitisation'],
    location: 'Sundarapuram, Coimbatore',
    turnaroundTime: '40 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'lg-microwave-service',
    title: 'LG Charcoal Convection Oven Heating Element & Fan Servicing',
    category: 'microwave',
    categoryLabel: 'Microwave Oven',
    brandId: 'lg',
    brandName: 'LG',
    image: '/images/appliances/lg-microwave.jpg',
    description: 'Restored convection baking and grilling functionality by replacing burnt thermal fuse and calibrating convection hot air blower fan.',
    repairHighlights: ['Thermal Cutout Fuse Renewal', 'Convection Blower Fan Service', 'Quartz Grill Element Test', 'Safety Radiation Leak Check'],
    location: 'Ganapathy, Coimbatore',
    turnaroundTime: '50 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'bajaj-microwave-service',
    title: 'Bajaj Grill Microwave Oven Transformer & Safety Interlock Service',
    category: 'microwave',
    categoryLabel: 'Microwave Oven',
    brandId: 'bajaj',
    brandName: 'Bajaj',
    image: '/images/appliances/bajaj-microwave.jpg',
    description: 'Fixed buzzing sound and burning smell by rewiring high-voltage step-up transformer terminals and replacing microswitches.',
    repairHighlights: ['HV Transformer Terminal Wiring', 'Primary & Secondary Latch Switches', 'Mica Window Replacement', 'Wattage Output Verification'],
    location: 'Ondipudur, Coimbatore',
    turnaroundTime: '45 Mins',
    warranty: '90 Days Warranty',
  },

  // Smart TVs
  {
    id: 'sony-tv-service',
    title: 'Sony Bravia 55" 4K LED TV Backlight Array & Motherboard Repair',
    category: 'tv',
    categoryLabel: 'Smart TV',
    brandId: 'sony',
    brandName: 'Sony',
    image: '/images/appliances/sony-tv.png',
    description: 'Fixed black screen with normal sound issue by replacing all rows of genuine high-lumen aluminium LED backlight strips with uniform diffusion lens.',
    repairHighlights: ['Full LED Backlight Array Change', 'Power Supply Voltage Tuning', 'T-Con Ribbon Cable Cleaning', '4K Panel Display Calibration'],
    location: 'Kalapatti, Coimbatore',
    turnaroundTime: '60 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'mi-tv-service',
    title: 'Mi 4K Smart Android TV Power Supply Board & Software Flashing',
    category: 'tv',
    categoryLabel: 'Smart TV',
    brandId: 'mi',
    brandName: 'Mi TV',
    image: '/images/appliances/mi-tv.png',
    description: 'Rectified red standby light blinking issue by repairing faulty SMPS power capacitors and flashing official firmware update.',
    repairHighlights: ['SMPS Power Capacitor Renewal', 'Official Firmware Restored', 'HDMI & ARC Audio Tested', 'Motherboard Heat-sink Re-paste'],
    location: 'R.S. Puram, Coimbatore',
    turnaroundTime: '50 Mins',
    warranty: '90 Days Warranty',
  },
  {
    id: 'haier-tv-service',
    title: 'Haier Bezel-Less Google TV Audio IC & Display Diagnostics',
    category: 'tv',
    categoryLabel: 'Smart TV',
    brandId: 'haier',
    brandName: 'Haier',
    image: '/images/appliances/haier-tv.png',
    description: 'Repaired distorted sound output by replacing internal stereo dual speaker drivers and surface-mounted audio amplifier chip.',
    repairHighlights: ['Stereo Speaker Drivers Change', 'SMD Audio Amplifier IC Fix', 'Colour Gamma Curve Balance', 'Wi-Fi & Bluetooth Module Test'],
    location: 'Kuniyamuthur, Coimbatore',
    turnaroundTime: '45 Mins',
    warranty: '90 Days Warranty',
  },
];

type CategoryFilter = 'all' | 'ac' | 'washing-machine' | 'refrigerator' | 'microwave' | 'tv';

const categories: { id: CategoryFilter; label: string; icon: typeof Wind }[] = [
  { id: 'all', label: 'All Repairs', icon: Layers },
  { id: 'ac', label: 'AC Service', icon: Wind },
  { id: 'washing-machine', label: 'Washing Machine', icon: WashingMachine },
  { id: 'refrigerator', label: 'Refrigerator', icon: Refrigerator },
  { id: 'microwave', label: 'Microwave Oven', icon: Microwave },
  { id: 'tv', label: 'Smart TV', icon: Tv },
];

type GalleryPageProps = {
  navigate: (path: string) => void;
};

export default function GalleryPage({ navigate }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [activeModalItem, setActiveModalItem] = useState<GalleryItem | null>(null);
  const [backendItems, setBackendItems] = useState<BackendGalleryItem[]>([]);

  // Fetch live uploaded items from backend API via Axios
  useEffect(() => {
    fetchGalleryItems()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setBackendItems(data);
        }
      })
      .catch((err) => {
        console.log('Backend not reachable or empty, showing default gallery items:', err.message);
      });
  }, []);

  // Merge backend uploaded items with base items (backend items appear first)
  const allGalleryItems = useMemo(() => {
    const fromBackend: GalleryItem[] = backendItems.map((item) => ({
      id: item._id,
      title: item.title,
      category: item.category,
      categoryLabel: item.category.toUpperCase().replace('-', ' '),
      image: item.mediaUrl,
      mediaType: item.mediaType,
      description: item.description || 'Verified doorstep appliance servicing & repair in Coimbatore.',
      repairHighlights: ['Doorstep Verified Service', '100% Genuine Spare Parts', '3-Month Comprehensive Warranty'],
      location: item.location || 'Coimbatore',
      turnaroundTime: '45-60 Mins',
      warranty: '90 Days Warranty',
    }));

    return [...fromBackend, ...galleryItems];
  }, [backendItems]);

  // Extract unique brands for brand filter
  const brandList = useMemo(() => {
    const map = new Map<string, string>();
    allGalleryItems.forEach((item) => {
      if (item.brandId && item.brandName) {
        map.set(item.brandId, item.brandName);
      }
    });
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [allGalleryItems]);

  // Filtered gallery items
  const filteredItems = useMemo(() => {
    return allGalleryItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesBrand =
        selectedBrand === 'all' || item.brandId === selectedBrand;
      return matchesCategory && matchesBrand;
    });
  }, [allGalleryItems, selectedCategory, selectedBrand]);

  return (
    <div className="bg-white min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50/20 pt-10 pb-14 md:pt-16 md:pb-20 border-b border-slate-200">
        {/* Soft background ambient glow blobs */}
        <div className="absolute top-10 right-10 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#004fa0]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container-app relative z-10">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-500">
            <button
              onClick={() => navigate('/')}
              className="hover:text-[#fc6102] transition-colors font-medium"
            >
              Home
            </button>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-[#004fa0] font-semibold">Repair Gallery</span>
          </nav>

          <div className="max-w-3xl mx-auto text-center">
            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-[#fc6102] border border-[#fc6102]/30 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs"
            >
              <Camera className="w-3.5 h-3.5 text-[#fc6102]" />
              <span>Real Work & Doorstep Service Gallery</span>
            </motion.div>

            {/* Main Page Title with Sequential Running Motion Animation */}
            <RunningWording
              as="h1"
              animationType="flip-3d"
              delay={0.06}
              stagger={0.055}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-[#004fa0] tracking-tight mb-4 leading-tight"
            >
              Appliance Repair & Service Gallery
            </RunningWording>

            {/* Subtitle */}
            <RunningWording
              as="p"
              animationType="slide-up"
              delay={0.25}
              stagger={0.03}
              className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto"
            >
              Explore our real-world doorstep repairs, precision electronics diagnostics, and 100% genuine spare parts replacements across Coimbatore.
            </RunningWording>

            {/* Stats / Highlight Pills */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 text-xs font-bold text-slate-700"
            >
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>10,000+ Serviced</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-[#fc6102]" />
                <span>3-Month Warranty</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs">
                <Wrench className="w-4 h-4 text-[#004fa0]" />
                <span>100% Genuine Spares</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs">
                <Clock className="w-4 h-4 text-[#fc6102]" />
                <span>45-60 Min Arrival</span>
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FILTER CONTROLS BAR */}
      <section className="sticky top-[64px] md:top-[100px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs py-3.5 transition-all">
        <div className="container-app">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            {/* Category Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#fc6102] text-white shadow-md shadow-orange-500/25 scale-[1.02]'
                        : 'bg-slate-50 hover:bg-orange-50 text-slate-700 hover:text-[#fc6102] border border-slate-200/80'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Brand Filter Dropdown */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                Filter by Brand:
              </span>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#004fa0] focus:outline-none focus:border-[#fc6102] focus:ring-2 focus:ring-orange-500/20 cursor-pointer"
              >
                <option value="all">All Brands (13+)</option>
                {brandList.map((brand) => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GALLERY PHOTO GRID */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-app">
          {/* Section info header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-xs font-bold text-[#fc6102] uppercase tracking-wider">
                Showing {filteredItems.length} Verified Repairs
              </p>
              <h2 className="text-xl sm:text-2xl font-black text-[#004fa0] mt-0.5">
                {selectedCategory === 'all'
                  ? 'All Appliance Repairs & Servicing'
                  : categories.find((c) => c.id === selectedCategory)?.label}
              </h2>
            </div>

            {(selectedCategory !== 'all' || selectedBrand !== 'all') && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedBrand('all');
                }}
                className="text-xs font-bold text-[#fc6102] hover:underline"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Cards Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7"
          >
            <AnimatePresence>
              {filteredItems.map((item, index) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  onClick={() => setActiveModalItem(item)}
                  className="group relative rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#fc6102]/60 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
                >
                  {/* Photo or Video Container - Clean Media Alone */}
                  <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/70 flex items-center justify-center p-4">
                    {item.mediaType === 'video' ? (
                      <div className="relative w-full h-full flex items-center justify-center bg-black/90 rounded-2xl overflow-hidden">
                        <video
                          src={getMediaUrl(item.image)}
                          className="w-full h-full object-contain"
                          preload="metadata"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                          <span className="w-12 h-12 rounded-full bg-white/95 text-[#fc6102] flex items-center justify-center shadow-lg">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={getMediaUrl(item.image)}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-500"
                      />
                    )}
                  </div>

                  {/* Heading Alone */}
                  <div className="p-5 flex-1 flex items-center justify-center text-center">
                    <h3 className="text-base sm:text-lg font-bold text-[#004fa0] group-hover:text-[#fc6102] transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 4. WORKFLOW / QUALITY STANDARDS SECTION */}
      <section className="py-14 md:py-20 bg-slate-50 border-t border-b border-slate-200">
        <div className="container-app">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold text-[#fc6102] uppercase tracking-widest block mb-2">
              Our Workmanship Promise
            </span>
            <RunningWording
              as="h2"
              animationType="wave-drift"
              delay={0.08}
              stagger={0.06}
              className="text-2xl sm:text-3xl md:text-4xl font-black text-[#004fa0] tracking-tight"
            >
              How Every Repair in This Gallery Is Delivered
            </RunningWording>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl mx-auto">
              Behind every photo is a disciplined 4-step doorstep repair process ensuring 100% factory performance and extended appliance lifespan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Scientific Diagnostics',
                desc: 'Digital multimeters, insulation testers, and laser thermometers find the exact root fault without guesswork.',
                icon: Wrench,
              },
              {
                step: '02',
                title: 'Fixed Upfront Quote',
                desc: 'You receive an exact price breakdown before any screwdriver touches your appliance. No surprise add-ons.',
                icon: CheckCircle2,
              },
              {
                step: '03',
                title: '100% Genuine OEM Spares',
                desc: 'Sealed factory parts matched specifically to your brand model for maximum safety and performance.',
                icon: ShieldCheck,
              },
              {
                step: '04',
                title: 'Live Test & 90-Day Warranty',
                desc: '15-minute operational test in front of you, followed by an official 3-month doorstep warranty invoice.',
                icon: Sparkles,
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#fc6102]/60 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-11 h-11 rounded-xl bg-orange-50 text-[#fc6102] border border-orange-200 flex items-center justify-center font-bold">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-xl font-black text-[#004fa0]">
                        {card.step}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#004fa0] mb-2">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeModalItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-fade-in"
            onClick={() => setActiveModalItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]"
            >
              {/* Modal Top Bar */}
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-orange-50 text-[#fc6102] border border-orange-200 text-xs font-bold">
                    {activeModalItem.categoryLabel}
                  </span>
                  {activeModalItem.brandId && (
                    <div className="bg-white px-2 py-0.5 rounded border border-slate-200">
                      <BrandLogo brand={activeModalItem.brandId} className="h-4 w-auto" />
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setActiveModalItem(null)}
                  className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto p-6 space-y-5">
                {/* Media Container */}
                <div className="h-64 sm:h-80 w-full rounded-2xl bg-black border border-slate-200 overflow-hidden flex items-center justify-center relative">
                  {activeModalItem.mediaType === 'video' ? (
                    <video
                      src={getMediaUrl(activeModalItem.image)}
                      controls
                      autoPlay
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <img
                      src={getMediaUrl(activeModalItem.image)}
                      alt={activeModalItem.title}
                      className="h-full w-full object-contain p-4"
                    />
                  )}
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white text-xs font-medium flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#fc6102]" />
                      <span>{activeModalItem.location}</span>
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#004fa0] mb-2 leading-snug">
                    {activeModalItem.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {activeModalItem.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-4">
                    <p className="text-xs font-bold text-[#fc6102] uppercase tracking-wider mb-2.5">
                      Completed Work & Verified Procedures:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeModalItem.repairHighlights.map((hl, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Metadata Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-orange-50/60 p-3.5 rounded-xl border border-orange-200/60">
                    <div className="flex items-center gap-1.5 font-bold text-slate-700">
                      <Clock className="w-4 h-4 text-[#fc6102]" />
                      <span>Turnaround: {activeModalItem.turnaroundTime}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-bold text-emerald-700">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>{activeModalItem.warranty}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer CTAs */}
              <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={`tel:+91${contactInfo.phones[0]}`}
                  className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-white border border-slate-200 text-[#004fa0] hover:text-[#fc6102] hover:border-[#fc6102] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>Call Technician ({contactInfo.phones[0]})</span>
                </a>
                <a
                  href={getWhatsAppUrl(`Hello Hap Serv, I would like to book repair for: ${activeModalItem.title}. Please confirm technician availability at my doorstep.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Book This Service on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. CALL TO ACTION SECTION */}
      <CTASection
        navigate={navigate}
        title="Ready to Get Your Appliance Running Like New?"
        subtitle="Book doorstep repair across Coimbatore today. Our certified technicians arrive within 45 to 60 minutes with 100% genuine spare parts."
      />
    </div>
  );
}
