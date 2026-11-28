'use client';
import { useEffect, useRef, useState } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import Graticule from 'ol/layer/Graticule';
import Stroke from 'ol/style/Stroke';
import { fromLonLat } from 'ol/proj';
import { defaults } from 'ol/control/defaults';
import { registerProjections } from '@/engines/map';
import { useExpeditionStore } from '@/stores/expedition-store';
import { dictionary } from '@/lib/i18n';
import type { Locale, Mode, ProjectionCode } from '@/types/expedition';
import { Timeline } from '@/components/timeline/timeline';
import 'ol/ol.css';
export default function PolarMap({ locale, mode }: { locale: Locale; mode: Mode }) {
  const host = useRef<HTMLDivElement>(null); const mapRef = useRef<Map | null>(null); const gridRef = useRef<Graticule | null>(null);
  const [error, setError] = useState(false); const projection = useExpeditionStore(s => s.projection); const grid = useExpeditionStore(s => s.layers.graticule); const t = dictionary(locale);
  useEffect(() => { useExpeditionStore.getState().setMode(mode); }, [mode]);
  useEffect(() => {
    if (!host.current) return;
    try { registerProjections(); const graticule = new Graticule({ strokeStyle: new Stroke({ color: '#A5BEC955', width: 1 }), showLabels: false, wrapX: false });
      const map = new Map({ target: host.current, layers: [graticule], controls: defaults({ rotate: false }), view: new View({ projection: 'EPSG:3031', center: [0, 0], zoom: 2, minZoom: 1, maxZoom: 9 }) });
      mapRef.current = map; gridRef.current = graticule;
      return () => { map.setTarget(undefined); map.dispose(); mapRef.current = null; gridRef.current = null; };
    } catch { queueMicrotask(() => setError(true)); }
  }, []);
  useEffect(() => { const polar = projection === 'EPSG:3031'; mapRef.current?.setView(new View({ projection, center: polar ? [0, 0] : fromLonLat([0, -60]), zoom: polar ? 2 : 2, minZoom: 1, maxZoom: 9 })); }, [projection]);
  useEffect(() => { gridRef.current?.setVisible(grid); }, [grid]);
  function reset() { const view = mapRef.current?.getView(); view?.setCenter(projection === 'EPSG:3031' ? [0, 0] : fromLonLat([0, -60])); view?.setZoom(2); view?.setRotation(0); }
  return <div className="map-frame"><div className="map-toolbar"><label>{t.projection}<select value={projection} onChange={e => useExpeditionStore.getState().setProjection(e.target.value as ProjectionCode)}><option value="EPSG:3031">EPSG:3031 · Antarctic</option><option value="EPSG:3857">EPSG:3857 · Global context</option></select></label><label className="checkbox"><input type="checkbox" checked={grid} onChange={() => useExpeditionStore.getState().toggleGraticule()} />{t.grid}</label><button onClick={reset}>{t.reset}</button></div><div ref={host} className="polar-map" tabIndex={0} role="region" aria-label={`${t.mapTitle} — ${projection}`} />{error ? <p role="alert">Map initialization failed / 地图初始化失败</p> : null}<div className="map-caption"><span>ILLUSTRATIVE</span><span>{projection === 'EPSG:3031' ? '90° S / SOUTH POLE' : 'GLOBAL CONTEXT / LIMITED POLAR COVERAGE'}</span></div><Timeline locale={locale} mode={mode} /></div>;
}
