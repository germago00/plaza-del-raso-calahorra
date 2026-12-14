import * as T from 'three';

const junction=[-292,-199];

export function makeGlorietaSite(data,roads,hall,grade){
  const paths=data.route.ids.slice(0,2).map(id=>roads.find(road=>road.id===id).points);
  const road=[...paths[0],...paths[1].slice(1)];
  const scaled=f=>road.slice(0,-1).map(p=>junction.map((v,i)=>v+(p[i]-v)*f));
  const island=scaled(.76),edge=scaled(.80);
  const crossingU=-8.55;
  const curbAt=u=>6.88+.20*Math.sin(u*.18)+.009*u*u;
  const ramp=(u,v)=>T.MathUtils.smoothstep(v,curbAt(u)-1.12,curbAt(u)+.14)*
    (1-T.MathUtils.smoothstep(Math.abs(u-crossingU),1.25,1.9));
  function sidewalkHeight(x,z){
    const original=grade(x,z),[u,v]=hall.local(x,z);
    if(v<4.64||Math.abs(u)>14.2||v>curbAt(u)+.10)return original;
    const raise=.112*T.MathUtils.smoothstep(v,4.64,5.75)*(1-T.MathUtils.smoothstep(Math.abs(u),13.1,14.2));
    return original+raise*(1-ramp(u,v));
  }
  return {
    island,edge,crossingU,curbAt,sidewalkHeight,grade:sidewalkHeight,
    walkable(x,z){
      const [u,v]=hall.local(x,z);
      return Math.abs(u)<=14.05&&v>=4.5&&v<=12.0;
    },
  };
}

