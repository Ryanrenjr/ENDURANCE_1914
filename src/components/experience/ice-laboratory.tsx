'use client';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/types/expedition';
import { useScene } from './use-scene';
import { paintIce } from './ice-art';
export function IceLaboratory({ locale }: { locale: Locale }) {
  const { ref, near, reduced } = useScene();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [density, setDensity] = useState(45), [paused, setPaused] = useState(false), [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const node = canvas.current; if (!node || !near) return;
    const ctx = node.getContext('2d'); if (!ctx) { queueMicrotask(() => setUnavailable(true)); return; }
    let frame = 0, w = 1, h = 1, phase = 0, last = 0;
    const draw = (time: number) => {
      if (!reduced && !paused) phase += Math.min(40, time - last) * .00012; last = time;
      paintIce(ctx,w,h,density,phase,locale);
      node.dataset.canvasState = 'ready';
      if (!reduced && !paused && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => { const rect = node.getBoundingClientRect(); w = rect.width; h = rect.height; const dpr = Math.min(devicePixelRatio, 1.5); node.width = w * dpr; node.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); cancelAnimationFrame(frame); draw(0); }); resize.observe(node);
    const visibility = () => { cancelAnimationFrame(frame); if (!document.hidden) draw(0); }; document.addEventListener('visibilitychange', visibility);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, [near, density, paused, reduced, locale]);
  const zh = locale === 'zh';
  return <div ref={ref} className="ice-laboratory" id="trapped-in-ice" data-experience="ice">
    <canvas ref={canvas} role="img" aria-label={zh ? '教学示意：浮冰随控制增加，在船舶两侧合拢' : 'Teaching illustration: floes close around a ship as the control increases'} />
    <div className="ice-title"><p className="doc-kicker">02 / TRAPPED IN ICE</p><h3>{zh ? '让海面，慢慢合拢。' : 'Let the sea close in.'}</h3></div>
    <div className="ice-instrument"><label htmlFor="ice-density">{zh ? '示意密集程度' : 'Illustrated ice crowding'} <strong>{density}%</strong></label><input id="ice-density" type="range" min="10" max="95" value={density} onChange={e => setDensity(Number(e.target.value))} /><p>{density > 65 ? (zh ? '空间越来越窄。移动的冰面可能向船体施压。' : 'Less room. Moving ice can press against a hull.') : (zh ? '冰与水之间，还留着可以移动的空间。' : 'There is still room between ice and open water.')}</p><button onClick={() => setPaused(p => !p)} aria-pressed={paused}>{paused ? (zh ? '继续示意运动' : 'Resume motion') : (zh ? '暂停示意运动' : 'Pause motion')}</button></div>
    <p className="experience-credit">{zh ? '教学示意 · 非 1915 年冰况 · 非物理模型 · 船与浮冰不按真实比例；百分比是画面控制值。' : 'TEACHING ILLUSTRATION · NOT 1915 ICE · NOT A PHYSICS MODEL · ship/floe sizes are illustrative; percentage is a visual control.'}{unavailable ? (zh ? ' 图形不可用，仍可使用滑块阅读说明。' : ' Graphics unavailable; the control and explanation remain usable.') : ''}</p>
  </div>;
}
