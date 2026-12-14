import * as THREE from 'three';

const canvas=document.querySelector('#view');
const renderer=new THREE.WebGLRenderer({canvas,antialias:devicePixelRatio<1.6,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
const scene=new THREE.Scene();scene.background=new THREE.Color('#afc5c8');scene.fog=new THREE.Fog('#afc5c8',90,250);
const camera=new THREE.PerspectiveCamera(59,innerWidth/innerHeight,.1,450);
scene.add(new THREE.HemisphereLight('#edf4ea','#72654d',2.0));
const sun=new THREE.DirectionalLight('#fff0d6',2.65);sun.position.set(-38,64,28);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.camera.left=-80;sun.shadow.camera.right=80;sun.shadow.camera.top=80;sun.shadow.camera.bottom=-80;scene.add(sun);
const mat=(color,roughness=.88)=>new THREE.MeshStandardMaterial({color,roughness});
const mats={stone:mat('#a18a69'),stone2:mat('#806e59'),plaster:mat('#d6c5a5'),white:mat('#e0d4bd'),red:mat('#a86a54'),wood:mat('#604438'),dark:mat('#292b28'),glass:new THREE.MeshStandardMaterial({color:'#48615c',roughness:.35,metalness:.18}),tile:mat('#873f2e'),cobble:mat('#8d8372'),cream:mat('#e6d9bd'),metal:mat('#343b36',.56),green:mat('#637a58'),leaf:mat('#55734e'),market:mat('#bfaf8e')};
function tex(kind){const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');
 if(kind==='pave'){g.fillStyle='#b8ae98';g.fillRect(0,0,512,512);for(let y=0;y<512;y+=28){for(let x=(y/28%2)*-20;x<512;x+=45){g.fillStyle=['#bfb5a0','#b3a995','#c6bba4','#a99f8c','#c9bea9'][Math.floor(Math.random()*5)];g.fillRect(x+2,y+2,41,23);g.strokeStyle='#8c8375';g.lineWidth=1;g.strokeRect(x+2,y+2,41,23)}}}
 if(kind==='stone'){g.fillStyle='#ad9a79';g.fillRect(0,0,512,512);for(let y=-10;y<540;y+=52){let shift=(Math.floor(y/52)%2)*-38;for(let x=shift;x<540;x+=82){g.fillStyle=['#897b66','#c0ae8b','#a18e6d','#786d5e','#b3a17d'][Math.floor(Math.random()*5)];g.beginPath();g.roundRect(x+3,y+3,75+Math.random()*7,44,5);g.fill();g.strokeStyle='#d2c4a4';g.lineWidth=2;g.stroke()}}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(kind==='pave'?5:2,kind==='pave'?4:2);return t;}
const paveMat=new THREE.MeshStandardMaterial({map:tex('pave'),roughness:1}),stoneMat=new THREE.MeshStandardMaterial({map:tex('stone'),roughness:1});
const boxGeo=new THREE.BoxGeometry(1,1,1);
function box(parent,x,y,z,w,h,d,material,opts={}){const m=new THREE.Mesh(boxGeo,material);m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=opts.cast!==false;m.receiveShadow=true;parent.add(m);return m;}
function roof(parent,x,y,z,w,d,material=mats.tile,rise=1.1){const group=new THREE.Group();group.position.set(x,y,z);parent.add(group);const shape=new THREE.Shape();shape.moveTo(-w/2,0);shape.lineTo(0,rise);shape.lineTo(w/2,0);shape.closePath();const geo=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false});const mesh=new THREE.Mesh(geo,material);mesh.position.z=-d/2;mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return group;}
function streetSign(parent,x,y,z,text,angle=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=angle;box(g,0,0,0,1.42,.34,.06,mats.dark,{cast:false});const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#253b35';ctx.fillRect(0,0,512,128);ctx.font='bold 54px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f0e5c7';ctx.fillText(text,256,64);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const plaque=new THREE.Mesh(new THREE.PlaneGeometry(1.38,.29),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide}));plaque.position.z=.036;g.add(plaque);parent.add(g);return g;}
const world=new THREE.Group();scene.add(world);
// Small, open square and four broad street mouths. North is +Z.
const plaza=new THREE.Mesh(new THREE.PlaneGeometry(52,42),paveMat);plaza.rotation.x=-Math.PI/2;plaza.position.y=-.12;plaza.receiveShadow=true;world.add(plaza);
const roadMat=mat('#5d5c56',.96),curbMat=mat('#c4bba6');
function road(x,z,w,d){box(world,x,-.18,z,w,.16,d,roadMat,{cast:false});}
road(0,34,11,30);road(0,-34,11,30);road(38,0,36,11);road(-38,0,36,11);
// A secondary opening toward the old quarter, visible between buildings.
road(-28,25,10,26);
for(const [x,z,w,d] of [[0,20,10,.35],[0,-20,10,.35],[26,0,.35,10],[-26,0,.35,10]])box(world,x,-.02,z,w,.2,d,curbMat,{cast:false});
// Subtle cobble bands frame the square without closing its street exits.
for(const [x,z,w,d] of [[0,17,50,.28],[0,-17,50,.28],[25,0,.28,34],[-25,0,.28,34]])box(world,x,-.035,z,w,.09,d,mats.cobble,{cast:false});

const obstacles=[];
function addObstacle(x,z,w,d){obstacles.push({x,z,w,d});}
function rowHouse({x,z,w=11,d=8,h=12,color='stone',floors=3,angle=0,balcony=true,roofOn=true,sign=''}){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=angle;world.add(g);const wall=color==='white'?mats.white:color==='plaster'?mats.plaster:color==='red'?mats.red:mats.stone;const base=color==='stone'?stoneMat:wall;
 box(g,0,h/2,0,w,h,d,base);box(g,0,.22,d/2+.12,w+.35,.44,.28,mats.stone2);
 const floorH=(h-.8)/floors;
 for(let floor=0;floor<floors;floor++){
  const yy=.75+floor*floorH+floorH*.43;
  const windows=Math.max(2,Math.floor(w/2.5));
  for(let i=0;i<windows;i++){
   const xx=-w/2+(i+1)*w/(windows+1),ww=floor===0?.85:1.04,wh=floor===0?1.38:1.55;
   box(g,xx,yy,d/2+.08,ww+.2,wh+.22,.15,mats.stone2,{cast:false});box(g,xx,yy,d/2+.18,ww,wh,.10,mats.glass,{cast:false});box(g,xx,yy,d/2+.24,.055,wh,.035,mats.cream,{cast:false});box(g,xx,yy,d/2+.24,ww,.05,.035,mats.cream,{cast:false});
   if(floor>0){box(g,xx,yy-wh*.42,d/2+.42,ww+.35,.12,.55,mats.stone2);if(balcony){box(g,xx,yy-.12,d/2+.62,ww+.22,.07,.07,mats.metal);for(let k=-3;k<=3;k++)box(g,xx+k*(ww+.22)/7,yy-.43,d/2+.62,.035,.58,.035,mats.metal,{cast:false});}}
   else box(g,xx,yy-wh*.58,d/2+.27,ww,.15,.13,mats.stone2);
  }
 }
 // Central wood entry and house-number plaque.
 box(g,0,1.42,d/2+.16,1.45,2.65,.18,mats.wood);box(g,0,2.55,d/2+.27,1.7,.15,.12,mats.stone2);
 for(let f=0;f<floors;f++)box(g,0,.57+f*floorH,w+.05,.12,.12,d+.12,mats.cream,{cast:false});
 if(roofOn){box(g,0,h+.14,0,w+.55,.24,d+.5,mats.wood);roof(g,0,h+.23,0,w+.4,d+.45,mats.tile,1.25);}
 if(sign)streetSign(g,0,h-.95,d/2+.6,sign);
 addObstacle(x,z,w*.78,d*.75);return g;
}
// Block perimeter; leave large, unmistakable gaps where each calle emerges.
rowHouse({x:-37,z:-13,w:14,d:9,h:12,color:'stone',sign:'CALLE GRANDE'});
rowHouse({x:-39,z:13,w:12,d:10,h:13,color:'plaster',sign:'CALLE SANTIAGO'});
rowHouse({x:-16,z:27,w:13,d:9,h:11,color:'red',sign:'CALLE COLICEO'});
rowHouse({x:16,z:27,w:12,d:9,h:13,color:'stone'});
rowHouse({x:39,z:14,w:12,d:10,h:14,color:'plaster',sign:'CALLE MÁRTIRES'});
rowHouse({x:39,z:-14,w:12,d:10,h:12,color:'red'});
rowHouse({x:15,z:-27,w:13,d:9,h:11,color:'white'});
rowHouse({x:-15,z:-27,w:14,d:9,h:12,color:'stone',sign:'CALLE SANTIAGO'});
// Farther façades line up with the outgoing streets, so the view continues down each exit.
for(let i=0;i<3;i++){rowHouse({x:-38,z:34+i*12,w:11,d:8,h:11+(i%2),color:i%2?'plaster':'stone',floors:3,sign:i===1?'CALLE SANTIAGO':''});rowHouse({x:39,z:-35-i*12,w:11,d:8,h:11+(i%2),color:i%2?'red':'stone',floors:3});rowHouse({x:0,z:39+i*12,w:10,d:8,h:10,color:i%2?'white':'stone',floors:3});rowHouse({x:0,z:-39-i*12,w:10,d:8,h:10,color:i%2?'plaster':'stone',floors:3});}

// Plaza de Abastos: a low civic market hall with a glazed arcade, sign and cornice.
const market=new THREE.Group();market.position.set(-12,0,-2);market.rotation.y=Math.PI/2;world.add(market);
box(market,0,3.8,0,17,7.6,10,mats.market);box(market,0,7.6,0,17.6,.28,10.6,mats.stone2);roof(market,0,7.82,0,17.8,10.8,mats.tile,1.2);
for(let i=0;i<6;i++){let x=-7+i*2.8;box(market,x,3.15,5.08,2.3,4.35,.12,mats.glass);box(market,x,5.2,5.18,2.45,.12,.16,mats.dark);box(market,x,1.1,5.2,2.45,.15,.2,mats.dark);}
box(market,0,5.95,5.28,5.7,.85,.18,mats.dark);streetSign(market,0,5.95,5.41,'PLAZA DE ABASTOS');addObstacle(-12,-2,8.5,5);

// Church of Santiago, opposite the market. Nave, buttresses, rose window and a visible bell tower.
const church=new THREE.Group();church.position.set(13,0,2);church.rotation.y=-Math.PI/2;world.add(church);
box(church,0,6.2,0,22,12,12,mats.stone2);box(church,0,12.25,0,22.4,.28,12.5,mats.wood);roof(church,0,12.45,0,22.7,12.8,mats.tile,2.25);
for(const x of [-9,-3,3,9]){box(church,x,5.2,6.05,1.1,10.3,1.1,mats.stone);box(church,x,10.5,6.05,1.65,.32,1.5,mats.stone);}
// Main portal facing the plaza.
box(church,0,2.25,6.28,3.5,4.5,.4,mats.cream);box(church,0,2.12,6.52,2.1,3.45,.16,mats.wood);box(church,0,4.18,6.58,2.2,.22,.2,mats.stone2);box(church,0,6.1,6.15,.42,.42,.28,mats.cream);
// Bell tower at the near end; arched dark belfry apertures.
box(church,8.1,9,1.4,5.1,18,5.7,mats.stone);box(church,8.1,18.3,1.4,5.5,.35,6.1,mats.cream);roof(church,8.1,18.55,1.4,5.5,6.1,mats.tile,1.45);
for(const z of [-.45,2.85]){box(church,8.1,13.2,z,1.2,2.45,.2,mats.dark);box(church,8.1,14.4,z,1.45,.18,.27,mats.cream);}
// Rose window on church's long side.
const rose=new THREE.Mesh(new THREE.CircleGeometry(.82,24),new THREE.MeshStandardMaterial({color:'#55746c',roughness:.5}));rose.position.set(-5.4,7,6.17);church.add(rose);
box(church,-11.5,.55,0,23,.9,13,mats.stone2);addObstacle(13,2,10,7);

// Cafés and corner shops as varied, fitted storefronts (kept clear of the main walking loop).
function awning(x,z,color){box(world,x,3.1,z,3.6,.12,1.1,mat(color));for(let i=0;i<6;i++)box(world,x-1.5+i*.6,2.93,z,.08,.28,1.12,i%2?mats.cream:mat(color));}
awning(-25,-8,'#a45e48');awning(26,9,'#667f76');
// Planters, trees, old iron lamps and benches.
function tree(x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);world.add(g);const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16*s,.25*s,2.5*s,7),mats.wood);trunk.position.y=1.25*s;trunk.castShadow=true;g.add(trunk);for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.IcosahedronGeometry((1.05-i*.12)*s,1),mat(i===1?'#65805a':'#506e50'));crown.position.set((i-1)*.38*s,2.65*s+i*.48*s,((i%2)*.28-.14)*s);crown.castShadow=true;g.add(crown);}return g;}
for(const [x,z,s] of [[-21,-12,1.1],[22,-14,1],[24,14,.9],[-23,13,1.1],[-5,13,.8],[5,-12,.8]])tree(x,z,s);
function lamp(x,z){const g=new THREE.Group();g.position.set(x,0,z);world.add(g);const pole=new THREE.Mesh(new THREE.CylinderGeometry(.065,.12,4.4,8),mats.metal);pole.position.y=2.2;g.add(pole);box(g,0,4.5,0,.58,.5,.58,mats.cream);const light=new THREE.PointLight('#ffe3a2',16,13,2);light.position.y=4.4;g.add(light);return g;}
for(const p of [[-21,-3],[21,-2],[-8,14],[7,-14],[-1,0],[0,17]])lamp(...p);
function bench(x,z,rot=0){const g=new THREE.Group();g.position.set(x,.35,z);g.rotation.y=rot;world.add(g);box(g,0,.35,0,1.8,.14,.42,mats.wood);box(g,0,.67,-.16,1.8,.62,.12,mats.wood);for(const dx of [-.65,.65]){box(g,dx,.05,0,.12,.6,.12,mats.metal);box(g,dx,.4,-.17,.12,.55,.12,mats.metal);}}
bench(-4,-13);bench(4,13);bench(20,0,Math.PI/2);
// Discreet granite fountain/monument to make the plaza centre legible.
const basin=new THREE.Mesh(new THREE.CylinderGeometry(1.45,1.6,.45,10),mats.stone2);basin.position.set(0,.15,0);world.add(basin);const plinth=new THREE.Mesh(new THREE.CylinderGeometry(.48,.62,1.75,8),mats.stone);plinth.position.set(0,1.18,0);world.add(plinth);const cap=new THREE.Mesh(new THREE.CylinderGeometry(.72,.58,.28,8),mats.cream);cap.position.set(0,2.16,0);world.add(cap);

