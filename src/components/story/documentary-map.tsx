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
import { Style, Fill, Stroke, Circle as CircleStyle, Text } from 'ol/style';
import { defaults } from 'ol/interaction/defaults';
import { fromLonLat } from 'ol/proj';
import gsap from 'gsap';
import { registerProjections } from '@/engines/map';
import { useExpeditionStore } from '@/stores/expedition-store';
import chaptersData from '../../../public/data/narrative/chapters.json';
import places from '../../../public/data/narrative/locations.json';
import routes from '../../../public/data/narrative/narrative-route.json';
import type { Locale } from '@/types/expedition';
import type { NarrativeChapter } from '@/types/narrative';
import 'ol/ol.css';
const chapters = chaptersData as NarrativeChapter[];
export default function DocumentaryMap({ locale, resetToken }: { locale: Locale; resetToken: number }) {
  const host = useRef<HTMLDivElement>(null); const map = useRef<Map | null>(null);
  const route = useRef<Feature<LineString> | null>(null); const labels = useRef<VectorSource | null>(null);
  const [failed, setFailed] = useState(false);
  const chapterId = useExpeditionStore(s => s.chapterId);
  useEffect(() => {
    registerProjections();
    const geography = new VectorSource({ url: '/data/antarctica-110m.geojson', format: new GeoJSON(), wrapX: false });
    geography.once('featuresloaderror', () => setFailed(true));
    const points = new VectorSource({ features: places.features.map(place => {
      const f = new Feature(new Point(fromLonLat(place.geometry.coordinates, 'EPSG:3031')));
      f.setProperties({ id: place.properties.id, label: place.properties.name[locale] }); return f;
    }) }); labels.current = points;
    const line = new Feature(new LineString([])); route.current = line;
    const instance = new Map({ target: host.current!, controls: [], interactions: defaults({ mouseWheelZoom: false, pinchRotate: false }),
      layers: [new VectorLayer({ source: geography, style: new Style({ fill: new Fill({ color: '#243b49' }), stroke: new Stroke({ color: '#a5bec980', width: 1 }) }) }),
        new VectorLayer({ source: new VectorSource({ features: [line] }), style: new Style({ stroke: new Stroke({ color: '#c5a16a', width: 2, lineDash: [5, 8] }) }) }),
        new VectorLayer({ source: points, declutter: true, style: feature => new Style({ image: new CircleStyle({ radius: 4, fill: new Fill({ color: '#c5a16a' }), stroke: new Stroke({ color: '#0b1520', width: 2 }) }), text: new Text({ text: feature.get('label'), font: '13px Arial', offsetY: -18, fill: new Fill({ color: '#e9e6dc' }), stroke: new Stroke({ color: '#0b1520', width: 4 }) }) }) })],
      view: new View({ projection: 'EPSG:3031', center: fromLonLat([-36, -62], 'EPSG:3031'), zoom: 1.6, minZoom: 1, maxZoom: 8 }) });
    map.current = instance;
    return () => { instance.dispose(); map.current = null; labels.current = null; route.current = null; };
  }, [locale]);
  useEffect(() => {
    const chapter = chapters.find(c => c.id === chapterId) ?? chapters[0];
    const view = map.current?.getView(); if (!view) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    view.cancelAnimations();
    const center = fromLonLat(chapter.camera.center, 'EPSG:3031');
    if (reduced) { view.setCenter(center); view.setZoom(chapter.camera.zoom); }
    else view.animate({ center, zoom: chapter.camera.zoom, duration: 1200 });
    const line = route.current; let tween: gsap.core.Tween | undefined;
    if (line) {
      if (chapter.number === 7) {
        const coords = routes.features[0].geometry.coordinates.map(p => fromLonLat(p, 'EPSG:3031'));
        // Reveal a labelled schematic connection. This is not a reconstructed vessel trajectory.
        const full = new LineString(coords); const progress = { value: reduced ? 1 : 0 };
        const draw = () => line.getGeometry()?.setCoordinates([coords[0], full.getCoordinateAt(progress.value)]);
        draw(); if (!reduced) tween = gsap.to(progress, { value: 1, duration: 1.8, ease: 'power1.inOut', onUpdate: draw });
      } else line.getGeometry()?.setCoordinates([]);
    }
    return () => { view.cancelAnimations(); tween?.kill(); };
  }, [chapterId, locale, resetToken]);
  return <div className="documentary-map" data-chapter={chapterId}><div ref={host} className="documentary-canvas" role="region" tabIndex={0} aria-label={locale === 'zh' ? '故事地理地图：可拖动和双指缩放' : 'Story geography map: drag and pinch to explore'} />{failed ? <p role="status">{locale === 'zh' ? '地理底图暂不可用，地点说明仍可阅读。' : 'Geography unavailable. Place descriptions remain readable.'}</p> : null}</div>;
}
