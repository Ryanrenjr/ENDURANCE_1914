export function clampProgress(value: number): number { return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0; }
// Preview progress is a UI test signal, not an inferred historical date.
export function progressLabel(value: number): string { return `${Math.round(clampProgress(value) * 100)}%`; }
