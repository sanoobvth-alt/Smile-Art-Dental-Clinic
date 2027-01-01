/** Framer Motion-compatible variant definitions. Kept dependency-free until Framer Motion is available. */
export const motionVariants = {
  fadeUp: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.7, ease: 'easeOut' } },
  },
  maskReveal: {
    hidden: { opacity: 0, y: '100%' },
    visible: { opacity: 1, y: '0%', transition: { duration: 0.8, ease: 'easeOut' } },
  },
  staggerContainer: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
  },
  staggerItem: {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
  },
  typewriter: {
    hidden: { width: 0 },
    visible: { width: '100%', transition: { duration: 1.8, ease: 'linear' } },
  },
} as const;

export const countUpConfig = {
  from: 0,
  duration: 1.5,
  once: true,
  viewportAmount: 0.4,
} as const;

export const motionViewportConfig = {
  once: true,
  amount: 0.15,
  margin: '0px 0px -8% 0px',
} as const;

/** Both Amber desktop transforms and native mobile scrolling use this same viewport element. */
export function getMotionViewportRoot(): HTMLElement | null {
  return typeof document === 'undefined' ? null : document.getElementById('lab-viewport');
}

export const sectionMotionMap = {
  hero: { heading: 'typewriter', description: 'fadeUp', actions: 'staggerContainer' },
  milestones: { statistics: 'countUp', labels: 'fadeUp' },
  about: { heading: 'maskReveal', content: 'staggerContainer', images: 'fadeIn' },
  treatments: { heading: 'maskReveal', description: 'fadeUp', cards: 'staggerContainer' },
  whyChoose: { heading: 'maskReveal', description: 'fadeUp', cards: 'staggerContainer' },
  doctors: { heading: 'maskReveal', cards: 'staggerContainer' },
  gallery: { heading: 'maskReveal', images: 'staggerContainer' },
  testimonials: { heading: 'maskReveal', cards: 'staggerContainer' },
  booking: { heading: 'maskReveal', description: 'fadeUp', form: 'staggerContainer' },
  contact: { heading: 'maskReveal', details: 'staggerContainer' },
  footer: { content: 'fadeIn', links: 'staggerContainer' },
} as const;
