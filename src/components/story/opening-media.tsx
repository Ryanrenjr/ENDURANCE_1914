'use client';
import { useEffect, useRef, useState } from 'react';
import type { VisualAsset } from '@/types/assets';
import { VisualAssetFrame } from './visual-asset';
export interface SoundTrack { src: string; credit: string; verified: boolean; }
export function AmbientSound({ track, locale }: { track?: SoundTrack; locale: 'en' | 'zh' }) {
  const audio = useRef<HTMLAudioElement>(null); const [on, setOn] = useState(false);
  async function toggle() { if (!audio.current) return; if (on) { audio.current.pause(); setOn(false); } else { try { await audio.current.play(); setOn(true); } catch { setOn(false); } } }
  useEffect(() => { const element = audio.current; return () => element?.pause(); }, []);
  if (!track?.verified || !track.src) return null;
  return <div className="ambient-sound"><audio ref={audio} src={track.src} loop preload="none" /><button onClick={toggle} aria-pressed={on}>{locale === 'zh' ? (on ? '声音：开' : '声音：关') : (on ? 'Sound on' : 'Sound off')}</button><small>{track.credit}</small></div>;
}
export function OpeningMedia({ asset, videoSrc, locale = 'en' }: { asset: VisualAsset; videoSrc?: string; locale?: 'en' | 'zh' }) {
  const video = useRef<HTMLVideoElement>(null); const [eligible, setEligible] = useState(false); const [playing, setPlaying] = useState(false); const [paused, setPaused] = useState(false);
  useEffect(() => {
    const media = matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)');
    const update = () => { const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection; setEligible(media.matches && !connection?.saveData && !['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '')); };
    update(); media.addEventListener('change', update); return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => { if (!eligible || paused) { video.current?.pause(); return; } const element = video.current; element?.play().catch(() => setPlaying(false)); const visibility = () => { if (document.hidden) element?.pause(); else if (!paused) element?.play().catch(() => {}); }; document.addEventListener('visibilitychange', visibility); return () => { element?.pause(); document.removeEventListener('visibilitychange', visibility); }; }, [eligible, paused]);
  return <><div className="camera-plane atmospheric-background"><VisualAssetFrame locale={locale} asset={asset} priority label="Photograph details / 摄影详情" />{eligible && videoSrc ? <video ref={video} className={`opening-video ${playing ? 'is-playing' : ''}`} src={videoSrc} poster={asset.src} muted loop playsInline preload="none" aria-label="Modern Antarctic aerial footage, NASA/GSFC" onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)} /> : null}</div>{eligible && videoSrc ? <button className="motion-toggle" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? 'Play motion / 播放' : 'Pause motion / 暂停'}</button> : null}</>;
}
