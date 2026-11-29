'use client';
import Link from 'next/link';
import { useExpeditionStore } from '@/stores/expedition-store';
import type { Locale } from '@/types/expedition';
export function PublicLanguageSwitch({ locale, section, label }: { locale: Locale; section?: string; label: string }) {
  const eventId = useExpeditionStore(s => s.activeEventId);
  const target = locale === 'zh' ? 'en' : 'zh';
  return <Link prefetch={false} className="language" href={`/${target}/${section ?? ''}${section === 'explore' ? `/#${eventId}` : ''}`} lang={target}>{label}</Link>;
}
