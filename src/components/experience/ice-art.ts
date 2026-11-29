// Art parameters only. This is neither a force solver nor an observed ice field.
import type { Locale } from '@/types/expedition';
export function paintIce(ctx: CanvasRenderingContext2D, w: number, h: number, density: number, phase: number, locale: Locale) {
  ctx.clearRect(0,0,w,h);
  const water=ctx.createLinearGradient(0,0,w,h);water.addColorStop(0,'#193b4c');water.addColorStop(.45,'#0a2536');water.addColorStop(1,'#061823');ctx.fillStyle=water;ctx.fillRect(0,0,w,h);
  // Broad quiet water bands, no particles or fabricated observational values.
  for(let band=0;band<8;band++){
    ctx.beginPath();const y=h*(band/8)+Math.sin(phase+band)*12;ctx.moveTo(0,y);ctx.bezierCurveTo(w*.3,y-30,w*.6,y+35,w,y-8);ctx.strokeStyle=band%2?'#9abac008':'#020c1428';ctx.lineWidth=8+band*2;ctx.stroke();
  }
  const squeeze=density/100,columns=w<650?7:11,cell=w/columns,size=cell*(.15+squeeze*.34);
  const shipY=h*(w<650?.41:.49);
  for(let row=-1;row<h/cell+1;row++)for(let col=-1;col<=columns;col++){
    const value=Math.sin((row+30)*127.1+(col+30)*311.7)*43758.5453,seed=value-Math.floor(value);
    const x=col*cell+cell*(.2+seed*.6)+Math.sin(phase+row*1.5+seed*5)*cell*.16;
    const y=row*cell+cell*(.15+((seed*13)%1)*.7)+Math.cos(phase*.7+col+seed)*cell*.14;
    const gap=(1-squeeze)*w*.19;
    if(Math.abs(x-w/2)<gap+size*.5&&Math.abs(y-shipY)<h*.27)continue;
    const count=5+Math.floor(seed*6), random=(i:number)=>{const n=Math.sin(seed*819+i*79.3)*17458.1;return n-Math.floor(n);};
    const vertices=Array.from({length:count},(_,i)=>{const a=i*Math.PI*2/count+seed*5,r=size*(.65+seed*.55)*(.62+random(i)*.52);return[x+Math.cos(a)*r,y+Math.sin(a)*r*(.7+seed*.6)];});
    const outline=new Path2D();const last=vertices.at(-1)!;outline.moveTo((last[0]+vertices[0][0])/2,(last[1]+vertices[0][1])/2);
    vertices.forEach((v,i)=>{const next=vertices[(i+1)%vertices.length];outline.quadraticCurveTo(v[0],v[1],(v[0]+next[0])/2,(v[1]+next[1])/2);});outline.closePath();
    ctx.save();ctx.translate(2,5);ctx.fillStyle='#4d7786';ctx.shadowColor='#010b14aa';ctx.shadowBlur=9;ctx.shadowOffsetY=6;ctx.fill(outline);ctx.restore();
    const face=ctx.createLinearGradient(x-size,y-size,x+size,y+size);face.addColorStop(0,'#e4e8df');face.addColorStop(.55,`rgb(${184+seed*30},${205+seed*22},${212+seed*18})`);face.addColorStop(1,'#7babbc');ctx.fillStyle=face;ctx.fill(outline);ctx.strokeStyle='#e6efeb99';ctx.lineWidth=1.1;ctx.stroke(outline);
    ctx.save();ctx.clip(outline);
    for(let t=0;t<24;t++){const a=t*2.4+seed,r=size*.95*random(t+11);ctx.fillStyle=t%3?'#ffffff20':'#527e8a24';ctx.fillRect(x+Math.cos(a)*r,y+Math.sin(a)*r,1+random(t+30)*8,1+seed*2);}
    ctx.translate(x,y);ctx.rotate(seed*6.28);ctx.beginPath();ctx.moveTo(-size*.7,size*(seed-.5));ctx.lineTo(-size*.13,-size*.08);ctx.lineTo(size*.13,size*.02);ctx.lineTo(size*.65,-size*seed*.4);ctx.moveTo(-size*.13,-size*.08);ctx.lineTo(size*.08,-size*.45);ctx.strokeStyle='#557f8c55';ctx.lineWidth=.8;ctx.stroke();ctx.restore();
  }
  // Recognisable wooden three-masted ship, explicitly schematic and not to scale.
  ctx.save();ctx.translate(w/2,shipY);ctx.rotate(-.18);ctx.shadowColor='#010a10aa';ctx.shadowBlur=16;ctx.shadowOffsetY=9;
  ctx.beginPath();ctx.moveTo(0,-49);ctx.bezierCurveTo(17,-34,19,12,13,43);ctx.quadraticCurveTo(0,52,-13,43);ctx.bezierCurveTo(-19,12,-17,-34,0,-49);ctx.fillStyle='#242629';ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.strokeStyle='#bd9460';ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,-43);ctx.quadraticCurveTo(14,-8,10,39);ctx.lineTo(-10,39);ctx.quadraticCurveTo(-14,-8,0,-43);ctx.fillStyle='#92724e';ctx.fill();
  ctx.strokeStyle='#d5c19c';ctx.lineWidth=1.2;for(const x of [-6,0,6]){ctx.beginPath();ctx.moveTo(x,-24);ctx.lineTo(x,35);ctx.stroke();}
  ctx.fillStyle='#dae0da';ctx.fillRect(-7,1,14,15);ctx.fillStyle='#343b3b';ctx.fillRect(-5,4,10,6);
  for(const y of [-26,-5,25]){ctx.strokeStyle='#161e24';ctx.lineWidth=2.3;ctx.beginPath();ctx.moveTo(0,y-13);ctx.lineTo(0,y+10);ctx.moveTo(-23,y);ctx.lineTo(23,y);ctx.stroke();ctx.strokeStyle='#dbe4db';ctx.lineWidth=.65;for(const side of [-1,1]){ctx.beginPath();ctx.moveTo(side*22,y);ctx.lineTo(0,y+12);ctx.stroke();}}
  ctx.restore();ctx.textAlign='center';ctx.font='11px "Earth Notes Mono","Earth Notes SC",monospace';ctx.fillStyle='#e1e8e8';ctx.fillText(locale==='zh'?'ENDURANCE / 船形示意':'ENDURANCE / ILLUSTRATION',w/2,shipY+77);
  if(density>65){ctx.strokeStyle='#c5a16a';ctx.lineWidth=2;for(const sign of [-1,1]){const x=w/2+sign*68;ctx.beginPath();ctx.moveTo(x+sign*35,shipY);ctx.lineTo(x,shipY);ctx.lineTo(x+sign*10,shipY-8);ctx.moveTo(x,shipY);ctx.lineTo(x+sign*10,shipY+8);ctx.stroke();}}
}
