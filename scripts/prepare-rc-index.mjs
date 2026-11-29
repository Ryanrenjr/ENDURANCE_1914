// Remove generated capture binaries from Git's index only; local evidence stays intact.
import{execFileSync}from'node:child_process';import{stat,mkdir,writeFile}from'node:fs/promises';import{resolve}from'node:path';
const root=resolve('.').replaceAll('\\','/'),args=['-c',`safe.directory=${root}`,'-c','core.safecrlf=false'];
const paths=execFileSync('git',[...args,'ls-files','-z','docs/screenshots','docs/recordings'],{encoding:'utf8'}).split('\0').filter(p=>/\.(png|jpe?g|webp|avif|mp4|webm)$/i.test(p));
let bytes=0;for(const p of paths)bytes+=(await stat(p)).size;
if(paths.length)execFileSync('git',[...args,'rm','--cached','--ignore-unmatch','--',...paths],{stdio:'pipe'});
for(const p of paths)await stat(p);
await mkdir('docs/performance/phase-07',{recursive:true});await writeFile('docs/performance/phase-07/index-isolation.json',JSON.stringify({checkedAt:'2026-11-29',removedCapturePaths:paths.length,localBytesPreserved:bytes,localFilesPreserved:true,historyRewritten:false},null,2)+'\n');
console.log('Capture binaries removed from index only:',paths.length,'; local files preserved:',bytes,'bytes');
