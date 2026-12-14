import fs from 'node:fs';
import clip from 'polygon-clipping';
import { drawing,bbox,path,p2,clean } from './geometry.mjs';
export const sourceDir='D:/桌面/东苑1层';
export const origin=[-199000,-2187500];
const plan=drawing('02'), furniture=drawing('03');
const {entities,paths}=plan;
const poly=(x,y,X,Y)=>[[[x,y],[X,y],[X,Y],[x,Y],[x,y]]];
const snap=x=>Math.round(x/4)*4;
const selected=entities.filter(e=>['WALL','墙','0'].includes(e.layer)&&['LINE','LWPOLYLINE'].includes(e.type)&&e.colorIndex!==2&&!e.lineType);
function segments(){
 const unique=new Map();
 for(const e of selected){
  const points=path(e);
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1],[X,Y]=points[i];
   if(![x,X].every(v=>v>-230100&&v<-159300)||![y,Y].every(v=>v>-2212600&&v<-2161550))continue;
   const horiz=Math.abs(y-Y)<20,vert=Math.abs(x-X)<20;
   if(!horiz&&!vert)continue;
   const k=snap(horiz?(y+Y)/2:(x+X)/2),a=snap(Math.min(horiz?x:y,horiz?X:Y)),b=snap(Math.max(horiz?x:y,horiz?X:Y));
   if(b-a<70)continue;
   const key=[horiz,k,a,b].join(',');
   const prev=unique.get(key);
   if(!prev||prev.e.layer==='0')unique.set(key,{horiz,k,a,b,e});
  }
 }
 return [...unique.values()];
}
const lines=segments();
const ranges=[];
for(const a of lines){
 const rivals=[];
 for(const b of lines){
  if(a.horiz!==b.horiz||a.k===b.k)continue;
  const d=Math.abs(a.k-b.k),start=Math.max(a.a,b.a),end=Math.min(a.b,b.b),overlap=end-start;
  if(d<85||d>326||overlap<Math.max(150,d*.83)||overlap<Math.min(a.b-a.a,b.b-b.a)*.34)continue;
  if(a.e.layer==='0'&&b.e.layer==='0'&&[a.e.colorIndex,b.e.colorIndex].includes(8))continue;
  const fit=Math.min(...[100,120,150,180,200,240,250,300,320].map(w=>Math.abs(w-d)));
  const score=fit*.8+Math.abs(a.a-b.a)*.004+Math.abs(a.b-b.b)*.004 +(a.e.layer==='0'||b.e.layer==='0'?16:0);
  rivals.push({a,b,start,end,d,score});
 }
 const boundaries=[...new Set(rivals.flatMap(p=>[p.start,p.end]))].sort((a,b)=>a-b);
 for(let i=1;i<boundaries.length;i++){
  const start=boundaries[i-1],end=boundaries[i],mid=(start+end)/2;
  const r=rivals.filter(p=>p.start<=mid&&p.end>=mid).sort((x,y)=>x.score-y.score)[0];
  if(r&&end-start>=12)ranges.push({...r,start,end});
 }
}
function wallRects(){
 const unique=new Map();
 for(const r of ranges){
  const k=Math.min(r.a.k,r.b.k),K=Math.max(r.a.k,r.b.k),{start:s,end:t}=r;
  const box=r.a.horiz?[s,k,t,K]:[k,s,K,t];
  const [x,y,X,Y]=box,cx=(X+x)/2,cy=(Y+y)/2;
  if(cy<-2169500){
   if(cx<-222565||cx>-175130||cy>-2171925||cy<-2212495)continue;
   if(cy<-2210483&&cx>-218350&&cx<-179380)continue;
   if(cx>-214400&&cx<-212700&&cy>-2176800&&cy<-2173500)continue;
   if(cx<-220340&&cy>-2208700&&cy<-2205600)continue;
   if(cx>-177500&&cy>-2209000&&cy<-2207000)continue;
  }else if(cx<-228800||cx>-159350||cy<-2168230||cy>-2161740)continue;
  unique.set(box.join(','),box);
 }
 return [...unique.values()];
}
function openingBoxes(){
 const result=[];
 const add=(kind,rect,ref,cx,cy,angle)=>{
  if(rect.some(n=>!Number.isFinite(n)))return;
  const [x,y,X,Y]=rect;
  if(X-x<80||Y-y<80||Math.max(X-x,Y-y)>5100)return;
  if(result.some(o=>Math.hypot((o.rect[0]+o.rect[2]-x-X)/2,(o.rect[1]+o.rect[3]-y-Y)/2)<420))return;
  result.push({kind,rect,ref,cx,cy,angle});
 };
 for(const e of entities.filter(e=>e.layer==='0-DOOR-PLAN'&&e.type==='LWPOLYLINE'&&e.vertices.length===4)){
  const rect=bbox([path(e)]);
  add('门',rect,e.handle);
 }
 for(const e of entities.filter(e=>e.layer==='WINDOW'&&e.type==='INSERT')){
  const name=e.name.toUpperCase();
  if(name.includes('WIN')||name.endsWith('126')){
   const rect=bbox(paths(e));
   if(name.endsWith('126')&&rect[3]-rect[1]<95){rect[1]-=60;rect[3]+=60;}
   add('窗',rect,e.handle);
  }else if(e.insertionPoint.y>-2169100){
   const {x,y}=e.insertionPoint,L=Math.abs(e.xScale),vertical=Math.abs(Math.sin(e.rotation))>.5;
   add('门',vertical?[x-100,y-L/2,x+100,y+L/2]:[x-L/2,y-100,x+L/2,y+100],e.handle);
  }
 }
 return result;
}
export const openings=openingBoxes();
export const wallBoxes=wallRects();
const exclusions=openings.map(o=>{
 const [x,y,X,Y]=o.rect, horiz=X-x>Y-y;
 return poly(x-(horiz?8:35),y-(horiz?35:8),X+(horiz?8:35),Y+(horiz?35:8));
});
export const wallPolys=clip.difference(clip.union(...wallBoxes.map(b=>poly(...b))),...exclusions);
export const mainFloor=[[-222560,-2172078],[-214535,-2172078],[-214535,-2172258],[-175161,-2172258],[-175161,-2212478],[-179361,-2212478],[-179361,-2210478],[-218360,-2210478],[-218360,-2212478],[-222560,-2212478]];
export const annexFloor=[[-228714,-2161878],[-159413,-2161878],[-159413,-2168078],[-228714,-2168078]];
export const labels=entities.filter(e=>e.layer==='功能间名称').map(e=>({at:p2(e.insertionPoint),name:clean(e.text).replace(/\s+\d+(?:\.\d+)?㎡/g,'').trim().replace(/\s+/g,' ')}));
export const dining=furniture.entities.filter(e=>['IFF-活动家具','$0$SH-活动家具'].includes(e.layer)).map(e=>({e,paths:furniture.paths(e)}));
export const equipment=entities.filter(e=>['D-厨房设备','DYK-厨房设备','DY-厨房设备'].includes(e.layer)&&['INSERT','LWPOLYLINE'].includes(e.type)).map(e=>({e,paths:paths(e)}));
export const planPaths=entities.filter(e=>['WALL','墙','0-DOOR-PLAN','001门','WINDOW','IFF-活动家具','D-厨房设备','DYK-厨房设备','DY-厨房设备','LATRINE'].includes(e.layer)&&e.colorIndex!==2||['IFF-活动家具'].includes(e.layer)).flatMap(e=>paths(e));
if(process.argv[2]==='debug'){
 const left=-229000, top=-2161300;
 const loc=p=>[Math.round(p[0]-left),Math.round(top-p[1])].join(',');
 const src=planPaths.filter(p=>p.every(([x,y])=>x>left-1000&&x<-159000&&y<top+2000&&y>-2214000));
 const colors=['#346864','#3b7c75'];
 const shape=(ring)=>'M'+ring.map(loc).join('L')+'Z';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1700" height="1270" viewBox="0 0 70000 52294"><rect width="100%" height="100%" fill="#fbfbf8"/>'+
 [mainFloor,annexFloor].map(p=>'<path d="'+shape(p)+'" fill="#f0e9db"/>').join('')+
 src.map(p=>'<polyline points="'+p.map(loc).join(' ')+'" fill="none" stroke="#a7abb7" stroke-width="25"/>').join('')+
 wallPolys.map((p,i)=>'<path d="'+p.map(shape).join('')+'" fill="'+colors[i%2]+'" fill-rule="evenodd"/>').join('')+
 openings.map(({kind,rect:[x,y,X,Y]})=>'<path d="'+shape([[x,y],[X,y],[X,Y],[x,Y]])+'" fill="'+(kind==='门'?'#e09b53':'#5d9aea')+'" fill-opacity=".8"/>').join('')+
 '</svg>';
 fs.writeFileSync('work/cad/walls.svg',svg);
 console.log(lines.length,wallBoxes.length,wallPolys.length,openings.length,labels.length);
}
