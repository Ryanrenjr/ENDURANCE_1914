'use client';
import { useEffect, useRef, useState } from 'react';
import type { VisualAsset } from '@/types/assets';
import type { Locale } from '@/types/expedition';
import { assetCopy } from '@/lib/asset-copy';
export function VisualAssetFrame({ asset: original, priority = false, label, locale = 'en' }: { asset: VisualAsset; priority?: boolean; label: string; locale?: Locale }) {
  const asset = assetCopy(original, locale), zh = locale === 'zh';
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    // An eager SSR image can fail before hydration attaches its onError handler.
    if (image.current?.complete) {
      const valid = image.current.naturalWidth > 0;
      queueMicrotask(() => { setFailed(!valid); setLoaded(valid); });
    }
  }, []);
  if (asset.publicationStatus === 'external-only' || asset.category === 'historical') return <figure className="visual-asset external-archive" data-asset-state="external" data-asset-id={asset.id}><div className="archive-source-plate"><p className="eyebrow">{zh ? '历史影像 · 来源档案' : 'HISTORICAL IMAGE · SOURCE RECORD'}</p><h3>{asset.title ?? asset.alt}</h3><p>{asset.author} · {asset.date}</p><p>{zh ? '本站未转载此图。请前往来源档案查看原件与使用条件。' : 'This image is not reproduced here. Visit the source record for the original and its usage conditions.'}</p><a href={asset.sourceUrl} target="_blank" rel="noreferrer">{zh ? '查看来源档案' : 'View source record'} ↗</a></div><figcaption>{asset.collection ?? asset.author}</figcaption></figure>;
  const available = asset.verification === 'verified' && Boolean(asset.src) && !failed;
  return <figure className="visual-asset" data-asset-state={available ? loaded ? 'ready' : 'loading' : 'placeholder'} aria-busy={available && !loaded}>
    {available ? <picture><source media="(max-width: 700px)" srcSet={asset.mobileSrc ?? asset.src} />{/* Local static export supports native responsive AVIF/WebP sources. */}
      <img ref={image} src={asset.src} srcSet={asset.srcSet} sizes={priority ? '100vw' : '(max-width: 700px) 100vw, 60vw'} alt={asset.alt} width={asset.width ?? 1800} height={asset.height ?? 1200} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
    </picture> : <div className="asset-placeholder" role="status"><span aria-hidden="true">ENDURANCE</span><small>{failed ? (zh ? '影像加载失败' : 'Photograph unavailable') : (zh ? '影像待核验' : 'PHOTOGRAPHY PENDING')}</small></div>}
    <figcaption><span>{asset.author} · {asset.collection ?? asset.authenticity}</span><details><summary>{zh ? '影像、来源与使用条件' : label}</summary>{asset.title ? <p>{asset.title}</p> : null}<p>{asset.alt}</p><p>{asset.date} / {asset.license}</p><p>{zh ? (asset.verification === 'verified' ? '来源已核验' : '来源待核验') : asset.verification} · {asset.authenticity}</p>{asset.sourceUrl ? <a href={asset.sourceUrl}>{zh ? '原始来源' : 'Source'} ↗</a> : null}{asset.licenseUrl ? <a href={asset.licenseUrl}> · {zh ? '许可条款' : 'Licence terms'} ↗</a> : null}{asset.id.startsWith('modern-') ? <p>{zh ? '等比例 WebP 压缩；响应式展示可能裁切画面。未进行内容替换，衍生图片按上方许可条款使用。' : 'Proportional WebP compression; responsive presentation may crop the frame. No content replacement. Derivative images retain the licence stated above.'}</p> : null}</details></figcaption>
  </figure>;
}
