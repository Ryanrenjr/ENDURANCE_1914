import data from '../../public/data/narrative/historical-events.json';
import type { NarrativeEvent, HistoricalDateRange } from '@/types/narrative-event';
export const narrativeEvents = data as NarrativeEvent[];
export const expeditionEvents = narrativeEvents.filter(e => e.era === 'expedition');
export const eventById = (id: string) => narrativeEvents.find(e => e.id === id);
export const eventForChapter = (id: string) => narrativeEvents.find(e => e.chapterId === id)!;
export const phaseLabels = { navigation: { en: 'Sailing', zh: '船舶航行' }, 'ice-drift': { en: 'Drifting in ice', zh: '船只随冰漂移' }, 'ice-camp': { en: 'Living on the ice', zh: '冰面营地求生' }, lifeboats: { en: 'Three lifeboats', zh: '三艇驶向象岛' }, caird: { en: 'Seeking help at sea', zh: 'James Caird渡海求援' }, overland: { en: 'Mountain crossing', zh: '穿越山区' }, rescue: { en: 'Rescue', zh: '救援行动' }, rediscovery: { en: 'Modern rediscovery', zh: '现代沉船发现' } };
// UTC is only a deterministic calendar arithmetic convention, never an observation timestamp.
export function calendarDay(value: string, end = false): number {
  const [year, month, day] = value.split('-').map(Number);
  return Date.UTC(year, month - 1 + (!day && end ? 1 : 0), day ?? (end ? 0 : 1)) / 86400000;
}
export const timelineStart = calendarDay('1914-08-08');
export const timelineEnd = calendarDay('1916-08-30');
export function historicalPosition(event: NarrativeEvent): { start: number; end: number } | null {
  if (event.era === 'epilogue') return null;
  const date = event.historicalDateOrRange;
  return { start: (calendarDay(date.start) - timelineStart) / (timelineEnd - timelineStart), end: (calendarDay(date.end ?? date.start, true) - timelineStart) / (timelineEnd - timelineStart) };
}
export function dateRangeLabel(date: HistoricalDateRange, locale: 'en' | 'zh') { return date.label[locale]; }
const aliases: Record<string, string> = { 'journey-to-antarctica': 'departure', 'trapped-in-ice': 'beset', 'impossible-crossing': 'caird', 'the-descent': 'rediscovery' };
export function eventForHash(hash: string) {
  let id: string; try { id = decodeURIComponent(hash.replace(/^#/, '')); } catch { return undefined; }
  return eventById(aliases[id] ?? id) ?? narrativeEvents.find(e => e.anchorId === id) ?? narrativeEvents.find(e => e.chapterId === id);
}
export function eventSnapshot(e: NarrativeEvent) {
  return { activeChapterId: e.chapterId, activeEventId: e.id, historicalDateOrRange: e.historicalDateOrRange, locationLabel: e.locationLabel, expeditionPhase: e.expeditionPhase, groupState: e.groupState, currentObjective: e.currentObjective, evidenceType: e.evidenceType, activeMapRegion: e.activeMapRegion };
}
