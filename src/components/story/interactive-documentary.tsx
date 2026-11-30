'use client';
import './documentary.css';
import './editorial.css';
import '../experience/experience.css';
import './narrative.css';
import './release.css';
import { EnvironmentPhotograph } from './environment-photograph';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useExpeditionStore } from '@/stores/expedition-store';
import { EditorialDiagram } from './editorial-diagram';
import { useScene } from '@/components/experience/use-scene';
import { MapLoading } from '@/components/map/map-loading';
import { GlobeJourney } from '@/components/experience/globe-journey';
import { IceLaboratory } from '@/components/experience/ice-laboratory';
import { Voyage } from '@/components/experience/voyage';
import { Descent } from '@/components/experience/descent';
import chaptersData from '../../../public/data/narrative/chapters.json';
import sources from '../../../public/data/narrative/sources.json';
import { eventById, eventForHash } from '@/engines/narrative-timeline';
import { navigateStoryEvent, narrativeOffset } from '@/lib/narrative-navigation';
import { NarrativeStatusBar } from './narrative-status-bar';
import { ExpeditionOverview } from './expedition-overview';
import { PartyStatus } from './party-status';
import type { NarrativeEvent } from '@/types/narrative-event';
import type { NarrativeChapter } from '@/types/narrative';
import type { Locale } from '@/types/expedition';
const DocumentaryMap = dynamic(() => import('./documentary-map'), { ssr: false, loading: () => <p>Geography / 地理空间</p> });
const chapters = chaptersData as NarrativeChapter[];
function EventBeat({ event, locale }: { event: NarrativeEvent; locale: Locale }) {
  return <div id={event.anchorId} data-event-id={event.id} className="historical-beat editorial-event">
    <p className="event-date">{event.historicalDateOrRange.label[locale]} / {event.locationLabel[locale]}</p><h3>{event.title[locale]}</h3>
    {['island-relocation','rescue'].includes(event.id) ? <p className="event-summary">{event.summary[locale]}</p> : null}
    {event.id === 'rescue' ? <PartyStatus group={event.groupState} locale={locale} /> : null}
  </div>;
}
function ChapterMap({locale}:{locale:Locale}) {
  const {ref,near}=useScene();
  return <div ref={ref} className="editorial-map" aria-label={locale==='zh'?'本章现代地理参照':'Modern geographic context for this chapter'}>{near ? <DocumentaryMap locale={locale} resetToken={0}/> : <MapLoading/>}</div>;
}
function ChapterVisual({chapter,locale}:{chapter:NarrativeChapter;locale:Locale}) {
  const kind=chapter.visual;
  if(kind==='overview')return <EditorialDiagram kind="ship" locale={locale}/>;
  if(kind==='ice')return <div className="doc-photograph"><EnvironmentPhotograph id="modern-pack-ice" locale={locale}/></div>;
  if(kind==='island')return <div className="doc-photograph"><EnvironmentPhotograph id="modern-elephant" locale={locale}/></div>;
  if(kind==='crossing')return <div className="doc-photograph"><EnvironmentPhotograph id="modern-stromness" locale={locale}/></div>;
  if(kind==='rescue')return <EditorialDiagram kind="shelter" locale={locale}/>;
  if(kind==='globe')return <EditorialDiagram kind="ship" locale={locale}/>;
  if(kind==='voyage')return <div className="doc-photograph"><EnvironmentPhotograph id="modern-southern-ocean" locale={locale}/></div>;
  return <EditorialDiagram kind={kind as 'drift'|'pressure'|'hauling'|'provisions'|'lifeboats'} locale={locale}/>;
}
const insertedEvents:Record<string,Record<number,string[]>>={southbound:{2:['departure']},'survival-on-ice':{1:['sinking'],2:['second-march']},'patience-camp':{3:['floe-break']},'elephant-island':{1:['island-relocation']},'the-impossible-voyage':{6:['south-georgia-landfall']},'the-waiting-party':{7:['rescue']}};
export function InteractiveDocumentary({ locale }: { locale: Locale }) {
  const root = useRef<HTMLElement>(null);
  const activeId = useExpeditionStore(s => s.activeChapterId);
  const eventId = useExpeditionStore(s => s.activeEventId);
  const currentEvent = eventById(eventId)!;
  const active = chapters.find(c => c.id === activeId) ?? chapters[0];
  const [shared, setShared] = useState('');
  const [showSources, setShowSources] = useState(false);
  const text = (zh: string, en: string) => locale === 'zh' ? zh : en;
  useEffect(() => {
    useExpeditionStore.getState().setMode('story');
    const sections = Array.from(root.current!.querySelectorAll<HTMLElement>('[data-documentary-chapter]'));
    const markers = Array.from(root.current!.querySelectorAll<HTMLElement>('[data-event-id]'));
    let frame = 0;
    const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => {
      const line = Math.min(innerHeight - 40, narrativeOffset() + 36); let selected = markers[0];
      markers.forEach(marker => { if (marker.getBoundingClientRect().top <= line) selected = marker; });
      const store = useExpeditionStore.getState();
      if (store.activeEventId !== selected.dataset.eventId) store.selectNarrativeEvent(selected.dataset.eventId!, 'story');
      if (eventById(selected.dataset.eventId!)?.era === 'epilogue') { store.setReadingProgress(1, 1); return; }
      const index = Math.max(0, chapters.findIndex(c => c.id === useExpeditionStore.getState().activeChapterId));
      const rect = sections[index].getBoundingClientRect();
      const local = Math.max(0, Math.min(1, (line - rect.top) / rect.height));
      store.setReadingProgress(local, (index + local) / chapters.length);
    }); };
    const restore = () => { const e = eventForHash(location.hash); if (e) navigateStoryEvent(e.id, false, document.getElementById(location.hash.slice(1)) ? location.hash.slice(1) : undefined); update(); };
    const initial = requestAnimationFrame(() => requestAnimationFrame(restore));
    // Self-hosted font swap can move a deep-linked target after the first layout.
    // Re-align once after fonts settle, unless the reader has already taken control.
    let mounted = true, interacted = false;
    const initialHash = location.hash;
    const takeControl = () => { interacted = true; };
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    inputs.forEach(name => window.addEventListener(name, takeControl, { passive: true, once: true }));
    void document.fonts.ready.then(() => { if (mounted && !interacted && location.hash === initialHash) restore(); });
    window.addEventListener('hashchange', restore); window.addEventListener('popstate', restore);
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
    const refresh = () => { ScrollTrigger.refresh(); update(); }; root.current?.addEventListener('toggle', refresh, true);
    const element = root.current;
    return () => { mounted = false; inputs.forEach(name => window.removeEventListener(name, takeControl)); cancelAnimationFrame(initial); cancelAnimationFrame(frame); window.removeEventListener('hashchange', restore); window.removeEventListener('popstate', restore); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); element?.removeEventListener('toggle', refresh, true); media.revert(); };
  }, []);
  async function share() {
    const url = `${location.origin}/${locale}/story/#${currentEvent.anchorId}`;
    try { await navigator.clipboard.writeText(url); setShared(text('章节链接已复制', 'Chapter link copied')); }
    catch { setShared(url); }
  }
  return <article ref={root} className="interactive-documentary editorial-documentary" aria-label={text('冰封之路：十二章交互纪录片与独立尾声', 'Endurance: twelve chapters and a separate epilogue')}>
    <NarrativeStatusBar locale={locale} onShare={share} onSources={() => setShowSources(v => !v)} />
    {shared ? <p className="doc-share-status" role="status">{shared}<button aria-label={text('关闭分享提示', 'Close share message')} onClick={() => setShared('')}>×</button></p> : null}
    {showSources ? <aside id="doc-source-panel" className="doc-source-panel"><button onClick={() => setShowSources(false)}>{text('关闭来源', 'Close sources')}</button><h2>{text('当前事件与本章依据', 'Event and chapter evidence')}</h2><p>{currentEvent.evidenceNote[locale]}</p>{(currentEvent.era==='expedition'?active.sourceLocators:[]).map((ref,i)=><p key={i}><a href={sources.find(s=>s.id===ref.sourceId)?.url} target="_blank" rel="noreferrer">{sources.find(s=>s.id===ref.sourceId)?.title} ↗</a><br/>{ref.locator}</p>)}{sources.filter(s=>currentEvent.era==='epilogue'&&currentEvent.sourceIds.includes(s.id)).map(s=><p key={s.id}><a href={s.url}>{s.title} ↗</a></p>)}{(currentEvent.era==='expedition'?active.archivePhotoIds:[]).map(id=><p key={id}><Link prefetch={false} href={`/${locale}/archive/#${id}`}>{text('相关历史影像的日期、馆藏与版权', 'Related photograph: date, collection and rights')} ↗</Link></p>)}<p>{text('原创双语叙事；阅读过的段落及未解决差异有单独记录。地点为现代参照，不是历史船位。图示不代表历史摄影、实测地形或物理模型。现代地点间距离不等于实际航程或步行里程。未取得Lansing全文，没有逐章改写该书。', 'Original bilingual narration; consulted passages and unresolved differences are recorded separately. Places are modern references, not ship fixes. Illustrations are not historical photographs, surveyed terrain or physical models. Modern place-to-place distances are not sailed or walked distances. Lansing was not accessed in full or adapted chapter by chapter.')}</p></aside> : null}
    {chapters.map(c => {
      const event = eventById(c.eventId)!;
      return <section key={c.id} id={c.id} data-documentary-chapter={c.number} data-event-id={event.id} className={`doc-chapter doc-chapter-${c.number} editorial-chapter visual-${c.visual}`} aria-labelledby={`${c.id}-title`}>
        {event.anchorId!==c.id ? <span id={event.anchorId} data-event-id={event.id} className="editorial-anchor" aria-hidden="true"/> : null}
        {c.number === 1 ? <ExpeditionOverview locale={locale} /> : <div className="doc-chapter-heading"><p className="doc-kicker">{String(c.number).padStart(2, '0')} / {c.dateLabel[locale]}</p><h2 id={`${c.id}-title`}>{c.title[locale]}</h2><p className="doc-lead">{c.lead[locale]}</p></div>}
        <div className="primary-beat">{['abandon','landfall','caird','crossing'].includes(event.id)?<PartyStatus group={event.groupState} locale={locale}/>:null}</div>
        <div className="editorial-layout"><div className="doc-narration editorial-narration">{c.paragraphs[locale].map((p,i)=><div key={i}>{(insertedEvents[c.id]?.[i]??[]).map(id=><EventBeat key={id} event={eventById(id)!} locale={locale}/>)}<p>{p}</p></div>)}</div>{c.number!==1?<div className="editorial-visual"><ChapterVisual chapter={c} locale={locale}/></div>:null}</div>
        {c.visual==='globe'?<GlobeJourney locale={locale} title={text('向南，进入威德尔海','South, into the Weddell Sea')} lead={text('从有人居住的南乔治亚岛，驶向尚未抵达的大陆登陆区。','From inhabited South Georgia towards a continental landing they had not yet reached.')}/>:null}
        {c.visual==='ice'?<IceLaboratory locale={locale}/>:null}
        {['drift','lifeboats'].includes(c.visual)?<ChapterMap locale={locale}/>:null}
        {c.visual==='voyage'?<><Voyage locale={locale} environment={false}/><p className="doc-route-label">{text('两岛示意连接 · 非实际航迹','SCHEMATIC CONNECTION · NOT THE SAILED TRACK')}</p></>:null}
        {c.visual==='rescue'?<EditorialDiagram kind="rescue" locale={locale}/>:null}
        <p className="editorial-geography"><strong>{c.geography.question[locale]}</strong>{c.geography.answer[locale]}</p>
        <details className="doc-reading"><summary>{text('深入阅读 · 背景、史料差异与画面说明','Read further · context, source differences and visual evidence')}</summary><div className="doc-narration">{c.visual==='voyage'?<EditorialDiagram kind="caird" locale={locale}/>:c.visual==='crossing'?<EditorialDiagram kind="crossing" locale={locale}/>:null}{c.details[locale].map((p,i)=><p key={i}>{p}</p>)}</div></details>
        <p className="chapter-cause">{c.transition[locale]}</p>
        {c.number===chapters.length?<div className="doc-ending"><p className="doc-kicker">30 AUGUST 1916 / ALL 28 SURVIVED</p><h2>{text('一艘船沉没，28人归来。','The ship was lost. Twenty-eight people returned.')}</h2><div className="doc-end-links"><Link prefetch={false} href={`/${locale}/explore/#rescue`}>{text('继续探索地图','Explore the geography')} ↗</Link><Link prefetch={false} href={`/${locale}/about/`}>{text('了解项目与方法','About the project')} ↗</Link><a href="#into-the-unknown">{text('重看故事','Replay the story')} ↑</a></div></div>:null}
        <a className="doc-next" href={c.number<chapters.length?`#${chapters[c.number].id}`:'#epilogue'}>{c.number<chapters.length?`${String(c.number+1).padStart(2,'0')} / ${chapters[c.number].title[locale]} ↓`:text('独立尾声 / 2022 ↓','SEPARATE EPILOGUE / 2022 ↓')}</a>
      </section>;
    })}
    <section id="epilogue" className="doc-epilogue" data-event-id="rediscovery" aria-labelledby="epilogue-title"><p className="doc-kicker">{text('独立尾声 · 从1916年跨越至2022年', 'SEPARATE EPILOGUE · FROM 1916 TO 2022')}</p><h2 id="epilogue-title">{text('人已归来。船仍在深处。', 'The people returned. The ship remained.')}</h2><p className="epilogue-editorial">{text('2022年3月5日，Endurance22找到坚忍号沉船；3月9日发布发现公告。搜索利用历史记录限定区域，再以水下设备寻找和记录。沉船位于3,008米深处。','Endurance22 located the wreck on 5 March 2022 and announced the discovery on 9 March. Historical records helped define the search area; underwater equipment located and documented the ship. The reported depth is 3,008 metres.')}</p><Descent locale={locale}/></section>
    <section className="doc-colophon"><h2>{text('故事与证据', 'Story and evidence')}</h2><p>{text('本片受Alfred Lansing《熬：极地求生700天》启发。中英文文案独立撰写，历史依据可通过各章来源继续查读。','Inspired by Alfred Lansing’s Endurance. The bilingual account is independently written; chapter sources lead to the historical evidence.')}</p>{sources.map(s=><a key={s.id} href={s.url} target="_blank" rel="noreferrer">{s.title} ↗</a>)}</section>
  </article>;
}
