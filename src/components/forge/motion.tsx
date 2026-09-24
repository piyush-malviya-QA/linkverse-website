'use client';

import { ReactNode, useEffect, useRef } from 'react';

// Adds `is-in` to every [data-reveal] element as it scrolls into view. The
// hidden starting state only applies once `forge-js` is on <html>, so the page
// is fully readable without JavaScript.
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('forge-js');
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  // Tracks scroll progress into a CSS variable for the header + progress bar.
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--scroll', String(max > 0 ? window.scrollY / max : 0));
      root.classList.toggle('forge-scrolled', window.scrollY > 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}

interface TiltProps {
  children: ReactNode;
  className?: string;
}

// Card that leans toward the pointer and carries a spotlight at its position.
export function TiltCard({ children, className }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;

    const onMove = (ev: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (ev.clientX - rect.left) / rect.width;
      const py = (ev.clientY - rect.top) / rect.height;
      el.style.setProperty('--mx', `${px * 100}%`);
      el.style.setProperty('--my', `${py * 100}%`);
      if (!reduce && fine) {
        el.style.setProperty('--rx', `${(0.5 - py) * 7}deg`);
        el.style.setProperty('--ry', `${(px - 0.5) * 9}deg`);
      }
    };
    const onLeave = () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={`forge-tilt ${className ?? ''}`} data-reveal>
      {children}
    </div>
  );
}
