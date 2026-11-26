import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectItem } from '../data/portfolioData';
import ResilientImage from './ResilientImage';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
}

export default function CaseStudyModal({ project, onClose, onInquire }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#040B16]/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#0B1D35] text-[#EAF1F8] border border-[#BFD9F2]/20 max-h-[90vh] overflow-y-auto shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
          >
            <div className="sticky top-0 z-10 bg-[#0B1D35]/95 backdrop-blur-sm border-b border-[#BFD9F2]/12 px-6 md:px-10 py-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs font-heading text-[#A8B9D5]">
                <span className="tabular-nums text-[#BFD9F2]">{project.number}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-10 h-10 border border-[#BFD9F2]/25 text-[#EAF1F8] hover:bg-[#BFD9F2] hover:text-[#071426] transition-colors focus-visible:outline-2 focus-visible:outline-[#BFD9F2]"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 md:p-10 space-y-8">
              <div>
                <h2 id="case-study-title" className="font-display text-4xl md:text-5xl text-[#EAF1F8] leading-[1.05]">
                  {project.title}
                </h2>
                <p className="font-accent italic text-2xl text-[#BFD9F2] mt-2">
                  {project.subtitle}
                </p>
              </div>

              <ResilientImage
                src={project.image}
                alt={project.alt}
                wrapperClassName="w-full aspect-[16/10] border border-[#BFD9F2]/15"
                fallbackTitle={project.title}
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#BFD9F2]/12">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-3xl md:text-4xl text-[#BFD9F2] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="font-heading text-xs text-[#A8B9D5] mt-1">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#A8B9D5] mb-2">
                    Project Context
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#EAF1F8]/90">
                    {project.summary}
                  </p>
                  <p className="text-sm text-[#A8B9D5] mt-4">
                    Client: {project.client} · {project.deliverables}
                  </p>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#A8B9D5] mb-1.5">
                      The Challenge
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#EAF1F8]/85">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#A8B9D5] mb-1.5">
                      The Craft Solution
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#EAF1F8]/85">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#BFD9F2]/12">
                <p className="font-accent italic text-xl text-[#A8B9D5]">
                  Planning a similar build or redesign?
                </p>
                <button
                  type="button"
                  onClick={() => onInquire(project.title)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFD9F2] text-[#071426] font-heading text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#EAF1F8] hover:shadow-[0_0_24px_rgba(191,217,242,0.28)] transition-all"
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