// Human player, built from shaped low-poly meshes and joint pivots.
const actor=new THREE.Group();scene.add(actor);const body=new THREE.Group();actor.add(body);
const skin=mat('#c38c69'),hair=mat('#493c35'),shirt=mat('#3d5d52'),pants=mat('#303d45'),shoe=mat('#342d28');
function limb(parent,x,y,z,top,bottom,len,material){const pivot=new THREE.Group();pivot.position.set(x,y,z);parent.add(pivot);const mesh=new THREE.Mesh(new THREE.CapsuleGeometry((top+bottom)/4,len,4,8),material);mesh.position.y=-len/2;mesh.scale.x=top/bottom;mesh.castShadow=true;pivot.add(mesh);return pivot;}
const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.34,.58,5,10),shirt);torso.position.y=1.24;torso.castShadow=true;body.add(torso);
const neck=new THREE.Mesh(new THREE.CylinderGeometry(.12,.15,.2,8),skin);neck.position.y=1.69;body.add(neck);
const head=new THREE.Mesh(new THREE.SphereGeometry(.235,12,10),skin);head.position.y=1.92;head.scale.set(.88,1.12,.92);head.castShadow=true;body.add(head);
const haircap=new THREE.Mesh(new THREE.SphereGeometry(.24,12,7,0,Math.PI*2,0,Math.PI*.48),hair);haircap.position.set(0,2.01,-.015);haircap.castShadow=true;body.add(haircap);
const legs=[limb(body,-.17,.88,0,.29,.2,.77,pants),limb(body,.17,.88,0,.29,.2,.77,pants)];
const arms=[limb(body,-.43,1.48,0,.22,.14,.67,shirt),limb(body,.43,1.48,0,.22,.14,.67,shirt)];
for(const [i,x] of [-.17,.17].entries()){const foot=new THREE.Mesh(new THREE.BoxGeometry(.22,.14,.37),shoe);foot.position.set(x,.08,.1);foot.castShadow=true;body.add(foot);}
// simple facial detail facing +Z
for(const x of [-.075,.075]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.021,7,6),mats.dark);eye.position.set(x,1.95,.204);body.add(eye);}

