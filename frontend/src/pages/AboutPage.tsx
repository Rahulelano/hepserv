import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Wrench,
  ShieldCheck,
  Clock,
  ArrowRight,
  BadgeCheck,
  Headphones,
  MapPin,
  Zap,
  Wallet,
  CheckCircle2,
  Sparkles,
  Check,
  Phone,
  X,
} from 'lucide-react';
import { services, contactInfo } from '@/data/services';
import SectionHeading from '@/components/SectionHeading';
import RunningWording from '@/components/RunningWording';
import CTASection from '@/components/CTASection';
import { getWhatsAppUrl } from '@/lib/whatsapp';

type AboutPageProps = {
  navigate: (path: string) => void;
};

const differenceItems = [
  {
    id: 'technicians',
    icon: Wrench,
    title: 'Skilled Technicians',
    desc: 'Over 10 years of hands-on experience on every visit.',
  },
  {
    id: 'parts',
    icon: ShieldCheck,
    title: 'Genuine Parts',
    desc: 'Only authentic spare parts for repairs that last.',
  },
  {
    id: 'fast-service',
    icon: Clock,
    title: 'Fast Service',
    desc: '15-minute response to your doorstep, 24/7.',
  },
  {
    id: 'honest-pricing',
    icon: Heart,
    title: 'Honest Pricing',
    desc: 'All-inclusive charges with no hidden fees, ever.',
  },
];

