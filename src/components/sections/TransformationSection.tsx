import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES } from '../../data/portfolioData';
import ResilientImage from '../ResilientImage';

export default function TransformationSection() {
  const [sliderPos, setSliderPos] = useState(52);

  return (
    <section id="transformation" className="bg-[#0B1D35] text-[#EAF1F8] py-24 md:py-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12"
        >
          <div>
            <p className="text-xs font-heading text-[#BFD9F2] mb-3 tabular-nums">
              10 / Website Transformation
            </p>
            <h2 className="font-display text-[clamp(2.3rem,4.5vw,3.85rem)] leading-[1.06]">
              From dated clutter to{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">nocturnal</em>{' '}
              authority.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSliderPos(15)}
              className="px-4 py-2 text-xs font-heading border border-[#BFD9F2]/25 text-[#EAF1F8] hover:border-[#BFD9F2] transition-colors whitespace-nowrap shrink-0"
            >
              Inspect Before
            </button>
            <button
              type="button"
              onClick={() => setSliderPos(50)}
              className="px-4 py-2 text-xs font-heading border border-[#BFD9F2]/25 text-[#EAF1F8] hover:border-[#BFD9F2] transition-colors whitespace-nowrap shrink-0"
            >
              50 / 50 Split
            </button>
            <button
              type="button"
              onClick={() => setSliderPos(88)}
              className="px-4 py-2 text-xs font-heading bg-[#BFD9F2] text-[#071426] font-semibold hover:bg-[#EAF1F8] transition-colors whitespace-nowrap shrink-0"
            >
              Reveal After
            </button>
          </div>
        </motion.div>

        {/* Interactive Comparison Viewport */}
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-[16/9] max-h-[620px] overflow-hidden border border-[#BFD9F2]/20 bg-[#071426] select-none"
        >
          <div className="absolute inset-0">
            <ResilientImage
              src={IMAGES.afterMidnight}
              alt="Redesigned midnight navy editorial website with Cormorant Garamond serif typography"
              wrapperClassName="w-full h-full"
              fallbackTitle="After — Midnight Navy Redesign"
            />
          </div>

          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <ResilientImage
              src={IMAGES.beforeLegacy}
              alt="Dated cluttered legacy business website prior to redesign"
              wrapperClassName="w-full h-full"
              fallbackTitle="Before — Legacy Site"
            />
          </div>

          <div className="pointer-events-none absolute top-4 left-4 bg-[#071426]/90 border border-[#BFD9F2]/20 text-[#EAF1F8] px-3 py-1.5 text-xs font-heading">
            Before · Legacy Template
          </div>
          <div className="pointer-events-none absolute top-4 right-4 bg-[#BFD9F2] text-[#071426] px-3 py-1.5 text-xs font-heading font-semibold">
            After · Bespoke Midnight Redesign
          </div>

          <div
            className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#BFD9F2] shadow-[0_0_16px_rgba(191,217,242,0.8)]"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#071426] border border-[#BFD9F2] shadow-lg flex items-center justify-center text-[#BFD9F2]">
              <MoveHorizontal className="w-4 h-4" strokeWidth={1.5} />
            </div>
          </div>

          <input
            type="range"
            min={5}
            max={95}
            value={sliderPos}
            aria-label="Drag to compare before and after website redesign"
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 mt-10 border-t border-[#BFD9F2]/12"
        >
          <div>
            <p className="font-display text-4xl text-[#BFD9F2] tabular-nums">4.8s → 1.1s</p>
            <p className="text-sm font-heading text-[#EAF1F8] mt-1">
              Largest Contentful Paint Improvement
            </p>
            <p className="text-xs text-[#A8B9D5] mt-1">
              Replaced heavy legacy scripts with lean semantic markup.
            </p>
          </div>
          <div>
            <p className="font-display text-4xl text-[#BFD9F2] tabular-nums">+64%</p>
            <p className="text-sm font-heading text-[#EAF1F8] mt-1">
              Inquiry Form Completion Rate
            </p>
            <p className="text-xs text-[#A8B9D5] mt-1">
              Measured within 90 days of launching the calm single-path flow.
            </p>
          </div>
          <div>
            <p className="font-display text-4xl text-[#BFD9F2] tabular-nums">100%</p>
            <p className="text-sm font-heading text-[#EAF1F8] mt-1">
              Responsive Breakpoint Stability
            </p>
            <p className="text-xs text-[#A8B9D5] mt-1">
              Fluid typography and zero overflow across mobile and desktop.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
