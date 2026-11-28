import { clampProgress } from './timeline';
export const chapterAt = (progress: number) => clampProgress(progress) < 0.5 ? 'foundation' : 'methodology';
