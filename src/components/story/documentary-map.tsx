'use client';
import NarrativeMap from '@/components/map/narrative-map';
import { useExpeditionStore } from '@/stores/expedition-store';
import type { Locale } from '@/types/expedition';
export default function DocumentaryMap({ locale, resetToken }: { locale: Locale; resetToken: number }) {
  const region = useExpeditionStore(s => s.activeMapRegion), chapterId = useExpeditionStore(s => s.activeChapterId), eventId = useExpeditionStore(s => s.activeEventId);
  return <div className="documentary-map" data-chapter={chapterId} data-event={eventId}><NarrativeMap key={resetToken} locale={locale} center={region.center} zoom={region.zoom} projection={region.global ? 'EPSG:3857' : 'EPSG:3031'} contextMode={region.global ? 'world' : 'event'} routeProgress={['caird', 'south-georgia-landfall', 'crossing', 'rescue'].includes(eventId) ? 1 : 0} className="documentary-canvas" /></div>;
}
