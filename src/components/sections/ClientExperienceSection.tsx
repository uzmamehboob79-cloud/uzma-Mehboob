import { motion } from 'motion/react';
import { CLIENT_TESTIMONIALS } from '../../data/portfolioData';

export default function ClientExperienceSection() {
  return (
    <section id="client-experience" className="bg-[#142B4A] text-[#EAF1F8] py-24 md:py-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#BFD9F2]/15"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-heading text-[#BFD9F2] mb-3 tabular-nums">
              11 / Client Experience
            </p>
            <h2 className="font-display text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[1.06]">
              Collaboration shaped around{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">clarity</em> and
              dependable delivery.
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-[15.5px] leading-[1.7] text-[#A8B9D5]">
              You collaborate directly with me from discovery through launch—supported by clear
              staging previews, responsive feedback loops, and recorded WordPress handover guides.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-14">
          {CLIENT_TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#071426] text-[#EAF1F8] p-8 md:p-9 flex flex-col justify-between border border-[#BFD9F2]/15 hover:border-[#BFD9F2]/35 transition-colors duration-300"
            >
              <div>
                <p className="text-xs font-heading text-[#BFD9F2] tabular-nums mb-5">
                  0{idx + 1} · Client Note
                </p>
                <p className="font-display text-2xl leading-[1.35] text-[#EAF1F8]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-[#BFD9F2]/12 space-y-2">
                <p className="font-heading text-sm font-semibold text-[#EAF1F8]">{item.name}</p>
                <p className="text-xs font-heading text-[#A8B9D5]">
                  {item.role} · {item.company}
                </p>
                <p className="text-xs text-[#BFD9F2] pt-1 font-medium">{item.outcome}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
