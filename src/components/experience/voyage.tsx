'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useScene } from './use-scene';

import type { Locale } from '@/types/expedition';
import photos from '../../../public/data/release-photographs.json';
const NarrativeMap = dynamic(() => import('@/components/map/narrative-map'), { ssr: false });
export function Voyage({ locale, environment = true }: { locale: Locale; environment?: boolean }) {
  const { ref, progress, near } = useScene(); const [manual, setManual] = useState<number | null>(null);
  const p = manual ?? progress, zh = locale === 'zh';
  const nature = photos.find(photo => photo.id === 'modern-south-georgia')!;
  return <><div ref={ref} className="experience-rail voyage-rail" id="impossible-crossing" data-experience="voyage">
    <div className="experience-stage voyage-stage">
      {near ? <NarrativeMap locale={locale} center={[-43, -60]} zoom={2.8} contextMode="voyage" routeProgress={p} /> : null}
      <div className="voyage-overlay"><p className="doc-kicker">JAMES CAIRD / 1916</p><h3>{zh ? '一艘小艇。' : 'One small boat.'}<br />{zh ? '整片海洋。' : 'An entire ocean.'}</h3><div className="voyage-numbers"><span><strong>6</strong>{zh ? '人' : 'people'}</span><span><strong>16</strong>{zh ? '天，两个日期之间' : 'days between dates'}</span></div><p className="voyage-date">24 APR — 10 MAY 1916 <small>{zh ? '整段航行的起止日期；滑块仅揭示地理关系，不推进历史日期或推算船位。' : 'Dates of the whole passage. The control reveals geography; it does not advance historical time or infer positions.'}</small></p><p className="voyage-party">{zh ? '6人渡海求援 · 22人在象岛留守' : '6 seek help at sea · 22 wait on Elephant Island'}</p></div>
      <div className="voyage-control"><label htmlFor="voyage-progress">{zh ? '连线揭示（局部控制）' : 'Connection reveal (local control)'} · {Math.round(p * 100)}%</label><input id="voyage-progress" type="range" min="0" max="100" value={Math.round(p * 100)} onChange={e => setManual(Number(e.target.value) / 100)} /><button onClick={() => setManual(null)}>{zh ? '跟随滚动' : 'Follow scroll'}</button></div>
      <p className="experience-credit">{zh ? '示意连线 · 非实际航迹 · 不用于航程测量。端点为现代岛屿参照，航行关系据 South / SGHT。' : 'SCHEMATIC CONNECTION · NOT THE SAILED TRACK OR DISTANCE. Modern island references; voyage relationship: South / SGHT.'}</p>
    </div>
    </div>{environment?<div className="ocean-scale"><picture><img src={nature.src} srcSet={nature.srcSet} sizes="100vw" alt={zh ? '现代南乔治亚岛东南海岸，不是James Caird航行的实拍记录' : 'Modern southeast coast of South Georgia; not a photograph of the James Caird voyage'} width={1000} height={667} loading="lazy" /></picture><div><p className="doc-kicker">AT THE FAR SHORE / SOUTH GEORGIA</p><h3>{zh ? '把自己的尺度，放回海洋。' : 'Put human scale back into the ocean.'}</h3><span className="boat-mark" aria-hidden="true" /><p>{zh ? '小艇符号为尺度感示意，非照片中的真实船舶，也非按比例量测。' : 'The small boat mark suggests scale; it is not a photographed vessel or a measured scale model.'}</p><small>Liam Quinn / CC BY-SA 2.0 · {zh ? '2011年1月19日 · 现代东南海岸，非1916年登陆点' : '2011-01-19 · modern southeast coast, not the 1916 landing site'}</small><a href={nature.sourceUrl}>{zh ? '摄影来源与许可' : 'Photograph source and licence'} ↗</a></div></div>:null}</>;
}
