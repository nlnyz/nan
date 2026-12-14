import fs from 'node:fs';
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { bbox, drawing } from './geometry.mjs';
import { origin, wallPolys, openings, mainFloor, annexFloor, dining, equipment, labels } from './plan.mjs';

const m=1000, fullHeight=3.3, cut=1.28, head=2.2;
const model = new THREE.Group();
model.name='东苑食堂 · 一层';
model.userData={cadUnits:'mm',modelUnits:'m',cadOrigin:origin,wallHeight_m:fullHeight,wallHeightBasis:'示意',openingHeight_m:head,sourceDrawings:['00','02','03','10','11','17']};
const group=(parent,name,data={})=>{const g=new THREE.Group();g.name=name;g.userData=data;parent.add(g);return g;};
const mat=(name,color,props={})=>new THREE.MeshStandardMaterial({name,color,roughness:.79,...props});
const slab=mat('底板 · 混凝土',0x526660), diningFloor=mat('餐厅地面 · 暖灰',0xd9d3c4), annexMat=mat('附属用房地面',0xc9c7b9);
const serviceFloor=mat('后厨防滑砖 · 浅灰',0xbbc5bc), floorDetail=mat('门廊地面 · 石材',0xb6b9ac);
const wall=mat('墙体 · 暖白',0xe9e6db), wallBase=mat('踢脚 · 灰绿',0x78847c), wallCut=mat('剖切顶面 · 灰绿',0x394d46);
const frame=mat('金属窗框 · 烟灰',0x536e69), glass=mat('玻璃 · 浅蓝绿',0x80bdba,{transparent:true,opacity:.48,roughness:.28,depthWrite:false,side:THREE.DoubleSide});
const oak=mat('桌面 · 浅橡木',0xc99052), edge=mat('桌椅支架 · 炭灰',0x3b423c), chairMat=mat('座椅 · 青绿',0x38665e);
const stoolMat=mat('座椅 · 栗棕',0x9a5d42), counter=mat('餐台立面 · 深青',0x376861), stone=mat('餐台面 · 灰白石',0xdde0d4);
const stainless=mat('后厨设备 · 不锈钢',0x9ba9a4,{metalness:.32,roughness:.47}), hob=mat('炉盘 · 深灰',0x434e47);
const leaf=mat('绿植',0x547d4f), leafLight=mat('绿植 · 浅绿',0x789358), pot=mat('花盆 · 砂岩',0xa98163);
const body=mat('木门 · 暖木色',0xa46e48);

const base=group(model,'地坪与入口台阶');
const low=group(model,'墙体与柱 · 0–1.28 m');
const upper=group(model,'墙体上段 · 1.28–3.30 m',{cutaway:'hide'});
const doors=group(model,'门窗与隔断');
const upperGlazing=group(model,'门窗上段',{cutaway:'hide'});
const diningGroup=group(model,'餐厅桌椅与固定家具');
const kitchen=group(model,'档口与厨房设备');
const stairs=group(model,'楼梯与电梯');
const extras=group(model,'附属用房设施');

