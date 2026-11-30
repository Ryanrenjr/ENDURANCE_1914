import { test } from 'node:test';
import assert from 'node:assert/strict';
import chapters from '../public/data/narrative/chapters.json';
import events from '../public/data/narrative/historical-events.json';
import photos from '../public/data/narrative/photographs.json';
import places from '../public/data/narrative/locations.json';
import routes from '../public/data/narrative/narrative-route.json';
import sources from '../public/data/narrative/sources.json';
import { useExpeditionStore } from '../src/stores/expedition-store';
test('twelve bilingual chapters have valid public evidence and photo references', () => {
  assert.equal(chapters.length, 12); assert.equal(new Set(chapters.map(c => c.id)).size, 12);
  for (const c of chapters) {
    assert.ok(c.title.en && c.title.zh && c.paragraphs.en.length >= 3 && c.paragraphs.zh.length >= 3);
    assert.ok(events.some(e => e.id === c.eventId));
    assert.ok(places.features.some(p => p.properties.id === c.locationId));
    assert.ok(c.sourceIds.every(id => sources.some(s => s.id === id)));
    if (c.photoId) assert.ok(photos.some(p => p.id === c.photoId && p.verification === 'verified'));
  }
  assert.ok(places.features.every(p => p.properties.rights === 'CC0' && p.properties.notHistoricalShipPosition));
  assert.ok(routes.features.every(r => r.properties.classification === 'schematic' && r.properties.notHistoricalTrack));
});
test('story chapter synchronization preserves Explore time ownership', () => {
  const s = useExpeditionStore.getState(); s.setMode('explore'); s.setProgress(.3, 'explore');
  s.setNarrativeChapter(chapters[6].id, .8); assert.equal(useExpeditionStore.getState().progress, .3);
  s.setMode('story'); s.setNarrativeChapter(chapters[6].id, .8);
  assert.equal(useExpeditionStore.getState().chapterId, chapters[6].id); assert.equal(useExpeditionStore.getState().progress, .8);
});
