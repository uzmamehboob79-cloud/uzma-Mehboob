export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'WordPress' | 'Elementor' | 'Custom Web';
  year: string;
  client: string;
  deliverables: string;
  image: string;
  alt: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
}

export interface JourneyMilestone {
  year: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  focus: string[];
  metricLabel: string;
  metricValue: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  discipline: string;
  description: string;
  deliverables: string[];
  timeline: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  italicCue: string;
  duration: string;
  summary: string;
  outputs: string[];
  clientTouchpoint: string;
}

export interface TechItem {
  id: string;
  name: string;
  role: string;
  experience: string;
  depth: string;
  summary: string;
  patterns: string[];
}

export interface SliderProject {
  id: string;
  index: string;
  title: string;
  sector: string;
  platform: string;
  year: string;
  image: string;
  alt: string;
  statement: string;
  outcome: string;
}

export interface InsightArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image?: string;
  alt?: string;
  body: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const IMAGES = {
  heroCrystal: '/src/assets/images/hero_coding_midnight_1795608031719.jpg',
  aboutPortrait: '/src/assets/images/about_uzma_midnight_1795607045439.jpg',
  serviceStudio: '/src/assets/images/service_wordpress_midnight_1795607045647.jpg',
  projectNocturne: '/src/assets/images/project_nocturne_atelier_1795607045828.jpg',
  projectMaritime: '/src/assets/images/project_maritime_architects_1795607045622.jpg',
  projectHorology: '/src/assets/images/project_celeste_horology_1795607046914.jpg',
  projectBotanicals: '/src/assets/images/project_velvet_botanicals_1795607047269.jpg',
  wordpressSystem: '/src/assets/images/wordpress_system_midnight_1795607046949.jpg',
  beforeLegacy: '/src/assets/images/transformation_before_legacy_1795606328170.jpg',
  afterMidnight: '/src/assets/images/transformation_after_midnight_1795607046780.jpg',
  sliderObsidian: '/src/assets/images/slider_obsidian_gallery_1795607050589.jpg',
  sliderAurora: '/src/assets/images/slider_aurora_sanctuary_1795607047364.jpg',
  sliderMeridian: '/src/assets/images/slider_meridian_advisory_1795607107244.jpg',
  insightDesk: '/src/assets/images/insight_midnight_desk_1795607107900.jpg',
  personalStudio: '/src/assets/images/personal_midnight_studio_1795607048411.jpg',
} as const;

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: 'Year 01',
    phase: '2023 — 2024',
    title: 'Semantic Foundations & Front-End Precision',
    subtitle: 'HTML5, CSS3, Bootstrap & Responsive Layout Architecture',
    description:
      'Built hand-coded editorial pages and structured responsive systems—learning typographic proportion, clean DOM semantics, and cross-browser stability before scaling into CMS architecture.',
    focus: ['Semantic HTML5 & Accessibility', 'Modern CSS Grid & Bootstrap', 'JavaScript Interactions'],
    metricLabel: 'Foundation',
    metricValue: 'Hand-Coded Precision',
  },
  {
    year: 'Year 02',
    phase: '2024 — 2025',
    title: 'WordPress Engineering & Elementor Mastery',
    subtitle: 'Custom Themes, PHP Templates & Modular Design Kits',
    description:
      'Specialized in bespoke WordPress development—authoring clean child themes, custom PHP hooks, dynamic ACF modeling, and zero-bloat Elementor Pro systems tailored to each brand.',
    focus: ['Custom WordPress Themes', 'Elementor Pro Design Systems', 'PHP & Dynamic Content'],
    metricLabel: 'Architecture',
    metricValue: 'Zero-Bloat Modular CMS',
  },
  {
    year: 'Year 03',
    phase: '2025 — 2026',
    title: 'Luxury Digital Flagships & Brand Transformations',
    subtitle: 'Editorial Direction, Motion Choreography & Redesigns',
    description:
      'Uniting front-end engineering with refined dark and light luxury art direction—delivering bespoke brand flagships, WooCommerce boutiques, and measurable website transformations.',
    focus: ['Editorial Brand Direction', 'Core Web Vitals Optimization', 'Complete Website Redesigns'],
    metricLabel: 'Milestone',
    metricValue: '3 Years Creative Development',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'WordPress Development',
    discipline: 'Custom Themes · PHP · Clean CMS Architecture',
    description:
      'Bespoke WordPress foundations engineered for longevity—clean template hierarchies, intuitive custom fields, and streamlined admin experiences without sluggish plugin bloat.',
    deliverables: ['Custom Theme & Child Theme Build', 'ACF Dynamic Content Modeling', 'Security & Performance Setup'],
    timeline: '3 — 5 Weeks',
  },
  {
    number: '02',
    title: 'Elementor Pro Craftsmanship',
    discipline: 'Design Tokens · Global Kits · Custom CSS',
    description:
      'Editorial-grade Elementor Pro builds that look completely hand-crafted—anchored by unified typography scales, flexbox containers, and effortless client editing.',
    deliverables: ['Global Design System Kit', 'Custom Responsive Breakpoints', 'Client Training Walkthrough'],
    timeline: '2 — 4 Weeks',
  },
  {
    number: '03',
    title: 'Website Design & Direction',
    discipline: 'Editorial Systems · Typography · Visual Hierarchy',
    description:
      'Original visual concepts tailored to your positioning—balancing atmospheric negative space, expressive serif pairings, and intuitive visitor flow.',
    deliverables: ['Visual Direction & Type System', 'High-Fidelity Page Mockups', 'Interactive Layout Prototype'],
    timeline: '2 — 3 Weeks',
  },
  {
    number: '04',
    title: 'Custom Web Development',
    discipline: 'HTML5 · CSS3 · JavaScript · PHP · Bootstrap',
    description:
      'Hand-written front-end and interactive web applications built with clean semantic markup, modular scripts, and refined compositor-driven motion.',
    deliverables: ['Semantic Front-End Engineering', 'Interactive UI & Sliders', 'SEO & Schema Integration'],
    timeline: '2 — 4 Weeks',
  },
  {
    number: '05',
    title: 'Responsive Design Architecture',
    discipline: 'Fluid Grids · Mobile Ergonomics · Cross-Device QA',
    description:
      'Every headline clamp, touch target, and navigation drawer calibrated across desktop, tablet, and mobile viewports so the experience feels effortless anywhere.',
    deliverables: ['Fluid Typography Scaling', 'Mobile Navigation Polish', 'Multi-Device Browser QA'],
    timeline: '1 — 2 Weeks',
  },
  {
    number: '06',
    title: 'Website Redesign & Transformation',
    discipline: 'UX Audit · Visual Elevation · Speed Recovery',
    description:
      'Transforming dated, cluttered websites into composed luxury flagships—preserving search equity while upgrading visual authority and conversion clarity.',
    deliverables: ['Comprehensive UX & Speed Audit', 'Full Visual & Code Overhaul', '301 Redirect & SEO Safeguards'],
    timeline: '2 — 4 Weeks',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'atelier-seraphine',
    number: '01',
    title: 'Atelier Seraphine',
    subtitle: 'Couture Digital Flagship & Private Salon Experience',
    category: 'WordPress',
    year: '2026',
    client: 'Atelier Seraphine',
    deliverables: 'Custom WordPress Theme · Editorial Lookbook · Private Appointment Flow',
    image: IMAGES.projectNocturne,
    alt: 'Atelier Seraphine midnight navy luxury fashion website mockup on studio display',
    summary:
      'A nocturnal couture flagship built on a lean custom WordPress theme, pairing dramatic dark architectural lookbooks with a discreet salon booking flow.',
    challenge:
      'The fashion house required an atmospheric digital space matching their evening salon ambiance while keeping seasonal collection publishing fast for their internal team.',
    solution:
      'Developed custom post types with curated editorial layouts, masked image reveal transitions, and lossless responsive media delivery.',
    metrics: [
      { label: 'Largest Contentful Paint', value: '1.1s' },
      { label: 'Private Salon Bookings', value: '+64%' },
      { label: 'Custom Templates', value: '14' },
    ],
  },
  {
    id: 'oceanview-architects',
    number: '02',
    title: 'Oceanview Architects',
    subtitle: 'Coastal Architecture Studio Portfolio & Monograph',
    category: 'Custom Web',
    year: '2025',
    client: 'Oceanview Practice',
    deliverables: 'Bespoke Front-End · Filterable Portfolio · Architectural Dossiers',
    image: IMAGES.projectMaritime,
    alt: 'Oceanview Architects deep ocean blue coastal architecture website mockup',
    summary:
      'A tranquil coastal architecture portfolio crafted in semantic HTML, modular CSS Grid, and crisp JavaScript filtering so twilight architectural plates take center stage.',
    challenge:
      'The firm’s older template buried residential case studies behind slow sliders and inconsistent spacing across tablet and laptop screens.',
    solution:
      'Engineered an airy asymmetric dossier layout with instant project filtering, tabular technical specs, and smooth scroll-triggered reveals.',
    metrics: [
      { label: 'Lighthouse Performance', value: '99/100' },
      { label: 'Avg. Session Duration', value: '4m 26s' },
      { label: 'Page Weight Reduction', value: '-58%' },
    ],
  },
  {
    id: 'aethelred-horology',
    number: '03',
    title: 'Aethelred & Sons Horology',
    subtitle: 'Bespoke Timepiece Collector Storefront',
    category: 'WordPress',
    year: '2025',
    client: 'Aethelred Horology',
    deliverables: 'WordPress · WooCommerce Custom Styling · Calibre Provenance Archive',
    image: IMAGES.projectHorology,
    alt: 'Aethelred and Sons luxury watchmaker WooCommerce mockup in royal navy',
    summary:
      'A royal-navy and brushed-silver WooCommerce flagship showcasing heritage mechanical timepieces with quiet collector provenance sheets and bespoke consultation requests.',
    challenge:
      'Standard e-commerce grids felt transactional and failed to convey the craftsmanship behind limited-edition watchmaking.',
    solution:
      'Customized WooCommerce templates with editorial movement specifications, refined hover zooms, and a friction-free private inquiry drawer.',
    metrics: [
      { label: 'Collector Inquiries', value: '+49%' },
      { label: 'Mobile Speed Gain', value: '2.4x' },
      { label: 'Uptime Reliability', value: '99.9%' },
    ],
  },
  {
    id: 'aura-botanicals',
    number: '04',
    title: 'Aura Evening Botanicals',
    subtitle: 'Nocturnal Skincare & Apothecary Experience',
    category: 'Elementor',
    year: '2024',
    client: 'Aura Apothecary',
    deliverables: 'Elementor Pro System · WooCommerce Layout · Ingredient Index',
    image: IMAGES.projectBotanicals,
    alt: 'Aura Botanicals midnight navy and ice-blue skincare website on laptop and tablet',
    summary:
      'An understated evening skincare store built with Elementor Pro and custom CSS—pairing deep navy backdrops with ice-blue typography and calm product storytelling.',
    challenge:
      'High mobile bounce rates stemmed from crowded product cards and confusing multi-step cart navigation.',
    solution:
      'Rebuilt the storefront with a unified Elementor design kit, clean single-column mobile rhythm, and an interactive botanical ingredient guide.',
    metrics: [
      { label: 'Mobile Conversions', value: '+43%' },
      { label: 'Checkout Steps', value: '2 Steps' },
      { label: 'Load Time', value: '1.2s' },
    ],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Discovery',
    italicCue: 'Understanding your positioning',
    duration: 'Days 01 — 03',
    summary:
      'We begin by clarifying your brand story, audience expectations, core conversion paths, and technical requirements so every design choice serves a real objective.',
    outputs: ['Brand & Audience Brief', 'Content Inventory Audit', 'Technical Scope Map'],
    clientTouchpoint: 'Kickoff Consultation & Questionnaire',
  },
  {
    step: '02',
    title: 'Strategy',
    italicCue: 'Structuring narrative flow',
    duration: 'Days 04 — 07',
    summary:
      'Information architecture, sitemap hierarchy, and WordPress content modeling are mapped carefully so visitors move intuitively from intrigue to inquiry.',
    outputs: ['Sitemap & Page Flow', 'CMS Field Architecture', 'Performance & SEO Plan'],
    clientTouchpoint: 'Architecture & Wireframe Sign-Off',
  },
  {
    step: '03',
    title: 'Design',
    italicCue: 'Proportion, atmosphere & craft',
    duration: 'Days 08 — 14',
    summary:
      'Typography pairings, midnight-toned surface contrast, custom visual compositions, and responsive breakpoints are art-directed with editorial precision.',
    outputs: ['Typography & Palette System', 'Key Page Visual Compositions', 'Mobile & Tablet Studies'],
    clientTouchpoint: 'Visual Prototype Review',
  },
  {
    step: '04',
    title: 'Development',
    italicCue: 'Clean code & refined motion',
    duration: 'Days 15 — 24',
    summary:
      'Designs come to life in semantic HTML, tailored CSS, JavaScript, PHP, and bespoke WordPress or Elementor builds—paired with smooth, purposeful scroll animations.',
    outputs: ['Responsive WordPress / Web Build', 'Animation & Interaction Polish', 'Speed & Accessibility QA'],
    clientTouchpoint: 'Private Staging Link Walkthrough',
  },
  {
    step: '05',
    title: 'Launch',
    italicCue: 'Confident handover & care',
    duration: 'Days 25 — 28',
    summary:
      'Final cross-browser checks, SSL and metadata verification, seamless production deployment, and a tailored walkthrough so you manage your site with complete confidence.',
    outputs: ['Live Deployment & DNS Check', 'Core Web Vitals Verification', 'Recorded Editor Guide & Support'],
    clientTouchpoint: 'Launch Day Checklist & 30-Day Care',
  },
];

