import fs from 'node:fs';
import {load,model} from './cad.mjs';
export const p2=p=>[p.x,p.y];
const join=(a,b)=>[a[0]+b[0],a[1]+b[1]];
export function arc(c,r,a,b){
  while(b<a)b+=2*Math.PI;
  const n=Math.max(3,Math.ceil((b-a)*10));
  return Array.from({length:n+1},(_,i)=>join(c,[r*Math.cos(a+(b-a)*i/n),r*Math.sin(a+(b-a)*i/n)]));
}
function bulge(a,b,v){
  if(!v)return [a,b];
  const dx=b[0]-a[0],dy=b[1]-a[1], k=(1-v*v)/(4*v), c=[(a[0]+b[0])/2-dy*k,(a[1]+b[1])/2+dx*k];
  const ra=Math.atan2(a[1]-c[1],a[0]-c[0]),rb=Math.atan2(b[1]-c[1],b[0]-c[0]),r=Math.hypot(a[0]-c[0],a[1]-c[1]);
  return v>0?arc(c,r,ra,rb):arc(c,r,rb,ra).reverse();
}
export const closed=e=>Boolean(e.flag&1);
export function path(e){
 if(e.type==='LINE')return [p2(e.startPoint),p2(e.endPoint)];
 if(e.type==='ARC')return arc(p2(e.center),e.radius,e.startAngle,e.endAngle);
 if(e.type==='CIRCLE')return arc(p2(e.center),e.radius,0,Math.PI*2);
 if(e.type==='LWPOLYLINE'){
  const vs=e.vertices;
  if(vs.length<2)return [];
  const edges=closed(e)?vs.length:vs.length-1;
  const path=[];
  for(let i=0;i<edges;i++)path.push(...bulge(p2(vs[i]),p2(vs[(i+1)%vs.length]),vs[i].bulge).slice(0,-1));
  path.push(p2(vs[edges%vs.length]));
  return path;
 }
 return [];
}
export function drawing(id){
 const db=load(id), entries=Object.values(db.tables.BLOCK_RECORD.entries), blocks=Object.fromEntries(entries.map(b=>[b.name.toLowerCase(),b]));
 const entities=model(db,id);
 function paths(e,depth=0){
  if(e.type!=='INSERT')return [path(e)].filter(p=>p.length);
  if(depth>5||!e.name)return [];
  const block=blocks[e.name.toLowerCase()];
  if(!block)return [];
  const sx=e.xScale??1,sy=e.yScale??1,t=e.rotation??0,c=Math.cos(t),s=Math.sin(t),ip=e.insertionPoint,b=block.basePoint;
  return block.entities.flatMap(item=>paths(item,depth+1)).map(line=>line.map(([x,y])=>{
   const u=(x-b.x)*sx,v=(y-b.y)*sy;
   return [(ip.x+c*u-s*v)*((e.extrusionDirection?.z??1)<-.9?-1:1),ip.y+s*u+c*v];
  }));
 }
 return {db,blocks,entities,paths};
}
export function bbox(paths){
 let a=Infinity,b=Infinity,c=-Infinity,d=-Infinity;
 for(const path of paths)for(const [x,y] of path){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y);}
 return [a,b,c,d];
}
export const clean=s=>s.replace(/\\P/g,'\n').replace(/\\[A-Za-z][^;\\{}]*;/g,'').replace(/[{}]/g,'').trim();
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
if(process.argv[2]==='svg'){
 for(const id of ['00','02','11']){
  const {entities,paths}=drawing(id);
  const ext=id==='00'?[-225000,-2149000,54000,45000]:[-243000,-2220000,102000,66000];
  const palette={'WALL':'#28313e','墙':'#28313e','土建':'#233b63','0':'#8794a0','WINDOW':'#1685dc','001门':'#e46514','0-DOOR-PLAN':'#e46514','M门窗doors and windows':'#e46514','IFF-活动家具':'#408343','D-厨房设备':'#a03c75','DYK-厨房设备':'#a03c75','DY-厨房设备':'#a03c75','LATRINE':'#736ac2','X-新建墙体':'#bd1b2a','18':'#84520d'};
  const transform=(x,y)=>[x-ext[0],ext[1]+ext[3]-y];
  let out='<svg xmlns="http://www.w3.org/2000/svg" width="1700" height="'+Math.round(1700*ext[3]/ext[2])+'" viewBox="0 0 '+ext[2]+' '+ext[3]+'"><rect width="100%" height="100%" fill="#f6f6f1"/>';
  const marks=[];
  for (let x=Math.ceil(ext[0]/5000)*5000;x<ext[0]+ext[2];x+=5000){const [i]=transform(x,0);out+='<path d="M'+i+' 0V'+ext[3]+'" stroke="#d0d9dc" stroke-width="30"/>';marks.push('<text x="'+(i+100)+'" y="500">'+x/1000+'</text>');}
  for (let y=Math.ceil(ext[1]/5000)*5000;y<ext[1]+ext[3];y+=5000){const [,j]=transform(0,y);out+='<path d="M0 '+j+'H'+ext[2]+'" stroke="#d0d9dc" stroke-width="30"/>';marks.push('<text x="80" y="'+(j-100)+'">'+y/1000+'</text>');}
  for(const e of entities){
   if(!palette[e.layer]&&!['功能间名称'].includes(e.layer))continue;
   if(['TEXT','MTEXT'].includes(e.type)&&['功能间名称','X-新建墙体'].includes(e.layer)){
    const [x,y]=transform(...p2(e.insertionPoint||e.startPoint));
    marks.push('<text x="'+x+'" y="'+y+'" fill="'+(palette[e.layer]||'#383050')+'">'+esc(clean(e.text).split('\n')[0])+'</text>');
   }
   for(const p of paths(e)){
    if(p.some(([x,y])=>x<ext[0]-2000||x>ext[0]+ext[2]+2000||y<ext[1]-2000||y>ext[1]+ext[3]+2000))continue;
    out+='<polyline points="'+p.map(([x,y])=>transform(x,y).map(v=>Math.round(v)).join(',')).join(' ')+'" stroke="'+palette[e.layer]+'" stroke-width="'+(['WALL','墙'].includes(e.layer)?66:42)+'" fill="none"/>';
   }
  }
  out+='<g font-family="Microsoft YaHei, sans-serif" font-size="410" fill="#636b78">'+marks.join('')+'</g></svg>';
  fs.writeFileSync('work/cad/plan'+id+'.svg',out);
 }
}
