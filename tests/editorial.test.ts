import {test} from 'node:test';
import assert from 'node:assert/strict';
import chapters from '../public/data/narrative/chapters.json';
import {eventById,eventForHash,expeditionEvents,calendarDay} from '../src/engines/narrative-timeline';
import sources from '../public/data/narrative/sources.json';
test('twelve original chapters have directly readable bilingual substance, further context and traceable locators',()=>{
 assert.equal(chapters.length,12);assert.deepEqual(chapters.map(c=>c.number),Array.from({length:12},(_,i)=>i+1));
 for(const c of chapters){for(const locale of ['zh','en'] as const){assert.ok(c.paragraphs[locale].length>=3);assert.ok(c.paragraphs[locale].every(p=>p.length>55));assert.ok(c.details[locale].length>=2);assert.ok(c.geography.answer[locale]);}assert.ok(c.visual);assert.ok(c.sourceLocators.length);assert.ok(c.sourceIds.every(id=>sources.some(s=>s.id===id)));assert.equal(eventById(c.eventId)?.chapterId,c.id);}
});
test('major event ordering distinguishes abandonment, sinking, marches, boats, landfall and rescue',()=>{
 for(let i=1;i<expeditionEvents.length;i++)assert.ok(calendarDay(expeditionEvents[i].historicalDateOrRange.start)>=calendarDay(expeditionEvents[i-1].historicalDateOrRange.start));
 assert.equal(eventById('abandon')!.date,'1915-10-27');assert.equal(eventById('sinking')!.date,'1915-11-21');assert.equal(eventById('second-march')!.date,'1915-12-23');assert.equal(eventById('patience')!.date,'1915-12-29');
 assert.notEqual(eventById('ice-departure')!.chapterId,eventById('caird')!.chapterId);assert.equal(eventById('ice-departure')!.groupState!.branches[0].count,28);assert.deepEqual(eventById('caird')!.groupState!.branches.map(b=>b.count),[6,22]);
});
test('legacy chapter, interaction and event links remain meaningful after editorial expansion',()=>{
 for(const hash of ['into-the-unknown','trapped','the-long-winter','abandon-ship','survival-on-ice','elephant-island','the-impossible-voyage','after-a-century','event-sinking','event-crossing','journey-to-antarctica','trapped-in-ice','impossible-crossing','the-descent','epilogue'])assert.ok(eventForHash('#'+hash),hash);
 assert.equal(eventForHash('#after-a-century')?.id,'rescue');assert.equal(eventForHash('#epilogue')?.id,'rediscovery');
});
