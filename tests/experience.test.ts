import { test } from 'node:test';
import assert from 'node:assert/strict';
import { depthAt, globePosition, voyageDateAt } from '../src/engines/experience';
import { useExpeditionStore } from '../src/stores/expedition-store';
test('illustrative progress clamps depth and preserves documented voyage endpoints', () => {
  assert.equal(depthAt(-1), 0); assert.equal(depthAt(1), 3008); assert.equal(depthAt(2), 3008); assert.equal(depthAt(NaN), 0);
  assert.equal(voyageDateAt(0), '1916-04-24'); assert.equal(voyageDateAt(1), '1916-05-10');
  const greenwich = globePosition(0, 0); assert.ok(Math.abs(greenwich[0] - 1) < 1e-12);
  const east = globePosition(90, 0); assert.ok(Math.abs(east[2] + 1) < 1e-12);
  const south = globePosition(0, -90); assert.ok(south[1] < -.996 && south[1] > -.997);
});
test('public Explore events cannot steal Story time', () => {
  const store = useExpeditionStore.getState(); store.setMode('story'); store.setNarrativeChapter('trapped', .2);
  store.setPublicEvent('rediscovery', 'after-a-century', 1); assert.equal(useExpeditionStore.getState().chapterId, 'trapped');
  store.setMode('explore'); store.setPublicEvent('rediscovery', 'after-a-century', 1);
  assert.equal(useExpeditionStore.getState().publicEventId, 'rediscovery'); assert.equal(useExpeditionStore.getState().progress, 1);
});