export const TECH_STACK: TechItem[] = [
  {
    id: 'html',
    name: 'HTML5',
    role: 'Semantic Architecture',
    experience: '3 Years',
    depth: 'Core Foundation',
    summary:
      'Accessible landmark tags, clean heading hierarchy, ARIA clarity, and SEO-friendly markup forming the backbone of every interface.',
    patterns: ['WCAG AA Landmarks', 'Schema.org Structure', 'Clean DOM Hierarchy'],
  },
  {
    id: 'css',
    name: 'CSS3',
    role: 'Editorial Layout & Motion',
    experience: '3 Years',
    depth: 'Core Mastery',
    summary:
      'Asymmetrical CSS Grid systems, fluid clamp() typography, custom properties, and GPU-composited transitions engineered without layout thrashing.',
    patterns: ['CSS Grid & Flexbox', 'Fluid Type Scales', 'Compositor-Only Motion'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    role: 'Interactive Experience',
    experience: '3 Years',
    depth: 'Core Mastery',
    summary:
      'Modern ES6+ interactions, accessible sliders, before/after comparison controls, and scroll-driven choreography that respects reduced-motion preferences.',
    patterns: ['Accessible UI State', 'Motion & Scroll Logic', 'Clean Modular Code'],
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    role: 'CMS Engineering',
    experience: '3 Years',
    depth: 'Specialist Craft',
    summary:
      'Custom themes, child themes, ACF dynamic fields, custom post types, and WooCommerce builds structured for effortless client publishing.',
    patterns: ['Custom Post Types', 'Child Theme Systems', 'WooCommerce Flagships'],
  },
  {
    id: 'elementor',
    name: 'Elementor',
    role: 'Design-System Builder',
    experience: '3 Years',
    depth: 'Specialist Craft',
    summary:
      'Bespoke Elementor Pro architectures powered by global design tokens, flexbox containers, dynamic loop grids, and custom CSS precision.',
    patterns: ['Global Typography Kits', 'Dynamic Loop Templates', 'Zero-Template Custom Builds'],
  },
  {
    id: 'php',
    name: 'PHP',
    role: 'WordPress Server Logic',
    experience: '2.5 Years',
    depth: 'Production Fluency',
    summary:
      'Secure WordPress actions, filters, custom template partials, sanitized form handlers, and clean WP_Query optimization.',
    patterns: ['Hooks & Filters', 'Custom Template Partials', 'Secure Data Queries'],
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    role: 'Rapid Grid Systems',
    experience: '3 Years',
    depth: 'Production Fluency',
    summary:
      'Customized Bootstrap grid architectures, utility overrides, and responsive component systems tailored beyond default styling.',
    patterns: ['Custom SCSS Variables', '12-Column Grid Precision', 'Accessible Components'],
  },
];

export const SLIDER_PROJECTS: SliderProject[] = [
  {
    id: 'arx-digital-exhibitions',
    index: '01 / 03',
    title: 'ARX Digital Exhibitions',
    sector: 'Contemporary Art Museum',
    platform: 'Custom WordPress & Interactive Archive',
    year: '2026',
    image: IMAGES.sliderObsidian,
    alt: 'ARX Digital Exhibitions midnight navy museum website on ultrawide studio monitor',
    statement: 'An atmospheric midnight-navy curatorial archive built for immersive digital exhibitions.',
    outcome: 'Increased exhibition catalog exploration time by 56% across desktop and tablet.',
  },
  {
    id: 'fjord-thermal-retreat',
    index: '02 / 03',
    title: 'Fjord Thermal Sanctuary',
    sector: 'Nordic Wellness & Hospitality',
    platform: 'WordPress · Elementor Pro · Booking Flow',
    year: '2025',
    image: IMAGES.sliderAurora,
    alt: 'Fjord Thermal Retreat deep ocean blue hospitality website mockup on laptop',
    statement: 'Deep ocean tones and unhurried typographic rhythm guiding guests toward private sanctuary bookings.',
    outcome: 'Reduced mobile booking drop-off by 44% with a focused 2-step reservation path.',
  },
  {
    id: 'aeterna-monographs',
    index: '03 / 03',
    title: 'Aeterna Architectural Advisory',
    sector: 'Architectural Monographs',
    platform: 'Custom HTML / CSS / JS & WordPress',
    year: '2025',
    image: IMAGES.sliderMeridian,
    alt: 'Aeterna Architectural Advisory royal navy website mockup on studio monitor',
    statement: 'Royal navy framing and silver-white serif editorial pacing for a private architectural practice.',
    outcome: '98 Lighthouse performance score paired with bespoke monograph PDF dossiers.',
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'midnight-luxury-restraint',
    category: 'Editorial Design',
    date: 'October 2026',
    readTime: '4 min read',
    title: 'Designing Dark Luxury Without Visual Noise',
    excerpt:
      'How deep midnight navy surfaces, measured ice-blue accents, and disciplined serif typography create unmistakable authority on the web.',
    image: IMAGES.insightDesk,
    alt: 'Overhead moody flatlay of dark navy notebook, silver fountain pen, espresso cup, and laptop',
    body: [
      'Dark-mode luxury interfaces succeed or fail on contrast discipline. Too often, dark websites rely on harsh neon glows or overcrowded gradients that tire the eye within seconds.',
      'By anchoring the canvas in rich midnight navy (#071426) and stepping surface elevation gently through deep ocean blue (#0B1D35) and royal navy (#142B4A), content breathes naturally while silver-white typography remains effortless to read.',
      'Restrained highlights in ice blue (#BFD9F2) and italic Instrument Serif accents guide attention strictly to primary headlines and intentional actions—creating an atmosphere of quiet confidence.',
    ],
  },
  {
    id: 'clean-elementor-architecture',
    category: 'WordPress Craft',
    date: 'September 2026',
    readTime: '5 min read',
    title: 'Bespoke Elementor Systems Without Template Bloat',
    excerpt:
      'Structuring global design tokens, flexbox containers, and custom CSS so Elementor builds perform like hand-coded front-ends.',
    body: [
      'When approached like an architectural system rather than a drag-and-drop shortcut, Elementor Pro delivers remarkable creative freedom alongside clean performance.',
      'Every project begins with a strict typographic and spacing token kit, minimal container nesting, and custom PHP/CSS polish where refined interactions require precision.',
      'Clients gain an expressive custom website that remains simple for their internal team to update long after launch.',
    ],
  },
  {
    id: 'why-redesigns-matter',
    category: 'Web Transformation',
    date: 'August 2026',
    readTime: '3 min read',
    title: 'Turning Legacy Clutter into Measurable Conversion Clarity',
    excerpt:
      'Why simplifying navigation, upgrading typography, and optimizing Core Web Vitals immediately elevates client trust.',
    body: [
      'Most growing brands eventually outgrow an early template site that feels crowded, slow on mobile, and disconnected from their true caliber.',
      'A thoughtful redesign edits away distraction—pairing an unmistakable hero statement with structured proof, clear process transparency, and frictionless contact.',
      'Across three years of client redesigns, clarity and speed consistently produce stronger inquiry quality from day one.',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Do you build custom WordPress themes or work with Elementor?',
    answer:
      'I build both. For clients who want intuitive visual control over landing pages and editorial layouts after launch, I craft zero-template Elementor Pro systems backed by custom CSS. For specialized workflows or ultra-lean architectures, I author custom WordPress themes and PHP templates.',
  },
  {
    id: 'faq-2',
    question: 'What sets your 3 years of experience apart from template freelancers?',
    answer:
      'Every website starts from design fundamentals—custom typography hierarchy, deliberate spacing, semantic HTML/CSS/JS, and tailored WordPress structure—rather than installing a pre-built demo and swapping logos.',
  },
  {
    id: 'faq-3',
    question: 'How long does a complete custom website or redesign take?',
    answer:
      'Most bespoke portfolios, studio flagships, and company websites launch within 2 to 4 weeks from discovery to final QA. Larger WooCommerce or multi-template WordPress platforms typically span 4 to 6 weeks.',
  },
  {
    id: 'faq-4',
    question: 'Will my redesigned site stay fast and responsive on mobile devices?',
    answer:
      'Yes. Responsive ergonomics and Core Web Vitals are engineered into every stage—using fluid typography clamps, optimized image sizing, clean DOM structure, and compositor-only animations.',
  },
  {
    id: 'faq-5',
    question: 'Can you help update or redesign an existing WordPress website?',
    answer:
      'Absolutely. I audit your existing site’s speed, UX, and SEO structure, preserve important URLs with clean redirects, and rebuild the interface into a modern, elevated digital experience.',
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    quote:
      'Uzma transformed our dated site into a composed midnight-toned flagship. Within weeks of launch, private inquiries rose noticeably and clients remarked immediately on the visual polish.',
    name: 'Amara Siddiqui',
    role: 'Principal Interior Architect',
    company: 'Studio Karakoram',
    outcome: '4.8s → 1.1s load time · +52% qualified inquiries',
  },
  {
    quote:
      'Collaborating with Uzma felt like working with a senior creative studio. Our Elementor Pro system is remarkably fast, clean under the hood, and effortless for our team to update.',
    name: 'Clara Lindqvist',
    role: 'Creative Director',
    company: 'Aura Botanicals',
    outcome: 'Custom Elementor Kit · +43% mobile conversions',
  },
  {
    quote:
      'Her sensitivity to typography, subtle motion, and mobile spacing is rare. Every milestone arrived on schedule with thoughtful staging walkthroughs and zero launch friction.',
    name: 'Tariq Mahmood',
    role: 'Managing Partner',
    company: 'Oceanview Practice',
    outcome: 'Delivered in 3 weeks · 99/100 Lighthouse performance',
  },
];
