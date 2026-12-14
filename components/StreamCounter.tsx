'use client';

import { useEffect, useRef, useState } from 'react';

const TARGET = 300_000_000;

export function StreamCounter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        setValue(TARGET);
        return;
      }

      const startedAt = performance.now();
      const duration = 1600;
      let frame = 0;

      const animate = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(TARGET * eased));

        if (progress < 1) {
          frame = requestAnimationFrame(animate);
        }
      };

      frame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(frame);
    };

    if (!('IntersectionObserver' in window)) {
      return start();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="stream-stat" aria-label="300.000.000 oder mehr Streams">
      <p className="eyebrow">Gesamte Streams</p>
      <strong>{new Intl.NumberFormat('de-DE').format(value)}<span>+</span></strong>
      <span className="stream-stat-label">Millionen Streams</span>
    </div>
  );
}
