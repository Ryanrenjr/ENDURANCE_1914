'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { VisualAsset } from '@/types/assets';
import { EditorialDiagram } from './editorial-diagram';
import './editorial.css';
/** Keeps the existing two-shot opening rail; no uncleared photograph is embedded. */
export function HistoricalMontage({ assets, locale }: { assets: VisualAsset[]; locale: 'en' | 'zh' }) {
  const root=useRef<HTMLDivElement>(null),[index,setIndex]=useState(0),zh=locale==='zh';
  useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const media=gsap.matchMedia();media.add('(prefers-reduced-motion: no-preference)',()=>{const trigger=ScrollTrigger.create({trigger:root.current?.closest('[data-scene]'),start:'top top',end:'bottom bottom',onUpdate:self=>setIndex(Math.min(1,Math.floor(self.progress*2)))});return()=>trigger.kill();});return()=>media.revert();},[]);
  const titles=zh?['一艘船，载着横贯南极的计划。','两艘小艇，成为22人的住处。']:['A ship for a continental crossing.','Two boats became shelter for twenty-two.'];
  const bodies=zh?['1914年，沙克尔顿希望把登陆队送上威德尔海岸，随后从陆上跨越南极。坚忍号最终没有抵岸，28人必须另找生路。','1916年4月，队伍已失去船、离开浮冰并抵达象岛。6人渡海求援，22人留守，等待并不意味着安全。']:['In 1914, Shackleton hoped to land a party beside the Weddell Sea and cross Antarctica on foot. Endurance never reached that landing. Twenty-eight people had to find another way home.','By April 1916, the ship was gone and the party had reached Elephant Island. Six would sail for help; twenty-two would wait. Shelter was not yet rescue.'];
  return <div ref={root} className="historical-montage home-context" data-active-asset={index?'shelter-study':'ship-study'}><div className="scene-copy"><p className="eyebrow">02 / {zh?'船与求生':'SHIP AND SURVIVAL'}</p><h2>{titles[index]}</h2><p>{bodies[index]}</p><p className="mono">{index?'APR–AUG 1916':'1914–1915'} / {zh?'原理与结构示意，非历史照片':'EXPLANATORY STUDY, NOT A PHOTOGRAPH'}</p></div><div className="archive-plate"><div className="montage-image"><EditorialDiagram kind={index?'shelter':'ship'} locale={locale}/></div><div className="montage-controls" aria-label={zh?'船与营地':'Ship and camp'}>{[0,1].map(i=><button key={i} aria-pressed={index===i} onClick={()=>setIndex(i)}>{i===0?(zh?'1 / 船舶':'1 / The ship'):(zh?'2 / 象岛营地':'2 / Island shelter')}</button>)}</div><Link prefetch={false} className="source-index-link" href={`/${locale}/archive/#${assets[index]?.id??'endurance-photo'}`}>{zh?'历史影像的原始档案、日期与来源':'Original photographic records, dates and sources'} ↗</Link></div></div>;
}