const state={x:0,z:8,yaw:Math.PI,pitch:.16,dist:7.2,run:false,keys:new Set(),drag:false,lastX:0,lastY:0};actor.position.set(state.x,0,state.z);
const keys=new Set();addEventListener('keydown',e=>{keys.add(e.key.toLowerCase());if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase()))e.preventDefault();if(e.key.toLowerCase()==='m')toggleMap();if(e.key==='Escape'){document.querySelector('#map').classList.add('hidden');document.querySelector('#credits').classList.add('hidden');}});addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
canvas.addEventListener('pointerdown',e=>{state.drag=true;state.lastX=e.clientX;state.lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});canvas.addEventListener('pointermove',e=>{if(state.drag){state.yaw-= (e.clientX-state.lastX)*.004;state.pitch=Math.max(-.08,Math.min(.62,state.pitch+(e.clientY-state.lastY)*.003));state.lastX=e.clientX;state.lastY=e.clientY;}});canvas.addEventListener('pointerup',()=>state.drag=false);canvas.addEventListener('pointercancel',()=>state.drag=false);canvas.addEventListener('wheel',e=>{state.dist=Math.max(3,Math.min(11,state.dist+e.deltaY*.008));},{passive:true});
addEventListener('resize',()=>{renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();});
const stick=document.querySelector('#stick'),touchVec={x:0,z:0};let activePointer=null;
stick.addEventListener('pointerdown',e=>{activePointer=e.pointerId;stick.setPointerCapture(e.pointerId);stickMove(e);});stick.addEventListener('pointermove',e=>{if(activePointer===e.pointerId)stickMove(e);});function stickMove(e){const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),m=Math.max(1,Math.hypot(dx,dy)),limit=38,nx=dx/m,ny=dy/m,amt=Math.min(1,m/limit);touchVec.x=nx*amt;touchVec.z=ny*amt;stick.firstElementChild.style.transform=`translate(${nx*limit*amt}px,${ny*limit*amt}px)`;}function stickEnd(){activePointer=null;touchVec.x=touchVec.z=0;stick.firstElementChild.style.transform=''}stick.addEventListener('pointerup',stickEnd);stick.addEventListener('pointercancel',stickEnd);document.querySelector('#run').addEventListener('pointerdown',()=>state.run=true);for(const ev of ['pointerup','pointercancel','pointerleave'])document.querySelector('#run').addEventListener(ev,()=>state.run=false);
let last=performance.now(),walk=0;
function groundBlocked(x,z){for(const b of obstacles)if(Math.abs(x-b.x)<b.w/2+.5&&Math.abs(z-b.z)<b.d/2+.5)return true;return false;}
function update(dt){let f=(keys.has('w')||keys.has('arrowup')?-1:0)+(keys.has('s')||keys.has('arrowdown')?1:0)+touchVec.z;let s=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+touchVec.x;state.run=keys.has('shift')||state.run;const len=Math.hypot(f,s);if(len>.05){f/=len;s/=len;const speed=(state.run?7.2:3.9)*dt,dx=(Math.sin(state.yaw)*f+Math.cos(state.yaw)*s)*speed,dz=(Math.cos(state.yaw)*f-Math.sin(state.yaw)*s)*speed;let nx=state.x+dx,nz=state.z+dz;if(!groundBlocked(nx,state.z))state.x=nx;if(!groundBlocked(state.x,nz))state.z=nz;walk+=dt*(state.run?11:7);legs[0].rotation.x=Math.sin(walk)*.47;legs[1].rotation.x=-Math.sin(walk)*.47;arms[0].rotation.x=-Math.sin(walk)*.38;arms[1].rotation.x=Math.sin(walk)*.38;body.position.y=Math.abs(Math.sin(walk*2))*.025;}else{state.run=false;legs.forEach(l=>l.rotation.x=THREE.MathUtils.damp(l.rotation.x,0,8,dt));arms.forEach(l=>l.rotation.x=THREE.MathUtils.damp(l.rotation.x,0,8,dt));body.position.y=THREE.MathUtils.damp(body.position.y,0,8,dt);}actor.position.set(state.x,0,state.z);actor.rotation.y=Math.atan2(Math.sin(state.yaw),Math.cos(state.yaw))+Math.PI;}
function frame(){requestAnimationFrame(frame);const now=performance.now(),dt=Math.min(.04,(now-last)/1000);last=now;update(dt);const focus=new THREE.Vector3(state.x,1.15,state.z),cameraYaw=state.yaw+Math.PI,dir=new THREE.Vector3(Math.sin(cameraYaw)*Math.cos(state.pitch),Math.sin(state.pitch),Math.cos(cameraYaw)*Math.cos(state.pitch));const target=focus.clone().add(dir.multiplyScalar(-state.dist));camera.position.lerp(target,1-Math.exp(-7*dt));camera.lookAt(focus);renderer.render(scene,camera);}frame();

