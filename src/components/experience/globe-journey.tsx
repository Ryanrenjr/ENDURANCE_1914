'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import type { Locale } from '@/types/expedition';
import { useScene } from './use-scene';
const GeographicCamera = dynamic(() => import('@/components/map/geographic-camera').then(m => m.GeographicCamera), { ssr: false });
export function GlobeJourney({ locale, title, lead }: { locale: Locale; title: string; lead: string }) {
  const { ref, progress, near, reduced } = useScene();
  const host = useRef<HTMLDivElement>(null), controller = useRef<ReturnType<typeof import('./globe-renderer').createGlobe> | null>(null);
  const [fallback, setFallback] = useState(false), [ready, setReady] = useState(false);
  const [stage, setStage] = useState<number | null>(null);
  const p = stage === null ? progress : stage / 2;
  const label = locale === 'zh' ? ['从太空出发', '转向南方', '威德尔海'] : ['From space', 'Turn south', 'Weddell Sea'];
  useEffect(() => {
    if (!near || fallback || !host.current) return;
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if ((device.deviceMemory && device.deviceMemory <= 2) || (device.hardwareConcurrency && device.hardwareConcurrency <= 2) || device.connection?.saveData) { queueMicrotask(() => setFallback(true)); return; }
    let alive = true;
    // A stalled renderer chunk or texture must not leave a blank opening indefinitely.
    const deadline = window.setTimeout(() => { if (alive) setFallback(true); }, 6000);
    const failed = () => { clearTimeout(deadline); if (alive) setFallback(true); };
    const loaded = () => { clearTimeout(deadline); if (alive) setReady(true); };
    import('./globe-renderer').then(({ createGlobe }) => {
      if (!alive || !host.current) return;
      try { controller.current = createGlobe(host.current, failed, loaded); }
      catch { failed(); }
    }).catch(failed);
    return () => { alive = false; clearTimeout(deadline); controller.current?.dispose(); controller.current = null; };
  }, [near, fallback]);
  useEffect(() => { controller.current?.update(p, reduced); }, [p, reduced, ready, near]);
  return <div ref={ref} className="experience-rail journey-rail" id="journey-to-antarctica" data-experience="journey">
    <div className="experience-stage globe-stage" data-globe-state={fallback ? 'fallback' : ready && near ? 'ready' : 'loading'}>
      <div className="globe-host" ref={host} role="img" aria-label={locale === 'zh' ? '真实地球纹理的三维椭球，镜头向南极移动' : 'Textured three-dimensional Earth ellipsoid, approaching Antarctica'} />
      {fallback ? <div className="globe-flat"><GeographicCamera locale={locale} drivenStage={p > .65 ? 'weddell' : p > .3 ? 'antarctica' : 'world'} /></div> : null}
      {!ready && !fallback ? <p className="globe-loading">{locale === 'zh' ? '向南方，世界逐渐展开。' : 'A world opening toward the south.'}</p> : null}
      <div className="experience-caption"><p className="doc-kicker">EARTH NOTES / GEOGRAPHY · {label[p > .72 ? 2 : p > .35 ? 1 : 0]}</p><h2 id="journey-title">{title}</h2><p>{lead}</p><small>{locale === 'zh' ? '从一个星球，到一片海。向下滚动。' : 'From a planet to a single sea. Scroll to travel.'}</small></div>
      <p className="globe-geography-label">{locale === 'zh' ? '1914年12月：南乔治亚岛 → 威德尔海岸（预定登陆区）。南极点与罗斯海是未完成的陆上横贯目标。' : 'December 1914: South Georgia → Weddell Sea coast, the intended landing region. The South Pole and Ross Sea belonged to the unfulfilled crossing plan.'}</p><div className="experience-tools">{label.map((name, i) => <button key={name} aria-pressed={stage === i} onClick={() => setStage(i)}>{name}</button>)}<button onClick={() => setStage(null)}>{locale === 'zh' ? '跟随滚动' : 'Follow scroll'}</button><button onClick={() => setFallback(v => !v)}>{fallback ? (locale === 'zh' ? '尝试三维' : 'Try 3D') : (locale === 'zh' ? '二维视图' : '2D view')}</button></div>
      <p className="experience-credit">NASA / Reto Stöckli · Blue Marble · 2004-07 {locale === 'zh' ? '现代月合成影像 · 非 1915 年冰况' : 'modern monthly composite · NOT 1915 sea ice'}</p>
    </div>
  </div>;
}
