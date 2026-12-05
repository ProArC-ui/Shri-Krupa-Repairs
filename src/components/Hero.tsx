import { motion } from 'framer-motion';
import { ArrowRight, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import heroWorkshopImg from '../assets/images/hero-workshop.jpg';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-[#101214] pt-20"
    >
      {/* Background Machinery Image */}
      <div className="absolute inset-0">
        <img
          src={heroWorkshopImg}
          alt="Heavy industrial diesel engine and precision steel machinery inside Shri Krupa Repairs workshop"
          className="h-full w-full object-cover object-center opacity-45"
          fetchPriority="high"
        />
        {/* Multi-layer industrial dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#101214] via-[#101214]/88 to-[#101214]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101214] via-transparent to-[#101214]/60" />
        <div className="industrial-grid absolute inset-0 opacity-50" />
      </div>

      {/* Animated Orange Accent Glow & Structural Line */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: [0.18, 0.3, 0.18], scale: [1, 1.06, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#FF6B1A]/20 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#FF6B1A] via-[#FF9D45]/40 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          {/* Maharashtra-wide Service Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#FF6B1A]/35 bg-[#191D20]/90 px-4 py-1.5 text-xs font-medium tracking-wide text-[#F5F5F5] sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B1A] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF6B1A]" />
            </span>
            <MapPin className="h-3.5 w-3.5 text-[#FF9D45]" aria-hidden="true" />
            <span>Workshop &amp; On-Site Service Across Maharashtra</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-display text-4xl leading-[1.04] font-extrabold tracking-tight text-[#F5F5F5] uppercase sm:text-6xl lg:text-7xl"
          >
            Reliable Machinery Repairs.{' '}
            <span className="bg-gradient-to-r from-[#FF6B1A] to-[#FF9D45] bg-clip-text text-transparent">
              Built on Trust.
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#A8ADB2] sm:text-lg"
          >
            Professional repair and maintenance solutions for agricultural and
            special-purpose machinery. Workshop and on-site services across
            Maharashtra.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#repair-form"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg accent-gradient px-6 py-3.5 text-base font-bold text-[#101214] shadow-lg shadow-[#FF6B1A]/25 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D45]"
            >
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <span>Request a Repair</span>
            </a>

            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#191D20]/90 px-6 py-3.5 text-base font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF6B1A]/60 hover:bg-[#22272B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4 text-[#FF9D45]" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Key Service Pillars Strip (strictly factual) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-12 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#22272B] text-[#FF6B1A]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#F5F5F5]">Agricultural &amp; Industrial</p>
                <p className="text-xs text-[#A8ADB2]">Tillers, engines &amp; stone cutters</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#22272B] text-[#FF6B1A]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#F5F5F5]">Devgad Workshop</p>
                <p className="text-xs text-[#A8ADB2]">Talebajar, Sindhudurg, MH</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#22272B] text-[#FF6B1A]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#F5F5F5]">On-Site Support</p>
                <p className="text-xs text-[#A8ADB2]">Service visits across Maharashtra</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
