import { useState } from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../../data/portfolioData';
import ResilientImage from '../ResilientImage';

const WP_PILLARS = [
  {
    id: 'themes',
    label: 'Custom Theme Craft',
    headline: 'Lean WordPress foundations authored for your exact visual identity.',
    detail:
      'Clean child themes and bespoke PHP template hierarchies without bloated multi-purpose theme bundles—keeping admin screens intuitive and rendering fast.',
    specs: ['Semantic PHP Templates', 'ACF Pro Content Modeling', 'Zero Unused Theme Scripts'],
    bars: ['78%', '56%', '90%'],
  },
  {
    id: 'elementor',
    label: 'Elementor Precision',
    headline: 'Editorial Elementor Pro builds that look hand-coded.',
    detail:
      'Every spacing token, fluid heading clamp, and hover transition is governed by a global design kit so pages stay cohesive while remaining easy to update.',
    specs: ['Flexbox Container Grids', 'Global Typography Tokens', 'Custom CSS Micro-Polish'],
    bars: ['92%', '68%', '84%'],
  },
  {
    id: 'woocommerce',
    label: 'WooCommerce Boutiques',
    headline: 'Composed digital storefronts for curated collections.',
    detail:
      'Custom product templates, refined cart interactions, and clean typographic hierarchy tailored for luxury fashion, horology, and botanical brands.',
    specs: ['Bespoke Product Pages', 'Streamlined Mobile Checkout', 'Provenance Metadata'],
    bars: ['85%', '74%', '88%'],
  },
  {
    id: 'performance',
    label: 'Speed & Security',
    headline: 'Engineered to pass Core Web Vitals without visual compromise.',
    detail:
      'Asset pruning, responsive image sizing, database hygiene, and hardened security headers baked into every production WordPress launch.',
    specs: ['Sub-1.5s LCP Delivery', 'Lean Plugin Hygiene', 'Clean SEO & Permalinks'],
    bars: ['96%', '88%', '94%'],
  },
];

export default function WordPressExpertiseSection() {
  const [activeId, setActiveId] = useState(WP_PILLARS[0].id);
  const current = WP_PILLARS.find((p) => p.id === activeId) || WP_PILLARS[0];

  return (
    <section id="wordpress-expertise" className="bg-[#071426] text-[#EAF1F8] py-24 md:py-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-14"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-heading text-[#BFD9F2] mb-3 tabular-nums">
              06 / WordPress Expertise
            </p>
            <h2 className="font-display text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[1.06]">
              WordPress engineered with{' '}
              <em className="font-accent italic font-normal text-[#BFD9F2]">architectural</em>{' '}
              restraint.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[#A8B9D5]">
              Three years specializing in WordPress and Elementor means knowing both how to craft
              extraordinary aesthetics and how to keep the architecture lean underneath.
            </p>
          </div>
        </motion.div>

        {/* Wide Twilight Workspace Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 border border-[#BFD9F2]/15 p-2 bg-[#0B1D35]"
        >
          <ResilientImage
            src={IMAGES.wordpressSystem}
            alt="Twilight creative developer workspace showing midnight navy modular layout grid on monitor"
            wrapperClassName="w-full aspect-[16/9] max-h-[520px]"
            fallbackTitle="WordPress Layout Architecture"
          />
        </motion.div>

        {/* Interactive WordPress Pillars + Animated Interface Blueprint */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4 border-t border-[#BFD9F2]/15"
        >
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#BFD9F2]/12 border border-[#BFD9F2]/12 bg-[#0B1D35]">
            {WP_PILLARS.map((pillar, i) => {
              const isSelected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`relative py-5 px-5 text-left flex items-center justify-between gap-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#BFD9F2] ${
                    isSelected ? 'text-[#071426]' : 'text-[#A8B9D5] hover:text-[#EAF1F8]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="wpActivePill"
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 bg-[#BFD9F2]"
                    />
                  )}
                  <span className="relative z-10 font-display text-2xl">{pillar.label}</span>
                  <span className="relative z-10 text-xs font-heading tabular-nums">0{i + 1}</span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 lg:pl-6 space-y-6 pt-2">
            <h3 className="font-display text-3xl md:text-4xl text-[#EAF1F8] leading-snug">
              {current.headline}
            </h3>
            <p className="text-[16px] leading-[1.75] text-[#A8B9D5]">
              {current.detail}
            </p>

            {/* Animated Interface Module Bars */}
            <div className="p-5 bg-[#0B1D35] border border-[#BFD9F2]/12 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-heading text-[#A8B9D5]">
                <span>Modular Layout Architecture</span>
                <span className="text-[#BFD9F2]">Active System Blueprint</span>
              </div>
              {current.specs.map((spec, idx) => (
                <div key={spec} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-heading text-[#EAF1F8]">
                    <span>{spec}</span>
                    <span className="tabular-nums text-[#BFD9F2]">{current.bars[idx]}</span>
                  </div>
                  <div className="h-1 bg-[#142B4A] overflow-hidden">
                    <motion.div
                      key={`${current.id}-${spec}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      style={{ width: current.bars[idx], originX: 0 }}
                      className="h-full bg-[#BFD9F2]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
