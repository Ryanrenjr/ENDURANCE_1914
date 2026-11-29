// Publication isolation only: do not execute, change or delete the research original.
import{readFile,writeFile,mkdir}from'node:fs/promises';import{createHash}from'node:crypto';import{execFileSync}from'node:child_process';import{resolve}from'node:path';
const path='research/notebooks/01_data_exploration.ipynb',original=await readFile(path),notebook=JSON.parse(original);
for(const cell of notebook.cells)if(cell.cell_type==='code'){cell.outputs=[];cell.execution_count=null;}
await writeFile('research/notebooks/01_data_exploration.template.ipynb',JSON.stringify(notebook,null,2)+'\n');
execFileSync('git',['-c',`safe.directory=${resolve('.').replaceAll('\\','/')}`,'rm','--cached','--ignore-unmatch','--',path],{stdio:'pipe'});
const after=await readFile(path);if(!original.equals(after))throw new Error('Research original changed');
await mkdir('docs/performance/phase-07',{recursive:true});await writeFile('docs/performance/phase-07/notebook-isolation.json',JSON.stringify({purpose:'Publication packaging only; no research executed',originalPreserved:true,sha256:createHash('sha256').update(original).digest('hex'),publicTemplate:'research/notebooks/01_data_exploration.template.ipynb',templateOutputs:0,historyRewritten:false},null,2)+'\n');
console.log('Original executed notebook unchanged; output-free template prepared');
