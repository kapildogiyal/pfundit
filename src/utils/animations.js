// Shared Framer Motion animation variants

export const SPRING = [0.16, 1, 0.3, 1];

export const fadeUp = {
  hidden:  { opacity: 0, y: 30, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.0, ease: SPRING },
  },
};

export const fadeUpSimple = {
  hidden:  { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: SPRING },
  },
};

export const staggerContainer = (stagger = 0.12, delayChildren = 0) => ({
  hidden:  {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.94, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: SPRING },
  },
};

export const wordReveal = {
  hidden:  { opacity: 0, y: '100%', filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: '0%',
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: SPRING },
  },
};
