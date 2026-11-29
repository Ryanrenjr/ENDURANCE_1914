import {readFile,readdir,mkdir,writeFile} from 'node:fs/promises';
const app=JSON.parse(await readFile('package.json','utf8')),entries=[];
await mkdir('public/licenses/dependencies',{recursive:true});
for(const name of Object.keys(app.dependencies)){
  const folder=`node_modules/${name}`,pkg=JSON.parse(await readFile(`${folder}/package.json`,'utf8'));
  const files=(await readdir(folder)).filter(f=>/^licen[cs]e(?:\.|$)|^copying$/i.test(f));
  const links=[];
  if(name==='gsap'){
    const target='/licenses/dependencies/gsap-notice.txt';
    await writeFile(`public${target}`,`GSAP ${pkg.version}\nCopyright 2008-2026, GreenSock. All rights reserved.\nSubject to the terms at https://gsap.com/standard-license\nThis is a copyright/terms pointer, not a replacement licence.\n`);links.push(target);
  }
  for(const file of files){const target=`/licenses/dependencies/${name.replaceAll('/','-')}-${file}`;await writeFile(`public${target}`,await readFile(`${folder}/${file}`));links.push(target);}
  entries.push({name,version:pkg.version,license:pkg.license,noticeFiles:links,source:pkg.homepage??pkg.repository?.url??`https://www.npmjs.com/package/${name}`});
}
await writeFile('public/data/dependency-licenses.json',JSON.stringify(entries,null,2)+'\n');
console.log('Dependency licence entries:',entries.length);
