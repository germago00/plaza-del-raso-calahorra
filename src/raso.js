import * as T from 'three';
import {inside,makeWorld} from './raso-world.js';
import {advanceGait,createAvatar} from './avatar.js';
import {loadVisitorModel} from './avatar-realistic.js';
import {createDriving} from './calahorra-driving.js';
import {martiresBuildings} from './calahorra-martires.js';

const $=id=>document.getElementById(id);
const canvas=$('scene');
const coarse=matchMedia('(pointer:coarse)').matches;
const views={
  cariatides:{label:'Cariátides',at:[-220.5,-152.8],toward:[-215.5,-158.8]},
  pasaje:{label:'Pasaje Díaz',at:[-173.5,-111.5],toward:[-176,-123.5]},
  baronesa:{label:'Casa de la Baronesa',at:[-90.0,-52.0],toward:[-94.0,-46.8]},
  ayuntamiento:{label:'Ayuntamiento',at:[-305,-208],toward:[-307.25,-221.54]},
  escalinata:{label:'Escalinata del Ayuntamiento',at:[-304.10,-218.99],toward:[-306.96,-221.88]},
  porticos:{label:'Soportal del Ayuntamiento',at:[-308.10,-223.00],toward:[-303.21,-228.00]},
  coche:{label:'Coche junto a Quintiliano',at:[-268.58,-194.97],toward:[-266.63,-193.11]},
  teatro:{label:'Cruce de Mártires y Teatro',at:[-239.2,-171.3],toward:[-232,-176]},
  cavas:{label:'Cruce de Cavas',at:[-148.0,-90.0],toward:[-104,-59]},
  sol:{label:'Cruce del Sol',at:[-112.5,-65.25],toward:[-86,-48]},
  glorieta:{label:'Glorieta de Quintiliano',at:[-278.0,-216.9],toward:[-292,-197]},
  grande:{label:'Calle Grande',at:[-102,-59],toward:[-31,-12]},
  plaza:{label:'Plaza',at:[-17,5],toward:[29,-2]},
  santiago:{label:'Santiago',at:[8,2],toward:[30,-2]},
  abastos:{label:'Abastos',at:[-30,18],toward:[-39,27]},
  parador:{label:'Parador · Paseo del Mercadal',at:[-38,-501],toward:[-34,-517]},
  valvaneraBebricio:{label:'Valvanera · por Bebricio',at:[-687,-484],toward:[-693,-490]},
  valvaneraGallarza:{label:'Valvanera · por General Gallarza',at:[-600,-574],toward:[-604,-579]},
  sectorB5:{label:'Barrio B5 · Río Oja',at:[-463,-961],toward:[-460,-1117]},
  rioja:{label:'Avenida de la Rioja',at:[8,279.5],toward:[17.9,282]},
  avenidaNumancia:{label:'Avenida de Numancia',at:[-1221,-140.9],toward:[-1215.2,-141.2]},
  bebricioExtension:{label:'Calle Bebricio · ampliación',at:[-1218.8,-901],toward:[-1203.9,-881.5]},
  sanBlas:{label:'Calle San Blas',at:[343,-186.5],toward:[340,-194.6]},
  paseoBolas:{label:'Paseo de las Bolas',at:[352.7,300.9],toward:[362.7,295]},
  avenidaEbro:{label:'Avenida del Ebro',at:[608.6,-1222],toward:[614.2,-1233.3]},
  estacion:{label:'Avenida de la Estación',at:[211.7,-679.7],toward:[221.2,-694.8]},
  sanAdrian:{label:'Carretera de San Adrián',at:[651.3,-1308.4],toward:[658.5,-1323.1]},
};
const mouths=['Calle Grande','Calle Coliceo','Calle Mayor','Calle Santiago','Calle Angel Olivan','Calle Toriles','Calle Casa Santa','Calle Río Oja','Calle Río Alhama','Calle Río Iregua','Calle Río Tirón','Calle Río Cárdenas','Calle Río Jubera','Calle Río Leza','Calle Río Linares','Calle Río Manzanares','Calle Río Najerilla','Calle Río Piqueras','Calle Río Portilla','Calle Río Urbión','Avenida de la Rioja','Avenida de Numancia','Calle San Blas','Paseo de las Bolas','Avenida del Ebro','Avenida de la Estación','Carretera de San Adrián'];

