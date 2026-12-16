import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {addRoute} from './calahorra-route.js';
import {drawMartiresFacade,martiresBuildings,relevantMartiresEdge} from './calahorra-martires.js';
import {makeGlorietaSite} from './calahorra-glorieta.js';
import {buildTownHall,HALL_REF,makeTownHallSite} from './calahorra-town-hall.js';
import {makeStreetGrade,surfacedIds} from './calahorra-streets.js';
import {makeTerrain,projectSegment} from './calahorra-terrain.js';
import {historicFronts, frontage} from './calahorra-facades.js';
import {addRecognizableLandmarks,landmarkBuildingRefs} from './calahorra-landmarks.js';

const box = new T.BoxGeometry(1,1,1);
const sphere = new T.IcosahedronGeometry(1,2);
const materials = new Map();
const material = (color) => {
  if (typeof color !== 'string') return color;
  if (!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,roughness:.89}));
  return materials.get(color);
};
export function block(parent,x,y,z,w,h,d,color,angle=0) {
  const mesh = new T.Mesh(box,material(color));
  mesh.position.set(x,y,z);
  mesh.scale.set(w,h,d);
  mesh.rotation.y=angle;
  mesh.castShadow=mesh.receiveShadow=true;
  parent.add(mesh);
  return mesh;
}
function stone(base, mortar, cols, rows, metres) {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const c=canvas.getContext('2d');
  c.fillStyle=mortar;c.fillRect(0,0,256,256);
  let seed=27;
  const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const w=256/cols,h=256/rows;
  for(let row=0;row<rows;row++) for(let col=-1;col<cols;col++){
    c.fillStyle=base;c.fillRect((col+(row%2)*.5)*w+1,row*h+1,w-1.6,h-1.6);
    c.fillStyle=noise()<.5?'#462616':'#fff4d8';
    c.globalAlpha=noise()*.22;c.fillRect((col+(row%2)*.5)*w+1,row*h+1,w-1.6,h-1.6);c.globalAlpha=1;
  }
  for(let i=0;i<5800;i++){c.fillStyle=noise()<.5?'#28190e14':'#fff9e324';c.fillRect(noise()*256,noise()*256,1+noise()*3,1);}
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.setScalar(1/metres);map.anisotropy=4;
  return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.038,roughness:.91});
}
export function inside(x,z,ring) {
  let hit=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const [a,b]=ring[i],[c,d]=ring[j];
    if((b>z)!==(d>z) && x<(c-a)*(z-b)/(d-b)+a) hit=!hit;
  }
  return hit;
}
function shape(rings) {
  const [outside,...holes]=rings;
  const vectors=ring=>ring.map(([x,z])=>new T.Vector2(x,z));
  const s=new T.Shape(vectors(outside));
  s.holes=holes.map(ring=>new T.Path(vectors(ring)));
  return s;
}
function polygon(parent,rings,height,wall,roof,y=0) {
  const s=shape(rings);
  const geom=height ? new T.ExtrudeGeometry(s,{depth:height,bevelEnabled:false}) : new T.ShapeGeometry(s);
  geom.rotateX(Math.PI/2);
  const mesh=new T.Mesh(geom,height?[material(roof),material(wall)]:new T.MeshStandardMaterial({color:roof,side:T.DoubleSide}));
  mesh.position.y=y+height;mesh.castShadow=!!height;mesh.receiveShadow=true;
  parent.add(mesh);
}
function polygonBatch(rings,height,wall,roof,y,batches){
  const geom=new T.ExtrudeGeometry(shape(rings),{depth:height,bevelEnabled:false});
  geom.rotateX(Math.PI/2);geom.translate(0,y+height,0);
  const points=rings[0],cx=points.reduce((sum,p)=>sum+p[0],0)/points.length,cz=points.reduce((sum,p)=>sum+p[1],0)/points.length;
  for(const {start,count,materialIndex} of geom.groups){
    const mat=material(materialIndex===0?roof:wall);
    const key=`${mat.id}:${Math.floor(cx/250)}:${Math.floor(cz/250)}`;
    if(!batches.has(key))batches.set(key,{mat,positions:[],normals:[],uvs:[]});
    const {positions,normals,uvs}=batches.get(key);
    const {position,normal,uv}=geom.attributes;
    for(let i=start;i<start+count;i++){
      positions.push(position.getX(i),position.getY(i),position.getZ(i));
      normals.push(normal.getX(i),normal.getY(i),normal.getZ(i));
      uvs.push(uv.getX(i),uv.getY(i));
    }
  }
  geom.dispose();
}
function finishPolygonBatches(parent,batches){
  for(const {mat,positions,normals,uvs} of batches.values()){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
    geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
    const mesh=new T.Mesh(geometry,mat);mesh.receiveShadow=true;parent.add(mesh);
  }
}
function arch(parent,x,y,z,w,h,color) {
  const r=w/2, spring=h-r;
  const s=new T.Shape();
  s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,spring);s.absarc(0,spring,r,0,Math.PI,false);s.lineTo(-r,0);
  const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false,curveSegments:9}),material(color));
  m.position.set(x,y,z);parent.add(m);
}
function facade(parent,a,b,y=0) {
  const f=new T.Group();
  f.position.set((a[0]+b[0])/2,y,(a[1]+b[1])/2);
  f.rotation.y=Math.atan2(a[1]-b[1],b[0]-a[0]);
  parent.add(f);
  return f;
}
function towerPart(parent,r1,r2,height,y,color,z) {
  const m=new T.Mesh(new T.CylinderGeometry(r1,r2,height,24),material(color));
  m.position.set(0,y,z);m.castShadow=true;parent.add(m);
}
function church(group,ashlar,grade) {
  const f=facade(group,[26.59,-14.89],[32.52,9.78],grade(29.56,-2.56));
  const stoneColor='#aa8860', trim='#c09e71', shade='#84694f';
  block(f,0,7.05,.14,25.25,14.1,.44,stoneColor);
  for(let i=0;i<5;i++){
    const x=(i-2)*4.65;
    arch(f,x,.55,.39,3.55,5.25,trim);
    arch(f,x,.57,.49,3.05,4.93,'#312a23');
    for(let j=-5;j<=5;j++)block(f,x+j*.24,1.98,.6,.033,2.85,.055,'#494239');
    if(i===2){arch(f,x,7.55,.44,2.1,3.6,trim);arch(f,x,7.7,.54,1.6,3.15,shade);}
    else {
      block(f,x,9,.48,2.25,3.05,.22,shade);
      block(f,x,9,.62,1.62,2.55,.12,'#665748');
      block(f,x,10.58,.65,2.45,.25,.49,trim);
      for(let j=-2;j<=2;j++)block(f,x+j*.29,7.45,.63,.14,.56,.15,trim);
    }
  }
  for(let i=0;i<6;i++){
    const x=(i-2.5)*4.68;
    block(f,x,6.8,.47,.74,12.7,.45,ashlar);
    block(f,x,12.9,.61,1.13,.45,.64,trim);
  }
  for(const [y,h] of [[.33,.32],[6.62,.24],[12.15,.23],[13.46,.3],[14.12,.46]])block(f,0,y,.49,25.5,h,.9,trim);
  const pediment=new T.Shape();pediment.moveTo(-9.3,14.2);pediment.lineTo(9.3,14.2);pediment.lineTo(0,18.05);pediment.closePath();
  const triangle=new T.Mesh(new T.ExtrudeGeometry(pediment,{depth:.65,bevelEnabled:false}),material(shade));
  triangle.position.z=.2;f.add(triangle);
  for(const sign of [-1,1]){
    const cornice=block(f,sign*4.65,16.15,.91,10.05,.35,.55,trim);
    cornice.rotation.z=-sign*.392;
  }
  const clock=document.createElement('canvas');clock.width=clock.height=128;
  const c=clock.getContext('2d');c.fillStyle='#eee2bd';c.fillRect(0,0,128,128);
  c.strokeStyle='#3e3326';c.lineWidth=3;c.beginPath();c.arc(64,64,59,0,7);c.stroke();
  for(let i=0;i<12;i++){const a=i*Math.PI/6;c.beginPath();c.moveTo(64+Math.sin(a)*48,64+Math.cos(a)*48);c.lineTo(64+Math.sin(a)*55,64+Math.cos(a)*55);c.stroke();}
  c.beginPath();c.moveTo(91,46);c.lineTo(64,64);c.lineTo(48,50);c.stroke();
  const map=new T.CanvasTexture(clock);map.colorSpace=T.SRGBColorSpace;
  const dial=new T.Mesh(new T.CircleGeometry(.79,32),new T.MeshStandardMaterial({map}));
  dial.position.set(0,15.95,.94);f.add(dial);
  block(f,0,16.7,-3.3,6.5,6.1,6.3,ashlar);
  block(f,0,19.65,-3.3,7.05,.58,6.9,trim);
  towerPart(f,2.67,2.67,5.15,22.35,stoneColor,-3.3);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    const aperture=new T.Group();aperture.rotation.y=a;
    aperture.position.set(Math.sin(a)*2.65,20.65,-3.3+Math.cos(a)*2.65);f.add(aperture);
    arch(aperture,0,0,.03,1.08,3.5,shade);
    arch(aperture,0,.1,.13,.83,3.14,'#282421');
  }
  towerPart(f,2.95,2.95,.5,25.04,trim,-3.3);
  const dome=new T.Mesh(new T.LatheGeometry([[2.83,0],[2.65,.85],[2.18,1.82],[1.45,2.55],[.87,2.8]].map(([x,y])=>new T.Vector2(x,y)),28),material(shade));
  dome.position.set(0,25.25,-3.3);dome.castShadow=true;f.add(dome);
  towerPart(f,.82,.95,1.8,28.85,trim,-3.3);
  towerPart(f,.14,1.02,1.05,30.23,shade,-3.3);
  block(f,0,31.22,-3.3,.09,1.23,.09,'#504a3b');
  block(f,0,31.44,-3.3,.76,.09,.09,'#504a3b');
}
function market(group,brick,grade) {
  for(const [a,b,count] of [[[-28.82,28.67],[-37.21,32.56],3],[[-38.7,31.67],[-41.66,8.89],8]]){
    const f=facade(group,a,b,grade((a[0]+b[0])/2,(a[1]+b[1])/2)), width=Math.hypot(a[0]-b[0],a[1]-b[1]);
    block(f,0,3.65,.13,width,7.3,.42,brick);
    for(const y of [.35,3.62,7.2])block(f,0,y,.36,width,.22,.52,'#a78059');
    block(f,0,3.58,.64,width,.19,.9,'#836045');
    for(let i=0;i<count;i++){
      const step=width/count,x=(i+.5)*step-width/2;
      for(const y of [.58,4.24]){
        arch(f,x,y,.41,step*.79,2.56,'#9b6749');
        arch(f,x,y+.08,.51,step*.64,2.35,'#d7cbb4');
        arch(f,x,y+.19,.61,step*.51,2.06,'#48433c');
        block(f,x,y+1.15,.73,step*.51,.07,.07,'#c7c2ae');
        block(f,x,y+1.13,.73,.067,1.91,.067,'#c7c2ae');
      }
    }
    if(count===8){
      for(let i=0;i<3;i++) block(f,0,.085+i*.16,.82+(2-i)*.37,5.9,.17,1.0,'#aaa292');
      const ramp=block(f,-6,.23,1.08,5.1,.18,1.06,'#b1aa9c');ramp.rotation.z=.09;
      const rail=block(f,-6,1.02,1.58,5.1,.048,.048,'#9b9e91');rail.rotation.z=.09;
      for(let i=0;i<5;i++)block(f,-8.4+i*1.16,.65+i*.1,1.58,.045,.58,.045,'#9b9e91');
    }
  }
}
function sanAndresArch(world,grade,collisions,brick) {
  // Historic gateway on Calle Planillos, kept clear for passage.
  const x=376.66,z=8.805,y=grade(x,z),g=new T.Group();
  g.position.set(x,y,z);g.rotation.y=Math.atan2(5.64,4.51);world.add(g);
  const stoneColor=material('#92785f'),trim=material('#b59b78');
  for(const side of [-1,1]){
    block(g,side*1.98,1.85,0,.52,3.7,1.04,stoneColor);
    for(const face of [-1,1])block(g,side*1.98,1.85,face*.56,.64,3.86,.13,trim);
    collisions.push([x+side*1.98*Math.cos(g.rotation.y),z-side*1.98*Math.sin(g.rotation.y),.5]);
  }
  // Individual masonry voussoirs form an open semicircle, rather than a filled arch.
  const radius=1.72,segments=16;
  for(let i=0;i<segments;i++){
    const a=Math.PI*i/(segments-1),cx=Math.cos(a)*radius,cy=2.05+Math.sin(a)*radius;
    const voussoir=block(g,cx,cy,.02,.37,.40,1.04,i%3===0?trim:stoneColor);
    voussoir.rotation.z=Math.PI/2+a;
  }
  block(g,0,4.2,0,5.25,.78,1.04,brick);
  block(g,0,4.61,.02,5.48,.16,1.24,trim);
  for(const face of [-1,1])block(g,0,3.97,face*.55,4.75,.12,.17,trim);
  // Shallow devotional niche and a small sculpted figure above the passage.
  block(g,0,5.12,.56,1.08,.94,.13,stoneColor);
  arch(g,0,4.91,.65,.82,.83,'#d7c6a9');
  block(g,0,5.04,.76,.22,.46,.12,'#e1d4bb');
  const bust=new T.Mesh(sphere,material('#d5c6a9'));bust.position.set(0,5.43,.79);bust.scale.set(.18,.22,.14);g.add(bust);
  block(g,0,5.7,.58,1.42,.12,.18,trim);
}
const paint=['#d7c4a4','#c19261','#e0d9c6','#b8694e','#d4aa60','#bdb3a0','#ac8c75'];
function joinFrontEdges(ring){
  const outline=ring.slice(0,-1).filter((p,i)=>!i||Math.hypot(p[0]-ring[i-1][0],p[1]-ring[i-1][1])>.015);
  // Catastro often splits a straight facade into many short segments.
  let i=0;
  while(i<outline.length&&outline.length>3){
    const a=outline[(i+outline.length-1)%outline.length],b=outline[i],c=outline[(i+1)%outline.length];
    const p=projectSegment(b[0],b[1],a,c);
    if(p.distance<.041){outline.splice(i,1);i=Math.max(0,i-1);}else i++;
  }
  return [...outline,outline[0]];
}

