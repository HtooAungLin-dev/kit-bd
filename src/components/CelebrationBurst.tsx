import { useCallback, useEffect, useRef } from 'react';

export interface CelebrationBurstRequest {
  id: number;
  mode: 'grand' | 'mini';
  originX?: number;
  originY?: number;
}

interface CelebrationBurstProps {
  request: CelebrationBurstRequest | null;
}

type ParticleKind = 'ribbon' | 'star' | 'orb' | 'heart';

interface Particle {
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  tilt: number;
  vTilt: number;
  wobblePhase: number;
  wobbleSpeed: number;
  alpha: number;
  decay: number;
  twinkleSpeed: number;
}

const CONFETTI_PALETTE = [
  '#E11D48', // cinnabar rose
  '#FB7185', // petal pink
  '#F59E0B', // warm amber gold
  '#FDE047', // sunlit yellow
  '#FDE68A', // champagne gold
  '#FDA4AF', // blush rose
  '#1A1715', // deep espresso ink
];

const SPARKLE_PALETTE = ['#FDE047', '#FDE68A', '#FB7185', '#FFFFFF', '#F59E0B'];

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  radius: number,
  color: string
) {
  const inner = radius * 0.34;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : inner;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  size: number,
  color: string
) {
  const s = size * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.4);
  ctx.bezierCurveTo(s * 0.9, -s * 0.5, s * 1.6, s * 0.6, 0, s * 1.5);
  ctx.bezierCurveTo(-s * 1.6, s * 0.6, -s * 0.9, -s * 0.5, 0, s * 0.4);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function CelebrationBurst({ request }: CelebrationBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }
  }, []);

  const ensureLoopRunning = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = (now: number) => {
      const canvas = canvasRef.current;
      if (!canvas) {
        rafRef.current = null;
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafRef.current = null;
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewW = canvas.width / dpr;
      const viewH = canvas.height / dpr;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewW, viewH);

      const active: Particle[] = [];

      for (const p of particlesRef.current) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.wobblePhase += p.wobbleSpeed;

        p.x += p.vx + Math.sin(p.wobblePhase) * (p.kind === 'orb' ? 0.65 : 0.9);
        p.y += p.vy;
        p.rotation += p.vRot;
        p.tilt += p.vTilt;
        p.alpha -= p.decay;

        if (p.alpha > 0.01 && p.y < viewH + 80 && p.y > -120) {
          active.push(p);

          const twinkle =
            p.twinkleSpeed > 0
              ? 0.55 + 0.45 * Math.sin(now * 0.008 * p.twinkleSpeed + p.wobblePhase)
              : 1;

          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha * twinkle));
          ctx.translate(p.x, p.y);

          if (p.kind === 'ribbon') {
            ctx.rotate(p.rotation);
            const scaleY = Math.cos(p.tilt);
            ctx.scale(1, Math.abs(scaleY) < 0.15 ? 0.15 : scaleY);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size * 0.28, p.size, p.size * 0.56);
          } else if (p.kind === 'star') {
            ctx.rotate(p.rotation);
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10;
            drawFourPointStar(ctx, p.size, p.color);
          } else if (p.kind === 'orb') {
            const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
            grad.addColorStop(0, '#FFFFFF');
            grad.addColorStop(0.35, p.color);
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.rotate(p.rotation * 0.35);
            drawHeart(ctx, p.size, p.color);
          }

          ctx.restore();
        }
      }

      ctx.restore();
      particlesRef.current = active;

      if (active.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const spawnCannonWave = useCallback(
    (
      originX: number,
      originY: number,
      angleCenter: number,
      spread: number,
      count: number,
      powerMin: number,
      powerMax: number
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = angleCenter + (Math.random() - 0.5) * spread;
        const speed = powerMin + Math.random() * (powerMax - powerMin);
        const roll = Math.random();

        let kind: ParticleKind = 'ribbon';
        if (roll > 0.72 && roll <= 0.88) kind = 'star';
        else if (roll > 0.88 && roll <= 0.96) kind = 'orb';
        else if (roll > 0.96) kind = 'heart';

        const color =
          kind === 'star' || kind === 'orb'
            ? SPARKLE_PALETTE[Math.floor(Math.random() * SPARKLE_PALETTE.length)]
            : CONFETTI_PALETTE[
                Math.floor(Math.random() * CONFETTI_PALETTE.length)
              ];

        particlesRef.current.push({
          kind,
          x: originX + (Math.random() - 0.5) * 24,
          y: originY + (Math.random() - 0.5) * 18,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: kind === 'orb' ? -0.045 : kind === 'star' ? 0.12 : 0.24,
          drag: kind === 'orb' ? 0.975 : 0.985,
          size:
            kind === 'orb'
              ? 8 + Math.random() * 10
              : kind === 'star'
                ? 5 + Math.random() * 6
                : kind === 'heart'
                  ? 6 + Math.random() * 4
                  : 7 + Math.random() * 7,
          color,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.16,
          tilt: Math.random() * Math.PI,
          vTilt: 0.08 + Math.random() * 0.12,
          wobblePhase: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.05 + Math.random() * 0.06,
          alpha: 1,
          decay:
            kind === 'orb'
              ? 0.006 + Math.random() * 0.004
              : 0.0055 + Math.random() * 0.004,
          twinkleSpeed: kind === 'star' ? 1.5 + Math.random() * 2 : 0,
        });
      }
    },
    []
  );

  useEffect(() => {
    if (!request || request.id <= 0) return;
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    syncCanvasSize();
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (request.mode === 'mini') {
      const x = request.originX ?? width * 0.5;
      const y = request.originY ?? height * 0.5;
      spawnCannonWave(x, y, -Math.PI / 2, Math.PI * 0.9, 24, 3, 8);
      ensureLoopRunning();
      return;
    }

    const centerX = request.originX ?? width * 0.5;
    const centerY = request.originY ?? height * 0.56;

    // Wave 1: Center fountain + twin side cannons
    spawnCannonWave(centerX, centerY, -Math.PI / 2, Math.PI * 0.95, 70, 6, 15);
    spawnCannonWave(width * 0.08, height * 0.88, -Math.PI * 0.34, 0.65, 55, 11, 20);
    spawnCannonWave(width * 0.92, height * 0.88, -Math.PI * 0.66, 0.65, 55, 11, 20);
    ensureLoopRunning();

    // Wave 2: Delayed shimmering star & champagne orb cascade
    const wave2 = window.setTimeout(() => {
      syncCanvasSize();
      const w = window.innerWidth;
      const h = window.innerHeight;
      spawnCannonWave(
        request.originX ?? w * 0.5,
        request.originY ?? h * 0.45,
        -Math.PI / 2,
        Math.PI * 1.15,
        55,
        4,
        12
      );
      ensureLoopRunning();
    }, 220);

    timersRef.current.push(wave2);
  }, [request, syncCanvasSize, spawnCannonWave, ensureLoopRunning]);

  useEffect(() => {
    window.addEventListener('resize', syncCanvasSize);
    return () => {
      window.removeEventListener('resize', syncCanvasSize);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [syncCanvasSize]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none w-full h-full"
    />
  );
}
