import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { JOURNEY_MILESTONES } from '../../data/portfolioData';

export default function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = JOURNEY_MILESTONES[activeIndex];

  return (
    <section id="journey" className="bg-[#142B4A] text-[#EAF1F8] py-24 md:py-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12"
        >
          <div>
            <p className="text-xs font-heading text-[#BFD9F2] mb-3 tabular-nums">
              03 / Professional Journey
            </p>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.9rem)] leading-[1.05]">
              Three years of deliberate{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">evolution.</em>
            </h2>
          </div>
          <p className="text-sm text-[#A8B9D5] max-w-sm leading-relaxed">
            From hand-coded semantic foundations to bespoke WordPress architecture and nocturnal
            digital flagships.
          </p>
        </motion.div>

        {/* Animated Connecting Timeline Track + Glowing Markers */}
        <div className="relative mb-8 pt-4">
          <div className="h-[1px] w-full bg-[#BFD9F2]/15 relative overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-[#BFD9F2]/30 via-[#BFD9F2] to-[#BFD9F2]/30"
            />
          </div>
        </div>

        {/* Interactive Timeline Selector */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          role="tablist"
          aria-label="Three-year career milestones"
          className="grid grid-cols-1 md:grid-cols-3 border border-[#BFD9F2]/15 bg-[#0B1D35]/60"
        >
          {JOURNEY_MILESTONES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.year}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative text-left py-7 px-5 md:px-6 transition-colors duration-200 border-b md:border-b-0 md:border-r last:border-r-0 border-[#BFD9F2]/15 focus-visible:outline-2 focus-visible:outline-[#BFD9F2] ${
                  isActive
                    ? 'bg-[#243F60]/65 text-[#EAF1F8]'
                    : 'text-[#A8B9D5] hover:text-[#EAF1F8] hover:bg-[#142B4A]/40'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-heading mb-3">
                  <span className="inline-flex items-center gap-2.5 tabular-nums font-semibold text-[#BFD9F2]">
                    <span
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'bg-[#BFD9F2] shadow-[0_0_14px_rgba(191,217,242,0.9)]'
                          : 'bg-[#243F60] border border-[#BFD9F2]/40'
                      }`}
                    />
                    <span>{item.year}</span>
                  </span>
                  <span className="tabular-nums">{item.phase}</span>
                </div>
                <p className="font-display text-2xl leading-snug">{item.title}</p>
              </button>
            );
          })}
        </motion.div>

        {/* Active Milestone Detail Stage */}
        <div className="pt-12 md:pt-16 min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.year}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              <div className="lg:col-span-4">
                <p className="font-accent italic text-3xl md:text-4xl text-[#BFD9F2]">
                  {current.year}
                </p>
                <p className="font-heading text-xs text-[#A8B9D5] mt-2 tabular-nums">
                  {current.phase}
                </p>
                <div className="mt-8 pt-6 border-t border-[#BFD9F2]/15">
                  <p className="text-xs font-heading text-[#A8B9D5]">{current.metricLabel}</p>
                  <p className="font-display text-2xl text-[#EAF1F8] mt-1">
                    {current.metricValue}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <h3 className="font-display text-3xl md:text-4xl text-[#EAF1F8]">
                  {current.subtitle}
                </h3>
                <p className="text-[16px] leading-[1.75] text-[#EAF1F8]/90 max-w-2xl">
                  {current.description}
                </p>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#BFD9F2]/15">
                  {current.focus.map((point, i) => (
                    <div key={point} className="pt-2">
                      <span className="text-xs font-heading text-[#BFD9F2] tabular-nums">
                        0{i + 1}.
                      </span>
                      <p className="font-heading text-sm text-[#EAF1F8] mt-1">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
