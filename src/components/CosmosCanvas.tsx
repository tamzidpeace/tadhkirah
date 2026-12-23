import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../types/tadhkirah';

interface CosmosCanvasProps {
  theme: ThemeMode;
}

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  phase: number;
  speed: number;
  gold: boolean;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

export function CosmosCanvas({ theme }: CosmosCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: Star[] = [];
    let motes: Mote[] = [];

    const seed = () => {
      const area = width * height;
      const starCount = Math.min(130, Math.max(48, Math.floor(area / 12000)));
      const moteCount = Math.min(28, Math.max(10, Math.floor(area / 55000)));

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.45,
        alpha: Math.random() * 0.55 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.018,
        gold: Math.random() > 0.48,
      }));

      motes = Array.from({ length: moteCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.1 + 1.1,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.06 - Math.random() * 0.14,
        alpha: Math.random() * 0.24 + 0.08,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    let t = 0;
    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      const isLight = theme === 'light';

      // Breathing celestial aurora clouds
      const pulse = Math.sin(t * 0.007) * 0.5 + 0.5;
      const g1 = ctx.createRadialGradient(
        width * 0.32,
        height * 0.26,
        20,
        width * 0.32,
        height * 0.26,
        Math.max(width, height) * 0.46,
      );
      if (isLight) {
        g1.addColorStop(0, `rgba(184, 137, 52, ${0.08 + pulse * 0.04})`);
        g1.addColorStop(1, 'rgba(184, 137, 52, 0)');
      } else {
        g1.addColorStop(0, `rgba(56, 201, 152, ${0.11 + pulse * 0.05})`);
        g1.addColorStop(1, 'rgba(56, 201, 152, 0)');
      }
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.72,
        height * 0.74,
        20,
        width * 0.72,
        height * 0.74,
        Math.max(width, height) * 0.42,
      );
      if (isLight) {
        g2.addColorStop(0, `rgba(14, 90, 69, ${0.05 + (1 - pulse) * 0.03})`);
        g2.addColorStop(1, 'rgba(14, 90, 69, 0)');
      } else {
        g2.addColorStop(0, `rgba(226, 186, 102, ${0.07 + (1 - pulse) * 0.04})`);
        g2.addColorStop(1, 'rgba(226, 186, 102, 0)');
      }
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Twinkling stars
      for (const s of stars) {
        if (!prefersReduced) s.phase += s.speed;
        const twinkle = 0.55 + 0.45 * Math.sin(s.phase);
        const a = isLight ? s.alpha * twinkle * 0.35 : s.alpha * twinkle;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        if (isLight) {
          ctx.fillStyle = s.gold ? `rgba(158, 112, 31, ${a})` : `rgba(14, 90, 69, ${a})`;
        } else {
          ctx.fillStyle = s.gold ? `rgba(244, 216, 144, ${a})` : `rgba(111, 227, 186, ${a})`;
        }
        ctx.fill();
      }

      // Drifting golden stardust motes
      for (const m of motes) {
        if (!prefersReduced) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -10) {
            m.y = height + 10;
            m.x = Math.random() * width;
          }
          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
        }
        const a = isLight ? m.alpha * 0.38 : m.alpha;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? `rgba(169, 122, 38, ${a})` : `rgba(244, 216, 144, ${a})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        aria-hidden="true"
      />
      {/* Subtle 8-point celestial astrolabe SVGs */}
      <svg className="celestial-ring" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <circle cx="200" cy="200" r="186" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 6" />
        <circle cx="200" cy="200" r="158" stroke="currentColor" strokeWidth="0.7" />
        <rect x="78" y="78" width="244" height="244" rx="14" stroke="currentColor" strokeWidth="0.8" />
        <rect
          x="78"
          y="78"
          width="244"
          height="244"
          rx="14"
          transform="rotate(45 200 200)"
          stroke="currentColor"
          strokeWidth="0.8"
        />
      </svg>
      <svg className="celestial-ring reverse" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <circle cx="200" cy="200" r="172" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 9" />
        <rect x="98" y="98" width="204" height="204" rx="10" stroke="currentColor" strokeWidth="0.7" />
        <rect
          x="98"
          y="98"
          width="204"
          height="204"
          rx="10"
          transform="rotate(45 200 200)"
          stroke="currentColor"
          strokeWidth="0.7"
        />
      </svg>
    </>
  );
}
