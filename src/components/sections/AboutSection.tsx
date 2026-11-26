import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { IMAGES } from '../../data/portfolioData';
import ResilientImage from '../ResilientImage';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageParallax = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#0B1D35] text-[#EAF1F8] py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Prose Left (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="flex items-center gap-3 text-xs font-heading text-[#A8B9D5]">
              <span className="tabular-nums text-[#BFD9F2]">02</span>
              <span aria-hidden="true">/</span>
              <span>About Uzma Mehboob</span>
            </div>

            <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.85rem)] leading-[1.06] text-[#EAF1F8]">
              Where architectural{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">discipline</em> meets
              editorial warmth.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              <p className="text-[15.5px] leading-[1.8] text-[#EAF1F8]/90">
                I&apos;m Uzma Mehboob, a Web Developer and WordPress Developer with three years of
                hands-on studio experience transforming brand stories into calm, memorable websites.
                My craft bridges editorial art direction and clean, reliable code.
              </p>
              <p className="text-[15.5px] leading-[1.8] text-[#A8B9D5]">
                Instead of relying on generic templates, I architect modular WordPress and Elementor
                systems from the ground up—ensuring every font proportion, dark-luxury surface, and
                scroll interaction feels completely bespoke.
              </p>
            </div>

            <div className="pt-8 border-t border-[#BFD9F2]/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-heading text-xs text-[#A8B9D5]">Core Specialization</p>
                <p className="font-display text-2xl text-[#EAF1F8] mt-1">WordPress &amp; Elementor</p>
              </div>
              <div>
                <p className="font-heading text-xs text-[#A8B9D5]">Engineering Stack</p>
                <p className="font-display text-2xl text-[#EAF1F8] mt-1">HTML, CSS, JS &amp; PHP</p>
              </div>
              <div>
                <p className="font-heading text-xs text-[#A8B9D5]">Direct Contact</p>
                <a
                  href="mailto:uzmamehboob79@gmail.com"
                  className="font-heading text-sm text-[#BFD9F2] underline underline-offset-4 mt-2 inline-block hover:text-[#EAF1F8] transition-colors"
                >
                  uzmamehboob79@gmail.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Masked Reveal & Scroll Parallax Portrait Right (5 cols) */}
          <div className="lg:col-span-5">
            <motion.figure
              style={prefersReduced ? undefined : { y: imageParallax }}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, clipPath: 'inset(14% 0% 0% 0%)' }
              }
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="border border-[#BFD9F2]/20 p-2 bg-[#071426]">
                <ResilientImage
                  src={IMAGES.aboutPortrait}
                  alt="Editorial studio portrait of Uzma Mehboob in tailored midnight navy blazer"
                  wrapperClassName="w-full aspect-[3/4]"
                  fallbackTitle="Uzma Mehboob"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-xs font-heading text-[#A8B9D5]">
                <span>Uzma Mehboob — Web &amp; WordPress Developer</span>
                <span className="font-accent italic text-base text-[#BFD9F2]">3 Years Studio Craft</span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
