import { Share2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { getWeddingDateParts } from '../data/invite';
import { useInvite } from '../data/useInvite';
import { ASSETS } from '../data/assets';
import { OrnamentDivider } from './OrnamentDivider';

export function Closing() {
  const INVITE_DATA = useInvite();
  const { fullLabel } = getWeddingDateParts(INVITE_DATA.countdownTargetIso);

  const handleShareWhatsApp = () => {
    const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
    const message = `With the blessings of our families, you are warmly invited to the wedding of ${INVITE_DATA.groom} & ${INVITE_DATA.bride} on ${fullLabel} in ${INVITE_DATA.city}. View invitation: ${pageUrl}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer
      id="closing"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden border-t border-gold/25 px-5 pb-[clamp(56px,9svh,96px)] pt-[clamp(72px,11svh,120px)] text-center"
    >
      {/* Full-bleed Closing Section Background */}
      <img
        src={ASSETS.closingBg}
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

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-[400px] space-y-[clamp(6px,1.4svh,14px)] rounded-3xl bg-cream/80 px-5 py-[clamp(14px,2.5svh,28px)] shadow-[0_0_22px_14px_rgba(255,248,238,0.8)]"
      >
        <div className="flex items-center justify-center gap-2">
          <Sparkles className="h-4 w-4 text-gold animate-pulse" />
          <p className="font-script text-[clamp(32px,9vw,40px)] gold-foil leading-tight">
            {INVITE_DATA.ui.thankYouTitle}
          </p>
          <Sparkles className="h-4 w-4 text-gold animate-pulse" />
        </div>

        <p className="text-[clamp(15px,4.2vw,17px)] italic leading-[1.55] text-[#4A2E27]">
          {INVITE_DATA.closing}
        </p>

        <OrnamentDivider className="py-1" />

        <p className="text-[11px] uppercase tracking-[0.28em] text-deepgreen">
          {INVITE_DATA.ui.warmlyWelcomedBy}
        </p>
        <p className="text-[clamp(15px,4.2vw,17px)] leading-[1.55] text-[#4A2E27]">
          {INVITE_DATA.familyList}
        </p>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleShareWhatsApp}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/60 bg-gradient-to-r from-coral to-rose px-5 py-[clamp(9px,1.6svh,12px)] font-display text-xs uppercase tracking-[0.2em] text-cream shadow-seal transition hover:brightness-105"
          >
            <Share2 className="h-4 w-4 text-cream" />
            {INVITE_DATA.ui.shareOnWhatsApp}
          </button>
        </div>

        <OrnamentDivider className="py-1" />

        <p className="font-script text-[clamp(26px,8vw,34px)] leading-tight text-rose">
          {INVITE_DATA.footer}
        </p>
        <p className="font-script text-2xl gold-foil">
          {INVITE_DATA.monogram}
        </p>
        <p className="text-[11px] uppercase tracking-[0.25em] text-brown/60">
          {INVITE_DATA.ui.madeWithLove}
        </p>
      </motion.div>
    </footer>
  );
}
