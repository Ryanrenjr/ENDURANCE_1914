import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calendarDay, eventById, eventForHash, expeditionEvents, historicalPosition, narrativeEvents, timelineEnd, timelineStart } from '../src/engines/narrative-timeline';
import { useExpeditionStore } from '../src/stores/expedition-store';
import sources from '../public/data/narrative/sources.json';
test('historical axis uses actual calendar days and excludes the modern epilogue', () => {
  assert.equal(timelineEnd - timelineStart, 753);
  assert.equal(historicalPosition(eventById('expedition-start')!)!.start, 0);
  assert.equal(historicalPosition(eventById('rescue')!)!.start, 1);
  const a = historicalPosition(eventById('landfall')!)!.start, b = historicalPosition(eventById('caird')!)!.start;
  assert.ok(Math.abs((b - a) * 753 - 9) < 1e-9);
  assert.equal(historicalPosition(eventById('rediscovery')!), null);
  assert.equal(expeditionEvents.length, 13);
  const winter = historicalPosition(eventById('winter')!)!; assert.ok(winter.end > winter.start);
  assert.equal(calendarDay('1915-01', true) - calendarDay('1915-01'), 30);
  assert.equal(eventById('beset')!.historicalDateOrRange.precision, 'month');
});
test('all event snapshots preserve party totals, bilingual context, source and chapter identity', () => {
  const store = useExpeditionStore.getState(); store.setMode('story');
  for (const event of narrativeEvents) {
    if (event.era === 'expedition') { assert.ok(event.groupState); assert.equal(event.groupState.branches.reduce((n, b) => n + b.count, 0), 28); }
    else assert.equal(event.groupState, null, '2022 has no live 1916 party state');
    assert.ok(event.summary.en && event.summary.zh && event.currentObjective.en && event.nextCause.zh);
    assert.ok(event.sourceIds.every(id => sources.some(s => s.id === id)));
    store.selectNarrativeEvent(event.id, 'story'); const current = useExpeditionStore.getState();
    assert.equal(current.activeChapterId, event.chapterId); assert.equal(current.activeEventId, event.id);
    assert.deepEqual(current.historicalDateOrRange, event.historicalDateOrRange); assert.deepEqual(current.activeMapRegion, event.activeMapRegion);
    assert.equal(eventForHash(`#${event.anchorId}`)?.id, event.id);
  }
  assert.deepEqual(eventById('caird')!.groupState!.branches.map(b => b.count), [6,22]);
  assert.deepEqual(eventById('crossing')!.groupState!.branches.map(b => b.count), [3,3,22]);
  assert.match(eventById('south-georgia-landfall')!.groupState!.branches[0].label.en, /Ashore/);
});
test('reading progress and inactive owners cannot alter historical time; invalid IDs are ignored', () => {
  const store = useExpeditionStore.getState(); store.setMode('story'); store.selectNarrativeEvent('caird', 'story');
  const before = useExpeditionStore.getState(); store.setReadingProgress(.9, .5);
  store.selectNarrativeEvent('rediscovery', 'explore'); store.selectNarrativeEvent('missing', 'story');
  const after = useExpeditionStore.getState(); assert.equal(after.activeEventId, 'caird'); assert.deepEqual(after.historicalDateOrRange, before.historicalDateOrRange); assert.equal(after.readingProgress, .5);
  store.setMode('explore'); store.selectNarrativeEvent('crossing', 'explore'); assert.equal(useExpeditionStore.getState().activeEventId, 'crossing');
});
