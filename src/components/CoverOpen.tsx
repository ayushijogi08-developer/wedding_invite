import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useInvite } from '../data/useInvite';
import { ASSETS } from '../data/assets';
import { ambientAudio } from '../utils/ambientMusic';

interface EnvelopeOpenerProps {
  phase: 'cover' | 'opening' | 'opened';
  onStartOpening: () => void;
  onOpenComplete: () => void;
}

const SPARKLES = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  const dist = 70 + (i % 3) * 28;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    size: i % 2 === 0 ? 7 : 5,
  };
});

export function CoverOpen({
  phase,
  onStartOpening,
  onOpenComplete,
}: EnvelopeOpenerProps) {
  const INVITE_DATA = useInvite();
  const stage = phase === 'cover' ? 'sealed' : 'opening';
  const [doorsHidden, setDoorsHidden] = useState(false);
  const timers = useRef<number[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 140, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 140, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || stage !== 'sealed') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(nx * 7);
    rawRotateX.set(-ny * 7);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    navigator.vibrate?.(30);
    ambientAudio.start();
    onStartOpening();

    // 1.8s: hide doors after they finish swinging off-screen (0.3s delay + 1.4s duration)
    timers.current.push(
      window.setTimeout(() => {
        setDoorsHidden(true);
      }, 1800)
    );

    // 2.3s: transition phase to "opened"
    timers.current.push(
      window.setTimeout(() => {
        onOpenComplete();
      }, 2300)
    );
  };

  if (doorsHidden) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center"
      style={{ perspective: '1400px' }}
    >
      <motion.div
        onClick={handleOpen}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          perspective: '1400px',
          transformStyle: 'preserve-3d',
          ...(stage === 'sealed' && !prefersReducedMotion
            ? { rotateX, rotateY }
            : {}),
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
        aria-label="Tap to open wedding invitation"
        className="relative flex min-h-[100svh] w-full max-w-[430px] cursor-pointer select-none items-center justify-center overflow-hidden shadow-phone"
      >
        {/* LEFT Palace Door (0.3s delay, 1.4s swing rotateY 0 -> -78deg, x 0 -> -100%) */}
        <motion.div
          initial={{ x: '0%', rotateY: 0 }}
          animate={
            stage === 'opening'
              ? { x: '-100%', rotateY: -78 }
              : { x: '0%', rotateY: 0 }
          }
          transition={{
            duration: 1.4,
            delay: stage === 'opening' ? 0.3 : 0,
            ease: [0.77, 0, 0.175, 1],
          }}
          style={{ transformOrigin: 'left center', willChange: 'transform', backfaceVisibility: 'hidden' }}
          className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-gold/30 bg-blush"
        >
          <motion.div
            animate={
              stage === 'sealed'
                ? { y: [-6, 6, -6] }
                : { y: 0 }
            }
            transition={
              stage === 'sealed'
                ? { duration: 7, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.4 }
            }
            className="h-full w-[200%]"
          >
            <img
              src={ASSETS.coverBackground}
              alt=""
              aria-hidden="true"
              width={756}
              height={1344}
              loading="eager"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Soft dark inner-edge gradient that fades as door opens */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: stage === 'opening' ? 0 : 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/25 via-black/5 to-transparent"
          />
        </motion.div>

        {/* RIGHT Palace Door (0.3s delay, 1.4s swing rotateY 0 -> 78deg, x 0 -> +100%) */}
        <motion.div
          initial={{ x: '0%', rotateY: 0 }}
          animate={
            stage === 'opening'
              ? { x: '100%', rotateY: 78 }
              : { x: '0%', rotateY: 0 }
          }
          transition={{
            duration: 1.4,
            delay: stage === 'opening' ? 0.3 : 0,
            ease: [0.77, 0, 0.175, 1],
          }}
          style={{ transformOrigin: 'right center', willChange: 'transform', backfaceVisibility: 'hidden' }}
          className="absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-gold/30 bg-blush"
        >
          <motion.div
            animate={
              stage === 'sealed'
                ? { y: [-6, 6, -6] }
                : { y: 0 }
            }
            transition={
              stage === 'sealed'
                ? { duration: 7, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.4 }
            }
            className="relative -left-full h-full w-[200%]"
          >
            <img
              src={ASSETS.coverBackground}
              alt=""
              aria-hidden="true"
              width={756}
              height={1344}
              loading="eager"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Soft dark inner-edge gradient that fades as door opens */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: stage === 'opening' ? 0 : 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/25 via-black/5 to-transparent"
          />
        </motion.div>

        {/* Soft Luxury Vignette over Sealed Cover */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: stage === 'opening' ? 0 : 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(circle_at_center,transparent_42%,rgba(90,62,54,0.28)_100%)]"
        />

        {/* 0.2s: Vertical Gold Ribbon brightens & splits vertically into two halves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-10 flex w-11 -translate-x-1/2"
        >
          {/* Left Ribbon Half */}
          <motion.div
            animate={
              stage === 'opening'
                ? { x: -18, opacity: [1, 1, 0] }
                : { x: 0, opacity: 1 }
            }
            transition={{ duration: 0.55, delay: stage === 'opening' ? 0.2 : 0, ease: 'easeOut' }}
            style={{
              background:
                'linear-gradient(90deg, #A98232 0%, #E8C97E 65%, #FFF0C8 100%)',
            }}
            className="relative h-full w-1/2 overflow-hidden border-l border-cream/65"
          >
            <motion.div
              animate={{ y: ['-140%', '260%'] }}
              transition={{
                duration: 1.35,
                repeat: Infinity,
                repeatDelay: 1.65,
                ease: 'easeInOut',
              }}
              className="h-36 w-full bg-gradient-to-b from-transparent via-cream/85 to-transparent"
            />
          </motion.div>

          {/* Right Ribbon Half */}
          <motion.div
            animate={
              stage === 'opening'
                ? { x: 18, opacity: [1, 1, 0] }
                : { x: 0, opacity: 1 }
            }
            transition={{ duration: 0.55, delay: stage === 'opening' ? 0.2 : 0, ease: 'easeOut' }}
            style={{
              background:
                'linear-gradient(90deg, #FFF0C8 0%, #C9A24B 45%, #9A7428 100%)',
            }}
            className="relative h-full w-1/2 overflow-hidden border-r border-cream/65"
          >
            <motion.div
              animate={{ y: ['-140%', '260%'] }}
              transition={{
                duration: 1.35,
                repeat: Infinity,
                repeatDelay: 1.65,
                ease: 'easeInOut',
              }}
              className="h-36 w-full bg-gradient-to-b from-transparent via-cream/85 to-transparent"
            />
          </motion.div>
        </div>

        {/* 0.0s: Expanding Gold Ring Pulse + 16 Gold Sparkles Burst */}
        {stage === 'opening' && (
          <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
            <motion.span
              initial={{ scale: 0.7, opacity: 0.95 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="absolute h-28 w-28 rounded-full border-2 border-gold shadow-[0_0_18px_rgba(230,200,115,0.9)]"
            />
            {SPARKLES.map((sp) => (
              <motion.span
                key={sp.id}
                initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
                animate={{ x: sp.x, y: sp.y, scale: [0.5, 1.3, 0], opacity: [1, 0.95, 0] }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                style={{ width: sp.size, height: sp.size }}
                className="absolute rounded-full bg-[#FFE9A6] shadow-[0_0_6px_rgba(230,200,115,0.9)]"
              />
            ))}
          </div>
        )}

        {/* 0.0s press (0.92) -> 0.4s rotate 180deg while scaling to 0 and fading */}
        <motion.div
          animate={
            stage === 'sealed'
              ? { scale: [1, 1.05, 1], rotate: 0, opacity: 1 }
              : {
                scale: [1, 0.92, 0.92, 0],
                rotate: [0, 0, 0, 180],
                opacity: [1, 1, 1, 0],
              }
          }
          transition={
            stage === 'sealed'
              ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.85, times: [0, 0.15, 0.47, 1], ease: 'easeInOut' }
          }
          className="relative z-20 flex h-36 w-36 items-center justify-center drop-shadow-[0_0_24px_rgba(255,248,238,0.85)]"
        >
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M60 5 C66 5, 70 11, 76 12 C82 13, 88 8, 92 13 C97 18, 95 25, 100 30 C104 35, 111 34, 113 41 C115 47, 109 53, 110 60 C109 67, 115 73, 113 79 C111 86, 104 85, 100 90 C95 95, 97 102, 92 107 C88 112, 82 107, 76 108 C70 109, 66 115, 60 115 C54 115, 50 109, 44 108 C38 107, 32 112, 28 107 C23 102, 25 95, 20 90 C16 85, 9 86, 7 79 C5 73, 11 67, 10 60 C11 53, 5 47, 7 41 C9 34, 16 35, 20 30 C25 25, 23 18, 28 13 C32 8, 38 13, 44 12 C50 11, 54 5, 60 5 Z"
              fill="#FFF8EE"
              stroke="#C9A24B"
              strokeWidth="1.6"
            />
            <circle
              cx="60"
              cy="60"
              r="42"
              fill="none"
              stroke="#C9A24B"
              strokeWidth="0.9"
              strokeDasharray="2 2.5"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-script text-2xl gold-foil leading-none">
              {INVITE_DATA.monogram}
            </span>
            <span className="mt-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-brown">
              {INVITE_DATA.ui.tapToOpen}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}