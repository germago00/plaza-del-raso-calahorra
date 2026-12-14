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

function elevatedLine(world,points,grade,color='#f4f0e2',width=2){
  const geometry=new T.BufferGeometry().setFromPoints(points.map(([x,z])=>new T.Vector3(x,grade(x,z)+.16,z)));
  const line=new T.Line(geometry,new T.LineBasicMaterial({color,linewidth:width}));world.add(line);return line;
}

function addFieldLine(world,ring,grade,tools){
  const p0=ring[0],u=[ring[1][0]-p0[0],ring[1][1]-p0[1]],v=[ring[3][0]-p0[0],ring[3][1]-p0[1]];
  const width=Math.hypot(...u),length=Math.hypot(...v),ux=u[0]/width,uz=u[1]/width,vx=v[0]/length,vz=v[1]/length;
  const point=(s,t)=>[p0[0]+u[0]*s+v[0]*t,p0[1]+u[1]*s+v[1]*t];
  const shapeMesh=(pts,color,offset=.025)=>{
    const shape=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,z)));const geometry=new T.ShapeGeometry(shape);geometry.rotateX(Math.PI/2);
    tools.terrain.surface(geometry,tools.material(color),offset,grade);
  };
  // Subtle alternating artificial-turf lanes, fitted exactly inside the surveyed OSM pitch.
  for(let i=0;i<10;i++)if(i%2===0){
    const t0=i/10,t1=(i+1)/10;
    shapeMesh([point(0,t0),point(1,t0),point(1,t1),point(0,t1)],'#477b45',.012);
  }
  elevatedLine(world,[point(0,0),point(1,0),point(1,1),point(0,1),point(0,0)],grade);
  elevatedLine(world,[point(0,.5),point(1,.5)],grade);
  const circle=[];for(let i=0;i<=72;i++){const a=i/72*Math.PI*2;circle.push([p0[0]+u[0]*.5+v[0]*.5+ux*9.15*Math.cos(a)+vx*9.15*Math.sin(a),p0[1]+u[1]*.5+v[1]*.5+uz*9.15*Math.cos(a)+vz*9.15*Math.sin(a)]);}
  elevatedLine(world,circle,grade);
  const penaltyWidth=40.32/width,goalAreaWidth=18.32/width,boxDepth=16.5/length,goalDepth=5.5/length;
  for(const end of [0,1]){
    const sign=end===0?1:-1;
    const edgeT=end?1:0,boxT=edgeT+sign*boxDepth,smallT=edgeT+sign*goalDepth;
    elevatedLine(world,[point((1-penaltyWidth)/2,edgeT),point((1-penaltyWidth)/2,boxT),point((1+penaltyWidth)/2,boxT),point((1+penaltyWidth)/2,edgeT)],grade);
    elevatedLine(world,[point((1-goalAreaWidth)/2,edgeT),point((1-goalAreaWidth)/2,smallT),point((1+goalAreaWidth)/2,smallT),point((1+goalAreaWidth)/2,edgeT)],grade);
    const mark=point(.5,edgeT+sign*11/length);const disk=new T.Mesh(new T.CircleGeometry(.17,12),new T.MeshBasicMaterial({color:'#fff8e9'}));disk.rotation.x=-Math.PI/2;disk.position.set(mark[0],grade(mark[0],mark[1])+.18,mark[1]);world.add(disk);
  }
  // Goal frames at both ends, aligned to the real touchlines.
  const goalYaw=Math.atan2(-uz,ux),goalWidth=7.32;
  for(const t of [0,1]){
    const [gx,gz]=point(.5,t),goal=new T.Group();goal.position.set(gx,grade(gx,gz),gz);goal.rotation.y=goalYaw;world.add(goal);
    for(const side of [-1,1])put(goal,side*goalWidth/2,1.22,0,.13,2.44,.13,'#eee9d9',tools);
    put(goal,0,2.44,0,goalWidth,.13,.13,'#eee9d9',tools);
    for(const side of [-1,1])put(goal,side*goalWidth/2,1.22,t===0?-2.05:2.05,.08,2.44,.08,'#bfc4bd',tools);
    put(goal,0,2.44,t===0?-2.05:2.05,goalWidth,.08,.08,'#bfc4bd',tools);
    for(const side of [-1,1])put(goal,side*goalWidth/2,1.22,t===0?-1.03:1.03,.06,.06,2.06,'#c7c9c1',tools);
  }
  // One modest covered seated stand, plus ticket/service block, inside the sports precinct.
  const stand=new T.Group(),mid=point(0,.5),standY=grade(mid[0],mid[1]);
  stand.position.set(mid[0],standY,mid[1]);stand.rotation.y=Math.atan2(-vz,vx);world.add(stand);
  const lengthBuilt=82;
  for(let row=0;row<4;row++){
    const z=2.4+row*1.35,y=.75+row*.76;
    put(stand,0,y,z,lengthBuilt,.52,1.14,row%2?'#a6a296':'#8f8d84',tools);
    put(stand,0,y+.34,z-.14,lengthBuilt,.12,.19,'#b9b6aa',tools);
  }
  for(const x of [-39,-20,0,20,39])put(stand,x,4.45,7.2,.24,8.9,.26,'#77766d',tools);
  put(stand,0,8.8,7.2,lengthBuilt,.42,8.7,'#a8a397',tools);
  put(stand,0,.42,8.85,23,.84,3.4,'#c2b9a5',tools);
  const club=plaque('CD CALAHORRA',tools,{width:12.8,height:.85,color:'#ece6d9',ink:'#8b2928'});club.position.set(0,2.2,10.58);stand.add(club);
  // Tall, slim floodlights mark the four pitch corners without cluttering the play area.
  const lightMaterial=tools.material('#85877f');
  for(const [s,t] of [[-.065,.12],[1.065,.12],[-.065,.88],[1.065,.88]]){
    const [x,z]=point(s,t),mast=put(world,x,grade(x,z)+10.5,z,.28,21,.28,lightMaterial,tools);
    mast.castShadow=true;
    const lamp=put(world,x,grade(x,z)+21.15,z,2.9,.38,.72,'#d7d1b9',tools);
    for(let i=0;i<5;i++)put(world,x-1.08+i*.54,grade(x,z)+21.18,z,.16,.17,.12,'#fff2c9',tools);
  }
  // Perimeter rails: low enough to keep the stadium open to view.
  const fenceMat=tools.material('#5b625b');
  for(let i=1;i<20;i++)for(const t of [0,1]){const [x,z]=point(i/20,t);put(world,x,grade(x,z)+1.15,z,.12,2.3,.12,fenceMat,tools);}
}

