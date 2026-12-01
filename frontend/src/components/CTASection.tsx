import { motion } from 'framer-motion';
import { Phone, Calendar, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { contactInfo } from '@/data/services';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import RunningWording from './RunningWording';

type CTASectionProps = {
  navigate?: (path: string) => void;
  title?: string;
  subtitle?: string;
};

export default function CTASection({
  navigate,
  title = 'Ready to Fix Your Appliance?',
  subtitle = 'Book a service today and get fast, reliable repair at your doorstep.',
}: CTASectionProps) {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50/40 border-y border-slate-200 relative overflow-hidden">
      {/* Decorative ambient glowing circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/5 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl pointer-events-none" />

      <div className="container-app relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#fc6102] text-xs font-bold uppercase tracking-wider mb-5 shadow-xs">
            <Clock className="w-3.5 h-3.5 text-[#fc6102]" />
            <span>Average Arrival in 45-60 Mins Across Coimbatore</span>
          </div>

          <RunningWording
            as="h2"
            text={title}
            animationType="slide-right"
            delay={0.1}
            stagger={0.06}
            className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[#004fa0] text-balance mb-4 leading-tight"
          />
          <RunningWording
            as="p"
            text={subtitle}
            animationType="slide-up"
            delay={0.3}
            stagger={0.035}
            className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={`tel:+91${contactInfo.phones[0]}`}
            className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#fc6102] hover:bg-[#e05500] text-white font-bold transition-all hover:scale-105 shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 w-full sm:w-auto group"
          >
            <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>Call {contactInfo.phones[0]}</span>
          </a>
          <a
            href={getWhatsAppUrl('Hello Hap Serv, I would like to book a doorstep service.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-white hover:bg-slate-50 border-2 border-[#004fa0] text-[#004fa0] font-bold transition-all hover:scale-105 shadow-md w-full sm:w-auto group"
          >
            <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform text-[#fc6102]" />
            <span>Book on WhatsApp</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Interactive reassurance strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600 font-medium"
        >
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" /> 90-Day Warranty On Repairs
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#fc6102]" /> 24/7 Doorstep Support
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> Available Now Across Coimbatore, Pollachi & Mettupalayam
          </span>
        </motion.div>
      </div>
    </section>
  );
}
