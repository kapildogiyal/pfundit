import { motion } from 'framer-motion';
import { CheckCircle2, Network } from 'lucide-react';
import { scaleIn, fadeUp, staggerContainer } from '../../utils/animations';

const EDGE_POINTS = [
  'AI-native credit stack from day one',
  'Hub & Spoke — Optimize reach without capex',
  'RBI-compliant by architecture',
];

/* ─── Premium Reactive AI Hologram (Floating Element) ─── */
const UnderwritingHologram = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9, x: 20 }}
    animate={{ opacity: 1, scale: 1, x: 0 }}
    transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
    className="absolute -top-16 -right-12 z-20 animate-float glass-light p-5 rounded-2xl shadow-card border border-white/10 pointer-events-none w-48"
  >
    <div className="flex items-center gap-2 mb-3">
      <div className="w-5 h-5 rounded flex items-center justify-center bg-accent/20 border border-accent/30">
        <Network className="w-3 h-3 text-accent" />
      </div>
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/80">Neural Engine</span>
    </div>

    {/* Abstract Scanning Graphic */}
    <div className="relative w-full h-24 bg-[#020510]/50 rounded-lg overflow-hidden border border-white/5">
      <div className="absolute inset-0 bg-grid-perspective opacity-30" style={{ backgroundSize: '12px 12px' }} />

      {/* Waveform Visualization */}
      <svg viewBox="0 0 100 40" className="absolute bottom-0 w-full h-12 opacity-40">
        <path
          d="M0 20 Q 25 10 50 20 T 100 20"
          stroke="#c5a059"
          fill="none"
        />
      </svg>

      {/* Scanning laser */}
      <motion.div
        className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_12px_rgba(197,160,89,1)]"
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />

      {/* Blinking data points */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-accent"
          style={{
            left: `${(i * 15) % 80 + 10}%`,
            top: `${(i * 25) % 80 + 10}%`,
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
    </div>

    <div className="mt-3 flex justify-between items-center">
      <span className="text-[8px] text-white/40 uppercase tracking-widest">Accuracy</span>
      <span className="text-[10px] font-mono text-emerald-400">99.82%</span>
    </div>
  </motion.div>
);

const StructuralEdgeCard = () => (
  <div className="relative w-full h-full flex items-center justify-center">

    <UnderwritingHologram />

    {/* Main Glass Panel */}
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      className="relative z-10 w-full max-w-[420px] rounded-2xl overflow-hidden glass p-8 group/card"
    >
      {/* Edge Lighting Top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      {/* Edge Lighting Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* Internal soft glow that reacts to card hover */}
      <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[60px] pointer-events-none group-hover/card:bg-primary/20 transition-colors duration-700" />

      <motion.div variants={staggerContainer(0.1, 0.2)} initial="hidden" animate="visible" className="w-full">
        {/* Header section */}
        <div className="flex justify-between items-start mb-6">
          <motion.p
            variants={fadeUp}
            className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary/90"
          >
            The Structural Edge
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10"
          >
            <span className="pulse-dot bg-emerald-400 w-1.5 h-1.5" />
            <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider">Live</span>
          </motion.div>
        </div>

        {/* Big metric */}
        <motion.div variants={fadeUp} className="mb-4 flex items-end gap-2">
          <span className="font-serif font-medium text-[4.5rem] leading-[0.85] text-white tracking-tight">
            25–30
          </span>
          <span className="text-3xl text-gradient-gold font-serif font-bold">%</span>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={fadeUp}
          className="text-[13px] leading-[1.7] text-slate-400 mb-8 max-w-[90%]"
        >
          Cost-to-income target within 18 months — vs{' '}
          <strong className="font-medium text-white/90">55–65%</strong>{' '}
          at traditional NBFCs.
        </motion.p>

        {/* Divider */}
        <div className="w-full h-[1px] bg-gradient-to-r from-white/10 via-white/5 to-transparent mb-7" />

        {/* Check points */}
        <motion.ul
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {EDGE_POINTS.map((point) => (
            <motion.li
              key={point}
              variants={fadeUp}
              className="flex items-start gap-3 group/item"
            >
              <div className="mt-0.5 relative flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-primary/70 group-hover/item:text-primary transition-colors duration-300" />
              </div>
              <span className="text-[13px] text-slate-300 leading-snug group-hover/item:text-white transition-colors duration-300">{point}</span>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Animated fake processing line */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] overflow-hidden">
        <motion.div
          className="h-full w-1/3 bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          animate={{ x: ['-100%', '300%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </div>

    </motion.div>
  </div>
);

export default StructuralEdgeCard;
