'use client';
import { create } from 'zustand';
import type { ExpeditionState, Mode, ProjectionCode } from '@/types/expedition';
import { clampProgress } from '@/engines/timeline';
import { chapterAt } from '@/engines/story';
import { eventById, eventForChapter, eventSnapshot, narrativeEvents } from '@/engines/narrative-timeline';
type NarrativeState = ReturnType<typeof eventSnapshot> & { readingProgress: number; chapterProgress: number; selectNarrativeEvent: (id: string, owner: Mode) => void; setReadingProgress: (chapter: number, total: number) => void };
interface Actions { setMode: (mode: Mode) => void; setProgress: (progress: number, owner: Mode) => void; setNarrativeChapter: (chapterId: string, progress: number) => void; setPublicEvent: (eventId: string, chapterId: string, progress: number) => void; setProjection: (projection: ProjectionCode) => void; toggleGraticule: () => void; }
export const useExpeditionStore = create<ExpeditionState & Actions & NarrativeState>((set) => ({
  ...eventSnapshot(narrativeEvents[0]), readingProgress: 0, chapterProgress: 0,
  selectNarrativeEvent: (id, owner) => set(state => { const e = eventById(id); return e && state.mode === owner ? { ...eventSnapshot(e), chapterId: e.chapterId, publicEventId: e.id } : {}; }),
  setReadingProgress: (chapter, total) => set(state => state.mode === 'story' ? { chapterProgress: clampProgress(chapter), readingProgress: clampProgress(total), progress: clampProgress(total) } : {}),
  mode: 'explore', progress: 0, chapterId: 'foundation', publicEventId: 'expedition-start', projection: 'EPSG:3031', layers: { graticule: true },
  setMode: (mode) => set({ mode }),
  setProgress: (value, owner) => set((state) => state.mode === owner ? { progress: clampProgress(value), chapterId: chapterAt(value) } : {}),
  setNarrativeChapter: (chapterId, progress) => set(state => { const e = eventForChapter(chapterId); return state.mode === 'story' && e ? { ...eventSnapshot(e), chapterId, publicEventId: e.id, progress: clampProgress(progress) } : {}; }),
  setPublicEvent: (eventId, chapterId, progress) => set(state => { const e = eventById(eventId); return state.mode === 'explore' && e ? { ...eventSnapshot(e), publicEventId: e.id, chapterId: e.chapterId, progress: clampProgress(progress) } : {}; }),
  setProjection: (projection) => set({ projection }),
  toggleGraticule: () => set((s) => ({ layers: { ...s.layers, graticule: !s.layers.graticule } })),
}));
