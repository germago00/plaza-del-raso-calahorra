import * as T from 'three';

const box = new T.BoxGeometry(1,1,1);
const put=(g,x,y,z,w,h,d,color,tools)=>tools.block(g,x,y,z,w,h,d,color);

function plaque(text,tools,{width=5.8,height=.72,color='#e7e1d3',ink='#294a46'}={}){
  const c=document.createElement('canvas');c.width=512;c.height=96;
  const ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle=ink;ctx.font='bold 34px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,49,480);
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
  const mesh=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshStandardMaterial({map:texture,roughness:.8}));
  return mesh;
}

function window(g,x,y,z,w,h,tools,trim='#d1c2a8',glass='#354d55'){
  put(g,x,y,z,w+.22,h+.22,.15,trim,tools);
  put(g,x,y,z+.09,w,h,.035,glass,tools);
  put(g,x,y,z+.12,.055,h,.045,'#c7b89c',tools);
  put(g,x,y,z+.12,w,.055,.045,'#c7b89c',tools);
  put(g,x,y-h/2-.08,z+.1,w+.36,.13,.26,trim,tools);
}

function stoneChurch(world,grade,tools,{x,z,angle=0,width=28,wallHeight=11,towerX=9,baroque=false}){
  const g=new T.Group();g.position.set(x,grade(x,z),z);g.rotation.y=angle;world.add(g);
  const wall=baroque?'#9b7056':'#a3785f',trim=baroque?'#c5a27e':'#c6ad8d',brick='#8d5543',shadow='#39332f';
  // Front elevation: readable masonry courses, deep doorway and a clear oculus.
  put(g,0,wallHeight/2,0,width,wallHeight,.62,wall,tools);
  for(const y of [.48,3.8,wallHeight-.5])put(g,0,y,.38,width+.35,.2,.3,trim,tools);
  for(let i=0;i<Math.floor(width/3.5);i++){
    const px=-width/2+1.75+i*3.5;
    put(g,px,wallHeight/2,.36,.12,wallHeight-.55,.16,brick,tools);
  }
  // Recessed entry and molded portal.
  const doorX=-3.2;
  tools.arch(g,doorX,.1,.43,4.35,6.65,trim);
  tools.arch(g,doorX,.12,.52,3.45,5.78,shadow);
  put(g,doorX,1.52,.62,2.38,3.02,.08,'#493b32',tools);
  put(g,doorX,1.52,.68,.07,2.92,.08,trim,tools);
  put(g,doorX,3.0,.68,2.25,.075,.08,trim,tools);
  // Circular rose/oculus, a signature landmark visible from the street.
  const rose=new T.Mesh(new T.CircleGeometry(.84,28),new T.MeshStandardMaterial({color:'#3f5960',roughness:.5}));
  rose.position.set(3.55,7.15,.42);g.add(rose);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;put(g,3.55+Math.cos(a)*.56,7.15+Math.sin(a)*.56,.5,.055,1.15,.05,trim,tools).rotation.z=a;}
  const tower=new T.Group();tower.position.set(towerX,wallHeight-.25,-.06);g.add(tower);
  put(tower,0,5.1,0,5.15,10.2,5.2,wall,tools);
  for(const y of [.32,3.7,7.2,9.95])put(tower,0,y,.11,5.4,.22,5.45,trim,tools);
  for(const sx of [-1,1]){
    tools.arch(tower,sx*1.12,7.55,2.68,1.08,2.65,trim);
    tools.arch(tower,sx*1.12,7.62,2.77,.68,2.1,shadow);
  }
  // Bell body and simple roof silhouette.
  put(tower,0,10.55,0,5.85,.48,5.9,brick,tools);
  const cap=put(tower,0,11.02,0,5.55,.18,5.65,trim,tools);cap.rotation.z=-.12;
  if(baroque){
    for(let i=0;i<3;i++){
      const pilaster=put(g,-width*.38+i*width*.38,wallHeight/2,.53,.26,wallHeight-.55,.2,trim,tools);
      pilaster.castShadow=true;
    }
  }
}

