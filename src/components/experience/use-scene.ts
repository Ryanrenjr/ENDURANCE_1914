'use client';
import { useEffect, useRef, useState } from 'react';
import { unit } from '@/engines/experience';
import { narrativeOffset } from '@/lib/narrative-navigation';
export function useScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [near, setNear] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const node = ref.current; if (!node) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const preference = () => setReduced(media.matches); preference();
    media.addEventListener('change', preference);
    let frame = 0;
    const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect(), offset = narrativeOffset();
      setProgress(Math.round(unit((offset - rect.top) / Math.max(1, rect.height - innerHeight + offset)) * 1000) / 1000);
    }); };
    const observer = new IntersectionObserver(([entry]) => { setNear(entry.isIntersecting); if (entry.isIntersecting) update(); }, { rootMargin: '180px' });
    observer.observe(node); update();
    window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); media.removeEventListener('change', preference); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return { ref, progress, near, reduced };
}
