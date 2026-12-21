import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { useInvite } from '../data/useInvite';
import { ASSETS } from '../data/assets';

gsap.registerPlugin(ScrollTrigger);

interface CoupleIntroProps {
  phase: 'cover' | 'opening' | 'opened';
}

const AMPERSAND_SPARKLES = [
  { id: 1, x: -34, y: -14, size: 7, delay: 2.85 },
  { id: 2, x: 34, y: -12, size: 6, delay: 2.92 },
  { id: 3, x: -24, y: 16, size: 5, delay: 2.98 },
  { id: 4, x: 26, y: 15, size: 7, delay: 3.04 },
  { id: 5, x: 0, y: -24, size: 6, delay: 2.88 },
];

const INTRO_PETAL_BURST = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 7) % 84)}%`,
  driftX: ((i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 9)),
  delay: 4.2 + (i % 5) * 0.08,
  duration: 2.4 + (i % 3) * 0.45,
  rotate: (i * 53) % 360,
  color: i % 3 === 0 ? '#F4C7B5' : i % 3 === 1 ? '#E8896F' : '#E6C873',
}));

export function CoupleIntro({ phase }: CoupleIntroProps) {
  const INVITE_DATA = useInvite();
  const heroRef = useRef<HTMLElement | null>(null);
  const startIntro = phase === 'opening' || phase === 'opened';

  useEffect(() => {
    if (phase !== 'opened') return;

    const ctx = gsap.context(() => {
      gsap.to('.hero-arch-parallax', {
        y: 36,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [phase]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-visible bg-gradient-to-b from-blush/35 via-cream to-blush/25 px-6 pb-5 pt-14 text-center"
    >
      {/* 1.2s: Full-bleed Arch Frame & Lake Background fades up 0.6 -> 1 */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.6, scale: 1.08 }}
        animate={
          startIntro
            ? { opacity: 1, scale: 1 }
            : { opacity: 0.6, scale: 1.08 }
        }
        transition={{
          opacity: { duration: 1.1, delay: startIntro ? 0.8 : 0, ease: 'easeOut' },
          scale: { duration: 2.2, ease: [0.22, 1, 0.36, 1] },
        }}
        style={{ willChange: 'transform, opacity' }}
        className="section-bg-blend pointer-events-none absolute inset-0 z-0 h-full min-h-[100svh] overflow-hidden"
      >
        <img
          src={ASSETS.archFrame}
          alt=""
          width={756}
          height={1344}
          loading="eager"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="h-full min-h-[100svh] w-full object-cover object-center"
        />
      </motion.div>

      {/* 4.2s: One-shot burst of petals falling from top */}
      {startIntro && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-full overflow-hidden"
        >
          {INTRO_PETAL_BURST.map((p) => (
            <motion.span
              key={p.id}
              initial={{ y: -24, x: 0, opacity: 0, rotate: 0 }}
              animate={{
                y: 520,
                x: p.driftX,
                opacity: [0, 0.85, 0.75, 0],
                rotate: p.rotate + 180,
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: 'easeInOut',
              }}
              style={{ left: p.left, backgroundColor: p.color }}
              className="absolute top-0 h-3 w-2 rounded-full"
            />
          ))}
        </div>
      )}

      {/* 1.5s: RK Monogram draws in + 1.9s: Intro Line fades up */}
      <div className="relative z-20 mt-4 flex flex-col items-center">
        <motion.img
          src="/images/logo-rk.png"
          alt="R and K monogram"
          width={96}
          height={96}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={startIntro ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.7, delay: startIntro ? 1.0 : 0, ease: 'easeOut' }}
          className="h-24 w-24 object-contain"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={startIntro ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.7, delay: startIntro ? 1.3 : 0, ease: 'easeOut' }}
          style={{
            backgroundImage: 'linear-gradient(135deg, #3A2606, #6E4F10, #8F6A14, #5C3F0C, #3A2606)',
            backgroundSize: '220% 220%',
            filter: 'drop-shadow(0 0 1.5px #FFF8EE) drop-shadow(0 0 3px #FFF8EE) drop-shadow(0 0 7px rgba(255,248,238,0.95))',
          }}
          className="gold-foil-deep mt-3 w-full max-w-[340px] text-[19px] font-bold leading-[1.5]"
        >
          {INVITE_DATA.introLine}
        </motion.p>
      </div>

      {/* 2.3s "Rohan" -> 2.8s "&" + 5 sparkles -> 3.1s "Kritika" */}
      <div className="relative z-20 my-1 flex w-full flex-col items-center overflow-visible px-2">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={
            startIntro
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 30 }
          }
          transition={{ duration: 0.85, delay: startIntro ? 1.6 : 0, ease: [0.22, 1, 0.36, 1] }}
          style={{
            paddingTop: '0.25em',
            paddingBottom: '0.2em',
            paddingInline: '0.15em',
            overflow: 'visible',
          }}
          className="font-script text-[clamp(42px,13.5vw,68px)] leading-[1.4] gold-foil-deep gold-foil-shine"
        >
          {INVITE_DATA.groom}
        </motion.h1>

        {/* 2.8s: "&" pops in with overshoot + 5 gold sparkles */}
        <div className="relative my-0 flex items-center justify-center overflow-visible">
          {startIntro &&
            AMPERSAND_SPARKLES.map((sp) => (
              <motion.span
                key={sp.id}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0.85, 0],
                  scale: [0, 1.25, 0.8, 0],
                  x: sp.x,
                  y: sp.y,
                }}
                transition={{ duration: 0.9, delay: sp.delay, ease: 'easeOut' }}
                style={{ width: sp.size, height: sp.size }}
                className="pointer-events-none absolute rounded-full bg-[#FFE9A6] shadow-[0_0_4px_rgba(230,200,115,0.9)]"
              />
            ))}
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={
              startIntro
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.5 }
            }
            transition={{
              duration: 0.55,
              delay: startIntro ? 2.1 : 0,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            style={{
              paddingTop: '0.1em',
              paddingBottom: '0.1em',
              paddingInline: '0.15em',
              overflow: 'visible',
            }}
            className="font-script text-4xl leading-[1.4] gold-foil"
          >
            &amp;
          </motion.span>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={
            startIntro
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 30 }
          }
          transition={{ duration: 0.85, delay: startIntro ? 2.4 : 0, ease: [0.22, 1, 0.36, 1] }}
          style={{
            paddingTop: '0.25em',
            paddingBottom: '0.2em',
            paddingInline: '0.15em',
            overflow: 'visible',
          }}
          className="font-script text-[clamp(42px,13.5vw,68px)] leading-[1.4] gold-foil-deep gold-foil-shine"
        >
          {INVITE_DATA.bride}
        </motion.p>
      </div>

      {/* 3.7s: Swans glide in & settle with ripple rings, then slow float; 4.2s+: scroll chevron */}
      <div className="relative z-20 mt-auto flex w-full flex-col items-center pt-4">
        <div
          className="relative flex w-full items-center justify-center"
          style={{ overflowX: 'clip' }}
        >
          <motion.div
            animate={startIntro ? { y: [-4, 4, -4] } : { y: 0 }}
            transition={{ duration: 4.8, delay: 5.0, repeat: Infinity, ease: 'easeInOut' }}
            style={{ willChange: 'transform' }}
            className="relative z-10 w-44"
          >
            <div className="relative w-full" style={{ aspectRatio: '4 / 3' }}>
              {/* LEFT swan: left half of the image, glides in from the LEFT */}
              <motion.img
                src={ASSETS.swanLeft}
                alt="Two swans on the lake"
                width={1152}
                height={864}
                loading="eager"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                initial={{ opacity: 0, x: -200 }}
                animate={startIntro ? { opacity: 1, x: 0 } : { opacity: 0, x: -200 }}
                transition={{
                  opacity: { duration: 0.9, delay: startIntro ? 3.3 : 0 },
                  x: { duration: 2.0, delay: startIntro ? 3.3 : 0, ease: [0.22, 1, 0.36, 1] },
                }}
                style={{ clipPath: 'inset(0 49.8% 0 0)' }}
                className="absolute inset-0 h-full w-full object-contain"
              />
              {/* RIGHT swan: right half of the image, glides in from the RIGHT */}
              <motion.img
                src={ASSETS.swanRight}
                alt=""
                aria-hidden="true"
                width={1152}
                height={864}
                loading="eager"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                initial={{ opacity: 0, x: 200 }}
                animate={startIntro ? { opacity: 1, x: 0 } : { opacity: 0, x: 200 }}
                transition={{
                  opacity: { duration: 0.9, delay: startIntro ? 3.3 : 0 },
                  x: { duration: 2.0, delay: startIntro ? 3.3 : 0, ease: [0.22, 1, 0.36, 1] },
                }}
                style={{
                  clipPath:
                    'polygon(49.8% 0, 100% 0, 100% 80%, 86% 80%, 86% 100%, 49.8% 100%)',
                }}
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </motion.div>

          {/* Lake ripples: start when the swans meet in the middle */}
          {startIntro && (
            <>
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ scale: [0.7, 1.35], opacity: [0.55, 0] }}
                transition={{ duration: 3.2, delay: 4.4, repeat: Infinity, ease: 'easeOut' }}
                className="pointer-events-none absolute bottom-1 h-5 w-36 rounded-full border border-sage/65"
              />
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ scale: [0.7, 1.35], opacity: [0.45, 0] }}
                transition={{ duration: 3.2, delay: 5.6, repeat: Infinity, ease: 'easeOut' }}
                className="pointer-events-none absolute bottom-1 h-5 w-36 rounded-full border border-gold/55"
              />
            </>
          )}
        </div>

        <motion.a
          href="#family"
          aria-label="Scroll down"
          initial={{ opacity: 0, y: 8 }}
          animate={
            startIntro
              ? { opacity: 1, y: [0, 6, 0] }
              : { opacity: 0, y: 8 }
          }
          transition={{
            opacity: { duration: 0.6, delay: startIntro ? 3.3 : 0 },
            y: { duration: 1.8, delay: 4.5, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="mt-2 inline-flex flex-col items-center rounded-full bg-cream/80 p-1.5 text-deepgreen shadow-sm"
        >
          <ChevronDown className="h-5 w-5 text-gold" />
        </motion.a>
      </div>
    </section>
  );
}