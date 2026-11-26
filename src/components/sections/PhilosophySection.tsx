import { motion, useReducedMotion } from 'motion/react';

export default function PhilosophySection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="design-philosophy" className="bg-[#142B4A] text-[#EAF1F8] py-28 md:py-40 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="space-y-14">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="text-xs font-heading text-[#BFD9F2] tabular-nums"
          >
            08 / Design Philosophy
          </motion.p>

          <blockquote className="font-display text-[clamp(2.45rem,5.4vw,4.95rem)] leading-[1.05] tracking-[-0.015em] text-[#EAF1F8] max-w-5xl">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={prefersReduced ? { y: 0 } : { y: '105%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                Every pixel has a{' '}
                <em className="font-accent italic font-normal text-[#BFD9F2]">purpose.</em>
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1 mt-1">
              <motion.span
                className="block"
                initial={prefersReduced ? { y: 0 } : { y: '105%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              >
                Every interaction tells a{' '}
                <em className="font-accent italic font-normal text-[#BFD9F2]">story.</em>
              </motion.span>
            </span>
          </blockquote>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-10 border-t border-[#BFD9F2]/15"
          >
            <div className="md:col-span-4">
              <p className="font-accent italic text-2xl text-[#BFD9F2]">
                Proportion, light &amp; quiet precision.
              </p>
            </div>
            <div className="md:col-span-4">
              <p className="text-[15px] leading-[1.75] text-[#EAF1F8]/90">
                Dark luxury design relies on disciplined negative space rather than ornamentation.
                Every margin, typographic scale, and subtle highlight exists to give your brand room
                to breathe.
              </p>
            </div>
            <div className="md:col-span-4">
              <p className="text-[15px] leading-[1.75] text-[#A8B9D5]">
                Beneath the surface calm sits resilient engineering—semantic markup, thoughtful
                WordPress structure, and smooth motion across every screen size.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
