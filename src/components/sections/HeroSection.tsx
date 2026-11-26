import { useRef, type MouseEvent } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { IMAGES } from '../../data/portfolioData';
import ResilientImage from '../ResilientImage';
import StarlightAtmosphere from '../StarlightAtmosphere';

const LINE_1 = [
  { text: 'Crafting', accent: false },
  { text: 'Digital', accent: true },
];
const LINE_2 = [
  { text: 'Experiences', accent: false },
  { text: 'Beyond', accent: true },
];
const LINE_3 = [
  { text: 'the', accent: false },
  { text: 'Ordinary.', accent: true },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 });

  const crystalX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const crystalY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [24, -24]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [20, -20]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const renderWordMask = (
    words: { text: string; accent: boolean }[],
    baseDelay: number,
  ) =>
    words.map((word, idx) => (
      <span key={word.text} className="inline-block overflow-hidden align-bottom mr-[0.24em] pb-1">
        <motion.span
          className={`inline-block ${
            word.accent ? 'font-accent italic font-normal text-[#BFD9F2]' : ''
          }`}
          initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '115%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{
            duration: 0.9,
            delay: baseDelay + idx * 0.11,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {word.text}
        </motion.span>
      </span>
    ));

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-between bg-[#071426] text-[#EAF1F8] pt-28 md:pt-32 pb-10 overflow-hidden"
    >
      {/* Ambient Radial Navy-Blue Glow */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: glowX, y: glowY }}
        className="pointer-events-none absolute -top-24 right-[-10%] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(36,63,96,0.52)_0%,rgba(11,29,53,0.2)_45%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-18%] left-[-12%] w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(20,43,74,0.55)_0%,transparent_70%)] blur-2xl"
      />

      {/* Sparkling Stars, Floating Particles & Light Trail */}
      <StarlightAtmosphere density="hero" showTrail />

      <motion.div
        style={prefersReduced ? undefined : { opacity: scrollOpacity, scale: scrollScale }}
        className="relative z-10 max-w-[1360px] w-full mx-auto px-6 md:px-10 flex-1 flex flex-col justify-center"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Typographic Composition */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <p className="text-[11px] font-heading font-semibold tracking-[0.24em] text-[#BFD9F2]">
                3 YEARS OF CREATIVE DEVELOPMENT
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-heading text-[#A8B9D5]">
                <span className="text-[#EAF1F8] font-medium">Uzma Mehboob</span>
                <span aria-hidden="true">·</span>
                <span>Web Developer &amp; WordPress Developer</span>
              </div>
            </motion.div>

            {/* Word-by-Word Masked Editorial Display Headline */}
            <h1 className="font-display text-[clamp(2.9rem,6.3vw,5.6rem)] leading-[0.98] tracking-[-0.02em] text-[#EAF1F8]">
              <span className="block">{renderWordMask(LINE_1, 0.18)}</span>
              <span className="block">{renderWordMask(LINE_2, 0.38)}</span>
              <span className="block">{renderWordMask(LINE_3, 0.58)}</span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="text-[16px] md:text-[17px] leading-[1.75] text-[#A8B9D5] max-w-xl"
            >
              Designing and developing bespoke websites, architectural WordPress systems, and
              precision Elementor builds with nocturnal depth and effortless clarity.
            </motion.p>

            {/* Dual CTAs with Subtle Blue Glow Hover */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.84, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={() => scrollTo('#featured-projects')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#BFD9F2] text-[#071426] font-heading text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 hover:bg-[#EAF1F8] hover:shadow-[0_0_30px_rgba(191,217,242,0.35)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BFD9F2]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#BFD9F2]/30 text-[#EAF1F8] font-heading text-sm font-medium tracking-wide whitespace-nowrap shrink-0 hover:border-[#BFD9F2] hover:bg-[#142B4A]/70 hover:shadow-[0_0_24px_rgba(191,217,242,0.2)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BFD9F2]"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </motion.div>
          </div>

          {/* Right Floating 3D Crystal Sculpture with Mouse Parallax + Soft Radial Blue Light */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              aria-hidden="true"
              animate={prefersReduced ? undefined : { scale: [1, 1.06, 1], opacity: [0.45, 0.72, 0.45] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(191,217,242,0.22)_0%,rgba(20,43,74,0.35)_45%,transparent_72%)] blur-2xl"
            />

            <motion.div
              style={prefersReduced ? undefined : { x: crystalX, y: crystalY }}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[430px]"
            >
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="border border-[#BFD9F2]/20 p-2 bg-[#0B1D35]/60 shadow-[0_28px_70px_rgba(0,0,0,0.55)]"
              >
                <ResilientImage
                  src={IMAGES.heroCrystal}
                  alt="Midnight navy developer workstation with laptop displaying HTML, CSS, and WordPress PHP code on dark slate stone"
                  loading="eager"
                  wrapperClassName="w-full aspect-[3/4]"
                  fallbackTitle="Midnight Coding Atelier"
                />
              </motion.div>

              <div className="mt-3 flex items-center justify-between text-[11px] font-heading text-[#A8B9D5]">
                <span>Midnight Atelier Edition</span>
                <span className="tabular-nums text-[#BFD9F2]">2023 — 2026</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.05 }}
        className="relative z-10 max-w-[1360px] w-full mx-auto px-6 md:px-10 pt-8 flex items-center justify-between border-t border-[#BFD9F2]/10"
      >
        <button
          type="button"
          onClick={() => scrollTo('#about')}
          className="inline-flex items-center gap-3 text-xs font-heading text-[#A8B9D5] hover:text-[#BFD9F2] transition-colors group"
        >
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-8 h-8 rounded-full border border-[#BFD9F2]/30 flex items-center justify-center text-[#BFD9F2] group-hover:border-[#BFD9F2]"
          >
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.5} />
          </motion.span>
          <span className="tracking-wider">Scroll to explore</span>
        </button>

        <div className="hidden sm:flex items-center gap-6 text-xs font-heading text-[#A8B9D5]">
          <span>WordPress Architecture</span>
          <span aria-hidden="true">·</span>
          <span>Elementor Pro</span>
          <span aria-hidden="true">·</span>
          <span>Front-End Craft</span>
        </div>
      </motion.div>
    </section>
  );
}
