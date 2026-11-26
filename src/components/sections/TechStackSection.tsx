import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TECH_STACK } from '../../data/portfolioData';

export default function TechStackSection() {
  const [selectedId, setSelectedId] = useState(TECH_STACK[0].id);
  const activeTech = TECH_STACK.find((t) => t.id === selectedId) || TECH_STACK[0];
  const prefersReduced = useReducedMotion();

  return (
    <section id="technology-stack" className="bg-[#071426] text-[#EAF1F8] py-24 md:py-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Intro + Subtle Floating Tech Chips */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-10"
          >
            <div>
              <p className="text-xs font-heading text-[#BFD9F2] mb-3 tabular-nums">
                09 / Technology Stack
              </p>
              <h2 className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] leading-[1.06]">
                The tools behind{' '}
                <em className="font-accent italic font-normal text-[#BFD9F2]">seamless</em>{' '}
                execution.
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {TECH_STACK.map((tech, idx) => {
                const isSelected = tech.id === selectedId;
                return (
                  <motion.button
                    key={tech.id}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    animate={
                      prefersReduced
                        ? undefined
                        : { y: [0, idx % 2 === 0 ? -4 : 4, 0] }
                    }
                    onClick={() => setSelectedId(tech.id)}
                    className={`p-4 text-left border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#BFD9F2] ${
                      isSelected
                        ? 'bg-[#BFD9F2] text-[#071426] border-[#BFD9F2] shadow-[0_0_24px_rgba(191,217,242,0.22)]'
                        : 'bg-[#0B1D35] text-[#EAF1F8] border-[#BFD9F2]/15 hover:border-[#BFD9F2]/40'
                    }`}
                  >
                    <p className="font-display text-2xl leading-tight">{tech.name}</p>
                    <p
                      className={`text-[11px] font-heading mt-1 ${
                        isSelected ? 'text-[#071426]/80' : 'text-[#A8B9D5]'
                      }`}
                    >
                      {tech.role}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Detailed Specification Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-[#0B1D35] border border-[#BFD9F2]/18 p-8 md:p-12 min-h-[340px] flex flex-col justify-between"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTech.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#BFD9F2]/12 text-xs font-heading text-[#A8B9D5]">
                  <span>{activeTech.role}</span>
                  <span className="tabular-nums text-[#BFD9F2] font-medium">
                    {activeTech.experience} · {activeTech.depth}
                  </span>
                </div>

                <h3 className="font-display text-4xl md:text-5xl text-[#EAF1F8]">
                  {activeTech.name}
                </h3>

                <p className="text-[15.5px] leading-[1.75] text-[#A8B9D5]">
                  {activeTech.summary}
                </p>

                <div className="pt-4 border-t border-[#BFD9F2]/12 space-y-2.5">
                  <p className="text-xs font-heading uppercase tracking-[0.12em] text-[#BFD9F2]">
                    Production Capabilities
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                    {activeTech.patterns.map((pattern) => (
                      <p key={pattern} className="text-sm font-heading text-[#EAF1F8]">
                        {pattern}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