function homes(world,ring,height,index,walkable,buildingAt,base,grade,routeDistance,style,streetEntry,ref,specialRoad) {
  for(let i=1;i<ring.length;i++){
    const a=ring[i-1],b=ring[i],dx=b[0]-a[0],dz=b[1]-a[1],width=Math.hypot(dx,dz);
    if(width<(streetEntry?.style==='cajamar'?1.25:2.8))continue;
    const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,nx=-dz/width,nz=dx/width;
    const exposed=(sign)=>!buildingAt(mx+sign*nx*.62,mz+sign*nz*.62)&&
      walkable(mx+sign*nx*1.35,mz+sign*nz*1.35);
    const forward=exposed(1);
    if(!forward&&!exposed(-1))continue;
    const f=forward?facade(world,a,b,base):facade(world,b,a,base);
    const threshold=x=>grade(mx+Math.cos(f.rotation.y)*x+Math.sin(f.rotation.y)*.48,
      mz-Math.sin(f.rotation.y)*x+Math.cos(f.rotation.y)*.48)-base;
    if(streetEntry&&relevantMartiresEdge(ref,a,b)){
      const curve=streetEntry.style==='cajamar'&&mx<-264.9;
      drawMartiresFacade(f,width,height,threshold,{...streetEntry,curve,returnSide:dx*dz<0},{block,arch});
    }else {
      const streetDistance=specialRoad?Math.min(...specialRoad.points.slice(1).map((p,j)=>projectSegment(mx,mz,specialRoad.points[j],p).distance)):Infinity;
      const streetStyle=streetDistance<14?'b5-najerilla':style;
      frontage(f,width,height,index,threshold,routeDistance(mx,mz)<8,{block,arch},streetStyle);
    }
  }
}
function batchBoxes(world){
  world.updateMatrixWorld(true);
  const groups=new Map();
  world.traverse(o=>{if(o.geometry===box){
    for(let ancestor=o.parent;ancestor;ancestor=ancestor.parent)if(ancestor.userData.moving)return;
    const position=o.getWorldPosition(new T.Vector3());
    const key=[o.material.id,Math.floor(position.x/55),Math.floor(position.z/55)].join(':');
    if(!groups.has(key))groups.set(key,{mat:o.material,objects:[]});
    groups.get(key).objects.push(o);
  }});
  for(const {mat,objects} of groups.values()){
    let mesh;
    if(mat.map){
      // A box has six faces with UVs in [0,1]. Convert them to metres on each face.
      const pieces=objects.map(o=>{
        const g=box.clone(),uv=g.attributes.uv;
        const {x,y,z}=o.scale;
        for(let i=0;i<uv.count;i++){
          const face=Math.floor(i/4);
          uv.setXY(i,uv.getX(i)*(face<2?z:x),uv.getY(i)*(face===2||face===3?z:y));
        }
        g.applyMatrix4(o.matrixWorld);
        o.removeFromParent();
        return g;
      });
      const merged=mergeGeometries(pieces);
      for(const g of pieces)g.dispose();
      mesh=new T.Mesh(merged,mat);
    }else{
      mesh=new T.InstancedMesh(box,mat,objects.length);
      objects.forEach((o,i)=>{mesh.setMatrixAt(i,o.matrixWorld);o.removeFromParent();});
    }
    mesh.castShadow=mesh.receiveShadow=true;
    world.add(mesh);
  }
}
export function makeWorld(scene,data,elevation) {
  const world=new T.Group();scene.add(world);
  const plaza=data.streets.find(s=>s.id==='22977517').points;
  const streetIds=new Set(data.streets.map(s=>s.id));
  const roads=data.streets.filter(s=>!s.area&&!(s.id==='osm-ext:1565326586:1'&&streetIds.has('1565326586'))).map(s=>({...s,width:s.id.startsWith('osm-ext:')?
    (s.kind==='primary'?10:s.kind==='secondary'?8:s.kind==='tertiary'?6.4:s.kind==='residential'?5.2:
      s.kind==='living_street'?4.5:s.kind==='service'?3.5:['pedestrian','footway','path','cycleway'].includes(s.kind)?2.7:4.2):
    s.kind==='tertiary'?7:s.kind==='pedestrian'?3.5:5.4}));
  const hallBuilding=data.buildings.find(b=>b.ref===HALL_REF);
  // The undivided lower footprint has no surveyed roof elevations.
  const buildings=data.buildings.filter(b=>b.ref!=='osm-ext:95687042');
  const allPolygons=buildings.flatMap(b=>b.polygons.map(rings=>({rings,hall:b===hallBuilding})));
  const tiles=new Map(), tileSize=20;
  for(const polygon of allPolygons){
    const ring=polygon.rings[0];
    const tilesAt=(i)=>ring.map(p=>Math.floor(p[i]/tileSize));
    const a=tilesAt(0),b=tilesAt(1);
    for(let x=Math.min(...a);x<=Math.max(...a);x++)for(let z=Math.min(...b);z<=Math.max(...b);z++){
      const key=x+','+z;
      if(!tiles.has(key))tiles.set(key,[]);
      tiles.get(key).push(polygon);
    }
  }
  const terrain=makeTerrain(elevation);
  const streetGrade=makeStreetGrade(roads,terrain.height);
  const hall=makeTownHallSite(data,streetGrade);
  const glorieta=makeGlorietaSite(data,roads,hall,hall.grade);
  const grade=glorieta.grade;
  const empty=[];
  const buildingAt=(x,z)=>(tiles.get(Math.floor(x/tileSize)+','+Math.floor(z/tileSize))||empty).some(({rings:[r,...holes],hall:isHall})=>{
    if(!inside(x,z,r)||holes.some(h=>inside(x,z,h)))return false;
    return !isHall||hall.local(x,z)[1]<=hall.rear;
  });
  const dist=(x,z,a,b)=>projectSegment(x,z,a,b).distance;
  const near=(s,x,z,margin)=>s.points.some((b,i)=>i&&dist(x,z,s.points[i-1],b)<s.width/2+margin);
  const routeCentres=roads.filter(s=>data.route.ids.includes(s.id)).flatMap(s=>
    s.points.slice(1).map((b,i)=>[s.points[i],b]));
  const routeDistance=(x,z)=>Math.min(...routeCentres.map(([a,b])=>dist(x,z,a,b)));
  let route, obstaclesReady=false;
  const furnitureCollisions=[], streetTiles=new Map(), obstacleTiles=new Map();
  function indexArea(index,entry,minX,minZ,maxX,maxZ){
    for(let i=Math.floor(minX/tileSize);i<=Math.floor(maxX/tileSize);i++){
      for(let j=Math.floor(minZ/tileSize);j<=Math.floor(maxZ/tileSize);j++){
        const key=i+','+j;
        if(!index.has(key))index.set(key,[]);
        index.get(key).push(entry);
      }
    }
  }
  const inTile=(index,x,z)=>index.get(Math.floor(x/tileSize)+','+Math.floor(z/tileSize))||empty;
  for(const road of roads){
    const footway=['footway','steps','path','pedestrian'].includes(road.kind);
    const reach=road.width/2+(surfacedIds.has(road.id)?5.6:footway?1:Math.max(3.1,road.width*.54));
    for(let i=1;i<road.points.length;i++){
      const a=road.points[i-1],b=road.points[i],segment={a,b,road,reach};
      indexArea(streetTiles,segment,Math.min(a[0],b[0])-reach,Math.min(a[1],b[1])-reach,
        Math.max(a[0],b[0])+reach,Math.max(a[1],b[1])+reach);
    }
  }
  const structureAt=(x,z)=>buildingAt(x,z)||hall.blocks(x,z);
  const hitsProp=(x,z)=>{
    const props=obstaclesReady?inTile(obstacleTiles,x,z):furnitureCollisions;
    return props.some(([a,b,r])=>(x-a)**2+(z-b)**2<r*r);
  };
  const blocks=(x,z)=>structureAt(x,z)||hitsProp(x,z)||
    (route?inside(x,z,route.island):false);

  const pedestrianAreas=(data.areas||[]).filter(area=>area.kind==='pedestrian'&&area.ring?.length>=4);
  const rasillo=[[222.55,125.13],[247.33,142.91],[253.3,134.58],[227.9,113.78],[220.2,110.3],[212.3,119.7]];
  const atrium=[[213,273],[225,288],[238,287],[251,299],[260,314],[286.5,304],[295.66,295.26],[278.29,267.81],[263,256],[255.52,271.23],[220.34,262.51]];
  const walkable=(x,z)=>inside(x,z,rasillo)||inside(x,z,atrium)||hall.walkable(x,z)||glorieta.walkable(x,z)||inside(x,z,plaza)||inside(x,z,data.route.mercadal)||pedestrianAreas.some(area=>inside(x,z,area.ring))||inTile(streetTiles,x,z).some(({a,b,reach})=>dist(x,z,a,b)<reach)||(x<-27&&x>-43&&z>7&&z<32);
  terrain.base(world,'#8e8272',data.bounds);
  const drivable=stone('#696966','#676762',1,1,1.3);
  const pedestrianPaving=stone('#aaa79d','#938f86',5,7,2.4);
  const greenSurface=stone('#829077','#747f68',6,7,8);
  const priorityStreets=new Set(['rio cardenas','rio jubera','rio leza','rio linares','rio manzanares','rio najerilla','rio piqueras','rio portilla','rio urbion']);
  const streetKey=name=>String(name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/^calle\s+/,'').trim();
  const planilloRoads=roads.filter(s=>['san andres','planillos','bellavista','mayor','santiago','cuesta del postigo'].some(name=>streetKey(s.name).includes(name)));
  const mediavilla=roads.find(s=>s.id==='osm-ext:25561154:2');
  const bellavista=roads.find(s=>s.id==='osm-ext:151341378:1');
  const najerillaRoad=roads.find(s=>streetKey(s.name)==='rio najerilla');
  const najerillaBuildings=new Set();
  if(najerillaRoad)for(const b of data.buildings){
    if(!b.ref.startsWith('osm-ext:'))continue;
    const points=b.polygons.flatMap(rings=>rings[0].slice(0,-1));
    if(!points.length)continue;
    const x=points.reduce((sum,p)=>sum+p[0],0)/points.length,z=points.reduce((sum,p)=>sum+p[1],0)/points.length;
    const distance=Math.min(...najerillaRoad.points.slice(1).map((p,i)=>projectSegment(x,z,najerillaRoad.points[i],p).distance));
    if(distance<37)najerillaBuildings.add(b.ref);
  }
  const layer=(ring,mat,y,profile=terrain.height)=>terrain.surface(new T.ShapeGeometry(shape([ring])),mat,y,profile);

  for(const s of roads)for(let i=1;i<s.points.length;i++){
    const a=s.points[i-1],b=s.points[i],dx=b[0]-a[0],dz=b[1]-a[1];
    const length=Math.hypot(dx,dz);
    if(length<.1)continue;
    const half=s.width/2;
    const point=(p,offset,end)=>[p[0]+(dx*end-dz*offset)/length,p[1]+(dz*end+dx*offset)/length];
    if(surfacedIds.has(s.id))continue;
    const riverside=s===mediavilla||s.id==='1565326586';
    const overlook=s===bellavista;
    const surface=overlook||priorityStreets.has(streetKey(s.name))?pedestrianPaving:drivable;
    layer([point(a,-half,-.26),point(b,-half,.26),point(b,half,.26),point(a,half,-.26)],surface,-.045,grade);
    if(riverside||overlook){
      const slab=material('#b5ac9e'), curb=material('#bfb5a4'), paint=material('#d9d4c7');
      const band=(lo,hi,mat,offset,start=0,end=length)=>layer([
        point(a,lo,start),point(a,lo,end),point(a,hi,end),point(a,hi,start),
      ],mat,offset,grade);
      for(const side of [-1,1]){
        const end=(half+(riverside?1.7:1.28))*side;
        const edge=half*side;
        // Taper the pavement against existing façades and leave junction openings flush.
        const spanCount=Math.max(1,Math.ceil(length/8));
        for(let j=0;j<spanCount;j++){
          const start=length*j/spanCount,finish=length*(j+1)/spanCount;
          const middle=(start+finish)/2;
          let outer=0;
          for(let offset=.28;offset<=Math.abs(end-edge);offset+=.28){
            if([start,middle,finish].some(u=>buildingAt(...point(a,edge+offset*side,u))))break;
            outer=offset;
          }
          if(!outer)continue;
          band(Math.min(edge,edge+outer*side),Math.max(edge,edge+outer*side),slab,.035,start,finish);
          const [x,z]=point(a,edge,middle);
          if(!inTile(streetTiles,x,z).some(({road,a,b})=>road!==s&&dist(x,z,a,b)<road.width/2+.1)){
            band(edge-.075,edge+.075,curb,.057,start,finish);
          }
        }
      }
      if(riverside&&length>1)band(-.055,.055,paint,.011,.10,length-.10);
      if(overlook)for(let u=3;u<length-1;u+=6.2)band(-half,half,slab,.017,u,u+.16);
      // The Cidacos side is south of the lower stretch. Bellavista overlooks to the east.
      const railSide=riverside&&a[0]>108&&b[0]<231?1:overlook&&a[1]>-98?-1:0;
      if(railSide){
        const edge=(half+(riverside?1.65:1.24))*railSide;
        const sections=Math.max(1,Math.ceil(length/2.5));
        for(let j=0;j<sections;j++){
          const start=length*j/sections,end=length*(j+1)/sections;
          const p=point(a,edge,start),q=point(a,edge,end);
          if(buildingAt(...p)||buildingAt(...q))continue;
          const yp=grade(...p),yq=grade(...q),span=end-start;
          const f=facade(world,p,q,(yp+yq)/2);
          const tilt=Math.atan2(yq-yp,span);
          for(const y of [.23,1.00])block(f,0,y,0,span,.054,.054,'#666960').rotation.z=tilt;
          for(let offset=.09;offset<span;offset+=.20){
            block(f,offset-span/2,.61+(offset-span/2)*Math.tan(tilt),0,.027,.79,.038,'#666960');
            furnitureCollisions.push([...point(a,edge,start+offset),.15]);
          }
        }
      }
      for(let u=8;u<length-3;u+=24){
        const [x,z]=point(a,(half+1.12)*(riverside?1:-1),u);
        if(buildingAt(x,z))continue;
        const y=grade(x,z),g=new T.Group();
        g.position.set(x,y,z);g.rotation.y=Math.atan2(dx,dz);world.add(g);
        block(g,0,2.1,0,.108,4.2,.108,'#60665a');
        block(g,.49,3.98,0,1.04,.063,.078,'#60665a').rotation.z=-.16;
        const lamp=new T.Mesh(new T.CylinderGeometry(.11,.26,.23,10),material('#657065'));
        lamp.position.set(.99,3.76,0);g.add(lamp);
        furnitureCollisions.push([x,z,.14]);
      }
    }
    if(s.kind==='steps'){
      const count=Math.max(2,Math.ceil(length/.48)),angle=Math.atan2(dx,dz);
      for(let j=0;j<count;j++){
        const t=(j+.5)/count,px=a[0]+dx*t,pz=a[1]+dz*t;
        const tread=block(world,px,grade(px,pz)+.035,pz,Math.min(2.35,s.width||2.35),.11,.34,'#aaa59a',angle);
        tread.castShadow=false;
      }
    }
  }
  const riverMaterial=new T.MeshStandardMaterial({color:'#3e8798',roughness:.27,metalness:.06});
  const riverSegments=[];
  for(const water of data.waterways||[])for(let i=1;i<water.points.length;i++){
    const a=water.points[i-1],b=water.points[i],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
    if(length<.1)continue;
    const half=(water.width||24)/2,nx=-dz/length*half,nz=dx/length*half;
    layer([[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]],
      riverMaterial,.055,(x,z)=>grade(x,z)+.055);
    riverSegments.push({a,b,half});
  }
  const inRiver=(x,z)=>riverSegments.some(({a,b,half})=>dist(x,z,a,b)<half+1.5);
  const onBridge=(x,z)=>inTile(streetTiles,x,z).some(({road,a,b})=>road.bridge&&dist(x,z,a,b)<road.width/2+3.2);
  // Place a low stone deck and parapets only where a mapped bridge crosses
  // the Cidacos; the road itself remains at the surveyed IGN grade.
  for(const bridge of roads.filter(s=>s.bridge)){
    let best=null;
    for(let i=1;i<bridge.points.length;i++)for(const river of riverSegments){
      for(const p of [river.a,river.b]){
        const a=bridge.points[i-1],b=bridge.points[i],dx=b[0]-a[0],dz=b[1]-a[1];
        const t=T.MathUtils.clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz||1),0,1);
        const q=[a[0]+dx*t,a[1]+dz*t],d=Math.hypot(q[0]-p[0],q[1]-p[1]);
        if(!best||d<best.distance)best={distance:d,point:q,dx,dz};
      }
    }
    if(!best||best.distance>30)continue;
    const [x,z]=best.point,length=27,width=bridge.width||6.4;
    const deck=new T.Group();deck.position.set(x,grade(x,z),z);deck.rotation.y=Math.atan2(best.dx,best.dz);world.add(deck);
    block(deck,0,-.08,0,width+1,.32,length,'#817c72');
    for(const side of [-1,1])block(deck,side*(width/2+.34),.75,0,.22,1.5,length-.7,'#8e877b');
  }
  const paving=stone('#a2a19e','#807c76',6,6,3.4);
  for(const area of data.areas||[])if(area.ring?.length>=4)layer([area.ring],area.kind==='pedestrian'?paving:greenSurface,-.06);
  layer(plaza,paving,.008);
  const strip=stone('#c6b598','#a99c83',4,7,5.6);
  // Pairs of long, uninterrupted paving bands follow the diagonal axis of the square.
  const grid=(u,v)=>[u*.908+v*.419-6,-u*.419+v*.908+2];
  for(let a=-39;a<=32;a+=7.1)for(let b=-35;b<40;b+=1.2)for(const axis of [0,1]){
    const p=(u,v)=>axis?grid(v,u):grid(u,v);
    const panel=[p(a-.22,b),p(a+.22,b),p(a+.22,b+1.201),p(a-.22,b+1.201)];
    if(panel.every(([x,z])=>inside(x,z,plaza)))layer(panel,strip,.023+axis*.002);
  }
  const brick=stone('#a66a47','#9c795d',8,16,2.4),ashlar=stone('#af9069','#91785a',5,9,3.6);
  const stucco=paint.map(color=>stone(color,color,3,3,4.4));
  const coarseChunks=new Map(),loadedChunks=new Map(),detailBatches=new Map(),chunkSize=220;
  const fineBounds=[-900,180,-680,180];
  buildings.forEach((b,index)=>{
    if(b===hallBuilding)return;
    const landmark=b.landmark|| (b.ref==='5840028WM8854S'?'church':b.ref==='5539343WM8853N'?'market':'');
    const surveyed=historicFronts[b.ref];
    const streetEntry=martiresBuildings[b.ref];
    const floors=b.floors||3+(index%4===0?1:index%7===0?-1:0);
    const landmarkHeight=b.ref==='5937909WM8853N'?14.1:b.ref==='osm-ext:842244217'?13:b.ref==='osm-ext:1565322861'?10.9:b.ref==='osm-ext:500323602'?12.4:b.ref==='osm-ext:1342493843'?14.4:b.ref==='osm-ext:1342464432'?18:
      b.ref==='osm-ext:1565321291'?12.5:b.ref==='osm-ext:1565321292'?12.5:b.ref==='osm-ext:1565321293'?11.2:
      b.ref==='osm-ext:1565322860'?12.4:null;
    const height=landmarkHeight??surveyed?.height??(landmark==='church'?11.8:landmark==='market'?7.05:landmark==='parador'?3.25*Math.max(4,floors):
      3.15+Math.max(0,floors-1)*2.8+.46);
    for(const rings of b.polygons){
      const ring=rings[0];
      const levels=ring.map(([x,z])=>grade(x,z)).sort((a,b)=>a-b);
      const base=b.ref==='osm-ext:842244217'?levels.at(-1):levels[Math.floor(levels.length/2)];
      const foundation=levels[0]-.45;
      const b5Walls=['#e1d8c6','#d7c8b3','#c8c8bd','#d8c4ad'];
      const landmarkWall=b.ref==='5937909WM8853N'?brick:b.ref==='osm-ext:1565322861'?'#a57356':b.ref==='osm-ext:500323602'||b.ref==='osm-ext:1565322860'?'#9b7056':b.ref==='osm-ext:1342464432'?'#aa9474':
        b.ref==='osm-ext:1342493843'?'#d8d5cc':b.ref.startsWith('osm-ext:156532129')?'#c5b99f':null;
      const wall=landmarkWall?material(landmarkWall):surveyed?.wall?material(surveyed.wall):streetEntry?.style==='brick'?brick:streetEntry?material(streetEntry.wall):najerillaBuildings.has(b.ref)?material(b5Walls[index%b5Walls.length]):landmark==='parador'?brick:landmark==='church'?ashlar:
        landmark==='market'||index%6===0||floors>=6?brick:stucco[index%paint.length];
      const centre=ring.slice(0,-1).reduce((p,v)=>[p[0]+v[0]/(ring.length-1),p[1]+v[1]/(ring.length-1)],[0,0]);
      const planilloFront=centre[0]>=180&&centre[0]<=435&&centre[1]>=-40&&centre[1]<=135&&planilloRoads.some(s=>near(s,centre[0],centre[1],4.2));
      const heritageFront=[[235,135,105],[399,4,89],[295,273,104]].some(
        ([x,z,radius])=>Math.hypot(centre[0]-x,centre[1]-z)<radius);
      const streetFront=[mediavilla,bellavista].some(s=>s&&near(s,...centre,11));
      const coarse=!streetFront&&!heritageFront&&b.ref.startsWith('osm-ext:')&&!(centre[0]>=fineBounds[0]&&centre[0]<=fineBounds[1]&&centre[1]>=fineBounds[2]&&centre[1]<=fineBounds[3])&&!planilloFront;
      if(coarse){
        const key=Math.floor(centre[0]/chunkSize)+','+Math.floor(centre[1]/chunkSize);
        if(!coarseChunks.has(key))coarseChunks.set(key,[]);
        coarseChunks.get(key).push({rings,height:height+base-foundation,wall,
          roof:material(index%3?'#875942':'#9e674a'),y:foundation});
      }
      else polygonBatch(rings,height+base-foundation,wall,index%3?'#875942':'#9e674a',foundation,detailBatches);
      const style=b.ref==='5840001WM8854S'?'raso-red':b.ref==='5640917WM8854S'?'raso-white':floors>=6?'apartment':streetFront?'historic-garages':null;
      if(!coarse&&(!landmark||landmark==='parador')&&!surveyed&&!landmarkBuildingRefs.has(b.ref))homes(world,joinFrontEdges(ring),height,index,walkable,buildingAt,base,grade,routeDistance,style,streetEntry,b.ref,najerillaBuildings.has(b.ref)?najerillaRoad:null);
    }
  });
  finishPolygonBatches(world,detailBatches);
  detailBatches.clear();
  const tools={block,stone,material,facade,arch,shape,terrain,grade};
  if(hallBuilding)buildTownHall(world,hallBuilding,hall,{...tools,polygon});
  for(const entry of Object.values(historicFronts))entry.draw(world,tools);
  church(world,ashlar,grade);
  market(world,brick,grade);
  sanAndresArch(world,grade,furnitureCollisions,brick);
  layer(atrium,paving,.028);
  if(mediavilla){
    const crossings=[[-234.79,-54.05],[-104.55,87.12],[14.15,142.97],[201.28,265.88]];
    for(const [x,z] of crossings){
      const closest=mediavilla.points.slice(1).map((b,i)=>({a:mediavilla.points[i],b}))
        .sort((p,q)=>dist(x,z,p.a,p.b)-dist(x,z,q.a,q.b))[0];
      const dx=closest.b[0]-closest.a[0],dz=closest.b[1]-closest.a[1],length=Math.hypot(dx,dz);
      if(length<.1)continue;
      const at=(u,v)=>[x+(dx*u-dz*v)/length,z+(dz*u+dx*v)/length];
      for(let v=-2.52;v<=2.53;v+=.63)layer([
        at(-1.48,v-.16),at(1.48,v-.16),at(1.48,v+.16),at(-1.48,v+.16),
      ],material('#e0d9ca'),.022);
    }
  }
  const palaceGarden=[[218,265.8],[253,274.4],[251.2,281.6],[246.4,283.1],[216,272]];
  layer(palaceGarden,greenSurface,.042);
  const palmLeaf=new T.BufferGeometry();
  palmLeaf.setAttribute('position',new T.Float32BufferAttribute([
    0,0,0, .35,.34,1.30, 0,.59,1.45,
    0,0,0, 0,.59,1.45, -.35,.34,1.30,
    -.35,.34,1.30, 0,.59,1.45, 0,-.43,3.10,
    0,.59,1.45, .35,.34,1.30, 0,-.43,3.10,
  ],3));
  palmLeaf.computeVertexNormals();
  const leafMat=new T.MeshStandardMaterial({color:'#657447',side:T.DoubleSide});
  for(const [x,z,height] of [[221.8,269.8,11],[233,272.6,10.2],[245,276.6,8.9]]){
    const y=grade(x,z);
    for(let i=0;i<14;i++){
      const radius=.49-i*.014;
      block(world,x,y+height*(i+.50)/14,z,radius,height/14+.012,radius,i%2?'#8f8067':'#9a8b72',i*.43);
    }
    for(let i=0;i<12;i++){
      const leaf=new T.Mesh(palmLeaf,leafMat);
      leaf.position.set(x,y+height,z);leaf.rotation.y=i*Math.PI/6;
      leaf.scale.setScalar(i%2?.83:1);
      world.add(leaf);
    }
    furnitureCollisions.push([x,z,.34]);
  }
  layer(rasillo,paving,.031);
  const planillo=data.areas.find(area=>area.id==='osm-ext:28406090');
  if(planillo){
    const bounds=planillo.ring;
    layer(bounds,paving,.023);
    const seam=material('#cfc1a6');
    // Clip the light paving bands to the square, using short surface strips.
    for(let x=365;x<417;x+=4)for(let z=9;z<48;z+=.75){
      const strip=[[x-.09,z],[x+.09,z],[x+.09,z+.751],[x-.09,z+.751]];
      if(strip.every(([px,pz])=>inside(px,pz,bounds)))layer(strip,seam,.034);
    }
    for(let z=12;z<46;z+=4)for(let x=365;x<417;x+=.75){
      const strip=[[x,z-.09],[x+.751,z-.09],[x+.751,z+.09],[x,z+.09]];
      if(strip.every(([px,pz])=>inside(px,pz,bounds)))layer(strip,seam,.036);
    }
    // Only the raised outer side receives a railing, leaving both ends open.
    const edge=[bounds[4],bounds[5]];
    const [a,b]=edge,length=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const sections=Math.floor(length/1.35);
    const at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
    for(let i=2;i<sections-2;i++){
      const p=at(i/sections),q=at((i+1)/sections);
      const f=facade(world,p,q,(grade(...p)+grade(...q))/2);
      const span=length/sections;
      const tilt=Math.atan2(grade(...q)-grade(...p),span);
      block(f,0,.05,0,span,.34,.31,'#a6967d').rotation.z=tilt;
      for(const y of [.29,.95])block(f,0,y,0,span,.044,.045,'#41403a').rotation.z=tilt;
      for(let j=0;j<7;j++){
        const x=span*(j/7-.5);
        block(f,x,.62+x*Math.tan(tilt),0,.031,.66,.036,'#41403a');
        furnitureCollisions.push([...at((i+j/7)/sections),.16]);
      }
    }
    // Glass shelter set back from the rail so the viewing edge stays accessible.
    const shelter=facade(world,[397,27.7],[399.8,26],grade(398.4,26.85));
    const glass=new T.MeshStandardMaterial({color:'#b8ccc2',transparent:true,opacity:.31,depthWrite:false});
    block(shelter,0,2.38,.35,3.36,.10,1.14,'#45554d');
    block(shelter,0,1.28,-.16,3.06,2.14,.033,glass);
    for(const x of [-1.52,1.52])block(shelter,x,1.18,-.16,.085,2.36,.09,'#46564e');
    for(const x of [397.3,398.1,398.9,399.7])furnitureCollisions.push([x,27.7-(x-397)*.61,.39]);
    for(const [x,z] of [[402.7,27.5],[395.6,30.9],[388.6,34.8]]){
      const y=grade(x,z);
      block(world,x,y+.51,z,.46,.91,.46,'#b3a78e');
      block(world,x,y+1.00,z,.56,.14,.56,'#c4b8a1');
      furnitureCollisions.push([x,z,.27]);
    }
    for(const [x,z] of [[378.6,34.4],[393.5,23.3]]){
      if(!inside(x,z,bounds)||blocks(x,z))continue;
      const f=facade(world,[x-.78,z+.47],[x+.78,z-.47],grade(x,z));
      for(const offset of [-.65,.65])block(f,offset,.28,0,.095,.56,.47,'#474840');
      for(const offset of [-.15,0,.15])block(f,0,.49,offset,1.81,.065,.13,'#72543e');
      block(f,0,.75,-.19,1.81,.25,.061,'#72543e');
      furnitureCollisions.push([x-.59,z+.35,.33],[x,z,.34],[x+.59,z-.35,.33]);
    }
    for(const [x,z] of [[373.6,35.6],[382,35],[394,27.7]]){
      if(!inside(x,z,bounds)||blocks(x,z))continue;
      const y=grade(x,z);
      block(world,x,y+1.35,z,.29,2.7,.28,'#706451');
      for(const side of [-1,1]){
        const length=3.55,pole=block(world,x+side*.36,y+length*.48,z+.53,.061,length,.061,'#41483f');
        pole.rotation.z=-side*.16;
        block(world,x+side*.65,y+3.45,z+.53,.19,.27,.20,'#bdb9a0');
      }
      for(const sign of [-1,1]){
        const limb=block(world,x+sign*.25,y+2.67,z,.19,1.36,.19,'#706451');
        limb.rotation.z=-sign*.48;
      }
      furnitureCollisions.push([x,z,.24]);
    }
  }
  addRecognizableLandmarks(world,data,grade,{block,material,arch,facade,stone,terrain});
  const furniture=[[-29,3],[-32,17],[-14,-8],[4,-15],[19,-13],[24,-3],[26,5],[19,8],[-11,13],[-18,16]];
  furniture.forEach(([x,z],i)=>{
    if(blocks(x,z))return;
    const prop=new T.Group();prop.position.set(x,grade(x,z),z);world.add(prop);
    if(i%3===0){
      furnitureCollisions.push([x,z,.15]);
      block(prop,0,2.65,0,.14,5.3,.14,'#404a49');
      block(prop,0,.27,0,.27,.54,.27,'#494b42');
      for(const s of [-1,1]){
        block(prop,s*.42,4.85,0,.82,.09,.11,'#414847');
        block(prop,s*.83,4.82,0,.36,.15,.25,'#d3c9ac');
      }
    }else{
      furnitureCollisions.push([x,z,.48]);
      block(prop,0,.19,0,.99,.38,.99,'#8e6e52');
      block(prop,0,1.12,0,.17,1.85,.17,'#5e4d37');
      for(let j=0;j<4;j++){
        const m=new T.Mesh(sphere,material(['#46613a','#526d43','#5c7546','#405d3b'][j]));
        m.position.set((j-1.5)*.24,2.14+(j%2)*.34,Math.sin(j)*.34);
        m.scale.set(.73,.65,.64);m.castShadow=true;prop.add(m);
      }
    }
  });
  for(const [x,z] of [[-13,6],[-8,4],[12,4]]){
    const y=grade(x,z),g=new T.Group();
    g.position.set(x,y,z);
    g.rotation.y=.42;
    world.add(g);
    for(const sign of [-1,1]){
      block(g,sign*1.04,.28,0,.30,.56,.63,'#d1cbc1');
      block(g,sign*1.04,.66,-.16,.30,.24,.31,'#d1cbc1');
    }
    block(g,0,.37,0,1.9,.31,.52,'#c7c0b3');
    for(let i=-2;i<=2;i++)block(g,0,.56,i*.082,1.9,.065,.069,'#805747');
    for(const offset of [-.78,-.39,0,.39,.78])furnitureCollisions.push([x+Math.cos(.42)*offset,z-Math.sin(.42)*offset,.33]);
  }
  route=addRoute(world,data,roads,buildingAt,tools,glorieta,hall,inside);
  for(const prop of [...furnitureCollisions,...route.props]){
    const [x,z,r]=prop;
    indexArea(obstacleTiles,prop,x-r,z-r,x+r,z+r);
  }
  obstaclesReady=true;
  // Let the car explore all open terrain inside the mapped city bounds. Keep
  // solid buildings/props blocking, and treat the Cidacos as non-drivable.
  const [minX,maxX,minZ,maxZ]=data.bounds||[-327,69,-252,75];
  const canDrive=(x,z)=>x>minX&&x<maxX&&z>minZ&&z<maxZ&&!blocks(x,z)&&(!inRiver(x,z)||onBridge(x,z));
  terrain.finish(world);
  batchBoxes(world);
  let streamX=Infinity,streamZ=Infinity,pendingChunks=[];
  function streamBuildings(x,z,budget=1){
    if(Math.hypot(x-streamX,z-streamZ)>35){
      streamX=x;streamZ=z;
      for(const [key,group] of loadedChunks){
        const [cx,cz]=key.split(',').map(Number);
        if(Math.hypot((cx+.5)*chunkSize-x,(cz+.5)*chunkSize-z)>1100){
          world.remove(group);
          group.traverse(object=>{if(object.isMesh)object.geometry.dispose();});
          loadedChunks.delete(key);
        }
      }
      pendingChunks=[...coarseChunks.keys()].filter(key=>!loadedChunks.has(key)).map(key=>{
        const [cx,cz]=key.split(',').map(Number);
        return {key,distance:Math.hypot((cx+.5)*chunkSize-x,(cz+.5)*chunkSize-z)};
      }).filter(chunk=>chunk.distance<900).sort((a,b)=>a.distance-b.distance);
    }
    for(const {key} of pendingChunks.splice(0,budget)){
      const group=new T.Group(),batches=new Map();
      for(const building of coarseChunks.get(key))
        polygonBatch(building.rings,building.height,building.wall,building.roof,building.y,batches);
      finishPolygonBatches(group,batches);
      group.name='urban-buildings:'+key;
      world.add(group);loadedChunks.set(key,group);
    }
  }
  const extendedRoutes=data.route.extendedRoutes||[];
  const extendedRouteRoads=extendedRoutes.filter(r=>Array.isArray(r.points)&&r.points.length>1)
    .map(r=>({name:r.label,points:r.points,width:2.8}));
  const extendedIds=new Set(extendedRoutes.flatMap(r=>r.streetIds||[]));
  for(const s of roads)if(extendedIds.has(s.id.split(':')[1]))extendedRouteRoads.push({name:s.name,points:s.points,width:2.4});
  return {plaza,roads,walkable,blocks,cameraBlocks:structureAt,canDrive,car:route.car,grade,animate:route.animate,streamBuildings,metresAboveSeaLevel:terrain.zero,routeRoads:[...route.routeRoads,...extendedRouteRoads],island:route.island,
    streetAt:(x,z)=>inside(x,z,plaza)?'Plaza del Raso':
      (pedestrianAreas.find(area=>inside(x,z,area.ring))?.name)||
      (Math.hypot(x+292,z+199)<31?'Glorieta de Quintiliano':
      roads.find(s=>s.name&&near(s,x,z,3.8))?.name||'Casco histórico')};

}
