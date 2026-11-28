'use client';
import { useExpeditionStore } from '@/stores/expedition-store';
import { progressLabel } from '@/engines/timeline';
import { dictionary } from '@/lib/i18n';
import type { Locale, Mode } from '@/types/expedition';
export function Timeline({ locale, mode }: { locale: Locale; mode: Mode }) { const progress = useExpeditionStore(s => s.progress); return <div className="timeline"><label htmlFor="preview-progress">{dictionary(locale).progress}<output htmlFor="preview-progress">{progressLabel(progress)}</output></label><input id="preview-progress" type="range" min="0" max="100" value={Math.round(progress * 100)} onChange={e => useExpeditionStore.getState().setProgress(Number(e.target.value) / 100, mode)} /><p className="mono">{useExpeditionStore(s => s.chapterId).toUpperCase()} / UI SIGNAL ONLY</p></div>; }
