import { motion } from 'motion/react';

const REASONS = [
  {
    num: '01',
    title: 'Three Years of Proven Experience',
    copy: 'Hands-on mastery across bespoke WordPress builds, Elementor Pro systems, and front-end engineering—solving subtle layout and performance challenges before they reach production.',
  },
  {
    num: '02',
    title: 'Obsessive Attention to Detail',
    copy: 'Every typographic ratio, hover cadence, image crop, and alignment line is reviewed with editorial rigor so nothing feels hurried or unfinished.',
  },
  {
    num: '03',
    title: 'Clean, Maintainable Development',
    copy: 'Semantic HTML, modular CSS, lean PHP templates, and structured WordPress fields mean your site stays fast and easy for your team to update.',
  },
  {
    num: '04',
    title: 'Responsive Across Every Screen',
    copy: 'Fluid spacing and carefully calibrated mobile breakpoints guarantee the same composure on a phone in transit as on a 27-inch studio display.',
  },
  {
    num: '05',
    title: 'Reliable, Direct Communication',
    copy: 'Clear timelines, private staging milestones, and transparent updates without agency bottlenecks or unexpected handoffs.',
  },
];

export default function WhyWorkWithMeSection() {
  return (
    <section id="why-work-with-me" className="bg-[#071426] text-[#EAF1F8] py-24 md:py-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Editorial Headline (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28 space-y-6"
          >
            <p className="text-xs font-heading text-[#BFD9F2] tabular-nums">
              12 / Why Work With Me
            </p>
            <h2 className="font-display text-[clamp(2.3rem,4.4vw,3.9rem)] leading-[1.05]">
              Atelier craft paired with{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">studio</em>{' '}
              accountability.
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-[#A8B9D5] max-w-md">
              Working with an independent senior-minded developer gives you direct creative
              dialogue, cleaner code, and an unmistakable visual signature.
            </p>
          </motion.div>

          {/* Right Staggered Editorial Index (7 cols) */}
          <div className="lg:col-span-7 divide-y divide-[#BFD9F2]/12 border-t border-b border-[#BFD9F2]/12">
            {REASONS.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
                className="py-8 md:py-9 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
              >
                <span className="sm:col-span-2 font-accent italic text-3xl text-[#BFD9F2] tabular-nums">
                  {item.num}
                </span>
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="font-display text-3xl text-[#EAF1F8]">{item.title}</h3>
                  <p className="text-[15px] leading-[1.7] text-[#A8B9D5] max-w-xl">
                    {item.copy}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
