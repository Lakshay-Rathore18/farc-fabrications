import type { CSSProperties, ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

/* ------------------------------------------------------------------
 * Shared system-level pieces: AppleLogo, LogoMark, AppleButton,
 * SectionEyebrow, gradientStyle. Reused across every section.
 * ------------------------------------------------------------------ */

export const gradientStyle: CSSProperties = {
  backgroundImage:
    'linear-gradient(100deg, #3D81E3 0%, #A4F4FD 28%, #00d2ff 50%, #3D81E3 68%, #A4F4FD 86%, #00d2ff 100%)',
  backgroundSize: '200% auto',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
};

export function AppleLogo({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 814 1000" className={className} fill="currentColor" aria-hidden="true">
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z" />
    </svg>
  );
}

export function LogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <rect x="2" y="2" width="16" height="16" rx="5" fill="#3D81E3" />
      <rect x="22" y="2" width="16" height="16" rx="5" fill="rgba(255,255,255,0.92)" />
      <rect x="2" y="22" width="16" height="16" rx="5" fill="rgba(255,255,255,0.35)" />
      <rect x="22" y="22" width="16" height="16" rx="5" fill="url(#logomark-grad)" />
      <defs>
        <linearGradient id="logomark-grad" x1="22" y1="22" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A4F4FD" />
          <stop offset="1" stopColor="#00d2ff" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AppleButton({
  label,
  href,
  onClick,
}: {
  label: string;
  href?: string;
  onClick?: () => void;
}) {
  const inner = (
    <>
      <span>{label}</span>
      <ChevronRight
        className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
        aria-hidden="true"
      />
    </>
  );
  const classes =
    'group inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0c0c0c] transition-all duration-300 hover:bg-[#e8f6ff] hover:shadow-[0_0_40px_-8px_rgba(0,210,255,0.55)]';
  if (href) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}

export function SectionEyebrow({ label, tag }: { label: string; tag?: string }) {
  return (
    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
      <span className="text-[#A4F4FD]">{label}</span>
      {tag ? (
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 normal-case tracking-normal text-white/60">
          {tag}
        </span>
      ) : null}
    </p>
  );
}

export function GlassPill({
  icon,
  children,
  href,
}: {
  icon: ReactNode;
  children: ReactNode;
  href?: string;
}) {
  const classes =
    'inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 backdrop-blur-md transition-colors hover:border-white/30 hover:text-white';
  if (href) {
    return (
      <a href={href} className={classes}>
        {icon}
        {children}
      </a>
    );
  }
  return (
    <span className={classes}>
      {icon}
      {children}
    </span>
  );
}