export default function AboutPage({ navigate }: AboutPageProps) {
  // Interactive States
  const [activeStat, setActiveStat] = useState<number | null>(0);
  const [isStoryHovered, setIsStoryHovered] = useState(false);
  const [activeCommitment, setActiveCommitment] = useState(0);
  const [selectedPriceTag, setSelectedPriceTag] = useState('Labour Included');
  const [activePricingCard, setActivePricingCard] = useState(0);
  const [isPricingHovered, setIsPricingHovered] = useState(false);
  const [activePillar, setActivePillar] = useState(0);
  const [hoveredPillar, setHoveredPillar] = useState<number | null>(null);
  const [activeDiff, setActiveDiff] = useState(0);
  const [selectedDiff, setSelectedDiff] = useState<typeof differenceItems[0] | null>(null);
  const [selectedArea, setSelectedArea] = useState('Coimbatore');
  const [isAreaRoadHovered, setIsAreaRoadHovered] = useState(false);
  const [isCommitmentHovered, setIsCommitmentHovered] = useState(false);
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  useEffect(() => {
    if (isAreaRoadHovered) return;
    const timer = setInterval(() => {
      setSelectedArea((prev) => {
        const currIndex = contactInfo.serviceAreas.indexOf(prev);
        const nextIndex = (currIndex + 1) % contactInfo.serviceAreas.length;
        return contactInfo.serviceAreas[nextIndex];
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [isAreaRoadHovered]);

  useEffect(() => {
    if (selectedDiff) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedDiff]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDiff(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isStoryHovered) return;
    const timer = setInterval(() => {
      setActiveStat((prev) => (prev === 0 ? 1 : 0));
    }, 4000);
    return () => clearInterval(timer);
  }, [isStoryHovered]);

  useEffect(() => {
    if (isCommitmentHovered) return;
    const timer = setInterval(() => {
      setActiveCommitment((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(timer);
  }, [isCommitmentHovered]);

  useEffect(() => {
    if (isPricingHovered) return;
    const timer = setInterval(() => {
      setActivePricingCard((prev) => (prev + 1) % 4);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPricingHovered]);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50/20 pt-12 pb-16 md:pt-20 md:pb-24 border-b border-slate-200">
        {/* Animated Background Glowing Blobs */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-orange-50 text-[#fc6102] border-orange-200 rounded-full blur-3xl animate-pulse-glow pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl animate-pulse-soft pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="container-app text-center relative z-10"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-50 text-[#fc6102] border-orange-200 backdrop-blur-md border border-slate-200 text-[#fc6102] text-xs font-semibold uppercase tracking-wider mb-5 shadow-xs hover:scale-105 transition-transform cursor-default">
            <Sparkles className="w-3.5 h-3.5 text-[#fc6102]" />
            <span>About Us</span>
          </span>

          <RunningWording
            as="h1"
            animationType="slide-up"
            delay={0.08}
            stagger={0.065}
            className="text-3xl sm:text-4xl md:text-6xl font-black text-[#004fa0] text-balance leading-tight mb-5"
          >
            Your Trusted Appliance Care Partner
          </RunningWording>

          <RunningWording
            as="p"
            animationType="slide-right"
            delay={0.35}
            stagger={0.035}
            className="text-slate-600 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8"
          >
            With over 10 years of experience, Hap Serv has been keeping homes running smoothly
            across Coimbatore, Pollachi, and Mettupalayam — backed by genuine parts, honest
            pricing, and dependable service.
          </RunningWording>

          {/* Interactive Reassurance Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-xl mx-auto">
            {[
              { icon: Award, label: '10+ Years Experience' },
              { icon: ShieldCheck, label: '3-Month Repair Warranty' },
              { icon: Zap, label: '15-Minute Response' },
            ].map((badge) => (
              <span
                key={badge.label}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-medium text-[#004fa0] shadow-md hover:border-[#fc6102] hover:text-[#fc6102] hover:scale-105 transition-all cursor-default"
              >
                <badge.icon className="w-3.5 h-3.5 text-[#fc6102]" />
                <span>{badge.label}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 2. STORY SECTION */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        {/* Soft Background Radial Blobs */}
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
        <div className="absolute bottom-0 right-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container-app relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: Interactive Multi-Layer Showcase Card with Orbital Satellites */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, rotateX: 6, rotateY: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ perspective: 1200 }}
              className="lg:col-span-5 relative"
              onMouseEnter={() => setIsStoryHovered(true)}
              onMouseLeave={() => setIsStoryHovered(false)}
            >
              {/* Satellite Badge 1: Top-Left (Orbital Spring Ejection) */}
              <motion.div
                initial={{ opacity: 0, scale: 0, x: 50, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: 'spring', damping: 14, stiffness: 110, delay: 0.2 }}
                className="absolute -top-5 -left-2 sm:-left-6 z-20"
              >
                <div className="animate-orbit-1">
                  <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white backdrop-blur-md shadow-xl border border-slate-200 hover:scale-105 transition-transform cursor-default">
                    <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-orange-50 text-[#fc6102] border-orange-200 text-amber-400 font-bold text-xs border border-orange-200">
                      ⭐ 4.9
                    </span>
                    <div className="text-left">
                      <p className="text-[11px] font-bold text-[#004fa0] leading-tight">13,000+ Happy Homes</p>
                      <p className="text-[9px] text-slate-600 font-medium">Across Coimbatore</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Satellite Badge 2: Top-Right (Orbital Spring Ejection) */}
              <motion.div
                initial={{ opacity: 0, scale: 0, x: -50, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: 'spring', damping: 14, stiffness: 110, delay: 0.3 }}
                className="absolute -top-3 -right-2 sm:-right-4 z-20 hidden sm:block"
              >
                <div className="animate-orbit-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white backdrop-blur-md shadow-lg border border-slate-200 hover:scale-105 transition-transform cursor-default">
                    <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102]">
                      <Zap className="w-3.5 h-3.5" />
                    </span>
                    <div className="text-left">
                      <p className="text-[10px] font-bold text-[#004fa0] leading-tight">15-Min Response</p>
                      <p className="text-[8px] text-slate-600">Fast Doorstep Dispatch</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Satellite Badge 3: Bottom-Left (Orbital Spring Ejection) */}
              <motion.div
                initial={{ opacity: 0, scale: 0, x: 50, y: -50 }}
                whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: 'spring', damping: 14, stiffness: 110, delay: 0.4 }}
                className="absolute -bottom-4 -left-2 sm:-left-4 z-20 hidden sm:block"
              >
                <div className="animate-orbit-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white backdrop-blur-md shadow-lg border border-slate-200 hover:scale-105 transition-transform cursor-default">
                    <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-sky-500/20 text-sky-300">
                      <Wrench className="w-3.5 h-3.5" />
                    </span>
                    <div className="text-left">
                      <p className="text-[10px] font-bold text-[#004fa0] leading-tight">Genuine Spares</p>
                      <p className="text-[8px] text-slate-600">100% Genuine Parts</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Satellite Badge 4: Bottom-Right (Orbital Spring Ejection) */}
              <motion.div
                initial={{ opacity: 0, scale: 0, x: -50, y: -50 }}
                whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: 'spring', damping: 14, stiffness: 110, delay: 0.5 }}
                className="absolute -bottom-5 -right-2 sm:-right-6 z-20"
              >
                <div className="animate-orbit-4">
                  <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white backdrop-blur-md shadow-xl border border-emerald-200 hover:scale-105 transition-transform cursor-default">
                    <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 border-emerald-200 text-emerald-400 border border-emerald-200">
                      <ShieldCheck className="w-4 h-4" />
                    </span>
                    <div className="text-left">
                      <p className="text-[11px] font-bold text-[#004fa0] leading-tight">3-Month Warranty</p>
                      <p className="text-[9px] text-slate-600 font-medium">100% Genuine Spares</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Central Multi-Layer Interactive Showcase Card */}
              <div className="relative group bg-gradient-to-br from-slate-50 via-white to-slate-50 rounded-3xl p-8 sm:p-12 flex flex-col items-center justify-center min-h-[380px] shadow-2xl border border-slate-200 overflow-hidden hover:shadow-orange-500/20 hover:border-slate-300 transition-all duration-500">
                {/* Sonar Radar Waves radiating from behind logo */}
                <div className="absolute w-56 h-56 rounded-full border border-slate-200 animate-sonar-1 pointer-events-none" />
                <div className="absolute w-56 h-56 rounded-full border border-slate-200 animate-sonar-2 pointer-events-none" />
                <div className="absolute w-56 h-56 rounded-full border border-cyan-300/20 animate-sonar-3 pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.18)_0,transparent_70%)] animate-pulse-glow pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  {/* Brand Logo in white container with floating hover */}
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                    className="relative mb-4 p-4 rounded-3xl bg-white shadow-xl border border-white/20 transition-transform duration-300"
                  >
                    <img
                      src="/images/logo.png"
                      alt="Hap Serv Home Appliance Service"
                      className="h-24 sm:h-28 w-auto object-contain mx-auto"
                    />
                  </motion.div>

                  {/* 24/7 Specialists Status Pill */}
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white backdrop-blur-sm text-xs font-semibold text-white shadow-md border border-slate-200 group-hover:scale-105 group-hover:border-[#fc6102] transition-all">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    Specialists On Duty 24/7
                  </span>

                  {/* Experience Timeline Chip */}
                  <div className="mt-5 pt-4 border-t border-slate-200 w-full flex items-center justify-center gap-1 text-[11px] font-bold text-[#fc6102]">
                    <Sparkles className="w-3.5 h-3.5 text-[#fc6102] animate-pulse" />
                    <span>2015 – 2025+ • A Decade of Quality Service</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Story Content */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
                <Award className="w-3.5 h-3.5 text-[#fc6102]" />
                <span>Est. 2015 in Coimbatore</span>
              </div>

              <SectionHeading
                center={false}
                eyebrow="Our Story"
                title="Over 10 Years of Repair Expertise"
                animationType="flip-3d"
                index={1}
              />

              <div className="space-y-4 text-slate-600 leading-relaxed text-base sm:text-lg">
                <p>
                  We have more than 10 years of experience repairing appliances, and with our
                  experience in the industry we are confident in saying there isn't much we
                  haven't seen or repaired. When you call us to report a faulty appliance, you'll
                  speak with our friendly office team who have extensive knowledge in handling
                  appliance emergencies.
                </p>
                <p>
                  Our team of specialists has over 10 years of experience. They carry an extensive
                  range of spare parts, which allows them to get your appliance fixed quickly and
                  safely — and there is a 3-month warranty on all repairs we complete.
                </p>
              </div>

              {/* Story Highlights Chips with Spring Stagger */}
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  '10+ Years Experience',
                  '13,000+ Happy Customers',
                  '3-Month Warranty Included',
                  'In-Van Genuine Spares',
                ].map((chip, idx) => (
                  <motion.span
                    key={chip}
                    initial={{ opacity: 0, scale: 0.7, y: 15 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.15 + idx * 0.08, type: 'spring', stiffness: 140 }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="text-xs font-medium px-3 py-1 rounded-lg bg-white text-[#004fa0] border border-slate-200 flex items-center gap-1.5 cursor-default hover:border-slate-300 hover:text-white transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#fc6102] shrink-0" />
                    <span>{chip}</span>
                  </motion.span>
                ))}
              </div>

              {/* Interactive Stats Grid with Diagonal Lift and Shimmer */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: Award,
                    value: '10+',
                    label: 'Years of Experience',
                    detail: 'Trusted repair leadership',
                    insight: 'Serving Coimbatore since 2015 with over a decade of continuous service excellence.',
                    activeStyle: 'border-[#fc6102] bg-white shadow-xl shadow-orange-500/20 ring-2 ring-[#fc6102]/30 -translate-y-1',
                  },
                  {
                    icon: Users,
                    value: '13,000+',
                    label: 'Happy Customers',
                    detail: 'Positive word of mouth',
                    insight: 'Covering 13,000+ satisfied residential & commercial appliance owners across TN.',
                    activeStyle: 'border-[#fc6102] bg-white shadow-xl shadow-orange-500/20 ring-2 ring-orange-300/30 -translate-y-1',
                  },
                ].map((stat, i) => {
                  const isSelected = activeStat === i;
                  return (
                    <motion.div
                      key={stat.label}
                      onClick={() => setActiveStat(isSelected ? null : i)}
                      initial={{ opacity: 0, scale: 0.9, y: 30 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.55, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2 } }}
                      whileTap={{ scale: 0.98 }}
                      className={`group p-5 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden select-none ${isSelected
                          ? stat.activeStyle
                          : 'bg-slate-50 border-slate-200 hover:border-slate-200 hover:bg-white hover:shadow-lg'
                        }`}
                    >
                      {/* Interactive Light Shimmer Sweep */}
                      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent pointer-events-none" />

                      {/* Active Top Progress Bar */}
                      {isSelected && (
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-amber-400 animate-fade-in" />
                      )}

                      <div className="flex items-center justify-between mb-3">
                        <span className={`inline-flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-300 ${isSelected
                            ? 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25 scale-110'
                            : 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white'
                          }`}>
                          <stat.icon className="w-5 h-5" />
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isSelected ? 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200' : 'text-slate-500/60'
                          }`}>
                          {isSelected ? 'Active Focus' : 'Tap Card'}
                        </span>
                      </div>

                      <p className="text-3xl font-extrabold text-[#004fa0] group-hover:text-[#fc6102] transition-colors">
                        {stat.value}
                      </p>
                      <p className="text-sm font-semibold text-[#004fa0] mt-0.5">
                        {stat.label}
                      </p>
                      <p className="text-xs text-[#fc6102] font-medium mt-1 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-[#fc6102]" />
                        <span>{stat.detail}</span>
                      </p>

                      <div className="mt-3 pt-2.5 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
                        {stat.insight}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Reassurance Action Bar with Entrance Fade */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.55 }}
                className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
                  <p className="text-xs text-slate-600 font-medium">
                    Have an appliance emergency? Speak directly with our friendly office team.
                  </p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                  <a
                    href={`tel:+91${contactInfo.phones[0]}`}
                    className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-white hover:bg-orange-50 border border-slate-200 text-xs font-bold text-[#004fa0] flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Phone className="w-3 h-3 text-amber-400" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={getWhatsAppUrl('Hello Hap Serv, I would like to book a doorstep appliance repair.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-500/25 group border border-emerald-300/30"
                  >
                    <span>Book on WhatsApp</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. SERVICE COMMITMENT */}
      <section className="py-16 md:py-24 bg-slate-50 border-y border-slate-200 relative overflow-hidden">
        <div className="absolute top-1/2 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
        <div className="absolute top-1/2 right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

        <div className="container-app relative z-10">
          <SectionHeading
            eyebrow="Our Commitment"
            title="Service That Puts You First"
            subtitle="We combine round-the-clock availability with rapid response and guaranteed workmanship."
            animationType="pop-spring"
            index={2}
          />

          {/* Stepper Navigation Pills */}
          <div className="flex justify-center gap-2 mb-10">
            {[
              { idx: 0, label: '🎧 24/7 Quality Service' },
              { idx: 1, label: '⚡ 15-Minute Response' },
              { idx: 2, label: '🛡️ 3-Month Warranty' },
            ].map((tab) => (
              <button
                key={tab.idx}
                onClick={() => setActiveCommitment(tab.idx)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${activeCommitment === tab.idx
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-orange-500/30 scale-105'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-[#fc6102] hover:text-white'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 3-Card 3D Flip-Flop Stage */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 mb-8"
            onMouseEnter={() => setIsCommitmentHovered(true)}
            onMouseLeave={() => setIsCommitmentHovered(false)}
          >
            {[
              {
                icon: Headphones,
                tag: '24/7 EMERGENCY READY',
                tagBg: 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border-slate-200',
                title: '24/7 Quality Service',
                desc: 'We are available around the clock so you can reach us whenever an appliance emergency strikes — day or night.',
                chips: ['Emergency Callout', 'Instant Phone Support'],
                accentGlow: 'hover:border-[#fc6102] hover:shadow-orange-500/20',
                activeStyle: 'border-[#fc6102] shadow-2xl shadow-orange-500/20 ring-4 ring-[#fc6102]/20 bg-white',
                iconColor: 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102]',
                activeIcon: 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-white',
                actionText: 'Call 24/7 Helpline',
                actionLink: `tel:+91${contactInfo.phones[0]}`,
                backTag: '24/7 HELPLINE DISPATCH',
                backTitle: 'Immediate Assistance',
                backSubtitle: 'Direct Helpline Day & Night',
                backBullets: [
                  'Available 24/7 all 365 days across Coimbatore',
                  'Instant phone answer under 15 seconds',
                  'Emergency technician dispatch on demand',
                ],
                backCtaPrimary: 'Call 24/7 Helpline',
              },
              {
                icon: Zap,
                tag: '15-MIN RAPID DISPATCH',
                tagBg: 'bg-orange-50 text-[#fc6102] border-orange-200 text-amber-300 border-orange-200',
                title: '15-Minute Response',
                desc: 'Inside 15 minutes of your call, our service team will be on the way to your doorstep to attend to the problem.',
                chips: ['Real-time Dispatch', 'Doorstep Arrival'],
                accentGlow: 'hover:border-[#fc6102] hover:shadow-orange-500/20',
                activeStyle: 'border-[#fc6102] shadow-2xl shadow-orange-500/20 ring-4 ring-orange-300/30 bg-white',
                iconColor: 'bg-orange-50 text-[#fc6102] border-orange-200 text-amber-300',
                activeIcon: 'bg-gradient-to-tr from-amber-500 to-orange-500 text-white',
                actionText: 'Track Fast Dispatch',
                actionLink: '/contact',
                backTag: 'RAPID DOORSTEP TRACKING',
                backTitle: '15-Min Arrival Dispatch',
                backSubtitle: 'Fastest Response in Coimbatore',
                backBullets: [
                  'Service van dispatched within 15 minutes',
                  'Doorstep arrival within 45-60 minutes',
                  'Equipped with in-van genuine spare parts',
                ],
                backCtaPrimary: 'Book Fast Dispatch',
              },
              {
                icon: BadgeCheck,
                tag: '90-DAY FULL PROTECTION',
                tagBg: 'bg-emerald-50 text-emerald-600 border-emerald-200 text-emerald-300 border-emerald-200',
                title: '3-Month Warranty',
                desc: 'Every repair we complete is backed by a 3-month warranty, giving you peace of mind long after we leave.',
                chips: ['Genuine Spares', 'Guaranteed Workmanship'],
                accentGlow: 'hover:border-emerald-500 hover:shadow-emerald-500/15',
                activeStyle: 'border-emerald-500 shadow-2xl shadow-emerald-500/20 ring-4 ring-emerald-400/20 bg-white',
                iconColor: 'bg-emerald-50 text-emerald-600 border-emerald-200 text-emerald-300',
                activeIcon: 'bg-gradient-to-tr from-emerald-500 to-teal-500 text-white',
                actionText: 'View Warranty Terms',
                actionLink: '/contact',
                backTag: 'GENUINE SPARES ASSURANCE',
                backTitle: '90-Day Full Protection',
                backSubtitle: 'Comprehensive Repair Guarantee',
                backBullets: [
                  'Full 3-month parts & service warranty',
                  '100% genuine brand manufacturer spares',
                  'Zero hassle free re-visit if issue recurs',
                ],
                backCtaPrimary: 'View Warranty Protection',
              },
            ].map((item, i) => {
              const isActive = activeCommitment === i;
              const isFlipped = flippedCard === i;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.88, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="flip-card-stage min-h-[480px] sm:min-h-[510px] cursor-pointer select-none"
                  onClick={() => {
                    setActiveCommitment(i);
                    setFlippedCard(isFlipped ? null : i);
                  }}
                >
                  <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
                    {/* FRONT FACE */}
                    <div
                      className={`flip-card-front group p-7 sm:p-8 rounded-3xl border transition-all duration-300 relative flex flex-col justify-between overflow-hidden shadow-xl ${
                        isActive
                          ? item.activeStyle
                          : `bg-white border-slate-200 ${item.accentGlow}`
                      }`}
                    >
                      {isActive && (
                        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 animate-fade-in" />
                      )}

                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <span className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md border ${item.tagBg}`}>
                            {item.tag}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {isActive && (
                              <span className="flex items-center gap-1 text-[10px] font-bold text-[#fc6102] animate-fade-in">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                                Featured
                              </span>
                            )}
                            <span className="text-[10px] text-slate-500/80 bg-white/10 px-2 py-0.5 rounded-full border border-white/10 font-mono flex items-center gap-0.5">
                              ↺ Flip
                            </span>
                          </div>
                        </div>

                        <span className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 transition-all duration-300 shadow-md ${
                          isActive
                            ? `${item.activeIcon} scale-110`
                            : `${item.iconColor} group-hover:scale-110 group-hover:rotate-6`
                        }`}>
                          <item.icon className="w-7 h-7" />
                        </span>

                        <h3 className="text-xl font-bold text-[#004fa0] mb-3 group-hover:text-[#fc6102] transition-colors">
                          {item.title}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed mb-6">
                          {item.desc}
                        </p>
                      </div>

                      <div>
                        <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-2 mb-4">
                          {item.chips.map((chip) => (
                            <span
                              key={chip}
                              className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${
                                isActive
                                  ? 'bg-slate-50 text-cyan-200 border border-slate-200 font-semibold'
                                  : 'bg-slate-50 text-slate-600 border border-slate-200'
                              }`}
                            >
                              ✓ {chip}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-2 text-xs font-bold text-[#fc6102]">
                          <span>{item.actionText}</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>

                    {/* BACK FACE (FLIP-FLOP 3D) */}
                    <div
                      className={`flip-card-back p-7 sm:p-8 rounded-3xl border shadow-2xl relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 ${
                        isActive ? 'border-[#fc6102] ring-2 ring-[#fc6102]/30' : 'border-blue-400/40'
                      }`}
                    >
                      <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md border border-slate-200 bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-[#fc6102]" />
                            {item.backTag}
                          </span>
                          <span className="text-[10px] text-slate-500/80 bg-white/10 px-2 py-0.5 rounded-full border border-white/10 font-mono flex items-center gap-0.5">
                            ↺ Flip Back
                          </span>
                        </div>

                        <div className="flex items-center gap-3 mb-4">
                          <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200 shrink-0 shadow-md">
                            <item.icon className="w-6 h-6" />
                          </span>
                          <div>
                            <h4 className="text-lg font-bold text-[#004fa0] leading-tight">
                              {item.backTitle}
                            </h4>
                            <p className="text-xs text-[#fc6102] font-medium">
                              {item.backSubtitle}
                            </p>
                          </div>
                        </div>

                        {/* Guarantee Bullets on Back */}
                        <div className="space-y-2.5 my-4 pt-3 border-t border-slate-200">
                          {item.backBullets.map((bullet, bIdx) => (
                            <div key={bIdx} className="flex items-start gap-2 text-xs text-[#004fa0]">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{bullet}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons on Back */}
                      <div className="pt-4 border-t border-slate-200 flex flex-col gap-2">
                        <a
                          href={item.actionLink}
                          onClick={(e) => e.stopPropagation()}
                          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-orange-500/25"
                        >
                          <span>{item.backCtaPrimary}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={getWhatsAppUrl(`Hello Hap Serv, I have a query about ${item.title}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-full py-2 px-4 rounded-xl bg-slate-50 hover:bg-orange-50 text-[#fc6102] border border-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <span>WhatsApp Specialist</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Live Commitment Guarantee Spotlight Bar */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xl animate-fade-in relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-between gap-5">
              <div className="flex items-start sm:items-center gap-4 text-center sm:text-left">
                <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shrink-0 shadow-md shadow-cyan-500/25">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </span>
                <div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <span className="text-[10px] font-bold text-[#fc6102] bg-slate-50 px-2 py-0.5 rounded-full border border-slate-200 uppercase tracking-wider">
                      Live Commitment Guarantee
                    </span>
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      Active Across Coimbatore
                    </span>
                  </div>

                  {activeCommitment === 0 && (
                    <>
                      <h4 className="text-base sm:text-lg font-extrabold text-[#004fa0] mt-1">
                        Round-the-Clock Appliance Emergency Care
                      </h4>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Our customer support desk in Coimbatore answers your call 24 hours a day, 365 days a year.
                      </p>
                    </>
                  )}

                  {activeCommitment === 1 && (
                    <>
                      <h4 className="text-base sm:text-lg font-extrabold text-[#004fa0] mt-1">
                        15-Minute Doorstep Mobilization
                      </h4>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Mobile technician vans are stationed throughout Coimbatore, Pollachi, and Mettupalayam for immediate dispatch.
                      </p>
                    </>
                  )}

                  {activeCommitment === 2 && (
                    <>
                      <h4 className="text-base sm:text-lg font-extrabold text-[#004fa0] mt-1">
                        Comprehensive 3-Month Workmanship & Spares Warranty
                      </h4>
                      <p className="text-xs text-slate-600 mt-0.5">
                        If the fault recurs within 90 days, we fix it with zero inspection, visit, or labour charges.
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={`tel:+91${contactInfo.phones[0]}`}
                  className="px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-orange-50 text-[#004fa0] text-xs font-bold transition-all flex items-center gap-1.5 border border-slate-200"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Call {contactInfo.phones[0]}</span>
                </a>
                <a
                  href={getWhatsAppUrl('Hello Hap Serv, I would like to book guaranteed appliance service.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/25 flex items-center gap-1.5 group border border-emerald-300/30"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. FAIR & TRANSPARENT PRICING SECTION */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden border-b border-slate-200">
        <div className="container-app relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* Left Column */}
            <div className="lg:col-span-6 animate-fade-up order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>100% Upfront Quote Guarantee</span>
              </div>

              <SectionHeading
                center={false}
                eyebrow="Fair & Transparent"
                title="Competitive Pricing, No Surprises"
                animationType="slide-right"
                index={3}
              />

              <div className="space-y-4 text-slate-600 leading-relaxed text-base sm:text-lg">
                <p>
                  We offer extremely competitive service charges, inclusive of labour charges
                  which cover the engineer's call-out, diagnosis of the fault, and any work
                  required to repair the fault. This also includes any return visits to fit
                  parts — though additional replacement parts required are clearly quoted upfront.
                </p>
                <p>
                  If an appliance is deemed too expensive to repair, we will offer a discount off
                  our fee. Our technicians carry a broad range of spare parts on every visit,
                  which allows them to resolve most issues on the spot — quickly and safely.
                </p>
              </div>

              {/* Interactive Pricing Highlight Tags */}
              <div className="mt-6">
                <p className="text-[11px] font-bold text-[#fc6102] uppercase tracking-wider mb-2.5">
                  Click to Explore Pricing Safeguards:
                </p>
                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {[
                    { label: 'Labour Included', cardIdx: 0 },
                    { label: 'Return Visits Covered', cardIdx: 1 },
                    { label: 'Genuine Parts', cardIdx: 2 },
                    { label: 'Repair Discount', cardIdx: 3 },
                  ].map((tag) => {
                    const isSelected = selectedPriceTag === tag.label || activePricingCard === tag.cardIdx;
                    return (
                      <button
                        key={tag.label}
                        onClick={() => {
                          setSelectedPriceTag(tag.label);
                          setActivePricingCard(tag.cardIdx);
                        }}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${isSelected
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-orange-500/30 scale-105'
                          : 'bg-white text-slate-600 border border-slate-200 hover:border-[#fc6102] hover:text-white'
                          }`}
                      >
                        <Check className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-[#fc6102]'}`} />
                        <span>{tag.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Live Spotlight Box */}
              <div className="mt-7 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xl relative overflow-hidden transition-all duration-300">
                <div className="flex items-start gap-3.5">
                  <span className="p-2.5 rounded-xl bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200 shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-[#fc6102] uppercase tracking-wider">
                        {activePricingCard === 0 && 'Clear Flat-Fee Promise'}
                        {activePricingCard === 1 && 'First-Visit Resolution'}
                        {activePricingCard === 2 && 'Genuine Brand Pricing'}
                        {activePricingCard === 3 && 'Customer-First Protection'}
                      </span>
                      <span className="text-[10px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded-full font-medium border border-slate-200">
                        Policy #{activePricingCard + 1}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#004fa0] leading-relaxed">
                      {activePricingCard === 0 && 'Your quote covers call-out, in-depth diagnostic tests, and technician labour. No unexpected travel fees or surprise add-ons.'}
                      {activePricingCard === 1 && 'Our mobile vans stock standard genuine spares, sensors, and fittings to resolve most faults on the spot in a single visit.'}
                      {activePricingCard === 2 && 'Only 100% genuine parts are used. All spares are billed with transparent pricing and zero hidden markups.'}
                      {activePricingCard === 3 && 'If an aging appliance is beyond economical repair, we advise you honestly and discount our inspection fee.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 4 Bento Cards */}
            <div
              className="lg:col-span-6 animate-fade-up order-1 lg:order-2"
              onMouseEnter={() => setIsPricingHovered(true)}
              onMouseLeave={() => setIsPricingHovered(false)}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {[
                  {
                    icon: Wallet,
                    tag: 'ONE FLAT FEE',
                    tagBg: 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border-slate-200',
                    title: 'All-Inclusive Charges',
                    desc: 'Labour, call-out, and diagnosis in one fee.',
                    feature: 'No Surprise Bills',
                    activeStyle: 'border-[#fc6102] shadow-2xl shadow-orange-500/20 ring-4 ring-[#fc6102]/20 bg-white -translate-y-2',
                    iconBg: 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102]',
                    activeIcon: 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25',
                    linkedTag: 'Labour Included',
                  },
                  {
                    icon: Wrench,
                    tag: 'SAME-DAY READY',
                    tagBg: 'bg-orange-50 text-[#fc6102] border-orange-200 text-amber-300 border-orange-200',
                    title: 'Parts On Hand',
                    desc: 'Spare parts carried to every visit.',
                    feature: 'Van-Stocked Spares',
                    activeStyle: 'border-[#fc6102] shadow-2xl shadow-orange-500/20 ring-4 ring-orange-300/30 bg-white -translate-y-2',
                    iconBg: 'bg-orange-50 text-[#fc6102] border-orange-200 text-amber-300',
                    activeIcon: 'bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-md shadow-orange-500/25',
                    linkedTag: 'Return Visits Covered',
                  },
                  {
                    icon: ShieldCheck,
                    tag: '100% GENUINE',
                    tagBg: 'bg-emerald-50 text-emerald-600 border-emerald-200 text-emerald-300 border-emerald-200',
                    title: 'Genuine Parts',
                    desc: 'Only genuine brand spares with transparent pricing.',
                    feature: 'Genuine Brand Spares',
                    activeStyle: 'border-emerald-500 shadow-2xl shadow-emerald-500/20 ring-4 ring-emerald-400/20 bg-white -translate-y-2',
                    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200 text-emerald-300',
                    activeIcon: 'bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25',
                    linkedTag: 'Genuine Parts',
                  },
                  {
                    icon: Heart,
                    tag: 'HONEST ADVICE',
                    tagBg: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30',
                    title: 'Repair Discount',
                    desc: 'Discount offered if repair is uneconomical.',
                    feature: 'Fairness First Policy',
                    activeStyle: 'border-indigo-400 shadow-2xl shadow-indigo-500/20 ring-4 ring-indigo-400/20 bg-white -translate-y-2',
                    iconBg: 'bg-indigo-500/20 text-indigo-300',
                    activeIcon: 'bg-gradient-to-tr from-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-500/25',
                    linkedTag: 'Repair Discount',
                  },
                ].map((card, i) => {
                  const isActive = activePricingCard === i;
                  return (
                    <div
                      key={card.title}
                      onClick={() => {
                        setActivePricingCard(i);
                        setSelectedPriceTag(card.linkedTag);
                      }}
                      className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 cursor-pointer relative flex flex-col justify-between overflow-hidden select-none ${isActive
                        ? card.activeStyle
                        : 'bg-slate-50 border-blue-400/20 hover:border-slate-200 hover:bg-white hover:shadow-xl hover:-translate-y-1'
                        } ${i % 2 === 1 ? 'sm:translate-y-3' : ''}`}
                    >
                      {isActive && (
                        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 via-sky-400 to-amber-400 animate-fade-in" />
                      )}

                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className={`text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded border ${card.tagBg}`}>
                            {card.tag}
                          </span>
                          {isActive ? (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-[#fc6102]">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                              Active
                            </span>
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/40" />
                          )}
                        </div>

                        <span className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-4 transition-all duration-300 shadow-md ${isActive
                          ? `${card.activeIcon} scale-110`
                          : `${card.iconBg} border border-slate-200 group-hover:scale-110`
                          }`}>
                          <card.icon className="w-6 h-6" />
                        </span>

                        <h3 className="text-base font-bold text-[#004fa0] mb-1.5 transition-colors">
                          {card.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                          {card.desc}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-[11px]">
                        <span className="text-slate-600 font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{card.feature}</span>
                        </span>
                        <span className={`font-semibold transition-colors ${isActive ? 'text-[#fc6102]' : 'text-slate-500/60'}`}>
                          {isActive ? 'Selected' : 'Tap Card'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Indicator dots */}
              <div className="flex items-center justify-center gap-2 mt-7">
                {[0, 1, 2, 3].map((idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActivePricingCard(idx);
                      const tags = ['Labour Included', 'Return Visits Covered', 'Genuine Parts', 'Repair Discount'];
                      setSelectedPriceTag(tags[idx]);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${activePricingCard === idx
                      ? 'w-8 bg-cyan-400 shadow-sm shadow-cyan-400/50'
                      : 'w-2 bg-white hover:bg-orange-50'
                      }`}
                    aria-label={`Select Pricing Pillar ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. MISSION, VISION & VALUES */}
      <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
        <div className="container-app">
          <SectionHeading
            eyebrow="What Drives Us"
            title="Our Mission, Vision & Values"
            animationType="wave-drift"
            index={4}
          />

          {/* Liquid Morphing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                desc: 'To provide fast, reliable, and affordable appliance repair that makes everyday life easier for every household we serve.',
                color: 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border-slate-200',
                badge: 'Commitment to Homes',
                activeGlow: 'shadow-orange-500/30 border-[#fc6102]',
              },
              {
                icon: Eye,
                title: 'Our Vision',
                desc: 'To be Coimbatore\'s most trusted name in home appliance care, known for quality workmanship and genuine customer service.',
                color: 'bg-sky-500/20 text-sky-300 border-sky-400/30',
                badge: 'Leadership & Quality',
                activeGlow: 'shadow-sky-500/30 border-sky-400',
              },
              {
                icon: Heart,
                title: 'Our Values',
                desc: 'Honesty, transparency, and respect — in every quote we give, every repair we make, and every home we visit.',
                color: 'bg-orange-50 text-[#fc6102] border-orange-200 text-amber-300 border-orange-200',
                badge: 'Ethics & Integrity',
                activeGlow: 'shadow-orange-500/30 border-[#fc6102]',
              },
            ].map((item, i) => {
              const isActive = activePillar === i;
              const isHovered = hoveredPillar === i;
              const liquidMorphClass = ['animate-liquid-morph-1', 'animate-liquid-morph-2', 'animate-liquid-morph-3'][i % 3];

              const liquidHoverShapes = [
                '56px 32px 60px 36px / 36px 58px 34px 56px',
                '34px 58px 36px 56px / 54px 36px 58px 34px',
                '58px 36px 52px 40px / 38px 56px 38px 54px',
              ];

              const liquidActiveShapes = [
                '44px 58px 38px 54px / 56px 38px 54px 42px',
                '56px 38px 54px 42px / 42px 56px 38px 54px',
                '38px 54px 44px 58px / 54px 42px 56px 38px',
              ];

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => {
                    setActivePillar(i);
                    setHoveredPillar(i);
                  }}
                  onMouseLeave={() => setHoveredPillar(null)}
                  onClick={() => setActivePillar(i)}
                  style={{
                    borderRadius: isHovered
                      ? liquidHoverShapes[i]
                      : isActive
                      ? liquidActiveShapes[i]
                      : undefined,
                    transition: 'border-radius 0.75s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease, border-color 0.4s ease',
                  }}
                  className={`p-7 sm:p-8 border group cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                    !isHovered && !isActive ? liquidMorphClass : ''
                  } ${
                    isActive
                      ? `bg-white ${item.activeGlow} shadow-2xl -translate-y-2 ring-2 ring-cyan-400/40`
                      : 'bg-white border-slate-200 hover:border-[#fc6102] hover:bg-white hover:shadow-2xl hover:shadow-orange-500/20 hover:-translate-y-2'
                  }`}
                >
                  {/* Internal Liquid Radial Gradient Glow */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,240,255,0.12)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-cyan-400/10 blur-xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-5">
                      <span className={`inline-flex items-center justify-center w-14 h-14 ${item.color} border transition-all duration-500 shadow-md animate-liquid-icon group-hover:scale-110`}>
                        <item.icon className="w-6 h-6" />
                      </span>
                      <span className="text-[10px] font-bold text-[#fc6102] bg-slate-50 px-2.5 py-1 rounded-full border border-slate-200 group-hover:border-slate-300 transition-colors">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#004fa0] mb-3 group-hover:text-[#fc6102] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.desc}</p>
                  </div>

                  <div className="relative z-10 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-[#fc6102]">
                    <span>Hap Serv Promise</span>
                    <span className={`w-2 h-2 rounded-full bg-cyan-400 ${isActive ? 'animate-ping' : ''}`} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="py-16 md:py-24 bg-white relative">
        <div className="container-app">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="The Hap Serv Difference"
            subtitle="Four reasons families across Coimbatore trust us with their appliances."
            animationType="slide-up"
            index={5}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {differenceItems.map((item, i) => {
              const isSelected = activeDiff === i;
              return (
                <motion.div
                  layoutId={`diff-card-${item.id}`}
                  key={item.id}
                  onClick={() => setSelectedDiff(item)}
                  onMouseEnter={() => setActiveDiff(i)}
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className={`p-6 rounded-2xl border transition-all duration-300 text-center cursor-pointer group relative overflow-hidden ${isSelected
                    ? 'bg-white border-[#fc6102] shadow-xl shadow-orange-500/20 ring-2 ring-[#fc6102]/30'
                    : 'bg-slate-50 border-blue-400/20 hover:border-[#fc6102] hover:bg-white hover:shadow-lg'
                    }`}
                >
                  <motion.span
                    layoutId={`diff-icon-wrapper-${item.id}`}
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 transition-all duration-300 ${isSelected
                      ? 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-white scale-110 shadow-md shadow-orange-500/30'
                      : 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white'
                      }`}
                  >
                    <item.icon className="w-6 h-6" />
                  </motion.span>
                  <motion.h3
                    layoutId={`diff-title-${item.id}`}
                    className="text-base font-bold text-[#004fa0] mb-2 group-hover:text-[#fc6102] transition-colors"
                  >
                    {item.title}
                  </motion.h3>
                  <motion.p
                    layoutId={`diff-desc-${item.id}`}
                    className="text-sm text-slate-600 leading-relaxed"
                  >
                    {item.desc}
                  </motion.p>
                </motion.div>
              );
            })}
          </div>

          {/* Morphing Detail Panel / Modal */}
          <AnimatePresence>
            {selectedDiff && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setSelectedDiff(null)}
                  className="fixed inset-0 bg-slate-900/60 backdrop-blur-md"
                />

                {/* Morphed Card into Detail Panel */}
                <motion.div
                  layoutId={`diff-card-${selectedDiff.id}`}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="relative w-full max-w-lg bg-white border-2 border-[#fc6102] rounded-3xl p-8 md:p-10 shadow-2xl shadow-orange-500/30 text-center z-10 overflow-hidden"
                >
                  {/* Ambient Glows */}
                  <div className="absolute -top-24 -left-24 w-48 h-48 bg-orange-50 text-[#fc6102] border-orange-200 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedDiff(null)}
                    className="absolute top-4 right-4 p-2.5 rounded-full bg-blue-900/60 hover:bg-cyan-500 text-slate-600 hover:text-white transition-all duration-200 border border-slate-200 hover:border-cyan-300 focus:outline-none"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Morphed Icon */}
                  <motion.span
                    layoutId={`diff-icon-wrapper-${selectedDiff.id}`}
                    className="inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-6 bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/40"
                  >
                    <selectedDiff.icon className="w-10 h-10" />
                  </motion.span>

                  {/* Morphed Title */}
                  <motion.h3
                    layoutId={`diff-title-${selectedDiff.id}`}
                    className="text-2xl md:text-3xl font-extrabold text-[#004fa0] mb-4 tracking-tight"
                  >
                    {selectedDiff.title}
                  </motion.h3>

                  {/* Morphed Description */}
                  <motion.p
                    layoutId={`diff-desc-${selectedDiff.id}`}
                    className="text-base md:text-lg text-[#004fa0] leading-relaxed max-w-md mx-auto mb-8"
                  >
                    {selectedDiff.desc}
                  </motion.p>

                  {/* Dismiss / Close Action */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: 0.1, duration: 0.2 }}
                  >
                    <button
                      onClick={() => setSelectedDiff(null)}
                      className="px-6 py-2.5 rounded-xl bg-orange-50 text-[#fc6102] border-orange-200 hover:bg-cyan-500 text-[#fc6102] hover:text-white border border-slate-200 text-sm font-semibold transition-all duration-200 shadow-sm"
                    >
                      Close
                    </button>
                  </motion.div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 7. SERVICE AREAS */}
      <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200 overflow-hidden">
        <div className="container-app text-center">
          <SectionHeading
            eyebrow="Where We Work"
            title="Areas We Serve"
            subtitle="We operate in and around Coimbatore, Pollachi, and Mettupalayam — bringing doorstep repair to your area."
            animationType="flip-3d"
            index={6}
          />

          {/* Interactive Road Experience with 3 Locations */}
          <div
            onMouseEnter={() => setIsAreaRoadHovered(true)}
            onMouseLeave={() => setIsAreaRoadHovered(false)}
            className="max-w-3xl mx-auto my-8 relative"
          >
            {/* The 3 Locations Placed Along the Road */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 mb-3 sm:mb-4 relative z-10">
              {contactInfo.serviceAreas.map((area) => {
                const isSelected = selectedArea === area;
                return (
                  <div key={area} className="flex flex-col items-center">
                    <motion.button
                      onClick={() => setSelectedArea(area)}
                      animate={{
                        scale: isSelected ? 1.08 : 1,
                        y: isSelected ? -4 : 0,
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className={`w-full flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 p-3 sm:px-6 sm:py-4 rounded-2xl border transition-all duration-300 cursor-pointer text-center relative ${isSelected
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-300 shadow-xl shadow-orange-500/40 ring-2 ring-orange-400/50'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#fc6102] hover:text-[#fc6102] hover:bg-orange-50'
                        }`}
                    >
                      <span className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl transition-colors ${isSelected ? 'bg-white/20 text-white' : 'bg-orange-50 text-[#fc6102]'
                        }`}>
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                      </span>
                      <span className="text-xs sm:text-base font-bold truncate max-w-full">{area}</span>
                    </motion.button>

                    {/* Milestone Pin connector dropping down to the road */}
                    <div className="flex flex-col items-center mt-2 pointer-events-none">
                      <motion.div
                        animate={{
                          height: isSelected ? 20 : 12,
                          backgroundColor: isSelected ? '#fc6102' : '#004fa0',
                        }}
                        className="w-0.5 transition-all"
                      />
                      <motion.div
                        animate={{
                          scale: isSelected ? [1, 1.35, 1] : 1,
                        }}
                        transition={{ repeat: isSelected ? Infinity : 0, duration: 1.8 }}
                        className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${isSelected
                          ? 'border-[#fc6102] bg-[#fc6102] shadow-lg shadow-orange-500/40'
                          : 'border-slate-300 bg-white'
                          }`}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* The Road Highway */}
            <div className="relative w-full h-24 sm:h-28 rounded-2xl bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 border-y-4 border-[#fc6102]/40 shadow-2xl overflow-hidden my-4 flex items-center">
              {/* Road Asphalt Texture */}
              <div className="absolute inset-0 bg-[radial-gradient(#475569_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

              {/* Road Curbs (Top & Bottom Glowing Edges) */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400/40 via-[#fc6102]/60 to-amber-400/40" />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400/40 via-[#fc6102]/60 to-amber-400/40" />

              {/* Road Centerline (Glowing Dashed Line) */}
              <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-0 border-t-2 sm:border-t-4 border-dashed border-[#fc6102]/70 shadow-[0_0_8px_rgba(251,191,36,0.6)]" />

              {/* Active Route Glow Line filled from start to current location */}
              <motion.div
                className="absolute top-1/2 left-0 -translate-y-1/2 h-1 bg-gradient-to-r from-orange-500 via-amber-400 to-[#fc6102] shadow-[0_0_12px_rgba(252,97,2,0.8)]"
                initial={false}
                animate={{
                  width: selectedArea === 'Coimbatore' ? '16.666%' : selectedArea === 'Pollachi' ? '50%' : '83.333%',
                }}
                transition={{ type: 'spring', stiffness: 100, damping: 18 }}
              />

              {/* Road Milestone Station Dots on the Road itself */}
              <div className="absolute top-1/2 left-[16.666%] -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#fc6102]/40 bg-white pointer-events-none" />
              <div className="absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#fc6102]/40 bg-white pointer-events-none" />
              <div className="absolute top-1/2 left-[83.333%] -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#fc6102]/40 bg-white pointer-events-none" />

              {/* Hap Serv Service Vehicle driving along the road */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 z-20 pointer-events-none"
                initial={false}
                animate={{
                  left: selectedArea === 'Coimbatore' ? '16.666%' : selectedArea === 'Pollachi' ? '50%' : '83.333%',
                  x: '-50%',
                }}
                transition={{
                  type: 'spring',
                  stiffness: 90,
                  damping: 17,
                }}
              >
                {/* Hap Serv Vehicle with Zoom Animation when Reached Location */}
                <motion.div
                  key={selectedArea}
                  initial={{ scale: 0.8 }}
                  animate={{
                    scale: [0.8, 1.48, 1.15],
                  }}
                  transition={{
                    duration: 0.65,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  className="relative flex items-center justify-center"
                >
                  {/* Arrival Sonar Shockwave */}
                  <motion.div
                    key={`ripple-${selectedArea}`}
                    initial={{ scale: 0.4, opacity: 1 }}
                    animate={{ scale: 2.8, opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#fc6102] bg-cyan-400/25 pointer-events-none"
                  />

                  {/* Headlight beam */}
                  <div
                    className="absolute left-full top-1/2 -translate-y-1/2 w-16 sm:w-24 h-10 bg-gradient-to-r from-amber-300/40 via-amber-200/20 to-transparent pointer-events-none blur-[1px]"
                    style={{ clipPath: 'polygon(0% 40%, 100% 0%, 100% 100%, 0% 60%)' }}
                  />

                  {/* Service Van Body */}
                  <div className="relative flex items-center gap-2 bg-gradient-to-r from-[#004fa0] via-[#003d7c] to-[#004fa0] p-1.5 sm:p-2 pr-3 sm:pr-4 rounded-2xl border-2 border-[#fc6102] shadow-xl shadow-blue-950/40">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-md">
                      <img
                        src="/images/logo.png"
                        alt="Hap Serv"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        <span className="text-[11px] sm:text-xs font-black tracking-wide text-white">HAP SERV</span>
                      </div>
                      <span className="text-[9px] sm:text-[10px] font-semibold text-[#fc6102] block -mt-0.5">Doorstep Van</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Selected Area Coverage Insight */}
          <div className="max-w-xl mx-auto p-6 rounded-2xl bg-white border border-slate-200 shadow-2xl animate-fade-in">
            <p className="text-base font-bold text-[#004fa0] mb-1">
              ⚡ Rapid Doorstep Service in <span className="text-[#fc6102]">{selectedArea}</span>
            </p>
            <p className="text-xs sm:text-sm text-slate-600 mb-4">
              Technicians stationed nearby with spare parts for fast same-day dispatch.
            </p>
            <div className="flex items-center justify-center gap-3">
              <a
                href={`tel:+91${contactInfo.phones[0]}`}
                className="px-5 py-2.5 rounded-xl bg-slate-50 hover:bg-orange-50 text-[#004fa0] border border-slate-200 text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" /> Call for {selectedArea} Service
              </a>
              <a
                href={getWhatsAppUrl(`Hello Hap Serv, I would like to book doorstep service for ${selectedArea}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/25 flex items-center gap-1.5 border border-emerald-300/30"
              >
                <span>Book on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SERVICES OVERVIEW */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-app">
          <SectionHeading
            eyebrow="What We Do"
            title="Services We Offer"
            subtitle="Tap any service to learn more about what we fix and how we can help."
            animationType="pop-spring"
            index={7}
          />

          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.slug}
                  onClick={() => navigate(`/${service.slug}`)}
                  className="group flex items-center gap-3 px-6 py-4 rounded-2xl bg-white border border-slate-200 hover:border-[#fc6102] hover:bg-orange-50 hover:shadow-xl hover:shadow-orange-500/20 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-orange-500 group-hover:text-white transition-all duration-300">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-bold text-[#004fa0] group-hover:text-white transition-colors">
                    {service.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#fc6102] group-hover:translate-x-1 transition-all" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. BOTTOM CTA */}
      <CTASection
        navigate={navigate}
        title="Let's Get Your Appliance Working Again"
        subtitle="Reach out today for fast, professional repair service at your doorstep — 24/7, with a 3-month warranty."
      />
    </>
  );
}
