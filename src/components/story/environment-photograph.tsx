import type { Locale } from '@/types/expedition';
import type { VisualAsset } from '@/types/assets';
import assets from '../../../public/data/release-photographs.json';
import { VisualAssetFrame } from './visual-asset';
export function EnvironmentPhotograph({ id, locale }: { id: string; locale: Locale }) {
  const asset = (assets as VisualAsset[]).find(asset => asset.id === id);
  if (!asset) return null;
  return <div className={`environment-photograph environment-${id}`} data-environment={id}><p className="environment-label">{locale === 'zh' ? '现代环境参照 · 不是探险时期影像' : 'MODERN ENVIRONMENT · NOT EXPEDITION-ERA EVIDENCE'}</p><VisualAssetFrame asset={asset} locale={locale} label="Image, licence and source" /></div>;
}
