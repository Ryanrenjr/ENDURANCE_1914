'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useExpeditionStore } from '@/stores/expedition-store';
import { dictionary } from '@/lib/i18n';
import type { Locale } from '@/types/expedition';
export function StoryController({ locale }: { locale: Locale }) {
  useEffect(() => { gsap.registerPlugin(ScrollTrigger); const media = gsap.matchMedia(); media.add('(prefers-reduced-motion: no-preference)', () => { const trigger = ScrollTrigger.create({ trigger: '#polar-map', start: 'top bottom', end: 'bottom top', onUpdate: self => useExpeditionStore.getState().setProgress(self.progress, 'story') }); return () => trigger.kill(); }); return () => media.revert(); }, []);
  return <p className="map-note">{dictionary(locale).storyNote}</p>;
}
