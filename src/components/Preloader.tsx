import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { INVITE_DATA } from '../data/invite';
import { ASSETS } from '../data/assets';

const PRELOAD_URLS = [
  ASSETS.coverBackground,
  ASSETS.archFrame,
  ASSETS.swanLeft,
  ASSETS.swanRight,
  ASSETS.floralCornerTop,
  ASSETS.floralCornerBottom,
  ASSETS.floralBorderLeft,
];

function decodeImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    if (typeof img.decode === 'function') {
      img.decode().then(() => resolve()).catch(() => resolve());
    } else {
      img.onload = () => resolve();
      img.onerror = () => resolve();
    }
  });
}

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let mounted = true;
    const minDelay = new Promise((resolve) => setTimeout(resolve, 450));
    const maxWait = new Promise((resolve) => setTimeout(resolve, 3000));
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const imagesReady = Promise.all(PRELOAD_URLS.map(decodeImage));

    Promise.race([Promise.all([minDelay, fontsReady, imagesReady]), maxWait]).then(() => {
      if (mounted) setVisible(false);
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#FBE9DF] via-[#FFF8EE] to-[#F4C7B5]/45"
          aria-label="Loading wedding invitation"
        >
          <motion.div
            animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-24 w-24 items-center justify-center rounded-full border border-gold/55 bg-cream shadow-card"
          >
            <span className="font-script text-4xl gold-foil">
              {INVITE_DATA.monogram}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
