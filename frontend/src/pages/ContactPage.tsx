import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  MapPin,
  Clock,
  Mail,
  CheckCircle2,
  Loader2,
  Building2,
  User,
  Wrench,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Zap,
  PhoneCall,
  Wind,
  WashingMachine,
  Microwave,
  Tv,
  Refrigerator,
  ExternalLink,
} from 'lucide-react';
import { services, contactInfo } from '@/data/services';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import RunningWording from '@/components/RunningWording';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

type FormState = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

const initialState: FormState = {
  name: '',
  phone: '',
  service: '',
  message: '',
};

const quickAppliances = [
  { title: 'AC Service', icon: Wind },
  { title: 'Washing Machine Service', icon: WashingMachine },
  { title: 'Microwave Oven Service', icon: Microwave },
  { title: 'TV Service', icon: Tv },
  { title: 'Refrigerator Service', icon: Refrigerator },
];

const quickIssuePrompts = [
  'Not cooling properly',
  'Water leakage',
  'Unusual noise/vibration',
  'Not turning on',
  'Gas refill required',
  'General maintenance',
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [activeCard, setActiveCard] = useState<number>(0);
  const [activeBranch, setActiveBranch] = useState<number>(0);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSelectService = (serviceTitle: string) => {
    setForm((prev) => ({ ...prev, service: prev.service === serviceTitle ? '' : serviceTitle }));
  };

  const handleAddIssuePrompt = (issue: string) => {
    setForm((prev) => {
      const current = prev.message.trim();
      const updated = current ? `${current}, ${issue}` : issue;
      return { ...prev, message: updated };
    });
  };

  const handleCopyPhone = (phone: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(phone);
    setCopiedPhone(phone);
    setTimeout(() => setCopiedPhone(null), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      if (supabaseUrl && supabaseAnonKey) {
        await supabase.from('service_requests').insert([
          {
            name: form.name,
            phone: form.phone,
            service: form.service || 'General Inquiry',
            message: form.message,
            status: 'pending',
          },
        ]);
      }
    } catch {
      // Continue to WhatsApp redirect regardless of database status
    }

    const text = `*New Service Request - Hap Serv Website*\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Service:* ${form.service || 'General Inquiry'}\n*Problem Details:* ${form.message || 'Not specified'}`;
    const waUrl = getWhatsAppUrl(text);

    setStatus('success');
    window.open(waUrl, '_blank');
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50/20 pt-14 pb-16 md:pt-20 md:pb-24 border-b border-slate-200">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-orange-50 text-[#fc6102] border-orange-200 rounded-full blur-3xl animate-pulse-glow pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl animate-pulse-soft pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="container-app text-center relative z-10"
        >
          {/* Live Status Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 text-[#fc6102] border-orange-200 backdrop-blur-md border border-slate-200 text-[#fc6102] text-xs font-bold uppercase tracking-wider mb-5 shadow-xs animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Support Desk Live • 24/7 Quality Service in Coimbatore</span>
          </div>

          <span className="block text-[#fc6102] text-xs sm:text-sm font-bold uppercase tracking-widest mb-3 animate-fade-up">
            Contact Us
          </span>

          {/* Main Headline with Running Motion Animation */}
          <RunningWording
            as="h1"
            animationType="slide-right"
            delay={0.08}
            stagger={0.065}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#004fa0] text-balance leading-tight mb-5 tracking-tight"
          >
            Get In Touch With Us
          </RunningWording>

          {/* Subtitle with Running Motion Animation */}
          <RunningWording
            as="p"
            animationType="slide-up"
            delay={0.3}
            stagger={0.035}
            className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal"
          >
            Have an appliance that needs fixing? Call us or send a message — we'll get back to
            you and schedule a doorstep visit at your convenience.
          </RunningWording>

          {/* Interactive Fast Trust Badges Strip */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 max-w-3xl mx-auto animate-fade-up">
            {[
              {
                icon: Zap,
                label: '15-Min Fast Response',
                bg: 'bg-amber-50',
                border: 'border-amber-300',
                iconColor: 'text-amber-600',
                textColor: 'text-amber-950',
              },
              {
                icon: ShieldCheck,
                label: '3-Month Repair Warranty',
                bg: 'bg-emerald-50',
                border: 'border-emerald-300',
                iconColor: 'text-emerald-600',
                textColor: 'text-emerald-950',
              },
              {
                icon: Wrench,
                label: '100% Genuine Spare Parts',
                bg: 'bg-orange-50',
                border: 'border-orange-300',
                iconColor: 'text-[#fc6102]',
                textColor: 'text-orange-950',
              },
              {
                icon: MapPin,
                label: 'Doorstep Across Coimbatore',
                bg: 'bg-blue-50',
                border: 'border-blue-300',
                iconColor: 'text-[#004fa0]',
                textColor: 'text-[#004fa0]',
              },
            ].map((badge) => (
              <span
                key={badge.label}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold shadow-xs transition-all hover:scale-105 cursor-default ${badge.bg} ${badge.border}`}
              >
                <badge.icon className={`w-3.5 h-3.5 shrink-0 ${badge.iconColor}`} />
                <span className={`${badge.textColor} font-bold`}>{badge.label}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 2. CONTACT CHANNELS SECTION */}
      <section className="py-12 md:py-16 bg-white border-b border-slate-200">
        <div className="container-app">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                id: 0,
                icon: Phone,
                title: 'Call Us',
                detail: 'Speak to our team directly',
                badge: 'INSTANT CONNECT',
                badgeBg: 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border-slate-200',
                activeBorder: 'border-[#fc6102] shadow-2xl shadow-orange-500/20 ring-4 ring-[#fc6102]/20 -translate-y-2',
                iconColor: 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102]',
                activeIcon: 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-md shadow-orange-500/25',
                extra: (
                  <div className="space-y-2 mt-2">
                    {contactInfo.phones.map((p) => (
                      <div key={p} className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 hover:bg-orange-50 border border-slate-200 transition-colors">
                        <a
                          href={`tel:+91${p}`}
                          className="font-bold text-sm text-[#004fa0] hover:text-[#fc6102] flex items-center gap-1.5 transition-colors"
                        >
                          <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                          <span>{p}</span>
                        </a>
                        <button
                          onClick={(e) => handleCopyPhone(p, e)}
                          title="Copy phone number"
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20 text-slate-600 hover:text-white transition-colors border border-slate-200"
                        >
                          {copiedPhone === p ? 'Copied!' : 'Copy'}
                        </button>
                      </div>
                    ))}
                  </div>
                ),
              },
              {
                id: 1,
                icon: Clock,
                title: 'Working Hours',
                detail: 'We are open all week',
                badge: '365 DAYS ACTIVE',
                badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
                activeBorder: 'border-emerald-400 shadow-2xl shadow-emerald-500/20 ring-4 ring-emerald-400/20 -translate-y-2',
                iconColor: 'bg-emerald-500/20 text-emerald-300',
                activeIcon: 'bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25',
                extra: (
                  <div className="mt-3 p-3 rounded-xl bg-emerald-50 border-emerald-200 border border-emerald-500/40 text-center">
                    <p className="text-sm font-bold text-emerald-300 flex items-center justify-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      24/7 Quality Service
                    </p>
                    <p className="text-[11px] text-emerald-400/80 mt-0.5">Round-the-clock emergency support</p>
                  </div>
                ),
              },
              {
                id: 2,
                icon: Mail,
                title: 'Email Us',
                detail: 'Send us your inquiries & repair requests',
                badge: 'FAST DISPATCH',
                badgeBg: 'bg-orange-50 text-[#fc6102] border-orange-200 text-amber-300 border-[#fc6102]/30',
                activeBorder: 'border-[#fc6102] shadow-2xl shadow-orange-500/20 ring-4 ring-amber-400/20 -translate-y-2',
                iconColor: 'bg-orange-50 text-[#fc6102] border-orange-200 text-amber-300',
                activeIcon: 'bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-md shadow-orange-500/25',
                extra: (
                  <div className="space-y-1.5 mt-3">
                    {contactInfo.emails?.map((em) => (
                      <a
                        key={em}
                        href={`mailto:${em}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-2 p-2 rounded-xl bg-white hover:bg-orange-50 border border-slate-200 text-xs font-bold text-[#004fa0] hover:text-[#fc6102] transition-colors truncate"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#fc6102] shrink-0" />
                        <span className="truncate">{em}</span>
                      </a>
                    ))}
                  </div>
                ),
              },
            ].map((card, i) => {
              const isActive = activeCard === card.id;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, x: i === 0 ? -60 : i === 2 ? 60 : 0, y: i === 1 ? 40 : 0 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  onClick={() => setActiveCard(card.id)}
                  className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 cursor-pointer relative flex flex-col justify-between overflow-hidden select-none ${isActive
                    ? `${card.activeBorder} bg-white`
                    : 'bg-slate-50 border-slate-200 hover:border-slate-200 hover:bg-white hover:shadow-xl hover:-translate-y-1'
                    }`}
                >
                  {isActive && (
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 animate-fade-in" />
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded border ${card.badgeBg}`}>
                        {card.badge}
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

                    <span className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 transition-all duration-300 shadow-md ${isActive
                      ? `${card.activeIcon} scale-110`
                      : `${card.iconColor} border border-slate-200 group-hover:scale-110`
                      }`}>
                      <card.icon className="w-7 h-7" />
                    </span>

                    <h3 className="text-lg font-bold text-[#004fa0] mb-1">{card.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mb-2">{card.detail}</p>
                  </div>

                  <div>
                    {card.extra}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BOOKING FORM + ADDRESSES SECTION */}
      <section className="py-16 md:py-24 bg-slate-50 relative border-b border-slate-200">
        <div className="container-app">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* Left Column: Interactive Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 bg-white p-6 sm:p-9 rounded-3xl border border-slate-200 shadow-2xl relative overflow-hidden text-slate-800"
            >
              {/* Form Top Header */}
              <div className="flex items-center justify-between pb-5 border-b border-slate-200 mb-6">
                <div>
                  <span className="text-[11px] font-bold text-[#fc6102] uppercase tracking-widest block mb-1">
                    Online Appointment
                  </span>
                  <RunningWording
                    as="h2"
                    text="Book a Service"
                    animationType="pop-spring"
                    delay={0.1}
                    stagger={0.065}
                    className="text-2xl sm:text-3xl font-extrabold text-[#004fa0] tracking-tight"
                  />
                  <RunningWording
                    as="p"
                    text="Fill in your details and we'll call you back to confirm a time."
                    animationType="slide-right"
                    delay={0.25}
                    stagger={0.035}
                    className="text-xs sm:text-sm text-slate-600 mt-1"
                  />
                </div>
                <div className="hidden sm:flex flex-col items-end">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 bg-emerald-50 border-emerald-200 px-2.5 py-1 rounded-full border border-emerald-500/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Instant Dispatch
                  </span>
                  <span className="text-[10px] text-slate-500 mt-1">No Booking Fee</span>
                </div>
              </div>

              {/* Status Alerts */}
              {status === 'success' && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border-emerald-300 border border-emerald-400 flex items-start gap-3 animate-fade-in shadow-md">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5 animate-bounce" />
                  <div>
                    <p className="text-sm font-bold text-emerald-200">Request Sent to WhatsApp!</p>
                    <p className="text-xs sm:text-sm text-emerald-300/90 mt-0.5">
                      Your appointment details have been sent to WhatsApp (9943893668). We will confirm your doorstep visit shortly.
                    </p>
                  </div>
                </div>
              )}
              {status === 'error' && (
                <div className="mb-6 p-4 rounded-2xl bg-red-950/80 border border-red-500 flex items-start justify-between gap-3 animate-fade-in">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-red-200">
                      Something went wrong. Please call us directly at{' '}
                      <a href={`tel:+91${contactInfo.phones[0]}`} className="font-bold underline text-white hover:text-amber-300">
                        {contactInfo.phones[0]}
                      </a>.
                    </p>
                  </div>
                  <a
                    href={`tel:+91${contactInfo.phones[0]}`}
                    className="shrink-0 px-3 py-1 bg-red-600 text-white rounded-lg text-xs font-bold"
                  >
                    Call Now
                  </a>
                </div>
              )}

              {/* Quick Select Appliance Pills */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-[#fc6102] uppercase tracking-wider mb-2.5">
                  Quick Select Appliance:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {quickAppliances.map((item) => {
                    const isSelected = form.service === item.title;
                    const Icon = item.icon;
                    return (
                      <button
                        type="button"
                        key={item.title}
                        onClick={() => handleSelectService(item.title)}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold transition-all duration-200 ${isSelected
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-[#fc6102] shadow-md shadow-orange-500/30 scale-102'
                          : 'bg-slate-50 text-slate-700 font-bold border-slate-200 hover:border-[#fc6102] hover:text-[#fc6102] hover:bg-orange-50/50'
                          }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-[#fc6102]'}`} />
                        <span className="truncate">{item.title.replace(' Service', '')}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Booking Form Inputs */}
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-[#004fa0] mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#fc6102]" />
                      <span>Your Name</span>
                      <span className="text-amber-400 font-bold">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:border-[#fc6102] focus:ring-4 focus:ring-[#fc6102]/20 transition-all duration-200 shadow-md"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs sm:text-sm font-semibold text-[#004fa0] mb-1.5 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#fc6102]" />
                      <span>Phone Number</span>
                      <span className="text-amber-400 font-bold">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:border-[#fc6102] focus:ring-4 focus:ring-[#fc6102]/20 transition-all duration-200 shadow-md"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs sm:text-sm font-semibold text-[#004fa0] mb-1.5 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-[#fc6102]" />
                    <span>Service Needed</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 font-medium focus:outline-none focus:border-[#fc6102] focus:ring-4 focus:ring-[#fc6102]/20 transition-all duration-200 shadow-md"
                  >
                    <option value="" className="bg-white text-[#004fa0]">Select a service</option>
                    {services.map((s) => (
                      <option key={s.slug} value={s.title} className="bg-white text-[#004fa0]">{s.title}</option>
                    ))}
                    <option value="Other" className="bg-white text-[#004fa0]">Other</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-[#004fa0] flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-[#fc6102]" />
                      <span>Describe the Problem</span>
                    </label>
                    <span className="text-[11px] text-[#fc6102]">Click to add issue:</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-2.5">
                    {quickIssuePrompts.map((prompt) => (
                      <button
                        type="button"
                        key={prompt}
                        onClick={() => handleAddIssuePrompt(prompt)}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-orange-50 hover:text-[#fc6102] text-slate-600 transition-colors border border-slate-200"
                      >
                        + {prompt}
                      </button>
                    ))}
                  </div>

                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="e.g. My AC is not cooling properly and making a noise..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:border-[#fc6102] focus:ring-4 focus:ring-[#fc6102]/20 transition-all duration-200 resize-none shadow-md"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="flex items-center justify-center gap-2.5 w-full px-6 py-4 rounded-2xl bg-[#fc6102] hover:bg-[#e05500] text-white font-bold text-sm sm:text-base transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed shadow-xl shadow-orange-500/25 hover:scale-[1.01] active:scale-[0.99] border border-emerald-300/30"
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

                <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Your contact information is strictly confidential. No marketing spam.</span>
                </p>
              </form>
            </motion.div>

            {/* Right Column: Interactive Branches & Hotline Card */}
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col gap-6"
            >

              {/* Our Branches */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-2xl relative overflow-hidden text-slate-800">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-[10px] font-bold text-[#fc6102] uppercase tracking-widest block mb-0.5">
                      Direct Locations
                    </span>
                    <RunningWording
                      as="h2"
                      text="Our Branches"
                      animationType="flip-3d"
                      delay={0.1}
                      stagger={0.065}
                      className="text-xl sm:text-2xl font-extrabold text-[#004fa0]"
                    />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] text-xs font-bold border border-slate-200">
                    2 Hubs
                  </span>
                </div>

                {/* Hub Tabs */}
                <div className="flex gap-2 mb-4">
                  {contactInfo.addresses.map((addr, idx) => (
                    <button
                      key={addr.label}
                      onClick={() => setActiveBranch(idx)}
                      className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition-all ${activeBranch === idx
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
                        : 'bg-slate-50 text-slate-600 hover:text-white border border-slate-200'
                        }`}
                    >
                      Hub #{idx + 1}
                    </button>
                  ))}
                </div>

                <div className="space-y-4">
                  {contactInfo.addresses.map((addr, i) => {
                    const isSelected = activeBranch === i;
                    return (
                      <div
                        key={i}
                        onClick={() => setActiveBranch(i)}
                        className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${isSelected
                          ? 'bg-orange-50 border-[#fc6102] shadow-lg ring-2 ring-[#fc6102]/20'
                          : 'bg-slate-50 border-slate-200 hover:border-blue-400/40'
                          }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span className={`flex items-center justify-center w-11 h-11 rounded-xl shrink-0 transition-colors ${isSelected
                            ? 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-sm'
                            : 'bg-orange-50 text-[#fc6102] border-orange-200 text-[#fc6102] border border-slate-200'
                            }`}>
                            <Building2 className="w-5 h-5" />
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-bold text-[#004fa0] text-sm">{addr.label}</p>
                              <span className="text-[10px] font-bold text-emerald-300 bg-emerald-50 border-emerald-200 px-2 py-0.5 rounded border border-emerald-500/40">
                                Open 24/7
                              </span>
                            </div>
                            {addr.lines.map((line, j) => (
                              <p key={j} className="text-xs text-slate-600 leading-relaxed">{line}</p>
                            ))}

                            <a
                              href={`https://maps.google.com/?q=${encodeURIComponent(addr.label + ' ' + addr.lines.join(' '))}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#fc6102] hover:underline"
                            >
                              <span>View on Google Maps</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* VIP Hotline Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-50 via-white to-slate-100 text-white shadow-2xl border border-slate-200 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-[#fc6102] border-orange-200 border border-slate-200 text-[11px] font-bold text-[#fc6102] uppercase tracking-wider">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      Priority Hotline
                    </span>
                    <span className="text-xs text-slate-600 font-medium">Instant Answer</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black mb-1 flex items-center gap-2 tracking-tight text-[#004fa0]">
                    <Phone className="w-6 h-6 text-amber-400 animate-pulse" />
                    Call to Book Now
                  </h3>
                  <p className="text-xs text-slate-600 mb-5 leading-relaxed">
                    Direct connection to our senior dispatch technicians.
                  </p>

                  <div className="space-y-3">
                    {contactInfo.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:+91${phone}`}
                        className="flex items-center justify-between p-3.5 rounded-2xl bg-white hover:bg-orange-50 border border-slate-200 transition-all duration-200 hover:scale-[1.02] shadow-md group/btn"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-xl bg-orange-50 text-[#fc6102] border-orange-200 text-amber-400 border border-[#fc6102]/30 flex items-center justify-center">
                            <PhoneCall className="w-4 h-4" />
                          </span>
                          <span className="font-extrabold text-lg sm:text-xl text-[#004fa0] tracking-wide">{phone}</span>
                        </div>
                        <span className="text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1 rounded-lg group-hover/btn:from-amber-400 group-hover/btn:to-orange-400 transition-colors shadow-sm">
                          Tap to Call
                        </span>
                      </a>
                    ))}

                    {/* WhatsApp Priority Link */}
                    <a
                      href={getWhatsAppUrl('Hello Hap Serv, I would like to book an emergency appliance repair.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white transition-all duration-200 hover:scale-[1.02] shadow-md group/btn font-bold border border-emerald-300/30"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-white">
                          <MessageSquare className="w-4 h-4" />
                        </span>
                        <span className="font-extrabold text-sm sm:text-base">WhatsApp Booking</span>
                      </div>
                      <span className="text-xs bg-white text-[#25D366] px-3 py-1 rounded-lg">
                        9943893668
                      </span>
                    </a>

                    {/* Direct Email Links */}
                    {contactInfo.emails?.map((em) => (
                      <a
                        key={em}
                        href={`mailto:${em}`}
                        className="flex items-center justify-between p-3 rounded-2xl bg-white hover:bg-blue-50/50 border border-slate-200 transition-all duration-200 hover:scale-[1.01] shadow-xs group/btn"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#004fa0] flex items-center justify-center shrink-0">
                            <Mail className="w-3.5 h-3.5" />
                          </span>
                          <span className="font-bold text-xs sm:text-sm text-[#004fa0] truncate">{em}</span>
                        </div>
                        <span className="text-[10px] font-bold text-[#004fa0] bg-blue-100/60 px-2 py-0.5 rounded shrink-0">
                          Email
                        </span>
                      </a>
                    ))}
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                    <span className="flex items-center gap-1.5 font-medium">
                      <MapPin className="w-4 h-4 text-[#fc6102]" />
                      Serving all of Coimbatore
                    </span>
                    <span className="font-bold bg-white border border-slate-200 px-2 py-0.5 rounded text-[#fc6102]">
                      45-Min Arrival
                    </span>
                  </div>
                </div>
              </div>

            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
