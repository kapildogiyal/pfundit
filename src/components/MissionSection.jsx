import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Target, Eye, ArrowRight, Globe, Shield, Zap } from 'lucide-react';
import { fadeUp, staggerContainer } from '../utils/animations';

const MISSION_CONTENT = {
  mission: {
    label: 'Mission',
    title: 'Expand formal credit across Asia.',
    body: 'Over 400M Indian adults and 300M across SEA remain outside formal finance — an MSME credit gap of $620B+. The barrier is legacy systems, not demand.',
    icon: Target,
    accent: '#c5a059'
  },
  vision: {
    label: 'Vision',
    title: "Asia's most trusted AI-native lending group by 2030.",
    body: 'A licensed institution that owns its loan book, stands behind every outcome, and compounds defensible IP in how credit is priced, delivered and managed.',
    icon: Eye,
    accent: '#3b82f6'
  }
};

/**
 * Interactive Mission Card with 3D Tilt and Spotlight
 */
const MissionCard = ({ label, title, body, icon: Icon, accent }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 50 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 50 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-7, 7]);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    x.set(mouseXPos / width - 0.5);
    y.set(mouseYPos / height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      variants={fadeUp}
      className="group relative h-full perspective-1000"
    >
      {/* 3D Content Wrapper */}
      <div className="relative h-full glass rounded-[2.5rem] p-12 overflow-hidden transition-premium border border-white/5 group-hover:border-white/10 group-hover:shadow-premium">

        {/* Dynamic Spotlight Effect */}
        <motion.div
          className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(600px circle at ${useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"])} ${useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"])}, ${accent}15, transparent 40%)`
          }}
        />

        {/* Architectural Blueprint elements */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <circle cx="100%" cy="0%" r="200" fill="none" stroke="white" strokeWidth="1" strokeDasharray="4 8" />
            <rect width="100%" height="100%" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="20 20" />
          </svg>
        </div>

        {/* Corner Brackets */}
        <div className="absolute top-8 left-8 w-4 h-4 border-t border-l border-white/10 group-hover:border-primary/40 transition-colors" />
        <div className="absolute bottom-8 right-8 w-4 h-4 border-b border-r border-white/10 group-hover:border-primary/40 transition-colors" />

        {/* Content Layer (TranslateZ for 3D depth) */}
        <div style={{ transform: "translateZ(50px)" }} className="relative z-10">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/30 transition-premium">
                <Icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-500" />
              </div>
              <span className="text-[12px] font-bold uppercase tracking-[0.4em] text-primary/80">{label}</span>
            </div>

            {/* Live Indicator */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Active</span>
            </div>
          </div>

          <h3 className="font-serif text-3xl text-white mb-6 leading-[1.1] tracking-tight group-hover:text-gradient-gold transition-all duration-700">
            {title}
          </h3>

          <p className="text-slate-400 text-[15px] leading-[1.7] mb-10 max-w-[95%] font-medium">
            {body}
          </p>
        </div>

        {/* Bottom Decorative Stream */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] overflow-hidden opacity-20">
          <motion.div
            className="h-full w-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: accent === '#3b82f6' ? 2.5 : 0 }}
          />
        </div>
      </div>
    </motion.div>
  );
};

const MissionSection = () => {
  return (
    <section id="mission" className="relative py-32 px-6 md:px-12 bg-[#020510] overflow-hidden group/section">

      {/* ─── Seamless Transition System ─────────────────────────────────────── */}
      {/* Top Vignette to blend with Hero */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#050816] to-transparent z-10 pointer-events-none" />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Global Connection Mesh (Faded at top/bottom for seamlessness) */}
        <div className="absolute inset-0 opacity-[0.04] group-hover/section:opacity-[0.08] transition-opacity duration-1000 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]">
          <svg width="100%" height="100%" className="scale-110 rotate-6">
            <pattern id="globalGrid" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="1" fill="white" />
              <path d="M 100 50 L 0 50 M 50 100 L 50 0" stroke="white" strokeWidth="0.2" fill="none" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#globalGrid)" />
          </svg>
        </div>

        {/* Moving Data Particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/20 rounded-full"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              opacity: 0
            }}
            animate={{
              y: [null, "-20%"],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          />
        ))}

        {/* Ambient Atmospheric Glows */}
        <div className="absolute top-[-10%] left-[10%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[5%] w-[800px] h-[800px] bg-accent/10 rounded-full blur-[160px]" />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          variants={staggerContainer(0.12, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-24"
        >
          {/* Refined Strategic Core Chip */}
          <div className="flex justify-center mb-8">
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-white/5 hover:border-primary/20 transition-colors duration-500"
            >
              <Zap className="w-3 h-3 text-primary/80" />
              <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-primary/70">Strategic Core</span>
            </motion.div>
          </div>

          <div className="relative inline-block">
            <motion.h2
              variants={fadeUp}
              className="font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] text-white mb-8 leading-[0.95] tracking-tighter"
            >
              Mission <span className="text-primary/30 font-light italic">&</span> Vision
            </motion.h2>
            {/* Underline detail */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '50%' }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="absolute -bottom-1 left-[25%] h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            />
          </div>

          <motion.p
            variants={fadeUp}
            className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light"
          >
            Closing the credit gap across Asia — <span className="text-white/90 font-medium italic underline decoration-primary/30 underline-offset-8">compliantly, at scale</span>, with technology that earns trust.
          </motion.p>
        </motion.div>

        {/* Extraordinary Cards Grid */}
        <motion.div
          variants={staggerContainer(0.2, 0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 px-4 md:px-0"
        >
          <MissionCard {...MISSION_CONTENT.mission} />
          <MissionCard {...MISSION_CONTENT.vision} />
        </motion.div>
      </div>

      {/* Background Noise & Grid Detail */}
      <div className="absolute inset-0 noise pointer-events-none opacity-[0.08]" />
    </section>
  );
};

export default MissionSection;
