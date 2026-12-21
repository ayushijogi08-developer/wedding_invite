// Plays /music.mp3 if present in /public/music.mp3 with a smooth fade-in.
// If the file is missing or blocked, stays silent without errors.

class AmbientWeddingAudio {
  private audioEl: HTMLAudioElement | null = null;
  private muted = false;
  private playing = false;

  start() {
    if (this.playing) return;
    this.playing = true;

    try {
      const audio = new Audio('/music.mp3');
      audio.loop = true;
      audio.volume = 0;
      audio.preload = 'auto';
      audio.addEventListener('error', () => {
        this.audioEl = null;
      });

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            this.audioEl = audio;
            if (!this.muted) {
              let vol = 0;
              const fadeTimer = window.setInterval(() => {
                if (!this.audioEl || this.muted) {
                  window.clearInterval(fadeTimer);
                  return;
                }
                vol = Math.min(0.35, +(vol + 0.035).toFixed(3));
                this.audioEl.volume = vol;
                if (vol >= 0.35) {
                  window.clearInterval(fadeTimer);
                }
              }, 150);
            }
          })
          .catch(() => {
            this.audioEl = null;
          });
      } else {
        this.audioEl = audio;
      }
    } catch {
      this.audioEl = null;
    }
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (!this.playing && !this.muted) {
      this.start();
    }
    if (this.audioEl) {
      this.audioEl.muted = this.muted;
      this.audioEl.volume = this.muted ? 0 : 0.35;
    }
    return this.muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  stop() {
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl = null;
    }
    this.playing = false;
  }
}

export const ambientAudio = new AmbientWeddingAudio();
