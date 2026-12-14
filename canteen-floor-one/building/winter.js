'use strict';

function createWinterScene(scene, snowCanvas) {
  const landscape = new THREE.Group();
  const roof = new THREE.Group();
  scene.add(landscape, roof);
  landscape.name = '冬日雪景';
  roof.name = '屋顶积雪';

  let seed = 21745;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const polar = 2 * Math.PI;
  const material = color => new THREE.MeshLambertMaterial({color});
  const snowMaterial = new THREE.MeshLambertMaterial({
    vertexColors:true,side:THREE.DoubleSide,emissive:'#adcee9',emissiveIntensity:.25
  });
  const ice = material('#52718d');
  const bark = material('#57463f');
  const needles = material('#264a47');
  const branchSnow = new THREE.MeshLambertMaterial({color:'#e7f0f5',emissive:'#97b4cf',emissiveIntensity:.19});
  const snowBankMaterial = material('#e2ecf3');
  const iron = material('#314454');
  const bulb = new THREE.MeshBasicMaterial({color:'#ffdc91'});
  const snowBlue = new THREE.Color('#bbd3e6');
  const snowWhite = new THREE.Color('#f6fbff');

  function mesh(group, geometry, finish, x=0, y=0, z=0) {
    const object = new THREE.Mesh(geometry,finish);
    object.position.set(x,y,z);
    object.receiveShadow = true;
    group.add(object);
    return object;
  }

  function geometry(points, indices, colors) {
    const result = new THREE.BufferGeometry();
    result.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    if(colors)result.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    result.setIndex(indices);
    result.computeVertexNormals();
    return result;
  }

  function snowTone(x, y, height, bias) {
    const ridge = Math.sin(x*.57+y*.36)+.60*Math.sin(x*.86-y*.91);
    const cloud = .16*Math.sin(x*.11-y*.29)+.09*Math.cos(x*.39+y*.14);
    return snowBlue.clone().lerp(snowWhite,THREE.MathUtils.clamp(bias+.13*ridge+cloud+height*.24+random()*.1,0,1));
  }

  function terrain() {
    const points = [], colors = [], triangles = [], edge = [], edgeTriangles = [];
    const sides = 112, rings = 38;
    for(let ring=0;ring<=rings;ring++){
      const r = ring/rings;
      for(let side=0;side<sides;side++){
        const t = polar*side/sides, c=Math.cos(t), s=Math.sin(t);
        const ripple=1+r*(.013*Math.sin(11*t)+.017*Math.cos(7*t));
        const x=28.5+46.5*r*ripple*Math.sign(c)*Math.pow(Math.abs(c),.55);
        const y=21+34.5*r*ripple*Math.sign(s)*Math.pow(Math.abs(s),.55);
        const lift=.095*Math.sin(x*.55+y*.17)*Math.cos(x*.16-y*.43)+.035*Math.sin(x*1.21+y*.68);
        const z=-.43+lift;
        points.push(x,y,z);
        colors.push(...snowTone(x,y,lift,.58).toArray());
        if(ring===rings)edge.push(x,y,z,x,y,-1.19);
        if(ring===0)continue;
        const inner=(ring-1)*sides+side, next=(ring-1)*sides+(side+1)%sides;
        triangles.push(inner,inner+sides,next+sides, inner,next+sides,next);
      }
    }
    for(let side=0;side<sides;side++){
      const a=side*2,b=(side+1)%sides*2;
      edgeTriangles.push(a,a+1,b,b,a+1,b+1);
    }
    mesh(landscape,geometry(points,triangles,colors),snowMaterial);
    mesh(landscape,geometry(edge,edgeTriangles),ice);
  }

  function roofSurface(x1, y1, x2, y2, z, drift) {
    const points=[], colors=[], indices=[];
    const columns=Math.max(1,Math.ceil((x2-x1)/.58)), rows=Math.max(1,Math.ceil((y2-y1)/.58));
    for(let row=0;row<=rows;row++)for(let col=0;col<=columns;col++){
      const x=THREE.MathUtils.lerp(x1,x2,col/columns), y=THREE.MathUtils.lerp(y1,y2,row/rows);
      const nearEdge=Math.min(x-x1,x2-x,y-y1,y2-y);
      const bank=Math.exp(-nearEdge/1.55)*(.18+.08*Math.sin(x*.51+y*.27));
      const lift=(.12+bank+.10*Math.sin(x*.56+y*.33)*Math.cos(x*.17-y*.56))*drift;
      points.push(x,y,z+lift);
      colors.push(...snowTone(x,y,lift,.73).toArray());
      if(row>0&&col>0){
        const a=row*(columns+1)+col, b=a-columns-1;
        indices.push(b-1,b,a,b-1,a,a-1);
      }
    }
    mesh(roof,geometry(points,indices,colors),snowMaterial);
  }

  function slabTexture() {
    const tile=document.createElement('canvas');
    tile.width=tile.height=128;
    const ctx=tile.getContext('2d');
    ctx.fillStyle='#758a9e';ctx.fillRect(0,0,128,128);
    for(let row=0;row<4;row++)for(let col=-1;col<2;col++){
      const shade=161+Math.floor(random()*22);
      ctx.fillStyle=`rgb(${shade-12},${shade},${shade+12})`;
      ctx.fillRect(col*64+(row%2)*32+1,row*32+1,62,30);
    }
    for(let i=0;i<700;i++){
      ctx.fillStyle=random()<.55?'#e8f5ff33':'#455d7435';
      ctx.fillRect(random()*128,random()*128,random()*2.5+1,1);
    }
    const texture=new THREE.CanvasTexture(tile);
    texture.colorSpace=THREE.SRGBColorSpace;
    texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
    texture.anisotropy=4;
    return new THREE.MeshLambertMaterial({map:texture});
  }

  function path(x1,y1,x2,y2,finish) {
    const width=x2-x1,height=y2-y1;
    const surface=new THREE.PlaneGeometry(width,height);
    const uv=surface.getAttribute('uv');
    for(let i=0;i<uv.count;i++)uv.setXY(i,(x1+uv.getX(i)*width)/2.3,(y1+uv.getY(i)*height)/2.3);
    mesh(landscape,surface,finish,(x1+x2)/2,(y1+y2)/2,-.24);
  }

  function spruces() {
    const trees=[[-7,4,5.5],[-10,20,7.2],[-12,30,5.6],[-7,36,6.7],[-12,43,5.2],
      [1,48,6.6],[9,51,7.1],[16,49,4.6],[21,49,6.4],[30,51,5.1],[36,50,6.4],
      [63,34,5.8],[66,28,7.3],[63,16,6.6],[67,9,5],[59,4,5.4],[64,-2,4.1],
      [-6,-8.5,4.8],[-1,-9.7,3.7],[7.5,-10,4.9],[45,-10,3.2],[56,-8.9,4.7]];
    const trunk=new THREE.CylinderGeometry(.088,.16,1,9).rotateX(Math.PI/2);
    for(const [x,y,h] of trees){
      const stem=mesh(landscape,trunk,bark,x,y,.09*h-.28);
      stem.scale.z=h*.21;
      stem.castShadow=true;
      for(let level=0;level<5;level++){
        const z=.48+h*(.13+level*.135), radius=h*(.275-level*.041), height=h*(.32-level*.018);
        const angle=random()*polar, sides=24, points=[], cap=[], triangles=[];
        for(let i=0;i<sides;i++){
          const t=angle+polar*i/sides, tip=i%2===0, r=radius*(tip?1:.74)*(1+random()*.19);
          const bottom=z+random()*h*.048;
          points.push(r*Math.cos(t),r*Math.sin(t),bottom);
          const amount=(.81+random()*.16)*(i%7===0?.87:1);
          cap.push(r*amount*Math.cos(t),r*amount*Math.sin(t),bottom+height*(1-amount)+.035);
          triangles.push(i,(i+1)%sides,sides);
        }
        const lean=(random()-.5)*h*.09;
        points.push(lean,0,z+height);
        cap.push(lean,0,z+height+.065);
        mesh(landscape,geometry(points,triangles),needles,x,y,-.42).castShadow=true;
        mesh(landscape,geometry(cap,triangles),branchSnow,x,y,-.42).castShadow=true;
      }
    }
  }

  function streetlights() {
    const shaft=new THREE.CylinderGeometry(.042,.069,2.72,9).rotateX(Math.PI/2);
    const lampshade=new THREE.CylinderGeometry(.116,.232,.14,10).rotateX(Math.PI/2);
    const glass=new THREE.CylinderGeometry(.137,.107,.25,10).rotateX(Math.PI/2);
    const pedestal=new THREE.CylinderGeometry(.13,.19,.34,10).rotateX(Math.PI/2);
    const haloGeometry=new THREE.PlaneGeometry(5.3,5.3);
    const lampGlow=new THREE.ShaderMaterial({transparent:true,depthWrite:false,
      uniforms:{lightColor:{value:new THREE.Color('#ffc978')}},
      vertexShader:`varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 vUv; uniform vec3 lightColor;
        void main(){float area=clamp(1.-length(vUv-vec2(.5))*2.,0.,1.);
        gl_FragColor=vec4(lightColor,area*area*.56);
        #include <colorspace_fragment>
        }`});
    for(const [x,y] of [[2,-7.12],[17,-7.12],[31,-7.12],[46,-7.12],[57.4,4.9],[57.4,19.1],[57.4,33.4]]){
      mesh(landscape,shaft,iron,x,y,1.09).castShadow=true;
      mesh(landscape,pedestal,iron,x,y,-.09);
      mesh(landscape,glass,bulb,x,y,2.55);
      mesh(landscape,lampshade,iron,x,y,2.72);
      mesh(landscape,haloGeometry,lampGlow,x,y,-.226);
    }
  }

  terrain();
  roofSurface(2.225,.17,49.22,37.995,12.33,1);
  roofSurface(1.954,-.11,49.506,.154,12.92,.47);
  roofSurface(1.954,38.014,49.506,38.275,12.92,.47);
  roofSurface(1.954,.154,2.217,38.014,12.92,.47);
  roofSurface(49.24,.154,49.506,38.014,12.92,.47);
  const pavers=slabTexture();
  path(-4,-7.5,55.7,-4.65,pavers);
  path(24,-4.65,28.7,-.06,pavers);
  path(51.4,-4.65,55.7,40.7,pavers);
  path(55.7,38.05,67,40.7,pavers);
  const drift=new THREE.IcosahedronGeometry(1,2);
  for(let i=0;i<46;i++){
    const x=-4+i*1.53,y=i%5===1?-4.41:-7.63;
    if((x>23.05&&x<29.75)||x>55.7)continue;
    const bank=mesh(landscape,drift,snowBankMaterial,x,y+(random()-.5)*.41,-.36);
    bank.scale.set(.69+random()*.81,.26+random()*.31,.16+random()*.11);
    bank.rotation.z=random()*.53-.27;
  }
  spruces();
  streetlights();

  const ctx=snowCanvas.getContext('2d');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const flakes=Array.from({length:175},()=>({x:random(),y:random(),
    size:.76+Math.pow(random(),2.5)*2,phase:random()*polar}));
  let snowfall=false, running=0, width=1, height=1, last=0;
  function paint(now) {
    running=0;
    const timeStep=last?Math.min(.05,(now-last)/1000):0;
    last=now;
    ctx.clearRect(0,0,width,height);
    const count=Math.min(flakes.length,Math.round(width/7+28));
    for(let i=0;i<count;i++){
      const flake=flakes[i];
      if(!reduced.matches){
        flake.x=(1+flake.x+(9+Math.sin(now*.00086+flake.phase)*8)*timeStep/width)%1;
        flake.y=(flake.y+(11+flake.size*7)*timeStep/height)%1;
      }
      ctx.beginPath();
      ctx.fillStyle=`rgba(241,249,255,${Math.min(.82,.15+flake.size*.24)})`;
      ctx.arc(flake.x*width,flake.y*height,flake.size,0,polar);
      ctx.fill();
    }
    if(snowfall&&!reduced.matches)running=requestAnimationFrame(paint);
  }
  function setSnowfall(enabled) {
    snowfall=enabled&&!!ctx;
    snowCanvas.hidden=!snowfall;
    if(running)cancelAnimationFrame(running);
    running=0;
    last=0;
    if(snowfall)running=requestAnimationFrame(paint);
  }
  reduced.addEventListener('change',()=>setSnowfall(snowfall));
  function resize(nextWidth,nextHeight) {
    if(!ctx)return;
    width=Math.max(1,nextWidth);height=Math.max(1,nextHeight);
    const ratio=Math.min(2,devicePixelRatio||1);
    snowCanvas.width=Math.round(width*ratio);
    snowCanvas.height=Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    if(snowfall&&!running)running=requestAnimationFrame(paint);
  }
  return {landscape,roof,resize,setSnowfall};
}

