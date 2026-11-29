'use client';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/types/expedition';
import { useScene } from './use-scene';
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
      ctx.clearRect(0, 0, w, h);
      const water = ctx.createLinearGradient(0, 0, 0, h); water.addColorStop(0, '#244458'); water.addColorStop(1, '#091923'); ctx.fillStyle = water; ctx.fillRect(0, 0, w, h);
      // Deterministic illustration, NOT dynamic simulation: position and size are art parameters.
      const squeeze = density / 100, columns = w < 650 ? 7 : 11;
      const cell = w / columns, size = cell * (.15 + squeeze * .34);
      for (let row = -1; row < h / cell + 1; row++) for (let col = -1; col <= columns; col++) {
        const random = Math.sin((row + 30) * 127.1 + (col + 30) * 311.7) * 43758.5453;
        const seed = random - Math.floor(random);
        const x = col * cell + cell * (.2 + seed * .6) + Math.sin(phase + row * 1.5 + seed * 5) * cell * .16;
        const y = row * cell + cell * (.15 + ((seed * 13) % 1) * .7) + Math.cos(phase * .7 + col + seed) * cell * .14;
        // Central channel narrows as the teaching control increases.
        const gap = (1 - squeeze) * w * .19;
        if (Math.abs(x - w / 2) < gap + size * .5 && Math.abs(y - h * .5) < h * .3) continue;
        ctx.beginPath();
        for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7 + seed * 5, r = size * (.6 + seed * .6) * (.83 + .17 * Math.sin(i * 4 + seed * 9)); const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
        ctx.closePath(); ctx.fillStyle = `rgb(${165 + seed * 36},${190 + seed * 30},${201 + seed * 28})`; ctx.shadowColor = '#020c1677'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; ctx.strokeStyle = '#e9e6dc77'; ctx.lineWidth = 1; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x - size * .25, y + size * .12); ctx.lineTo(x + size * .08, y - size * .1); ctx.lineTo(x + size * .32, y - size * .04); ctx.strokeStyle = '#718fa14d'; ctx.stroke();
        ctx.fillStyle = '#ffffff29'; for (let t = 0; t < 9; t++) { const angle = t * 2.4 + seed, radius = size * .5 * ((t * .37) % 1); ctx.fillRect(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, 2 + seed * 4, 1); }
      }
      ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(-.17);
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.quadraticCurveTo(13, -18, 10, 28); ctx.lineTo(-10, 28); ctx.quadraticCurveTo(-13, -18, 0, -34); ctx.fillStyle = '#10161b'; ctx.fill(); ctx.strokeStyle = '#c5a16a'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#e9e6dc'; ctx.fillRect(-4, -9, 8, 24); ctx.strokeStyle = '#e9e6dc'; ctx.lineWidth = 2; for (const y of [-18, 0, 18]) { ctx.beginPath(); ctx.moveTo(-16, y); ctx.lineTo(16, y); ctx.stroke(); } ctx.restore(); ctx.fillStyle = '#e9e6dc'; ctx.font = '12px monospace'; ctx.textAlign = 'center'; ctx.fillText('ENDURANCE · ILLUSTRATION', w / 2, h / 2 + 60);
      if (density > 65) { ctx.strokeStyle = '#c5a16a'; ctx.lineWidth = 2; for (const sign of [-1, 1]) { const x = w / 2 + sign * 65; ctx.beginPath(); ctx.moveTo(x + sign * 36, h / 2); ctx.lineTo(x, h / 2); ctx.lineTo(x + sign * 10, h / 2 - 8); ctx.moveTo(x, h / 2); ctx.lineTo(x + sign * 10, h / 2 + 8); ctx.stroke(); } }
      node.dataset.canvasState = 'ready';
      if (!reduced && !paused && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => { const rect = node.getBoundingClientRect(); w = rect.width; h = rect.height; const dpr = Math.min(devicePixelRatio, 1.5); node.width = w * dpr; node.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); cancelAnimationFrame(frame); draw(0); }); resize.observe(node);
    const visibility = () => { cancelAnimationFrame(frame); if (!document.hidden) draw(0); }; document.addEventListener('visibilitychange', visibility);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, [near, density, paused, reduced]);
  const zh = locale === 'zh';
  return <div ref={ref} className="ice-laboratory" id="trapped-in-ice" data-experience="ice">
    <canvas ref={canvas} role="img" aria-label={zh ? '教学示意：浮冰随控制增加，在船舶两侧合拢' : 'Teaching illustration: floes close around a ship as the control increases'} />
    <div className="ice-title"><p className="doc-kicker">02 / TRAPPED IN ICE</p><h3>{zh ? '让海面，慢慢合拢。' : 'Let the sea close in.'}</h3></div>
    <div className="ice-instrument"><label htmlFor="ice-density">{zh ? '示意密集程度' : 'Illustrated ice crowding'} <strong>{density}%</strong></label><input id="ice-density" type="range" min="10" max="95" value={density} onChange={e => setDensity(Number(e.target.value))} /><p>{density > 65 ? (zh ? '空间越来越窄。移动的冰面可能向船体施压。' : 'Less room. Moving ice can press against a hull.') : (zh ? '冰与水之间，还留着可以移动的空间。' : 'There is still room between ice and open water.')}</p><button onClick={() => setPaused(p => !p)} aria-pressed={paused}>{paused ? (zh ? '继续示意运动' : 'Resume motion') : (zh ? '暂停示意运动' : 'Pause motion')}</button></div>
    <p className="experience-credit">{zh ? '教学示意 · 非 1915 年冰况 · 非物理模型 · 船与浮冰不按真实比例；百分比是画面控制值。' : 'TEACHING ILLUSTRATION · NOT 1915 ICE · NOT A PHYSICS MODEL · ship/floe sizes are illustrative; percentage is a visual control.'}{unavailable ? (zh ? ' 图形不可用，仍可使用滑块阅读说明。' : ' Graphics unavailable; the control and explanation remain usable.') : ''}</p>
  </div>;
}
