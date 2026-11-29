import type { Bilingual } from './narrative';
export interface HistoricalDateRange {
  start: string; end?: string;
  precision: 'day' | 'month' | 'month-range' | 'day-range';
  label: Bilingual;
}
export interface GroupBranch { id: string; count: number; label: Bilingual; locationId: string | null }
export interface PartyState { total: 28; status: 'assembling' | 'together' | 'split' | 'survived'; label: Bilingual; branches: GroupBranch[] }
export interface NarrativeEvent {
  id: string; chapterId: string; anchorId: string; era: 'expedition' | 'epilogue';
  date: string; precision: string; historicalDateOrRange: HistoricalDateRange;
  title: Bilingual; summary: Bilingual; locationId: string; locationLabel: Bilingual;
  expeditionPhase: 'navigation' | 'ice-drift' | 'ice-camp' | 'lifeboats' | 'caird' | 'overland' | 'rescue' | 'rediscovery';
  groupState: PartyState | null; currentObjective: Bilingual; nextCause: Bilingual;
  evidenceType: 'Historical record' | 'Modern Observation'; sourceIds: string[]; evidenceNote: Bilingual;
  activeMapRegion: { center: number[]; zoom: number; global?: boolean };
  spatialMeaning: string;
}