function sanFrancisco(world,grade,tools){
  // Rasillo-facing façade, anchored to the existing OSM/Catastro church footprint.
  const g=new T.Group();g.position.set(235,grade(235,125.9),125.9);g.rotation.y=Math.PI;world.add(g);
  const w=30,h=12,wall='#966c50',brick='#874d3c',trim='#c7a982',glass='#403a35';
  put(g,0,h/2,0,w,h,.6,wall,tools);
  for(const y of [.45,3.7,8.5,11.65])put(g,0,y,.34,w+.3,.2,.26,trim,tools);
  // Five-bay Baroque façade with a dominant central portal and upper windows.
  for(let i=0;i<7;i++){
    const px=-13.2+i*4.4;
    put(g,px,6,.34,.2,11.1,.22,brick,tools);
  }
  tools.arch(g,0,.1,.4,5.2,7.3,trim);tools.arch(g,0,.15,.51,4.1,6.35,glass);
  put(g,0,1.7,.61,2.9,3.15,.06,'#332f2c',tools);
  for(const sx of [-1,1]){
    window(g,sx*8.2,5.6,.38,1.55,2.35,tools,trim,glass);
    window(g,sx*8.2,9.15,.38,1.35,1.85,tools,trim,glass);
    put(g,sx*8.2,4.25,.6,2.25,.14,.58,brick,tools);
  }
  const ped=new T.Shape();ped.moveTo(-8.3,11.7);ped.lineTo(8.3,11.7);ped.lineTo(0,16.3);ped.closePath();
  const pedMesh=new T.Mesh(new T.ExtrudeGeometry(ped,{depth:.42,bevelEnabled:false}),tools.material('#a67a59'));pedMesh.position.z=.2;g.add(pedMesh);
  // Tall bell tower on the viewer's right, capped with a small pyramidal roof.
  put(g,11.1,17.1,-.05,5.3,10.8,5.4,wall,tools);
  for(const y of [12,15.2,21.8,22.5])put(g,11.1,y,2.7,5.55,.22,.24,trim,tools);
  tools.arch(g,10.2,18.1,2.79,1.15,3.15,trim);tools.arch(g,10.2,18.18,2.89,.77,2.62,glass);
  tools.arch(g,12,18.1,2.79,1.15,3.15,trim);tools.arch(g,12,18.18,2.89,.77,2.62,glass);
  const roof=new T.Mesh(new T.ConeGeometry(3.9,3.2,4),tools.material('#76503d'));roof.position.set(11.1,24.1,0);roof.rotation.y=Math.PI/4;g.add(roof);
  put(g,0,16,-.02,31,.18,13.8,'#76503d',tools).rotation.x=.01;
}

function sanAndres(world,grade,tools){
  // San Andrés is a long red-brick and ashlar church beside Planillo de San Andrés.
  // The added elevation follows the mapped north edge and leaves the square clear.
  const g=new T.Group();g.position.set(410,grade(410,10.3),10.3);world.add(g);
  const wall='#9b6a51',trim='#c3a47e',stone='#b69a79',dark='#383331';
  put(g,0,6.2,0,27,12.4,.52,wall,tools);
  for(const y of [.35,3.55,8.8,12.15])put(g,0,y,.3,27.3,.18,.28,stone,tools);
  for(let i=0;i<8;i++)put(g,-12.1+i*3.45,6.25,.34,.14,11.7,.14,trim,tools);
  // Pointed Gothic portal and relief tympanum.
  tools.arch(g,-3.3,.12,.43,4.55,6.4,stone);
  const point=new T.Shape();point.moveTo(-1.72,0);point.lineTo(1.72,0);point.lineTo(1.72,4.45);point.quadraticCurveTo(0,6.2,0,6.2);point.quadraticCurveTo(0,6.2,-1.72,4.45);point.closePath();
  const inset=new T.Mesh(new T.ShapeGeometry(point),tools.material(dark));inset.position.set(-3.3,.16,.51);g.add(inset);
  put(g,-3.3,1.42,.59,2.15,2.85,.07,'#4c3b32',tools);
  // Oculus and narrow side windows.
  const oculus=new T.Mesh(new T.CircleGeometry(.78,24),new T.MeshStandardMaterial({color:'#43585d',roughness:.55}));oculus.position.set(3.9,9.2,.39);g.add(oculus);
  for(let i=0;i<4;i++)window(g,-10.1+i*5.2,6.1,.36,.82,2.45,tools,trim,'#40535a');
  // Square tower at the right of the portal with a distinct open belfry and lantern.
  put(g,9.2,16.2,-.12,5.6,8.2,5.9,stone,tools);
  for(const y of [12.4,15.3,20.15])put(g,9.2,y,2.83,5.8,.22,.22,trim,tools);
  tools.arch(g,9.2,16.0,2.95,1.45,3.55,trim);tools.arch(g,9.2,16.12,3.05,1.0,3.0,dark);
  const lantern=new T.Mesh(new T.CylinderGeometry(2.5,3.05,2.8,8),tools.material('#8c5944'));lantern.position.set(9.2,21.8,-.12);g.add(lantern);
  const cap=new T.Mesh(new T.ConeGeometry(3.3,2.6,8),tools.material('#85543f'));cap.position.set(9.2,24.5,-.12);g.add(cap);
}

