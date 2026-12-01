import { useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  Sparkles,
  Zap,
  CheckCircle2,
  PhoneCall,
  ArrowUp,
  Wrench,
  Mail,
} from 'lucide-react';
import { services, contactInfo } from '@/data/services';
import { getWhatsAppUrl } from '@/lib/whatsapp';

type FooterProps = {
  navigate: (path: string) => void;
};

export default function Footer({ navigate }: FooterProps) {
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyPhone = (phone: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(phone);
    setCopiedPhone(phone);
    setTimeout(() => setCopiedPhone(null), 2500);
  };

  const handleCopyEmail = (email: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2500);
  };

  return (
    <footer className="relative bg-slate-50 border-t border-slate-200 overflow-hidden text-slate-600">
      {/* 1. TOP INTERACTIVE DISPATCH RIBBON - Deep Brand Blue matching visiting card */}
      <div className="border-b border-blue-900/30 bg-[#004fa0] text-white relative z-10 py-3.5">
        <div className="container-app">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#fc6102] animate-ping shrink-0" />
              <span className="font-bold text-white">
                Doorstep Technicians Active Across Coimbatore, Pollachi & Mettupalayam
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 font-semibold">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-white border border-white/20">
                <Zap className="w-3.5 h-3.5 text-[#fc6102]" />
                <span>15-Min Fast Response</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-white border border-white/20">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>3-Month Warranty</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-white border border-white/20">
                <Wrench className="w-3.5 h-3.5 text-[#fc6102]" />
                <span>100% Genuine Spares</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT GRID */}
      <div className="container-app py-14 md:py-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-12">

          {/* Brand Column (4 cols on lg) */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col justify-between">
            <div>
              {/* Brand Logo & Wordmark in white badge container */}
              <div
                onClick={() => navigate('/')}
                className="flex items-center gap-3 sm:gap-4 mb-6 cursor-pointer group w-full"
              >
                <div className="bg-white rounded-2xl p-2.5 border border-slate-200 shadow-sm flex items-center gap-3 group-hover:scale-105 transition-transform duration-300">
                  <img
                    src="/images/logo.png"
                    alt="Hap Serv - Home Appliance Service"
                    className="h-12 sm:h-14 md:h-16 w-auto object-contain shrink-0"
                  />
                  <img
                    src="/images/logo-text.png"
                    alt="Hap Serv 24/7 Quality Service"
                    className="h-10 sm:h-12 md:h-14 w-full max-w-[190px] sm:max-w-[220px] md:max-w-[250px] object-contain"
                  />
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 leading-relaxed mb-6 max-w-sm">
                Your trusted partner for home appliance repair in Coimbatore, Pollachi, and
                Mettupalayam. 24/7 quality service with a 3-month warranty on every repair.
              </p>

              {/* Live Status Pill */}
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm inline-flex flex-col gap-1.5 max-w-sm w-full">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-[#004fa0]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    Specialists on Standby
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Active 24/7
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  Ready for split ACs, front/top loaders, ovens, TVs, and refrigerators.
                </p>
              </div>
            </div>

            {/* Direct Emergency Call Button */}
            <div className="mt-6">
              <a
                href={`tel:+91${contactInfo.phones[0]}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#fc6102] hover:bg-[#e05500] text-white text-xs font-bold transition-all shadow-md shadow-orange-500/25 group"
              >
                <PhoneCall className="w-3.5 h-3.5 text-white group-hover:animate-bounce" />
                <span>Call Emergency Helpline</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Services Column (3 cols on lg) */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#fc6102]" />
              <h3 className="text-xs font-bold text-[#004fa0] uppercase tracking-widest">
                Our Services
              </h3>
            </div>
            <ul className="space-y-2">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <li key={s.slug}>
                    <button
                      onClick={() => navigate(`/${s.slug}`)}
                      className="group flex items-center justify-between w-full py-2 px-3 rounded-xl hover:bg-orange-50 hover:shadow-xs border border-transparent hover:border-orange-200 text-sm text-slate-700 hover:text-[#fc6102] transition-all text-left"
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon className="w-4 h-4 text-[#004fa0] group-hover:text-[#fc6102] group-hover:scale-110 transition-all shrink-0" />
                        <span className="font-medium group-hover:font-semibold transition-all">
                          {s.title}
                        </span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#fc6102] shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Quick Links Column (2 cols on lg) */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#fc6102]" />
              <h3 className="text-xs font-bold text-[#004fa0] uppercase tracking-widest">
                Quick Links
              </h3>
            </div>
            <ul className="space-y-1.5">
              {[
                { title: 'Home', path: '/' },
                { title: 'About Us', path: '/about' },
                { title: 'Repair Gallery', path: '/gallery' },
                { title: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => navigate(link.path)}
                    className="group flex items-center gap-2 py-2 px-2.5 rounded-xl hover:bg-orange-50 hover:shadow-xs border border-transparent hover:border-orange-200 text-sm text-slate-700 hover:text-[#fc6102] transition-all w-full text-left"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fc6102] scale-0 group-hover:scale-100 transition-transform" />
                    <span className="font-medium group-hover:font-semibold transition-all">
                      {link.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch Column (3 cols on lg) */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#fc6102]" />
              <h3 className="text-xs font-bold text-[#004fa0] uppercase tracking-widest">
                Get in Touch
              </h3>
            </div>
            <ul className="space-y-3.5">
              {/* Addresses */}
              {contactInfo.addresses.map((addr, i) => (
                <li
                  key={i}
                  className="p-3 rounded-2xl bg-white hover:bg-white border border-slate-200 hover:border-[#fc6102]/50 hover:shadow-md transition-all flex items-start gap-2.5 group"
                >
                  <MapPin className="w-4 h-4 text-[#fc6102] mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="text-xs text-slate-600 leading-relaxed flex-1">
                    <p className="font-bold text-[#004fa0]">{addr.label}</p>
                    {addr.lines.map((line, j) => (
                      <span key={j} className="block">{line}</span>
                    ))}
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(addr.label + ' ' + addr.lines.join(' '))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-bold text-[#fc6102] hover:underline mt-1"
                    >
                      <span>Google Maps</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </li>
              ))}

              {/* Phone Numbers */}
              {contactInfo.phones.map((phone) => (
                <li key={phone}>
                  <div className="p-2.5 rounded-2xl bg-white hover:bg-orange-50/40 border border-slate-200 hover:border-[#fc6102]/50 transition-all flex items-center justify-between gap-2 shadow-xs">
                    <a
                      href={`tel:+91${phone}`}
                      className="flex items-center gap-2 text-xs font-bold text-[#004fa0] hover:text-[#fc6102] transition-colors"
                    >
                      <span className="w-6 h-6 rounded-lg bg-orange-50 flex items-center justify-center text-[#fc6102]">
                        <Phone className="w-3 h-3" />
                      </span>
                      <span>{phone}</span>
                    </a>
                    <button
                      onClick={(e) => handleCopyPhone(phone, e)}
                      title="Copy phone"
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 hover:bg-orange-100 text-slate-600 hover:text-[#fc6102] transition-colors"
                    >
                      {copiedPhone === phone ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </li>
              ))}

              {/* WhatsApp Booking */}
              <li>
                <a
                  href={getWhatsAppUrl('Hello Hap Serv, I would like to book a doorstep appliance service.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white transition-all flex items-center justify-between gap-2 shadow-md font-bold text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
                      <MessageSquare className="w-3.5 h-3.5 text-white" />
                    </span>
                    <span>Book on WhatsApp</span>
                  </div>
                  <span className="text-[10px] bg-white text-[#25D366] px-2 py-0.5 rounded font-extrabold">9943893668</span>
                </a>
              </li>

              {/* Email Addresses */}
              {contactInfo.emails && contactInfo.emails.map((email) => (
                <li key={email}>
                  <div className="p-2.5 rounded-2xl bg-white hover:bg-blue-50/40 border border-slate-200 hover:border-[#004fa0]/50 transition-all flex items-center justify-between gap-2 shadow-xs">
                    <a
                      href={`mailto:${email}`}
                      className="flex items-center gap-2 text-xs font-bold text-[#004fa0] hover:text-[#fc6102] transition-colors truncate"
                    >
                      <span className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center text-[#004fa0] shrink-0">
                        <Mail className="w-3 h-3" />
                      </span>
                      <span className="truncate">{email}</span>
                    </a>
                    <button
                      onClick={(e) => handleCopyEmail(email, e)}
                      title="Copy email"
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-[#004fa0] transition-colors shrink-0"
                    >
                      {copiedEmail === email ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </li>
              ))}

              {/* Working Hours */}
              <li className="p-2.5 rounded-2xl bg-blue-50 border border-blue-200 flex items-center gap-2.5 text-xs text-[#004fa0] font-bold">
                <Clock className="w-4 h-4 text-[#fc6102] shrink-0" />
                <span>24/7 Quality Service</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping ml-auto" />
              </li>
            </ul>
          </div>

        </div>

        {/* 3. BOTTOM COPYRIGHT & TRUST BAR WITH BACK-TO-TOP */}
        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            © {new Date().getFullYear()} Hap Serv. All rights reserved. Coimbatore, Tamil Nadu.
          </p>

          <p className="text-xs text-slate-600 font-medium flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#fc6102]" />
            <span>Expert appliance repair you can trust.</span>
          </p>

          {/* Animated Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#fc6102] text-[#004fa0] hover:text-[#fc6102] text-xs font-bold transition-all shadow-xs hover:-translate-y-0.5 group"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
