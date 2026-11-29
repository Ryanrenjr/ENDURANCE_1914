import type { VisualAsset } from '@/types/assets';
import type { Locale } from '@/types/expedition';
import localizations from '../../public/data/photo-locales.json';
export function assetCopy<T extends VisualAsset>(asset: T, locale: Locale): T {
  const copy = (localizations as Record<string, Partial<VisualAsset>>)[asset.id];
  return locale === 'zh' && copy ? { ...asset, ...copy } : asset;
}
