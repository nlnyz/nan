import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import info from '../cad/model-info.json';

const stage=document.querySelector('#stage'),empty=document.querySelector('#empty'),status=document.querySelector('#status');
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.08,380),target=new T.Vector3();
const labelRoot=document.querySelector('#callouts');
const bounds={
 all:{at:[6.3,0,.3],width:92,height:66},
 dining:{at:[-.85,0,13.2],width:55,height:44},
 kitchen:{at:[3.1,0,-6.7],width:52,height:29},
 annex:{at:[5.0,0,-22.65],width:77,height:23}
};
let zone='all',view='orbit',mode='cut',mesh,renderer,controls,dirty=true;
const marked=[
 {name:'附属库房与卫生间',at:[-11,-22.8],zones:['all','annex'],primary:true},
 {name:'主用餐区',at:[-3.5,6.1],zones:['all','dining'],primary:true},
 {name:'售餐档口',at:[.25,-6.5],zones:['all','dining','kitchen'],primary:true},
 {name:'后厨',at:[2,-12.05],zones:['all','kitchen'],primary:true},
 {name:'主入口',at:[.7,25.6],zones:['all','dining']},
 ...info.labels.filter(l=>['主食库','副食库','面点间','洗碗间','准备间','粗加工区','碗碟回收口','食品干货仓','高温冷库','低温冷库','饭堂超市65㎡','茶饮','广府烧腊','特色档口准备间'].includes(l.name)).map(l=>({...l,zones:l.at[1]<-17?['annex']:l.at[1]>8?['dining']:['kitchen']}))
].map(label=>{
 const el=document.createElement('span');el.className='callout'+(label.primary?' primary':'');el.textContent=label.name;labelRoot.append(el);
 return {...label,el};
});
const checks=Object.fromEntries(['architecture','dining','equipment','labels'].map(id=>[id,document.getElementById(id)]));
function getGLB(){return Uint8Array.from(atob(document.getElementById('glb').textContent.trim()),c=>c.charCodeAt(0));}
document.querySelector('#download').addEventListener('click',()=>{
 const url=URL.createObjectURL(new Blob([getGLB()],{type:'model/gltf-binary'}));
 const a=document.createElement('a');a.href=url;a.download='东苑食堂一层.glb';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
});
function canvasSize(){
 const {width,height}=stage.getBoundingClientRect(), aspect=width/height,preset=bounds[zone];
 const h=Math.max(preset.height,preset.width/aspect);
 camera.left=-h*aspect/2;camera.right=-camera.left;camera.top=h/2;camera.bottom=-camera.top;camera.updateProjectionMatrix();
 renderer.setSize(width,height);dirty=true;
}
function position(){
 const t=bounds[zone].at;target.set(...t);controls.target.copy(target);camera.zoom=1;
 if(view==='top')camera.position.copy(target).add(new T.Vector3(0,108,.018));else camera.position.copy(target).add(new T.Vector3(28,63,68));
 camera.up.set(0,1,0);camera.lookAt(target);controls.enableRotate=view!=='top';canvasSize();controls.update();
}
function press(key,val){document.querySelectorAll('[data-'+key+']').forEach(el=>el.setAttribute('aria-pressed',el.dataset[key]===val));}
function apply(){
 if(!mesh)return;
 for(const g of mesh.children){
  const name=g.name;
  if(name.includes('墙体')||name.includes('门窗'))g.visible=checks.architecture.checked&&(g.userData.cutaway!=='hide'||mode==='full');
  if(name.startsWith('餐厅桌椅'))g.visible=checks.dining.checked;
  if(name.startsWith('档口与厨房'))g.visible=checks.equipment.checked;
 }
 status.textContent=(view==='top'?'俯视':'轴测')+' · '+(mode==='cut'?'剖切墙体':'完整墙体');
 renderer.shadowMap.needsUpdate=true;dirty=true;
}
function labels(){
 const width=stage.clientWidth,height=stage.clientHeight,placed=[];
 for(const label of marked){
  const p=new T.Vector3(label.at[0],label.primary?1.58:1.45,label.at[1]).project(camera);
  const x=(p.x*.5+.5)*width,y=(.5-p.y*.5)*height;
  let shown=checks.labels.checked&&label.zones.includes(zone)&&x>50&&x<width-50&&y>70&&y<height-55;
  if(!label.primary&&placed.some(([a,b])=>Math.abs(x-a)<87&&Math.abs(y-b)<25))shown=false;
  label.el.hidden=!shown;if(shown){label.el.style.left=x+'px';label.el.style.top=y+'px';placed.push([x,y]);}
 }
}
function optimize(model){
 model.updateMatrixWorld(true);
 for(const group of model.children){
  const buckets=new Map();
  group.traverse(o=>{
   if(!o.isMesh||Array.isArray(o.material)||!o.geometry.attributes.normal)return;
   const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);
   const signature=Object.keys(g.attributes).sort().join(',');
   const key=o.material.uuid+signature, entry=buckets.get(key)||{mat:o.material,geos:[]};
   entry.geos.push(g);buckets.set(key,entry);
  });
  if(!buckets.size)continue;
  group.clear();
  for(const entry of buckets.values()){
   const g=mergeGeometries(entry.geos);entry.geos.forEach(p=>p.dispose());if(!g)continue;
   const m=new T.Mesh(g,entry.mat);m.castShadow=!entry.mat.transparent;m.receiveShadow=true;group.add(m);
  }
 }
}
async function initialize(){
 try {
  renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
  renderer.setClearColor(0xe7ebe5);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.20;
  stage.insertBefore(renderer.domElement,labelRoot);
  controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true;controls.dampingFactor=.10;controls.minZoom=.62;controls.maxZoom=6;controls.maxPolarAngle=1.49;
  controls.addEventListener('change',()=>{dirty=true;});
  scene.add(new T.HemisphereLight(0xf8fffb,0x859686,2.32));
  const sun=new T.DirectionalLight(0xfff3dd,2.18);
  sun.position.set(-34,65,22);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-55,right:55,top:53,bottom:-48,near:1,far:130});
  sun.shadow.bias=-.00028;sun.shadow.normalBias=.040;sun.shadow.radius=3;scene.add(sun);
  const ground=new T.Mesh(new T.PlaneGeometry(470,470),new T.MeshStandardMaterial({color:0xdbe2d9,roughness:1}));
  ground.rotation.x=-Math.PI/2;ground.position.y=-.394;ground.receiveShadow=true;scene.add(ground);
  const result=await new GLTFLoader().parseAsync(getGLB().buffer,'');
  mesh=result.scene.children[0];optimize(mesh);scene.add(mesh);
  for(const input of Object.values(checks))input.addEventListener('change',apply);
  document.querySelectorAll('[data-mode]').forEach(el=>el.addEventListener('click',()=>{mode=el.dataset.mode;press('mode',mode);apply();}));
  document.querySelectorAll('[data-zone]').forEach(el=>el.addEventListener('click',()=>{zone=el.dataset.zone;press('zone',zone);position();}));
  document.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',()=>{view=el.dataset.view;press('view',view);position();apply();}));
  document.querySelector('#reset').addEventListener('click',()=>{zone='all';view='orbit';press('view',view);press('zone',zone);position();apply();});
  new ResizeObserver(canvasSize).observe(stage);
  position();apply();empty.hidden=true;document.body.dataset.ready='true';
  renderer.setAnimationLoop(()=>{controls.update();if(dirty){renderer.render(scene,camera);labels();dirty=false;}});
 }catch(e){console.error(e);status.textContent='模型预览不可用';empty.textContent='当前浏览器无法启动三维预览。可下载 GLB 在 Astral3D Editor 打开。';}
}
initialize();

