import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Clock,
  Wrench,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Check,
  Cpu,
  ChevronRight,
  PhoneCall,
  Loader2,
  MessageSquare,
} from 'lucide-react';
import { BrandInfo } from '@/data/brands';
import { ServiceInfo, contactInfo } from '@/data/services';
import BrandLogo from '@/components/BrandLogo';
import RunningWording from '@/components/RunningWording';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const applianceImages: Record<string, string> = {
  'ac-service': '/images/appliances/ac.jpg',
  'washing-machine-service': '/images/appliances/washing-machine.jpg',
  'refrigerator-service': '/images/appliances/refrigerator.jpg',
  'tv-service': '/images/appliances/tv.jpg',
  'microwave-oven-service': '/images/appliances/microwave.jpg',
};

const brandApplianceImages: Record<string, string> = {
  // Siemens
  'siemens-washing-machine-service': '/images/appliances/siemens-washing-machine.png',
  'siemens-washing-machine': '/images/appliances/siemens-washing-machine.png',
  'seimens-washing-machine-service': '/images/appliances/siemens-washing-machine.png',
  'seimens-washing-machine': '/images/appliances/siemens-washing-machine.png',
  'siemens-microwave-oven-service': '/images/appliances/siemens-microwave.jpg',
  'seimens-microwave-oven-service': '/images/appliances/siemens-microwave.jpg',
  'siemens-microwave-service': '/images/appliances/siemens-microwave.jpg',
  'seimens-microwave-service': '/images/appliances/siemens-microwave.jpg',

  // Samsung
  'samsung-ac-service': '/images/appliances/samsung-ac.png',
  'samsung-washing-machine-service': '/images/appliances/samsung-washing-machine.jpg',
  'samsung-washing-machine': '/images/appliances/samsung-washing-machine.jpg',
  'samsung-microwave-oven-service': '/images/appliances/samsung-microwave.png',
  'samsung-microwave-service': '/images/appliances/samsung-microwave.png',

  // LG
  'lg-ac-service': '/images/appliances/lg-ac.png',
  'lg-washing-machine-service': '/images/appliances/lg-washing-machine.png',
  'lg-washing-machine': '/images/appliances/lg-washing-machine.png',
  'lg-microwave-oven-service': '/images/appliances/lg-microwave.jpg',
  'lg-microwave-service': '/images/appliances/lg-microwave.jpg',

  // Bosch
  'bosch-washing-machine-service': '/images/appliances/bosch-washing-machine.png',
  'bosch-washing-machine': '/images/appliances/bosch-washing-machine.png',

  // IFB
  'ifb-washing-machine-service': '/images/appliances/ifb-washing-machine.png',
  'ifb-washing-machine': '/images/appliances/ifb-washing-machine.png',
  'ifb-microwave-oven-service': '/images/appliances/ifb-microwave.png',
  'ifb-microwave-service': '/images/appliances/ifb-microwave.png',

  // Godrej
  'godrej-washing-machine-service': '/images/appliances/godrej-washing-machine.png',
  'godrej-washing-machine': '/images/appliances/godrej-washing-machine.png',
  'godrej-ac-service': '/images/appliances/godrej-ac.png',
  'godrej-ac': '/images/appliances/godrej-ac.png',
  'godrej-refrigerator-service': '/images/appliances/godrej-refrigerator.png',
  'godrej-refrigerator': '/images/appliances/godrej-refrigerator.png',
  'godrej-microwave-oven-service': '/images/appliances/godrej-microwave.jpg',
  'godrej-microwave-service': '/images/appliances/godrej-microwave.jpg',

  // Whirlpool
  'whirlpool-ac-service': '/images/appliances/whirlpool-ac.jpg',
  'whirlpool-ac': '/images/appliances/whirlpool-ac.jpg',
  'whirlpool-refrigerator-service': '/images/appliances/whirlpool-refrigerator.png',
  'whirlpool-refrigerator': '/images/appliances/whirlpool-refrigerator.png',

  // Daikin
  'daikin-ac-service': '/images/appliances/daikin-ac.png',
  'daikin-ac': '/images/appliances/daikin-ac.png',

  // O-General
  'o-general-ac-service': '/images/appliances/o-general-ac.png',
  'o-general-ac': '/images/appliances/o-general-ac.png',
  'ogeneral-ac-service': '/images/appliances/o-general-ac.png',
  'ogeneral-ac': '/images/appliances/o-general-ac.png',

  // Sony
  'sony-tv-service': '/images/appliances/sony-tv.png',
  'sony-tv': '/images/appliances/sony-tv.png',

  // Mi
  'mi-tv-service': '/images/appliances/mi-tv.png',
  'mi-tv': '/images/appliances/mi-tv.png',
};

type BrandAppliancePageProps = {
  brand: BrandInfo;
  service: ServiceInfo;
  navigate: (path: string) => void;
};