function addStatue(parent,point,y,tools){
  const {block,material,stone}=tools;
  const statue=new T.Group();
  statue.position.set(point[0],y,point[1]);statue.rotation.y=1.30;parent.add(statue);
  const base=stone('#a99e7f','#928569',4,7,3.8);
  const marble=material('#c2b79a'), folds=material('#b5aa8b'), relief=material('#c9b894');
  block(statue,0,.115,0,1.85,.23,1.72,base);
  block(statue,0,1.06,0,1.44,1.81,1.35,base);
  block(statue,0,2.02,0,1.62,.17,1.54,'#9b8e71');
  block(statue,0,2.154,0,1.79,.11,1.63,'#c9bb9a');
  block(statue,0,2.26,0,1.27,.14,.95,'#b1a589');

  const plaque=document.createElement('canvas');plaque.width=384;plaque.height=224;
  const ctx=plaque.getContext('2d');ctx.fillStyle='#ded9c8';ctx.fillRect(0,0,384,224);
  ctx.strokeStyle='#9c927e';ctx.lineWidth=7;ctx.strokeRect(8,8,368,208);
  ctx.fillStyle='#484134';ctx.font='34px Georgia';ctx.textAlign='center';
  ['CALAHORRA','A','QUINTILIANO'].forEach((word,index)=>ctx.fillText(word,192,60+52*index));
  const map=new T.CanvasTexture(plaque);map.colorSpace=T.SRGBColorSpace;
  const inscription=new T.Mesh(new T.PlaneGeometry(.96,.54),new T.MeshStandardMaterial({map,roughness:.83}));
  inscription.position.set(0,.84,.687);statue.add(inscription);
  const shield=new T.Shape();
  shield.moveTo(-.21,.25).lineTo(.21,.25).lineTo(.18,-.10).quadraticCurveTo(.12,-.26,0,-.32)
    .quadraticCurveTo(-.12,-.26,-.18,-.10).closePath();
  const badge=new T.Mesh(new T.ExtrudeGeometry(shield,{depth:.038,bevelSize:.034,bevelThickness:.023,bevelSegments:2}),relief);
  badge.position.set(0,1.48,.69);statue.add(badge);
  block(statue,0,1.77,.742,.42,.072,.077,'#b7a688');
  for(const x of [-.135,0,.135])block(statue,x,1.82,.741,.066,.081,.078,'#c9b798');

  // Cloth is sculpted as a continuous mesh with diagonal folds around the stance.
  const rings=[
    [2.31,.04,.47,.29],[2.43,.04,.50,.29],[2.63,.02,.43,.306],[2.84,-.006,.41,.30],
    [3.03,-.065,.441,.287],[3.23,-.04,.38,.249],[3.46,-.04,.345,.240],
    [3.66,-.02,.342,.223],[3.83,-.06,.407,.238],[4.00,-.05,.43,.220],
    [4.13,-.055,.33,.204],[4.21,-.061,.193,.160],
  ];
  const vertex=[],idx=[],segments=40;
  for(const [y,x,w,d] of rings){
    for(let i=0;i<segments;i++){
      const a=i/segments*Math.PI*2;
      const relief=.024*Math.sin(a*10+y*11.3)+.018*Math.sin(a*6-y*7.2);
      vertex.push(x+Math.sin(a)*(w+relief),y,.055*Math.sin(y*4)+(d+relief)*Math.cos(a));
    }
  }
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<segments;i++){
    const a=j*segments+i,b=j*segments+(i+1)%segments;
    idx.push(a,b,a+segments,b,b+segments,a+segments);
  }
  const gown=new T.BufferGeometry();
  gown.setAttribute('position',new T.Float32BufferAttribute(vertex,3));gown.setIndex(idx);gown.computeVertexNormals();
  const toga=new T.Mesh(gown,marble);toga.castShadow=toga.receiveShadow=true;statue.add(toga);

  function oval(x,y,z,rx,ry,rz,mat=marble,detail=13){
    const mesh=new T.Mesh(new T.SphereGeometry(1,detail,9),mat);
    mesh.scale.set(rx,ry,rz);mesh.position.set(x,y,z);mesh.castShadow=true;statue.add(mesh);
    return mesh;
  }
  function line(points,start,end,mat=marble){
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const geo=new T.TubeGeometry(curve,19,1,8,false);
    const p=geo.attributes.position;
    for(let i=0;i<=19;i++){
      const t=i/19,centre=curve.getPointAt(t),r=T.MathUtils.lerp(start,end,t);
      for(let j=0;j<=8;j++){
        const k=i*9+j;
        p.setXYZ(k,centre.x+(p.getX(k)-centre.x)*r,centre.y+(p.getY(k)-centre.y)*r,centre.z+(p.getZ(k)-centre.z)*r);
      }
    }
    geo.computeVertexNormals();
    const mesh=new T.Mesh(geo,mat);mesh.castShadow=true;statue.add(mesh);
  }
  oval(-.18,2.39,.19,.156,.072,.268);
  oval(.235,2.41,.18,.142,.077,.246);
  oval(-.061,4.21,.016,.122,.16,.11);
  oval(-.067,4.43,.022,.184,.236,.156);
  oval(-.062,4.341,.092,.146,.11,.13);
  oval(-.083,4.407,.179,.056,.073,.064);
  for(const x of [-.147,.007])oval(x,4.483,.153,.045,.025,.02,folds);
  oval(-.251,4.44,.037,.036,.068,.036);
  oval(.111,4.44,.029,.035,.065,.037);
  for(let i=0;i<10;i++){
    const a=i*.628;
    oval(-.066+Math.cos(a)*.143,4.576+.03*Math.sin(i*1.7),.018+Math.sin(a)*.114,.061,.058,.056,folds,8);
  }
  line([[-.345,3.99,.015],[-.65,3.81,.121],[-.825,3.94,.163],[-.975,4.24,.173]],.148,.069);
  oval(-1.02,4.279,.173,.077,.112,.053).rotation.z=.39;
  for(let i=0;i<4;i++)oval(-1.089+i*.034,4.36+i*.010,.184,.021,.063,.029).rotation.z=.32;
  line([[.29,3.98,.02],[.45,3.68,.081],[.36,3.61,.262],[.09,3.63,.351]],.124,.068);
  oval(.017,3.65,.344,.098,.064,.065);
  line([[.40,4.10,.038],[.39,3.73,.283],[.46,3.36,.108],[.37,2.72,.117]],.117,.047,folds);
  line([[-.31,3.85,.226],[.02,3.70,.289],[.31,3.65,.243]],.045,.033,folds);
  line([[.36,3.47,.229],[.14,3.175,.305],[-.16,2.87,.286],[-.38,2.56,.252]],.039,.021,folds);
}

