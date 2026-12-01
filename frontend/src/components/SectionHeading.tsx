import { motion } from 'framer-motion';
import RunningWording, { RunningAnimationType } from './RunningWording';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  animationType?: RunningAnimationType;
  index?: number;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
  animationType = 'auto',
  index = 0,
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 md:mb-14 ${center ? 'text-center' : 'text-left'}`}>
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: -10 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-orange-50 text-[#fc6102] border border-[#fc6102]/30 text-xs font-bold uppercase tracking-wider shadow-xs backdrop-blur-sm">
            {eyebrow}
          </span>
        </motion.div>
      )}

      {/* Running Wording Title - Words enter in sequential running motion with Exact Brand Blue */}
      <RunningWording
        as="h2"
        text={title}
        animationType={animationType}
        variantIndex={index}
        delay={0.05}
        stagger={0.06}
        className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#004fa0] text-balance leading-tight"
      />

      {/* Running Wording Subtitle */}
      {subtitle && (
        <RunningWording
          as="p"
          text={subtitle}
          animationType={animationType === 'auto' ? 'slide-up' : animationType}
          variantIndex={index + 1}
          delay={0.2}
          stagger={0.035}
          className={`mt-3 text-slate-600 text-base sm:text-lg leading-relaxed ${
            center ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          }`}
        />
      )}
    </div>
  );
}
