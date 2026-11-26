import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FEATURED_PROJECTS, type ProjectItem } from '../../data/portfolioData';
import ResilientImage from '../ResilientImage';

interface FeaturedProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'WordPress',
  'Elementor',
  'Custom Web',
];

export default function FeaturedProjectsSection({
  onSelectProject,
}: FeaturedProjectsSectionProps) {
  const [filter, setFilter] = useState<'All' | ProjectItem['category']>('All');
  const prefersReduced = useReducedMotion();

  const visibleProjects =
    filter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="featured-projects" className="bg-[#0B1D35] text-[#EAF1F8] py-24 md:py-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#BFD9F2]/12"
        >
          <div>
            <p className="text-xs font-heading text-[#BFD9F2] mb-3 tabular-nums">
              05 / Featured Projects
            </p>
            <h2 className="font-display text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[1.05]">
              Selected digital{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">commissions.</em>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#071426] border border-[#BFD9F2]/15 self-start"
          >
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-xs font-heading font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#BFD9F2] ${
                    active
                      ? 'bg-[#BFD9F2] text-[#071426] font-semibold'
                      : 'text-[#A8B9D5] hover:text-[#EAF1F8]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Staggered Gallery with Masked Image Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 pt-14">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 26, clipPath: 'inset(10% 0% 0% 0%)' }
                }
                whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
                exit={{ opacity: 0, scale: 0.97 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.85, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group ${idx % 2 === 1 ? 'md:mt-16' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BFD9F2]"
                >
                  <div className="overflow-hidden border border-[#BFD9F2]/15 bg-[#071426] group-hover:border-[#BFD9F2]/40 transition-colors duration-300">
                    <ResilientImage
                      src={project.image}
                      alt={project.alt}
                      wrapperClassName="w-full aspect-[4/3]"
                      className="group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                      fallbackTitle={project.title}
                    />
                  </div>

                  <div className="pt-5 space-y-2">
                    <div className="flex items-center justify-between text-xs font-heading text-[#A8B9D5]">
                      <span>
                        <span className="tabular-nums text-[#BFD9F2]">{project.number}</span> ·{' '}
                        {project.category} · <span className="tabular-nums">{project.year}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#BFD9F2] font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </span>
                    </div>

                    <h3 className="font-display text-3xl md:text-4xl text-[#EAF1F8] group-hover:text-[#BFD9F2] transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-accent italic text-xl text-[#A8B9D5]">{project.subtitle}</p>
                    <p className="text-sm leading-relaxed text-[#A8B9D5]/90 pt-1">
                      {project.summary}
                    </p>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
