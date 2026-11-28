import { test } from 'node:test';
import assert from 'node:assert/strict';
import proj4 from 'proj4';
import { transform, get } from 'ol/proj';
import { registerProjections } from '../src/engines/map';
import { useExpeditionStore } from '../src/stores/expedition-store';
import { canPublish } from '../src/engines/science';
test('EPSG:3031 registers in OpenLayers and round-trips geographic coordinates', () => {
  registerProjections(); assert.ok(get('EPSG:3031'));
  const pole = proj4('EPSG:4326', 'EPSG:3031', [0, -90]); assert.ok(Math.hypot(...pole) < 0.001);
  const atStandardParallel = transform([0, -71], 'EPSG:4326', 'EPSG:3031');
  assert.ok(Math.abs(atStandardParallel[0]) < 0.001); assert.ok(Math.abs(atStandardParallel[1] - 2082760.1085) < 1);
  const result = transform(atStandardParallel, 'EPSG:3031', 'EPSG:4326'); assert.ok(Math.abs(result[1] + 71) < 1e-8);
});
test('only the active mode owns time; progress clamps and derives chapter', () => {
  const s = useExpeditionStore.getState(); s.setMode('explore'); s.setProgress(0.2, 'explore'); s.setProgress(0.8, 'story'); assert.equal(useExpeditionStore.getState().progress, 0.2);
  s.setMode('story'); s.setProgress(2, 'story'); assert.equal(useExpeditionStore.getState().progress, 1); assert.equal(useExpeditionStore.getState().chapterId, 'methodology');
  s.setProgress(Number.NaN, 'story'); assert.equal(useExpeditionStore.getState().progress, 0);
});
test('unverified provenance cannot pass publication gate', () => { assert.equal(canPublish({ sourceId: 'test-only', kind: 'Illustrative', verification: 'unverified', rights: 'cleared' }), false); });
