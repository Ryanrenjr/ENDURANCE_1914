import type { Provenance } from '../types/expedition';
export function canPublish(p: Provenance): boolean { return p.verification === 'verified' && p.rights === 'cleared'; }
