import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQS } from '../../data/portfolioData';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#0B1D35] text-[#EAF1F8] py-24 md:py-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-4"
          >
            <p className="text-xs font-heading text-[#BFD9F2] tabular-nums">
              16 / Frequently Asked Questions
            </p>
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.06]">
              Questions,{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">answered</em> clearly.
            </h2>
            <p className="text-sm leading-relaxed text-[#A8B9D5]">
              Clear expectations before starting a custom WordPress build, Elementor Pro system, or
              website transformation.
            </p>
          </motion.div>

          <div className="lg:col-span-8 divide-y divide-[#BFD9F2]/15 border-t border-b border-[#BFD9F2]/15">
            {FAQS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(item.id)}
                    className="w-full py-6 md:py-7 text-left flex items-center justify-between gap-6 group focus-visible:outline-2 focus-visible:outline-[#BFD9F2]"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="text-xs font-heading text-[#BFD9F2] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-2xl md:text-3xl text-[#EAF1F8] group-hover:text-[#BFD9F2] transition-colors">
                        {item.question}
                      </span>
                    </div>
                    <span className="w-9 h-9 border border-[#BFD9F2]/25 flex items-center justify-center shrink-0 text-[#EAF1F8] group-hover:border-[#BFD9F2] group-hover:text-[#BFD9F2] transition-colors">
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={1.5} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-7 pl-9 md:pl-10 pr-4 text-[15.5px] leading-[1.75] text-[#A8B9D5] max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
