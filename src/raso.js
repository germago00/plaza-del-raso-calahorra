import * as T from 'three';
import {block,inside,makeWorld} from './raso-world.js';

const $=id=>document.getElementById(id);
const canvas=$('scene');
const coarse=matchMedia('(pointer:coarse)').matches;
const views={
  cariatides:{label:'Cariátides',at:[-220.5,-152.8],toward:[-215.5,-158.8]},
  pasaje:{label:'Pasaje Díaz',at:[-173.5,-111.5],toward:[-176,-123.5]},
  baronesa:{label:'Casa de la Baronesa',at:[-90.0,-52.0],toward:[-94.0,-46.8]},
  ayuntamiento:{label:'Ayuntamiento',at:[-305,-208],toward:[-312,-220]},
  glorieta:{label:'Glorieta',at:[-269,-203],toward:[-295,-201]},
  grande:{label:'Calle Grande',at:[-102,-59],toward:[-31,-12]},
  plaza:{label:'Plaza',at:[-17,5],toward:[29,-2]},
  santiago:{label:'Santiago',at:[8,2],toward:[30,-2]},
  abastos:{label:'Abastos',at:[-30,18],toward:[-39,27]},
};
const mouths=['Calle Grande','Calle Coliceo','Calle Mayor','Calle Santiago','Calle Angel Olivan','Calle Toriles','Calle Casa Santa'];

function player(scene) {
  const root=new T.Group();scene.add(root);
  const jacket='#4b5650', jeans='#3a4651', skin='#bd9177';
  const capsule=(parent,r,length,x,y,z,color,sx=1,sz=1)=>{
    const m=new T.Mesh(new T.CapsuleGeometry(r,length,5,10),new T.MeshStandardMaterial({color}));
    m.position.set(x,y,z);m.scale.set(sx,1,sz);m.castShadow=true;parent.add(m);
  };
  capsule(root,.215,.38,0,1.22,0,jacket,1.19,.67);
  capsule(root,.165,.14,0,.92,0,jeans,1.38,.8);
  capsule(root,.105,.07,0,1.72,.025,skin,1,.95);
  capsule(root,.109,.04,0,1.77,-.027,'#3a3129',1,.85);
  block(root,0,1.29,-.16,.27,.39,.13,'#6f614a');
  const limbs=[];
  for(const sign of [-1,1]){
    const arm=new T.Group();arm.position.set(sign*.232,1.44,0);root.add(arm);
    capsule(arm,.078,.31,0,-.17,0,jacket,1,.97);
    capsule(arm,.055,.05,0,-.405,0,skin);
    const leg=new T.Group();leg.position.set(sign*.111,.87,0);root.add(leg);
    capsule(leg,.091,.64,0,-.375,0,jeans,1,.9);
    block(leg,0,-.805,.055,.155,.13,.275,'#4e463e');
    limbs.push({arm,leg,sign});
  }
  return {root,limbs};
}

