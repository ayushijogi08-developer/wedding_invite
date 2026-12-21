import { Volume2, VolumeX } from 'lucide-react';

interface MusicButtonProps {
  isMuted: boolean;
  onToggle: () => void;
}

export function MusicButton({ isMuted, onToggle }: MusicButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      title={isMuted ? 'Play background music' : 'Mute background music'}
      aria-label={isMuted ? 'Play background music' : 'Mute background music'}
      className="fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-cream/95 text-brown shadow-card transition hover:scale-105 hover:bg-blush/35"
    >
      {isMuted ? (
        <VolumeX className="h-4 w-4 text-brown/60" />
      ) : (
        <Volume2 className="h-4 w-4 text-deepgreen" />
      )}
    </button>
  );
}
