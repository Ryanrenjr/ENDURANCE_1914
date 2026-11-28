'use client';
import './documentary.css';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useExpeditionStore } from '@/stores/expedition-store';
import { VisualAssetFrame } from './visual-asset';
import chaptersData from '../../../public/data/narrative/chapters.json';
import photosData from '../../../public/data/narrative/photographs.json';
import sources from '../../../public/data/narrative/sources.json';
import places from '../../../public/data/narrative/locations.json';
import type { NarrativeChapter, NarrativePhoto } from '@/types/narrative';
import type { Locale } from '@/types/expedition';
const DocumentaryMap = dynamic(() => import('./documentary-map'), { ssr: false, loading: () => <p>Geography / 地理空间</p> });
const chapters = chaptersData as NarrativeChapter[];
const photos = photosData as NarrativePhoto[];
function StoryProgress() {
  const progress = useExpeditionStore(s => s.progress);
  return <><div className="doc-reading-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div><output className="sr-only" aria-live="off" aria-label="Documentary reading progress">{Math.round(progress * 100)}%</output></>;
}
export function InteractiveDocumentary({ locale }: { locale: Locale }) {
  const root = useRef<HTMLElement>(null);
  const activeId = useExpeditionStore(s => s.chapterId);
  const active = chapters.find(c => c.id === activeId) ?? chapters[0];
  const [shared, setShared] = useState('');
  const [showSources, setShowSources] = useState(false);
  const [mapReset, setMapReset] = useState(0);
  const text = (zh: string, en: string) => locale === 'zh' ? zh : en;
  useEffect(() => {
    useExpeditionStore.getState().setMode('story');
    const sections = Array.from(root.current!.querySelectorAll<HTMLElement>('[data-documentary-chapter]'));
    let frame = 0;
    const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => {
      const line = innerHeight * .4; let index = 0;
      sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= line) index = i; });
      const rect = sections[index].getBoundingClientRect();
      useExpeditionStore.getState().setNarrativeChapter(chapters[index].id, (index + Math.max(0, Math.min(1, (line - rect.top) / rect.height))) / 8);
    }); };
    update(); window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update);
    gsap.registerPlugin(ScrollTrigger); const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        sections.forEach(section => {
          const picture = section.querySelector('.doc-photograph picture');
          if (picture) gsap.fromTo(picture, { scale: 1.01 }, { scale: 1.065, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } });
          const lead = section.querySelector('.doc-lead');
          if (lead) gsap.fromTo(lead, { y: 24 }, { y: 0, ease: 'none', scrollTrigger: { trigger: section, start: 'top 80%', end: 'top 15%', scrub: true } });
        });
      }, root); return () => context.revert();
    });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); media.revert(); };
  }, []);
  async function share() {
    const url = `${location.origin}/${locale}/story/#${active.id}`;
    try { await navigator.clipboard.writeText(url); setShared(text('章节链接已复制', 'Chapter link copied')); }
    catch { setShared(url); }
  }
  const place = places.features.find(p => p.properties.id === active.locationId)!;
  return <article ref={root} className="interactive-documentary" aria-label={text('冰封之路：八章交互纪录片', 'Endurance: an eight-chapter documentary')}>
    <div className="doc-atlas" inert={![2, 5, 7].includes(active.number)} aria-hidden={![2, 5, 7].includes(active.number)}><DocumentaryMap locale={locale} resetToken={mapReset} /></div>
    {active.number === 7 ? <p className="doc-map-disclaimer">{text('示意连线 · 非实际航迹 · 不用于距离测量', 'SCHEMATIC CONNECTION · NOT THE SAILED TRACK')}</p> : null}
    <div className="doc-controls"><nav aria-label={text('纪录片章节', 'Documentary chapters')}>{chapters.map(c => <a key={c.id} href={`#${c.id}`} aria-current={c.id === active.id ? 'step' : undefined} aria-label={`${String(c.number).padStart(2, '0')} ${c.title[locale]}`}><span>{String(c.number).padStart(2, '0')}</span><span className="doc-nav-title">{c.title[locale]}</span></a>)}</nav>
      <Link prefetch={false} className="doc-language" href={`/${locale === 'zh' ? 'en' : 'zh'}/story/#${active.id}`}>{text('EN', '中文')}</Link><button onClick={share}>{text('分享', 'Share')}</button><button onClick={() => setShowSources(v => !v)} aria-expanded={showSources} aria-controls="doc-source-panel">{text('来源', 'Sources')}</button><StoryProgress />
    </div>
    <div className="doc-current-event" aria-live="polite"><span>{active.dateLabel[locale]}</span><span>{place.properties.name[locale]}</span></div>
    {shared ? <p className="doc-share-status" role="status">{shared}<button aria-label={text('关闭分享提示', 'Close share message')} onClick={() => setShared('')}>×</button></p> : null}
    {showSources ? <aside id="doc-source-panel" className="doc-source-panel"><button onClick={() => setShowSources(false)}>{text('关闭来源', 'Close sources')}</button><h2>{text('本章依据', 'Chapter evidence')}</h2>{sources.filter(s => active.sourceIds.includes(s.id)).map(s => <p key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title} ↗</a></p>)}<p>{text('原创双语叙事。地点是现代地理参照，不是历史船位。', 'Original bilingual narration. Places are modern references, not historical ship fixes.')}</p></aside> : null}
    {chapters.map(c => {
      const photo = photos.find(p => p.id === c.photoId); const isMap = [2, 5, 7].includes(c.number);
      return <section key={c.id} id={c.id} data-documentary-chapter={c.number} className={`doc-chapter doc-chapter-${c.number} ${isMap ? 'doc-map-chapter' : 'doc-photo-chapter'}`} aria-labelledby={`${c.id}-title`}>
        <div className="doc-chapter-heading"><p className="doc-kicker">EARTH NOTES / {String(c.number).padStart(2, '0')} · {c.dateLabel[locale]}</p>{c.number === 1 ? <h1 id={`${c.id}-title`}>{c.title[locale]}</h1> : <h2 id={`${c.id}-title`}>{c.title[locale]}</h2>}<p className="doc-lead">{c.lead[locale]}</p>{c.number === 1 ? <p className="doc-duration">{text('28 人的归途 · 约 5–10 分钟 · 向下滚动', 'The return of twenty-eight people · about 5–10 minutes · scroll to begin')}</p> : null}</div>
        {photo ? <div className="doc-photograph"><VisualAssetFrame asset={photo} priority={c.number === 1} label={`${photo.date} / ${text('摄影与授权详情', 'Photograph and rights')}`} /></div> : null}
        <div className="doc-narration">{c.paragraphs[locale].map((p, i) => <p key={i}>{p}</p>)}</div>
        {c.number === 2 ? <details className="doc-science"><summary>{text('为什么船不航行，也会移动？', 'Why can a ship move without sailing?')}</summary><p>{text('船被海冰固定，风和海流带着冰移动。海冰不是陆地，也不同于从陆地冰川脱落的冰山。这里解释机制，不重建 1915 年冰况。', 'The hull is held by sea ice; wind and currents move the ice. Sea ice differs from land and icebergs calved from glaciers. This explains a mechanism, not the ice conditions of 1915.')}</p></details> : null}
        {c.number === 5 ? <div className="doc-human-scale"><strong>28</strong><div className="doc-party" aria-label={text('28 个符号代表队伍，并非人物肖像', '28 marks represent the party, not portraits')}>{Array.from({ length: 28 }, (_, i) => <i key={i} aria-hidden="true" />)}</div><p>{text('同一个群体，共同等待。人数示意。', 'One party, waiting together. A schematic count.')}</p></div> : null}
        {c.number === 7 ? <p className="doc-route-label">{text('示意连线 · 非实际航迹 · 不用于距离测量', 'SCHEMATIC CONNECTION · NOT THE SAILED TRACK · NOT A DISTANCE MEASUREMENT')}</p> : null}
        {isMap ? <div className="doc-place-buttons"><button onClick={() => { useExpeditionStore.getState().setNarrativeChapter(c.id, (c.number - 1) / 8); setMapReset(v => v + 1); }}>{text('回到本章区域', 'Reset chapter view')}</button><p>{text('现代地理与地名参照，非历史船位或海冰观测。可拖动地图。', 'Modern geography and place references, not historical ship fixes or sea ice. Drag the map to explore.')}</p></div> : null}
        {c.number === 8 ? <div className="doc-ending"><p className="doc-kicker">05 MARCH 2022 / ENDURANCE22</p><div className="doc-depth"><strong>3,008</strong><span>{text('米，沉船发现深度', 'metres below the surface')}</span></div><p>{text('深度为官方报告数值。图形为尺度示意，非海底实景。', 'Officially reported depth. Scale illustration, not an underwater scene.')}</p><h2>{text('一艘船沉没，28 人归来。', 'The ship was lost. Twenty-eight people returned.')}</h2><div className="doc-end-links"><Link prefetch={false} href={`/${locale}/explore/`}>{text('继续探索地图', 'Explore the geography')} ↗</Link><Link prefetch={false} href={`/${locale}/about/`}>{text('了解项目与方法', 'About the project')} ↗</Link><a href="#into-the-unknown">{text('重看故事', 'Replay the story')} ↑</a></div></div> : null}
        <a className="doc-next" href={c.number < 8 ? `#${chapters[c.number].id}` : '#into-the-unknown'}>{c.number < 8 ? `${String(c.number + 1).padStart(2, '0')} / ${chapters[c.number].title[locale]} ↓` : text('返回开场 ↑', 'Return to the opening ↑')}</a>
      </section>;
    })}
    <section className="doc-colophon"><h2>{text('故事与证据', 'Story and evidence')}</h2><p>{text('公众纪录片与独立科研路线并行。此处使用历史事件、真实摄影和现代地理，不公开未经核验的科研坐标。', 'Public documentary and independent research proceed in parallel. Historical events, real photographs and modern geography tell this story; unverified research coordinates are not published.')}</p>{sources.map(s => <a key={s.id} href={s.url} target="_blank" rel="noreferrer">{s.title} ↗</a>)}</section>
  </article>;
}
