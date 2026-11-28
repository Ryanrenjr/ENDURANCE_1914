import proj4 from 'proj4';
import { register } from 'ol/proj/proj4';
import { get } from 'ol/proj';
export const polarDefinition = '+proj=stere +lat_0=-90 +lat_ts=-71 +lon_0=0 +datum=WGS84 +units=m +no_defs +type=crs';
export function registerProjections() {
  proj4.defs('EPSG:3031', polarDefinition); register(proj4);
  // Custom projections need geographic bounds for OpenLayers graticule rendering.
  const polar = get('EPSG:3031');
  polar?.setWorldExtent([-180, -90, 180, -60]);
  polar?.setExtent([-3333134, -3333134, 3333134, 3333134]);
}
