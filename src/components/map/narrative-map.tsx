'use client';
import { useEffect, useRef, useState } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import LineString from 'ol/geom/LineString';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import Graticule from 'ol/layer/Graticule';
import ScaleLine from 'ol/control/ScaleLine';
import { defaults } from 'ol/interaction/defaults';
import { fromLonLat } from 'ol/proj';
import { Style, Stroke, Fill, Circle as CircleStyle, Text } from 'ol/style';
import { registerProjections } from '@/engines/map';
import places from '../../../public/data/narrative/locations.json';
import routeData from '../../../public/data/narrative/narrative-route.json';
import contextData from '../../../public/data/narrative/geographic-context.json';
import type { Locale, ProjectionCode } from '@/types/expedition';
import 'ol/ol.css';
export interface NarrativeMapProps {
  locale: Locale; center: number[]; zoom: number; projection?: ProjectionCode;
  graticule?: boolean; routeProgress?: number; selectedPlace?: string;
  onSelectPlace?: (id: string) => void; className?: string;
  contextMode?: 'plan' | 'actual' | 'world' | 'event' | 'voyage';
  bottomInset?: number;
}
export default function NarrativeMap({ locale, center, zoom, projection = 'EPSG:3031', graticule = false, routeProgress = 1, selectedPlace, onSelectPlace, className = '', contextMode = 'event', bottomInset = 60 }: NarrativeMapProps) {
  const host = useRef<HTMLDivElement>(null), map = useRef<Map | null>(null);
  const route = useRef<LineString | null>(null), points = useRef<VectorLayer<VectorSource> | null>(null), grid = useRef<Graticule | null>(null);
  const select = useRef(onSelectPlace), selected = useRef(selectedPlace);
  const [failed, setFailed] = useState(false), [ready, setReady] = useState(false);
  useEffect(() => { select.current = onSelectPlace; selected.current = selectedPlace; points.current?.changed(); }, [onSelectPlace, selectedPlace]);
  useEffect(() => {
    registerProjections();
    queueMicrotask(() => { setReady(false); setFailed(false); });
    const land = new VectorSource({ url: projection === 'EPSG:3031' ? '/data/antarctica-110m.geojson' : '/data/land-110m.geojson', format: new GeoJSON(), wrapX: false });
    const failure = () => setFailed(true), loaded = () => setReady(true); land.once('featuresloaderror', failure); land.once('featuresloadend', loaded);
    const line = new LineString([]); route.current = line;
    const visiblePlaces = places.features.filter(p => (contextMode !== 'voyage' || ['south-georgia','elephant-island'].includes(p.properties.id)) && (contextMode === 'plan' || !('planOnly' in p.properties && p.properties.planOnly)) && (projection === 'EPSG:3031' ? p.geometry.coordinates[1] < -50 : p.geometry.coordinates[1] > -85));
    const locations = new VectorSource({ features: visiblePlaces.map(p => { const f = new Feature(new Point(fromLonLat(p.geometry.coordinates, projection))); f.setProperties({ id: p.properties.id, label: p.properties.name[locale] }); return f; }) });
    const pointLayer = new VectorLayer({ source: locations, declutter: true, style: feature => new Style({ image: new CircleStyle({ radius: selected.current === feature.get('id') ? 8 : 5, fill: new Fill({ color: '#c5a16a' }), stroke: new Stroke({ color: '#e9e6dc', width: 1.5 }) }), text: new Text({ text: feature.get('label'), font: '14px Arial', offsetY: -20, fill: new Fill({ color: '#e9e6dc' }), stroke: new Stroke({ color: '#0b1520', width: 4 }) }) }) }); points.current = pointLayer;
    const graticuleLayer = new Graticule({ showLabels: false, strokeStyle: new Stroke({ color: '#a5bec933', width: .7 }), visible: false, wrapX: false }); grid.current = graticuleLayer;
    const contextFeatures = contextData.features.filter(f => contextMode === 'plan' ? f.properties.phase === 'plan' && projection === 'EPSG:3031' : contextMode === 'world' ? f.properties.id === 'atlantic-context' : contextMode === 'actual' ? f.properties.id === 'weddell-approach' : false).map(f => new Feature(new LineString(f.geometry.coordinates.map(p => fromLonLat(p, projection)))));
    const instance = new Map({ target: host.current!, controls: [new ScaleLine({ units: 'metric' })], interactions: defaults({ mouseWheelZoom: false, pinchRotate: false }), layers: [new VectorLayer({ source: land, style: new Style({ fill: new Fill({ color: '#38525e' }), stroke: new Stroke({ color: '#a5bec9', width: 1 }) }) }), graticuleLayer, new VectorLayer({ source: new VectorSource({ features: contextFeatures }), style: new Style({ stroke: new Stroke({ color: contextMode === 'plan' ? '#e9e6dc' : '#a5bec9', width: 2.5, lineDash: [10, 7] }) }) }), new VectorLayer({ className: 'schematic-route-layer', updateWhileAnimating: true, updateWhileInteracting: true, source: new VectorSource({ features: [new Feature(line)] }), style: new Style({ stroke: new Stroke({ color: '#c5a16a', width: 2.5, lineDash: [6, 8] }) }) }), pointLayer], view: new View({ projection, center: fromLonLat([-43, -63], projection), zoom: projection === 'EPSG:3031' ? 2.4 : 2, minZoom: 0, maxZoom: 10 }) });
    instance.on('singleclick', e => { instance.forEachFeatureAtPixel(e.pixel, feature => { const id = feature.get('id'); if (id) select.current?.(id); return Boolean(id); }, { hitTolerance: 16 }); });
    map.current = instance;
    return () => { land.un('featuresloaderror', failure); land.un('featuresloadend', loaded); instance.dispose(); map.current = null; route.current = null; points.current = null; grid.current = null; };
  }, [locale, projection, contextMode]);
  // A regional polar view cannot navigate to Britain; Mercator cannot display the pole.
  const lon = projection === 'EPSG:3031' && center[1] > -50 ? -45 : center[0], lat = projection === 'EPSG:3031' && center[1] > -50 ? -73 : Math.max(projection === 'EPSG:3857' ? -84 : -90, center[1]);
  useEffect(() => {
    const view = map.current?.getView(); if (!view) return;
    view.cancelAnimations(); const destination = fromLonLat([lon, lat], projection);
    const fitIds = contextMode === 'actual' ? ['south-georgia', 'elephant-island', 'weddell-sea'] : contextMode === 'plan' ? ['weddell-sea', 'south-pole', 'ross-sea'] : contextMode === 'voyage' ? ['south-georgia', 'elephant-island'] : [];
    if (fitIds.length) {
      const coordinates = places.features.filter(p => fitIds.includes(p.properties.id) && (projection === 'EPSG:3031' || p.geometry.coordinates[1] > -85)).map(p => fromLonLat(p.geometry.coordinates, projection));
      const fit = () => view.fit(new LineString(coordinates), { size: map.current?.getSize(), padding: contextMode === 'voyage' ? (innerWidth <= 900 ? [35, 35, 130, 180] : [90, 100, 110, innerWidth * .4]) : (innerWidth <= 900 ? [125, 35, bottomInset, 35] : [95, 45, bottomInset, 45]), maxZoom: 4, duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900 });
      fit(); const observer = new ResizeObserver(fit); if (host.current) observer.observe(host.current);
      return () => { observer.disconnect(); view.cancelAnimations(); };
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { view.setCenter(destination); view.setZoom(zoom); }
    else view.animate({ center: destination, zoom, duration: 900 });
    return () => view.cancelAnimations();
  }, [lon, lat, zoom, projection, contextMode, bottomInset]);
  useEffect(() => { grid.current?.setVisible(graticule); }, [graticule, projection, contextMode]);
  useEffect(() => {
    const coordinates = routeData.features[0].geometry.coordinates.map(p => fromLonLat(p, projection));
    const full = new LineString(coordinates), p = contextMode === 'plan' || contextMode === 'world' ? 0 : Math.min(1, Math.max(0, routeProgress));
    route.current?.setCoordinates(p > 0 ? [coordinates[0], full.getCoordinateAt(p)] : []);
  }, [routeProgress, projection, contextMode]);
  return <div className={`narrative-map ${className}`} data-projection={projection} data-map-state={failed ? 'failed' : ready ? 'ready' : 'loading'} aria-busy={!ready && !failed}><div ref={host} className="narrative-map-canvas" tabIndex={0} role="region" aria-label={locale === 'zh' ? '探险地理地图，可拖动、双指缩放及选择地点' : 'Expedition geography map: drag, pinch and select places'} />{failed ? <p className="map-load-error" role="status">{locale === 'zh' ? '底图暂不可用；地点、时间轴与来源仍可阅读。' : 'Basemap unavailable; places, timeline and sources remain readable.'}</p> : null}</div>;
}
