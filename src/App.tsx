import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Languages } from 'lucide-react';
import { useInvite, useInviteLang } from './data/useInvite';
import { ASSETS } from './data/assets';
import { ambientAudio } from './utils/ambientMusic';

import { CoverOpen } from './components/CoverOpen';
import { Petals } from './components/Petals';
import { GoldenSparkles } from './components/GoldenSparkles';
import { CoupleIntro } from './components/CoupleIntro';
import { WeddingStory } from './components/WeddingStory';
import { RsvpSection } from './components/RsvpSection';
import { MusicButton } from './components/MusicButton';

const FamilyText = lazy(() =>
  import('./components/FamilyText').then((m) => ({ default: m.FamilyText }))
);
const SaveTheDate = lazy(() =>
  import('./components/SaveTheDate').then((m) => ({ default: m.SaveTheDate }))
);
const EventsTimeline = lazy(() =>
  import('./components/EventsTimeline').then((m) => ({ default: m.EventsTimeline }))
);
const Closing = lazy(() =>
  import('./components/Closing').then((m) => ({ default: m.Closing }))
);

export type InvitePhase = 'cover' | 'opening' | 'opened';

export function App() {
  const INVITE_DATA = useInvite();
  const { lang, setLang } = useInviteLang();
  const [phase, setPhase] = useState<InvitePhase>('cover');
  const [petalsEnabled] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const mainRef = useRef<HTMLElement | null>(null);

  // Lock page scroll on html and body until phase === "opened"
  useEffect(() => {
    const overflowValue = phase === 'opened' ? '' : 'hidden';
    document.documentElement.style.overflow = overflowValue;
    document.body.style.overflow = overflowValue;
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [phase]);

  // Desktop: shrink any section content that is taller than the screen
  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const fit = () => {
      const desktop = window.matchMedia('(min-width: 1024px) and (min-height: 500px)').matches;
      main
        .querySelectorAll<HTMLElement>(':scope > :is(section, footer):not(#top) > .relative.z-10')
        .forEach((el) => {
          el.style.zoom = '';
          if (desktop) el.style.zoom = String(Math.min(1, (window.innerHeight - 32) / el.offsetHeight));
        });
    };
    const observer = new MutationObserver(fit);
    observer.observe(main, { childList: true, subtree: true });
    window.addEventListener('resize', fit);
    document.fonts.ready.then(fit);
    fit();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  // Layered parallax: dynamically import GSAP when phase === "opened"
  useEffect(() => {
    if (phase !== 'opened' || !mainRef.current) return;
    let ctx: { revert: () => void } | undefined;
    let refreshTimer: number | undefined;
    let cancelled = false;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([gsapMod, stMod]) => {
        if (cancelled || !mainRef.current) return;
        const gsap = gsapMod.default;
        const { ScrollTrigger } = stMod;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          gsap.to('.parallax-floral-edge', {
            y: 60,
            ease: 'none',
            scrollTrigger: {
              trigger: mainRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          });
        }, mainRef);

        refreshTimer = window.setTimeout(() => {
          ScrollTrigger.refresh();
        }, 4500);
      }
    );

    return () => {
      cancelled = true;
      if (refreshTimer !== undefined) window.clearTimeout(refreshTimer);
      ctx?.revert();
    };
  }, [phase]);

  return (
    <MotionConfig reducedMotion="user">

      {/* Desktop full-bleed floral backdrop + soft vignette framing the 430px invite column */}
      <div className="relative min-h-[100svh] bg-gradient-to-br from-blush/35 via-cream to-blush/30 text-brown">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden sm:block">
          <img
            src={ASSETS.desktopBg}
            alt=""
            width={1344}
            height={756}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(90,62,54,0.18)_100%)]" />
        </div>

        {/* Subtle Twinkling Golden Sparkles & Falling Petals Above Desktop Sides */}
        <GoldenSparkles />
        <Petals active={phase === 'opened' && petalsEnabled} />

        {/* Screen 1: Tap-to-Open Palace Doors Cover */}
        <AnimatePresence>
          {phase !== 'opened' && (
            <CoverOpen
              phase={phase}
              onStartOpening={() => setPhase('opening')}
              onOpenComplete={() => setPhase('opened')}
            />
          )}
        </AnimatePresence>

        {/* Centered Phone-Width Invitation Column (390px mobile-first, max-w 430px on desktop) */}
        <main
          ref={mainRef}
          style={{
            background: 'linear-gradient(180deg, #FFF8EE 0%, #FBE9DF 50%, #FFF8EE 100%)',
          }}
          className="relative z-10 mx-auto min-h-[100svh] w-full max-w-[430px] overflow-x-clip shadow-phone sm:border-x sm:border-gold/30"
        >
          {/* Continuous Vertical Floral Side Borders (repeat-y) */}
          <div
            aria-hidden="true"
            style={{
              backgroundImage: `url('${ASSETS.floralBorderLeft}')`,
              backgroundRepeat: 'repeat-y',
              backgroundSize: '100% auto',
            }}
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 opacity-70"
          />
          <div
            aria-hidden="true"
            style={{
              backgroundImage: `url('${ASSETS.floralBorderRight}')`,
              backgroundRepeat: 'repeat-y',
              backgroundSize: '100% auto',
              transform: 'scaleX(-1)',
            }}
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 opacity-70"
          />

          {/* Language switch icon, top-right corner */}
          {phase === 'opened' && (
            <div className="pointer-events-none fixed inset-x-0 top-0 z-40 mx-auto h-0 w-full max-w-[430px]">
              <motion.button
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
                aria-label="Switch language between English and Marathi"
                title={lang === 'en' ? 'मराठी' : 'English'}
                className="pointer-events-auto absolute right-3 top-[calc(env(safe-area-inset-top,0px)+12px)] flex h-10 w-10 items-center justify-center rounded-full border border-gold/55 bg-cream/90 text-deepgreen shadow-sm transition hover:bg-blush/35"
              >
                <Languages className="h-5 w-5" />
              </motion.button>
            </div>
          )}

          {/* Screen 2: Couple Intro (min 100svh) */}
          <CoupleIntro phase={phase} />

          {/* Screen 3: Family & Invitation Text (min 100svh) */}
          <Suspense fallback={<div className="min-h-[100svh]" />}>
            <FamilyText />
          </Suspense>

          {/* Screen 4: Save the Date + Scratch Heart + Countdown (min 100svh) */}
          <Suspense fallback={<div className="min-h-[100svh]" />}>
            <SaveTheDate />
          </Suspense>

          {/* Optional Story Section (hidden via showStory: false) */}
          {INVITE_DATA.showStory && <WeddingStory />}

          {/* Screen 5: Wedding Events Timeline (min 100svh) */}
          <Suspense fallback={<div className="min-h-[100svh]" />}>
            <EventsTimeline />
          </Suspense>

          {/* Optional RSVP Section (hidden via showRsvp: false) */}
          {INVITE_DATA.showRsvp && <RsvpSection />}

          {/* Screen 6: Closing & Family Blessings (min 100svh) */}
          <Suspense fallback={<div className="min-h-[100svh]" />}>
            <Closing />
          </Suspense>
        </main>

        {/* Tiny Floating Music Button (Bottom Right) */}
        {phase === 'opened' && (
          <MusicButton
            isMuted={isMuted}
            onToggle={() => setIsMuted(ambientAudio.toggleMute())}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
