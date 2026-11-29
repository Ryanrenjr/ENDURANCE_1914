'use client';
import { expeditionEvents, historicalPosition, eventById } from '@/engines/narrative-timeline';
import type { Locale } from '@/types/expedition';
export function CalendarAxis({locale, activeId}: {locale: Locale; activeId: string}) {
  const zh = locale === 'zh';
  return <div className="calendar-axis" role="img" aria-label={zh ? '1914年8月8日至1916年8月30日，节点按真实日期间隔排布；条带表示时间范围。2022年不在此轴内。' : '8 August 1914 to 30 August 1916, spaced by elapsed calendar days; bands indicate date ranges. 2022 is outside this axis.'}>
      <svg viewBox="0 0 1000 44" preserveAspectRatio="none" aria-hidden="true"><path d="M 8 25 H 992" stroke="#a5bec966" />{expeditionEvents.map((e, i) => { const p = historicalPosition(e)!, x = 8 + p.start * 984, end = 8 + p.end * 984, selected = e.id === activeId, y = i % 2 ? 19 : 31; return <g key={e.id} fill={selected ? '#e9e6dc' : '#c5a16a'}>{end > x ? <rect x={x} y={y - 3} width={Math.max(2, end - x)} height={6} opacity={selected ? 1 : .6} /> : <circle cx={x} cy={25} r={selected ? 6 : 3} />}{selected ? <path d={`M ${x} 1 V 43`} stroke="#e9e6dc" /> : null}</g>; })}</svg>
      <div className="calendar-years"><span>AUG 1914</span><span>1915</span><span>1916</span><span>AUG 1916</span></div>
    </div>;
}
export function HistoricalTimeline({ locale, activeId, onSelect }: { locale: Locale; activeId: string; onSelect: (id: string) => void }) {
  const active = eventById(activeId)!, zh = locale === 'zh';
  return <div className="historical-timeline" data-era={active.era}>
    <CalendarAxis locale={locale} activeId={activeId} />
    <label className="event-selector">{zh ? '选择历史事件' : 'Choose a historical event'}<select aria-label={zh ? '选择历史事件' : 'Choose a historical event'} value={activeId} onChange={e => onSelect(e.target.value)}><optgroup label="1914—1916">{expeditionEvents.map(e => <option key={e.id} value={e.id}>{e.historicalDateOrRange.label[locale]} · {e.title[locale]}</option>)}</optgroup><optgroup label={zh ? '独立尾声 · 2022' : 'Separate epilogue · 2022'}><option value="rediscovery">2022 · {zh ? '发现沉船' : 'The ship is found'}</option></optgroup></select></label>
    {active.era === 'epilogue' ? <p className="epilogue-timeline-note">{zh ? '1916年救援已经结束。2022年是现代考古尾声。' : 'The rescue ended in 1916. 2022 is a separate archaeological epilogue.'}</p> : null}
  </div>;
}
