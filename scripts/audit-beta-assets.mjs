import {readFile,readdir,stat,mkdir,writeFile} from 'node:fs/promises';
const rights=JSON.parse(await readFile('public/data/publication-rights.json','utf8'));
const failures=[],assetRoot=process.argv.includes('--output')?'out':'public';
for(const folder of [`${assetRoot}/images/historical`,`${assetRoot}/images/documentary`]){
 const files=await readdir(folder).catch(()=>[]);for(const file of files)if(!file.startsWith('.'))failures.push(`${folder}/${file}: held historical media must not ship`);
}
const documented=new Set(rights.records.flatMap(r=>r.shippedImageFiles??[]));
let checkedImageFiles=0;
for(const file of await readdir(`${assetRoot}/images`,{recursive:true})){
 const p=`${assetRoot}/images/${file.replaceAll('\\','/')}`;
 if((await stat(p)).isFile()&&!file.endsWith('.gitkeep')){checkedImageFiles++;if(!documented.has(p.replace(/^out\//,'public/')))failures.push(`${p}: not recorded in publication rights`);}
}
for(const name of ['public/data/assets-manifest.json','public/data/narrative/photographs.json']){const data=JSON.parse(await readFile(name,'utf8'));for(const a of data.assets??data)if(a.category==='historical'&&(a.publicationStatus!=='external-only'||a.src||a.mobileSrc||a.srcSet))failures.push(`${a.id}: historical image not isolated`);}
for(const r of rights.records.filter(r=>r.publicationStatus==='external-only'))if(r.websiteDisplay!=='external-link-only'||r.socialVideo!=='excluded'||r.shippedImageFiles.length)failures.push(`${r.id}: inconsistent exclusion`);
const result={reviewedAt:'2026-11-29',assetRoot,documentedAssetFiles:documented.size,checkedImageFiles,failures,passed:failures.length===0};
await mkdir('docs/performance/phase-07',{recursive:true});await writeFile(`docs/performance/phase-07/asset-audit${assetRoot==='out'?'-export':''}.json`,JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result));if(failures.length)process.exitCode=1;
