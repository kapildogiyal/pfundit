import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { HERO_METRICS } from '../../constants/site';
import { fadeUp, fadeUpSimple, staggerContainer, wordReveal } from '../../utils/animations';

/* ─── Headline config ── */
const HEADLINE_LINES = [
  { text: 'Building India\'s First', highlight: false },
  { text: 'Greenfield AI-Native',   highlight: true  },
  { text: 'NBFC',                   highlight: true  },
];

function AnimatedHeadline() {
  return (
    <motion.h1
      id="hero-headline"
      variants={staggerContainer(0.12, 0.1)}
      initial="hidden"
      animate="visible"
      className="font-serif font-medium leading-[1.08] tracking-tight mb-7
        text-[clamp(2.2rem,4.2vw,3.75rem)]"
    >
      {HEADLINE_LINES.map(({ text, highlight }) => (
        <div key={text} className="overflow-hidden pb-2">
          <motion.span
            variants={wordReveal}
            className={`block ${highlight ? 'text-gradient-gold' : 'text-white'}`}
          >
            {text}
          </motion.span>
        </div>
      ))}
    </motion.h1>
  );
}

/* ─── Floating Glass Stat Pill ──────────────────────────── */
function StatPill({ value, label }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative flex flex-col gap-0.5 px-5 py-3.5
        rounded-xl glass-light overflow-hidden group cursor-default"
    >
      {/* Subtle top edge highlight */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Content */}
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary group-hover:shadow-[0_0_8px_rgba(197,160,89,0.8)] transition-all duration-300" />
        <span className="font-serif font-medium text-xl text-white group-hover:text-gradient-gold transition-colors duration-300 leading-none">
          {value}
        </span>
      </div>
      <span className="text-[11px] text-muted-fg leading-tight mt-1 ml-3.5 group-hover:text-white/70 transition-colors duration-300">{label}</span>
    </motion.div>
  );
}

/* ─── Left Column ────────────────────────────────── */
const HeroContent = () => (
  <motion.div
    variants={staggerContainer(0.15, 0.1)}
    initial="hidden"
    animate="visible"
    className="flex flex-col"
  >
    {/* Badge */}
    <motion.div
      variants={fadeUp}
      className="inline-flex self-start items-center gap-2 px-4 py-1.5 mb-8
        rounded-full glass border-white/10"
    >
      <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/70">
        Building Asia's First AI-Native Credit Institution
      </span>
    </motion.div>

    {/* Headline */}
    <AnimatedHeadline />

    {/* Subtext */}
    <motion.p
      variants={fadeUp}
      className="text-[15px] leading-[1.75] text-slate-400 max-w-[480px] mb-10"
    >
      A Singapore-incorporated holding company building an API-first NBFC in
      India and digital lending infrastructure across Southeast Asia.{' '}
      <strong className="font-medium text-white/90">No legacy. No migration.</strong>{' '}
      Built correctly from day one.
    </motion.p>

    {/* Stat Pills */}
    <motion.div
      variants={staggerContainer(0.1, 0.3)}
      initial="hidden"
      animate="visible"
      className="flex flex-wrap gap-4 mb-12"
    >
      {HERO_METRICS.map(({ value, label }) => (
        <motion.div key={label} variants={fadeUpSimple}>
          <StatPill value={value} label={label} />
        </motion.div>
      ))}
    </motion.div>

    {/* CTA Buttons */}
    <motion.div
      variants={fadeUpSimple}
      className="flex flex-col sm:flex-row items-center gap-4"
    >
      <motion.button
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="btn-shine w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5
          bg-gradient-to-r from-[#c5a059] to-[#e2c170]
          text-[#050816] font-semibold text-[13px] rounded-full
          shadow-btn-gold transition-all duration-300"
      >
        Explore the Thesis
        <ChevronRight className="w-4 h-4" />
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.02, y: -2, backgroundColor: 'rgba(255,255,255,0.05)' }}
        whileTap={{ scale: 0.98 }}
        className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5
          glass-light text-white font-medium text-[13px] rounded-full
          transition-all duration-300"
      >
        Talk to Us
      </motion.button>
    </motion.div>
  </motion.div>
);

export default HeroContent;
