import { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];

    const init = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 16 : 28;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: ((i * 137.5) % 100) * 0.01 * width,
        y: ((i * 73.1 + 19) % 100) * 0.01 * height,
        vx: ((i % 2 === 0 ? 1 : -1) * (0.14 + (i % 5) * 0.03)),
        vy: ((i % 3 === 0 ? 1 : -1) * (0.12 + (i % 4) * 0.03)),
        radius: i % 3 === 0 ? 1.8 : 1.2,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = 165;
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.16;
            ctx.strokeStyle = `rgba(129, 140, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = 'rgba(165, 180, 252, 0.35)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    init();
    drawFrame();

    const handleResize = () => {
      init();
      if (prefersReducedMotion) drawFrame();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle architectural coordinate grid */}
      <div className="bg-arch-grid absolute inset-0 opacity-60" />

      {/* Measured ambient radial light */}
      <div className="absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-indigo-600/12 blur-[120px]" />
      <div className="absolute right-1/5 top-24 h-[380px] w-[380px] rounded-full bg-blue-600/10 blur-[120px]" />

      {/* Lightweight neural lattice canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle floating code syntax glyph hints at very low structural contrast */}
      <div className="absolute bottom-8 left-6 hidden font-mono text-xs text-slate-600/40 select-none lg:block">
        {'{ domain: "AI & ML", focus: "Problem Solving" }'}
      </div>

      {/* Bottom fade into main canvas */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060913] to-transparent" />
    </div>
  );
}
