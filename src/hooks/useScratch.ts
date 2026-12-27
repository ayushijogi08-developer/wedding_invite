import { useCallback, useEffect, useRef, useState } from 'react';

const CANVAS_SIZE = 280;

function traceHeartPath(ctx: CanvasRenderingContext2D, size: number) {
  const cx = size / 2;
  const cy = size / 2 - 4;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 84);
  ctx.bezierCurveTo(cx - 122, cy + 12, cx - 114, cy - 86, cx - 46, cy - 86);
  ctx.bezierCurveTo(cx - 14, cy - 86, cx, cy - 54, cx, cy - 42);
  ctx.bezierCurveTo(cx, cy - 54, cx + 14, cy - 86, cx + 46, cy - 86);
  ctx.bezierCurveTo(cx + 114, cy - 86, cx + 122, cy + 12, cx, cy + 84);
  ctx.closePath();
}

export function useScratch(revealThreshold = 55) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [percentScratched, setPercentScratched] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const resetScratch = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = CANVAS_SIZE * dpr;
    canvas.height = CANVAS_SIZE * dpr;
    canvas.style.width = `${CANVAS_SIZE}px`;
    canvas.style.height = `${CANVAS_SIZE}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    ctx.save();
    traceHeartPath(ctx, CANVAS_SIZE);

    const grad = ctx.createLinearGradient(25, 25, CANVAS_SIZE - 25, CANVAS_SIZE - 25);
    grad.addColorStop(0, '#B58D38');
    grad.addColorStop(0.32, '#E8CA82');
    grad.addColorStop(0.55, '#FFF3D4');
    grad.addColorStop(0.8, '#C9A24B');
    grad.addColorStop(1, '#9E782A');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.clip();
    ctx.strokeStyle = 'rgba(255, 248, 238, 0.28)';
    ctx.lineWidth = 1.5;
    for (let i = -CANVAS_SIZE; i < CANVAS_SIZE * 2; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - 80, CANVAS_SIZE);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(90, 62, 54, 0.88)';
    ctx.textAlign = 'center';
    ctx.font = '600 16px "Playfair Display", Georgia, serif';
    ctx.fillText('SCRATCH', CANVAS_SIZE / 2, CANVAS_SIZE / 2 - 12);
    ctx.restore();

    setPercentScratched(0);
    setIsRevealed(false);
  }, []);

  useEffect(() => {
    resetScratch();
  }, [resetScratch]);

  const computeScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    let total = 0;
    for (let i = 3; i < imgData.length; i += 64) {
      total += 1;
      if (imgData[i] < 40) transparent += 1;
    }

    const clearedRatio = transparent / Math.max(total, 1);
    const estimatedHeartCleared = Math.min(100, Math.round(((clearedRatio - 0.52) / 0.42) * 100));
    const safePercent = Math.max(0, estimatedHeartCleared);
    setPercentScratched(safePercent);

    if (safePercent >= revealThreshold && !isRevealed) {
      setIsRevealed(true);
    }
  };

  const getLocalPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left) * (CANVAS_SIZE / rect.width),
      y: (clientY - rect.top) * (CANVAS_SIZE / rect.height),
    };
  };

  const scratchAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 32;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
    } else {
      ctx.moveTo(x, y);
      ctx.lineTo(x + 0.1, y + 0.1);
    }
    ctx.stroke();

    lastPointRef.current = { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e.clientX, e.clientY);
    lastPointRef.current = pt;
    scratchAt(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const pt = getLocalPoint(e.clientX, e.clientY);
    scratchAt(pt.x, pt.y);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    computeScratchProgress();
  };

  return {
    canvasRef,
    percentScratched,
    isRevealed,
    resetScratch,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
}
