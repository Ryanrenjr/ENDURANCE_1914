import{test}from'node:test';import assert from'node:assert/strict';import{existsSync}from'node:fs';
import rights from'../public/data/publication-rights.json';
import photos from'../public/data/narrative/photographs.json';
test('Beta shipping policy retains six external historical records without embedded or local images',()=>{
 const held=photos.filter(p=>p.category==='historical');assert.equal(held.length,6);
 for(const p of held){assert.equal(p.publicationStatus,'external-only');assert.equal('src' in p,false);assert.ok(p.sourceUrl.startsWith('https:'));for(const output of p.outputs)assert.equal(existsSync(output.file),false);}
 for(const r of rights.records.filter(r=>r.publicationStatus==='external-only')){assert.equal(r.websiteDisplay,'external-link-only');assert.equal(r.socialVideo,'excluded');}
});
