'use client';
import { create } from 'zustand';
import type { ExpeditionState, Mode, ProjectionCode } from '@/types/expedition';
import { clampProgress } from '@/engines/timeline';
import { chapterAt } from '@/engines/story';
interface Actions { setMode: (mode: Mode) => void; setProgress: (progress: number, owner: Mode) => void; setNarrativeChapter: (chapterId: string, progress: number) => void; setProjection: (projection: ProjectionCode) => void; toggleGraticule: () => void; }
export const useExpeditionStore = create<ExpeditionState & Actions>((set) => ({
  mode: 'explore', progress: 0, chapterId: 'foundation', projection: 'EPSG:3031', layers: { graticule: true },
  setMode: (mode) => set({ mode }),
  setProgress: (value, owner) => set((state) => state.mode === owner ? { progress: clampProgress(value), chapterId: chapterAt(value) } : {}),
  setNarrativeChapter: (chapterId, progress) => set(state => state.mode === 'story' ? { chapterId, progress: clampProgress(progress) } : {}),
  setProjection: (projection) => set({ projection }),
  toggleGraticule: () => set((s) => ({ layers: { ...s.layers, graticule: !s.layers.graticule } })),
}));
