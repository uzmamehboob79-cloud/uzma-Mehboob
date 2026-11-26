import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { INSIGHTS, type InsightArticle } from '../../data/portfolioData';
import ResilientImage from '../ResilientImage';

interface InsightsSectionProps {
  onSelectArticle: (article: InsightArticle) => void;
}

export default function InsightsSection({ onSelectArticle }: InsightsSectionProps) {
  const [featured, ...companions] = INSIGHTS;
  const prefersReduced = useReducedMotion();

  return (
    <section id="insights" className="bg-[#142B4A] text-[#EAF1F8] py-24 md:py-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#BFD9F2]/15"
        >
          <div>
            <p className="text-xs font-heading text-[#BFD9F2] mb-3 tabular-nums">
              14 / Development Insights
            </p>
            <h2 className="font-display text-[clamp(2.3rem,4.5vw,3.85rem)] leading-[1.06]">
              Notes on editorial{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">web craft.</em>
            </h2>
          </div>
          <p className="text-sm text-[#A8B9D5] max-w-sm leading-relaxed">
            Perspectives on dark-luxury design, WordPress architecture, and engineering memorable
            websites.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-start">
          {/* Featured Essay with Masked Image Reveal (7 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 group"
          >
            <button
              type="button"
              onClick={() => onSelectArticle(featured)}
              className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BFD9F2]"
            >
              {featured.image && (
                <motion.div
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { clipPath: 'inset(0% 100% 0% 0%)' }
                  }
                  whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden border border-[#BFD9F2]/18 mb-6 bg-[#071426]"
                >
                  <ResilientImage
                    src={featured.image}
                    alt={featured.alt || featured.title}
                    wrapperClassName="w-full aspect-[4/3]"
                    className="group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    fallbackTitle={featured.title}
                  />
                </motion.div>
              )}

              <div className="flex items-center gap-2 text-xs font-heading text-[#A8B9D5] mb-3">
                <span className="text-[#BFD9F2]">{featured.category}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.date}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.readTime}</span>
              </div>

              <h3 className="font-display text-3xl md:text-5xl leading-[1.08] text-[#EAF1F8] group-hover:text-[#BFD9F2] transition-colors">
                {featured.title}
              </h3>

              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#A8B9D5] max-w-2xl">
                {featured.excerpt}
              </p>

              <span className="inline-flex items-center gap-1.5 mt-5 text-xs font-heading font-semibold text-[#BFD9F2]">
                <span>Read Essay</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </span>
            </button>
          </motion.article>

          {/* Companion Essays (5 cols) */}
          <div className="lg:col-span-5 divide-y divide-[#BFD9F2]/15 border-t border-b border-[#BFD9F2]/15">
            {companions.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="py-8 md:py-10 group"
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BFD9F2]"
                >
                  <div className="flex items-center gap-2 text-xs font-heading text-[#A8B9D5] mb-3">
                    <span className="text-[#BFD9F2]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-display text-3xl leading-[1.12] text-[#EAF1F8] group-hover:text-[#BFD9F2] transition-colors">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-[#A8B9D5]">
                    {article.excerpt}
                  </p>

                  <span className="inline-flex items-center gap-1.5 mt-5 text-xs font-heading font-semibold text-[#BFD9F2]">
                    <span>Read Essay</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </span>
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
