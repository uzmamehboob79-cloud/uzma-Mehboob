import { ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';
import StarlightAtmosphere from '../StarlightAtmosphere';

export default function FooterSection() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#050E1C] text-[#EAF1F8] pt-20 md:pt-28 pb-12 overflow-hidden border-t border-[#BFD9F2]/12">
      <StarlightAtmosphere density="subtle" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-10">
        {/* Oversized Wordmark + Signature Line */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="pb-14 border-b border-[#BFD9F2]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="space-y-3">
            <p className="font-accent italic text-2xl md:text-3xl text-[#BFD9F2]">
              Designed with intention. Developed with precision.
            </p>
            <p className="font-display text-[clamp(3rem,8vw,6.8rem)] leading-[0.92] tracking-[-0.02em] text-[#EAF1F8]">
              Uzma <em className="font-accent italic font-normal text-[#BFD9F2]">Mehboob</em>
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollTo('#hero')}
            className="inline-flex items-center gap-2 self-start lg:self-end px-5 py-2.5 border border-[#BFD9F2]/25 text-xs font-heading text-[#EAF1F8] hover:bg-[#BFD9F2] hover:text-[#071426] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </motion.div>

        {/* Navigation & Direct Contact Columns */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14 border-b border-[#BFD9F2]/10"
        >
          <div className="space-y-3">
            <p className="text-xs font-heading uppercase tracking-[0.12em] text-[#BFD9F2]">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm font-heading">
              <li>
                <a href="#about" className="text-[#A8B9D5] hover:text-[#EAF1F8] transition-colors">
                  About Uzma
                </a>
              </li>
              <li>
                <a href="#services" className="text-[#A8B9D5] hover:text-[#EAF1F8] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#featured-projects" className="text-[#A8B9D5] hover:text-[#EAF1F8] transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#wordpress-expertise" className="text-[#A8B9D5] hover:text-[#EAF1F8] transition-colors">
                  WordPress Expertise
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-heading uppercase tracking-[0.12em] text-[#BFD9F2]">
              Craft &amp; Studio
            </p>
            <ul className="space-y-2.5 text-sm font-heading">
              <li>
                <a href="#creative-process" className="text-[#A8B9D5] hover:text-[#EAF1F8] transition-colors">
                  Creative Process
                </a>
              </li>
              <li>
                <a href="#transformation" className="text-[#A8B9D5] hover:text-[#EAF1F8] transition-colors">
                  Website Transformation
                </a>
              </li>
              <li>
                <a href="#insights" className="text-[#A8B9D5] hover:text-[#EAF1F8] transition-colors">
                  Development Insights
                </a>
              </li>
              <li>
                <a href="#faq" className="text-[#A8B9D5] hover:text-[#EAF1F8] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-heading uppercase tracking-[0.12em] text-[#BFD9F2]">
              Direct Contact
            </p>
            <ul className="space-y-2.5 text-sm font-heading">
              <li>
                <a
                  href="mailto:uzmamehboob79@gmail.com"
                  className="text-[#EAF1F8] hover:text-[#BFD9F2] transition-colors underline underline-offset-4"
                >
                  uzmamehboob79@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923229085433"
                  className="text-[#EAF1F8] hover:text-[#BFD9F2] transition-colors tabular-nums"
                >
                  +923229085433
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-heading uppercase tracking-[0.12em] text-[#BFD9F2]">
              Availability
            </p>
            <p className="text-sm leading-relaxed text-[#A8B9D5]">
              Accepting select WordPress, Elementor Pro, and bespoke web development collaborations
              worldwide.
            </p>
          </div>
        </motion.div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-heading text-[#A8B9D5]/80">
          <p>&copy; {new Date().getFullYear()} Uzma Mehboob. All rights reserved.</p>
          <p>Web Developer &amp; WordPress Developer · 3 Years Experience</p>
        </div>
      </div>
    </footer>
  );
}
