import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { InsightArticle } from '../data/portfolioData';
import ResilientImage from './ResilientImage';

interface ArticleModalProps {
  article: InsightArticle | null;
  onClose: () => void;
}

export default function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#040B16]/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#0B1D35] text-[#EAF1F8] border border-[#BFD9F2]/20 max-h-[90vh] overflow-y-auto shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
          >
            <div className="sticky top-0 z-10 bg-[#0B1D35]/95 backdrop-blur-sm border-b border-[#BFD9F2]/12 px-6 md:px-10 py-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-heading text-[#A8B9D5]">
                <span className="text-[#BFD9F2]">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="inline-flex items-center justify-center w-10 h-10 border border-[#BFD9F2]/25 text-[#EAF1F8] hover:bg-[#BFD9F2] hover:text-[#071426] transition-colors"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 md:p-12 space-y-6">
              <h2 id="article-modal-title" className="font-display text-3xl md:text-5xl leading-[1.08] text-[#EAF1F8]">
                {article.title}
              </h2>
              <p className="font-accent italic text-xl md:text-2xl text-[#BFD9F2]">
                {article.excerpt}
              </p>

              {article.image && (
                <ResilientImage
                  src={article.image}
                  alt={article.alt || article.title}
                  wrapperClassName="w-full aspect-[16/10] my-4 border border-[#BFD9F2]/12"
                />
              )}

              <div className="space-y-5 pt-4 border-t border-[#BFD9F2]/12">
                {article.body.map((paragraph, idx) => (
                  <p key={idx} className="text-[16px] leading-[1.75] text-[#EAF1F8]/90">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-[#BFD9F2]/12 flex items-center justify-between text-xs font-heading text-[#A8B9D5]">
                <span>Written by Uzma Mehboob · Web &amp; WordPress Developer</span>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[#BFD9F2] font-medium hover:underline"
                >
                  Return to Portfolio
                </button>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
