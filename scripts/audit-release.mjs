// Local publication-surface check. Reports paths/counts, never matched secret values.
import { execFileSync } from 'node:child_process';
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
const root=resolve('.').replaceAll('\\','/');
const flag=process.argv.indexOf('--phase'),phase=flag<0?'phase-07':process.argv[flag+1];
if(!['phase-06','phase-07'].includes(phase))throw new Error('Use --phase phase-06 or phase-07');
const paths=execFileSync('git',['-c',`safe.directory=${root}`,'-c','core.safecrlf=false','ls-files','--cached','--others','--exclude-standard'],{encoding:'utf8'}).trim().split(/\r?\n/).filter(Boolean);
const forbidden=paths.filter(p=>/^(?:\.env(?!\.example$)|\.tools\/|\.venv\/|\.vercel\/|node_modules\/|out\/|\.next\/)/.test(p)||p.startsWith('research/data/')&&!['research/data/README.md','research/data/.gitkeep'].includes(p)||(/^research\/notebooks\/.*\.ipynb$/.test(p)&&!p.endsWith('.template.ipynb'))||/^docs\/(recordings|screenshots)\/.*\.(png|jpe?g|webp|avif|mp4|webm)$/i.test(p));
const suspicious=[];
for(const p of paths){if(!['.ts','.tsx','.js','.mjs','.py','.json','.md','.yml','.yaml','.toml','.env'].includes(extname(p)))continue;
 const text=await readFile(p,'utf8');
 if(/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|AKIA[0-9A-Z]{16}/.test(text))suspicious.push(p);
}
for(const p of paths.filter(p=>p.endsWith('.template.ipynb'))){const n=JSON.parse(await readFile(p,'utf8'));if(n.cells.some(c=>c.cell_type==='code'&&(c.outputs?.length||c.execution_count!==null)))forbidden.push(`${p}: executed outputs in public template`);}
const publicData=await readdir('public/data',{recursive:true});
const changed=execFileSync('git',['-c',`safe.directory=${root}`,'-c','core.safecrlf=false','diff','--name-only','HEAD'],{encoding:'utf8'}).trim().split(/\r?\n/);
const forbiddenPublic=publicData.filter(p=>/(?:candidate_observations|normalized_observations|cross_source_conflicts|verification_records|oldweather.*\.csv)/i.test(p));
const report={checkedAt:'2026-11-29',scope:'Tracked + nonignored working files; high-confidence token patterns only, not a comprehensive secret-scanner or legal audit',candidateFileCount:paths.length,forbiddenPaths:forbidden,suspiciousSecretPaths:suspicious,forbiddenPublicResearchPaths:forbiddenPublic,researchFilesChanged:changed.some(p=>p.startsWith('research/')),remoteMutationPerformed:false,passed:!forbidden.length&&!suspicious.length&&!forbiddenPublic.length};
await mkdir(`docs/performance/${phase}`,{recursive:true});await writeFile(`docs/performance/${phase}/publication-audit.json`,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));if(!report.passed)process.exitCode=1;
