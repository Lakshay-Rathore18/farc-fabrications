import { motion } from 'motion/react';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TESTIMONIALS = [
  {
    quote:
      'FARC turned our prototype drawings into physical parts overnight. The surface finish was indistinguishable from injection mould.',
    name: 'Callum Bright',
    role: 'Lead Mechanical Engineer',
    company: 'AEROFRAME',
  },
  {
    quote:
      "We've tried four other bureaus. None came close to the dimensional accuracy FARC delivers on resin parts. They're our sole supplier now.",
    name: 'Dr Priya Naidu',
    role: 'Product Lead',
    company: 'NOVAMED',
  },
  {
    quote:
      "Quoted in 10 minutes, printed by morning, shipped by noon. That's the pace product teams need.",
    name: 'Sam Okafor',
    role: 'Founder',
    company: 'PROTOTECH ENGINEERING',
  },
];

export default function Testimonials() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-20 md:py-28" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="testimonials-heading" className="sr-only">
          What clients say about FARC Fabrications
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.figure
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: index * 0.12, ease: EASE }}
              className="liquid-glass flex h-full flex-col justify-between p-7"
            >
              <blockquote>
                <p className="text-[0.95rem] leading-relaxed text-white/80">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-7 border-t border-white/10 pt-5">
                <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                <p className="mt-0.5 text-xs text-white/55">
                  {testimonial.role}, <span className="tracking-wide">{testimonial.company}</span>
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
