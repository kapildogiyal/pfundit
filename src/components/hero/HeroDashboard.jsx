import { motion } from 'framer-motion';
import { Activity, Shield, Cpu, TrendingUp, ArrowUpRight } from 'lucide-react';
import { DASHBOARD_SIGNALS, DASHBOARD_CHART, ALLOCATION_DATA } from '../../constants/site';
import { scaleIn, slideInRight, fadeUp, staggerContainer } from '../../utils/animations';
import { cn } from '../../utils/cn';

/* ─── Mini sparkline bar chart ──────────────────── */
function SparkChart() {
  const max = Math.max(...DASHBOARD_CHART);
  return (
    <div className="flex items-end gap-1 h-14">
      {DASHBOARD_CHART.map((val, i) => {
        const heightPct = (val / max) * 100;
        const isLast = i === DASHBOARD_CHART.length - 1;
        return (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${heightPct}%` }}
            transition={{ duration: 0.7, delay: 0.8 + i * 0.055, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'flex-1 rounded-sm',
              isLast ? 'bg-primary' : 'bg-accent/40',
            )}
          />
        );
      })}
    </div>
  );
}

/* ─── Signal row ────────────────────────────────── */
function SignalRow({ label, status, color }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
      <div className="flex items-center gap-2.5">
        <span className={cn('pulse-dot', color)} />
        <span className="text-xs font-medium text-white/80">{label}</span>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-fg">
        {status}
      </span>
    </div>
  );
}

/* ─── Allocation mini-bar ───────────────────────── */
function AllocationBar({ label, value, colorClass, index }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[10px] font-semibold text-muted-fg uppercase tracking-wider">
        <span>{label}</span>
        <span className="text-white">{value}</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: value }}
          transition={{ duration: 1.3, delay: 1.0 + index * 0.14, ease: [0.16, 1, 0.3, 1] }}
          className={cn('h-full rounded-full', colorClass)}
        />
      </div>
    </div>
  );
}

/* ─── Floating badge ────────────────────────────── */
function FloatingBadge({ icon: Icon, title, value, color, className, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'glass-light rounded-xl px-4 py-3 flex items-center gap-3 shadow-card',
        'animate-float-slow',
        className,
      )}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center', color)}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      <div>
        <p className="text-[10px] text-muted-fg font-medium uppercase tracking-widest">{title}</p>
        <p className="text-sm font-bold text-white">{value}</p>
      </div>
    </motion.div>
  );
}

/* ─── Main Dashboard Visual ─────────────────────── */
const HeroDashboard = () => (
  <motion.div
    variants={staggerContainer(0.1, 0.2)}
    initial="hidden"
    animate="visible"
    className="relative w-full"
  >
    {/* Glow halo behind card */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
      w-[80%] h-[80%] rounded-full bg-accent/10 blur-[80px] pointer-events-none" />

    {/* Main dashboard card */}
    <motion.div
      variants={scaleIn}
      custom={0}
      className="relative glass rounded-3xl p-6 overflow-hidden animate-float"
    >
      {/* Top shimmer accent line */}
      <div className="absolute top-0 left-0 w-full h-px
        bg-gradient-to-r from-transparent via-accent/70 to-transparent" />

      {/* Card header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-accent/15 rounded-lg flex items-center justify-center border border-accent/20">
            <Cpu className="w-3.5 h-3.5 text-accent" />
          </div>
          <div>
            <p className="text-[10px] text-muted-fg font-bold uppercase tracking-widest">AI Credit Engine</p>
            <p className="text-sm font-bold text-white">Pfundit v3.1</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20">
          <span className="pulse-dot bg-emerald-400" />
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Live</span>
        </div>
      </div>

      {/* Sparkline chart */}
      <div className="mb-1">
        <div className="flex items-end justify-between mb-2">
          <p className="text-[10px] text-muted-fg font-bold uppercase tracking-widest">Approval Rate</p>
          <div className="flex items-center gap-1 text-emerald-400">
            <ArrowUpRight className="w-3 h-3" />
            <span className="text-[10px] font-bold">+14.2%</span>
          </div>
        </div>
        <SparkChart />
        <div className="flex justify-between mt-1.5 text-[9px] text-muted uppercase tracking-widest">
          <span>Jan</span><span>Apr</span><span>Jul</span><span>Oct</span><span>Now</span>
        </div>
      </div>

      {/* Divider */}
      <div className="my-4 border-t border-white/5" />

      {/* Portfolio allocation */}
      <div className="space-y-3 mb-4">
        <p className="text-[10px] text-muted-fg font-bold uppercase tracking-widest">Loan Book Allocation</p>
        {ALLOCATION_DATA.map((item, i) => (
          <AllocationBar key={item.label} {...item} index={i} />
        ))}
      </div>

      {/* Divider */}
      <div className="my-4 border-t border-white/5" />

      {/* AI Signal rows */}
      <div>
        <p className="text-[10px] text-muted-fg font-bold uppercase tracking-widest mb-1">
          API Signals
        </p>
        {DASHBOARD_SIGNALS.map((sig) => (
          <SignalRow key={sig.label} {...sig} />
        ))}
      </div>

      {/* Bottom shimmer */}
      <div className="absolute bottom-0 left-0 w-full h-px
        bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </motion.div>

    {/* ── Floating overlay badges ─────────────────── */}
    <FloatingBadge
      icon={TrendingUp}
      title="AUM Growth"
      value="+28.4% YoY"
      color="bg-primary/20"
      className="absolute -top-6 -right-4 z-20"
      delay={1.0}
    />
    <FloatingBadge
      icon={Activity}
      title="API Latency"
      value="38ms Avg"
      color="bg-accent/20"
      className="absolute -bottom-6 -left-4 z-20"
      delay={1.2}
    />
    <FloatingBadge
      icon={Shield}
      title="Risk Score"
      value="AAA Rated"
      color="bg-emerald-500/20"
      className="absolute bottom-24 -right-8 z-20"
      delay={1.4}
    />
  </motion.div>
);

export default HeroDashboard;
