export type Locale = 'en' | 'zh';
export type Mode = 'story' | 'explore';
export type EvidenceKind = 'Observed' | 'Reconstructed' | 'Interpolated' | 'Illustrative' | 'Modern Observation';
export interface Provenance { sourceId: string; kind: EvidenceKind; verification: 'verified' | 'unverified' | 'placeholder'; rights: 'cleared' | 'unverified'; }
export interface ExpeditionRecord { id: string; date: string; position?: readonly [number, number]; provenance: Provenance; }
export type ProjectionCode = 'EPSG:3031' | 'EPSG:3857';
export interface ExpeditionState { mode: Mode; progress: number; chapterId: string; publicEventId: string; projection: ProjectionCode; layers: { graticule: boolean }; }
