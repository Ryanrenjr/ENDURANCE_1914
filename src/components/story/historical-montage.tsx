'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { VisualAsset } from '@/types/assets';
import { assetCopy } from '@/lib/asset-copy';
import { VisualAssetFrame } from './visual-asset';
export function HistoricalMontage({ assets, locale }: { assets: VisualAsset[]; locale: 'en' | 'zh' }) {
  const root = useRef<HTMLDivElement>(null); const [index, setIndex] = useState(0);
  useEffect(() => { gsap.registerPlugin(ScrollTrigger); const media = gsap.matchMedia(); media.add('(prefers-reduced-motion: no-preference)', () => { const trigger = ScrollTrigger.create({ trigger: root.current?.closest('[data-scene]'), start: 'top top', end: 'bottom bottom', onUpdate: self => setIndex(Math.min(assets.length - 1, Math.floor(self.progress * assets.length))) }); return () => trigger.kill(); }); return () => media.revert(); }, [assets.length]);
  useEffect(() => { const media = gsap.matchMedia(); media.add('(prefers-reduced-motion: no-preference)', () => { const context = gsap.context(() => { gsap.fromTo('.montage-image', { opacity: 0, clipPath: 'inset(0 10% 0 10%)' }, { opacity: 1, clipPath: 'inset(0 0% 0 0%)', duration: .7 }); gsap.fromTo('.montage-image img', { scale: 1 }, { scale: 1.035, duration: 10, ease: 'none' }); }, root); return () => context.revert(); }); return () => media.revert(); }, [index]);
  const asset = assetCopy(assets[index],locale);
  const titles = locale === 'zh' ? ['一艘船。\n名为坚忍。', '象岛上的\n等待。'] : ['A ship named\nEndurance.', 'Waiting on\nElephant Island.'];
  const bodies = locale === 'zh' ? ['在旅程成为地图上的线之前，它始于一艘船。', '1916 年 5 月 10 日的象岛影像。照片并非完整的 28 人队伍合影。'] : ['Before the journey becomes a line on a map, it begins with a vessel.', 'Elephant Island, 10 May 1916. This photograph does not depict the full 28-person party.'];
  return <div ref={root} className="historical-montage" data-active-asset={asset.id}><div className="scene-copy"><p className="eyebrow">02 / HISTORICAL MONTAGE</p><h2>{titles[index]}</h2><p>{bodies[index]}</p><p className="mono">{asset.author}<br/>{asset.date}</p></div><div className="archive-plate"><div className="montage-image" key={asset.id}><VisualAssetFrame locale={locale} key={asset.id} asset={asset} label={`${asset.date} / image details`} /></div><div className="montage-controls" aria-label={locale === 'zh' ? '历史摄影' : 'Historical photographs'}>{assets.map((item, i) => <button key={item.id} aria-pressed={i === index} onClick={() => setIndex(i)}>{i + 1} / {assetCopy(item,locale).date.split(';')[0]}</button>)}</div></div></div>;
}