async function initialise() {
  async function load(name, message){
    const response=await fetch('./data/'+name+'.json?v=relieve-1');
    if(!response.ok)throw new Error(message);
    return response.json();
  }
  const [mapData,elevation]=await Promise.all([
    load('calahorra','No se pudo cargar el plano.'),
    load('elevation','No se pudieron cargar las cotas del IGN.'),
  ]);
  const renderer=new T.WebGLRenderer({canvas,antialias:!coarse,powerPreference:'high-performance'});
  renderer.shadowMap.enabled=!coarse;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.13;
  const scene=new T.Scene();scene.background=new T.Color('#adc9dd');scene.fog=new T.Fog('#b9cdd7',86,176);
  scene.add(new T.HemisphereLight('#e4edf7','#9c8565',1.85));
  const sun=new T.DirectionalLight('#fff0d9',2.45);
  sun.position.set(-49,68,-31);sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-67,right:67,top:61,bottom:-61,near:1,far:170});
  sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.05;sun.shadow.bias=-.0002;scene.add(sun);
  const world=makeWorld(scene,mapData,elevation);
  scene.add(sun.target);
  const camera=new T.PerspectiveCamera(57,1,.12,230);
  const avatar=player(scene);
  const position=new T.Vector3(),focus=new T.Vector3(),desired=new T.Vector3();
  const keys=new Set(),stick=new T.Vector2();
  let yaw=0,tilt=.25,zoom=5.1,phase=0,started=false,drag=null,thumb=null,lastMap=0,snap=true,chosen=null;

  function resize(){
    const width=canvas.clientWidth,height=canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio,coarse?1.15:1.55,Math.sqrt((coarse?700000:2300000)/(width*height))));
    renderer.setSize(width,height,false);
    camera.aspect=width/height;camera.updateProjectionMatrix();
  }
  function visit(view){
    position.set(view.at[0],world.grade(...view.at),view.at[1]);
    yaw=Math.atan2(view.toward[0]-position.x,view.toward[1]-position.z);
    avatar.root.rotation.y=yaw;tilt=.25;snap=true;
  }
  visit(views.ayuntamiento);resize();addEventListener('resize',resize);

  function pass(x,z){
    if(x < -326 || x > 78 || z < -254 || z > 82 || !world.walkable(x,z))return false;
    return [[0,0],[.26,0],[-.26,0],[0,.26],[0,-.26]].every(([dx,dz])=>!world.blocks(x+dx,z+dz));
  }

  const mapBox={centre:[-134,-98],scale:1.55};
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
    for(const s of world.roads){
      c.beginPath();path(s.points);c.strokeStyle='#fcf8ee';c.lineWidth=s.width*view.scale;c.stroke();
    }
    c.beginPath();path(world.island);c.fillStyle='#a5af85';c.fill();
    if(labels){
      for(const s of world.routeRoads){
        c.beginPath();path(s.points);c.strokeStyle='#ad7452';c.lineWidth=2.8;c.stroke();
      }
    }
    for(const b of mapData.buildings)for(const rings of b.polygons){
      c.beginPath();for(const ring of rings){path(ring);c.closePath();}
      c.fillStyle=b===chosen?'#ae6242':b.ref==='5840028WM8854S'||b.ref==='5539343WM8853N'?'#9e7d5d':'#bcb09d';
      c.fill('evenodd');c.strokeStyle='#948671';c.lineWidth=.6;c.stroke();
    }
    if(labels){
      c.font='600 12px system-ui';c.fillStyle='#3d3b31';c.strokeStyle='#faf3e6';c.lineWidth=3;
      for(const s of world.roads.filter(s=>mouths.includes(s.name))){
        const sorted=[...s.points].sort((a,b)=>Math.hypot(...a)-Math.hypot(...b));
        const p=sorted.find(p=>Math.hypot(...p)>35&&Math.hypot(...p)<79)||sorted[0];
        const [x,z]=coordinate(target,...p,view);
        c.strokeText(s.name,x+3,z-3);c.fillText(s.name,x+3,z-3);
      }
      for(const [text,x,z] of [['Ayuntamiento',-320,-230],['Glorieta de Quintiliano',-307,-186],['Calle Mártires',-234,-153],['Calle Grande',-105,-44],['El Raso',0,1]]){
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
    $('mapDialog').showModal();paintMap(map,mapBox,true);
  }
  map.addEventListener('click',e=>{
    const r=map.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width*map.width,z=(e.clientY-r.top)/r.height*map.height;
    chosen=mapData.buildings.find(b=>b.polygons.some(([ring,...holes])=>{
      const a=(x-map.width/2)/mapBox.scale+mapBox.centre[0],d=(z-map.height/2)/mapBox.scale+mapBox.centre[1];
      return inside(a,d,ring)&&!holes.some(h=>inside(a,d,h));
    }));
    $('selection').textContent=chosen?(chosen.ref.startsWith('osm:')?'Huella OpenStreetMap · '+chosen.ref.slice(4):'Referencia catastral · '+chosen.ref):'Pulsa sobre una huella para ver su referencia catastral.';
    paintMap(map,mapBox,true);
  });
  for(const view of Object.values(views)){
    const button=document.createElement('button');button.textContent=view.label;
    button.onclick=()=>{$('mapDialog').close();visit(view);};$('visits').append(button);
  }
  for(const button of document.querySelectorAll('[data-view]'))button.onclick=()=>{
    $('photosDialog').close();visit(views[button.dataset.view]);
  };
  $('mapButton').onclick=$('miniButton').onclick=openMap;
  $('photosButton').onclick=()=>$('photosDialog').showModal();
  $('start').disabled=false;$('start').textContent='Empezar el paseo →';
  $('start').onclick=()=>{started=true;$('welcome').close();};
  addEventListener('keydown',e=>{
    if(e.code==='KeyM'&&!e.repeat&&!$('photosDialog').open){e.preventDefault();openMap();return;}
    if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
    keys.add(e.code);
  });
  addEventListener('keyup',e=>keys.delete(e.code));
  addEventListener('blur',()=>{keys.clear();stick.set(0,0);});
  canvas.addEventListener('pointerdown',e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return;
    yaw-=(e.clientX-drag.x)*.0046;tilt=T.MathUtils.clamp(tilt+(e.clientY-drag.y)*.0035,.02,.71);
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
    const dt=Math.min(.04,(time-last)/1000);last=time;
    if(document.hidden)return;
    if(started&&!$('mapDialog').open&&!$('photosDialog').open){
      const f=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'))-stick.y;
      const s=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))+stick.x;
      const magnitude=Math.hypot(f,s);
      let speed=0;
      if(magnitude>.06){
        const move=(keys.has('ShiftLeft')||keys.has('ShiftRight')?6.7:3.65)*dt/Math.max(1,magnitude);
        const dx=(Math.sin(yaw)*f-Math.cos(yaw)*s)*move,dz=(Math.cos(yaw)*f+Math.sin(yaw)*s)*move;
        if(pass(position.x+dx,position.z)){position.x+=dx;speed+=Math.abs(dx);}
        if(pass(position.x,position.z+dz)){position.z+=dz;speed+=Math.abs(dz);}
        const target=Math.atan2(dx,dz),delta=target-avatar.root.rotation.y;
        avatar.root.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*Math.min(1,dt*14);
      }
      phase+=speed*2.9;
      for(const {arm,leg,sign} of avatar.limbs){
        const swing=sign*Math.sin(phase)*(speed>.001?.51:0);
        leg.rotation.x=T.MathUtils.damp(leg.rotation.x,swing,14,dt);
        arm.rotation.x=T.MathUtils.damp(arm.rotation.x,-swing*.66,14,dt);
      }
    }
    position.y=world.grade(position.x,position.z);
    avatar.root.position.copy(position);
    focus.set(position.x,position.y+1.62,position.z);
    let distance=zoom;
    for(let d=.55;d<=zoom;d+=.3)if(world.blocks(position.x-Math.sin(yaw)*d,position.z-Math.cos(yaw)*d)){distance=Math.max(.4,d-.35);break;}
    const cameraX=position.x-Math.sin(yaw)*distance,cameraZ=position.z-Math.cos(yaw)*distance;
    desired.set(cameraX,Math.max(position.y+1.61+tilt*distance,world.grade(cameraX,cameraZ)+1.08),cameraZ);
    if(snap){camera.position.copy(desired);snap=false;}else camera.position.lerp(desired,1-Math.exp(-14*dt));
    const lookAhead=4.5;
    focus.x+=Math.sin(yaw)*lookAhead;
    focus.z+=Math.cos(yaw)*lookAhead;
    focus.y+=Math.min(.9,Math.max(-.9,world.grade(focus.x,focus.z)-position.y))+tilt*.82;
    camera.lookAt(focus);
    if(time-lastMap>180){
      lastMap=time;$('place').textContent=world.streetAt(position.x,position.z)+' · '+Math.round(position.y+world.metresAboveSeaLevel)+' m';
      paintMap($('mini'),{centre:[position.x,position.z],scale:2.55},false);
    }
    if(!coarse&&Math.hypot(shadowAnchor.x-position.x,shadowAnchor.y-position.z)>25){
      shadowAnchor.set(position.x,position.z);
      sun.target.position.copy(position);
      sun.position.set(position.x-49,position.y+68,position.z-31);
      renderer.shadowMap.needsUpdate=true;
    }
    renderer.render(scene,camera);
  });
}
initialise().catch(error=>{$('loadError').textContent=error.message;$('start').textContent='Paseo no disponible';});