function paintMap(){const c=document.querySelector('#mapCanvas'),g=c.getContext('2d'),w=c.width,h=c.height;g.fillStyle='#e7e1d3';g.fillRect(0,0,w,h);g.fillStyle='#d0c3a6';g.fillRect(190,120,260,205);g.fillStyle='#a1a78a';g.fillRect(260,175,120,80);g.fillStyle='#b99f77';g.fillRect(210,145,55,90);g.fillStyle='#837261';g.fillRect(378,135,53,115);g.fillStyle='#d2c5ad';for(let i=0;i<7;i++){g.fillRect(105+i*55,30,35,80);g.fillRect(105+i*55,335,35,75);g.fillRect(45,85+i*42,120,30);g.fillRect(450,85+i*42,140,30);}g.fillStyle='#5e5548';g.fillRect(165,195,330,55);g.fillRect(292,70,42,270);g.fillRect(95,235,150,42);g.font='600 15px sans-serif';g.textAlign='center';g.fillStyle='#fff4dc';g.fillText('PLAZA DEL RASO',330,226);g.fillStyle='#433b32';g.font='13px sans-serif';g.fillText('IGLESIA DE SANTIAGO',404,277);g.fillText('PLAZA DE ABASTOS',232,120);g.fillText('C. GRANDE · MÁRTIRES',330,48);g.fillText('C. SANTIAGO',330,390);g.fillText('C. COLICEO',115,215);g.fillText('Tu posición',330,280);g.fillStyle='#234c40';g.beginPath();g.arc(w/2+(state.x*4),h/2-(state.z*4),7,0,Math.PI*2);g.fill();}
function toggleMap(){const p=document.querySelector('#map');p.classList.toggle('hidden');if(!p.classList.contains('hidden'))paintMap();}
document.querySelector('#start').onclick=()=>document.querySelector('#welcome').classList.add('hidden');document.querySelector('#mapBtn').onclick=toggleMap;document.querySelector('#closeMap').onclick=toggleMap;document.querySelector('#fullBtn').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();document.querySelector('#creditsBtn').onclick=()=>document.querySelector('#credits').classList.remove('hidden');document.querySelector('#closeCredits').onclick=()=>document.querySelector('#credits').classList.add('hidden');document.querySelector('#qualityBtn').onclick=e=>{const choices=['Auto','Alta','Fluida'];const ix=(choices.indexOf(e.currentTarget.textContent.replace('Calidad: ',''))+1)%choices.length;e.currentTarget.textContent='Calidad: '+choices[ix];renderer.shadowMap.enabled=choices[ix]!=='Fluida';};