function cathedral(world,data,grade,tools){
  const building=data.buildings.find(b=>b.ref==='osm-ext:1342464432');if(!building)return;
  const ring=building.polygons[0][0];
  const points=ring.slice(0,-1),center=points.reduce((s,p)=>[s[0]+p[0]/points.length,s[1]+p[1]/points.length],[0,0]);
  // Pick the long western façade edge and orient the ornamental front outward from the nave.
  let candidates=[];
  for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length],length=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(length>17)candidates.push({a,b,length,mx:(a[0]+b[0])/2,mz:(a[1]+b[1])/2});
  }
  const edge=candidates.sort((a,b)=>a.mx-b.mx)[0];if(!edge)return;
  let front=tools.facade(world,edge.a,edge.b,grade(edge.mx,edge.mz));
  let nx=Math.sin(front.rotation.y),nz=Math.cos(front.rotation.y);
  if((center[0]-edge.mx)*nx+(center[1]-edge.mz)*nz>0){front=tools.facade(world,edge.b,edge.a,grade(edge.mx,edge.mz));nx=Math.sin(front.rotation.y);nz=Math.cos(front.rotation.y);}
  const w=Math.min(edge.length,32),stone=tools.stone('#b3a081','#756850',5,9,2.2),trim='#d0b894',dark='#50463a';
  put(front,0,9,.04,w,18,.5,stone,tools);
  for(const y of [.35,5.9,11.4,17.8])put(front,0,y,.38,w+.3,.2,.3,trim,tools);
  // Three storeys of a Baroque retable: portal, sculpted niches, relief bands and pediment.
  const portal=0;
  tools.arch(front,portal,.12,.47,6.2,8.3,trim);
  tools.arch(front,portal,.18,.57,4.8,7.15,dark);
  put(front,portal,1.8,.66,3.25,3.5,.07,'#3b342c',tools);
  for(const sx of [-1,1]){
    for(const xx of [sx*4.15,sx*6.45]){
      put(front,xx,5.1,.5,.5,8.6,.34,trim,tools);
      put(front,xx,9.5,.69,.78,.42,.46,'#dbc5a2',tools);
      put(front,xx,13.2,.5,.5,3.2,.34,trim,tools);
    }
    put(front,sx*8.6,8.75,.48,2.45,3.4,.15,'#77664e',tools);
    put(front,sx*8.6,9.6,.58,1.5,2.15,.06,'#53636a',tools);
    // Sculptural figures in paired shallow niches.
    for(const yy of [9.25,14.4]){
      tools.arch(front,sx*8.6,yy-1.15,.67,1.95,3.0,trim);
      const statue=new T.Mesh(new T.IcosahedronGeometry(.34,1),tools.material('#d5c3a2'));statue.position.set(sx*8.6,yy,.78);statue.scale.y=1.55;front.add(statue);
      put(front,sx*8.6,yy-.67,.78,.88,.18,.42,trim,tools);
    }
  }
  const oculus=new T.Mesh(new T.CircleGeometry(1.05,28),new T.MeshStandardMaterial({color:'#5d6b69',roughness:.5}));oculus.position.set(0,14.4,.47);front.add(oculus);
  for(const x of [-10.4,10.4])put(front,x,9,.5,.24,8.4,.24,'#927b5e',tools);
  const pediment=new T.Shape();pediment.moveTo(-10,18);pediment.lineTo(10,18);pediment.lineTo(0,22.4);pediment.closePath();
  const ped=new T.Mesh(new T.ExtrudeGeometry(pediment,{depth:.42,bevelEnabled:false}),tools.material('#a58f70'));ped.position.z=.2;front.add(ped);
  put(front,0,19.1,.7,.08,2.1,.06,trim,tools);
  put(front,0,19.1,.7,1.65,.08,.06,trim,tools);
  // Gabled tiled roof over the long nave; the historic footprint remains the reference.
  const roofMat=tools.material('#765b45');
  for(const side of [-1,1]){
    const geo=new T.BufferGeometry();const eave=14.1,ridge=22.8,x=side*15;
    const verts=[x,eave,-3, 0,ridge,-3, 0,ridge,-75, x,eave,-75, x,eave,-3, 0,ridge,-75, 0,ridge,-3, x,eave,-75];
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.computeVertexNormals();
    const m=new T.Mesh(geo,roofMat);m.material.side=T.DoubleSide;front.add(m);
  }
  // Older square tower to the right of the main portal: masonry stages, clock, bells and spire.
  const towerX=w/2-4.1;
  put(front,towerX,16.3,-1.05,7.25,32.6,7.5,stone,tools);
  for(const y of [2.4,8.2,14.1,20.2,25.9,30.5])put(front,towerX,y,2.75,7.5,.23,.3,trim,tools);
  for(const y of [23.2,28.2])for(const sx of [-1,1]){
    tools.arch(front,towerX+sx*1.55,y-1.1,2.94,1.72,3.2,trim);
    tools.arch(front,towerX+sx*1.55,y-1.04,3.05,1.24,2.62,'#393733');
  }
  const clock=new T.Mesh(new T.CircleGeometry(1.05,32),new T.MeshStandardMaterial({color:'#eee4ce',roughness:.9}));clock.position.set(towerX,18,2.96);front.add(clock);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;put(front,towerX+Math.cos(a)*.78,18+Math.sin(a)*.78,3.04,.1,.1,.08,'#413a30',tools);}
  put(front,towerX,32.9,-1.05,8.15,.42,8.25,'#9b7958',tools);
  const spire=new T.Mesh(new T.ConeGeometry(5.1,10.5,8),tools.material('#795843'));spire.position.set(towerX,38.2,-1.05);front.add(spire);
  for(let i=0;i<4;i++){const fin=new T.Mesh(new T.ConeGeometry(.38,2.1,5),tools.material('#b49a73'));fin.position.set(towerX+Math.cos(i*Math.PI/2)*4.2,33.9,-1.05+Math.sin(i*Math.PI/2)*4.2);front.add(fin);}
  // Door of San Jerónimo on the north side, represented at its mapped wall position.
  const side=new T.Group();side.position.set(335,grade(335,230.5),230.5);side.rotation.y=Math.PI;world.add(side);
  tools.arch(side,0,.12,.12,5.4,7.3,'#c5aa83');tools.arch(side,0,.2,.22,4.15,6.25,'#483d32');
  put(side,0,1.78,.31,2.8,3.48,.06,'#594837',tools);
  for(const sx of [-1,1])for(const y of [4.1,6.2])put(side,sx*2.35,y,.21,.32,1.35,.2,'#d1b994',tools);
  put(side,0,7.55,.18,4.5,.24,.25,'#cbb18c',tools);
}

export const landmarkBuildingRefs=new Set([
  'osm-ext:500323602','osm-ext:1342493843','osm-ext:1565321291','osm-ext:1565321292','osm-ext:1565321293','osm-ext:1565322860','osm-ext:1342464432',
]);

export function addRecognizableLandmarks(world,data,grade,tools){
  sanFrancisco(world,grade,tools);
  sanAndres(world,grade,tools);
  healthCenter(world,grade,tools);
  hospital(world,grade,tools);
  cathedral(world,data,grade,tools);
  const field=data.areas.find(area=>area.id==='osm-ext:461843312');
  if(field)addFieldLine(world,field.ring,grade,tools);
}
