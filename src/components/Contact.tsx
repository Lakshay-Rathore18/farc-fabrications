import { motion } from 'motion/react';
import { Mail, Phone } from 'lucide-react';
import { AppleButton, GlassPill } from './ui';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-6 py-20 md:py-28" aria-labelledby="contact-heading">
      <motion.div
        id="upload"
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, ease: EASE }}
        className="liquid-glass mx-auto max-w-5xl px-6 py-16 text-center md:px-16 md:py-20"
      >
        <h2
          id="contact-heading"
          className="text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] md:text-7xl"
        >
          Ready to build <br />
          something real?
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-white/65">
          Send us your file and we&rsquo;ll have a quote back within 10 minutes. No account needed.
          No commitment required.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <AppleButton label="Upload Your File" href="#upload" />
          <GlassPill icon={<Phone className="h-4 w-4" aria-hidden="true" />} href="tel:+61401354129">
            +61 401 354 129
          </GlassPill>
          <GlassPill icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
            [PLACEHOLDER]
          </GlassPill>
        </div>

        <footer className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-white/60">
            <span>&copy; 2025 FARC Fabrications. All rights reserved.</span>
            <nav aria-label="Legal">
              <ul className="flex gap-6">
                <li>
                  <a href="/privacy" className="inline-block py-2 transition-colors hover:text-white/90">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="inline-block py-2 transition-colors hover:text-white/90">
                    Terms of Service
                  </a>
                </li>
                <li className="py-2">ABN: [PLACEHOLDER]</li>
              </ul>
            </nav>
            <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>Mon&ndash;Fri 8AM&ndash;6PM AEST</span>
              <a href="tel:+61401354129" className="inline-block py-2 transition-colors hover:text-white/90">
                +61 401 354 129
              </a>
            </span>
          </div>
        </footer>
      </motion.div>
    </section>
  );
}
