import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarPlus, Navigation, Sparkles } from 'lucide-react';
import { useInvite } from '../data/useInvite';
import { OrnamentDivider } from './OrnamentDivider';
import { downloadWeddingIcs } from '../utils/calendar';

gsap.registerPlugin(ScrollTrigger);

export function EventsTimeline() {
  const INVITE_DATA = useInvite();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.timeline-event-row').forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 84%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="schedule"
      className="relative flex min-h-[100svh] bg-gradient-to-b from-cream via-[#FBE9DF] to-cream flex-col justify-center overflow-hidden px-8 py-16"
    >
      <div className="relative z-10 mx-auto my-4 w-full">
        {/* Heading & Subheading */}
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.34em] text-deepgreen">
            {INVITE_DATA.ui.timelineSubheading}
          </p>
          <div className="mt-1.5 flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4 text-gold animate-pulse" />
            <h2 className="font-display text-[40px] font-normal leading-tight gold-foil">
              {INVITE_DATA.ui.timelineHeading}
            </h2>
            <Sparkles className="h-4 w-4 text-gold animate-pulse" />
          </div>
          <OrnamentDivider />
        </div>

        {/* Center Vertical Gold Line & Glowing Dots */}
        <div className="relative mt-6 space-y-10">
          {INVITE_DATA.events.map((event, i) => (
            <div
              key={event.id}
              className="timeline-event-row relative flex flex-col items-center text-center"
            >
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -top-12 left-1/2 h-12 w-px -translate-x-1/2 bg-gradient-to-b from-gold/10 via-gold/70 to-gold/90"
                />
              )}

              {/* Glowing Gold Dot on the Center Line */}
              <span
                aria-hidden="true"
                className="relative z-20 flex h-4 w-4 items-center justify-center rounded-full border border-gold bg-cream shadow-[0_0_12px_rgba(201,162,75,0.95)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              </span>

              {/* Centered Event Text Directly on Artwork */}
              <motion.div
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="mt-3 flex w-full flex-col items-center px-4 py-4"
              >
                <h3 className="font-display text-2xl text-[#4A2E27]">
                  {event.name}
                </h3>

                <p className="mt-1.5 font-display text-sm font-medium uppercase tracking-[0.18em] text-[#8C6518]">
                  {event.date} · {event.time}
                </p>

                <p className="mt-1.5 text-[17px] leading-[1.7] text-[#4A2E27]">
                  {event.venue}
                </p>
                {event.note && (
                  <p className="mt-1 text-[15px] italic text-[#4A2E27]/90">
                    {event.note}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-deepgreen px-5 py-1.5 font-display text-[11px] uppercase tracking-[0.22em] text-cream transition hover:bg-sage"
                  >
                    <Navigation className="h-3 w-3 text-blush" />
                    {INVITE_DATA.ui.viewOnMap}
                  </a>
                  <button
                    type="button"
                    onClick={() => downloadWeddingIcs(event)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-cream/90 px-4 py-1.5 font-display text-[11px] uppercase tracking-[0.18em] text-brown transition hover:bg-blush/35"
                  >
                    <CalendarPlus className="h-3 w-3 text-gold" />
                    {INVITE_DATA.ui.addToCalendar}
                  </button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
