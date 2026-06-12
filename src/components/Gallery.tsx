import { motion } from 'motion/react';
import { SectionEyebrow } from './ui';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PRINTS = [
  {
    src: '/gallery/product-01.jpg',
    alt: 'White PLA figurine of a couple standing together, fresh off the printer with glossy layer detail',
    title: 'Scan-to-statue',
    caption: 'A couple, captured in white PLA. Photographed mid-print — gift-ready by morning.',
    tall: true,
  },
  {
    src: '/gallery/product-02.jpg',
    alt: 'Four printed figurines lined up on a 256 by 256 millimetre printer build plate',
    title: 'One plate, one batch',
    caption: 'Four commissions on a single 256³ build volume. Queued at dusk, boxed by breakfast.',
    tall: false,
  },
  {
    src: '/gallery/product-03.jpg',
    alt: 'Marble-effect PLA keepsake statue of an embracing couple on a circular base',
    title: 'The keepsake',
    caption: 'Marble-effect PLA, fine-profile nozzle. Detail you can read with your fingertips.',
    tall: false,
  },
  {
    src: '/gallery/product-04.jpg',
    alt: 'Two character figures side by side: an intricate purple flame creature and a large smooth white Gengar print',
    title: 'Character work',
    caption: 'From filigree flame-work to seamless single-piece shells — two extremes, one workshop.',
    tall: true,
  },
];

const WORKSHOP = [
  {
    src: '/gallery/workshop-01.jpg',
    alt: 'Enclosed industrial 3D printer mid-print, a teal part forming on a black textured build plate',
    title: 'Climate-controlled chambers',
    caption: 'Engineering plastics need stable air — enclosed chambers hold it steady.',
  },
  {
    src: '/gallery/workshop-02.jpg',
    alt: 'Close-up of a printer toolhead laying orange filament across the first layer of a print',
    title: 'First layers, watched',
    caption: 'The first 0.2 mm decides the next two hundred. We treat it that way.',
  },
  {
    src: '/gallery/workshop-03.jpg',
    alt: 'FDM printer with orange calibration parts on the bed, lit by blue underglow',
    title: 'Calibrated before every batch',
    caption: 'Dimensional accuracy is a procedure, not a promise.',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-24 px-6 py-20 md:py-28" aria-labelledby="gallery-heading">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="max-w-2xl"
        >
          <SectionEyebrow label="Gallery" tag="Off the build plate" />
          <h2
            id="gallery-heading"
            className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-6xl"
          >
            Real parts. <br />
            Really printed.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/65">
            No renders. No mood boards. Every piece below came off a FARC machine — photographed as
            it landed, supports barely cold.
          </p>
        </motion.div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRINTS.map((print, index) => (
            <motion.li
              key={print.src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: EASE }}
              className={print.tall ? 'lg:row-span-2' : ''}
            >
              <figure className="liquid-glass group h-full overflow-hidden">
                <div className={`overflow-hidden ${print.tall ? 'aspect-[3/4] lg:aspect-auto lg:h-[26rem]' : 'aspect-[4/3] lg:h-56'}`}>
                  <img
                    src={print.src}
                    alt={print.alt}
                    width={1200}
                    height={1600}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="text-sm font-bold text-white">{print.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">{print.caption}</p>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </ul>

        {/* Workshop strip — the machines behind the parts */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-16 text-xs font-semibold uppercase tracking-[0.22em] text-white/60"
        >
          Inside the workshop
        </motion.p>
        <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {WORKSHOP.map((shot, index) => (
            <motion.li
              key={shot.src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: index * 0.12, ease: EASE }}
            >
              <figure className="liquid-glass group h-full overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="text-sm font-bold text-white">{shot.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">{shot.caption}</p>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
