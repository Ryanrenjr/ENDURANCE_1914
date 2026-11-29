'use client';
import { useState } from 'react';
import { depthAt } from '@/engines/experience';
import { useScene } from './use-scene';
import type { Locale } from '@/types/expedition';
export function Descent({ locale }: { locale: Locale }) {
  const { ref, progress, reduced } = useScene();
  const [manual, setManual] = useState<number | null>(null);
  const p = manual ?? progress, depth = depthAt(p), zh = locale === 'zh';
  return <div ref={ref} className="experience-rail descent-rail" id="the-descent" data-experience="descent">
    <div className={`experience-stage descent-stage ${reduced ? 'still' : ''}`} style={{ backgroundColor: `rgb(${Math.round(10 * (1 - p))}, ${Math.round(18 + 45 * (1 - p))}, ${Math.round(25 + 56 * (1 - p))})` }} data-depth={depth}>
      <div className="surface-light" style={{ opacity: Math.max(0, 1 - p * 2.8) }} aria-hidden="true" />
      <div className="marine-particles" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ left: `${(i * 43 + 7) % 100}%`, top: `${(i * 31) % 100}%`, transform: `translateY(${-p * (80 + i * 6)}px)`, opacity: .12 + (i % 4) * .05 }} />)}</div>
      <div className="descent-ruler" aria-hidden="true">{[0, 1000, 2000, 3008].map(d => <span key={d} className={depth >= d ? 'passed' : ''}>{d.toLocaleString('en')} m</span>)}</div>
      <div className="depth-reading"><p className="doc-kicker">08 / THE DESCENT</p><h3>{depth.toLocaleString('en')}<small>m</small></h3><p>{p < .22 ? (zh ? '离开海面。光开始退去。' : 'Leave the surface. The light recedes.') : p < .86 ? (zh ? '船留在深处，故事回到人间。' : 'The ship stayed below. The people returned.') : (zh ? '2022 年 3 月 5 日 · 再次找到坚忍号' : '5 MARCH 2022 · ENDURANCE FOUND')}</p>{p >= .86 ? <a href="https://endurance22.org/endurance-is-found" target="_blank" rel="noreferrer">{zh ? '阅读 Endurance22 官方发现公告' : 'Read the official Endurance22 announcement'} ↗</a> : null}</div>
      <div className="depth-instrument"><label htmlFor="descent-depth">{zh ? '下潜深度（滚动或手动）' : 'Depth — scroll or adjust'}</label><input id="descent-depth" type="range" min="0" max="3008" value={depth} onChange={e => setManual(Number(e.target.value) / 3008)} /><button onClick={() => setManual(null)}>{zh ? '跟随滚动' : 'Follow scroll'}</button></div>
      <p className="experience-credit">{zh ? '海洋光线与颗粒为科普示意，非实测剖面或沉船实景。3,008 米为官方发现深度；未使用其他沉船影像。' : 'Light and particles are illustrative, not measured profiles or wreck footage. 3,008 m is the officially reported depth. No substitute wreck imagery.'}</p>
    </div>
  </div>;
}
