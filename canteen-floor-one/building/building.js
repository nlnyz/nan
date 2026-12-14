'use strict';

const canvas = document.querySelector('#scene');
const viewport = document.querySelector('#viewport');
const status = document.querySelector('#status');
const roofSwitch = document.querySelector('#roof');
const winterSwitch = document.querySelector('#winter');
const snowfallSwitch = document.querySelector('#snowfall');
const modeButtons = Array.from(document.querySelectorAll('[data-mode]'));
const floorButtons = Array.from(document.querySelectorAll('[data-floor]'));
const concealed = new Set(['ceiling','lighting','drain','water','power','gas','vent','safety','survey_ceiling']);

function dataFromPage(html) {
  const start = html.indexOf('const DATA = ');
  if (start < 0) throw new Error('楼层模型数据缺失');
  const tail = html.slice(start+'const DATA = '.length);
  const end = /;\r?\nconst (?:detailedFloor|thirdFloor|canvas)\b/.exec(tail);
  if (!end) throw new Error('楼层模型格式变化');
  return JSON.parse(tail.slice(0,end.index));
}

async function get(url, method) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response[method]();
}

function buffer(encoded) {
  const text = atob(encoded);
  const bytes = new Uint8Array(text.length);
  for (let i=0;i<text.length;i++) bytes[i]=text.charCodeAt(i);
  return bytes.buffer;
}

function createMesh(batch, colors) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(buffer(batch.xyz)),3));
  geo.setIndex(new THREE.BufferAttribute(new Uint32Array(buffer(batch.idx)),1));
  geo.computeVertexNormals();
  const materialKey = batch.mat;
  const glass = materialKey==='glass' || materialKey==='detail_glass';
  const material = new THREE.MeshLambertMaterial({color:colors[materialKey] || '#d5d6c9',transparent:glass,
    opacity:glass ? .46 : 1,depthWrite:!glass,side:glass ? THREE.DoubleSide : THREE.FrontSide});
  const mesh = new THREE.Mesh(geo,material);
  mesh.castShadow=!glass && !['site','floor'].includes(batch.group);
  mesh.receiveShadow=true;
  return mesh;
}

