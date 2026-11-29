// Browser-only shared cartographic treatment. No historical reconstruction.
import ImageLayer from 'ol/layer/Image';
import Static from 'ol/source/ImageStatic';
import type { ProjectionCode } from '@/types/expedition';
import terrain from '../../public/data/terrain-assets.json';
export function createReliefLayer(projection: ProjectionCode, retry = 0) {
  const asset = terrain.outputs.find(output => output.projection === projection)!;
  return new ImageLayer({ className: 'modern-relief-layer', source: new Static({ url: asset.src + (retry ? `?mapRetry=${retry}` : ''), projection, imageExtent: asset.extent, interpolate: true, attributions: 'Natural Earth / modern shaded relief and ocean bottom' }) });
}
export function coastUrl(projection: ProjectionCode) { return projection === 'EPSG:3031' ? '/data/polar-land-50m.geojson' : '/data/land-50m.geojson'; }
