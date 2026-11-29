import type { Locale } from '@/types/expedition';
import type { PartyState } from '@/types/narrative-event';
export function PartyStatus({ group, locale, compact = false }: { group: PartyState | null; locale: Locale; compact?: boolean }) {
  if (!group) return null;
  return <div className={`party-status ${compact ? 'party-compact' : ''}`} data-group-state={group.status} aria-label={group.label[locale]}><p>{group.label[locale]}</p><div className="party-branches">{group.branches.map((b, i) => <div key={b.id} className={`party-branch branch-${i}`}><strong>{b.count}</strong><span>{b.label[locale]}</span>{!compact ? <div className="party-marks" aria-hidden="true">{Array.from({ length: b.count }, (_, n) => <i key={n} />)}</div> : null}</div>)}</div></div>;
}