async function build() {
  const layout = await get('layout.json','json');
  const sources = await Promise.all(layout.floors.map(async floor => dataFromPage(await get(floor.route,'text'))));
  const scene = new THREE.Scene();
  const regularSky = new THREE.Color('#e7ece3');
  const camera = new THREE.OrthographicCamera(-45,45,30,-30,.05,350);
  camera.up.set(0,0,1);
  const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1,1.6));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const skyLight = new THREE.HemisphereLight();
  scene.add(skyLight);
  const sun = new THREE.DirectionalLight('#fff2d8',1.7);
  sun.position.set(-22,-34,64);
  sun.target.position.set(24,19,5);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1536,1536);
  Object.assign(sun.shadow.camera,{left:-58,right:58,top:54,bottom:-54,near:1,far:155});
  sun.shadow.normalBias=.045;
  scene.add(sun,sun.target);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(330,290),new THREE.MeshLambertMaterial({color:'#d4dcd0'}));
  ground.position.set(26,22,-.53);
  ground.receiveShadow=true;
  scene.add(ground);
  const winter = createWinterScene(scene,document.querySelector('#snow'));
  const winterPaving = new THREE.MeshLambertMaterial({color:'#91a8bc'});
  const pavingMaterials=[];

  const levelLabels = document.querySelector('#level-tags');
  const floors = layout.floors.map((floor,index)=>{
    const root = new THREE.Group();
    root.name = floor.name;
    root.position.set(...floor.offset.map(value=>value/1000));
    const stairs = new THREE.Group();
    const litWindows = new THREE.Group();
    const developed = sources[index];
    for (const batch of developed.meshes) {
      if(concealed.has(batch.group)) continue;
      const mesh = createMesh(batch,developed.colors);
      (batch.group==='stair' ? stairs : root).add(mesh);
      if(batch.group==='windows'&&batch.mat==='glass')addWinterWindows(mesh,litWindows,floor.offset);
      if(index===0&&batch.group==='site'&&batch.mat==='paving')pavingMaterials.push([mesh,mesh.material]);
    }
    const facades = new THREE.Group();
    root.add(facades,stairs,litWindows);
    scene.add(root);
    const label = document.createElement('span');
    label.className='level-tag';
    label.textContent=floor.name;
    label.hidden=true;
    levelLabels.append(label);
    return {root,facades,stairs,litWindows,label,info:floor,shops:developed.shops??[],loaded:false};
  });

  const lookup = new Map();
  for (const batch of layout.meshes) {
    if (!lookup.has(batch.group)) {
      const container = new THREE.Group();
      container.name=batch.group;
      lookup.set(batch.group,container);
      scene.add(container);
    }
    lookup.get(batch.group).add(createMesh(batch,layout.colors));
  }

  const loader = new THREE.TextureLoader();
  let mode='whole',selected=1,az=-1.19,el=.62,scale=1;
  let winterActive=false;
  const target=new THREE.Vector3(29,21,6), projection=new THREE.Vector3(), focus=new THREE.Vector3();
  let scheduled=false;
  function invalidate() {
    if(!scheduled){ scheduled=true; requestAnimationFrame(draw); }
  }

  function addFacades(level) {
    if(level.loaded) return;
    level.loaded = true;
    for (const shop of level.shops) for (const panel of shop.storefrontPanels??[]) {
      if(!/^data:image\/(?:jpeg|png|webp);base64,/i.test(panel.src??''))continue;
      const {a,b,bottom,top}=panel;
      if(!a||!b||![...a,...b,bottom,top].every(Number.isFinite)||top<=bottom)continue;
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute([a[0],a[1],bottom,b[0],b[1],bottom,
        b[0],b[1],top,a[0],a[1],top].map(mm=>mm/1000),3));
      geo.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));
      geo.setIndex([0,1,2,0,2,3]);
      loader.load(panel.src,texture=>{
        texture.colorSpace=THREE.SRGBColorSpace;
        const face = new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:texture,polygonOffset:true,
          polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
        level.facades.add(face);
        invalidate();
      },undefined,()=>geo.dispose());
    }
  }

  function syncSeason() {
    winterActive=mode==='whole'&&winterSwitch.checked;
    viewport.dataset.season=winterActive?'winter':'regular';
    scene.background=winterActive?null:regularSky;
    ground.visible=!winterActive;
    winter.landscape.visible=winterActive;
    winter.roof.visible=winterActive&&roofSwitch.checked;
    winterSwitch.disabled=mode!=='whole';
    snowfallSwitch.disabled=!winterActive;
    winter.setSnowfall(winterActive&&snowfallSwitch.checked);
    for(const floor of floors)floor.litWindows.visible=winterActive;
    for(const [mesh,original] of pavingMaterials)mesh.material=winterActive?winterPaving:original;
    skyLight.color.set(winterActive?'#dbebff':'#f3f9fd');
    skyLight.groundColor.set(winterActive?'#597891':'#b9b4a7');
    skyLight.intensity=winterActive?1.18:1.85;
    sun.color.set(winterActive?'#e5ebff':'#fff2d8');
    sun.intensity=winterActive?1.50:1.7;
    sun.position.set(-22,-34,winterActive?44:64);
    invalidate();
  }

  function resetElevation(value) {
    if(value==='stack')return .45;
    if(value==='floor')return .72;
    return winterSwitch.checked ? .565 : .62;
  }

  function showMode(value) {
    if(value!==mode)el=resetElevation(value);
    mode=value;
    canvas.dataset.mode=mode;
    canvas.dataset.floor=String(selected);
    for (const floor of floors) {
      const level = floor.info.number;
      floor.root.visible=mode!=='floor'||level===selected;
      floor.root.position.z=floor.info.offset[2]/1000+(mode==='stack'?(level-1)*16:0);
      floor.stairs.visible=mode!=='whole';
      floor.label.hidden=mode!=='stack';
      if(mode==='stack'||mode==='floor'&&level===selected||mode==='whole'&&!roofSwitch.checked&&level===3)addFacades(floor);
    }
    for (const [id, object] of lookup) object.visible=mode==='whole'&&(id!=='roof'||roofSwitch.checked);
    roofSwitch.disabled=mode!=='whole';
    for(const b of modeButtons)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
    for(const b of floorButtons)b.setAttribute('aria-pressed',String(mode==='floor'&&Number(b.dataset.floor)===selected));
    const floorCenter=mode==='floor'&&selected!==1;
    target.set(floorCenter?25:31,floorCenter?18.5:21,mode==='stack'?21:mode==='floor'?floors[selected-1].root.position.z+1.2:6);
    scale=1;
    syncSeason();
  }

  function draw() {
    scheduled=false;
    const width=viewport.clientWidth,height=viewport.clientHeight;
    if(width<20||height<20)return;
    const aspect=width/height;
    const floorCenter=mode==='floor'&&selected!==1;
    const widthFit=winterActive?(aspect>=1?106:92):(floorCenter?63:87);
    const heightFit=mode==='stack'?68:winterActive?58:50;
    const span=Math.max(heightFit,widthFit/aspect)*scale;
    camera.left=-span*aspect/2; camera.right=span*aspect/2;
    camera.bottom=-span/2; camera.top=span/2;
    focus.copy(target);
    if(winterActive)focus.x-=2.6;
    camera.position.set(108*Math.cos(az)*Math.cos(el),108*Math.sin(az)*Math.cos(el),108*Math.sin(el)).add(focus);
    camera.lookAt(focus);
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
    for(const floor of floors){
      if(mode!=='stack')continue;
      projection.set(48,4,floor.root.position.z+.9).project(camera);
      floor.label.hidden=Math.abs(projection.x)>.96||Math.abs(projection.y)>.92;
      floor.label.style.left=`${(projection.x+1)*width/2}px`;
      floor.label.style.top=`${(1-projection.y)*height/2}px`;
    }
  }

  new ResizeObserver(()=>{
    renderer.setSize(viewport.clientWidth,viewport.clientHeight,false);
    winter.resize(viewport.clientWidth,viewport.clientHeight);
    invalidate();
  }).observe(viewport);

  function zoom(factor){scale=THREE.MathUtils.clamp(scale*factor,.25,2.8);invalidate();}
  const pointers=new Map();
  canvas.addEventListener('pointerdown',event=>{
    canvas.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId,[event.clientX,event.clientY]);
  });
  canvas.addEventListener('pointermove',event=>{
    const prior=pointers.get(event.pointerId);
    if(!prior)return;
    const next=[event.clientX,event.clientY];
    pointers.set(event.pointerId,next);
    if(pointers.size===2){
      const other=Array.from(pointers.entries()).find(([id])=>id!==event.pointerId)[1];
      const oldDistance=Math.hypot(prior[0]-other[0],prior[1]-other[1]);
      const distance=Math.hypot(next[0]-other[0],next[1]-other[1]);
      if(oldDistance>0&&distance>0)zoom(oldDistance/distance);
      return;
    }
    az-=(next[0]-prior[0])*.008;
    el=THREE.MathUtils.clamp(el+(next[1]-prior[1])*.007,.1,1.55);
    invalidate();
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,event=>pointers.delete(event.pointerId));
  canvas.addEventListener('wheel',event=>{event.preventDefault();zoom(Math.exp(event.deltaY*.001));},{passive:false});
  canvas.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft')az+=.11;
    else if(event.key==='ArrowRight')az-=.11;
    else if(event.key==='ArrowUp')el=Math.min(1.55,el+.07);
    else if(event.key==='ArrowDown')el=Math.max(.1,el-.07);
    else return;
    event.preventDefault();invalidate();
  });
  roofSwitch.addEventListener('change',()=>{
    lookup.get('roof').visible=roofSwitch.checked;
    winter.roof.visible=winterActive&&roofSwitch.checked;
    if(!roofSwitch.checked)addFacades(floors[2]);
    invalidate();
  });
  winterSwitch.addEventListener('change',syncSeason);
  snowfallSwitch.addEventListener('change',()=>winter.setSnowfall(winterActive&&snowfallSwitch.checked));
  for(const button of modeButtons)button.addEventListener('click',()=>showMode(button.dataset.mode));
  for(const button of floorButtons)button.addEventListener('click',()=>{selected=Number(button.dataset.floor);showMode('floor');});
  document.querySelector('#plus').addEventListener('click',()=>zoom(.83));
  document.querySelector('#minus').addEventListener('click',()=>zoom(1.2));
  document.querySelector('#reset').addEventListener('click',()=>{
    az=-1.19;el=resetElevation(mode);showMode(mode);
  });
  status.hidden=true;
  el=resetElevation('whole');
  showMode('whole');
}

build().catch(error=>{
  console.error(error);
  status.textContent='整栋模型载入失败，可从顶部打开各楼层导览。';
  for(const button of [...modeButtons,...floorButtons,...document.querySelectorAll('.zoom button')])button.disabled=true;
  for(const choice of [roofSwitch,winterSwitch,snowfallSwitch])choice.disabled=true;
});
