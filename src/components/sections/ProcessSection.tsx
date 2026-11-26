import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PROCESS_STAGES } from '../../data/portfolioData';

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const stage = PROCESS_STAGES[activeStep];
  const progressRatio = (activeStep + 1) / PROCESS_STAGES.length;

  return (
    <section id="creative-process" className="bg-[#0B1D35] text-[#EAF1F8] py-24 md:py-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14"
        >
          <p className="text-xs font-heading text-[#BFD9F2] mb-3 tabular-nums">
            07 / Creative Process
          </p>
          <h2 className="font-display text-[clamp(2.3rem,4.5vw,3.85rem)] leading-[1.06]">
            An intentional journey from{' '}
            <em className="font-accent italic font-normal text-[#BFD9F2]">discovery</em> to launch.
          </h2>
        </motion.div>

        {/* Animated Moving Connecting Line */}
        <div className="relative mb-6">
          <div className="h-[2px] w-full bg-[#142B4A] overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: progressRatio }}
              animate={{ scaleX: progressRatio }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              style={{ originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-[#243F60] via-[#BFD9F2] to-[#EAF1F8]"
            />
          </div>
        </div>

        {/* 5-Stage Step Selector */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          role="tablist"
          aria-label="Five-stage creative process"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border border-[#BFD9F2]/15 bg-[#071426]/60"
        >
          {PROCESS_STAGES.map((item, idx) => {
            const isCurrent = idx === activeStep;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => setActiveStep(idx)}
                className={`py-6 px-4 md:px-5 text-left border-b lg:border-b-0 border-r last:border-r-0 border-[#BFD9F2]/12 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#BFD9F2] ${
                  isCurrent
                    ? 'bg-[#BFD9F2] text-[#071426]'
                    : 'hover:bg-[#142B4A]/60 text-[#EAF1F8]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-heading mb-2">
                  <span className="tabular-nums font-semibold">{item.step}</span>
                  <span className={`tabular-nums ${isCurrent ? 'text-[#071426]/80' : 'text-[#A8B9D5]'}`}>
                    {item.duration}
                  </span>
                </div>
                <p className="font-display text-2xl">{item.title}</p>
              </button>
            );
          })}
        </motion.div>

        {/* Stage Content Panel */}
        <div className="pt-12 md:pt-16 min-h-[250px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              <div className="lg:col-span-5 space-y-3">
                <p className="font-accent italic text-3xl md:text-4xl text-[#BFD9F2]">
                  {stage.italicCue}
                </p>
                <p className="text-xs font-heading text-[#A8B9D5]">
                  Client Touchpoint · {stage.clientTouchpoint}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-[16px] md:text-[17px] leading-[1.75] text-[#EAF1F8]/90">
                  {stage.summary}
                </p>

                <div className="pt-6 border-t border-[#BFD9F2]/15">
                  <p className="text-xs font-heading uppercase tracking-[0.12em] text-[#A8B9D5] mb-4">
                    Stage Deliverables
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {stage.outputs.map((output, i) => (
                      <div key={output}>
                        <span className="text-xs font-heading text-[#BFD9F2] tabular-nums">
                          0{i + 1}.
                        </span>
                        <p className="text-sm font-heading font-medium text-[#EAF1F8] mt-1">
                          {output}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
