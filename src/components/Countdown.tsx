import { AnimatePresence, motion } from 'framer-motion';
import { useInvite } from '../data/useInvite';
import { useCountdown } from '../hooks/useCountdown';

export function Countdown() {
  const INVITE_DATA = useInvite();
  const timeLeft = useCountdown(INVITE_DATA.countdownTargetIso);

  if (timeLeft.passed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto w-full max-w-[330px] rounded-2xl border border-gold/50 bg-cream/95 px-5 py-4 text-center shadow-card stationery-frame"
      >
        <p className="font-script text-3xl text-rose">
          {INVITE_DATA.ui.countdownPassed}
        </p>
      </motion.div>
    );
  }

  const units = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINS', value: timeLeft.minutes },
    { label: 'SECS', value: timeLeft.seconds },
  ];

  return (
    <div
      className="mx-auto grid w-full max-w-[340px] grid-cols-4 gap-2.5"
      style={{ perspective: '600px' }}
    >
      {units.map((u) => {
        const formatted = String(u.value).padStart(2, '0');
        return (
          <div
            key={u.label}
            className="relative flex flex-col items-center overflow-hidden rounded-2xl border border-gold/45 bg-cream/95 px-2 py-3 shadow-card"
          >
            <div className="relative flex h-10 items-center justify-center overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={formatted}
                  initial={{ rotateX: -75, y: -10, opacity: 0 }}
                  animate={{ rotateX: 0, y: 0, opacity: 1 }}
                  exit={{ rotateX: 75, y: 10, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  style={{ transformOrigin: 'center center' }}
                  className="font-display text-2xl font-semibold text-brown"
                >
                  {formatted}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-deepgreen">
              {u.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
