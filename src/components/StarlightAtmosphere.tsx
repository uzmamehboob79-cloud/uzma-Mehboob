import { motion, useReducedMotion } from 'motion/react';

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  type: 'star' | 'orb';
}

const STARS: StarSpec[] = [
  { id: 1, left: '8%', top: '14%', size: 10, delay: 0.2, duration: 4.4, type: 'star' },
  { id: 2, left: '19%', top: '34%', size: 3, delay: 1.1, duration: 5.8, type: 'orb' },
  { id: 3, left: '31%', top: '12%', size: 8, delay: 2.0, duration: 4.8, type: 'star' },
  { id: 4, left: '44%', top: '26%', size: 3, delay: 0.6, duration: 6.2, type: 'orb' },
  { id: 5, left: '56%', top: '16%', size: 9, delay: 1.7, duration: 5.0, type: 'star' },
  { id: 6, left: '68%', top: '42%', size: 4, delay: 0.4, duration: 6.4, type: 'orb' },
  { id: 7, left: '78%', top: '18%', size: 11, delay: 2.3, duration: 4.6, type: 'star' },
  { id: 8, left: '89%', top: '32%', size: 3, delay: 1.4, duration: 5.5, type: 'orb' },
  { id: 9, left: '14%', top: '72%', size: 8, delay: 1.9, duration: 5.2, type: 'star' },
  { id: 10, left: '28%', top: '82%', size: 3, delay: 0.8, duration: 6.0, type: 'orb' },
  { id: 11, left: '63%', top: '76%', size: 9, delay: 2.5, duration: 4.9, type: 'star' },
  { id: 12, left: '84%', top: '68%', size: 3, delay: 1.2, duration: 5.6, type: 'orb' },
  { id: 13, left: '92%', top: '84%', size: 8, delay: 0.3, duration: 4.7, type: 'star' },
  { id: 14, left: '48%', top: '64%', size: 2.5, delay: 1.6, duration: 6.6, type: 'orb' },
];

interface StarlightAtmosphereProps {
  density?: 'hero' | 'subtle';
  showTrail?: boolean;
}

export default function StarlightAtmosphere({
  density = 'hero',
  showTrail = false,
}: StarlightAtmosphereProps) {
  const prefersReduced = useReducedMotion();
  const items = density === 'hero' ? STARS : STARS.slice(0, 7);

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Delicate animated silver-blue light trail */}
      {showTrail && (
        <svg
          className="absolute inset-0 w-full h-full opacity-35"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="midnightLightTrail" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#BFD9F2" stopOpacity="0" />
              <stop offset="50%" stopColor="#BFD9F2" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#EAF1F8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M -60 660 C 260 540, 560 720, 920 410 C 1140 220, 1320 260, 1520 140"
            stroke="url(#midnightLightTrail)"
            strokeWidth="1.2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 0.7, 0.35] }}
            transition={{ duration: 3.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          />
          <motion.path
            d="M -40 240 C 310 310, 620 140, 980 290 C 1200 380, 1360 320, 1500 420"
            stroke="url(#midnightLightTrail)"
            strokeWidth="0.75"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 0.45, 0.2] }}
            transition={{ duration: 4.2, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
          />
        </svg>
      )}

      {/* Sparkling 4-point stars and gentle floating blue particles */}
      {items.map((item) =>
        item.type === 'star' ? (
          <motion.div
            key={item.id}
            style={{ left: item.left, top: item.top, width: item.size, height: item.size }}
            className="absolute text-[#BFD9F2]"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: [0.1, 0.85, 0.15],
              scale: [0.75, 1.15, 0.75],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 0 L13.8 10.2 L24 12 L13.8 13.8 L12 24 L10.2 13.8 L0 12 L10.2 10.2 Z" />
            </svg>
          </motion.div>
        ) : (
          <motion.span
            key={item.id}
            style={{
              left: item.left,
              top: item.top,
              width: item.size,
              height: item.size,
            }}
            className="absolute rounded-full bg-[#BFD9F2] shadow-[0_0_8px_rgba(191,217,242,0.55)]"
            animate={{
              y: [0, -18, 0],
              x: [0, 6, 0],
              opacity: [0.18, 0.65, 0.18],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ),
      )}
    </div>
  );
}
