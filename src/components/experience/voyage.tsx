'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useScene } from './use-scene';

import type { Locale } from '@/types/expedition';
import photos from '../../../public/data/narrative/photographs.json';
const NarrativeMap = dynamic(() => import('@/components/map/narrative-map'), { ssr: false });
export function Voyage({ locale }: { locale: Locale }) {
  const { ref, progress, near } = useScene(); const [manual, setManual] = useState<number | null>(null);
  const p = manual ?? progress, zh = locale === 'zh';
  const nature = photos.find(photo => photo.id === 'polar-photograph')!;
  return <><div ref={ref} className="experience-rail voyage-rail" id="impossible-crossing" data-experience="voyage">
    <div className="experience-stage voyage-stage">
      {near ? <NarrativeMap locale={locale} center={[-43, -60]} zoom={2.8} contextMode="voyage" routeProgress={p} /> : null}
      <div className="voyage-overlay"><p className="doc-kicker">07 / THE IMPOSSIBLE VOYAGE</p><h3>{zh ? '一艘小艇。整片海洋。' : 'One small boat. An entire ocean.'}</h3><div className="voyage-numbers"><span><strong>6</strong>{zh ? '人' : 'people'}</span><span><strong>16</strong>{zh ? '天，两个日期之间' : 'days between dates'}</span></div><p className="voyage-date">24 APR — 10 MAY 1916 <small>{zh ? '整段航行的起止日期；滑块仅揭示地理关系，不推进历史日期或推算船位。' : 'Dates of the whole passage. The control reveals geography; it does not advance historical time or infer positions.'}</small></p><p className="voyage-party">{zh ? '6人渡海求援 · 22人在象岛留守' : '6 seek help at sea · 22 wait on Elephant Island'}</p></div>
      <div className="voyage-control"><label htmlFor="voyage-progress">{zh ? '连线揭示（局部控制）' : 'Connection reveal (local control)'} · {Math.round(p * 100)}%</label><input id="voyage-progress" type="range" min="0" max="100" value={Math.round(p * 100)} onChange={e => setManual(Number(e.target.value) / 100)} /><button onClick={() => setManual(null)}>{zh ? '跟随滚动' : 'Follow scroll'}</button></div>
      <p className="experience-credit">{zh ? '示意连线 · 非实际航迹 · 不用于航程测量。端点为现代岛屿参照，航行关系据 South / SGHT。' : 'SCHEMATIC CONNECTION · NOT THE SAILED TRACK OR DISTANCE. Modern island references; voyage relationship: South / SGHT.'}</p>
    </div>
    </div><div className="ocean-scale"><picture><img src={nature.src} srcSet={nature.srcSet} sizes="100vw" alt={zh ? '现代南极冰山与海洋，不是 James Caird 航行的实拍记录' : 'Modern Antarctic ocean and iceberg; not a photograph of the James Caird voyage'} width={1000} height={667} loading="lazy" /></picture><div><p className="doc-kicker">THE SOUTHERN OCEAN</p><h3>{zh ? '把自己的尺度，放回海洋。' : 'Put human scale back into the ocean.'}</h3><span className="boat-mark" aria-hidden="true" /><p>{zh ? '小艇符号为尺度感示意，非照片中的真实船舶，也非按比例量测。' : 'The small boat mark suggests scale; it is not a photographed vessel or a measured scale model.'}</p><small>Matthew Stephenson / Unsplash · {zh ? '现代自然摄影，拍摄日未核验' : 'modern photograph; capture date unverified'}</small><a href={nature.sourceUrl}>{zh ? '摄影来源与许可' : 'Photograph source and licence'} ↗</a></div></div></>;
}
