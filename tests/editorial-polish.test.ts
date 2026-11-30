import {test} from 'node:test';
import assert from 'node:assert/strict';
import chapters from '../public/data/narrative/chapters.json';
import evidence from '../public/data/narrative/editorial-evidence.json';
import geography from '../public/data/narrative/geography-distances.json';
import sources from '../public/data/narrative/sources.json';
import events from '../public/data/narrative/historical-events.json';

test('new historical details have resolvable passage locators and match the actual bilingual prose',()=>{
 assert.equal(evidence.claims.filter(c=>!('field' in c)).length,30);
 for(const claim of evidence.claims){
  const chapter=chapters.find(c=>c.id===claim.chapterId)!;
  const prose='field' in claim?chapter.details:chapter.paragraphs;
  for(const locale of ['zh','en'] as const)assert.equal(claim.summary[locale],prose[locale][claim.paragraphIndex]);
  for(const locator of claim.locators){assert.ok(sources.some(s=>s.id===locator.sourceId));assert.match(locator.sectionId,/^chapter-\d+$/);assert.match(locator.paragraphSha256,/^[a-f0-9]{64}$/);assert.ok(locator.locator.includes('paragraph beginning'));}
 }
 for(const chapter of chapters)for(const ref of chapter.sourceLocators)assert.ok(sources.some(s=>s.id===ref.sourceId));
 assert.equal(events[0].date,'1914-08-08');assert.equal(events[0].title.en,'Endurance leaves Plymouth');
});
test('modern geographic context cannot be mistaken for sailed distances or a new historical route',()=>{
 assert.equal(geography.coordinateOrder,'longitude, latitude in decimal degrees');assert.equal(geography.noInterpolation,true);assert.match(geography.method,/Geod.*WGS84/);
 assert.deepEqual(geography.distances.map(d=>d.displayKilometres),[1300,350,40]);
 for(const d of geography.distances){assert.equal(d.notHistoricalTrack,true);assert.match(d.meaning,/not distance sailed or walked/);assert.ok(d.distanceMetres>0);}
 assert.equal(geography.references['king-haakon-bay'].rights,'CC0');assert.equal(geography.references['deception-harbour'].rights,'CC0');
});
