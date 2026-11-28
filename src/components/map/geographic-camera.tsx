'use client';
import { defaults as defaultInteractions } from 'ol/interaction/defaults';
import { useEffect, useRef, useState } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import { Fill, Stroke, Style } from 'ol/style';
import { fromLonLat } from 'ol/proj';
import { registerProjections } from '@/engines/map';
import type { Locale } from '@/types/expedition';
const stages = ['world', 'antarctica', 'weddell'] as const;
export function GeographicCamera({ locale, drivenStage }: { locale: Locale; drivenStage?: typeof stages[number] }) {
  const host = useRef<HTMLDivElement>(null); const map = useRef<Map | null>(null);
  const [stage, setStage] = useState<typeof stages[number]>('antarctica');
  const [failed, setFailed] = useState(false);
  useEffect(() => { if (drivenStage) queueMicrotask(() => setStage(drivenStage)); }, [drivenStage]);
  useEffect(() => {
    registerProjections();
    const source = new VectorSource({ url: '/data/antarctica-110m.geojson', format: new GeoJSON(), wrapX: false });
    source.on('featuresloaderror', () => setFailed(true));
    const instance = new Map({ interactions: defaultInteractions({ mouseWheelZoom: false }), target: host.current!, controls: [], layers: [new VectorLayer({ source, style: new Style({ fill: new Fill({ color: '#a5bec928' }), stroke: new Stroke({ color: '#a5bec9', width: 1 }) }) })], view: new View({ projection: 'EPSG:3031', center: [0, 0], zoom: 1.2 }) });
    map.current = instance;
    return () => { instance.dispose(); map.current = null; };
  }, []);
  useEffect(() => {
    const projection = stage === 'world' ? 'EPSG:3857' : 'EPSG:3031';
    const view = new View({ projection, center: stage === 'world' ? [0, 0] : stage === 'weddell' ? fromLonLat([-40, -72], projection) : [0, 0], zoom: stage === 'world' ? 0 : stage === 'weddell' ? 3 : 1.2 });
    const current = map.current?.getView();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (current?.getProjection().getCode() === projection) {
      current.cancelAnimations();
      host.current?.setAttribute('data-camera-state', reduced ? 'idle' : 'moving');
      if (reduced) { current.setCenter(view.getCenter()!); current.setZoom(view.getZoom()!); }
      else current.animate({ center: view.getCenter(), zoom: view.getZoom(), duration: 1400 }, () => host.current?.setAttribute('data-camera-state', 'idle'));
      return () => current.cancelAnimations();
    }
    map.current?.setView(view);
    const layer = map.current?.getLayers().item(0) as VectorLayer<VectorSource> | undefined;
    layer?.getSource()?.setUrl(stage === 'world' ? '/data/land-110m.geojson' : '/data/antarctica-110m.geojson'); layer?.getSource()?.refresh();
    host.current?.setAttribute('data-camera-state', 'idle');
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) { host.current?.setAttribute('data-camera-state', 'moving'); view.animate({ zoom: view.getZoom()! + 0.2, duration: 1200 }, () => host.current?.setAttribute('data-camera-state', 'idle')); }
    return () => view.cancelAnimations();
  }, [stage]);
  return <div className="geographic-camera"><div ref={host} className="geographic-canvas" tabIndex={0} role="region" aria-label={locale === 'zh' ? '地理尺度预览' : 'Geographic scale preview'} /><div className="camera-stages" aria-label="Geographic scale">{stages.map((id, i) => <button key={id} aria-pressed={stage === id} onClick={() => setStage(id)}>{(locale === 'zh' ? ['世界平面图', '南极大陆', '威德尔海'] : ['World map', 'Antarctica', 'Weddell Sea'])[i]}</button>)}</div><p className="camera-note">{stage === 'world' ? 'EPSG:3857 · LIMITED POLAR COVERAGE' : 'EPSG:3031 · SOUTH POLAR'} · Natural Earth 1:110m{failed ? ' / Geography unavailable' : ''}</p></div>;
}
