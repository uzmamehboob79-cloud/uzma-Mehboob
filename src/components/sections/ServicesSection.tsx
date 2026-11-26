import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES, SERVICES } from '../../data/portfolioData';
import ResilientImage from '../ResilientImage';

export default function ServicesSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeService = SERVICES[selectedIdx];

  const handleInquiry = () => {
    const contact = document.querySelector('#contact');
    if (contact) contact.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="bg-[#071426] text-[#EAF1F8] py-24 md:py-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#BFD9F2]/12"
        >
          <div className="lg:col-span-6">
            <p className="text-xs font-heading text-[#BFD9F2] mb-3 tabular-nums">
              04 / Services
            </p>
            <h2 className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] leading-[1.06] text-[#EAF1F8]">
              Bespoke disciplines for brands that{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">refuse</em> templates.
            </h2>
          </div>
          <div className="lg:col-span-6 flex items-end lg:justify-end">
            <p className="text-[15px] leading-relaxed text-[#A8B9D5] max-w-md">
              Six specialized capabilities—from WordPress and Elementor Pro systems to custom web
              development, responsive polish, and full website redesigns.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-start">
          {/* Staggered Asymmetric 6-Service Interactive List (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((service, idx) => {
              const active = idx === selectedIdx;
              const isOffset = idx % 2 === 1;
              return (
                <motion.button
                  key={service.number}
                  type="button"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left p-6 border transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#BFD9F2] ${
                    isOffset ? 'sm:translate-y-4' : ''
                  } ${
                    active
                      ? 'bg-[#142B4A] border-[#BFD9F2]/50 shadow-[0_12px_36px_rgba(191,217,242,0.12)]'
                      : 'bg-[#0B1D35] border-[#BFD9F2]/12 hover:border-[#BFD9F2]/35'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-heading mb-4">
                    <span className="tabular-nums text-[#BFD9F2]">{service.number}</span>
                    <span className="text-[#A8B9D5] tabular-nums">{service.timeline}</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-[26px] text-[#EAF1F8] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs font-heading text-[#A8B9D5] mt-2 leading-relaxed">
                    {service.discipline}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Sticky Preview & Deliverable Panel (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28 bg-[#0B1D35] p-6 md:p-8 border border-[#BFD9F2]/18"
          >
            <ResilientImage
              src={IMAGES.serviceStudio}
              alt="Dark MacBook Pro on slate stone displaying a bespoke midnight navy WordPress editorial site"
              wrapperClassName="w-full aspect-[4/3] mb-6 border border-[#BFD9F2]/12"
              fallbackTitle="WordPress & Design Studio"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                <div className="flex items-center justify-between text-xs font-heading text-[#A8B9D5]">
                  <span>Discipline {activeService.number}</span>
                  <span className="tabular-nums text-[#BFD9F2] font-medium">
                    Est. {activeService.timeline}
                  </span>
                </div>

                <h3 className="font-display text-3xl text-[#EAF1F8]">{activeService.title}</h3>

                <p className="text-[15px] leading-[1.7] text-[#EAF1F8]/88">
                  {activeService.description}
                </p>

                <ul className="pt-4 border-t border-[#BFD9F2]/12 space-y-2.5">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="text-sm font-heading text-[#EAF1F8] flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#BFD9F2] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={handleInquiry}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#BFD9F2] text-[#071426] font-heading text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 hover:bg-[#EAF1F8] hover:shadow-[0_0_24px_rgba(191,217,242,0.28)] transition-all"
                  >
                    <span>Book This Service</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
