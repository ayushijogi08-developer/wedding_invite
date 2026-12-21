import { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  color: string;
}

const PETAL_COLORS = [
  'rgba(244, 199, 181, 0.72)', // soft peach
  'rgba(248, 212, 196, 0.65)', // light blush
  'rgba(232, 137, 111, 0.36)', // warm coral tint
];

function getPetalCount(width: number): number {
  const cores = navigator.hardwareConcurrency ?? 4;
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 4;
  const isLowEnd = cores <= 4 || mem <= 2;

  if (isLowEnd && width < 640) return 12;
  if (width < 640) return 10;
  return 14;
}

export function Petals({ active = true }: { active?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let isPaused = document.hidden;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const petalCount = getPetalCount(width);
    const createPetal = (startAtTop = false): Petal => ({
      x: Math.random() * width,
      y: startAtTop ? -20 - Math.random() * 80 : Math.random() * height,
      size: 6 + Math.random() * 7,
      speedY: 0.45 + Math.random() * 0.7,
      speedX: (Math.random() - 0.5) * 0.3,
      swayAmp: 0.4 + Math.random() * 0.85,
      swayFreq: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      opacity: 0.4 + Math.random() * 0.4,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    });

    const petals: Petal[] = Array.from({ length: petalCount }, () => createPetal(false));
    let tick = 0;

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.52, p.size * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      if (isPaused) return;
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;
        p.rotation += p.rotSpeed;

        if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
          petals[i] = createPetal(true);
        }

        drawPetal(petals[i]);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      isPaused = document.hidden;
      if (isPaused) {
        cancelAnimationFrame(animationFrameId);
      } else {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    if (!isPaused) {
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5]"
    />
  );
}
