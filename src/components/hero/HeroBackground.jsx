import { motion } from 'framer-motion';

/**
 * HeroBackground
 * A high-visibility, premium background graphic system.
 * Features:
 * - High-contrast Institutional Grid (Sharp White & Gold)
 * - Shimmering Neural Nodes
 * - Atmospheric Depth with Deep Navy Gradients
 * - Intense Hover Reactivity (Opacity 30% -> 100%)
 */
const HeroBackground = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#020510]"
  >
    {/* Base gradient layer */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#050816] via-[#030612] to-[#010205]" />
    
    {/* High-density Dot matrix layer */}
    <div className="absolute inset-0 bg-dot-matrix opacity-25" />
    
    {/* Perspective Grid */}
    <div className="absolute inset-0 bg-grid-perspective opacity-15" />

    {/* ─── Premium Reactive Graphic Element (Dramatic Hover) ────────────────────── */}
    <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-100 transition-all duration-[1200ms] ease-out pointer-events-none">
      <svg 
        viewBox="0 0 1440 900" 
        className="w-full h-full object-cover scale-[1.08] group-hover:scale-100 transition-transform duration-[4000ms] ease-out"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="premiumLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c5a059" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#c5a059" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
          </linearGradient>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c5a059" stopOpacity="1" />
            <stop offset="100%" stopColor="#c5a059" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Structural Grid (Highly Visible) */}
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.8">
          {Array.from({ length: 15 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 80} x2="1440" y2={i * 80} />
          ))}
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 80} y1="0" x2={i * 80} y2="900" />
          ))}
        </g>

        {/* Large Decorative SVG Rings (Gold) */}
        <g transform="translate(1100, 450)" opacity="0.6">
          <circle r="320" stroke="url(#premiumLine)" strokeWidth="1" fill="none" strokeDasharray="30 60" />
          <motion.circle 
            r="260" stroke="url(#premiumLine)" strokeWidth="2" fill="none"
            animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          />
          <circle r="180" stroke="url(#premiumLine)" strokeWidth="0.5" fill="none" opacity="0.3" />
        </g>

        {/* Neural Hubs (Large & Glowing) */}
        {[
          [1100, 450], [850, 300], [1200, 650], [750, 550], [1300, 200]
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="40" fill="url(#hubGlow)" className="opacity-20 animate-pulse" />
            <circle cx={cx} cy={cy} r="6" fill="#c5a059" className="shadow-[0_0_20px_#c5a059]" />
            <motion.circle 
              cx={cx} cy={cy} r="60" stroke="#c5a059" strokeWidth="1"
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: 1, opacity: [0, 0.5, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.6 }}
            />
          </g>
        ))}

        {/* Connection Architecture */}
        <g stroke="#c5a059" strokeWidth="1.5" opacity="0.15">
          <line x1="1100" y1="450" x2="850" y2="300" />
          <line x1="1100" y1="450" x2="1200" y2="650" />
          <line x1="850" y1="300" x2="750" y2="550" />
          <line x1="1200" y1="650" x2="1300" y2="200" />
        </g>
      </svg>
    </div>

    {/* Cinematic Ambient Glows (Highly Reactive) */}
    <div className="absolute inset-0 pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity duration-1000">
      <div className="absolute top-[-15%] right-[-10%] w-[1000px] h-[1000px] bg-primary/20 rounded-full blur-[140px]" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[800px] h-[800px] bg-accent/10 rounded-full blur-[160px]" />
    </div>

    {/* Bottom vignette */}
    <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#050816] to-transparent pointer-events-none" />
      
    {/* Noise texture */}
    <div className="absolute inset-0 noise pointer-events-none opacity-[0.1]" />
  </div>
);

export default HeroBackground;