const xy=([x,y])=>[(x-origin[0])/m,(y-origin[1])/m];
const world=(x,y)=>[...xy([x,y])].map((v,i)=>i===1?-v:v);
const rect=(x,y,X,Y)=>[[x,y],[X,y],[X,Y],[x,Y]];
const bounds=p=>bbox([p]);
const bboxOK=b=>b.every(Number.isFinite);
function shapePath(container, ring) {
 const coords=ring.map(xy);
 container.moveTo(...coords[0]);for(const p of coords.slice(1))container.lineTo(...p);container.closePath();
}
function solid(parent,name,polygon,y,h,material,cap){
 const shape=new THREE.Shape();
 shapePath(shape, polygon[0]);
 for(const ring of polygon.slice(1)){const hole=new THREE.Path();shapePath(hole,ring);shape.holes.push(hole);}
 const geo=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});
 geo.rotateX(-Math.PI/2);geo.translate(0,y,0);
 const object=new THREE.Mesh(geo,cap?[cap,material]:material);object.name=name;
 object.castShadow=y>=0;object.receiveShadow=true;parent.add(object);return object;
}
const unit=new THREE.BoxGeometry(1,1,1);
function box(parent,name,x,y,z,w,h,d,material,angle=0){
 if(Math.min(w,h,d)<=.002)return;
 const mesh=new THREE.Mesh(unit,material);mesh.name=name;mesh.position.set(x,y+h/2,z);mesh.scale.set(w,h,d);mesh.rotation.y=angle;
 mesh.castShadow=y>=0;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function rectBox(parent,name,b,y,h,material){
 const [x,z]=world((b[0]+b[2])/2,(b[1]+b[3])/2);
 return box(parent,name,x,y,z,(b[2]-b[0])/m,h,(b[3]-b[1])/m,material);
}
function cylinder(parent,name,x,y,z,r,h,material,top=r,segments=12){
 const mesh=new THREE.Mesh(new THREE.CylinderGeometry(top,r,h,segments),material);mesh.name=name;mesh.position.set(x,y+h/2,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
for(const [name,p,material] of [['主餐厅地坪',mainFloor,diningFloor],['北侧附属用房地坪',annexFloor,annexMat]]){
 solid(base,name+'基座',[p],-.36,.335,slab);
 solid(base,name,[p],-.026,.026,material);
}
for(const [i,r] of [
 [-222350,-2183370,-211375,-2172260],[-211390,-2181020,-180900,-2172275],[-180880,-2180680,-175360,-2172480],
 [-183180,-2194520,-177070,-2180750],[-183370,-2202500,-175370,-2198150],[-219320,-2202860,-208930,-2186330]
].entries()) if(i!==5)rectBox(base,'后厨与档口地面 '+(i+1),r,.002,.013,serviceFloor);

for(const [i,r] of [
 [-206000,-2214100,-191815,-2210480],[-206000,-2213780,-191815,-2210480],[-206000,-2213430,-191815,-2210480],
 [-224545,-2202680,-222558,-2180140],[-224245,-2202480,-222556,-2180330],[-223945,-2202480,-222554,-2180530],
 [-175165,-2202620,-173162,-2180470],
].entries()){
 const tier=i<3?i:i<6?i-3:2;
 rectBox(base,'入口平台或踏步 '+(i+1),r,-.38,.12*(tier+1),tier===2?floorDetail:slab);
}
const terrace = group(low,'东侧室外通道矮墙');
rectBox(terrace,'栏墙',[-173461,-2202678,-173161,-2196880],0,1.02,wall);
rectBox(terrace,'栏墙',[-173461,-2195380,-173161,-2180478],0,1.02,wall);
rectBox(terrace,'南侧收边',[-175161,-2202678,-173161,-2202478],0,1.02,wall);
rectBox(terrace,'北侧收边',[-175161,-2180478,-173161,-2180278],0,1.02,wall);
for(const [i,p] of wallPolys.entries()){
 const B=bounds(p[0]), scope=B[1]>-2169500?'附属':'餐厅';
 const name=scope+'墙体 '+String(i+1).padStart(3,'0');
 if(Math.max(B[2]-B[0],B[3]-B[1])<160)continue;
 solid(low,name+' 踢脚',p,0,.11,wallBase);
 solid(low,name,p,.11,cut-.11,wall,wallCut);
 solid(upper,name,p,cut,fullHeight-cut,wall);
}

for(const {kind,rect:b,ref} of openings){
 const [a,c,A,C]=b, w=(A-a)/m,d=(C-c)/m,horizontal=w>d,long=Math.max(w,d);
 const [x,z]=world((a+A)/2,(c+C)/2);
 const make=(p,n,u,y,length,h,t,material)=>box(p,n,x+(horizontal?u:0),y,z+(horizontal?0:u),horizontal?length:t,h,horizontal?t:length,material);
 const id=kind+' · '+ref;
 const g=group(doors,id,{cadHandle:ref});
 const gTop=group(upperGlazing,id+' 上段',{cadHandle:ref});
 if(kind==='窗'){
  rectBox(g,'窗台下墙',b,0,.87,wall);
  rectBox(gTop,'窗上墙',b,2.47,fullHeight-2.47,wall);
  make(g,'窗台',0,.86,long,.06,Math.min(w,d)+.035,frame);
  make(gTop,'上框',0,2.43,long,.045,.092,frame);
  for(const u of [-long/2+.025,0,long/2-.025]){
   make(g,'下框与竖挺',u,.91,.045,cut-.91,.082,frame);
   make(gTop,'竖挺',u,cut,.045,2.44-cut,.082,frame);
  }
  make(g,'下段玻璃',0,.92,long-.065,cut-.92,.025,glass);
  make(gTop,'上段玻璃',0,cut,long-.065,2.44-cut,.025,glass);
 }else{
  rectBox(gTop,'门洞过梁示意',b,head,fullHeight-head,wall);
  const glazed=c<-2180000&&(C<-2210235||a<-222200||A>-175420);
  for(const u of [-long/2+.026,long/2-.026]){
   make(g,'门框',u,0,.052,cut,.083,frame);
   make(gTop,'门框',u,cut,.052,head-cut,.083,frame);
  }
  make(gTop,'门楣',0,head-.048,long,.048,.09,frame);
  if(glazed){
   make(g,'入口玻璃门',0,.045,long-.11,cut-.045,.023,glass);
   make(gTop,'入口玻璃门',0,cut,long-.11,head-cut-.045,.023,glass);
   if(long>1.45)make(g,'门中梃',0,.045,.032,cut-.045,.04,frame);
  }else{
   const [wx,wz]=world(horizontal?a:(a+A)/2,horizontal?(c+C)/2:C);
   const width=Math.min(long*.96,1.12);
   const swing=horizontal?Math.PI/2:0;
   box(g,'开启门扇',wx+(horizontal?.04:width*.5),0,wz+(horizontal?width*.5:0),width,cut,.042,body,swing);
   box(gTop,'开启门扇上段',wx+(horizontal?.04:width*.5),cut,wz+(horizontal?width*.5:0),width,head-cut-.045,.042,body,swing);
  }
 }
}

const partitionPlan = drawing('17');
const partitionFootprint = bbox(partitionPlan.entities
 .filter(e=>e.layer==='长虹玻璃'&&e.type==='LINE')
 .flatMap(e=>partitionPlan.paths(e)));
if(bboxOK(partitionFootprint)){
 const [x,y,X,Y]=partitionFootprint;
 const part=group(doors,'长虹玻璃隔断',{sourceDrawing:'17-1F长虹玻璃隔断尺寸图.dwg'});
 const top=group(upperGlazing,'长虹玻璃隔断 上段');
 rectBox(part,'下框',partitionFootprint,0,.067,frame);
 rectBox(part,'玻璃',partitionFootprint,.067,cut-.067,glass);
 rectBox(top,'玻璃上段',partitionFootprint,cut,.25,glass);
 rectBox(top,'上框',partitionFootprint,cut+.25,.055,frame);
 for(const k of [x,(x+X)/2,X]){
  rectBox(part,'竖框',[k-27,y-7,k+27,Y+7],0,cut,frame);
  rectBox(top,'竖框上段',[k-27,y-7,k+27,Y+7],cut,.30,frame);
 }
}

function table(parent,b,n,level=.75){
 const g=group(parent,n), [x,z]=world((b[0]+b[2])/2,(b[1]+b[3])/2), w=(b[2]-b[0])/m,d=(b[3]-b[1])/m;
 box(g,'桌面',x,level-.054,z,w,.054,d,oak);
 for(const a of [-1,1])for(const c of [-1,1]){
  box(g,'桌腿',x+a*(w/2-.085),.013,z+c*(d/2-.085),.046,level-.065,.046,edge);
 }
 return g;
}
function chair(parent,b,n,turn,mat=chairMat){
 const [x,z]=world((b[0]+b[2])/2,(b[1]+b[3])/2), w=(b[2]-b[0])/m,d=(b[3]-b[1])/m;
 if(Math.min(w,d)<.27)return;
 const gr=group(parent,n);
 gr.position.set(x,0,z);gr.rotation.y=turn;
 const sx=Math.abs(Math.sin(turn))>.7?d:w,sz=Math.abs(Math.sin(turn))>.7?w:d;
 box(gr,'座垫',0,.445,0,sx,.051,sz,mat);
 box(gr,'靠背',0,.60,sz/2-.023,sx*.93,.23,.048,mat);
 for(const a of [-1,1])for(const c of [-1,1]){
  box(gr,'椅腿',a*(sx/2-.058),.015,c*(sz/2-.06),.031,c>0?.61:.43,.031,edge);
 }
}
function plant(parent,b){
 const [x,z]=world((b[0]+b[2])/2,(b[1]+b[3])/2), r=Math.max(.15,Math.min(.37,(b[2]-b[0])/2400));
 const gr=group(parent,'CAD 绿植');
 cylinder(gr,'花盆',x,0,z,r,.38,pot,r*1.18);
 for(let i=0;i<7;i++){
  const t=i*2.399,sz=r*(.74+(i%3)*.10),g=new THREE.Mesh(new THREE.IcosahedronGeometry(sz,1),i%3===0?leafLight:leaf);
  g.position.set(x+Math.cos(t)*r*.66,.49+((i*197)%5)*.06,z+Math.sin(t)*r*.66);g.scale.y=1.36;g.name='植株';g.castShadow=true;gr.add(g);
 }
}
let tableSets=0,individualChairs=0,equipmentCount=0;
const cbox=b=>[(b[0]+b[2])/2,(b[1]+b[3])/2];
function chairAngle(b,near){
 const [x,y]=cbox(b),[X,Y]=cbox(near);
 return Math.abs(x-X)>Math.abs(y-Y)?(x<X?-Math.PI/2:Math.PI/2):(y<Y?0:Math.PI);
}
for(const {e,paths:ps} of dining){
 const b=bbox(ps);
 if(!bboxOK(b))continue;
 const w=b[2]-b[0],d=b[3]-b[1];
 if(e.type==='INSERT'){
  if(e.name==='ASFD322332'){
   const bb=bbox([ps[0]]), g=table(diningGroup,bb,'四人餐桌组 · '+e.handle);
   for(let i=1;i<ps.length;i+=2){
    const c=bbox([ps[i]]);chair(g,c,'餐椅 '+((i+1)/2),chairAngle(c,bb));
   }
   tableSets++;
  }else if(e.name==='$0$A$C035F3B04'){
   const bb=bbox([ps[0]]), back=bbox([ps[1]]);
   chair(diningGroup,bb,'单椅 · '+e.handle,chairAngle(back,bb));individualChairs++;
  }else if(['P2','A$C622050B8','A$C5C033828'].includes(e.name))plant(diningGroup,b);
 }else if(e.type==='CIRCLE'&&e.radius>185&&e.radius<208&&[256,2].includes(e.colorIndex)){
  const [x,z]=world(...cbox(b));const g=group(diningGroup,'圆凳 · '+e.handle);
  cylinder(g,'凳面',x,.45,z,e.radius/m,.053,stoolMat);
  cylinder(g,'凳腿',x,.02,z,.061,.43,edge);
  cylinder(g,'底座',x,.015,z,.135,.035,edge);
 }else if(e.type==='LWPOLYLINE'&&e.colorIndex===2&&!e.lineType){
  const min=Math.min(w,d),max=Math.max(w,d);
  if(min>=590&&min<=925&&max>2700&&max<3510&&e.vertices.length===4){
   table(diningGroup,b,'长桌 · '+e.handle);tableSets++;
  }else if(min>=395&&min<=440&&max>=410&&max<=466&&e.vertices.length>=6){
   chair(diningGroup,b,'围桌座椅 · '+e.handle,chairAngle(b,[-212951,-2199654,-209751,-2197554]),stoolMat);individualChairs++;
  }else if(['1532DC','8E94D','8E937','153251','9E5AF','1580EB'].includes(e.handle)){
   rectBox(diningGroup,'固定台柜 · '+e.handle,b,0,.85,counter);rectBox(diningGroup,'台面',b,.85,.055,stone);
  }else if(e.handle==='1533F6'){
   table(diningGroup,b,'围合餐桌 · '+e.handle);tableSets++;
  }
 }
}
const counterRuns=[
 [-207700,-2180635,-202263,-2179830],[-201970,-2180635,-196521,-2179830],[-196230,-2180635,-190837,-2179830],[-190550,-2180635,-184600,-2179830],
 [-183150,-2184870,-181960,-2184320],[-183150,-2187790,-181960,-2187240],[-183150,-2191465,-181960,-2190915],[-183150,-2194480,-181960,-2193930],
 [-182935,-2198560,-181024,-2198178],[-190945,-2210135,-190350,-2206440],[-206857,-2204881,-204560,-2204340]
];
for(const [i,b] of counterRuns.entries()){
 const g=group(kitchen,'餐饮档口台柜 '+(i+1));rectBox(g,'柜体',b,0,.90,counter);rectBox(g,'台面',b,.9,.065,stone);
 const x=(b[0]+b[2])/2,y=(b[1]+b[3])/2;
 const [u,v]=world(x,y);box(g,'收边',u,.07,v,(b[2]-b[0])/m,.055,(b[3]-b[1])/m+.012,edge);
}
for(const {e,paths:ps} of equipment){
 const ip=e.insertionPoint||e.vertices?.[0];if(!ip)continue;
 const pts=ps.filter(p=>p.every(([x,y])=>Math.abs(x-ip.x)<5700&&Math.abs(y-ip.y)<5700));
 const b=bbox(pts);if(!bboxOK(b))continue;
 const W=(b[2]-b[0])/m,D=(b[3]-b[1])/m,max=Math.max(W,D),min=Math.min(W,D);
 if(max<.36||min<.23||max>5.5||(W*D>6.5&&!e.name?.includes('1288')))continue;
 const [x,z]=world(...cbox(b));
 const h=e.name?.startsWith('SC-')?1.66:.81;const g=group(kitchen,'厨房设备 · '+e.handle,{cadBlock:e.name??''});
 box(g,'设备主体',x,.11,z,Math.max(.2,W-.025),h-.11,Math.max(.2,D-.025),stainless);
 box(g,'工作面',x,h,z,W,.055,D,stone);
 for(const a of [-1,1])for(const c of [-1,1])box(g,'调节脚',x+a*Math.max(.035,W/2-.075),.016,z+c*Math.max(.035,D/2-.075),.042,.107,.042,edge);
 if(h<1&&min>.65&&max<2.6){
  const circlePaths=pts.filter(p=>p.length>35).map(p=>bbox([p])).filter(a=>{const u=a[2]-a[0],v=a[3]-a[1];return u>220&&v>220&&Math.min(u,v)/Math.max(u,v)>.8;});
  for(const a of circlePaths.slice(0,5)){
   const [u,v]=world(...cbox(a));cylinder(g,'炉头或水槽示意',u,h+.056,v,Math.min(a[2]-a[0],a[3]-a[1])/2250,.033,hob);
  }
 }
 equipmentCount++;
}
for(const [name,b,direction] of [
 ['后厨楼梯',[-214302,-2176270,-212735,-2173340],1],
 ['西南楼梯',[-222349,-2208390,-220360,-2205620],-1],
 ['东南楼梯',[-177310,-2208890,-175376,-2206040],1]
]){
 const gr=group(stairs,name);const [x,y,X,Y]=b, count=9, d=(Y-y)/count;
 for(let i=0;i<count;i++){
  const start=direction>0?y+i*d:y+(count-1-i)*d;
  rectBox(gr,'踏步 '+(i+1),[x,start,X,start+d],0,(i+1)*.153,floorDetail);
 }
 const [xx,zz]=world(X-90,(y+Y)/2);
 for(const i of [0,4,8])box(gr,'栏杆立柱',xx,i*.153,zz+((i-4)*d/m)*direction,.045,.84,.045,frame);
}
rectBox(stairs,'后厨电梯井',[-222321,-2180170,-220235,-2178210],0,.035,frame);
for(const [i,b] of [
 [-222285,-2163594,-221820,-2163205],[-222284,-2164650,-221805,-2164250],[-222284,-2165810,-221810,-2165410],
 [-216330,-2167330,-215900,-2166900],[-216330,-2166280,-215900,-2165860]
].entries())rectBox(extras,'洁具示意 '+(i+1),b,0,.46,stone);

// Merge parts by material inside each named equipment, table, or door group.
function consolidate(groups) {
 for(const root of groups){
  const targets=[];root.traverse(g=>{if(g.isGroup&&g!==root)targets.push(g);});
  for(const g of targets){
   const meshes=g.children.filter(c=>c.isMesh&&!Array.isArray(c.material));
   const by=Object.groupBy(meshes,mesh=>mesh.material.uuid);
   for(const parts of Object.values(by)){
    if(parts.length<2)continue;
    const data=parts.map(p=>{p.updateMatrix();return p.geometry.clone().applyMatrix4(p.matrix);});
    const merged=mergeGeometries(data);
    if(!merged)continue;
    const result=new THREE.Mesh(merged,parts[0].material);result.name=parts[0].material.name;result.castShadow=true;result.receiveShadow=true;
    g.remove(...parts);g.add(result);
   }
  }
 }
}
consolidate([diningGroup,kitchen,doors,upperGlazing,stairs]);
model.userData.summary={tableSets,individualChairs,equipmentCount,openings:openings.length};
class NodeFileReader {
 readAsArrayBuffer(blob){blob.arrayBuffer().then(data=>{this.result=data;this.onloadend?.();});}
 readAsDataURL(blob){blob.arrayBuffer().then(data=>{this.result='data:'+blob.type+';base64,'+Buffer.from(data).toString('base64');this.onloadend?.();});}
}
globalThis.FileReader=NodeFileReader;
fs.mkdirSync('outputs',{recursive:true});
const binary=await new GLTFExporter().parseAsync(model,{binary:true,onlyVisible:false,includeCustomExtensions:false});
fs.writeFileSync('outputs/东苑食堂一层.glb',Buffer.from(binary));
fs.writeFileSync('work/cad/model-info.json',JSON.stringify({origin,summary:model.userData.summary,labels:labels.map(l=>({...l,at:world(...l.at)}))}));
console.log(model.userData.summary, Buffer.byteLength(binary));
