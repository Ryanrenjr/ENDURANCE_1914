import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import terrain from '../public/data/terrain-assets.json';
import fonts from '../public/data/font-assets.json';
import photos from '../public/data/release-photographs.json';
import rights from '../public/data/rights-review.json';
test('release terrain and font bytes match provenance manifests and font licences are retained',()=>{
  for(const asset of [...terrain.outputs,...fonts]) assert.equal(createHash('sha256').update(readFileSync(`public${asset.src}`)).digest('hex'),asset.sha256);
  for(const font of fonts) assert.match(readFileSync(`public${font.licenseFile}`,'utf8'),/SIL OPEN FONT LICENSE/i);
  assert.deepEqual(terrain.outputs.map(a=>a.projection),['EPSG:3031','EPSG:3857']); assert.match(terrain.authenticity,/not satellite photography, 1915 ice/);
});
test('modern visual derivatives preserve credits and historical regional uncertainty is never upgraded to global clearance',()=>{
  assert.equal(photos.length,5);
  for(const photo of photos){assert.equal(photo.licenseUrl.replace(/\/$/,''),photo.id==='modern-southern-ocean'?'https://creativecommons.org/licenses/by/3.0':'https://creativecommons.org/licenses/by-sa/2.0'); assert.ok(photo.title); assert.ok(photo.originalSha256); for(const output of photo.outputs) assert.equal(createHash('sha256').update(readFileSync(output.file)).digest('hex'),output.sha256);}
  const historical=rights.assets.filter(a=>a.historical);assert.equal(historical.length,6);assert.ok(historical.every(a=>a.globalClearance===false&&a.publicationClearance==='regional-evidence-only'));
});
