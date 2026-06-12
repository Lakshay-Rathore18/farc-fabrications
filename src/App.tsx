import { useEffect, useRef, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuBar from './components/MenuBar';
import Dashboard from './components/Dashboard';
import FeatureProcess from './components/FeatureProcess';
import Gallery from './components/Gallery';
import LogoCloud from './components/LogoCloud';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Contact from './components/Contact';

const BACKGROUND_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4';

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  // null = follow the user's reduced-motion preference; true/false = explicit override
  const [videoPausedOverride, setVideoPausedOverride] = useState<boolean | null>(null);
  const videoPaused = videoPausedOverride ?? !!prefersReducedMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (videoPaused) {
      video.pause();
    } else {
      void video.play().catch(() => {
        /* autoplay blocked — dark scrim stands in */
      });
    }
  }, [videoPaused]);

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative min-h-screen bg-[#0c0c0c] text-white">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      {/* Fixed fullscreen background video — purely atmospheric */}
      <div className="fixed inset-0 z-0" aria-hidden="true">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src={BACKGROUND_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          onError={(event) => {
            // CDN failure: drop the broken video element; base color + scrim remain
            event.currentTarget.style.display = 'none';
          }}
        />
        {/* Contrast scrim — keeps every word legible over moving footage */}
        <div className="absolute inset-0 bg-[#0c0c0c]/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c]/80 via-transparent to-[#0c0c0c]" />
      </div>

      {/* Root film grain */}
      <div
        className="pointer-events-none fixed inset-0 z-[2] opacity-[0.05]"
        style={{ filter: 'url(#c3-noise)' }}
        aria-hidden="true"
      />

      {/* Fixed vertical guide lines */}
      <div className="guide-line guide-line--left" aria-hidden="true" />
      <div className="guide-line guide-line--right" aria-hidden="true" />

      {/* SVG noise filter definitions: root + pricing */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <filter id="c3-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 0"
            />
          </filter>
          <filter id="c3-noise-pricing">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.64  0 0 0 0 0.96  0 0 0 0 0.99  0 0 0 0.04 0"
            />
          </filter>
        </defs>
      </svg>

      {/* WCAG 2.2.2 — pause control for auto-playing background motion */}
      <button
        type="button"
        onClick={() => setVideoPausedOverride(!videoPaused)}
        aria-label={videoPaused ? 'Play background video' : 'Pause background video'}
        className="fixed bottom-5 left-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white/80 backdrop-blur-md transition-colors hover:border-white/40 hover:text-white"
      >
        {videoPaused ? (
          <Play className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Pause className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      <Navbar />

      <main id="main" className="relative z-10">
        <Hero />
        <MenuBar />
        <Dashboard />
        <FeatureProcess />
        <Gallery />
        <LogoCloud />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>
    </div>
    </MotionConfig>
  );
}
