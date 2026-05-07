import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, ChevronRight, Globe, Shield, Zap } from 'lucide-react';
import { cn } from '../utils/cn';
import { useScrolled } from '../hooks/useScrolled';
import { NAV_LINKS } from '../constants/site';
import logo from '../assets/LOGO.png';

/* ─── Magnetic Button Hook ─────────────────────── */
function MagneticButton({ children, className, onClick }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.15, y: middleY * 0.15 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;
  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}

/* ─── Sub-components ────────────────────────────── */
function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center gap-3 group cursor-pointer select-none"
    >
      <img
        src={logo}
        alt="Pfundit"
        className="h-8 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </motion.div>
  );
}

function NavLink({ name, href, delay }) {
  return (
    <motion.a
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      href={href}
      className="relative text-[13px] font-medium text-slate-400 hover:text-white transition-colors duration-300 py-2 group"
    >
      {name}
      {/* Premium animated underline */}
      <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-all duration-500 group-hover:w-full group-hover:via-primary" />
    </motion.a>
  );
}

function CtaButton({ size = 'sm', className = '' }) {
  const sizeClasses = size === 'lg'
    ? 'px-10 py-4 text-[15px] gap-3'
    : 'px-7 py-2.5 text-[13px] gap-2';

  return (
    <MagneticButton
      className={cn(
        'relative flex items-center font-medium rounded-full overflow-hidden group',
        'bg-white text-[#050816]',
        'hover:shadow-btn-gold transition-all duration-500',
        sizeClasses,
        className,
      )}
    >
      <span className="relative z-10 flex items-center gap-[inherit]">
        Talk to Us
        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
      </span>
      {/* Hover shine */}
      <div className="absolute inset-0 bg-gradient-to-r from-white to-[#f0d88a] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </MagneticButton>
  );
}

/* ─── Main Navbar ───────────────────────────────── */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrolled(20);

  return (
    <motion.nav
      initial={{ y: '-100%' }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Main navigation"
      className={cn(
        'fixed top-0 w-full z-[100] transition-all duration-700 ease-in-out',
        'px-6 md:px-12 py-5',
        scrolled && [
          'bg-[#050816]/70 backdrop-blur-2xl',
          'border-b border-white/[0.05]',
          'shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]',
          'py-3.5',
        ],
      )}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">
        {/* Left — Logo */}
        <Logo />

        {/* Centre — Desktop links */}
        <div className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link, i) => (
            <NavLink key={link.name} {...link} delay={0.1 + i * 0.05} />
          ))}
        </div>

        {/* Right — CTA + hamburger */}
        <div className="flex items-center gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <CtaButton />
          </motion.div>

          <button
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="lg:hidden p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* ─── Mobile Full-screen Menu ─────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.5 }}
            className={cn(
              'fixed inset-0 z-[90] lg:hidden',
              'bg-[#050816]/95',
              'flex flex-col items-center justify-center gap-10 p-8',
            )}
          >
            <nav className="flex flex-col items-center gap-8 text-center">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setIsOpen(false)}
                  className="font-serif text-4xl font-medium text-slate-300 hover:text-white transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
            >
              <CtaButton size="lg" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
