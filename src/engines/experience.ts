/** Presentation progress only. None of these functions reconstruct historical positions. */
export const unit = (value: number) => Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
export const MAX_DEPTH_METRES = 3008;
export const depthAt = (progress: number) => Math.round(MAX_DEPTH_METRES * unit(progress));
export function voyageDateAt(progress: number) {
  // Calendar labels between documented endpoints, NOT observed intermediate dates/positions.
  const day = Math.round(16 * unit(progress));
  return new Date(Date.UTC(1916, 3, 24 + day)).toISOString().slice(0, 10);
}
/** SphereGeometry uses +X at Greenwich and -Z at 90E for an equirectangular texture. */
export function globePosition(lon: number, lat: number, radius = 1): [number, number, number] {
  const lambda = lon * Math.PI / 180, phi = lat * Math.PI / 180;
  return [radius * Math.cos(phi) * Math.cos(lambda), radius * Math.sin(phi) * (1 - 1 / 298.257223563), -radius * Math.cos(phi) * Math.sin(lambda)];
}
