'use client';
import { useEffect, useRef, useState } from 'react';
import type { VisualAsset } from '@/types/assets';
export function VisualAssetFrame({ asset, priority = false, label }: { asset: VisualAsset; priority?: boolean; label: string }) {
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
  const available = asset.verification === 'verified' && Boolean(asset.src) && !failed;
  return <figure className="visual-asset" data-asset-state={available ? loaded ? 'ready' : 'loading' : 'placeholder'} aria-busy={available && !loaded}>
    {available ? <picture><source media="(max-width: 700px)" srcSet={asset.mobileSrc ?? asset.src} />{/* Local static export supports native responsive AVIF/WebP sources. */}
      <img ref={image} src={asset.src} srcSet={asset.srcSet} sizes={priority ? '100vw' : '(max-width: 700px) 100vw, 60vw'} alt={asset.alt} width={asset.width ?? 1800} height={asset.height ?? 1200} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
    </picture> : <div className="asset-placeholder" role="status"><span aria-hidden="true">ENDURANCE</span><small>{failed ? 'Photograph unavailable / 影像加载失败' : 'PHOTOGRAPHY PENDING / 影像待核验'}</small></div>}
    <figcaption><span>{asset.author} · {asset.collection ?? asset.authenticity}</span><details><summary>{label}</summary><p>{asset.alt}</p><p>{asset.date} / {asset.license}</p><p>{asset.verification} · {asset.authenticity}</p>{asset.sourceUrl ? <a href={asset.sourceUrl}>Source ↗</a> : null}</details></figcaption>
  </figure>;
}
