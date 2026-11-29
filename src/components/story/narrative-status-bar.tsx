'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import chapters from '../../../public/data/narrative/chapters.json';
import { useExpeditionStore } from '@/stores/expedition-store';
import { eventById, phaseLabels } from '@/engines/narrative-timeline';
import { navigateStoryEvent } from '@/lib/narrative-navigation';
import { HistoricalTimeline } from '@/components/timeline/historical-timeline';
import { PartyStatus } from './party-status';
import type { Locale } from '@/types/expedition';
export function NarrativeStatusBar({ locale, onSources, onShare }: { locale: Locale; onSources: () => void; onShare: () => void }) {
  const id = useExpeditionStore(s => s.activeEventId), reading = useExpeditionStore(s => s.readingProgress);
  const event = eventById(id)!, zh = locale === 'zh';
  const [expanded, setExpanded] = useState(false), [chaptersOpen, setChaptersOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { const node = ref.current!; const measure = () => document.documentElement.style.setProperty('--narrative-bar-height', `${node.getBoundingClientRect().height}px`); const observer = new ResizeObserver(measure); observer.observe(node); measure(); return () => { observer.disconnect(); document.documentElement.style.removeProperty('--narrative-bar-height'); }; }, []);
  const choose = (id: string) => { setExpanded(false); setChaptersOpen(false); navigateStoryEvent(id); };
  return <header ref={ref} className="narrative-status-bar" data-active-event={id} data-era={event.era}>
    <div className="narrative-current"><div className="doc-current-event"><strong>{event.historicalDateOrRange.label[locale]}</strong><span>{event.locationLabel[locale]}</span></div><h2>{event.title[locale]}</h2><p className="narrative-group-summary"><span className="status-phase">{phaseLabels[event.expeditionPhase][locale]} · </span>{event.groupState.label[locale]}</p><button className="timeline-expand" onClick={() => setExpanded(v => !v)} aria-expanded={expanded} aria-controls="narrative-time-detail">{zh ? '时间与队伍' : 'Time & party'} {expanded ? '−' : '+'}</button></div>
    <div className={`narrative-time-detail ${expanded ? 'is-expanded' : ''}`} id="narrative-time-detail"><HistoricalTimeline locale={locale} activeId={id} onSelect={choose} /><div className="status-objective"><span>{zh ? '行动目标' : 'OBJECTIVE'}</span> {event.currentObjective[locale]}</div><PartyStatus group={event.groupState} locale={locale} compact /></div>
    <div className="narrative-actions"><Link prefetch={false} href={`/${locale}/`}>{zh ? '首页' : 'Home'}</Link><button aria-expanded={chaptersOpen} aria-controls="narrative-chapters" onClick={() => setChaptersOpen(v => !v)}>{zh ? '八章目录' : 'Eight chapters'}</button><Link prefetch={false} href={`/${locale}/explore/#${event.id}`}>{zh ? '地图' : 'Map'}</Link><Link prefetch={false} className="doc-language" href={`/${zh ? 'en' : 'zh'}/story/#${event.anchorId}`}>{zh ? 'EN' : '中文'}</Link><button onClick={onShare}>{zh ? '分享' : 'Share'}</button><button onClick={onSources}>{zh ? '来源' : 'Sources'}</button><span className="reading-label">{zh ? '阅读' : 'Read'} {Math.round(reading * 100)}%</span></div>
    <nav id="narrative-chapters" className={`doc-controls ${chaptersOpen ? 'is-open' : ''}`} aria-label={zh ? '纪录片章节' : 'Documentary chapters'}>{chapters.map(c => <a key={c.id} href={`#${c.id}`} aria-current={event.chapterId === c.id ? 'step' : undefined} onClick={e => { e.preventDefault(); choose(c.eventId); }}>{String(c.number).padStart(2, '0')} <span>{c.title[locale]}</span></a>)}</nav>
    <div className="doc-reading-progress" aria-hidden="true"><span style={{ transform: `scaleX(${reading})` }} /></div><output className="sr-only" aria-label="Documentary reading progress">{Math.round(reading * 100)}%</output>
  </header>;
}