function contactShadow(scene){
  const source=document.createElement('canvas');
  source.width=source.height=64;
  const ctx=source.getContext('2d'),gradient=ctx.createRadialGradient(32,32,1,32,32,31);
  gradient.addColorStop(0,'rgba(24,22,18,.43)');
  gradient.addColorStop(.52,'rgba(24,22,18,.19)');
  gradient.addColorStop(1,'rgba(24,22,18,0)');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,64,64);
  const texture=new T.CanvasTexture(source);
  const shadow=new T.Mesh(new T.PlaneGeometry(1.0,1.15),new T.MeshBasicMaterial({
    map:texture,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,
  }));
  shadow.rotation.order='XYZ';
  shadow.rotation.x=-Math.PI/2;
  scene.add(shadow);
  return shadow;
}

async function initialise() {
  async function load(name, message){
    const response=await fetch('./data/'+name+'.json?v=calahorra-urbana-3');
    if(!response.ok)throw new Error(message);
    return response.json();
  }
  async function loadElevation(){
    const [metaResponse,compressedResponse]=await Promise.all([
      fetch('./data/elevation-meta.json?v=calahorra-urbana-3'),
      fetch('./data/elevation.bin.gz?v=calahorra-urbana-3'),
    ]);
    if(!metaResponse.ok||!compressedResponse.ok)throw new Error('No se pudieron cargar las cotas del IGN.');
    const meta=await metaResponse.json();
    let binary;
    if('DecompressionStream' in window){
      binary=await new Response(compressedResponse.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    }else{
      const fallback=await fetch('./data/elevation.bin?v=calahorra-urbana-3');
      if(!fallback.ok)throw new Error('No se pudo descomprimir el relieve del IGN.');
      binary=await fallback.arrayBuffer();
    }
    if(binary.byteLength!==meta.size[0]*meta.size[1]*2)throw new Error('El relieve descargado está incompleto.');
    return {...meta,values:new Int16Array(binary)};
  }
  const look=$('visitor');
  try{look.value=localStorage.getItem('calahorra.visitor')==='woman'?'woman':'man';}catch{}
  loadVisitorModel(look.value);
  const [mapData,elevation]=await Promise.all([
    load('calahorra','No se pudo cargar el plano.'),
    loadElevation(),
  ]);
  const renderer=new T.WebGLRenderer({canvas,antialias:!coarse,powerPreference:'high-performance'});
  renderer.shadowMap.enabled=!coarse;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.13;
  const scene=new T.Scene();scene.background=new T.Color('#adc9dd');scene.fog=new T.Fog('#b9cdd7',220,1050);
  scene.add(new T.HemisphereLight('#e4edf7','#9c8565',1.85));
  const sun=new T.DirectionalLight('#fff0d9',2.45);
  sun.position.set(-49,68,-31);sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-67,right:67,top:61,bottom:-61,near:1,far:170});
  sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.05;sun.shadow.bias=-.0002;scene.add(sun);
  const world=makeWorld(scene,mapData,elevation);
  scene.add(sun.target);
  const camera=new T.PerspectiveCamera(57,1,.12,1350);
  const avatar=createAvatar({ground:world.grade,look:look.value,realistic:true});
  scene.add(avatar.root);
  look.onchange=()=>{
    avatar.setAppearance(look.value);
    try{localStorage.setItem('calahorra.visitor',look.value);}catch{}
  };
  const shadow=contactShadow(scene);
  const car=createDriving(world),carAction=$('carAction'),driveHelp=$('driveHelp');
  const position=new T.Vector3(),focus=new T.Vector3(),desired=new T.Vector3();
  const keys=new Set(),stick=new T.Vector2();
  let yaw=0,tilt=.25,zoom=5.1,phase=0,started=false,drag=null,thumb=null,lastMap=0,snap=true,chosen=null;
  let steerView=0,cachedHint='',lastShadow=0;

  function resize(){
    const width=canvas.clientWidth,height=canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio,coarse?1.15:1.55,Math.sqrt((coarse?700000:2300000)/(width*height))));
    renderer.setSize(width,height,false);
    camera.aspect=width/height;camera.updateProjectionMatrix();
  }
  function visit(view){
    if(car.driving())return;
    position.set(view.at[0],world.grade(...view.at),view.at[1]);
    yaw=Math.atan2(view.toward[0]-position.x,view.toward[1]-position.z);
    avatar.root.rotation.y=yaw;avatar.resetTransition();phase=0;
    avatar.root.position.copy(position);tilt=.25;snap=true;
  }
  const startView=new URLSearchParams(location.search).get('vista');
  visit(startView==='soportal'?views.porticos:views[startView]||views.ayuntamiento);resize();addEventListener('resize',resize);

  function pass(x,z){
    const [minX,maxX,minZ,maxZ]=mapData.bounds||[-326,78,-254,82];
    if(x < minX || x > maxX || z < minZ || z > maxZ || !world.walkable(x,z))return false;
    return [[0,0],[.26,0],[-.26,0],[0,.26],[0,-.26]].every(([dx,dz])=>!world.blocks(x+dx,z+dz)&&!car.occupied(x+dx,z+dz));
  }

  function toggleCar(){
    if(!started||$('mapDialog').open||$('photosDialog').open)return;
    if(car.driving()){
      const point=car.exit(pass);
      if(!point){
        driveHelp.textContent=Math.abs(car.speed())>.48?'Frena para bajar.':'Acerca el coche a un sitio con espacio para bajar.';
        return;
      }
      position.set(point[0],world.grade(...point),point[1]);
      avatar.root.rotation.y=yaw;
      avatar.resetTransition();
      phase=0;
      driveHelp.textContent='';
    }else{
      if(!car.nearby(position))return;
      yaw=car.start();
      steerView=0;
      tilt=.18;
      driveHelp.textContent=coarse?'Joystick para conducir · Pulsa Bajar para salir':'W/S acelerar y marcha atrás · A/D girar · Espacio frenar';
    }
    keys.clear();
    shadow.visible=!car.driving();
    avatar.root.visible=!car.driving();
    for(const button of document.querySelectorAll('#visits button,[data-view]'))button.disabled=car.driving();
    snap=true;
  }
  carAction.onclick=toggleCar;

  const mapBox={centre:[-392.5,337.5],scale:.149};
  const boundsOf=points=>points.reduce((b,p)=>[Math.min(b[0],p[0]),Math.max(b[1],p[0]),Math.min(b[2],p[1]),Math.max(b[3],p[1])],[Infinity,-Infinity,Infinity,-Infinity]);
  const roadBounds=world.roads.map(s=>boundsOf(s.points));
  const buildingBounds=mapData.buildings.map(b=>boundsOf(b.polygons.flatMap(rings=>rings[0])));
  const intersects=(b,v,target,pad=0)=>b[1]>=v.centre[0]-target.width/(2*v.scale)-pad&&b[0]<=v.centre[0]+target.width/(2*v.scale)+pad&&b[3]>=v.centre[1]-target.height/(2*v.scale)-pad&&b[2]<=v.centre[1]+target.height/(2*v.scale)+pad;
  function coordinate(target,x,z,view){
    return [target.width/2+(x-view.centre[0])*view.scale,target.height/2+(z-view.centre[1])*view.scale];
  }
  function paintMap(target,view,labels){
    const c=target.getContext('2d');
    c.fillStyle='#e7e0d1';c.fillRect(0,0,target.width,target.height);
    const path=(p)=>{
      p.forEach(([x,z],i)=>{const [a,b]=coordinate(target,x,z,view);if(i)c.lineTo(a,b);else c.moveTo(a,b);});
    };
    c.beginPath();path(world.plaza);c.fillStyle='#f9edcf';c.fill();
    c.lineCap=c.lineJoin='round';
    for(let i=0;i<world.roads.length;i++){
      const s=world.roads[i];if(!labels&&!intersects(roadBounds[i],view,target,8))continue;
      c.beginPath();path(s.points);c.strokeStyle='#fcf8ee';c.lineWidth=s.width*view.scale;c.stroke();
    }
    c.beginPath();path(world.island);c.fillStyle='#a5af85';c.fill();
    if(labels){
      for(const s of world.routeRoads){
        c.beginPath();path(s.points);c.strokeStyle='#ad7452';c.lineWidth=2.8;c.stroke();
      }
    }
    for(let bi=0;bi<mapData.buildings.length;bi++){
      const b=mapData.buildings[bi];if(!labels&&!intersects(buildingBounds[bi],view,target,7))continue;
      for(const rings of b.polygons){
      c.beginPath();for(const ring of rings){path(ring);c.closePath();}
      c.fillStyle=b===chosen?'#ae6242':b.ref==='5840028WM8854S'||b.ref==='5539343WM8853N'?'#9e7d5d':'#bcb09d';
      c.fill('evenodd');c.strokeStyle='#948671';c.lineWidth=.6;c.stroke();
      }
    }
    if(labels){
      c.font=`600 ${view.scale<.2?10:12}px system-ui`;c.fillStyle='#3d3b31';c.strokeStyle='#faf3e6';c.lineWidth=3;
      for(const s of world.roads.filter(s=>mouths.includes(s.name))){
        const sorted=[...s.points].sort((a,b)=>Math.hypot(...a)-Math.hypot(...b));
        const p=sorted.find(p=>Math.hypot(...p)>35&&Math.hypot(...p)<79)||sorted[0];
        const [x,z]=coordinate(target,...p,view);
        c.strokeText(s.name,x+3,z-3);c.fillText(s.name,x+3,z-3);
      }
      for(const [text,x,z] of [['Ayuntamiento',-320,-230],['Glorieta de Quintiliano',-307,-186],['Calle Mártires',-234,-153],['Calle Grande',-105,-44],['El Raso',0,1],['Parador',-38,-501],['Valvanera · Bebricio',-687,-484],['Valvanera · Gallarza',-600,-574],['Barrio B5',-463,-961],['Avenida Numancia',-1221,-141],['Bebricio',-1219,-901],['Avenida de la Rioja',8,280],['San Blas',343,-187],['Paseo de las Bolas',353,301],['Avenida del Ebro',609,-1222],['Estación',212,-680],['San Adrián',651,-1308]]){
        const [u,v]=coordinate(target,x,z,view);
        c.strokeText(text,u,v);c.fillText(text,u,v);
      }
      c.fillText('N ↑',target.width-39,23);
    }
    const [x,z]=coordinate(target,position.x,position.z,view);
    c.save();c.translate(x,z);c.rotate(Math.PI-yaw);c.fillStyle='#264b40';c.strokeStyle='white';c.lineWidth=1.7;
    c.beginPath();c.moveTo(0,-9);c.lineTo(6,7);c.lineTo(0,4);c.lineTo(-6,7);c.closePath();c.fill();c.stroke();c.restore();
  }
  const map=$('map');
  function openMap(){
    if($('mapDialog').open){$('mapDialog').close();return;}
    car.pause();
    $('mapDialog').showModal();paintMap(map,mapBox,true);
  }
  map.addEventListener('click',e=>{
    const r=map.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width*map.width,z=(e.clientY-r.top)/r.height*map.height;
    chosen=mapData.buildings.find(b=>b.polygons.some(([ring,...holes])=>{
      const a=(x-map.width/2)/mapBox.scale+mapBox.centre[0],d=(z-map.height/2)/mapBox.scale+mapBox.centre[1];
      return inside(a,d,ring)&&!holes.some(h=>inside(a,d,h));
    }));
    $('selection').textContent=chosen?(chosen.ref.startsWith('osm:')||chosen.ref.startsWith('osm-ext:')?'Huella OpenStreetMap · '+chosen.ref.replace(/^osm-ext:/,''):(martiresBuildings[chosen.ref]?'Mártires '+martiresBuildings[chosen.ref].number+' · ':'Referencia catastral · ')+chosen.ref+(chosen.floorSource?' · '+chosen.floors+' plantas según Catastro':'')):'Pulsa sobre una huella para ver su referencia catastral.';
    paintMap(map,mapBox,true);
  });
  for(const view of Object.values(views).sort((a,b)=>a.label.localeCompare(b.label,'es'))){
    const button=document.createElement('button');button.textContent=view.label;
    button.onclick=()=>{$('mapDialog').close();visit(view);};$('visits').append(button);
  }
  for(const button of document.querySelectorAll('[data-view]'))button.onclick=()=>{
    $('photosDialog').close();visit(views[button.dataset.view]);
  };
  $('mapButton').onclick=$('miniButton').onclick=openMap;
  $('photosButton').onclick=()=>{car.pause();$('photosDialog').showModal();};
  $('start').disabled=false;$('start').textContent='Empezar el paseo →';
  $('start').onclick=()=>{started=true;$('welcome').close();};
  addEventListener('keydown',e=>{
    if(e.code==='KeyE'&&!e.repeat){toggleCar();return;}
    if(e.code==='Space'&&car.driving()&&started&&!$('mapDialog').open&&!$('photosDialog').open)e.preventDefault();
    if(e.code==='KeyM'&&!e.repeat&&!$('photosDialog').open){e.preventDefault();openMap();return;}
    if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
    keys.add(e.code);
  });
  addEventListener('keyup',e=>keys.delete(e.code));
  addEventListener('blur',()=>{keys.clear();car.pause();stick.set(0,0);});
  canvas.addEventListener('pointerdown',e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return;
    if(car.driving())steerView=T.MathUtils.clamp(steerView-(e.clientX-drag.x)*.0046,-1.7,1.7);
    else yaw-=(e.clientX-drag.x)*.0046;tilt=T.MathUtils.clamp(tilt+(e.clientY-drag.y)*.0035,.02,.71);
    drag.x=e.clientX;drag.y=e.clientY;
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;});
  canvas.addEventListener('wheel',e=>{zoom=T.MathUtils.clamp(zoom+e.deltaY*.004,2.7,8.7);},{passive:true});
  const pad=$('joystick');
  const moveStick=e=>{
    const r=pad.getBoundingClientRect();
    stick.set((e.clientX-r.left-r.width/2)/33,(e.clientY-r.top-r.height/2)/33).clampLength(0,1);
    pad.firstElementChild.style.transform='translate('+stick.x*33+'px,'+stick.y*33+'px)';
  };
  pad.onpointerdown=e=>{thumb=e.pointerId;pad.setPointerCapture(thumb);moveStick(e);};
  pad.onpointermove=e=>{if(thumb===e.pointerId)moveStick(e);};
  pad.onlostpointercapture=()=>{thumb=null;stick.set(0,0);pad.firstElementChild.style.transform='';};

  const shadowAnchor=new T.Vector2(Infinity,Infinity);
  let last=performance.now();
  renderer.setAnimationLoop(time=>{
    const dt=T.MathUtils.clamp((time-last)/1000,0,.045);last=time;
    if(document.hidden)return;
    let speed=0;
    if(started&&!$('mapDialog').open&&!$('photosDialog').open){
      const f=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'))-stick.y;
      const s=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))+stick.x;
      const magnitude=Math.hypot(f,s);
      if(car.driving()){
        car.update(dt,f,s,keys.has('Space'));
        position.copy(car.root.position);
        if(!drag)steerView=T.MathUtils.damp(steerView,0,2.1,dt);
        const angle=car.heading()+steerView-yaw;
        yaw+=Math.atan2(Math.sin(angle),Math.cos(angle))*(1-Math.exp(-7*dt));
      }else if(magnitude>.06){
        const move=(keys.has('ShiftLeft')||keys.has('ShiftRight')?5.55:2.35)*dt/Math.max(1,magnitude);
        const dx=(Math.sin(yaw)*f-Math.cos(yaw)*s)*move,dz=(Math.cos(yaw)*f+Math.sin(yaw)*s)*move;
        const x=position.x,z=position.z;
        if(pass(x+dx,z))position.x+=dx;
        if(pass(position.x,z+dz))position.z+=dz;
        const distance=Math.hypot(position.x-x,position.z-z);
        speed=distance/Math.max(dt,.001);
        if(distance>.001){
          const target=Math.atan2(position.x-x,position.z-z),delta=target-avatar.root.rotation.y;
          avatar.root.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-14*dt));
          phase=advanceGait(phase,distance,speed);
        }
      }
    }
    if(!car.driving()){
    position.y=world.grade(position.x,position.z);
    avatar.root.position.copy(position);
    avatar.update(dt,speed,phase,{mode:'walk',grounded:true});
    shadow.position.set(position.x,position.y+.041,position.z);
    shadow.rotation.z=-avatar.root.rotation.y;
    const slopeX=(world.grade(position.x+.14,position.z)-world.grade(position.x-.14,position.z))/.28;
    const slopeZ=(world.grade(position.x,position.z+.14)-world.grade(position.x,position.z-.14))/.28;
    shadow.rotation.x=-Math.PI/2+Math.atan(slopeZ);
    shadow.rotation.y=Math.atan(slopeX);
    }
    const following=car.driving();
    focus.set(position.x,position.y+(following?1.32:1.62),position.z);
    let distance=following?zoom+1.35:zoom;
    for(let d=.55;d<=distance;d+=.3)if(world.blocks(position.x-Math.sin(yaw)*d,position.z-Math.cos(yaw)*d)){distance=Math.max(.4,d-.35);break;}
    const cameraX=position.x-Math.sin(yaw)*distance,cameraZ=position.z-Math.cos(yaw)*distance;
    desired.set(cameraX,Math.max(position.y+(following?1.95:1.61)+tilt*distance,world.grade(cameraX,cameraZ)+1.08),cameraZ);
    if(snap||world.blocks(camera.position.x,camera.position.z)||Math.hypot(camera.position.x-position.x,camera.position.z-position.z)>distance+.65){
      camera.position.copy(desired);snap=false;
    }else{
      camera.position.lerp(desired,1-Math.exp(-14*dt));
      if(world.blocks(camera.position.x,camera.position.z))camera.position.copy(desired);
    }
    const lookAhead=4.5;
    focus.x+=Math.sin(yaw)*lookAhead;
    focus.z+=Math.cos(yaw)*lookAhead;
    focus.y+=Math.min(.9,Math.max(-.9,world.grade(focus.x,focus.z)-position.y))+tilt*.82;
    camera.lookAt(focus);
    if(time-lastMap>180){
      lastMap=time;$('place').textContent=world.streetAt(position.x,position.z)+' · '+(following?Math.round(Math.abs(car.speed())*3.6)+' km/h':Math.round(position.y+world.metresAboveSeaLevel)+' m');
      const hint=started&&(following||car.nearby(position))?(following?'Bajar del coche':'Conducir'):'';
      if(hint!==cachedHint){carAction.hidden=!hint;carAction.textContent=(coarse?'':'E · ')+hint;cachedHint=hint;}
      paintMap($('mini'),{centre:[position.x,position.z],scale:2.55},false);
    }
    if(!coarse&&(Math.hypot(shadowAnchor.x-position.x,shadowAnchor.y-position.z)>25||(following&&time-lastShadow>180))){
      lastShadow=time;
      shadowAnchor.set(position.x,position.z);
      sun.target.position.copy(position);
      sun.position.set(position.x-49,position.y+68,position.z-31);
      renderer.shadowMap.needsUpdate=true;
    }
    world.streamBuildings(position.x,position.z);
    world.animate(time/1000,position);
    renderer.render(scene,camera);
  });
}
initialise().catch(error=>{$('loadError').textContent=error.message;$('start').textContent='Paseo no disponible';});
