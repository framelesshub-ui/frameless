'use client';

import { useEffect, useRef } from 'react';
import { FESTIVE } from '@/data/festive';

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
}

/**
 * Lightweight full-viewport snowfall. Pointer-transparent, pauses when the tab
 * is hidden, adapts colour to the active theme and is skipped entirely for
 * visitors who prefer reduced motion.
 */
export default function FestiveSnow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!FESTIVE.enabled || !FESTIVE.snow) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let raf = 0;

    const makeFlake = (randomY: boolean): Flake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -8,
      r: 0.6 + Math.random() * 2.2,
      speed: 0.25 + Math.random() * 0.8,
      drift: 0.2 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(140, Math.max(45, (width * height) / 14000)));
      flakes = Array.from({ length: target }, () => makeFlake(true));
    };

    const draw = (t: number) => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = dark ? '#ffffff' : '#5c84ff';
      for (const f of flakes) {
        f.y += f.speed;
        f.x += Math.sin(t / 1600 + f.phase) * f.drift;
        if (f.y > height + 8) Object.assign(f, makeFlake(false));
        ctx.globalAlpha = (dark ? 0.35 : 0.3) + f.r / 6;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  if (!FESTIVE.enabled || !FESTIVE.snow) return null;

  return <canvas ref={canvasRef} aria-hidden="true" className="fx-snow" />;
}
