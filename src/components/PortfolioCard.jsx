import { motion } from 'framer-motion';
import { TrendingUp, Zap, ChevronRight } from 'lucide-react';
import { ALLOCATION_DATA } from '../../constants/site';
import { cn } from '../../utils/cn';

/* ─── Animated allocation bar row ─────────────── */
function AllocationRow({ label, value, colorClass, index }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted">
        <span>{label}</span>
        <span className="text-white">{value}</span>
      </div>
      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: value }}
          transition={{ duration: 1.4, delay: 0.4 + index * 0.15, ease: [0.16, 1, 0.3, 1] }}
          className={cn('h-full rounded-full', colorClass)}
        />
      </div>
    </div>
  );
}

/* ─── Portfolio Card ────────────────────────────── */
const PortfolioCard = () => (
  <div className="relative z-10 glass rounded-3xl p-10 overflow-hidden">
    {/* Top accent line */}
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />

    {/* Header */}
    <div className="flex justify-between items-start mb-10">
      <div>
        <p className="text-[10px] font-bold tracking-widest text-muted uppercase mb-1.5">
          Global Allocation
        </p>
        <h3 className="text-4xl font-serif font-bold tracking-tight text-white">
          $4.2B<span className="text-primary">.00</span>
        </h3>
      </div>
      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center border border-accent/20">
        <TrendingUp className="w-6 h-6 text-accent" />
      </div>
    </div>

    {/* Allocation bars */}
    <div className="space-y-5">
      {ALLOCATION_DATA.map((item, i) => (
        <AllocationRow key={item.label} {...item} index={i} />
      ))}
    </div>

    {/* AI Signal footer */}
    <div className="mt-10 p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
          <Zap className="w-4 h-4 text-primary" />
        </div>
        <div className="text-xs">
          <p className="text-muted font-medium">Market Pulse</p>
          <p className="text-white font-bold">Buy Signal: Strong</p>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-slate-700" />
    </div>
  </div>
);

export default PortfolioCard;
