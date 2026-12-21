import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INVITE_DATA } from '../data/invite';
import { ASSETS } from '../data/assets';
import { OrnamentDivider } from './OrnamentDivider';

gsap.registerPlugin(ScrollTrigger);

export function WeddingStory() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.story-parallax-orb', {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.story-chapter-card').forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 36,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 py-16"
    >
      {/* Subtle GSAP parallax floral blush aura */}
      <div
        aria-hidden="true"
        className="story-parallax-orb pointer-events-none absolute -right-12 top-24 h-56 w-56 rounded-full bg-blush/35 blur-2xl"
      />

      <div className="mx-auto w-full">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.34em] text-deepgreen">
            Our Journey
          </p>
          <h2 className="mt-2 font-display text-3xl font-normal text-brown">
            Written in the Stars
          </h2>
          <OrnamentDivider />
        </div>

        {/* Swan Lake & Mirroring Swans Artwork Card */}
        <div className="relative mt-4 overflow-hidden rounded-3xl border border-gold/40 bg-cream shadow-card">
          <img
            src={ASSETS.swanLake}
            alt="Swans on tranquil lake"
            width={780}
            height={700}
            loading="lazy"
            className="h-44 w-full object-cover"
          />
          <div className="flex items-center justify-between gap-2 bg-cream/95 px-4 py-2.5 border-t border-gold/25">
            <img
              src={ASSETS.swanLeft}
              alt="Left swan motif"
              width={300}
              height={300}
              loading="lazy"
              style={{
                filter: 'drop-shadow(0 8px 12px rgba(90, 62, 54, 0.18))',
              }}
              className="h-10 w-10 rounded-full border border-gold/35 object-contain bg-cream"
            />
            <span className="text-xs italic text-brown/80">
              “{INVITE_DATA.quote}”
            </span>
            <img
              src={ASSETS.swanRight}
              alt="Right swan motif"
              width={300}
              height={300}
              loading="lazy"
              style={{
                filter: 'drop-shadow(0 8px 12px rgba(90, 62, 54, 0.18))',
              }}
              className="h-10 w-10 rounded-full border border-gold/35 object-contain bg-cream"
            />
          </div>
        </div>

        <div className="relative mt-6 space-y-6 before:absolute before:bottom-6 before:left-4 before:top-6 before:w-px before:bg-gradient-to-b before:from-gold/20 before:via-gold/60 before:to-gold/20">
          {INVITE_DATA.story.map((chapter) => (
            <article key={chapter.id} className="story-chapter-card relative pl-10">
              {/* Botanical timeline node */}
              <span
                aria-hidden="true"
                className="absolute left-2.5 top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-gold bg-cream"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-rose" />
              </span>

              <div className="rounded-3xl border border-gold/40 bg-cream/95 p-5 shadow-card stationery-frame">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-deepgreen">
                    {chapter.year}
                  </span>
                  <span className="font-display text-xs text-gold">
                    {chapter.accent}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-xl text-brown">
                  {chapter.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-brown/85">
                  {chapter.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
