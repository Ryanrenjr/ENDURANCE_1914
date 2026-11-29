'use client';
import './documentary.css';
import '../experience/experience.css';
import './narrative.css';
import './release.css';
import { assetCopy } from '@/lib/asset-copy';
import { EnvironmentPhotograph } from './environment-photograph';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useExpeditionStore } from '@/stores/expedition-store';
import { VisualAssetFrame } from './visual-asset';
import { GlobeJourney } from '@/components/experience/globe-journey';
import { IceLaboratory } from '@/components/experience/ice-laboratory';
import { Voyage } from '@/components/experience/voyage';
import { Descent } from '@/components/experience/descent';
import chaptersData from '../../../public/data/narrative/chapters.json';
import photosData from '../../../public/data/narrative/photographs.json';
import sources from '../../../public/data/narrative/sources.json';
import { eventById, eventForHash, narrativeEvents } from '@/engines/narrative-timeline';
import { navigateStoryEvent, narrativeOffset } from '@/lib/narrative-navigation';
import { NarrativeStatusBar } from './narrative-status-bar';
import { ExpeditionOverview } from './expedition-overview';
import { PartyStatus } from './party-status';
import type { NarrativeEvent } from '@/types/narrative-event';
import type { NarrativeChapter, NarrativePhoto } from '@/types/narrative';
import type { Locale } from '@/types/expedition';
const DocumentaryMap = dynamic(() => import('./documentary-map'), { ssr: false, loading: () => <p>Geography / 地理空间</p> });
const chapters = chaptersData as NarrativeChapter[];
const photos = photosData as NarrativePhoto[];
function EventBeat({ event, locale, primary = false }: { event: NarrativeEvent; locale: Locale; primary?: boolean }) {
  return <div id={primary ? undefined : event.anchorId} data-event-id={primary ? undefined : event.id} className={`historical-beat ${primary ? 'primary-beat' : ''}`}>
    <p className="event-date">{event.historicalDateOrRange.label[locale]} / {event.locationLabel[locale]}</p>
    {!primary ? <h3>{event.title[locale]}</h3> : null}<p className="event-summary">{event.summary[locale]}</p>{['abandon','landfall','caird','south-georgia-landfall','crossing','rescue'].includes(event.id) ? <PartyStatus group={event.groupState} locale={locale} /> : null}
  </div>;
}
export function InteractiveDocumentary({ locale }: { locale: Locale }) {
  const root = useRef<HTMLElement>(null);
  const activeId = useExpeditionStore(s => s.activeChapterId);
  const eventId = useExpeditionStore(s => s.activeEventId);
  const currentEvent = eventById(eventId)!;
  const active = chapters.find(c => c.id === activeId) ?? chapters[0];
  const [shared, setShared] = useState('');
  const [showSources, setShowSources] = useState(false);
  const [mapReset, setMapReset] = useState(0);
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
      const index = Math.max(0, chapters.findIndex(c => c.id === useExpeditionStore.getState().activeChapterId));
      const rect = sections[index].getBoundingClientRect();
      const local = Math.max(0, Math.min(1, (line - rect.top) / rect.height));
      store.setReadingProgress(local, (index + local) / 8);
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
  return <article ref={root} className="interactive-documentary" aria-label={text('冰封之路：八章交互纪录片', 'Endurance: an eight-chapter documentary')}>
    <div className="doc-atlas" inert={![2, 5].includes(active.number)} aria-hidden={![2, 5].includes(active.number)}><DocumentaryMap locale={locale} resetToken={mapReset} /></div>
    {active.number === 7 ? <p className="doc-map-disclaimer">{text('示意连线 · 非实际航迹 · 不用于距离测量', 'SCHEMATIC CONNECTION · NOT THE SAILED TRACK')}</p> : null}
    <NarrativeStatusBar locale={locale} onShare={share} onSources={() => setShowSources(v => !v)} />
    {shared ? <p className="doc-share-status" role="status">{shared}<button aria-label={text('关闭分享提示', 'Close share message')} onClick={() => setShared('')}>×</button></p> : null}
    {showSources ? <aside id="doc-source-panel" className="doc-source-panel"><button onClick={() => setShowSources(false)}>{text('关闭来源', 'Close sources')}</button><h2>{text('当前事件与本章依据', 'Event and chapter evidence')}</h2><p>{currentEvent.evidenceNote[locale]}</p>{sources.filter(s => [...active.sourceIds, ...currentEvent.sourceIds].includes(s.id)).map(s => <p key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title} ↗</a></p>)}<p>{text('原创双语叙事。地点是现代地理参照，不是历史船位。', 'Original bilingual narration. Places are modern references, not historical ship fixes.')}</p></aside> : null}
    {chapters.map(c => {
      const event = eventById(c.eventId)!; const extra = narrativeEvents.filter(e => e.chapterId === c.id && e.id !== c.eventId && e.era === 'expedition'); const foundPhoto = photos.find(p => p.id === c.photoId); const photo = foundPhoto ? assetCopy(foundPhoto, locale) : undefined; const isMap = [2, 5, 7].includes(c.number);
      return <section key={c.id} id={c.id} data-documentary-chapter={c.number} data-event-id={event.id} className={`doc-chapter doc-chapter-${c.number} ${isMap ? 'doc-map-chapter' : 'doc-photo-chapter'}`} aria-labelledby={`${c.id}-title`}>
        {c.number === 1 ? <ExpeditionOverview locale={locale} /> : <div className="doc-chapter-heading"><p className="doc-kicker">EARTH NOTES / {String(c.number).padStart(2, '0')} · {event.historicalDateOrRange.label[locale]}</p><h2 id={`${c.id}-title`}>{c.title[locale]}</h2><p className="doc-lead">{c.lead[locale]}</p></div>}
        {c.number !== 1 ? <EventBeat event={event} locale={locale} primary /> : null}
        {c.number === 1 ? <><EventBeat event={extra[0]} locale={locale} /><GlobeJourney locale={locale} title={text('向南，进入威德尔海', 'South, into the Weddell Sea')} lead={text('从南乔治亚岛出发，他们希望抵达南极大陆的威德尔海岸。', 'Leaving South Georgia, they aimed for a landing on Antarctica’s Weddell Sea coast.')} /></> : null}
        {c.number === 2 ? <><EnvironmentPhotograph id="modern-pack-ice" locale={locale} /><IceLaboratory locale={locale} /></> : null}
        {c.number === 7 ? <Voyage locale={locale} /> : null}
        {photo ? <div className="doc-photograph"><p className="photo-time-note">{text('照片拍摄时间：', 'Photograph date: ')}{photo.date}</p><VisualAssetFrame locale={locale} asset={photo} label={`${photo.date} / ${text('摄影与授权详情', 'Photograph and rights')}`} /></div> : null}
        {c.number === 6 ? <EnvironmentPhotograph id="modern-elephant" locale={locale} /> : null}
        <details className="doc-reading"><summary>{text('阅读历史 · 完整叙事与影像背景', 'Read the history · full narration and image context')}</summary><div className="doc-narration">{c.paragraphs[locale].map((p, i) => <p key={i}>{p}</p>)}</div></details>
        {c.number === 2 ? <details className="doc-science"><summary>{text('为什么船不航行，也会移动？', 'Why can a ship move without sailing?')}</summary><p>{text('船被海冰固定，风和海流带着冰移动。海冰不是陆地，也不同于从陆地冰川脱落的冰山。这里解释机制，不重建 1915 年冰况。', 'The hull is held by sea ice; wind and currents move the ice. Sea ice differs from land and icebergs calved from glaciers. This explains a mechanism, not the ice conditions of 1915.')}</p></details> : null}
        {c.number === 7 ? <p className="doc-route-label">{text('示意连线 · 非实际航迹 · 不用于距离测量', 'SCHEMATIC CONNECTION · NOT THE SAILED TRACK · NOT A DISTANCE MEASUREMENT')}</p> : null}
        {isMap ? <div className="doc-place-buttons"><button onClick={() => { setMapReset(v => v + 1); }}>{text('回到本章区域', 'Reset chapter view')}</button><p>{text('现代地理与地名参照，非历史船位或海冰观测。可拖动地图。', 'Modern geography and place references, not historical ship fixes or sea ice. Drag the map to explore.')}</p></div> : null}
        {c.number !== 1 ? extra.map(e => <div key={e.id}><EventBeat event={e} locale={locale} />{e.id === 'south-georgia-landfall' ? <EnvironmentPhotograph id="modern-south-georgia" locale={locale} /> : null}</div>) : null}
        <p className="chapter-cause"><strong>{text('为什么继续？', 'What happens next?')}</strong> {eventById(extra.at(-1)?.id ?? c.eventId)!.nextCause[locale]}</p>
        {c.number === 8 ? <><div className="doc-ending"><p className="doc-kicker">30 AUGUST 1916 / ALL 28 SURVIVED</p><h2>{text('一艘船沉没，28 人归来。', 'The ship was lost. Twenty-eight people returned.')}</h2><div className="doc-end-links"><Link prefetch={false} href={`/${locale}/explore/#${currentEvent.id}`}>{text('继续探索地图', 'Explore the geography')} ↗</Link><Link prefetch={false} href={`/${locale}/about/`}>{text('了解项目与方法', 'About the project')} ↗</Link><a href="#into-the-unknown">{text('重看故事', 'Replay the story')} ↑</a></div></div></> : null}
        <a className="doc-next" href={c.number < 8 ? `#${chapters[c.number].id}` : '#into-the-unknown'}>{c.number < 8 ? `${String(c.number + 1).padStart(2, '0')} / ${chapters[c.number].title[locale]} ↓` : text('返回开场 ↑', 'Return to the opening ↑')}</a>
      </section>;
    })}
    <section id="epilogue" className="doc-epilogue" data-event-id="rediscovery" aria-labelledby="epilogue-title"><p className="doc-kicker">{text('独立尾声 · 从1916年跨越至2022年', 'SEPARATE EPILOGUE · FROM 1916 TO 2022')}</p><h2 id="epilogue-title">{text('人已归来。船仍在深处。', 'The people returned. The ship remained.')}</h2><EventBeat event={eventById('rediscovery')!} locale={locale} primary /><Descent locale={locale} /></section>
    <section className="doc-colophon"><h2>{text('故事与证据', 'Story and evidence')}</h2><p>{text('公众纪录片与独立科研路线并行。此处使用历史事件、真实摄影和现代地理，不公开未经核验的科研坐标。', 'Public documentary and independent research proceed in parallel. Historical events, real photographs and modern geography tell this story; unverified research coordinates are not published.')}</p>{sources.map(s => <a key={s.id} href={s.url} target="_blank" rel="noreferrer">{s.title} ↗</a>)}</section>
  </article>;
}
