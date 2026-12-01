import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  Settings,
  ShieldCheck,
  ArrowRight,
  Clock,
  Wrench,
  Check,
  Sparkles,
  Phone,
} from 'lucide-react';
import type { ServiceInfo } from '@/data/services';
import { contactInfo } from '@/data/services';
import SectionHeading from '@/components/SectionHeading';
import RunningWording from '@/components/RunningWording';
import CTASection from '@/components/CTASection';
import { getWhatsAppUrl } from '@/lib/whatsapp';

const serviceImages: Record<string, string> = {
  'ac-service': '/images/appliances/ac.jpg',
  'washing-machine-service': '/images/appliances/washing-machine.jpg',
  'refrigerator-service': '/images/appliances/refrigerator.jpg',
  'tv-service': '/images/appliances/tv.jpg',
  'microwave-oven-service': '/images/appliances/microwave.jpg',
};

type ServiceDetailProps = {
  service: ServiceInfo;
  navigate: (path: string) => void;
};

export default function ServiceDetail({ service, navigate }: ServiceDetailProps) {
  const Icon = service.icon;

  // Interactive States
  const [selectedIssue, setSelectedIssue] = useState<number>(0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isProcessHovered, setIsProcessHovered] = useState<boolean>(false);
  const [activeFeature, setActiveFeature] = useState<number | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string>(service.brands[0] || 'LG');

  // Stepper auto-cycling animation with pause on hover
  useEffect(() => {
    if (isProcessHovered || !service.process || service.process.length === 0) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % service.process.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isProcessHovered, service.process.length]);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50/20 pt-12 pb-16 md:pt-20 md:pb-24 border-b border-slate-200">
        {/* Animated Background Glow Blobs */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-orange-50 text-[#fc6102] border-orange-200 rounded-full blur-3xl animate-pulse-glow pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl animate-pulse-soft pointer-events-none" />

        <div className="container-app relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

            {/* Left Column: Heading & CTAs */}
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-[#fc6102] border-orange-200 backdrop-blur-md border border-slate-200 text-[#fc6102] text-sm font-semibold mb-5 shadow-xs hover:scale-105 transition-transform cursor-default">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse-soft" />
                <span>{service.tagline}</span>
              </div>

              {/* Main Headline with Running Motion Animation */}
              <RunningWording
                as="h1"
                animationType="slide-up"
                delay={0.08}
                stagger={0.065}
                className="text-3xl sm:text-4xl md:text-5xl font-black text-[#004fa0] text-balance leading-tight mb-5"
              >
                {service.title}
              </RunningWording>

              {/* Description with Running Motion Animation */}
              <RunningWording
                as="p"
                animationType="slide-right"
                delay={0.3}
                stagger={0.035}
                className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
              >
                {service.description}
              </RunningWording>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <a
                  href={`tel:+91${contactInfo.phones[0]}`}
                  className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-[#004fa0] font-bold transition-all hover:scale-105 shadow-xl shadow-orange-500/30 w-full sm:w-auto group border border-amber-300/40"
                >
                  <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span>Call {contactInfo.phones[0]}</span>
                </a>
                <a
                  href={getWhatsAppUrl(`Hello Hap Serv, I would like to book ${service.title} at my doorstep.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-[#004fa0] font-bold hover:from-emerald-400 hover:to-emerald-500 transition-all hover:scale-105 shadow-lg shadow-emerald-500/25 border border-emerald-300/30 w-full sm:w-auto group"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Quick Guarantees */}
              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 font-medium">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[2.5]" /> Same-Day Doorstep in 60 Mins
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[2.5]" /> 3-Month Warranty
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[2.5]" /> 100% Genuine Spare Parts
                </span>
              </div>
            </motion.div>

            {/* Right Column: Visual Card */}
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex justify-center relative"
            >
              {/* Floating Badge Top Left */}
              <div className="absolute -top-4 -left-3 sm:-left-6 z-20 animate-float">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white backdrop-blur-md shadow-xl border border-slate-200">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-orange-50 text-[#fc6102] border-orange-200 text-amber-400 font-bold text-xs border border-amber-400/30">
                    ⭐ 4.9
                  </span>
                  <div className="text-left">
                    <p className="text-[11px] font-bold text-[#004fa0] leading-tight">Same-Day Service</p>
                    <p className="text-[9px] text-slate-600">In 45-60 Mins</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge Bottom Right */}
              <div className="absolute -bottom-4 -right-2 sm:-right-4 z-20 animate-float-reverse">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white backdrop-blur-md shadow-xl border border-emerald-400/30">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 border-emerald-200 text-emerald-400 border border-emerald-400/30">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div className="text-left">
                    <p className="text-[11px] font-bold text-[#004fa0] leading-tight">3-Month Warranty</p>
                    <p className="text-[9px] text-slate-600">100% Genuine Spares</p>
                  </div>
                </div>
              </div>

              {/* Main Visual Display Card */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 bg-neutral-900 rounded-3xl shadow-2xl border-2 border-slate-200 overflow-hidden hover:shadow-cyan-500/25 transition-all duration-500 group">
                <img
                  src={serviceImages[service.slug] || '/images/appliances/ac.jpg'}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out select-none"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/40 pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                  <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white text-[11px] font-bold border border-white/20 flex items-center gap-1.5 shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>{service.shortTitle} Care</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-md text-white font-mono text-[10px] font-bold">
                    GENUINE SPARES
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-3 left-3 right-3 z-10 text-white">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="p-1.5 rounded-xl bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200 shadow-xs">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-bold drop-shadow-md">
                      {service.shortTitle} Specialist
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-300 font-semibold bg-emerald-950/80 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Technicians Available Now
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="container-app relative z-10">
          <SectionHeading
            eyebrow="What We Offer"
            title={`${service.title} Solutions`}
            subtitle="Comprehensive repair and maintenance services handled by experienced technicians using genuine parts."
            animationType="flip-3d"
            index={1}
          />

          {/* Solution Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {service.features.map((feature, i) => {
              const isFeatureActive = (activeFeature ?? 0) === i;
              const solutionTags = [
                '⚡ Same-Day Doorstep',
                '🛡️ 3-Month Warranty',
                '🔧 100% Genuine Spares',
                '👨‍🔧 Certified Technicians',
                '💰 Fixed Transparent Pricing',
                '⭐ Guaranteed Workmanship',
              ];

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  onClick={() => setActiveFeature(i)}
                  className={`group relative flex flex-col justify-between p-6 rounded-3xl border transition-all duration-300 cursor-pointer overflow-hidden ${isFeatureActive
                      ? 'bg-white border-[#fc6102] shadow-2xl ring-2 ring-cyan-400/30 -translate-y-2'
                      : 'bg-slate-50 border-slate-200 hover:border-[#fc6102]/50 hover:bg-white hover:shadow-xl hover:-translate-y-1.5'
                    }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`flex items-center justify-center w-12 h-12 rounded-2xl transition-all duration-300 shadow-md ${isFeatureActive
                          ? 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-white scale-110 shadow-cyan-500/30'
                          : 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200 group-hover:bg-cyan-500 group-hover:text-white group-hover:scale-105'
                        }`}>
                        <CheckCircle2 className="w-6 h-6 stroke-[2]" />
                      </span>
                      <span className="font-mono text-xs font-bold text-[#fc6102] bg-white px-2.5 py-1 rounded-full border border-slate-200">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className={`text-base font-bold mb-1.5 transition-colors leading-snug ${isFeatureActive ? 'text-[#fc6102]' : 'text-[#004fa0] group-hover:text-[#fc6102]'
                      }`}>
                      {feature}
                    </h3>

                    <p className="text-xs text-slate-500 font-medium mb-4">
                      Doorstep Genuine Service
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-300/20">
                      {solutionTags[i] || '✓ Guaranteed Service'}
                    </span>
                    <span className={`text-xs font-bold flex items-center gap-1 transition-all ${isFeatureActive ? 'text-[#fc6102] translate-x-0.5' : 'text-slate-500 group-hover:text-[#fc6102] group-hover:translate-x-1'
                      }`}>
                      <span>Select</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Live Solution Spotlight Banner */}
          <div className="mt-8 p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-2xl relative overflow-hidden animate-fade-in text-slate-800">
            <div className="flex flex-col md:flex-row items-center justify-between gap-5">
              <div className="flex items-start sm:items-center gap-3.5 text-center sm:text-left">
                <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shrink-0 shadow-md shadow-cyan-500/25">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </span>
                <div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <span className="text-[10px] font-bold text-[#fc6102] bg-slate-50 px-2 py-0.5 rounded-full border border-slate-200 uppercase tracking-wider">
                      Selected Solution
                    </span>
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      Technicians Ready
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-extrabold text-[#004fa0] mt-1">
                    {service.features[activeFeature ?? 0]}
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Doorstep service across Coimbatore with genuine parts and a 3-month warranty.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={`tel:+91${contactInfo.phones[0]}`}
                  className="px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-orange-50 text-[#004fa0] text-xs font-bold transition-all flex items-center gap-1.5 border border-slate-200"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl(`Hello Hap Serv, I would like to book ${service.title} (${service.features[activeFeature ?? 0] || 'Doorstep Service'}).`)}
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

      {/* 3. COMMON ISSUES + HOW WE WORK SECTION */}
      <section className="py-16 md:py-24 bg-slate-50 border-y border-slate-200 relative overflow-hidden">
        <div className="container-app relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

            {/* Left: Issues Matrix (7 cols) */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200 shadow-md">
                  <AlertCircle className="w-6 h-6" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#004fa0]">Common Issues We Fix</h3>
                    <span className="text-[10px] font-bold text-[#fc6102] bg-white px-2 py-0.5 rounded-full border border-slate-200">
                      Live Diagnostic
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Tap any issue below to inspect real-time diagnosis & spares availability
                  </p>
                </div>
              </div>

              {/* Interactive Issue Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-5">
                {service.commonIssues.map((issue, i) => {
                  const isSelected = selectedIssue === i;
                  return (
                    <button
                      key={i}
                      onClick={() => setSelectedIssue(i)}
                      className={`text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center gap-3 relative overflow-hidden group ${isSelected
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-400 shadow-xl shadow-orange-500/25 -translate-y-0.5 scale-[1.01]'
                          : 'bg-white text-[#004fa0] border-slate-200 hover:border-[#fc6102] hover:text-white hover:shadow-md hover:-translate-y-0.5'
                        }`}
                    >
                      <span className={`flex items-center justify-center w-7 h-7 rounded-lg shrink-0 transition-all ${isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-orange-50 text-[#fc6102] border-orange-200 text-amber-300 group-hover:scale-110'
                        }`}>
                        {isSelected ? <Check className="w-4 h-4 stroke-[3]" /> : <AlertCircle className="w-4 h-4" />}
                      </span>
                      <span className={`text-xs sm:text-sm font-semibold leading-snug line-clamp-2 ${isSelected ? 'text-white' : 'text-[#004fa0] group-hover:text-[#fc6102]'
                        }`}>
                        {issue}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Live Diagnostic Result Panel */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xl relative overflow-hidden animate-fade-in text-white">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-xs font-bold text-[#004fa0]">
                      Diagnostic Resolution: <span className="text-[#fc6102] font-extrabold">{service.commonIssues[selectedIssue]}</span>
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-500/40">
                    Spares In Stock
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <p className="text-[10px] font-bold text-slate-500/70 uppercase tracking-wider">Estimated Time</p>
                    <p className="text-xs font-bold text-[#004fa0] mt-0.5 flex items-center justify-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#fc6102]" /> 45 - 60 Mins
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <p className="text-[10px] font-bold text-slate-500/70 uppercase tracking-wider">Spare Parts</p>
                    <p className="text-xs font-bold text-[#004fa0] mt-0.5 flex items-center justify-center gap-1">
                      <Wrench className="w-3.5 h-3.5 text-[#fc6102]" /> 100% Genuine Spares
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <p className="text-[10px] font-bold text-slate-500/70 uppercase tracking-wider">Coverage</p>
                    <p className="text-xs font-bold text-[#004fa0] mt-0.5 flex items-center justify-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 3-Month Warranty
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-200">
                  <span className="text-xs text-slate-600 font-medium text-center sm:text-left">
                    Trained {service.shortTitle} technicians can attend to this fault at your doorstep today.
                  </span>
                  <a
                    href={getWhatsAppUrl(`Hello Hap Serv, I would like to book a repair for ${service.title} fault.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-emerald-500/20 shrink-0 group border border-emerald-300/30"
                  >
                    <span>Fix on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Connected Journey Stepper (5 cols) */}
            <div
              className="lg:col-span-5"
              onMouseEnter={() => setIsProcessHovered(true)}
              onMouseLeave={() => setIsProcessHovered(false)}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200 shadow-md">
                  <Settings className="w-6 h-6" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#004fa0]">How We Work</h3>
                    <span className="text-[10px] font-bold text-[#fc6102] bg-white px-2 py-0.5 rounded-full border border-slate-200">
                      Step by Step
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Our seamless 4-step repair workflow
                  </p>
                </div>
              </div>

              {/* Connected Stepper Timeline */}
              <div className="relative pl-12 sm:pl-14 before:absolute before:left-5 sm:before:left-6 before:top-6 before:bottom-6 before:w-0.5 before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500 before:to-emerald-400 before:rounded-full space-y-4">
                {service.process.map((p, i) => {
                  const isStepActive = activeStep === i;
                  const stepBadges = [
                    'Step 01 • Diagnostics',
                    'Step 02 • Honest Pricing',
                    'Step 03 • Genuine Spares',
                    'Step 04 • Quality Tested',
                  ];

                  return (
                    <div
                      key={i}
                      onClick={() => setActiveStep(i)}
                      className={`relative p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${isStepActive
                          ? 'bg-white border-[#fc6102] shadow-xl ring-2 ring-cyan-400/30 -translate-y-0.5'
                          : 'bg-white border-slate-200 hover:border-[#fc6102]/50 hover:bg-white'
                        }`}
                    >
                      <span className={`absolute -left-12 sm:-left-14 top-4.5 flex items-center justify-center font-bold text-xs rounded-full transition-all duration-300 ${isStepActive
                          ? 'w-10 h-10 bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/40 ring-4 ring-cyan-400/30 scale-110'
                          : 'w-9 h-9 bg-white border-2 border-slate-300/40 text-slate-600'
                        }`}>
                        {i + 1}
                      </span>

                      <div className="flex items-center justify-between mb-1.5">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${isStepActive
                            ? 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200'
                            : 'bg-slate-50 text-slate-500/70'
                          }`}>
                          {stepBadges[i] || `Step 0${i + 1}`}
                        </span>
                        {isStepActive && (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-[#fc6102] animate-fade-in">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                            Active Step
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-base font-bold text-[#004fa0]">{p.step}</p>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{p.detail}</p>

                      {isStepActive && (
                        <div className="h-1 bg-gradient-to-r from-cyan-400 to-amber-400 rounded-full mt-3 animate-fade-in" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. BRANDS SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-app text-center">
          <SectionHeading
            eyebrow="Brands We Service"
            title="Trusted with All Major Brands"
            subtitle="Our technicians are trained to repair all leading appliance brands."
            animationType="pop-spring"
            index={2}
          />

          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-6 max-w-3xl mx-auto">
            {service.brands.map((brand) => {
              const isSelected = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-6 py-3 rounded-2xl text-sm font-bold border transition-all duration-200 cursor-pointer ${isSelected
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-amber-400 shadow-xl shadow-orange-500/25 scale-110'
                      : 'bg-white text-[#004fa0] border-slate-200 hover:border-[#fc6102] hover:text-white hover:scale-105'
                    }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>

          <div className="max-w-xl mx-auto p-4 rounded-xl bg-white border border-slate-200 text-center animate-fade-in shadow-lg">
            <p className="text-xs sm:text-sm text-[#004fa0] font-semibold">
              ⭐ Certified technicians available for <span className="text-[#fc6102] font-bold">{selectedBrand} {service.shortTitle}</span> across Coimbatore
            </p>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE HAP SERV SECTION */}
      <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
        <div className="container-app">
          <SectionHeading
            eyebrow="Why Choose Hap Serv"
            title="Reliable Service, Every Time"
            animationType="wave-drift"
            index={3}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: Wrench,
                title: 'Skilled Technicians',
                desc: 'Experienced and certified professionals for every appliance type.',
                chip: '10+ Yrs Exp',
              },
              {
                icon: ShieldCheck,
                title: 'Genuine Parts',
                desc: 'Only genuine high-grade spare parts used for long-lasting repairs.',
                chip: '3-Month Warranty',
              },
              {
                icon: Clock,
                title: 'Doorstep Service',
                desc: 'Fast turnaround with convenient home visits across Coimbatore.',
                chip: '15-Min Response',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="text-center p-7 rounded-2xl bg-white border border-slate-200 hover:border-[#fc6102] hover:bg-orange-50 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group cursor-default text-white"
              >
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200 mb-4 group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-orange-500 group-hover:text-white transition-all duration-300 shadow-md">
                  <item.icon className="w-6 h-6" />
                </span>
                <h3 className="text-lg font-bold text-[#004fa0] mb-2 group-hover:text-[#fc6102] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.desc}</p>
                <span className="inline-block text-xs font-semibold text-[#fc6102] bg-white px-3 py-1 rounded-full border border-slate-200">
                  ✓ {item.chip}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CTA SECTION */}
      <CTASection
        navigate={navigate}
        title={`Ready to Fix Your ${service.shortTitle}?`}
        subtitle={`Book our expert ${service.title.toLowerCase()} today for fast, doorstep repair with genuine parts and a 3-month warranty.`}
      />
    </>
  );
}
