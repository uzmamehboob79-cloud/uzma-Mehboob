import { motion, useReducedMotion } from 'motion/react';
import { IMAGES } from '../../data/portfolioData';
import ResilientImage from '../ResilientImage';

export default function PersonalTouchSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="personal-touch" className="relative bg-[#071426] text-[#EAF1F8] py-24 md:py-32 overflow-hidden">
      {/* Gentle Floating Decorative Geometric Frame */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none hidden lg:block absolute right-14 top-20 w-44 h-44 border border-[#BFD9F2]/12"
        />
      )}

      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Workspace Photography with Floating Accent Frame (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="border border-[#BFD9F2]/18 p-2 bg-[#0B1D35]">
              <ResilientImage
                src={IMAGES.personalStudio}
                alt="Evening creative studio desk with architectural monographs, matte mug, and laptop"
                wrapperClassName="w-full aspect-[3/4]"
                fallbackTitle="Midnight Studio Desk"
              />
            </div>

            {!prefersReduced && (
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-3 absolute -bottom-5 -right-5 bg-[#142B4A] border border-[#BFD9F2]/25 px-5 py-3 shadow-xl"
              >
                <span className="w-2 h-2 rounded-full bg-[#BFD9F2] shadow-[0_0_10px_#BFD9F2]" />
                <span className="text-xs font-heading text-[#EAF1F8]">
                  Late-Evening Creative Focus
                </span>
              </motion.div>
            )}
          </motion.div>

          {/* Right Human Narrative (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <p className="text-xs font-heading text-[#BFD9F2] tabular-nums">
              15 / Personal Touch
            </p>

            <h2 className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] leading-[1.08]">
              Quiet evenings,{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">architectural</em>{' '}
              monographs, and thoughtful digital craft.
            </h2>

            <p className="text-[16px] leading-[1.8] text-[#EAF1F8]/90 max-w-2xl">
              My best interfaces begin away from screens—studying architectural proportions,
              sketching page rhythm in a linen notebook, and refining typographic details over a
              warm cup of coffee before writing a single line of code.
            </p>

            <p className="text-[16px] leading-[1.8] text-[#A8B9D5] max-w-2xl">
              I believe websites should feel composed and human—honoring both the brand behind them
              and the visitor experiencing them late at night or in a busy studio afternoon.
            </p>

            <div className="pt-8 border-t border-[#BFD9F2]/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-heading text-[#A8B9D5]">Inspiration</p>
                <p className="font-display text-2xl text-[#EAF1F8] mt-1">
                  Architecture &amp; Print Type
                </p>
              </div>
              <div>
                <p className="text-xs font-heading text-[#A8B9D5]">Studio Cadence</p>
                <p className="font-display text-2xl text-[#EAF1F8] mt-1">
                  Unhurried Deep Craft
                </p>
              </div>
              <div>
                <p className="text-xs font-heading text-[#A8B9D5]">Signature</p>
                <p className="font-accent italic text-3xl text-[#BFD9F2] mt-0.5">Uzma M.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
