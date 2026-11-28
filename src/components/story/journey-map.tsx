'use client';
import { useEffect, useRef, useState } from 'react';
import { GeographicCamera } from '@/components/map/geographic-camera';
import type { Locale } from '@/types/expedition';
export function JourneyMap({ locale }: { locale: Locale }) {
  const root = useRef<HTMLDivElement>(null); const [stage, setStage] = useState<'world' | 'antarctica' | 'weddell'>('world');
  useEffect(() => { let frame = 0; const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { const runway = root.current?.closest('[data-scene]'); if (!runway || matchMedia('(prefers-reduced-motion: reduce)').matches) return; const rect = runway.getBoundingClientRect(); const progress = Math.max(0, -rect.top) / Math.max(1, rect.height - innerHeight); setStage(progress < .3 ? 'world' : progress < .7 ? 'antarctica' : 'weddell'); }); }; update(); window.addEventListener('scroll', update, { passive: true }); return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); }; }, []);
  return <div ref={root} className="journey-map"><GeographicCamera locale={locale} drivenStage={stage} /></div>;
}
