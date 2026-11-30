import type { Locale } from '@/types/expedition';
import type { VisualAsset } from '@/types/assets';
import assets from '../../../public/data/release-photographs.json';
import { VisualAssetFrame } from './visual-asset';
import { assetCopy } from '@/lib/asset-copy';
export function EnvironmentPhotograph({ id, locale }: { id: string; locale: Locale }) {
  const original = (assets as VisualAsset[]).find(asset => asset.id === id);
  if (!original) return null;
  const asset = assetCopy(original, locale);
  const context = id === 'modern-southern-ocean'
    ? (locale === 'zh' ? '现代南大洋参照（来源标注德雷克海峡）' : 'MODERN SOUTHERN OCEAN / SOURCE TAG: DRAKE PASSAGE')
    : id === 'modern-stromness'
      ? (locale === 'zh' ? '现代斯特罗姆内斯湾参照' : 'MODERN STROMNESS BAY')
      : (locale === 'zh' ? '现代环境参照' : 'MODERN ENVIRONMENT');
  return <div className={`environment-photograph environment-${id}`} data-environment={id}><p className="environment-label">{`${context} · ${asset.date} · ${locale === 'zh' ? '非探险时期影像' : 'NOT EXPEDITION-ERA EVIDENCE'}`}</p><VisualAssetFrame asset={asset} locale={locale} label="Image, licence and source" /></div>;
}
