import { motion } from 'motion/react';
import { AppleButton, gradientStyle } from './ui';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Hero() {
  return (
    <section className="px-6 pt-32 pb-20 text-center md:pt-44" aria-labelledby="hero-heading">
      <h1
        id="hero-heading"
        className="mx-auto max-w-5xl text-[clamp(2.5rem,14vw,3.75rem)] font-black leading-[0.95] tracking-[-0.04em] md:text-[7rem]"
      >
        <motion.span
          className="block text-white"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          Precision.
        </motion.span>
        <motion.span
          className="animate-shiny block"
          style={gradientStyle}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: EASE }}
        >
          Fabricated.
        </motion.span>
      </h1>

      <motion.p
        className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
      >
        FARC Fabrications is Australia&rsquo;s premium 3D printing service bureau. From rapid
        prototypes to production-grade end-use parts — we build what you design.
      </motion.p>

      <motion.div
        className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
      >
        <AppleButton label="Get an Instant Quote" href="#contact" />
        <p className="text-xs font-medium tracking-[0.18em] text-white/60">
          FDM &middot; SLA &middot; SLS &middot; MJF &middot; Metal
        </p>
      </motion.div>
    </section>
  );
}
