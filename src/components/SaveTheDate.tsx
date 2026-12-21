import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInvite } from '../data/useInvite';
import { ASSETS } from '../data/assets';
import { ScratchHeart } from './ScratchHeart';
import { Countdown } from './Countdown';

export function SaveTheDate() {
  const INVITE_DATA = useInvite();
  return (
    <section
      id="scratch"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-7 py-14 text-center"
    >
      {/* Full-bleed Save the Date Background */}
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

      <div className="relative z-10 w-full bg-[radial-gradient(ellipse_at_center,rgba(255,248,238,0.86)_0%,rgba(255,248,238,0.5)_62%,transparent_88%)] px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="mt-12 inline-flex flex-col items-center"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-gold animate-pulse" />
            <h2 className="font-script text-[40px] gold-foil leading-tight">
              {INVITE_DATA.ui.saveTheDateTitle}
            </h2>
            <Sparkles className="h-4 w-4 text-gold animate-pulse" />
          </div>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left center' }}
            className="mt-1 h-[2px] w-44 rounded-full bg-gradient-to-r from-gold via-blush to-gold"
          />
        </motion.div>

        <div className="-mt-2">
          <ScratchHeart />
        </div>

        <p className="mx-auto mt-4 max-w-xs text-[17px] italic leading-[1.7] text-[#4A2E27]">
          {INVITE_DATA.ui.countdownLead}
        </p>

        <div className="mt-3">
          <Countdown />
        </div>
      </div>
    </section>
  );
}
