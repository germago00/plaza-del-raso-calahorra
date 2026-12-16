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
  ayuntamiento:{label:'Ayuntamiento',at:[-305,-208],toward:[-307.25,-221.54]},
  escalinata:{label:'Escalinata del Ayuntamiento',at:[-304.10,-218.99],toward:[-306.96,-221.88]},
  coche:{label:'Coche junto a Quintiliano',at:[-268.58,-194.97],toward:[-266.63,-193.11]},
  teatro:{label:'Cruce de Mártires y Teatro',at:[-239.2,-171.3],toward:[-232,-176]},
  cavas:{label:'Cruce de Cavas',at:[-148.0,-90.0],toward:[-104,-59]},
  glorieta:{label:'Glorieta de Quintiliano',at:[-278.0,-216.9],toward:[-292,-197]},
  grande:{label:'Calle Grande',at:[-102,-59],toward:[-31,-12]},
  mayor:{label:'Calle Mayor',at:[110,64],toward:[139,85]},
  plaza:{label:'Plaza',at:[-17,5],toward:[29,-2]},
  santiago:{label:'Santiago',at:[8,2],toward:[30,-2]},
  abastos:{label:'Abastos',at:[-30,18],toward:[-39,27]},
  sanFrancisco:{label:'San Francisco',at:[235,119],toward:[235,133]},
  sanAndres:{label:'Iglesia de San Andrés',at:[406.5,16.7],toward:[412.6,-12.9]},
  catedral:{label:'Catedral de Santa María',at:[265.5,303],toward:[289,286.8]},
  palacioEpiscopal:{label:'Palacio Episcopal',at:[272,274],toward:[258,256]},
  mercadal:{label:'Paseo del Mercadal',at:[-163,-350],toward:[-88,-431]},
  miradorPlanillo:{label:'Mirador del Planillo',at:[388.7,34.2],toward:[401.6,55.8]},
  bellavista:{label:'Calle Bellavista',at:[410.4,-73.2],toward:[430,-33]},
  mediavillaInicio:{label:'Mediavilla · acceso desde Quintiliano',at:[-295.7,-178.4],toward:[-290.33,-172.54]},
  mediavillaBaja:{label:'Mediavilla · extremo sur',at:[264.9,350.1],toward:[252.14,329.43]},
  mediavillaAlta:{label:'Mediavilla · tramo alto',at:[-229,-13],toward:[-209,48]},
  mediavillaMedia:{label:'Mediavilla · tramo central',at:[-5,132],toward:[35,154]},
  mediavillaPlaza:{label:'Mediavilla · junto al Palacio',at:[223,284],toward:[249,263]},
  parador:{label:'Parador · Paseo del Mercadal',at:[-38,-501],toward:[-34,-517]},
  valvaneraBebricio:{label:'Valvanera · por Bebricio',at:[-687,-484],toward:[-693,-490]},
  valvaneraGallarza:{label:'Valvanera · por General Gallarza',at:[-600,-574],toward:[-604,-579]},
  sectorB5:{label:'Barrio B5 · Río Oja',at:[-463,-961],toward:[-460,-1117]},
  rioja:{label:'Avenida de la Rioja',at:[8,279.5],toward:[17.9,282]},
  avenidaNumancia:{label:'Avenida de Numancia',at:[-1221,-140.9],toward:[-1215.2,-141.2]},
  bebricioExtension:{label:'Calle Bebricio · ampliación',at:[-1218.8,-901],toward:[-1203.9,-881.5]},
  estacion:{label:'Avenida de la Estación',at:[211.7,-679.7],toward:[221.2,-694.8]},
  conservatorio:{label:'Conservatorio de Música',at:[180,-428.8],toward:[158,-393]},
  centroSalud:{label:'Centro de Salud',at:[-971.5,-151.7],toward:[-971.5,-140.6]},
  hospital:{label:'Hospital de Calahorra',at:[-1356.2,-1075.7],toward:[-1362.3,-1070.5]},
  aurelioPrudencio:{label:'Monumento a Aurelio Prudencio',at:[-360.8,-992],toward:[-364,-980]},
  planillaFutbol:{label:'Campo de fútbol La Planilla',at:[-1118.4,-226.7],toward:[-1172,-234.6]},
  barberito:{label:'La Planilla · Frontón Barberito I',at:[-1220.4,-289.1],toward:[-1213,-280]},
};
const mouths=['Calle Grande','Calle Coliceo','Calle Mayor','Calle Santiago','Calle Angel Olivan','Calle Toriles','Calle Casa Santa','Calle Río Oja','Calle Río Alhama','Calle Río Iregua','Calle Río Tirón','Calle Río Cárdenas','Calle Río Jubera','Calle Río Leza','Calle Río Linares','Calle Río Manzanares','Calle Río Najerilla','Calle Río Piqueras','Calle Río Portilla','Calle Río Urbión','Avenida de la Rioja','Avenida de Numancia','Avenida de la Estación'];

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
    const response=await fetch('./data/'+name+'.json?v=calahorra-patrimonio-4');
    if(!response.ok)throw new Error(message);
    return response.json();
  }
  async function loadElevation(){
    const [metaResponse,compressedResponse]=await Promise.all([
      fetch('./data/elevation-meta.json?v=calahorra-patrimonio-1'),
      fetch('./data/elevation.bin.gz?v=calahorra-patrimonio-1'),
    ]);
    if(!metaResponse.ok||!compressedResponse.ok)throw new Error('No se pudieron cargar las cotas del IGN.');
    const meta=await metaResponse.json();
    let binary;
    if('DecompressionStream' in window){
      binary=await new Response(compressedResponse.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    }else{
      const fallback=await fetch('./data/elevation.bin?v=calahorra-patrimonio-1');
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
  const renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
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
  let steerView=0,cachedHint='',lastShadow=0,followDistance=5.1,followHeight=0;

  let resolutionScale=1;
  function resize(){
    const width=canvas.clientWidth,height=canvas.clientHeight;
    renderer.setPixelRatio(resolutionScale*Math.min(devicePixelRatio,coarse?1.15:1.55,Math.sqrt((coarse?700000:2300000)/(width*height))));
    renderer.setSize(width,height,false);
    camera.aspect=width/height;
    camera.far=resolutionScale>=.85?1350:resolutionScale>=.7?530:230;
    scene.fog.near=camera.far>530?220:camera.far*.53;
    scene.fog.far=Math.min(1050,camera.far*.95);
    camera.updateProjectionMatrix();
  }
  function visit(view){
    if(car.driving())return;
    position.set(view.at[0],world.grade(...view.at),view.at[1]);
    yaw=Math.atan2(view.toward[0]-position.x,view.toward[1]-position.z);
    avatar.root.rotation.y=yaw;avatar.resetTransition();phase=0;
    avatar.root.position.copy(position);tilt=.25;snap=true;
  }
  const startView=new URLSearchParams(location.search).get('vista');
  visit(views[startView]||views.ayuntamiento);resize();addEventListener('resize',resize);

  const footClearance=[[0,0],[.18,0],[-.18,0],[0,.18],[0,-.18]];
  function pass(x,z){
    const [minX,maxX,minZ,maxZ]=mapData.bounds||[-326,78,-254,82];
    if(x < minX || x > maxX || z < minZ || z > maxZ || !world.walkable(x,z))return false;
    return footClearance.every(([dx,dz])=>!world.blocks(x+dx,z+dz)&&!car.occupied(x+dx,z+dz));
  }

  function walk(dx,dz){
    const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.14));
    const sx=dx/steps,sz=dz/steps;
    for(let i=0;i<steps;i++){
      if(pass(position.x+sx,position.z+sz)){
        position.x+=sx;
        position.z+=sz;
      }else{
        if(pass(position.x+sx,position.z))position.x+=sx;
        if(pass(position.x,position.z+sz))position.z+=sz;
      }
    }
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
      for(const [text,x,z] of [['Ayuntamiento',-320,-230],['Glorieta de Quintiliano',-307,-186],['Calle Mártires',-234,-153],['Calle Grande',-105,-44],['Calle Mayor',110,64],['El Raso',0,1],['Iglesia de San Francisco',239,97],['San Andrés',406,17],['Bellavista',410,-73],['Parador',-38,-501],['Valvanera · Bebricio',-687,-484],['Valvanera · Gallarza',-600,-574],['Barrio B5',-463,-961],['Monumento a Prudencio',-361,-992],['Avenida Numancia',-1221,-141],['Centro de Salud',-972,-142],['Conservatorio',180,-429],['Hospital',-1356,-1076],['La Planilla · fútbol',-1118,-227],['Frontón Barberito I',-1220,-289],['Bebricio',-1219,-901],['Avenida de la Rioja',8,280],['Estación',212,-680]]){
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
  const alphabetical=new Intl.Collator('es',{sensitivity:'base',numeric:true});
  for(const view of Object.values(views).sort((a,b)=>alphabetical.compare(a.label,b.label))){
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
  let last=performance.now(),frameAverage=1/60,lastScaleChange=last,lastStream=0;
  renderer.setAnimationLoop(time=>{
    const elapsed=(time-last)/1000;last=time;
    if(document.hidden)return;
    const dt=T.MathUtils.clamp(elapsed,0,.12);
    if(elapsed>0&&elapsed<.7)frameAverage=T.MathUtils.damp(frameAverage,elapsed,2.5,dt);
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
        walk(dx,dz);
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
    const headingSin=Math.sin(yaw),headingCos=Math.cos(yaw);
    let distance=following?zoom+1.35:zoom;
    for(let d=.55;d<=distance;d+=.3){
      if(world.cameraBlocks(position.x-headingSin*d,position.z-headingCos*d)){
        distance=Math.max(.4,d-.35);
        break;
      }
    }
    followDistance=snap?distance:Math.min(distance,T.MathUtils.damp(followDistance,distance,following?5.5:9,dt));
    const cameraX=position.x-headingSin*followDistance,cameraZ=position.z-headingCos*followDistance;
    const floor=world.grade(cameraX,cameraZ)+1.08;
    const idealY=position.y+(following?1.95:1.61)+tilt*followDistance;
    followHeight=snap?idealY:T.MathUtils.damp(followHeight,idealY,following?9:15,dt);
    desired.set(cameraX,Math.max(followHeight,floor),cameraZ);
    camera.position.copy(desired);
    snap=false;
    const lookAhead=4.5;
    focus.x+=Math.sin(yaw)*lookAhead;
    focus.z+=Math.cos(yaw)*lookAhead;
    focus.y+=Math.min(.9,Math.max(-.9,world.grade(focus.x,focus.z)-position.y))+tilt*.82;
    camera.lookAt(focus);
    const mapRefresh=following?480:260;
    if(time-lastMap>mapRefresh){
      lastMap=time;$('place').textContent=world.streetAt(position.x,position.z)+' · '+(following?Math.round(Math.abs(car.speed())*3.6)+' km/h':Math.round(position.y+world.metresAboveSeaLevel)+' m');
      const hint=started&&(following||car.nearby(position))?(following?'Bajar del coche':'Conducir'):'';
      if(hint!==cachedHint){carAction.hidden=!hint;carAction.textContent=(coarse?'':'E · ')+hint;cachedHint=hint;}
      paintMap($('mini'),{centre:[position.x,position.z],scale:2.55},false);
    }
    const shadowDistance=Math.hypot(shadowAnchor.x-position.x,shadowAnchor.y-position.z);
    const refreshShadow=following?shadowDistance>42&&time-lastShadow>1200:shadowDistance>25;
    if(renderer.shadowMap.enabled&&refreshShadow){
      lastShadow=time;
      shadowAnchor.set(position.x,position.z);
      sun.target.position.copy(position);
      sun.position.set(position.x-49,position.y+68,position.z-31);
      renderer.shadowMap.needsUpdate=true;
    }
    if(started&&time-lastScaleChange>(frameAverage>.045?550:1800)){
      const scale=frameAverage>.045?.55:frameAverage>.027?Math.max(.55,resolutionScale-.15):
        frameAverage<.018?Math.min(1,resolutionScale+.15):resolutionScale;
      if(scale!==resolutionScale){
        resolutionScale=scale;
        lastScaleChange=time;
        renderer.shadowMap.enabled=!coarse&&scale>.72;
        renderer.shadowMap.needsUpdate=renderer.shadowMap.enabled;
        resize();
      }
    }
    const streamDelay=frameAverage>.045?550:following?(frameAverage>.024?340:120):80;
    if(time-lastStream>=streamDelay){
      lastStream=time;
      world.streamBuildings(position.x,position.z);
    }
    world.animate(time/1000,position);
    renderer.render(scene,camera);
  });
}
initialise().catch(error=>{$('loadError').textContent=error.message;$('start').textContent='Paseo no disponible';});
