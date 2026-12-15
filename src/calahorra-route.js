import * as T from 'three';
import {teatroCrossing} from './calahorra-martires.js';
import {buildDriveableCar,buildGlorieta} from './calahorra-glorieta.js';
import {curbHeight,streetSection,surfacedIds} from './calahorra-streets.js';

export function addRoute(world, data, roads, blocks, tools, glorieta, hall, inside) {
  const {block, stone, material, facade, arch, shape, terrain, grade} = tools;
  const {mercadal, ids} = data.route;
  const dark = stone('#827e75','#67645d',8,9,2.1);
  const light = stone('#b4aea2','#979184',5,8,2.1);
  const parking = stone('#90867c','#70685e',6,11,2.25);
  const pavers = stone('#a59c8c','#81796a',5,8,2.4);
  const props = [];
  const roundedMeshes = new Map();
  const ball = new T.SphereGeometry(1,10,7);

  function ground(ring,y,mat,profile=terrain.height) {
    terrain.surface(new T.ShapeGeometry(shape([ring])),mat,y,profile);
  }

  function rounded(x,y,z,rx,ry,rz,color) {
    const obj=new T.Mesh(ball,material(color));
    obj.position.set(x,y,z);
    obj.scale.set(rx,ry,rz);
    obj.castShadow=true;
    if(!roundedMeshes.has(obj.material))roundedMeshes.set(obj.material,[]);
    obj.updateMatrix();
    roundedMeshes.get(obj.material).push(obj.matrix);
  }

  function pot(x,z,i) {
    const pottery=new T.Mesh(new T.SphereGeometry(.53,16,10,0,Math.PI*2,.68,2.23),material('#6d6460'));
    const floor=grade(x,z);
    pottery.position.set(x,floor+.49,z);world.add(pottery);
    rounded(x,floor+.79,z,.4,.24,.4,'#556940');
    for(let k=0;k<6;k++){
      const a=k*Math.PI/3;
      rounded(x+Math.cos(a)*.23,floor+.99,z+Math.sin(a)*.23,.09,.062,.09,i%2?'#e7d8c3':'#9f4e62');
    }
    props.push([x,z,.52]);
  }

  function tree(x,z) {
    const floor=grade(x,z);
    ground([[x-.66,z-.66],[x+.66,z-.66],[x+.66,z+.66],[x-.66,z+.66]],.012,material('#655749'),grade);
    block(world,x,floor+1.3,z,.21,2.55,.22,'#776453');
    for(let i=0;i<5;i++){
      const a=i*Math.PI*.4;
      rounded(x+Math.sin(a)*.58,floor+2.8+(i%3)*.31,z+Math.cos(a)*.62,1.08,.96,.96,
        ['#566d43','#5c784a','#6a8150'][i%3]);
    }
    props.push([x,z,.21]);
  }

  function lamp(x,z,dx,dz){
    const y=grade(x,z),g=new T.Group();
    g.position.set(x,y,z);
    g.rotation.y=Math.atan2(-dz,dx);
    world.add(g);
    const metal='#484740';
    block(g,0,.24,0,.22,.48,.22,metal);
    block(g,0,1.88,0,.11,3.55,.11,metal);
    block(g,0,3.32,0,1.08,.09,.08,metal);
    for(const side of [-1,1]){
      const arm=block(g,side*.35,3.30,0,.68,.069,.069,metal);
      arm.rotation.z=side*.19;
      block(g,side*.62,3.45,0,.23,.32,.23,'#dcd3b5');
      block(g,side*.62,3.63,0,.32,.11,.32,metal);
      block(g,side*.62,3.26,0,.17,.07,.17,metal);
    }
    props.push([x,z,.15]);
  }

  function bench(p,dir) {
    const f=facade(world,[p[0]-dir[0],p[1]-dir[1]],[p[0]+dir[0],p[1]+dir[1]],grade(...p));
    for(const x of [-.7,.7]){
      block(f,x,.24,0,.12,.48,.51,'#414544');
      block(f,x,.61,-.22,.075,.68,.08,'#414544');
    }
    for(let i=0;i<5;i++)block(f,0,.48,(i-2)*.10,1.94,.06,.085,'#805740');
    for(let i=0;i<3;i++)block(f,0,.66+i*.095,-.22,1.94,.073,.06,'#805740');
    props.push([...p,.42]);
  }

  function paving(a,b,from,to,mat,y,profile=terrain.height) {
    const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(length<.1)return;
    const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length;
    const point=(p,offset,end)=>[p[0]-dz*offset+dx*end,p[1]+dx*offset+dz*end];
    ground([point(a,from,-.45),point(b,from,.45),point(b,to,.45),point(a,to,-.45)],y,mat,profile);
  }

  const {island}=glorieta;
  ground(mercadal,.025,pavers);
  const start=[-270,-235], end=[-62,-458];
  const length=Math.hypot(end[0]-start[0],end[1]-start[1]);
  const dir=[(end[0]-start[0])/length,(end[1]-start[1])/length];
  function at(along,offset){
    return [start[0]+dir[0]*along-dir[1]*offset,start[1]+dir[1]*along+dir[0]*offset];
  }
  const border=material('#c0b49a');
  for(const side of [-1,1]){
    for(let along=9;along<length-9;along+=3){
      const strip=[at(along,side*3.35),at(along+3.01,side*3.35),
        at(along+3.01,side*3.53),at(along,side*3.53)];
      if(strip.every(([x,z])=>inside(x,z,mercadal)))ground(strip,.041,border);
    }
    for(let along=13;along<length-10;along+=13){
      const p=at(along,side*6.1);
      if(!inside(...p,mercadal)||blocks(...p))continue;
      tree(...p);
      const seat=at(along+3.2,side*5.7);
      if(inside(...seat,mercadal)&&!blocks(...seat))bench(seat,side===1?dir:dir.map(v=>-v));
      const light=at(along+5.9,side*6.2);
      if(along%26===13&&inside(...light,mercadal)&&!blocks(...light))lamp(...light,...dir);
    }
  }
  // Era Alta, at the end of the main promenade.
  const park=[[-68,-472],[-53,-459],[-35,-474],[-32,-492],[-45,-501],[-63,-489]];
  const pond=[-48,-479.5];
  ground(park,.045,material('#78875d'));
  for(const [x,z] of [[-60,-477],[-55,-488],[-42,-490],[-39,-477]]){
    if(!blocks(x,z))tree(x,z);
  }
  const basin=new T.Group();
  basin.position.set(pond[0],grade(...pond),pond[1]);basin.rotation.y=.72;
  world.add(basin);
  const water=new T.Mesh(new T.CircleGeometry(1,32),new T.MeshStandardMaterial({color:'#536c5e',roughness:.28}));
  water.rotation.x=-Math.PI/2;water.scale.set(6.7,3.8,1);water.position.y=.30;basin.add(water);
  for(let i=0;i<32;i++){
    const a=2*Math.PI*i/32;
    const px=6.9*Math.cos(a),pz=4*Math.sin(a);
    const yaw=Math.atan2(-4*Math.cos(a),-6.9*Math.sin(a));
    const width=Math.hypot(6.9*Math.sin(a),4*Math.cos(a))*2*Math.PI/32+.08;
    block(basin,px,.18,pz,width,.94,.33,'#aea089',yaw);
    block(basin,px,.68,pz,width,.12,.42,'#c7b9a2',yaw);
  }
  for(let x=-5.4;x<=5.4;x+=.55)for(let z=-2.7;z<=2.7;z+=.55){
    if((x/6.6)**2+(z/3.6)**2>1)continue;
    props.push([pond[0]+x*Math.cos(.72)+z*Math.sin(.72),pond[1]-x*Math.sin(.72)+z*Math.cos(.72),.42]);
  }
  const stair=facade(world,[-58,-461],[-52,-456],grade(-55,-458.5));
  for(let i=0;i<5;i++){
    const x=stair.position.x+Math.sin(stair.rotation.y)*i*.39;
    const z=stair.position.z+Math.cos(stair.rotation.y)*i*.39;
    block(stair,0,grade(x,z)-stair.position.y+.02,i*.39,7.8,.22,.40,'#b3a78e');
  }
  const animate=buildGlorieta(world,data,glorieta,hall,tools,props);
  const car=buildDriveableCar(world,grade,material,block);

  function markMartires(a,b,index,walkway){
    const len=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/len,tz=(b[1]-a[1])/len;
    const at=(u,v)=>[a[0]+tx*u-tz*v,a[1]+tz*u+tx*v];
    const trim=material('#b8ad96');
    for(const v of [-1.53,1.53])ground([at(0,v-.105),at(len,v-.105),at(len,v+.105),at(0,v+.105)],.014,trim);
    for(let u=3.5;u<len-1;u+=6.2)ground([at(u-.10,-2.91),at(u+.1,-2.91),at(u+.1,2.91),at(u-.1,2.91)],.015,trim);
    const from=index===1?2.45:.20, to=index===3?len-4.9:len-.21;
    const steps=Math.max(0,Math.floor((to-from)/1.56)),rail='#33342e';
    for(const side of [-1,1])for(let n=0;n<steps;n++){
      const u=from+n*(to-from)/steps,d=(to-from)/steps,v=3.25*side,p=at(u,v),q=at(u+d,v);
      const f=facade(world,p,q,(walkway(...p)+walkway(...q))/2+.013);
      const rise=walkway(...q)-walkway(...p);
      for(const y of [.12,.76]){
        const bar=block(f,0,y,0,d,.034,.039,rail);
        bar.rotation.z=Math.atan2(rise,d);
      }
      for(const sign of [-1,1]){
        const bar=block(f,0,.43,0,Math.hypot(d,.58),.025,.023,rail);
        bar.rotation.z=Math.atan2(sign*.58+rise,d);
      }
      block(f,-d/2,.397,0,.05,.79,.055,rail);
      if(n===steps-1)block(f,d/2,.397,0,.05,.79,.055,rail);
      for(let j=0;j<=4;j++)props.push([...at(u+d*j/4,v),.148]);
    }
    if(index===3){
      const cross=teatroCrossing,axis=[tx,tz],normal=[-tz,tx];
      for(let k=-5;k<=5;k++){
        const point=(u,v)=>[cross[0]+u*axis[0]+v*normal[0],cross[1]+u*axis[1]+v*normal[1]];
        const v=k*.48;
        ground([point(-3.1,v-.14),point(-1.37,v-.14),point(-1.37,v+.14),point(-3.1,v+.14)],.026,material('#d9d4c6'));
      }
    }
  }

  for(const s of roads.filter(s=>surfacedIds.has(s.id))){
    let spacing=8, counter=0;
    for(let i=1;i<s.points.length;i++){
      const a=s.points[i-1],b=s.points[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
      if(len<.1)continue;
      const cavas=s.id==='50220099', latter=s.id==='146233005'&&i>=4;
      const {half,north,south,curb,park}=streetSection(s,i);
      {
        const walkway=(x,z)=>terrain.height(x,z)+curbHeight(x,z,curb);
        const earlyMartires=s.id==='4498152'&&i<=3;
        paving(a,b,-half,half,earlyMartires?dark:s.id==='4498152'?pavers:dark,-.006);
        if(earlyMartires)markMartires(a,b,i,walkway);
        paving(a,b,-half-north,-half,light,.006,walkway);
        paving(a,b,half,half+south,light,.006,walkway);
        for(const side of (cavas?[-1,1]:[-1])){
          if(!park)continue;
          const offsets=[side*(half-1.88),side*(half-.13)].sort((a,b)=>a-b);
          paving(a,b,...offsets,parking,.011);
          const edge=side*(half-1.88);
          paving(a,b,edge-.034,edge+.034,material('#b4a893'),.015);
        }
        for(const side of [-1,1])for(let part=0;part<Math.ceil(len/1.85);part++){
          const pieces=Math.ceil(len/1.85),step=len/pieces,along=(part+.5)*step;
          const x=a[0]+(dx*along-dz*half*side)/len,z=a[1]+(dz*along+dx*half*side)/len;
          const rise=curbHeight(x,z,curb);
          const kerb=block(world,x,terrain.height(x,z)+rise*.48,z,step+.009,rise+.039,.154,'#a49b8e',Math.atan2(-dz,dx));
          const delta=walkway(x+dx/len,z+dz/len)-walkway(x-dx/len,z-dz/len);
          kerb.rotateZ(Math.atan2(delta,2));
        }
        while(spacing<len-1){
          const side=latter?1:(counter%2?1:-1);
          const x=a[0]+(dx*spacing-dz*(half+1.3)*side)/len;
          const z=a[1]+(dz*spacing+dx*(half+1.3)*side)/len;
          if(!earlyMartires&&!blocks(x,z)){
            if(counter%3===0)pot(x,z,counter);
            else if(counter%3===1)tree(x,z);
            else bench([x,z],[dx/len,dz/len]);
          }
          if(counter%4===0){
            const sign=-side, distance=half+1.57;
            const lx=a[0]+(dx*spacing-dz*distance*sign)/len;
            const lz=a[1]+(dz*spacing+dx*distance*sign)/len;
            if(!blocks(lx,lz))lamp(lx,lz,dx,dz);
          }
          spacing+=counter++%2?9:13;
        }
        spacing=Math.max(2,spacing-len);
      }
    }
  }

  const crossing=[-143.5,-87.5], line=[.81,.59], across=[-.59,.81];
  for(let i=-5;i<=5;i++){
    const offset=i*.51, p=[crossing[0]+across[0]*offset,crossing[1]+across[1]*offset];
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>
      [p[0]+u*line[0]*1.24+v*across[0]*.15,p[1]+u*line[1]*1.24+v*across[1]*.15]);
    ground(corners,.023,material('#dfd7c6'));
  }
  for(const sign of [-1,1]){
    const x=crossing[0]+across[0]*3.22*sign,z=crossing[1]+across[1]*3.22*sign;
    ground([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>
      [x+u*line[0]*1.24+v*across[0]*.37,z+u*line[1]*1.24+v*across[1]*.37]),.021,material('#ae8862'),grade);
  }

  // The municipal survey places the arches on the north side from Sol to Raso.
  for(const b of data.buildings){
    if(b.landmark)continue;
    for(const [ring] of b.polygons)for(let i=1;i<ring.length;i++){
      const a=ring[i-1],end=ring[i],len=Math.hypot(end[0]-a[0],end[1]-a[1]);
      const x=(a[0]+end[0])/2,z=(a[1]+end[1])/2;
      if(x<-113||x>-36||len<4)continue;
      const roadZ=-65.97+(x+113.15)*.661;
      if(roadZ-z<4||roadZ-z>10||Math.abs((end[1]-a[1])-.66*(end[0]-a[0]))>len*.4)continue;
      const f=a[0]<end[0]?facade(world,a,end,grade(x,z)):facade(world,end,a,grade(x,z));
      const n=Math.max(1,Math.round(len/3));
      for(let j=0;j<n;j++){
        const w=len/n, centre=(j+.5)*w-len/2;
        arch(f,centre,.10,.46,w*.96,3.05,'#b3a28b');
        arch(f,centre,.11,.57,w*.74,2.70,'#4c4540');
        block(f,centre-w*.48,1.29,.57,.23,2.46,.38,'#a69882');
        block(f,centre,2.04,.69,.15,.25,.13,'#c1ab80');
      }
    }
  }
  for(const [mat,matrices] of roundedMeshes){
    const mesh=new T.InstancedMesh(ball,mat,matrices.length);
    matrices.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));
    mesh.castShadow=mesh.receiveShadow=true;
    world.add(mesh);
  }
  return {island,props,animate,car,routeRoads:roads.filter(s=>ids.includes(s.id))};
}
