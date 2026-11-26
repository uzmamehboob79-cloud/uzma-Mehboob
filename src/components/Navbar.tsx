import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#featured-projects' },
  { label: 'Process', href: '#creative-process' },
  { label: 'Expertise', href: '#wordpress-expertise' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#071426]/92 backdrop-blur-md border-b border-[#BFD9F2]/12'
            : 'bg-[#071426]/55 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="font-display text-2xl md:text-[26px] font-semibold tracking-tight text-[#EAF1F8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BFD9F2]"
          >
            Uzma Mehboob
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 font-heading text-[14px] font-medium text-[#A8B9D5]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#EAF1F8] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#BFD9F2] hover:after:w-full after:transition-all after:duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BFD9F2]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA button + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#BFD9F2] text-[#071426] font-heading text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 hover:bg-[#EAF1F8] hover:shadow-[0_0_24px_rgba(191,217,242,0.28)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BFD9F2]"
            >
              Let&apos;s Collaborate
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#EAF1F8] hover:text-[#BFD9F2] transition-colors focus-visible:outline-2 focus-visible:outline-[#BFD9F2]"
            >
              {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-30 bg-[#0B1D35] border-b border-[#BFD9F2]/15 px-6 py-8 lg:hidden shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="font-display text-3xl text-[#EAF1F8] hover:text-[#BFD9F2] transition-colors py-1"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 border-t border-[#BFD9F2]/12 flex flex-col gap-2 text-sm text-[#A8B9D5]">
                <a href="mailto:uzmamehboob79@gmail.com" className="hover:text-[#BFD9F2]">
                  uzmamehboob79@gmail.com
                </a>
                <a href="tel:+923229085433" className="hover:text-[#BFD9F2] tabular-nums">
                  +923229085433
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
