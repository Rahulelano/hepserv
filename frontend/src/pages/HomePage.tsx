import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  Clock,
  Wrench,
  Star,
  MapPin,
  CheckCircle2,
  Settings,
  CircleDollarSign,
  UsersRound,
  Wind,
  WashingMachine,
  Microwave,
  Tv,
  Refrigerator,
  Check,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { services, contactInfo } from '@/data/services';
import SectionHeading from '@/components/SectionHeading';
import RunningWording from '@/components/RunningWording';
import CTASection from '@/components/CTASection';
import BrandLogo from '@/components/BrandLogo';
import { getWhatsAppUrl } from '@/lib/whatsapp';

type HomePageProps = {
  navigate: (path: string) => void;
};

const allBrands = [...new Set(services.flatMap((service) => service.brands))];

const heroAppliances = [
  {
    id: 'ac',
    title: 'AC Service',
    slug: 'ac-service',
    icon: Wind,
    badge: 'Cooling Specialist',
    stat: '45-Min Doorstep',
    rating: '4.9/5',
    colorText: 'text-[#004fa0]',
    colorBg: 'bg-blue-50',
    colorBorder: 'border-blue-200',
    colorBadge: 'bg-[#004fa0] text-white font-bold',
    features: ['Gas Refilling', 'Deep Jet Wash', 'Compressor Fix', 'Cooling Check'],
  },
  {
    id: 'washing-machine',
    title: 'Washing Machine',
    slug: 'washing-machine-service',
    icon: WashingMachine,
    badge: 'Laundry Expert',
    stat: 'Same-Day Fix',
    rating: '4.9/5',
    colorText: 'text-[#fc6102]',
    colorBg: 'bg-orange-50',
    colorBorder: 'border-orange-200',
    colorBadge: 'bg-[#fc6102] text-white font-bold',
    features: ['Drum Spin Issue', 'Water Drainage', 'Motor Repair', 'Zero Vibration'],
  },
  {
    id: 'refrigerator',
    title: 'Refrigerator',
    slug: 'refrigerator-service',
    icon: Refrigerator,
    badge: 'Freshness Guard',
    stat: 'Instant Cooling',
    rating: '4.9/5',
    colorText: 'text-[#004fa0]',
    colorBg: 'bg-blue-50',
    colorBorder: 'border-blue-200',
    colorBadge: 'bg-[#004fa0] text-white font-bold',
    features: ['Cooling Restoration', 'Thermostat Service', 'Gas Leak Fix', 'Compressor Check'],
  },
  {
    id: 'tv',
    title: 'TV (LCD/LED)',
    slug: 'tv-service',
    icon: Tv,
    badge: 'Display Specialist',
    stat: 'Original Panels',
    rating: '4.8/5',
    colorText: 'text-[#004fa0]',
    colorBg: 'bg-blue-50',
    colorBorder: 'border-blue-200',
    colorBadge: 'bg-[#004fa0] text-white font-bold',
    features: ['Display Lines Fix', 'Power Board Repair', 'Backlight Service', 'Audio Board Fix'],
  },
  {
    id: 'microwave',
    title: 'Microwave Oven',
    slug: 'microwave-oven-service',
    icon: Microwave,
    badge: 'Kitchen Care',
    stat: 'Certified Spares',
    rating: '4.8/5',
    colorText: 'text-[#fc6102]',
    colorBg: 'bg-orange-50',
    colorBorder: 'border-orange-200',
    colorBadge: 'bg-[#fc6102] text-white font-bold',
    features: ['No Heating Fix', 'Sparking Inside', 'Turntable Motor', 'Magnetron Test'],
  },
];

const applianceImagesData: Record<
  string,
  {
    src: string;
    badgeLeft: string;
    badgeRight: string;
    glowColor: string;
    badgeRightBg: string;
    tag1: string;
    tag2: string;
  }
> = {
  ac: {
    src: '/images/appliances/ac.jpg',
    badgeLeft: 'INVERTER AC',
    badgeRight: '18°C',
    glowColor: 'bg-blue-500/10',
    badgeRightBg: 'bg-[#004fa0] text-white',
    tag1: 'Pure Cool Air',
    tag2: '❄️ 100% Gas Refill',
  },
  'washing-machine': {
    src: '/images/appliances/washing-machine.jpg',
    badgeLeft: 'FRONT LOAD',
    badgeRight: '00:45',
    glowColor: 'bg-orange-500/10',
    badgeRightBg: 'bg-[#fc6102] text-white',
    tag1: '🫧 Gentle Spin',
    tag2: '⚡ Zero Vibration',
  },
  refrigerator: {
    src: '/images/appliances/refrigerator.jpg',
    badgeLeft: 'FROST FREE',
    badgeRight: '-18°C / 4°C',
    glowColor: 'bg-blue-500/10',
    badgeRightBg: 'bg-[#004fa0] text-white',
    tag1: '❄️ Rapid Cooling',
    tag2: '🛡️ Compressor Spares',
  },
  tv: {
    src: '/images/appliances/tv.jpg',
    badgeLeft: '4K ULTRA HD',
    badgeRight: 'OLED HDR',
    glowColor: 'bg-blue-500/10',
    badgeRightBg: 'bg-[#004fa0] text-white',
    tag1: '📺 Panel Replacement',
    tag2: '🔊 Sound Board Fix',
  },
  microwave: {
    src: '/images/appliances/microwave.jpg',
    badgeLeft: 'GRILL & CONVECTION',
    badgeRight: '01:30',
    glowColor: 'bg-orange-500/10',
    badgeRightBg: 'bg-[#fc6102] text-white',
    tag1: '🔥 Heating Restored',
    tag2: '🛡️ Magnetron Fix',
  },
};

