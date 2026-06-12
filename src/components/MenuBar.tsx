import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { AppleLogo } from './ui';

const MENU_ITEMS = ['File', 'Services', 'Materials', 'Gallery', 'Contact'];

/**
 * Decorative macOS-style menu bar strip. Pure visual chrome — duplicated
 * navigation lives in the real navbar, so this is hidden from AT.
 */
export default function MenuBar() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="flex h-10 items-center justify-between border-t border-b border-white/10 bg-black/40 px-5 text-xs text-white/60 backdrop-blur-md"
    >
      <div className="flex items-center gap-5">
        <AppleLogo className="h-3.5 w-3.5 text-white/80" />
        <span className="font-bold text-white/90">FARC</span>
        {MENU_ITEMS.map((item) => (
          <span key={item} className="hidden sm:inline">
            {item}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <Search className="h-3.5 w-3.5" />
        <span>Mon–Fri 8AM–6PM AEST</span>
      </div>
    </motion.div>
  );
}
