import type { VisualAsset } from './assets';
export type Bilingual = { en: string; zh: string };
export interface NarrativeChapter {
  id: string; number: number; title: Bilingual; dateLabel: Bilingual; lead: Bilingual; beat: Bilingual;
  paragraphs: { en: string[]; zh: string[] }; photoId: string | null; eventId: string; locationId: string;
  camera: { center: number[]; zoom: number; contextOnly: boolean }; sourceIds: string[];
}
export interface NarrativePhoto extends VisualAsset { originalSha256?: string }