function addWinterWindows(source, parent, [xOffset,yOffset]) {
  const position=source.geometry.getAttribute('position');
  const index=source.geometry.index;
  const exterior=[];
  function isFacade(i) {
    const x=position.getX(i)+xOffset/1000,y=position.getY(i)+yOffset/1000;
    return x<2.24||x>48.98||y<.55||y>37.85;
  }
  for(let i=0;i<index.count;i+=3){
    const a=index.getX(i),b=index.getX(i+1),c=index.getX(i+2);
    if(isFacade(a)&&isFacade(b)&&isFacade(c))exterior.push(a,b,c);
  }
  const tones=[];
  const amber=new THREE.Color('#f2ad59'),gold=new THREE.Color('#ffe8b6'),blue=new THREE.Color('#6d8c9d');
  for(let i=0;i<position.count;i++){
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i);
    const warm=.5+.5*Math.sin(x*.63+y*.4+xOffset*.2+yOffset*.001);
    const color=amber.clone().lerp(gold,Math.min(1,.21+warm*.7+z*.13));
    color.lerp(blue,warm<.17?.72:.09);
    tones.push(...color.toArray());
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',position);
  geo.setAttribute('color',new THREE.Float32BufferAttribute(tones,3));
  geo.setIndex(exterior);
  const finish=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,
    polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  parent.add(new THREE.Mesh(geo,finish));
}