const serviceApplianceImages: Record<string, string> = {
  'ac-service': '/images/appliances/ac.jpg',
  'washing-machine-service': '/images/appliances/washing-machine.jpg',
  'refrigerator-service': '/images/appliances/refrigerator.jpg',
  'tv-service': '/images/appliances/tv.jpg',
  'microwave-oven-service': '/images/appliances/microwave.jpg',
};

function ApplianceGraphic({ type }: { type: string }) {
  const data = applianceImagesData[type] || applianceImagesData.ac;

  return (
    <div className="relative w-full flex flex-col items-center justify-center">
      {/* Ambient Pulsing Glow matching appliance theme */}
      <div className={`absolute inset-0 ${data.glowColor} rounded-full blur-2xl animate-pulse-glow pointer-events-none`} />

      {/* Main High-Definition Framed Appliance Card */}
      <div className="relative z-10 w-full h-52 sm:h-64 rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-100 group">
        <img
          src={data.src}
          alt={data.badgeLeft}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out select-none"
          loading="eager"
        />

        {/* Subtle Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />

        {/* Top Status Header Bar inside the card */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/20 text-white shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[10px] font-bold tracking-wider uppercase">
              {data.badgeLeft}
            </span>
          </div>
          <span className={`px-2 py-0.5 rounded-md font-mono text-[11px] font-bold shadow-xs backdrop-blur-sm ${data.badgeRightBg}`}>
            {data.badgeRight}
          </span>
        </div>

        {/* Bottom Card Brand Watermark */}
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-white/90 z-10 pointer-events-none">
          <span className="text-[9px] font-bold tracking-widest uppercase drop-shadow-md flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#fc6102]" />
            HAP SERV APPLIANCE CARE
          </span>
          <span className="text-[8px] bg-white/20 backdrop-blur-md px-1.5 py-0.5 rounded font-semibold text-white/95">
            GENUINE SPARES
          </span>
        </div>
      </div>

      {/* Floating Micro Feature Chips below the image */}
      <div className="relative z-20 flex gap-2 sm:gap-3 mt-3">
        <span className="animate-float text-xs font-semibold flex items-center gap-1 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-md border border-slate-200 text-[#004fa0]">
          {type === 'ac' && <Wind className="w-3.5 h-3.5 text-[#004fa0]" />}
          {type === 'washing-machine' && <WashingMachine className="w-3.5 h-3.5 text-[#fc6102]" />}
          {data.tag1}
        </span>
        <span className="animate-float-reverse text-xs font-semibold flex items-center gap-1 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-md border border-slate-200 text-[#004fa0]">
          {data.tag2}
        </span>
      </div>
    </div>
  );
}

// 4 Distinct Organic Reference Shapes
const organicCardShapes = [
  '50% 50% 50% 50% / 60% 60% 40% 40%',
  '38% 62% 63% 37% / 41% 44% 56% 59%',
  '64% 36% 46% 54% / 48% 52% 48% 52%',
  '40% 60% 55% 45% / 62% 38% 62% 38%',
  '52% 48% 44% 56% / 46% 54% 46% 54%',
];

const organicCardHoverShapes = [
  '52% 48% 48% 52% / 62% 58% 42% 38%',
  '42% 58% 60% 40% / 45% 48% 52% 55%',
  '60% 40% 50% 50% / 52% 48% 52% 48%',
  '44% 56% 52% 48% / 58% 42% 58% 42%',
  '48% 52% 48% 52% / 50% 50% 50% 50%',
];

export default function HomePage({ navigate }: HomePageProps) {
  const servicesSectionRef = useRef<HTMLElement>(null);
  const isServicesSectionInView = useInView(servicesSectionRef, {
    once: false,
    amount: 0.2,
  });
  const [hoveredServiceCard, setHoveredServiceCard] = useState<string | null>(null);

  const mosaicSectionRef = useRef<HTMLDivElement>(null);
  const isMosaicInView = useInView(mosaicSectionRef, {
    once: false,
    amount: 0.25,
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [activeStat, setActiveStat] = useState<number | null>(null);
  const [activePromise, setActivePromise] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'cooling' | 'cleaning' | 'entertainment' | 'cooking'>('all');
  const [selectedBrand, setSelectedBrand] = useState('LG');
  const [activeWhy, setActiveWhy] = useState(0);
  const [activeBranch, setActiveBranch] = useState(0);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % heroAppliances.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered]);

  const currentAppliance = heroAppliances[activeIdx];

  const filteredServices = services.filter((s) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'cooling') return s.slug === 'ac-service' || s.slug === 'refrigerator-service';
    if (selectedCategory === 'cleaning') return s.slug === 'washing-machine-service';
    if (selectedCategory === 'entertainment') return s.slug === 'tv-service';
    if (selectedCategory === 'cooking') return s.slug === 'microwave-oven-service';
    return true;
  });

  const [carouselIndex, setCarouselIndex] = useState(0);
  const [itemsVisible, setItemsVisible] = useState(3);
  const [isServiceCarouselHovered, setIsServiceCarouselHovered] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsVisible(1);
      } else if (window.innerWidth < 1024) {
        setItemsVisible(2);
      } else {
        setItemsVisible(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, filteredServices.length - itemsVisible);

  useEffect(() => {
    if (carouselIndex > maxIndex) {
      setCarouselIndex(maxIndex);
    }
  }, [itemsVisible, filteredServices.length, maxIndex, carouselIndex]);

  useEffect(() => {
    if (isServiceCarouselHovered || maxIndex <= 0) return;
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [isServiceCarouselHovered, maxIndex]);

  const nextSlide = () => {
    setCarouselIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCarouselIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && maxIndex > 0) {
      nextSlide();
    } else if (isRightSwipe && maxIndex > 0) {
      prevSlide();
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <>
      {/* 1. HERO SECTION - Crisp White Theme with Exact Brand Colors */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/70 to-white pt-8 pb-14 md:pt-16 md:pb-24 border-b border-slate-200">
        {/* Subtle ambient lighting */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container-app relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 text-center lg:text-left"
            >
              {/* Trust Rating Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold mb-6 shadow-xs hover:border-[#fc6102]/50 hover:scale-105 transition-all cursor-default">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#fc6102] text-[#fc6102]" />
                  <Star className="w-3.5 h-3.5 fill-[#fc6102] text-[#fc6102]" />
                  <Star className="w-3.5 h-3.5 fill-[#fc6102] text-[#fc6102]" />
                  <Star className="w-3.5 h-3.5 fill-[#fc6102] text-[#fc6102]" />
                  <Star className="w-3.5 h-3.5 fill-[#fc6102] text-[#fc6102]" />
                </span>
                <span>Trusted by 13,000+ homes in Coimbatore</span>
              </div>

              {/* Main Heading with Running Motion Animation */}
              <RunningWording
                as="h1"
                animationType="slide-up"
                delay={0.08}
                stagger={0.065}
                className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black text-[#004fa0] text-balance leading-[1.15] mb-6 drop-shadow-xs"
              >
                Home Appliance Repair
                <span className="block text-[#fc6102] mt-1">
                  Made Simple
                </span>
              </RunningWording>

              {/* Description with Running Motion Animation */}
              <RunningWording
                as="p"
                animationType="slide-right"
                delay={0.35}
                stagger={0.035}
                className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8 font-normal"
              >
                Expert repair for AC, Washing Machine, Microwave Oven, TV, and Refrigerator —
                fast, affordable, and at your doorstep across Coimbatore.
              </RunningWording>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href={`tel:+91${contactInfo.phones[0]}`}
                  className="flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#fc6102] hover:bg-[#e05500] text-white font-bold transition-all hover:scale-105 shadow-xl shadow-orange-500/25 w-full sm:w-auto justify-center group"
                >
                  <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span>Call {contactInfo.phones[0]}</span>
                </a>
                <a
                  href={getWhatsAppUrl('Hello Hap Serv, I would like to book a doorstep service.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#004fa0] hover:bg-[#003d7c] text-white font-bold transition-all hover:scale-105 shadow-lg shadow-blue-950/20 w-full sm:w-auto justify-center group"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-[#fc6102]" />
                </a>
              </div>

              {/* Trust Checkmarks */}
              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 font-medium">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600 stroke-[2.5]" /> Same-Day Doorstep Visit
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600 stroke-[2.5]" /> 90-Day Service Warranty
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600 stroke-[2.5]" /> 100% Genuine Spare Parts
                </span>
              </div>
            </motion.div>

            {/* Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Floating Top Badge */}
              <div className="absolute -top-5 -left-3 sm:-left-6 z-30 animate-float">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white shadow-xl border border-slate-200">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-orange-50 text-[#fc6102] font-bold text-xs border border-orange-200">
                    ⭐ 4.9
                  </span>
                  <div className="text-left">
                    <p className="text-[11px] font-bold text-[#004fa0] leading-tight">Top Rated Team</p>
                    <p className="text-[9px] text-slate-500">13,000+ Happy Homes</p>
                  </div>
                </div>
              </div>

              {/* Floating Right Badge */}
              <div className="absolute -bottom-5 -right-2 sm:-right-4 z-30 animate-float-reverse">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white shadow-xl border border-slate-200">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div className="text-left">
                    <p className="text-[11px] font-bold text-[#004fa0] leading-tight">90-Day Warranty</p>
                    <p className="text-[9px] text-slate-500">Genuine Spare Parts</p>
                  </div>
                </div>
              </div>

              {/* Showcase Container Card */}
              <div className="relative z-10 p-5 sm:p-7 rounded-3xl bg-white border border-slate-200 shadow-xl">
                {/* Header of Card */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className={`p-2 rounded-xl ${currentAppliance.colorBg} ${currentAppliance.colorText} border ${currentAppliance.colorBorder}`}>
                      <currentAppliance.icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-[#004fa0] text-base">{currentAppliance.title}</h3>
                      <p className="text-[11px] text-[#fc6102] font-semibold">{currentAppliance.badge}</p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${currentAppliance.colorBadge}`}>
                    {currentAppliance.stat}
                  </span>
                </div>

                {/* Animated Graphic Display */}
                <div className="py-2">
                  <ApplianceGraphic type={currentAppliance.id} />
                </div>

                {/* Key Issues Fixed */}
                <div className="mt-2 pt-3 border-t border-slate-100">
                  <p className="text-[11px] font-bold text-[#004fa0] uppercase tracking-wider mb-2">
                    Common Repairs Handled
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {currentAppliance.features.map((feat) => (
                      <span
                        key={feat}
                        className="text-xs text-slate-700 flex items-center gap-1.5 py-1 px-2 rounded-lg bg-slate-50 hover:bg-orange-50/50 transition-colors border border-slate-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#fc6102] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive Appliance Switcher Tabs */}
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
                    {heroAppliances.map((appliance, idx) => {
                      const Icon = appliance.icon;
                      const isActive = activeIdx === idx;
                      return (
                        <button
                          key={appliance.id}
                          onClick={() => setActiveIdx(idx)}
                          className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all duration-200 ${isActive
                            ? 'bg-[#004fa0] text-white shadow-md font-bold scale-105'
                            : 'text-slate-600 hover:text-[#fc6102]'
                            }`}
                          aria-label={appliance.title}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline text-[11px]">{appliance.title.split(' ')[0]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Link Button */}
                <button
                  onClick={() => navigate(`/${currentAppliance.slug}`)}
                  className="mt-3 w-full py-2.5 rounded-xl bg-[#fc6102] hover:bg-[#e05500] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all duration-200 shadow-md shadow-orange-500/25 group"
                >
                  <span>Explore {currentAppliance.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* RUNNING BRANDS MARQUEE */}
      <section className="relative py-6 bg-slate-50 border-b border-slate-200 overflow-hidden">
        {/* Soft edge gradient masks */}
        <div className="absolute top-0 bottom-0 left-0 w-20 sm:w-36 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-20 sm:w-36 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent z-10 pointer-events-none" />

        <div className="container-app mb-3 flex items-center justify-center text-center">
          <span className="text-[11px] sm:text-xs font-bold text-[#004fa0] uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#fc6102] animate-ping shrink-0" />
            Specialized Care & Doorstep Repair For All Leading Brands
          </span>
        </div>

        {/* Running Motion Marquee */}
        <div className="overflow-hidden flex items-center py-1">
          <div className="animate-marquee flex items-center gap-4 sm:gap-6">
            {[...allBrands, ...allBrands, ...allBrands, ...allBrands].map((brand, idx) => (
              <div
                key={`${brand}-${idx}`}
                className="flex items-center justify-center px-6 py-3 sm:px-8 sm:py-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#fc6102]/60 hover:shadow-md hover:scale-105 transition-all duration-300 shrink-0 cursor-pointer"
              >
                <BrandLogo
                  brand={brand}
                  className="h-6 sm:h-7 w-auto max-w-[105px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. TRUST BADGES / STATS SECTION (Hanging Cards) */}
      <section className="py-12 bg-white border-b border-slate-200 relative overflow-hidden">
        <div className="container-app relative">
          {/* Hanging Clothesline / Wire running across the top of cards */}
          <div className="hidden sm:block absolute top-3 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#004fa0]/30 to-transparent pointer-events-none z-0">
            {/* Hanging Wire Anchor Mounts at Edges */}
            <div className="absolute -left-2 -top-1 w-2.5 h-2.5 rounded-full bg-[#004fa0]" />
            <div className="absolute -right-2 -top-1 w-2.5 h-2.5 rounded-full bg-[#004fa0]" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-2">
            {[
              { icon: Wrench, value: '10+', label: 'Years Experience', detail: 'Serving Coimbatore since 2015' },
              { icon: CheckCircle2, value: '13,000+', label: 'Repairs Done', detail: 'Over 99% Satisfaction Rate' },
              { icon: Clock, value: 'Same Day', label: 'Doorstep Service', detail: 'Arrives within 45-60 minutes' },
              { icon: ShieldCheck, value: '100%', label: 'Genuine Parts', detail: 'Authentic parts guaranteed' },
            ].map((stat, i) => {
              const isSelected = activeStat === i;
              const hangingClass = [
                'animate-hanging-1',
                'animate-hanging-2',
                'animate-hanging-3',
                'animate-hanging-4',
              ][i % 4];

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex flex-col items-center"
                >
                  {/* Hanging Pendulum Swing Container */}
                  <div className={`w-full flex flex-col items-center ${hangingClass}`}>
                    {/* Hanging String/Thread from wire */}
                    <div className="w-[1.5px] h-6 sm:h-7 bg-gradient-to-b from-[#004fa0] via-slate-400 to-[#004fa0] relative z-20">
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border border-[#004fa0] bg-white" />
                    </div>

                    {/* Detailed Pinned Clip pinching the card */}
                    <div className="relative -mb-2.5 z-30 flex flex-col items-center pointer-events-none select-none">
                      {/* Upper clip spring loop */}
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-400 bg-gradient-to-b from-slate-100 to-slate-300 shadow-xs flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#004fa0]" />
                      </div>
                      {/* Metallic clamp body */}
                      <div className="w-6 sm:w-7 h-3.5 -mt-1 rounded-[3px] bg-gradient-to-b from-slate-200 via-slate-100 to-slate-300 border border-slate-400 shadow-sm flex items-center justify-center px-1">
                        <div className="w-full h-[1.5px] bg-[#004fa0]/60 rounded-full" />
                      </div>
                    </div>

                    {/* The Hanging Card */}
                    <div
                      onClick={() => setActiveStat(isSelected ? null : i)}
                      className={`w-full group p-5 pt-6 rounded-2xl border transition-all duration-300 text-center cursor-pointer select-none relative overflow-hidden ${isSelected
                        ? 'bg-white border-2 border-[#fc6102] shadow-xl shadow-orange-500/10 ring-2 ring-orange-200'
                        : 'bg-slate-50/80 border-slate-200 hover:border-[#fc6102]/60 hover:bg-white hover:shadow-lg'
                        }`}
                    >
                      <span className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-2.5 transition-all duration-300 ${isSelected
                        ? 'bg-[#fc6102] text-white scale-110 shadow-md shadow-orange-500/25'
                        : 'bg-orange-50 text-[#fc6102] border border-orange-200 group-hover:scale-110 group-hover:bg-[#fc6102] group-hover:text-white'
                        }`}>
                        <stat.icon className="w-5 h-5" />
                      </span>
                      <p className="text-2xl sm:text-3xl font-black text-[#fc6102] transition-colors">
                        {stat.value}
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-[#004fa0] mt-0.5">{stat.label}</p>

                      <div className="mt-2.5 pt-2 border-t border-slate-200 text-[11px] text-slate-500 font-medium flex items-center justify-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#fc6102]" />
                        <span>{stat.detail}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SERVICE PROMISE SECTION */}
      <section className="py-14 md:py-20 bg-slate-50 border-b border-slate-200">
        <div className="container-app">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
            {[
              {
                icon: Settings,
                title: '24/7 Service Support',
                description: 'We provide 24/7 service in and around Coimbatore. Make a call and get free from your tension. Our main goal is customer satisfaction.',
                chips: ['Emergency Dispatch', 'Instant Call Answer', 'All 365 Days'],
                action: 'Call Now',
                link: `tel:+91${contactInfo.phones[0]}`,
              },
              {
                icon: CircleDollarSign,
                title: 'Affordable Price',
                description: 'We guarantee service at the best price in Coimbatore. We also provide good discounts for our regular customers.',
                chips: ['Upfront Pricing', 'Zero Hidden Fees', 'Customer Discounts'],
                action: 'Quote on WhatsApp',
                link: getWhatsAppUrl('Hello Hap Serv, I would like to get a price quote for appliance repair.'),
              },
              {
                icon: UsersRound,
                title: 'Skilled Professionals',
                description: 'We have skilled professional technicians to serve your needs. Our main strength is over 10 years of experience and customer satisfaction.',
                chips: ['10+ Years Hands-on', 'Certified & Verified', '100% Guaranteed'],
                action: 'Book on WhatsApp',
                link: getWhatsAppUrl('Hello Hap Serv, I would like to book a skilled appliance technician.'),
              },
            ].map((item, i) => {
              const isActive = activePromise === i;
              return (
                <motion.a
                  key={item.title}
                  href={item.link}
                  target={item.link.startsWith('http') ? '_blank' : undefined}
                  rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  onMouseEnter={() => setActivePromise(i)}
                  initial={{
                    opacity: 0,
                    scale: 1.35,
                    x: i === 0 ? 140 : i === 2 ? -140 : 0,
                    y: i === 1 ? 50 : 30,
                    rotate: i === 0 ? 3.5 : i === 2 ? -3.5 : 0,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                    x: 0,
                    y: 0,
                    rotate: 0,
                  }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{
                    duration: 0.75,
                    delay: i * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    transformOrigin: i === 0 ? 'bottom right' : i === 2 ? 'bottom left' : 'center',
                  }}
                  whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2 } }}
                  className={`group p-6 sm:p-7 rounded-2xl border transition-all duration-300 relative flex flex-col justify-between cursor-pointer ${isActive
                    ? 'bg-white border-2 border-[#fc6102] shadow-xl shadow-orange-500/15 -translate-y-2'
                    : 'bg-white border-slate-200 hover:border-[#fc6102]/60 hover:shadow-lg hover:-translate-y-1'
                    }`}
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <span className={`flex items-center justify-center w-14 h-14 shrink-0 rounded-2xl shadow-xs transition-all duration-300 ${isActive
                        ? 'bg-[#fc6102] text-white scale-110 shadow-orange-500/30'
                        : 'bg-orange-50 text-[#fc6102] border border-orange-200 group-hover:scale-105'
                        }`}>
                        <item.icon className="w-7 h-7" strokeWidth={1.8} />
                      </span>
                      <h2 className="text-lg sm:text-xl font-bold text-[#004fa0] leading-tight group-hover:text-[#fc6102] transition-colors">
                        {item.title}
                      </h2>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {item.chips.map((chip) => (
                        <span
                          key={chip}
                          className={`text-xs px-2.5 py-1 rounded-full font-medium transition-colors ${isActive
                            ? 'bg-orange-50 text-[#fc6102] border border-orange-200'
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                            }`}
                        >
                          ✓ {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#fc6102] group-hover:underline flex items-center gap-1">
                      {item.action} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#fc6102]" />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES CAROUSEL - Pure White Canvas & Cards with Exact Blue & Orange */}
      <section ref={servicesSectionRef} className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="container-app relative">
          <SectionHeading
            eyebrow="Our Services"
            title="Appliance Repair Services"
            subtitle="From cooling to cleaning, we keep every essential home appliance running smoothly."
            animationType="slide-right"
            index={1}
          />

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8 max-w-2xl mx-auto">
            {[
              { id: 'all', label: 'All Services (5)' },
              { id: 'cooling', label: '❄️ Cooling (AC & Fridge)' },
              { id: 'cleaning', label: '🫧 Washing Machine' },
              { id: 'cooking', label: '🔥 Microwave Oven' },
              { id: 'entertainment', label: '📺 Smart TV' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${selectedCategory === cat.id
                  ? 'bg-[#fc6102] text-white shadow-md shadow-orange-500/25 scale-105'
                  : 'bg-slate-100 text-[#004fa0] hover:text-[#fc6102] hover:bg-orange-50/50 border border-slate-200'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Carousel Viewport & Controls Container */}
          <div
            className="relative"
            onMouseEnter={() => setIsServiceCarouselHovered(true)}
            onMouseLeave={() => setIsServiceCarouselHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {maxIndex > 0 && (
              <>
                <button
                  onClick={prevSlide}
                  className="hidden sm:flex absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white shadow-lg border border-slate-200 text-[#004fa0] hover:text-[#fc6102] hover:border-[#fc6102] hover:scale-110 items-center justify-center transition-all group"
                  aria-label="Previous services"
                >
                  <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                </button>
                <button
                  onClick={nextSlide}
                  className="hidden sm:flex absolute -right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white shadow-lg border border-slate-200 text-[#004fa0] hover:text-[#fc6102] hover:border-[#fc6102] hover:scale-110 items-center justify-center transition-all group"
                  aria-label="Next services"
                >
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </>
            )}

            {/* Carousel Slider Track */}
            <div className="overflow-hidden py-4 -mx-3">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${carouselIndex * (100 / itemsVisible)}%)`,
                }}
              >
                {filteredServices.map((service, idx) => {
                  const imageSrc =
                    serviceApplianceImages[service.slug] || '/images/appliances/ac.jpg';
                  const shapeIdx = idx % organicCardShapes.length;
                  const isCardHovered = hoveredServiceCard === service.slug;

                  return (
                    <div
                      key={service.slug}
                      className="shrink-0 px-3 flex"
                      style={{ width: `${100 / itemsVisible}%` }}
                    >
                      <div
                        onClick={() => navigate(`/${service.slug}`)}
                        onMouseEnter={() => setHoveredServiceCard(service.slug)}
                        onMouseLeave={() => setHoveredServiceCard(null)}
                        className="w-full group cursor-pointer flex flex-col items-center bg-white p-3 rounded-3xl border border-slate-200 hover:border-[#fc6102] shadow-sm hover:shadow-xl transition-all duration-300"
                      >
                        {/* Organic Shaped Appliance Image Container */}
                        <div
                          style={{
                            borderRadius: isServicesSectionInView
                              ? isCardHovered
                                ? organicCardHoverShapes[shapeIdx]
                                : organicCardShapes[shapeIdx]
                              : '24px',
                            transition: `border-radius 1.2s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 120}ms, transform 0.4s ease, box-shadow 0.4s ease, border-color 0.3s ease`,
                            transform: 'translateZ(0)',
                          }}
                          className="w-full h-72 sm:h-80 md:h-88 relative overflow-hidden bg-slate-100 border-2 border-slate-200 group-hover:border-[#fc6102] group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300 [isolation:isolate] shadow-sm"
                        >
                          <img
                            src={imageSrc}
                            alt={service.title}
                            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                          {/* Doorstep Badge */}
                          <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[11px] font-bold text-[#004fa0] bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-full shadow-md border border-slate-200 flex items-center gap-1.5 whitespace-nowrap z-10">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                            Doorstep Service
                          </span>
                        </div>

                        {/* Heading & Action with Exact Brand Blue & Orange */}
                        <div className="w-full pt-4 pb-1 px-1 flex items-center justify-between text-left">
                          <div>
                            <h3 className="text-base sm:text-lg font-extrabold text-[#004fa0] group-hover:text-[#fc6102] transition-colors leading-tight">
                              {service.title}
                            </h3>
                            <span className="text-xs text-[#fc6102] font-semibold flex items-center gap-1 mt-0.5 group-hover:underline">
                              Book Doorstep Visit
                            </span>
                          </div>
                          <span className="w-9 h-9 rounded-full bg-orange-50 group-hover:bg-[#fc6102] text-[#fc6102] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs group-hover:scale-110 shrink-0 ml-2 border border-orange-200">
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile Controls */}
            {maxIndex > 0 && (
              <div className="flex sm:hidden items-center justify-center gap-4 mt-4">
                <button
                  onClick={prevSlide}
                  className="w-10 h-10 rounded-full bg-white shadow-md border border-slate-200 text-[#004fa0] flex items-center justify-center hover:bg-slate-50 transition-colors"
                  aria-label="Previous services"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs font-semibold text-slate-600">
                  {carouselIndex + 1} / {filteredServices.length}
                </span>
                <button
                  onClick={nextSlide}
                  className="w-10 h-10 rounded-full bg-white shadow-md border border-slate-200 text-[#004fa0] flex items-center justify-center hover:bg-slate-50 transition-colors"
                  aria-label="Next services"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Dot Pagination Indicators */}
            {maxIndex > 0 && (
              <div className="flex items-center justify-center gap-2 mt-6">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCarouselIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${carouselIndex === idx
                      ? 'w-8 bg-[#fc6102] shadow-sm shadow-orange-500/30'
                      : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. BRANDS WE SERVICE */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
        <div className="container-app">
          <SectionHeading
            eyebrow="Brands We Service"
            title="Experienced With the Brands You Trust"
            subtitle="Our technicians repair leading appliance brands across ACs, washing machines, microwaves, TVs, and refrigerators."
            animationType="flip-3d"
            index={2}
          />

          {/* Interactive Clickable Brand Selector with Authentic HD Logos */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto mb-8">
            {allBrands.map((brand, idx) => {
              const isSelected = selectedBrand === brand;
              return (
                <motion.button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  animate={{
                    y: isSelected ? -4 : [0, -3.5, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.4, delay: idx * 0.04 },
                    scale: { duration: 0.4, delay: idx * 0.04 },
                    y: {
                      duration: 3 + (idx % 3) * 0.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.15,
                    },
                  }}
                  whileHover={{ scale: 1.12, y: -6, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.95 }}
                  className={`group relative overflow-hidden px-5 py-3 sm:px-6 sm:py-3.5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-center ${isSelected
                    ? 'bg-white border-2 border-[#fc6102] shadow-xl shadow-orange-500/20 ring-4 ring-[#fc6102]/20 scale-108'
                    : 'bg-white border-slate-200 shadow-xs hover:border-[#fc6102]/60 hover:shadow-md'
                    }`}
                  aria-label={`${brand} Service`}
                >
                  <BrandLogo
                    brand={brand}
                    className="h-6 sm:h-7 w-auto max-w-[95px] object-contain transition-transform duration-300 group-hover:scale-108"
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Selected Brand Highlights Card */}
          <div className="max-w-2xl mx-auto p-6 rounded-2xl bg-white border border-slate-200 shadow-xl text-center animate-fade-in">
            <div className="inline-flex items-center justify-center p-2.5 rounded-xl bg-slate-100 border border-slate-200 mb-3 shadow-xs">
              <BrandLogo brand={selectedBrand} className="h-6 sm:h-7 w-auto" />
            </div>
            <p className="text-base text-[#004fa0] font-extrabold mb-1.5">
              Dedicated Service & 100% Genuine Parts for {selectedBrand}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
              Experienced technicians specialized in {selectedBrand} ACs, Washing Machines, Refrigerators, Smart TVs & Microwave Ovens across Coimbatore.
            </p>
            <div className="flex items-center justify-center gap-3">
              <a
                href={getWhatsAppUrl(`Hello Hap Serv, I would like to book a repair for ${selectedBrand} appliance.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#fc6102] hover:bg-[#e05500] text-white text-xs font-bold transition-all shadow-md shadow-orange-500/25 flex items-center gap-1.5"
              >
                <span>Book WhatsApp</span>
              </a>
              <a
                href={`tel:+91${contactInfo.phones[0]}`}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-orange-50 text-[#004fa0] hover:text-[#fc6102] border border-slate-200 text-xs font-bold transition-all"
              >
                Call For Spares
              </a>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don&apos;t see your brand? Call us — our experienced team can help with most household appliances.
          </p>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="container-app">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left: Interactive Accordion */}
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <SectionHeading
                center={false}
                eyebrow="Why Hap Serv"
                title="Repair You Can Rely On"
                subtitle="We combine skilled technicians, genuine parts, and honest pricing to deliver a service experience that keeps customers coming back."
                animationType="pop-spring"
                index={3}
              />

              <div className="space-y-4 mt-8">
                {[
                  {
                    icon: Wrench,
                    title: 'Certified Technicians',
                    desc: 'Each repair is handled by trained professionals with years of hands-on experience.',
                    badge: 'Certified & Trained Specialists',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Genuine Spare Parts',
                    desc: 'We use only genuine parts so your appliance performs like new, for longer.',
                    badge: '90-Day Spares Warranty',
                  },
                  {
                    icon: Clock,
                    title: 'Fast Doorstep Service',
                    desc: 'Same-day visits available across Coimbatore — no need to carry your appliance anywhere.',
                    badge: 'Average Arrival in 45 Mins',
                  },
                ].map((item, i) => {
                  const isSelected = activeWhy === i;
                  return (
                    <div
                      key={i}
                      onClick={() => setActiveWhy(i)}
                      className={`flex items-start gap-4 p-4.5 rounded-2xl border transition-all duration-300 cursor-pointer ${isSelected
                        ? 'bg-white border-2 border-[#fc6102] shadow-xl shadow-orange-500/10 translate-x-1'
                        : 'bg-slate-50/80 border-slate-200 hover:border-slate-300 hover:bg-white'
                        }`}
                    >
                      <span className={`flex items-center justify-center w-12 h-12 rounded-xl shrink-0 transition-all duration-300 ${isSelected
                        ? 'bg-[#fc6102] text-white scale-110 shadow-md shadow-orange-500/25'
                        : 'bg-orange-50 text-[#fc6102] border border-orange-200'
                        }`}>
                        <item.icon className="w-5 h-5" />
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-base font-bold text-[#004fa0]">{item.title}</h3>
                          <span className="text-[10px] font-bold text-[#fc6102] bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200 shadow-xs">
                            {item.badge}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right: Interactive 3D Appliance Mosaic */}
            <motion.div
              ref={mosaicSectionRef}
              initial={{ opacity: 0, x: 70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 gap-4"
            >
              {services.map((service, i) => {
                const Icon = service.icon;
                return (
                  <button
                    key={service.slug}
                    onClick={() => navigate(`/${service.slug}`)}
                    className={`flex flex-col p-3 sm:p-4 rounded-2xl bg-white hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 hover:scale-103 group border border-slate-200 hover:border-[#fc6102] relative overflow-hidden shadow-sm ${i % 2 === 1 ? 'translate-y-3 sm:translate-y-4' : ''
                      }`}
                  >
                    <div
                      style={{
                        borderRadius: isMosaicInView
                          ? organicCardShapes[i % organicCardShapes.length]
                          : '16px',
                        transition: `border-radius 1.2s cubic-bezier(0.22, 1, 0.36, 1) ${i * 120}ms`,
                      }}
                      className="relative w-full h-28 sm:h-32 mb-2.5 overflow-hidden bg-slate-100 shadow-xs group-hover:shadow-md transition-shadow border border-slate-200"
                    >
                      <img
                        src={serviceApplianceImages[service.slug] || '/images/appliances/ac.jpg'}
                        alt={service.shortTitle}
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                      <span className="absolute top-2 left-2 p-1.5 rounded-lg bg-white/95 text-[#fc6102] shadow-sm border border-slate-200">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="flex flex-col items-center text-center w-full">
                      <span className="text-xs sm:text-sm font-bold text-[#004fa0] group-hover:text-[#fc6102] transition-colors">
                        {service.shortTitle}
                      </span>
                      <span className="text-[10px] text-[#fc6102] font-semibold mt-0.5 flex items-center gap-0.5 opacity-90 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                        View Service →
                      </span>
                    </div>
                  </button>
                );
              })}
            </motion.div>

          </div>
        </div>
      </section>

      {/* 7. SERVICE AREA */}
      <section className="py-16 md:py-20 bg-slate-50 border-t border-slate-200">
        <div className="container-app">
          <SectionHeading
            eyebrow="Service Area"
            title="Serving Coimbatore, Pollachi & Mettupalayam"
            subtitle="Two conveniently located branches and a 15-minute response time to reach you faster."
            animationType="wave-drift"
            index={4}
          />

          {/* Interactive Branch Switcher Tabs */}
          <div className="flex justify-center gap-3 mb-8">
            {contactInfo.addresses.map((addr, idx) => (
              <button
                key={idx}
                onClick={() => setActiveBranch(idx)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${activeBranch === idx
                  ? 'bg-[#fc6102] text-white shadow-md shadow-orange-500/25 scale-105'
                  : 'bg-white text-[#004fa0] border border-slate-200 hover:border-[#fc6102]'
                  }`}
              >
                📍 {addr.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 max-w-4xl mx-auto mb-10">
            {contactInfo.addresses.map((addr, i) => {
              const isSelected = activeBranch === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  onClick={() => setActiveBranch(i)}
                  className={`flex flex-col justify-between p-6 sm:p-7 rounded-2xl border transition-all duration-300 cursor-pointer ${isSelected
                    ? 'bg-white border-2 border-[#fc6102] shadow-xl shadow-orange-500/15 -translate-y-1'
                    : 'bg-white border-slate-200 hover:border-[#fc6102]/50 hover:shadow-md'
                    }`}
                >
                  <div className="flex items-start gap-4">
                    <span className={`flex items-center justify-center w-12 h-12 rounded-xl shrink-0 transition-colors ${isSelected
                      ? 'bg-[#004fa0] text-white shadow-md'
                      : 'bg-orange-50 text-[#fc6102] border border-orange-200'
                      }`}>
                      <MapPin className="w-5 h-5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-bold text-[#004fa0] text-base">{addr.label}</p>
                        {isSelected && (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            Active Dispatch
                          </span>
                        )}
                      </div>
                      {addr.lines.map((line, j) => (
                        <p key={j} className="text-sm text-slate-600 leading-relaxed">{line}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <a
                      href={`tel:+91${contactInfo.phones[i % contactInfo.phones.length]}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#fc6102] hover:text-[#e05500] hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call Branch: {contactInfo.phones[i % contactInfo.phones.length]}
                    </a>
                    <span className="text-xs text-[#004fa0] font-semibold">15-min response</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Coverage Chips */}
          <div className="text-center">
            <p className="text-xs font-bold text-[#004fa0] uppercase tracking-wider mb-3">
              Fast Doorstep Service Across All Areas:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
              {[
                'Coimbatore City',
                'Pollachi',
                'Mettupalayam',
                'Saibaba Colony',
                'Gandhipuram',
                'RS Puram',
                'Peelamedu',
                'Saravanampatti',
                'Singanallur',
                'Vadavalli',
              ].map((area) => (
                <span
                  key={area}
                  className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-[#004fa0] shadow-xs hover:border-[#fc6102] hover:text-[#fc6102] hover:bg-orange-50/50 transition-colors cursor-default"
                >
                  📍 {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <CTASection navigate={navigate} />
    </>
  );
}
