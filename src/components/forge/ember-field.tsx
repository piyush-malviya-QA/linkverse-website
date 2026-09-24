'use client';

import { useEffect, useRef } from 'react';

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  hue: number;
}

// Sparks drifting up out of the forge. Pure canvas, no deps; pauses when
// off-screen or when the visitor prefers reduced motion.
export function EmberField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const embers: Ember[] = [];
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (): Ember => {
      const maxLife = 180 + Math.random() * 260;
      return {
        x: width * (0.15 + Math.random() * 0.7),
        y: height + 10,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(0.5 + Math.random() * 1.3),
        r: 0.6 + Math.random() * 1.9,
        life: 0,
        maxLife,
        hue: 18 + Math.random() * 26,
      };
    };

    const density = () => Math.round(Math.min(90, width / 14));

    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!visible) return;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      while (embers.length < density()) {
        const e = spawn();
        // Seed the first batch across the whole canvas so it doesn't start empty.
        if (embers.length < density() && frame < 3) e.y = Math.random() * height;
        embers.push(e);
      }

      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.life++;
        const dx = e.x - pointer.x;
        const dy = e.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120 && dist > 0) {
          const push = (1 - dist / 120) * 0.6;
          e.vx += (dx / dist) * push;
          e.vy += (dy / dist) * push * 0.4;
        }
        e.vx += Math.sin((e.life + i * 13) * 0.03) * 0.012;
        e.vx *= 0.985;
        e.x += e.vx;
        e.y += e.vy;

        const t = e.life / e.maxLife;
        if (t >= 1 || e.y < -20) {
          embers.splice(i, 1);
          continue;
        }
        const alpha = Math.sin(t * Math.PI) * 0.9;
        const glow = e.r * 6;
        const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, glow);
        g.addColorStop(0, `hsla(${e.hue + 20}, 100%, 75%, ${alpha})`);
        g.addColorStop(0.25, `hsla(${e.hue}, 100%, 55%, ${alpha * 0.5})`);
        g.addColorStop(1, `hsla(${e.hue}, 100%, 50%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(e.x, e.y, glow, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onMove = (ev: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ev.clientX - rect.left;
      pointer.y = ev.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    tick();

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="forge-embers" aria-hidden="true" />;
}
