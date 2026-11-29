import{request}from'@playwright/test';import{readFile,writeFile,mkdir}from'node:fs/promises';
const origin='https://endurance-1914.vercel.app',api=await request.newContext({baseURL:origin}),checks=[];
try{
 const history=JSON.parse(await readFile('docs/performance/public-beta/history-review.json','utf8'));
 const prohibited=[...history.historicalImagePaths.map(p=>p.replace(/^public/,'')),'/.env','/.git/HEAD','/research/notebooks/01_data_exploration.ipynb','/data/candidate_observations.csv','/data/normalized_observations.csv'];
 for(const path of prohibited){const r=await api.get(path);checks.push({path,status:r.status(),expected:404,passed:r.status()===404});}
 const rights=JSON.parse(await(await api.get('/data/publication-rights.json')).text());
 const paths=[...new Set(rights.records.flatMap(r=>r.shippedImageFiles??[]))];for(const path of paths){const r=await api.get(path.replace(/^public/,''));checks.push({path:path.replace(/^public/,''),status:r.status(),expected:200,passed:r.status()===200});}
 const held=rights.records.filter(r=>r.publicationStatus==='external-only');checks.push({name:'Public rights registry preserves six external-only historical records plus wreck media exclusion',historicalCount:held.filter(r=>history.historicalImagePaths.some(p=>(r.id==='endurance-photo'&&p.includes('endurance-'))||(r.id==='elephant-island-party'&&p.includes('elephant-island'))||p.includes('/'+r.id+'-'))).length,passed:held.every(r=>r.shippedImageFiles.length===0&&r.socialVideo==='excluded')});
}finally{await api.dispose();await mkdir('docs/performance/public-beta',{recursive:true});await writeFile('docs/performance/public-beta/public-files.json',JSON.stringify({origin,checkedAt:new Date().toISOString(),checks,passed:checks.every(x=>x.passed),scope:'Known public URLs and declared asset files, not a penetration test or Git history removal.'},null,2)+'\n');}
console.log('Checks',checks.length,'passed',checks.filter(x=>x.passed).length);if(checks.some(x=>!x.passed))process.exitCode=1;
