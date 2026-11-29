import{test}from'node:test';import assert from'node:assert/strict';
import{resolveSiteOrigin}from'../src/lib/site-origin';
test('unknown domain never creates a public origin or indexing permission',()=>{
 assert.deepEqual(resolveSiteOrigin({}),{origin:undefined,index:false});
 assert.throws(()=>resolveSiteOrigin({VERCEL_ENV:'production'}),/confirmed SITE_URL/);
 for(const SITE_URL of ['https://user:pass@host.test','https://host.test/path','https://host.test/?secret=1','javascript:alert(1)']) assert.throws(()=>resolveSiteOrigin({SITE_URL}));
 assert.throws(()=>resolveSiteOrigin({VERCEL_ENV:'production',SITE_URL:'https://release-fixture.test'}),/confirmed public HTTPS/);
});
test('explicit local fixture and actual preview environment stay unindexed by default',()=>{
 assert.deepEqual(resolveSiteOrigin({SITE_URL:'https://release-fixture.test'}),{origin:'https://release-fixture.test',index:false});
 assert.deepEqual(resolveSiteOrigin({VERCEL_ENV:'preview',VERCEL_URL:'preview-fixture.test',SITE_INDEXING:'enabled'}),{origin:'https://preview-fixture.test',index:false});
});
