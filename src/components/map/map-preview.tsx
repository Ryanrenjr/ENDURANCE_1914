'use client';
import dynamic from 'next/dynamic';
import { dictionary } from '@/lib/i18n';
import type { Locale, Mode } from '@/types/expedition';
const PolarMap = dynamic(() => import('./polar-map'), { ssr: false, loading: () => <div className="map-loading" role="status">EPSG:3031 · Loading / 加载中</div> });
export function MapPreview({ locale, mode, compact = false }: { locale: Locale; mode: Mode; compact?: boolean }) { return <div aria-label={dictionary(locale).mapTitle}><PolarMap locale={locale} mode={mode} compact={compact} /></div>; }
