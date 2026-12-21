import { motion, useReducedMotion } from 'framer-motion';

const SPARKLE_POINTS = [
  { id: 1, top: '12%', left: '14%', delay: 0.2, duration: 3.1, size: 8 },
  { id: 2, top: '22%', left: '84%', delay: 1.1, duration: 2.8, size: 10 },
  { id: 3, top: '34%', left: '24%', delay: 2.0, duration: 3.6, size: 7 },
  { id: 4, top: '46%', left: '78%', delay: 0.7, duration: 3.2, size: 9 },
  { id: 5, top: '58%', left: '12%', delay: 1.6, duration: 2.9, size: 8 },
  { id: 6, top: '67%', left: '88%', delay: 2.5, duration: 3.4, size: 7 },
  { id: 7, top: '76%', left: '28%', delay: 0.4, duration: 3.0, size: 9 },
  { id: 8, top: '85%', left: '72%', delay: 1.9, duration: 3.5, size: 8 },
  { id: 9, top: '18%', left: '54%', delay: 2.8, duration: 3.3, size: 7 },
  { id: 10, top: '52%', left: '48%', delay: 1.3, duration: 2.7, size: 8 },
  { id: 11, top: '91%', left: '18%', delay: 0.9, duration: 3.2, size: 9 },
  { id: 12, top: '39%', left: '91%', delay: 2.2, duration: 3.0, size: 7 },
];

export function GoldenSparkles() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[4] mx-auto max-w-[430px] overflow-hidden"
    >
      {SPARKLE_POINTS.map((sp) => (
        <motion.svg
          key={sp.id}
          viewBox="0 0 24 24"
          width={sp.size}
          height={sp.size}
          style={{ top: sp.top, left: sp.left }}
          animate={{ opacity: [0.1, 0.85, 0.1], scale: [0.65, 1.15, 0.65] }}
          transition={{
            duration: sp.duration,
            delay: sp.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute text-gold"
        >
          <path
            d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"
            fill="currentColor"
          />
        </motion.svg>
      ))}
    </div>
  );
}
