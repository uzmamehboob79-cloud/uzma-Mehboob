import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface ContactSectionProps {
  preselectedSubject?: string;
}

const PROJECT_TYPES = [
  'Bespoke WordPress Website',
  'Elementor Pro Design System',
  'Website Redesign & Transformation',
  'Custom Web Development',
  'WooCommerce Luxury Store',
];

export default function ContactSection({ preselectedSubject }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (preselectedSubject) {
      setMessage(
        `Hello Uzma, I would love to discuss a project inspired by ${preselectedSubject}.`,
      );
      setSubmitted(false);
    }
  }, [preselectedSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('uzmamehboob79@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and project message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const mailtoHref = `mailto:uzmamehboob79@gmail.com?subject=${encodeURIComponent(
    `New Project Inquiry: ${projectType} — ${name || 'Portfolio Visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nMessage:\n${message}`,
  )}`;

  return (
    <section id="contact" className="relative bg-[#071426] text-[#EAF1F8] py-24 md:py-32 overflow-hidden">
      {/* Animated Drifting Radial Background Light */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 36, 0], y: [0, -24, 0], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 left-1/4 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(36,63,96,0.55)_0%,rgba(20,43,74,0.22)_45%,transparent_72%)] blur-2xl"
        />
      )}

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 border border-[#BFD9F2]/18 bg-[#0B1D35]"
        >
          {/* Left Royal Navy Invitation Panel (5 cols) */}
          <div className="lg:col-span-5 bg-[#142B4A] text-[#EAF1F8] p-8 md:p-12 lg:p-14 flex flex-col justify-between gap-12 border-b lg:border-b-0 lg:border-r border-[#BFD9F2]/15">
            <div className="space-y-6">
              <p className="text-xs font-heading text-[#BFD9F2] tabular-nums">
                17 / Contact &amp; Collaboration
              </p>
              <h2 className="font-display text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.06]">
                Let&apos;s build something{' '}
                <em className="font-accent italic font-normal text-[#BFD9F2]">beyond</em> the
                ordinary.
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#A8B9D5]">
                Available for bespoke WordPress builds, Elementor Pro systems, custom web
                development, and full brand transformations. I respond within 24 hours.
              </p>
            </div>

            <div className="space-y-6 pt-8 border-t border-[#BFD9F2]/15">
              <div>
                <p className="text-xs font-heading text-[#A8B9D5] mb-1">Developer</p>
                <p className="font-display text-2xl text-[#EAF1F8]">Uzma Mehboob</p>
                <p className="text-xs font-heading text-[#BFD9F2] mt-0.5">
                  Web Developer &amp; WordPress Developer · 3 Years Experience
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href="mailto:uzmamehboob79@gmail.com"
                    className="inline-flex items-center gap-2.5 text-sm font-heading text-[#EAF1F8] hover:text-[#BFD9F2] transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-[#BFD9F2]" strokeWidth={1.5} />
                    <span>uzmamehboob79@gmail.com</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-xs font-heading text-[#BFD9F2] hover:text-[#EAF1F8] border border-[#BFD9F2]/25 px-2.5 py-1 transition-colors whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div>
                  <a
                    href="tel:+923229085433"
                    className="inline-flex items-center gap-2.5 text-sm font-heading text-[#EAF1F8] hover:text-[#BFD9F2] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 shrink-0 text-[#BFD9F2]" strokeWidth={1.5} />
                    <span>+923229085433</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Panel (7 cols) */}
          <div className="lg:col-span-7 bg-[#0B1D35] p-8 md:p-12 lg:p-14">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col justify-center space-y-6 py-8"
              >
                <p className="text-xs font-heading text-[#BFD9F2] uppercase tracking-[0.14em]">
                  Inquiry Ready
                </p>
                <h3 className="font-display text-4xl md:text-5xl text-[#EAF1F8]">
                  Thank you, <em className="font-accent italic text-[#BFD9F2]">{name}</em>.
                </h3>
                <p className="text-[15.5px] leading-[1.75] text-[#A8B9D5] max-w-lg">
                  Your inquiry regarding <strong className="text-[#EAF1F8]">{projectType}</strong>{' '}
                  has been prepared. Launch your email client to send it directly or compose another
                  note.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFD9F2] text-[#071426] font-heading text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 hover:bg-[#EAF1F8] hover:shadow-[0_0_24px_rgba(191,217,242,0.28)] transition-all"
                  >
                    <Mail className="w-4 h-4" strokeWidth={1.5} />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-6 py-3 border border-[#BFD9F2]/25 text-[#EAF1F8] font-heading text-xs font-medium whitespace-nowrap shrink-0 hover:border-[#BFD9F2] transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-heading font-medium text-[#A8B9D5] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Nadia Khan"
                      required
                      className="w-full bg-transparent border-b border-[#BFD9F2]/25 py-3 text-[15px] text-[#EAF1F8] placeholder:text-[#A8B9D5]/45 focus:outline-none focus:border-[#BFD9F2] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-heading font-medium text-[#A8B9D5] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@studio.com"
                      required
                      className="w-full bg-transparent border-b border-[#BFD9F2]/25 py-3 text-[15px] text-[#EAF1F8] placeholder:text-[#A8B9D5]/45 focus:outline-none focus:border-[#BFD9F2] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs font-heading font-medium text-[#A8B9D5] mb-2"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-project-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full bg-[#0B1D35] border-b border-[#BFD9F2]/25 py-3 text-[15px] text-[#EAF1F8] focus:outline-none focus:border-[#BFD9F2] transition-colors"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#0B1D35] text-[#EAF1F8]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-heading font-medium text-[#A8B9D5] mb-2"
                  >
                    Project Brief &amp; Timeline
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your website goals, desired features, or current URL..."
                    required
                    className="w-full bg-transparent border-b border-[#BFD9F2]/25 py-3 text-[15px] text-[#EAF1F8] placeholder:text-[#A8B9D5]/45 focus:outline-none focus:border-[#BFD9F2] transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-heading text-[#BFD9F2] font-medium">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#BFD9F2] text-[#071426] font-heading text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 hover:bg-[#EAF1F8] hover:shadow-[0_0_28px_rgba(191,217,242,0.3)] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BFD9F2]"
                  >
                    <span>Send Project Inquiry</span>
                    <Send className="w-4 h-4" strokeWidth={1.75} />
                  </button>

                  <span className="text-xs font-heading text-[#A8B9D5]">
                    Direct response within 1 business day
                  </span>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
