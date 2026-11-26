import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { SLIDER_PROJECTS, type ProjectItem, type SliderProject } from '../../data/portfolioData';
import ResilientImage from '../ResilientImage';

interface ProjectSliderSectionProps {
  onInspectSliderProject: (project: ProjectItem) => void;
}

function toProjectItem(slide: SliderProject): ProjectItem {
  return {
    id: slide.id,
    number: slide.index.split('/')[0].trim(),
    title: slide.title,
    subtitle: slide.sector,
    category: 'WordPress',
    year: slide.year,
    client: slide.title,
    deliverables: slide.platform,
    image: slide.image,
    alt: slide.alt,
    summary: slide.statement,
    challenge:
      'Translating an elevated brand reputation into a calm, nocturnal digital experience with fast load speeds.',
    solution:
      'Composed a bespoke editorial layout architecture with tailored WordPress templates and disciplined typographic rhythm.',
    metrics: [
      { label: 'Measured Outcome', value: slide.outcome.split(' ')[0] },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Launch Year', value: slide.year },
    ],
  };
}

export default function ProjectSliderSection({
  onInspectSliderProject,
}: ProjectSliderSectionProps) {
  const [index, setIndex] = useState(0);
  const current = SLIDER_PROJECTS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? SLIDER_PROJECTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === SLIDER_PROJECTS.length - 1 ? 0 : prev + 1));
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50) {
      handleNext();
    } else if (info.offset.x > 50) {
      handlePrev();
    }
  };

  return (
    <section id="project-slider" className="bg-[#0B1D35] text-[#EAF1F8] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#BFD9F2]/12"
        >
          <div>
            <p className="text-xs font-heading text-[#BFD9F2] mb-3 tabular-nums">
              13 / Interactive Project Slider
            </p>
            <h2 className="font-display text-[clamp(2.3rem,4.5vw,3.85rem)] leading-[1.06]">
              Curated exhibition{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">plates.</em>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-heading text-xs text-[#A8B9D5] tabular-nums pr-2">
              {current.index}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous showcase project"
              className="w-11 h-11 border border-[#BFD9F2]/25 flex items-center justify-center text-[#EAF1F8] hover:bg-[#BFD9F2] hover:text-[#071426] hover:border-[#BFD9F2] transition-colors focus-visible:outline-2 focus-visible:outline-[#BFD9F2]"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next showcase project"
              className="w-11 h-11 border border-[#BFD9F2]/25 flex items-center justify-center text-[#EAF1F8] hover:bg-[#BFD9F2] hover:text-[#071426] hover:border-[#BFD9F2] transition-colors focus-visible:outline-2 focus-visible:outline-[#BFD9F2]"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>

        {/* Draggable Horizontal Carousel Viewport */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="pt-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -32 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center cursor-grab active:cursor-grabbing"
            >
              <div className="lg:col-span-8 border border-[#BFD9F2]/15 p-2 bg-[#071426]">
                <ResilientImage
                  src={current.image}
                  alt={current.alt}
                  wrapperClassName="w-full aspect-[16/9]"
                  fallbackTitle={current.title}
                />
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="text-xs font-heading text-[#A8B9D5]">
                  <span>{current.sector}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums text-[#BFD9F2]">{current.year}</span>
                </div>

                <h3 className="font-display text-4xl md:text-5xl text-[#EAF1F8] leading-[1.06]">
                  {current.title}
                </h3>

                <p className="font-accent italic text-2xl text-[#BFD9F2] leading-snug">
                  {current.statement}
                </p>

                <div className="pt-4 border-t border-[#BFD9F2]/12 space-y-3">
                  <p className="text-xs font-heading text-[#A8B9D5]">
                    Architecture · {current.platform}
                  </p>
                  <p className="text-sm leading-relaxed text-[#EAF1F8]/88">
                    {current.outcome}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onInspectSliderProject(toProjectItem(current))}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFD9F2] text-[#071426] font-heading text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 hover:bg-[#EAF1F8] hover:shadow-[0_0_24px_rgba(191,217,242,0.28)] transition-all"
                  >
                    <span>View Case Brief</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 pt-6 border-t border-[#BFD9F2]/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6">
              {SLIDER_PROJECTS.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={`text-xs font-heading py-1 transition-colors whitespace-nowrap shrink-0 ${
                    idx === index
                      ? 'text-[#BFD9F2] font-semibold border-b border-[#BFD9F2]'
                      : 'text-[#A8B9D5] hover:text-[#EAF1F8]'
                  }`}
                >
                  {slide.title}
                </button>
              ))}
            </div>
            <p className="text-xs font-heading text-[#A8B9D5]">
              Drag horizontally or use arrows to browse
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
