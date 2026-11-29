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
import { coastUrl, createReliefLayer } from '@/engines/map-art';
import { MapCredit } from './map-credit';
import type { Locale, ProjectionCode } from '@/types/expedition';
const stages = ['world', 'antarctica', 'weddell'] as const;
export function GeographicCamera({ locale, drivenStage }: { locale: Locale; drivenStage?: typeof stages[number] }) {
  const host = useRef<HTMLDivElement>(null), map = useRef<Map | null>(null);
  const [stage, setStage] = useState<typeof stages[number]>('antarctica');
  const [failed, setFailed] = useState(false), [reliefState,setReliefState] = useState('loading');
  const projection: ProjectionCode = stage === 'world' ? 'EPSG:3857' : 'EPSG:3031';
  useEffect(() => { if (drivenStage) queueMicrotask(() => setStage(drivenStage)); }, [drivenStage]);
  useEffect(() => {
    let alive=true;
    queueMicrotask(()=>{if(alive){setFailed(false);setReliefState('loading');}});
    try {
      registerProjections();
      const source = new VectorSource({ url: coastUrl(projection), format: new GeoJSON(), wrapX: false });
      const relief = createReliefLayer(projection), raster=relief.getSource()!;
      const failure=()=>{if(alive)setFailed(true);}, rasterFailure=()=>{if(alive)setReliefState('failed');}, loaded=()=>{if(alive)setReliefState('ready');};
      source.on('featuresloaderror',failure);raster.on('imageloadend',loaded);raster.on('imageloaderror',rasterFailure);
      const instance = new Map({ interactions: defaultInteractions({ mouseWheelZoom: false }), target: host.current!, controls: [], layers: [relief,new VectorLayer({ source, style: new Style({ fill: new Fill({ color: '#a5bec909' }), stroke: new Stroke({ color: '#c3d5db77', width: .8 }) }) })], view: new View({ projection, center: [0, 0], zoom: 1.2 }) });
      map.current=instance;
      return()=>{alive=false;source.un('featuresloaderror',failure);raster.un('imageloadend',loaded);raster.un('imageloaderror',rasterFailure);instance.dispose();map.current=null;};
    }catch{queueMicrotask(()=>{if(alive)setFailed(true);});return()=>{alive=false;};}
  },[projection]);
  useEffect(()=>{
    const view=map.current?.getView();if(!view)return;
    view.cancelAnimations();const center=stage==='world'?fromLonLat([-20,-15],projection):stage==='weddell'?fromLonLat([-40,-72],projection):[0,0];const zoom=stage==='world'?.65:stage==='weddell'?2.7:1.2;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    host.current?.setAttribute('data-camera-state',reduced?'idle':'moving');
    if(reduced){view.setCenter(center);view.setZoom(zoom);}else view.animate({center,zoom,duration:1000},()=>host.current?.setAttribute('data-camera-state','idle'));
    return()=>view.cancelAnimations();
  },[stage,projection]);
  return <div className="geographic-camera" data-projection={projection} data-terrain-state={reliefState}><div ref={host} className="geographic-canvas" tabIndex={0} role="region" aria-label={locale === 'zh' ? '现代地形与地理尺度预览' : 'Modern relief and geographic scale preview'} /><div className="camera-stages" aria-label={locale==='zh'?'地理尺度':'Geographic scale'}>{stages.map((id,i)=><button key={id} aria-pressed={stage===id} onClick={()=>setStage(id)}>{(locale==='zh'?['世界平面图','南极大陆','威德尔海']:['World map','Antarctica','Weddell Sea'])[i]}</button>)}</div><p className="camera-note">{locale==='zh'?'现代地理背景 · 非1915年冰况':'MODERN GEOGRAPHY · NOT 1915 ICE'}{failed?(locale==='zh'?' · 海岸暂不可用':' · Coastline unavailable'):''}</p><MapCredit locale={locale} /></div>;
}
