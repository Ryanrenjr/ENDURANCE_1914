'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { MapLoading, MapModuleFailure } from './map-loading';
import { useExpeditionStore } from '@/stores/expedition-store';
import { eventById, eventForHash, narrativeEvents, expeditionEvents, historicalPosition, phaseLabels } from '@/engines/narrative-timeline';
import { HistoricalTimeline } from '@/components/timeline/historical-timeline';
import { PartyStatus } from '@/components/story/party-status';
import locations from '../../../public/data/narrative/locations.json';
import sources from '../../../public/data/narrative/sources.json';
import type { Locale, ProjectionCode } from '@/types/expedition';
import '../experience/experience.css';
import '../story/narrative.css';
import '../story/release.css';
const NarrativeMap = dynamic(() => import('./narrative-map').catch(()=>({default:MapModuleFailure})), { ssr: false, loading: MapLoading });
export function PublicExplorer({ locale }: { locale: Locale }) {
  const eventId = useExpeditionStore(s => s.activeEventId), projection = useExpeditionStore(s => s.projection), grid = useExpeditionStore(s => s.layers.graticule);
  const [playing, setPlaying] = useState(false), [context, setContext] = useState<'event' | 'actual' | 'plan' | 'world'>('event');
  const event = eventById(eventId)!, zh = locale === 'zh';
  const place = locations.features.find(p => p.properties.id === event.locationId)!;
  function select(id: string, push = true) {
    const e = eventById(id); if (!e) return;
    const store = useExpeditionStore.getState(); store.selectNarrativeEvent(e.id, 'explore');
    if (e.activeMapRegion.global) store.setProjection('EPSG:3857');
    else if (store.projection === 'EPSG:3857' && context === 'event') store.setProjection('EPSG:3031');
    if (push && location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
    setContext('event');
  }
  useEffect(() => {
    const store = useExpeditionStore.getState(); store.setMode('explore');
    const restore = () => { setPlaying(false); const e = eventForHash(location.hash) ?? narrativeEvents[0]; const s = useExpeditionStore.getState(); s.selectNarrativeEvent(e.id, 'explore'); s.setProjection(e.activeMapRegion.global ? 'EPSG:3857' : 'EPSG:3031'); setContext('event'); };
    restore(); window.addEventListener('hashchange', restore); window.addEventListener('popstate', restore);
    return () => { window.removeEventListener('hashchange', restore); window.removeEventListener('popstate', restore); };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const i = expeditionEvents.findIndex(e => e.id === useExpeditionStore.getState().activeEventId);
      if (i >= expeditionEvents.length - 1 || i < 0) { setPlaying(false); return; }
      const e = expeditionEvents[i + 1], store = useExpeditionStore.getState(); store.selectNarrativeEvent(e.id, 'explore'); store.setProjection(e.activeMapRegion.global ? 'EPSG:3857' : 'EPSG:3031');
      history.replaceState(null, '', `#${e.id}`);
    }, 2600);
    const visibility = () => { if (document.hidden) setPlaying(false); }; document.addEventListener('visibilitychange', visibility);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', visibility); };
  }, [playing]);
  function selectPlace(id: string) {
    setPlaying(false);
    const target = ({ plymouth: 'expedition-start', 'buenos-aires': 'expedition-start', grytviken: 'departure', 'weddell-sea': 'beset', 'elephant-island': 'landfall', 'south-georgia': 'south-georgia-landfall', stromness: 'crossing' } as Record<string, string>)[id];
    if (target) select(target); else { setContext('plan'); useExpeditionStore.getState().setProjection('EPSG:3031'); }
  }
  const world = context === 'world', plan = context === 'plan', overview = context === 'actual';
  const center = world ? [-25, -10] : plan ? [0, -90] : overview ? [-42, -67] : event.activeMapRegion.center;
  const zoom = world ? 1.3 : plan ? 1.9 : overview ? 2.5 : projection === 'EPSG:3857' && !event.activeMapRegion.global ? 3 : event.activeMapRegion.zoom;
  const chronological = historicalPosition(event), dayPosition = chronological ? Math.round(chronological.start * 753) : 753;
  return <div className="public-explorer narrative-explorer" id="polar-map" data-active-event={event.id} data-phase={event.expeditionPhase}>
    <div className="explorer-introduction"><p className="doc-kicker">ENDURANCE / 1914—1916</p><h1>{zh ? '一次远征，如何成为归途' : 'A crossing became a journey home'}</h1></div>
    <div className="explorer-timeline"><HistoricalTimeline locale={locale} activeId={eventId} onSelect={id => { setPlaying(false); select(id); }} /><div className="explorer-play"><button onClick={() => { if (!playing && (event.era === 'epilogue' || event.id === 'rescue')) select('expedition-start'); setContext('event'); setPlaying(v => !v); }} aria-pressed={playing}>{playing ? (zh ? '暂停' : 'Pause') : (zh ? '播放事件' : 'Play events')}</button><label htmlFor="event-time">{zh ? '历史日期定位（按真实日历）' : 'Historical calendar position'}</label><input id="event-time" type="range" min="0" max="753" step="1" value={dayPosition} disabled={event.era === 'epilogue'} onChange={e => { setPlaying(false); const target = Number(e.target.value) / 753; const nearest = expeditionEvents.reduce((a, b) => Math.abs(historicalPosition(a)!.start - target) < Math.abs(historicalPosition(b)!.start - target) ? a : b); select(nearest.id); }} /></div><p className="playback-note">{zh ? '播放逐个停留在关键事件，不模拟匀速历史时间；2022年尾声单独选择。日期范围用条带表示。' : 'Playback visits events with equal reading pauses, not equal historical time. Select the 2022 epilogue separately. Bands indicate date ranges.'}</p></div>
    <div className="explorer-map"><NarrativeMap locale={locale} bottomInset={220} center={center} zoom={zoom} projection={projection} contextMode={world ? 'world' : plan ? 'plan' : overview ? 'actual' : event.activeMapRegion.global ? 'world' : 'event'} graticule={grid} selectedPlace={event.locationId} onSelectPlace={selectPlace} routeProgress={overview || ['caird', 'south-georgia-landfall', 'crossing', 'rescue'].includes(event.id) ? 1 : 0} />
      <div className="map-mode-buttons">{(['actual', 'plan', 'world', 'event'] as const).map(mode => <button key={mode} aria-pressed={context === mode} onClick={() => { setPlaying(false); setContext(mode); useExpeditionStore.getState().setProjection(mode === 'world' || (mode === 'event' && event.activeMapRegion.global) ? 'EPSG:3857' : 'EPSG:3031'); }}>{mode === 'actual' ? (zh ? '远征总览' : 'Expedition overview') : mode === 'plan' ? (zh ? '原定计划' : 'Original plan') : mode === 'world' ? (zh ? '全球背景' : 'World context') : (zh ? '当前区域' : 'Current region')}</button>)}</div>
      <p className="explorer-legend">{plan ? (zh ? '白色虚线：未实施的横贯计划' : 'White dashes: unfulfilled crossing concept') : (zh ? '灰：南行地理关系 · 金：两岛示意连接' : 'Grey: approach context · Gold: island connection')}<br />{zh ? '● 现代地名参照 · 非历史船位。冰漂、冰营、救生艇与救援段不绘制未经核实的路线。' : '● Modern place references, not ship fixes. Ice drift, ice camps, lifeboat and rescue tracks are left undrawn.'}</p></div>
    <aside className="explorer-story" aria-live="polite"><p className="doc-kicker">{event.historicalDateOrRange.label[locale]}</p><h2>{event.title[locale]}</h2><p>{event.summary[locale]}</p><p className="expedition-phase" data-phase={event.expeditionPhase}>{phaseLabels[event.expeditionPhase][locale]}</p><p className="explorer-place">{event.locationLabel[locale]}</p><p><strong>{zh ? '目标：' : 'Objective: '}</strong>{event.currentObjective[locale]}</p><PartyStatus group={event.groupState} locale={locale} /><Link prefetch={false} href={`/${locale}/story/#${event.anchorId}`}>{zh ? '走入这一章' : 'Enter this chapter'} ↗</Link><details><summary>{zh ? '事件、日期与地点来源' : 'Event, date and place sources'}</summary><p>{event.evidenceNote[locale]}</p>{sources.filter(s => event.sourceIds.includes(s.id)).map(s => <a key={s.id} href={s.url}>{s.title} ↗</a>)}<a href={place.properties.source}>Wikidata / CC0 ↗</a><p>{zh ? '照片拍摄日期独立于事件日期。示意线不是航迹，不用于航程测量。' : 'Photograph dates are separate from event dates. Schematic lines are not tracks or distance measurements.'}</p></details></aside>
    <div className="explorer-places" aria-label={zh ? '选择地点' : 'Select a place'}>{locations.features.filter(p => p.properties.id !== 'buenos-aires').map(p => <button key={p.properties.id} onClick={() => selectPlace(p.properties.id)}>{p.properties.name[locale]}</button>)}<details><summary>{zh ? '地图选项' : 'Map options'}</summary><label>{zh ? '地图投影' : 'Projection'}<select value={projection} onChange={e => useExpeditionStore.getState().setProjection(e.target.value as ProjectionCode)}><option value="EPSG:3031">{zh ? '南极视角' : 'South polar'}</option><option value="EPSG:3857">{zh ? '世界平面参照' : 'World context'}</option></select></label><label><input type="checkbox" checked={grid} onChange={() => useExpeditionStore.getState().toggleGraticule()} />{zh ? '经纬网' : 'Graticule'}</label><p>{projection === 'EPSG:3031' ? 'EPSG:3031 / SOUTH POLAR' : 'EPSG:3857 / LIMITED POLAR COVERAGE'} · Natural Earth / modern relief 1:50m</p></details></div>
  </div>;
}