function healthCenter(world,grade,tools){
  // The existing 1986 health centre plus the four-level glazed extension and link.
  const g=new T.Group();g.position.set(-948,grade(-948,-145.4),-145.4);g.rotation.y=Math.PI;world.add(g);
  const warm='#d8d5cc',concrete='#bcbab2',glass='#50717b',frame='#d9dedb',green='#315d58';
  put(g,0,7.2,0,45,14.4,.56,warm,tools);
  for(const y of [.38,3.55,7.1,10.65,14.2])put(g,0,y,.33,45.3,.16,.22,concrete,tools);
  // Older clinic wing: evenly spaced punched windows, pale stone bands.
  for(let floor=0;floor<4;floor++)for(let i=0;i<6;i++)window(g,-20+i*4.1,2.1+floor*3.35,.37,1.72,1.75,tools,frame,glass);
  // New annex: a broad curtain wall, vertical fins and a visible glazed entrance.
  put(g,12.2,8.8,.39,19.5,11.2,.16,glass,tools);
  for(let i=0;i<=8;i++)put(g,2.5+i*2.42,8.8,.52,.12,11.2,.12,frame,tools);
  for(let i=1;i<4;i++)put(g,12.2,3.2+i*2.8,.53,19.5,.13,.12,frame,tools);
  put(g,12.2,1.65,.55,6.8,3.3,.12,'#31535a',tools);
  // Upper-level connecting bridge and readable clinic sign.
  put(g,-2.5,11.45,.62,11.5,1.18,.38,'#bec9c5',tools);
  const sign=plaque('CENTRO DE SALUD',tools,{width:8.8,height:.85,color:'#f2f0e9',ink:green});sign.position.set(-13,13.28,.45);g.add(sign);
  put(g,0,.18,.1,46,.36,1.15,'#a8a398',tools);
  for(const sx of [-1,1])for(let i=0;i<3;i++){
    const planter=put(g,sx*23,.34,1.3+i*2.4,1.15,.62,1.0,'#817c6c',tools);
    const shrub=new T.Mesh(new T.IcosahedronGeometry(.72,1),tools.material(i%2?'#657d59':'#71865e'));shrub.position.set(sx*23,.95,1.3+i*2.4);shrub.scale.y=.7;g.add(shrub);
  }
}

function hospital(world,grade,tools){
  // A three-part campus: beige stone-faced clinical block, glazed entry and covered drop-off.
  const g=new T.Group();g.position.set(-1348,grade(-1348,-1063),-1063);g.rotation.y=Math.PI;world.add(g);
  const beige='#c5b99f',band='#9e927c',glass='#536d72',metal='#d2d0c8',signInk='#385c58';
  put(g,0,8.2,0,39,16.4,.62,beige,tools);
  for(const y of [.38,4.35,8.25,12.25,16.15])put(g,0,y,.37,39.3,.18,.28,band,tools);
  for(let floor=0;floor<4;floor++)for(let i=0;i<8;i++)window(g,-17+i*4.85,2.35+floor*3.72,.39,1.64,1.92,tools,'#ddd6c5',glass);
  // Distinct glazed main doors under the portico.
  put(g,-10,2.05,.48,7.1,4.05,.15,glass,tools);
  for(let i=0;i<5;i++)put(g,-13+i*1.5,2.05,.59,.12,4.0,.12,metal,tools);
  put(g,-10,4.18,.6,7.4,.16,.14,metal,tools);
  // Covered ambulance/visitor entrance on the left of the main façade.
  put(g,-20.3,3.7,6.4,14.6,.42,8.4,'#aaa28f',tools);
  for(const px of [-26,-20,-14])put(g,px,1.85,9.6,.34,3.7,.36,'#a8a292',tools);
  put(g,-20.3,.25,6.4,15,.5,8.5,'#aaa79e',tools);
  const label=plaque('HOSPITAL DE CALAHORRA',tools,{width:12.4,height:1.04,color:'#e6dfd0',ink:signInk});label.position.set(5.2,15.15,.48);g.add(label);
  // The connected administrative wing and lower technical pavilion retain the campus scale.
  put(g,31,5.6,-2,18,11.2,.5,'#b7aa91',tools);
  for(let floor=0;floor<3;floor++)for(let i=0;i<4;i++)window(g,24+i*4.65,2.25+floor*3.4,-1.66,1.6,1.72,tools,'#d4cbb9',glass);
  put(g,18,-.12,10.2,74,.24,.22,'#85877e',tools);
  for(let i=0;i<3;i++){
    const pole=put(g,35+i*2.3,5.5,10,.12,11,.12,'#85877e',tools);
    const flag=put(g,36.2+i*2.3,9.2,10,2.25,1.25,.035,['#b83b32','#e8e4d7','#3a7756'][i],tools);flag.rotation.y=.04;
    pole.castShadow=true;
  }
}

export const landmarkBuildingRefs=new Set([
  'osm-ext:500323602','osm-ext:1342493843','osm-ext:1565321291','osm-ext:1565321292','osm-ext:1565321293','osm-ext:1565322860',
]);

export function addRecognizableLandmarks(world,data,grade,tools){
  sanFrancisco(world,grade,tools);
  sanAndres(world,grade,tools);
  healthCenter(world,grade,tools);
  hospital(world,grade,tools);
}