export function buildGlorieta(world,data,site,hall,tools,props){
  const {block,material,stone,facade,terrain,shape}=tools;
  const {island,edge,crossingU,curbAt,sidewalkHeight}=site;
  const granite=stone('#a7a5a0','#888680',5,4,3.2);
  const bands=stone('#bdb5a8','#a0998e',7,7,3.2);
  const grass=stone('#6c813d','#708545',1,1,.95);
  const shade=stone('#54655d','#717267',6,6,3);
  const ground=(ring,mat,offset,profile=terrain.height,holes=[])=>
    terrain.surface(new T.ShapeGeometry(shape([ring,...holes])),mat,offset,profile);
  const midpoint=[-293.9,-195.4];
  const basin=data.route.fountain.slice(0,-1);
  const waterLine=terrain.height(...midpoint);
  const expand=k=>basin.map(p=>p.map((v,i)=>midpoint[i]+(v-midpoint[i])*k));
  const lower=expand(1.13),upper=expand(.93);
  ground(edge,granite,.11);
  ground(island,grass,.136);
  function wall(ring,bottom,top,face,cap,width){
    for(let i=0;i<ring.length;i++){
      const a=ring[i],b=ring[(i+1)%ring.length],span=Math.hypot(a[0]-b[0],a[1]-b[1]);
      const ay=typeof bottom==='function'?bottom(...a):bottom,by=typeof bottom==='function'?bottom(...b):bottom;
      const left=typeof top==='function'?top(...a):top,right=typeof top==='function'?top(...b):top;
      const f=facade(world,a,b,(ay+by)/2);
      const h=(left+right-ay-by)/2;
      const siding=block(f,0,h*.5,0,span+.036,h,width,face);
      const rim=block(f,0,h+.029,0,span+.05,.063,width+.11,cap);
      siding.rotation.z=rim.rotation.z=Math.atan2(right-left,span);
    }
  }
  wall(edge,(x,z)=>terrain.height(x,z)-.014,(x,z)=>terrain.height(x,z)+.137,'#918d83','#b0aaa0',.18);
  wall(lower,waterLine-.57,waterLine+.34,granite,'#b3b0a7',.38);
  wall(upper,waterLine+.09,waterLine+.84,shade,'#a89470',.31);

  const ripples={value:0};
  function water(color){
    const mat=new T.MeshStandardMaterial({color,roughness:.28,metalness:.27});
    mat.onBeforeCompile=shader=>{
      shader.uniforms.waveTime=ripples;
      shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 fountainPoint;')
        .replace('#include <begin_vertex>','#include <begin_vertex>\nfountainPoint = position.xz;');
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 fountainPoint; uniform float waveTime;')
        .replace('#include <color_fragment>','#include <color_fragment>\nfloat rip=sin(fountainPoint.x*14.0+fountainPoint.y*5.0+waveTime*2.7)*sin(fountainPoint.y*18.0-waveTime*2.4); diffuseColor.rgb *= 1.0+rip*0.14;');
    };
    return mat;
  }
  ground(lower,water('#536e6c'),.245,()=>waterLine);
  ground(upper,water('#526b65'),.768,()=>waterLine);
  const spill=facade(world,basin[9],basin[0],waterLine);
  block(spill,0,.535,.068,Math.hypot(basin[9][0]-basin[0][0],basin[9][1]-basin[0][1]),.41,.022,
    new T.MeshStandardMaterial({color:'#899d95',transparent:true,opacity:.43,roughness:.30,depthWrite:false}));

  const jets=[];
  const nozzle=new T.CylinderGeometry(.062,.075,.048,9);
  for(let i=0;i<12;i++){
    const t=i/11,x=T.MathUtils.lerp(-295.6,-284.39,t),z=T.MathUtils.lerp(-192.38,-205.0,t);
    jets.push({x,z,speed:Math.sqrt(19.62*(.50+2.15*Math.pow(t,1.5))),drift:.10+.14*t});
    const mesh=new T.Mesh(nozzle,material('#505850'));
    mesh.position.set(x,waterLine+.777,z);world.add(mesh);
  }
  const each=34,drops=new Float32Array(jets.length*each*3),geometry=new T.BufferGeometry();
  const positions=new T.BufferAttribute(drops,3).setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('position',positions);
  geometry.boundingSphere=new T.Sphere(new T.Vector3(midpoint[0]+5,waterLine+1.9,midpoint[1]-3),15);
  const sprayCanvas=document.createElement('canvas');sprayCanvas.width=sprayCanvas.height=32;
  const ctx=sprayCanvas.getContext('2d'),g=ctx.createRadialGradient(16,16,1,16,16,16);
  g.addColorStop(0,'#fff');g.addColorStop(.33,'#f3ffffbf');g.addColorStop(1,'#e1faff00');ctx.fillStyle=g;ctx.fillRect(0,0,32,32);
  const spray=new T.Points(geometry,new T.PointsMaterial({map:new T.CanvasTexture(sprayCanvas),color:'#e4eeeb',size:.105,transparent:true,opacity:.82,depthWrite:false}));
  world.add(spray);

  function animate(seconds,viewer){
    spray.visible=Math.hypot(viewer.x-midpoint[0],viewer.z-midpoint[1])<77;
    if(!spray.visible)return;
    ripples.value=seconds;
    for(const [i,{x,z,speed,drift}] of jets.entries())for(let j=0;j<each;j++){
      const t=((seconds*.76+j/each+i*.24)%1)*2*speed/9.81, k=(i*each+j)*3;
      drops[k]=x+t*(drift+Math.cos(j*2.4)*.26);
      drops[k+1]=waterLine+.779+speed*t-4.905*t*t;
      drops[k+2]=z+t*(.035+Math.sin(j*3.1+i)*.235);
    }
    positions.needsUpdate=true;
  }

  const shrubGeo=new T.IcosahedronGeometry(1,1),matrix=new T.Object3D();
  const plants=new Map();
  function foliage(x,y,z,sx,sy,sz,color){
    matrix.position.set(x,y,z);matrix.scale.set(sx,sy,sz);matrix.updateMatrix();
    if(!plants.has(color))plants.set(color,[]);
    plants.get(color).push(matrix.matrix.clone());
  }
  const flowerColors=['#dddcc9','#f1e4ce','#a94c3c','#ad593d'];
  for(let i=0;i<island.length;i++){
    const a=island[i],b=island[(i+1)%island.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const n=Math.max(2,Math.round(len/.21));
    for(let j=0;j<n;j++){
      const t=(j+.5)/n,u=T.MathUtils.lerp(a[0],b[0],t),v=T.MathUtils.lerp(a[1],b[1],t);
      const dx=junction[0]-u,dz=junction[1]-v,L=Math.hypot(dx,dz)||1;
      const k=.48+.20*Math.sin((i+2)*(j+1)*5.17);
      const x=u+dx/L*k,z=v+dz/L*k,y=terrain.height(x,z)+.16;
      foliage(x,y,z,.15,.071,.15,'#596b36');
      foliage(x,y+.083,z,.091,.052,.098,flowerColors[(i+Math.floor(j/3))%4]);
      if(i%4===0&&j===0)foliage(x+dx/L*.47,y+.14,z+dz/L*.47,.39,.33,.39,'#4e652e');
    }
  }
  for(const [color,items] of plants){
    const mesh=new T.InstancedMesh(shrubGeo,material(color),items.length);
    items.forEach((value,i)=>mesh.setMatrixAt(i,value));mesh.receiveShadow=true;world.add(mesh);
  }

  const statue=[-282.8,-207.7];
  addStatue(world,statue,terrain.height(...statue)+.126,tools);
  props.push([...statue,.96]);

  const sidewalk=[],curb=[];
  for(let i=0;i<=28;i++){
    const u=-14.2+i*28.4/28,edgeV=curbAt(u);
    sidewalk.push(hall.point(u,4.67));
    curb.push(hall.point(u,edgeV));
  }
  for(let i=1;i<curb.length;i++){
    const a=sidewalk[i-1],b=sidewalk[i],c=curb[i],d=curb[i-1];
    ground([a,b,c,d],bands,.014,sidewalkHeight);
  }
  for(let i=1;i<curb.length;i++){
    const u=-14.2+(i-.5)*28.4/28;
    if(Math.abs(u-crossingU)<1.50)continue;
    const a=curb[i-1],b=curb[i],floor=(terrain.height(...a)+terrain.height(...b))*.5;
    const f=facade(world,a,b,floor);
    const piece=block(f,0,.051,0,Math.hypot(b[0]-a[0],b[1]-a[1])+.015,.13,.18,'#aaa59a');
    piece.rotation.z=Math.atan2(terrain.height(...b)-terrain.height(...a),Math.hypot(b[0]-a[0],b[1]-a[1]));
  }

  const first=curbAt(crossingU)+.18;
  for(const u of [-12.0,12.4]){
    const v=curbAt(u)+.20,f=facade(world,hall.point(u-.22,v),hall.point(u+.22,v),terrain.height(...hall.point(u,v)));
    block(f,0,.002,0,.45,.022,.27,'#494944');
    for(let i=0;i<6;i++)block(f,(i-2.5)*.064,.016,0,.029,.010,.20,'#777870');
  }
  for(let i=0;i<9;i++){
    const v=first+i*.53;
    ground([hall.point(crossingU-1.42,v),hall.point(crossingU+1.42,v),hall.point(crossingU+1.42,v+.28),hall.point(crossingU-1.42,v+.28)],
      material('#e1ddd2'),.020);
  }
  const pad=[hall.point(crossingU-1.32,first-.93),hall.point(crossingU+1.32,first-.93),
    hall.point(crossingU+1.32,first-.19),hall.point(crossingU-1.32,first-.19)];
  ground(pad,stone('#b1916e','#95846e',8,3,1.3),.022,sidewalkHeight);
  return animate;
}

export function buildDriveableCar(world,grade,material,block){
  const p=[-266.63,-193.11],root=new T.Group();
  root.userData.moving=true;
  root.position.set(p[0],grade(...p)+.015,p[1]);root.rotation.y=Math.atan2(9.64,5.85);
  const wheels=[];
  world.add(root);
  const red='#a34538', rubber='#282927', bumper='#373b38';
  function body(rows,color){
    const geometry=new T.BufferGeometry(),vertices=[],triangles=[];
    for(const [z,w,bottom,top] of rows){
      const e=.12;
      for(const [x,y] of [[-w+e,bottom],[-w,bottom+e],[-w,top-e],[-w+e,top],
        [w-e,top],[w,top-e],[w,bottom+e],[w-e,bottom]])vertices.push(x,y,z);
    }
    const last=(rows.length-1)*8;
    for(let j=1;j<7;j++)triangles.push(0,j,j+1,last,last+j+1,last+j);
    for(let row=8;row<=last;row+=8)for(let i=0;i<8;i++){
      const a=row-8+i,b=row-8+(i+1)%8;
      triangles.push(a,a+8,b,b,a+8,b+8);
    }
    geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    geometry.setIndex(triangles);geometry.computeVertexNormals();
    const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({color,metalness:.23,roughness:.43}));
    mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
  }
  body([[-1.81,.76,.53,1.02],[-1.61,.83,.44,1.1],[.58,.83,.46,1.1],[1.57,.79,.49,1.06],[1.76,.72,.58,.98]],red);
  body([[-1.68,.71,1.01,1.56],[-1.49,.73,1.03,1.69],[.45,.72,1.04,1.66],[.82,.75,1.03,1.21]],red);
  const glass=new T.MeshStandardMaterial({color:'#435351',side:T.DoubleSide,roughness:.32,metalness:.25});
  function window(a,b,c,d){
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));g.computeVertexNormals();root.add(new T.Mesh(g,glass));
  }
  for(const q of [-1,1]){
    for(const [a,b,c,d] of [[-1.56,-.56,-.56,-1.47],[-.45,.65,.41,-.45]]){
      window([q*.759,1.12,a],[q*.759,1.12,b],[q*.734,1.56,c],[q*.734,1.56,d]);
    }
    block(root,q*.83,1.325,.49,.20,.105,.15,bumper);
    block(root,q*.827,.93,-.33,.038,.051,.14,bumper);
    block(root,q*.64,.845,-1.819,.23,.14,.035,'#984034');
    for(const z of [-1.12,1.11]){
      const steering=new T.Group(), hub=new T.Group();
      steering.position.set(q*.747,.34,z);
      steering.add(hub);root.add(steering);
      wheels.push({steering,hub,front:z>0});
      const tire=new T.Mesh(new T.CylinderGeometry(.333,.333,.215,16),material(rubber));
      tire.rotation.z=Math.PI/2;tire.castShadow=true;hub.add(tire);
      const rim=new T.Mesh(new T.CylinderGeometry(.163,.163,.025,12),material('#90928a'));
      rim.rotation.z=Math.PI/2;rim.position.x=q*.113;hub.add(rim);
      block(hub,q*.132,0,.082,.019,.046,.048,'#555b54');
    }
    const lamp=new T.Mesh(new T.CylinderGeometry(.122,.122,.085,14),material('#dfd8b8'));
    lamp.rotation.x=Math.PI/2;lamp.position.set(q*.562,.89,1.757);root.add(lamp);
  }
  window([-.65,1.11,.79],[.65,1.11,.79],[.61,1.55,.557],[-.61,1.55,.557]);
  window([.64,1.11,-1.715],[-.64,1.11,-1.715],[-.59,1.49,-1.695],[.59,1.49,-1.695]);
  block(root,0,.88,1.775,.80,.19,.046,bumper);
  for(const y of [.824,.877,.928])block(root,0,y,1.805,.76,.02,.027,'#72756c');
  for(const z of [-1.80,1.77]){
    block(root,0,.598,z,1.65,.13,.18,bumper);
    block(root,0,.698,z+Math.sign(z)*.095,.36,.076,.022,'#d7d1bd');
  }
  return {root,wheels};
}
