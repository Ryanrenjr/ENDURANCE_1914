'use client';
import { defaults as defaultInteractions } from 'ol/interaction/defaults';
import { useEffect, useRef, useState } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import Graticule from 'ol/layer/Graticule';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import { Fill, Style } from 'ol/style';
import Stroke from 'ol/style/Stroke';
import { fromLonLat } from 'ol/proj';
import { defaults } from 'ol/control/defaults';
import { createReliefLayer, coastUrl } from '@/engines/map-art';
import { MapCredit } from './map-credit';
import { registerProjections } from '@/engines/map';
import { useExpeditionStore } from '@/stores/expedition-store';
import { dictionary } from '@/lib/i18n';
import type { Locale, Mode, ProjectionCode } from '@/types/expedition';
import { Timeline } from '@/components/timeline/timeline';
import 'ol/ol.css';
export default function PolarMap({ locale, mode, compact = false }: { locale: Locale; mode: Mode; compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null); const mapRef = useRef<Map | null>(null); const gridRef = useRef<Graticule | null>(null);
  const [error, setError] = useState(false); const projection = useExpeditionStore(s => s.projection); const grid = useExpeditionStore(s => s.layers.graticule); const t = dictionary(locale);
  const [terrainFailed, setTerrainFailed] = useState(false);
  useEffect(() => { useExpeditionStore.getState().setMode(mode); }, [mode]);
  useEffect(() => {
    if (!host.current) return;
    let alive = true, coastFailed = false, reliefFailed = false;
    queueMicrotask(() => { if (alive) { setError(false); setTerrainFailed(false); } });
    try { registerProjections(); const graticule = new Graticule({ strokeStyle: new Stroke({ color: '#A5BEC955', width: 1 }), showLabels: false, wrapX: false });
      const relief = createReliefLayer(projection), coast = new VectorSource({ url: coastUrl(projection), format: new GeoJSON() });
      const reliefError = () => { reliefFailed = true; if (alive) { setTerrainFailed(true); setError(coastFailed); } };
      const coastError = () => { coastFailed = true; if (alive) setError(reliefFailed); };
      relief.getSource()!.on('imageloaderror', reliefError); coast.on('featuresloaderror', coastError);
      const map = new Map({ interactions: defaultInteractions({ mouseWheelZoom: !compact }), target: host.current, layers: [relief, new VectorLayer({ source: coast, style: new Style({ fill: new Fill({ color: '#a5bec90a' }), stroke: new Stroke({ color: '#a5bec9', width: 1 }) }) }), graticule], controls: defaults({ rotate: false }), view: new View({ projection, center: projection === 'EPSG:3031' ? [0, 0] : fromLonLat([0,-40]), zoom: compact ? .5 : 2, minZoom: compact ? 0 : 1, maxZoom: 6 }) });
      mapRef.current = map; gridRef.current = graticule;
      return () => { alive = false; relief.getSource()!.un('imageloaderror', reliefError); coast.un('featuresloaderror', coastError); map.dispose(); mapRef.current = null; gridRef.current = null; };
    } catch { queueMicrotask(() => { if (alive) setError(true); }); return () => { alive = false; }; }
  }, [compact, projection]);
  useEffect(() => { gridRef.current?.setVisible(grid); }, [grid, projection]);
  function reset() { const view = mapRef.current?.getView(); view?.setCenter(projection === 'EPSG:3031' ? [0, 0] : fromLonLat([0, -60])); view?.setZoom(2); view?.setRotation(0); }
  return <div className={`map-frame ${compact ? "documentary-map" : ""}`}>{!compact ? <div className="map-toolbar"><label>{t.projection}<select value={projection} onChange={e => useExpeditionStore.getState().setProjection(e.target.value as ProjectionCode)}><option value="EPSG:3031">EPSG:3031 · Antarctic</option><option value="EPSG:3857">EPSG:3857 · Global context</option></select></label><label className="checkbox"><input type="checkbox" checked={grid} onChange={() => useExpeditionStore.getState().toggleGraticule()} />{t.grid}</label><button onClick={reset}>{t.reset}</button></div> : null}<div ref={host} className="polar-map" tabIndex={0} role="region" aria-label={`${t.mapTitle} — ${projection}`} />{error ? <p role="alert">Map unavailable / 地图暂不可用</p> : null}{!error && terrainFailed ? <p role="status">{locale === 'zh' ? '地形影像不可用，保留真实海岸参照' : 'Relief unavailable; real coastline references remain'}</p> : null}<div className="map-caption"><span>{locale === 'zh' ? '现代地形参照' : 'MODERN GEOGRAPHY'}</span><span>{projection === 'EPSG:3031' ? '90° S / SOUTH POLE' : 'GLOBAL CONTEXT / LIMITED POLAR COVERAGE'}</span></div><MapCredit locale={locale} />{!compact ? <Timeline locale={locale} mode={mode} /> : <p className="map-note">Natural Earth / modern geography / No historical route</p>}</div>;
}
