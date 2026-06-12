import { motion } from 'motion/react';

const LOGOS = [
  'Autodesk',
  'SolidWorks',
  'Onshape',
  'Formlabs',
  'Bambu Lab',
  'Ultimaker',
  'Stratasys',
  'Markforged',
];

export default function LogoCloud() {
  return (
    <section className="px-6 py-16 md:py-20" aria-labelledby="logocloud-heading">
      <div className="mx-auto max-w-6xl text-center">
        <h2 id="logocloud-heading" className="sr-only">
          Tools and platforms we work with
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60"
        >
          Trusted by engineers, designers, and builders across Australia
        </motion.p>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {LOGOS.map((name, index) => (
            <motion.li
              key={name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg font-bold tracking-tight text-white/50 transition-colors hover:text-white/80"
            >
              {name}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