export default function BrandAppliancePage({
  brand,
  service,
  navigate,
}: BrandAppliancePageProps) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [activeStep, setActiveStep] = useState(0);
  const [isProcessHovered, setIsProcessHovered] = useState(false);

  useEffect(() => {
    if (isProcessHovered) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 4500);
    return () => clearInterval(timer);
  }, [isProcessHovered]);

  const applianceData =
    brand.popularAppliances.find((a) => a.serviceSlug === service.slug) ||
    brand.popularAppliances[0];

  const pageTitle = `${brand.name} ${service.title}`;
  const brandKey = `${brand.id}-${service.slug}`;
  const heroImage =
    brandApplianceImages[brandKey] ||
    applianceImages[service.slug] ||
    '/images/appliances/ac.jpg';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;

    setStatus('submitting');

    const lines = [
      'Hello Hap Serv, I would like to book a doorstep service request:',
      `• Brand: ${brand.name}`,
      `• Appliance: ${service.title}`,
      `• Customer Name: ${form.name.trim()}`,
      `• Phone: ${form.phone.trim()}`,
    ];
    if (form.message.trim()) {
      lines.push(`• Fault / Details: ${form.message.trim()}`);
    } else {
      lines.push('• Details: Please schedule an appointment for doorstep repair.');
    }
    const whatsappMsg = lines.join('\n');
    const whatsappUrl = getWhatsAppUrl(whatsappMsg);

    window.open(whatsappUrl, '_blank');

    try {
      await supabase.from('contact_requests').insert({
        name: form.name.trim(),
        phone: form.phone.trim(),
        service: `${brand.name} ${service.title}`,
        message: form.message.trim() || `Booking for ${brand.name} ${service.title}`,
      });
    } catch (err) {
      console.warn('Backup sync note:', err);
    }

    setStatus('success');
    setForm({ name: '', phone: '', message: '' });
    setTimeout(() => setStatus('idle'), 6000);
  };

  return (
    <div className="bg-white text-slate-800">
      {/* 1. BREADCRUMBS & TOP NAV */}
      <div className="bg-slate-50 border-b border-slate-200 py-3">
        <div className="container-app">
          <nav className="flex items-center gap-1.5 text-xs text-slate-600 font-medium overflow-x-auto whitespace-nowrap">
            <button onClick={() => navigate('/')} className="hover:text-[#fc6102] transition-colors">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <button onClick={() => navigate(`/${service.slug}`)} className="hover:text-[#fc6102] transition-colors">
              {service.title}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span className="text-[#004fa0] font-bold">{pageTitle}</span>
          </nav>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50/20 py-12 md:py-20 border-b border-slate-200">
        <div className="container-app relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Content Column */}
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              {/* Brand Logo & Guarantee Tag */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <div className="p-2.5 rounded-2xl bg-white shadow-xl border border-white/20 inline-flex items-center justify-center">
                  <BrandLogo brand={brand.id} className="h-7 w-auto" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Spare Parts Guarantee
                </span>
              </div>

              {/* Main Headline with Running Motion Animation */}
              <RunningWording
                as="h1"
                animationType="flip-3d"
                delay={0.08}
                stagger={0.065}
                className="text-3xl sm:text-4xl md:text-5xl font-black text-[#004fa0] leading-tight mb-4 tracking-tight"
              >
                {brand.name} {service.title} in Coimbatore
              </RunningWording>

              {/* Subtitle with Running Motion Animation */}
              <RunningWording
                as="p"
                animationType="slide-right"
                delay={0.3}
                stagger={0.035}
                className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6"
              >
                Specialized doorstep service & repairs for {brand.name} {service.shortTitle} models.
                We provide same-day troubleshooting, genuine spare parts, and a 3-month comprehensive warranty across all Coimbatore neighborhoods.
              </RunningWording>

              {/* Key Brand Technologies Pills */}
              <div className="mb-8">
                <p className="text-[11px] font-bold text-[#fc6102] uppercase tracking-wider mb-2">
                  Specialized {brand.name} Technologies Handled:
                </p>
                <div className="flex flex-wrap gap-2">
                  {applianceData.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200 text-[#004fa0] text-xs font-semibold shadow-xs"
                    >
                      <Cpu className="w-3.5 h-3.5 text-[#fc6102]" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href={`tel:+91${contactInfo.phones[0]}`}
                  className="flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-[#004fa0] font-bold text-sm shadow-xl shadow-orange-500/30 transition-all hover:scale-102 border border-amber-300/40"
                >
                  <PhoneCall className="w-4 h-4 animate-bounce" />
                  <span>Call {brand.name} Expert: {contactInfo.phones[0]}</span>
                </a>
                <a
                  href={getWhatsAppUrl(`Hello Hap Serv, I would like to book doorstep service for ${brand.name} ${service.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-[#004fa0] font-bold text-sm shadow-md shadow-emerald-500/25 transition-all hover:scale-102 border border-emerald-300/30"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap gap-5 text-xs text-slate-600 font-semibold">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[3]" /> Arrives in 45-60 Mins
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[3]" /> 3-Month Warranty
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[3]" /> 100% Genuine Spares
                </span>
              </div>
            </motion.div>

            {/* Right Showcase Column */}
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-orange-50 text-[#fc6102] border-orange-200 rounded-3xl blur-2xl animate-pulse-glow pointer-events-none" />

                {/* Framed Appliance Card */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-200 bg-neutral-900 group">
                  <img
                    src={heroImage}
                    alt={`${brand.name} ${service.title}`}
                    className="w-full h-80 sm:h-96 object-contain p-3.5 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md text-white text-xs font-bold border border-white/20 flex items-center gap-2">
                      <BrandLogo brand={brand.id} variant="icon" className="h-4 w-4" />
                      <span>{brand.name}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white font-mono text-[11px] font-bold shadow-sm">
                      100% GENUINE
                    </span>
                  </div>

                  {/* Bottom Info Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                    <p className="text-lg font-extrabold drop-shadow-md">
                      {applianceData.headline}
                    </p>
                    <p className="text-xs text-slate-200 mt-1 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#fc6102]" />
                      Doorstep Service Available 24/7 Across Coimbatore
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. GENUINE SPARE PARTS & 4-STEP REPAIR WORKFLOW (EXPANDING ACCORDION CARDS) */}
      <section className="py-16 md:py-24 bg-slate-50 border-b border-slate-200 overflow-hidden">
        <div className="container-app">
          <div className="max-w-3xl mx-auto text-center mb-10 md:mb-14">
            <span className="text-xs font-bold text-[#fc6102] uppercase tracking-widest block mb-2">
              Our Process
            </span>
            <RunningWording
              as="h2"
              animationType="pop-spring"
              delay={0.1}
              stagger={0.065}
              className="text-2xl sm:text-3xl md:text-4xl font-black text-[#004fa0] tracking-tight"
            >
              How We Service Your {brand.name} {service.shortTitle}
            </RunningWording>
            <RunningWording
              as="p"
              animationType="slide-up"
              delay={0.3}
              stagger={0.035}
              className="text-slate-600 text-sm sm:text-base mt-2"
            >
              Transparent, professional 4-step repair process with zero surprise costs.
            </RunningWording>
          </div>

          {/* Horizontal Expanding Accordion Container */}
          <div
            onMouseEnter={() => setIsProcessHovered(true)}
            onMouseLeave={() => setIsProcessHovered(false)}
            className="flex flex-col md:flex-row gap-4 h-auto md:h-[420px] w-full max-w-5xl mx-auto transition-all"
          >
            {[
              {
                step: '01',
                icon: Wrench,
                image: '/images/process/diagnostics.jpg',
                title: 'Inspection & Diagnostics',
                desc: `Detailed diagnostic using ${brand.name} calibrated test instruments to detect the root cause.`,
              },
              {
                step: '02',
                icon: CheckCircle2,
                image: '/images/process/quote.jpg',
                title: 'Upfront Transparent Quote',
                desc: `All-inclusive quotation provided before any repair starts, covering labour, call-out, and spare parts.`,
              },
              {
                step: '03',
                icon: Cpu,
                image: '/images/process/repair.jpg',
                title: 'Genuine Repair',
                desc: `Repairs carried out using 100% genuine ${brand.name} replacement components.`,
              },
              {
                step: '04',
                icon: ShieldCheck,
                image: '/images/process/warranty.jpg',
                title: '3-Month Warranty Test',
                desc: `Complete operational check and formal 3-month warranty certificate delivered before leaving.`,
              },
            ].map((step, i) => {
              const isExpanded = activeStep === i;
              const Icon = step.icon;

              return (
                <motion.div
                  layout
                  key={step.step}
                  onClick={() => setActiveStep(i)}
                  onMouseEnter={() => setActiveStep(i)}
                  transition={{
                    layout: { duration: 0.5, ease: [0.25, 1, 0.5, 1] },
                  }}
                  className={`relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 border group select-none flex flex-col justify-between ${
                    isExpanded
                      ? 'md:flex-[3] border-[#fc6102] shadow-2xl shadow-orange-500/20 ring-2 ring-[#fc6102]/30 p-6 sm:p-8 min-h-[260px] md:min-h-0'
                      : 'md:flex-1 border-slate-200 hover:border-[#fc6102]/50 p-5 sm:p-6 min-h-[90px] md:min-h-0'
                  }`}
                >
                  {/* High Quality, Crisp Unblurred Image */}
                  <img
                    src={step.image}
                    alt={step.title}
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                      isExpanded
                        ? 'scale-100 group-hover:scale-105'
                        : 'scale-105 brightness-60 contrast-110 group-hover:brightness-80'
                    }`}
                  />

                  {/* High-Contrast Gradient Overlay: Keeps image clearly visible while preserving 100% text readability */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
                      isExpanded
                        ? 'bg-gradient-to-t from-black/80 via-black/40 to-transparent'
                        : 'bg-gradient-to-t from-black/90 via-black/60 to-black/30'
                    }`}
                  />

                  {/* Top Row: Floating Glass Icon Badge on left, Glass Step Number on right */}
                  <div className="flex items-center justify-between w-full mb-4 relative z-10">
                    <span
                      className={`inline-flex items-center justify-center rounded-2xl transition-all duration-300 ${
                        isExpanded
                          ? 'w-12 h-12 bg-[#fc6102] text-white shadow-lg shadow-orange-500/30 scale-105'
                          : 'w-10 h-10 bg-white/80 backdrop-blur-md border border-white/20 text-[#fc6102] group-hover:bg-[#fc6102] group-hover:text-white group-hover:border-[#fc6102]'
                      }`}
                    >
                      <Icon className={isExpanded ? 'w-6 h-6' : 'w-5 h-5'} />
                    </span>
                    <span
                      className={`font-black font-mono px-3 py-1 rounded-xl backdrop-blur-md transition-all duration-300 ${
                        isExpanded
                          ? 'text-2xl sm:text-3xl text-[#fc6102] bg-white/95 border border-[#fc6102]/50 shadow-md'
                          : 'text-lg sm:text-xl text-slate-800 bg-white/90 border border-slate-200 group-hover:text-[#fc6102]'
                      }`}
                    >
                      {step.step}
                    </span>
                  </div>

                  {/* Middle / Bottom Content */}
                  <div className="relative z-10">
                    {isExpanded ? (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.1 }}
                      >
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#004fa0] mb-2.5 tracking-tight drop-shadow-md">
                          {step.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#004fa0] leading-relaxed max-w-lg drop-shadow">
                          {step.desc}
                        </p>
                      </motion.div>
                    ) : (
                      <div className="pt-2">
                        <h3 className="text-base font-bold text-[#004fa0] truncate max-w-full group-hover:text-[#fc6102] transition-colors drop-shadow">
                          {step.title}
                        </h3>
                        <p className="text-xs text-slate-300 truncate max-w-full hidden md:block mt-1 drop-shadow">
                          {step.desc}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Step Progress Indicators Below */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {[0, 1, 2, 3].map((idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeStep === idx
                    ? 'w-10 bg-gradient-to-r from-[#fc6102] to-amber-500 shadow-md shadow-orange-500/30'
                    : 'w-2.5 bg-slate-300 hover:bg-[#fc6102]/50'
                }`}
                aria-label={`Go to step 0${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BOOKING FORM SECTION */}
      <section id="booking-section" className="py-16 md:py-24 bg-white">
        <div className="container-app max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-2xl text-slate-800"
          >
            <div className="text-center mb-8">
              <span className="text-xs font-bold text-[#fc6102] uppercase tracking-widest block mb-1">
                Fast Doorstep Booking
              </span>
              <RunningWording
                as="h2"
                animationType="wave-drift"
                delay={0.1}
                stagger={0.065}
                className="text-2xl sm:text-3xl font-black text-[#004fa0]"
              >
                Book {brand.name} {service.title}
              </RunningWording>
              <RunningWording
                as="p"
                animationType="slide-right"
                delay={0.3}
                stagger={0.035}
                className="text-slate-600 text-sm mt-1"
              >
                Technicians on duty across Coimbatore. Fill in your details for an immediate callback.
              </RunningWording>
            </div>

            {status === 'success' && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-950/80 border border-emerald-400 flex items-center gap-3 animate-fade-in shadow-md">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-emerald-200">Booking Opened in WhatsApp!</p>
                  <p className="text-xs text-emerald-300/90">Your details have been forwarded to our WhatsApp team (9943893668).</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#fc6102] uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Anand Kumar"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#fc6102] focus:ring-4 focus:ring-cyan-400/20 transition-all shadow-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#fc6102] uppercase tracking-wider mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. 9876543210"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#fc6102] focus:ring-4 focus:ring-cyan-400/20 transition-all shadow-md"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#fc6102] uppercase tracking-wider mb-1.5">
                  Describe Fault / Model
                </label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={`e.g. My ${brand.name} ${service.shortTitle} is showing error code...`}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#fc6102] focus:ring-4 focus:ring-cyan-400/20 transition-all resize-none shadow-md"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-[#004fa0] font-bold text-sm sm:text-base shadow-xl shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] border border-emerald-300/30"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Opening WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-5 h-5" />
                    <span>Book Directly via WhatsApp (9943893668)</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
