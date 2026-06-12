import { motion } from 'motion/react';
import { SectionEyebrow } from './ui';

const CHIPS = ['Instant quoting', 'Geometry validation', 'Material advisory', 'Track your job'];

const PIPELINE = [
  {
    stage: 'Quoting',
    count: 3,
    color: '#ffffff',
    jobs: ['NovaMed — surgical guide', 'Jamie R — dental crown'],
  },
  {
    stage: 'Printing',
    count: 4,
    color: '#e5e5e5',
    jobs: ['Aero Components — bracket v3', 'Prototech — housing'],
  },
  {
    stage: 'Post-Processing',
    count: 5,
    color: '#a3a3a3',
    jobs: ['Structural Concepts — column', 'Greenfield — facade'],
  },
  {
    stage: 'Ready to Ship',
    count: 2,
    color: '#525252',
    jobs: ['bracket_v1 · 6× units · PLA+'],
  },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function FeatureProcess() {
  return (
    <section id="materials" className="scroll-mt-24 px-6 py-20 md:py-28" aria-labelledby="process-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <SectionEyebrow label="Process" tag="3-step workflow" />
          <h2
            id="process-heading"
            className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-6xl"
          >
            Upload. Review. <br />
            Delivered.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65">
            FARC&rsquo;s intelligent job pipeline takes your STL or STEP file from upload to doorstep
            with zero friction. We handle slicing, support generation, material selection, and
            quality checks — you just wait for the package.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {CHIPS.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/75"
              >
                {chip}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="liquid-glass p-6 md:p-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
            Today · 14 jobs in progress
          </p>
          <div className="mt-5 flex flex-col gap-3">
            {PIPELINE.map(({ stage, count, color, jobs }, index) => (
              <motion.div
                key={stage}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25 + index * 0.1, ease: EASE }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <p className="flex items-center gap-2.5 text-sm font-semibold text-white">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
                  {stage}
                  <span className="text-xs font-normal text-white/45">({count})</span>
                </p>
                <ul className="mt-2.5 flex flex-col gap-1.5">
                  {jobs.map((job) => (
                    <li key={job} className="text-xs text-white/60">
                      {job}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
