import { AnimatePresence, motion } from 'framer-motion';
import { Hand, RotateCcw } from 'lucide-react';
import { getWeddingDateParts } from '../data/invite';
import { useInvite } from '../data/useInvite';
import { useScratch } from '../hooks/useScratch';

const CONFETTI_PETALS = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const dist = 85 + (i % 4) * 28;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 15,
    rotate: (i * 47) % 360,
    color: i % 3 === 0 ? '#F4C7B5' : i % 3 === 1 ? '#E8896F' : '#C9A24B',
  };
});

const PETAL_SHOWER = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: `${(i * 29) % 100}%`,
  size: 10 + (i % 4) * 3,
  delay: (i % 12) * 0.12 + (i % 3) * 0.05,
  duration: 3.6 + (i % 5) * 0.55,
  drift: (i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 14),
  rotate: 200 + ((i * 37) % 260),
  color: ['#E58A9B', '#D96C7F', '#F2B3BE', '#C94F68', '#F4C7B5'][i % 5],
}));

export function ScratchHeart() {
  const INVITE_DATA = useInvite();
  const { dotDate, weekday } = getWeddingDateParts(INVITE_DATA.countdownTargetIso);
  const {
    canvasRef,
    percentScratched,
    isRevealed,
    resetScratch,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  } = useScratch(55);

  return (
    <div className="relative flex flex-col items-center">
      {/* Petal Confetti Burst on Reveal */}
      <AnimatePresence>
        {isRevealed && (
          <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
            {CONFETTI_PETALS.map((petal) => (
              <motion.span
                key={petal.id}
                initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
                animate={{
                  x: petal.x,
                  y: petal.y,
                  scale: [0.6, 1.1, 0.7],
                  opacity: [1, 1, 0],
                  rotate: petal.rotate,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.25, ease: 'easeOut' }}
                style={{ backgroundColor: petal.color }}
                className="absolute h-3.5 w-2.5 rounded-full"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Rose petal shower from the top of the screen on reveal */}
      <AnimatePresence>
        {isRevealed && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 overflow-hidden"
          >
            {PETAL_SHOWER.map((p) => (
              <motion.span
                key={p.id}
                initial={{ y: -40, x: 0, opacity: 0, rotate: 0 }}
                animate={{
                  y: '105vh',
                  x: [0, p.drift, -p.drift / 2, p.drift],
                  opacity: [0, 1, 1, 0],
                  rotate: p.rotate,
                }}
                transition={{ duration: p.duration, delay: p.delay, ease: 'linear' }}
                style={{
                  left: p.left,
                  width: p.size,
                  height: p.size * 1.3,
                  backgroundColor: p.color,
                  borderRadius: '60% 40% 65% 35%',
                }}
                className="absolute top-0"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Heartbeat Animated Coral Heart Container */}
      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex h-[280px] w-[280px] items-center justify-center"
      >
        <svg
          viewBox="0 0 280 280"
          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_14px_28px_rgba(217,108,108,0.32)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="coralHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D9745C" />
              <stop offset="100%" stopColor="#C25656" />
            </linearGradient>
          </defs>
          <path
            d="M140 220 C18 148 26 50 94 50 C126 50 140 82 140 94 C140 82 154 50 186 50 C254 50 262 148 140 220 Z"
            fill="url(#coralHeartGrad)"
            stroke="#C9A24B"
            strokeWidth="2"
          />
        </svg>

        <div className="pointer-events-none relative z-10 flex flex-col items-center justify-center px-6 pb-4 text-center text-cream">
          <p
            style={{ textShadow: '0 1px 3px rgba(120,40,40,0.55)' }}
            className="font-display text-2xl font-semibold tracking-wider text-cream"
          >
            {dotDate}
          </p>
          <p
            style={{ textShadow: '0 1px 3px rgba(120,40,40,0.55)' }}
            className="mt-1 font-script text-3xl text-cream"
          >
            {weekday}
          </p>
        </div>

        {!isRevealed && percentScratched < 8 && (
          <motion.div
            animate={{ x: [-8, 8, -8], y: [0, -3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute z-30 mt-10 text-brown/80"
          >
            <Hand className="h-5 w-5" />
          </motion.div>
        )}

        <motion.canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          animate={{ opacity: isRevealed ? 0 : 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className={`absolute inset-0 z-20 touch-none ${
            isRevealed ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing'
          }`}
          aria-label={`Scratch off gold foil heart to reveal ${dotDate} ${weekday}`}
        />
      </motion.div>

      <div className="mt-2 flex items-center gap-3 text-xs tracking-widest uppercase text-brown/90">
        {isRevealed ? (
          <button
            type="button"
            onClick={resetScratch}
            className="inline-flex items-center gap-1 rounded-full border border-gold/50 px-3 py-1 text-[11px] text-brown transition hover:bg-blush/30"
          >
            <RotateCcw className="h-3 w-3" />
            {INVITE_DATA.ui.scratchAgain}
          </button>
        ) : (
          <span>
            {percentScratched > 0
              ? `${percentScratched}${INVITE_DATA.ui.clearedSuffix}`
              : INVITE_DATA.ui.swipeToScratch}
          </span>
        )}
      </div>
    </div>
  );
}
