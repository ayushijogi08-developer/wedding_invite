import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useInvite } from '../data/useInvite';
import { ASSETS } from '../data/assets';

gsap.registerPlugin(ScrollTrigger);

export function FamilyText() {
  const INVITE_DATA = useInvite();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.family-reveal-block',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        '.family-gold-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="family"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-9 py-16 text-center"
    >
      {/* Full-bleed Family Section Background */}
      <img
        src={ASSETS.familyBg}
        alt=""
        aria-hidden="true"
        width={756}
        height={1344}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        className="section-bg-blend pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      />
      {/* Text directly on artwork with soft cream radial glow for readability */}
      <div className="relative z-10 w-full bg-[radial-gradient(ellipse_at_center,rgba(255,248,238,0.88)_0%,rgba(255,248,238,0.52)_58%,transparent_85%)] px-6 py-10 space-y-5">
        {/* 1. Intro Line */}
        <p className="family-reveal-block text-[17px] leading-[1.7] text-[#4A2E27]">
          {INVITE_DATA.introLine}
        </p>

        {/* 2. Groom's Family */}
        <div className="family-reveal-block">
          <p className="font-script text-4xl gold-foil">{INVITE_DATA.groom}</p>
          <p className="mt-1 text-[17px] leading-[1.7] text-[#4A2E27]">
            {INVITE_DATA.groomFamilyText}
          </p>
        </div>

        {/* 3. "WITH" Divider with Thin Animated Gold Line & Sparkles */}
        <div className="family-reveal-block flex items-center justify-center gap-3 py-1">
          <span className="family-gold-line h-px w-12 origin-right bg-gradient-to-r from-transparent to-gold" />
          <div className="flex items-center gap-1.5 rounded-full border border-gold/50 bg-blush/20 px-3 py-0.5">
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8C6518]">
              {INVITE_DATA.ui.withDivider}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          </div>
          <span className="family-gold-line h-px w-12 origin-left bg-gradient-to-l from-transparent to-gold" />
        </div>

        {/* 4. Bride's Family */}
        <div className="family-reveal-block">
          <p className="font-script text-4xl gold-foil">{INVITE_DATA.bride}</p>
          <p className="mt-1 text-[17px] leading-[1.7] text-[#4A2E27]">
            {INVITE_DATA.brideFamilyText}
          </p>
        </div>

        {/* 5. Quote */}
        <p className="family-reveal-block border-t border-gold/25 pt-4 text-[18px] italic leading-[1.7] text-[#B5485D]">
          “{INVITE_DATA.quote}”
        </p>
      </div>
    </section>
  );
}
