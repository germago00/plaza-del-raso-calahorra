import * as T from 'three';

export function addRoute(world, data, roads, blocks, tools) {
  const {block, stone, material, facade, arch, shape, terrain, grade} = tools;
  const {fountain, mercadal, ids} = data.route;
  const dark = stone('#827e75','#67645d',8,9,2.1);
  const light = stone('#bdb5a8','#9c9486',5,9,2.1);
  const pavers = stone('#a59c8c','#81796a',5,8,2.4);
  const red = stone('#a45942','#ac806a',9,20,2.6);
  const cream = '#bc9f74';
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

  function paving(a,b,from,to,mat,y) {
    const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(length<.1)return;
    const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length;
    const point=(p,offset,end)=>[p[0]-dz*offset+dx*end,p[1]+dx*offset+dz*end];
    ground([point(a,from,-.45),point(b,from,.45),point(b,to,.45),point(a,to,-.45)],y,mat);
  }

  const junction=[-292,-199];
  const ring=roads.filter(s=>ids.slice(0,2).includes(s.id)).flatMap(s=>s.points);
  const island=ring.map(p=>junction.map((v,i)=>v+(p[i]-v)*.76));
  ground(island,.13,material('#78945a'));
  ground(ring.map(p=>junction.map((v,i)=>v+(p[i]-v)*.81)),.076,light);
  ground(mercadal,.025,pavers);
  ground([[-318,-212.7],[-298.5,-231.2],[-295.7,-227.7],[-313.6,-209.6]],.043,light);
  for(let i=0;i<14;i++){
    const z=-238-i*4;
    const x=-269+i*3.8;
    if(z<-281)break;
    tree(x,z);
    if(i%3===0)bench([x+2.2,z-1],[.68,-.73]);
  }
  const fountainCentre=[-293.9,-195.4];
  const waterBase=terrain.height(...fountainCentre);
  ground(fountain,.48,new T.MeshStandardMaterial({color:'#557b77', roughness:.25, metalness:.16}),()=>waterBase);
  for(let i=1;i<fountain.length;i++){
    const [a,b]=[fountain[i-1],fountain[i]];
    const f=facade(world,a,b,waterBase);
    block(f,0,.01,0,Math.hypot(a[0]-b[0],a[1]-b[1])+.11,1.12,.30,'#b4a58c');
    block(f,0,.61,0,Math.hypot(a[0]-b[0],a[1]-b[1])+.11,.13,.42,cream);
  }
  const water=new T.MeshPhysicalMaterial({color:'#c7e9e9',transparent:true,opacity:.48,roughness:.17});
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6,x=fountainCentre[0]+Math.cos(a)*3.65,z=fountainCentre[1]+Math.sin(a)*3.7;
    const path=new T.QuadraticBezierCurve3(new T.Vector3(x,waterBase+.47,z),
      new T.Vector3(x-.2,waterBase+2.9+(i%3)*.4,z),new T.Vector3(x-.52,waterBase+.46,z+.42));
    world.add(new T.Mesh(new T.TubeGeometry(path,12,.028,5),water));
  }
  for(let i=0;i<48;i++){
    const a=i*Math.PI/24,x=junction[0]+12.7*Math.cos(a),z=junction[1]+12.15*Math.sin(a);
    const floor=terrain.height(x,z);
    rounded(x,floor+.22,z,.83,.3,.74,'#627e4a');
    for(let k=0;k<3;k++)rounded(x+(k-1)*.3,floor+.46,z+Math.sin(k+i)*.37,.11,.08,.105,i%2?'#bd4f47':'#ece9d6');
  }
  const statue=[-282.8,-207.7];
  const statueBase=terrain.height(...statue);
  block(world,statue[0],statueBase+.46,statue[1],1.6,.92,1.64,'#988d72');
  block(world,statue[0],statueBase+1.35,statue[1],1.1,1.4,1.13,cream);
  block(world,statue[0],statueBase+2.08,statue[1],1.36,.18,1.35,'#ad9d7f');
  rounded(statue[0],statueBase+2.85,statue[1],.38,.75,.32,'#c3b397');
  rounded(statue[0]+.12,statueBase+3.54,statue[1],.18,.21,.17,'#c3b397');
  for(let i=0;i<5;i++)rounded(statue[0]-.27+i*.12,statueBase+2.69,statue[1]+.20,.09,.48,.18,'#b6a78b');

  const hall=facade(world,[-316.89,-213.28],[-299.22,-231.38],grade(-307.3,-221.2));
  const width=25.3;
  block(hall,0,4.25,.04,width,8.5,.36,red);
  block(hall,0,4.75,.34,17.4,.51,.8,cream);
  block(hall,0,4.35,.39,17.4,.30,.67,'#9b7955');
  for(let i=-2;i<=2;i++){
    const x=i*3.18;
    arch(hall,x,.36,.24,3.02,3.62,cream);
    arch(hall,x,.39,.36,2.62,3.04,'#3c2b26');
    block(hall,x,5.95,.265,1.62,2.12,.21,cream);
    block(hall,x,5.93,.40,1.26,1.71,.12,'#69423a');
    block(hall,x,5.02,.52,1.95,.26,.45,'#655b45');
    for(let k=0;k<5;k++)rounded(hall.position.x+Math.cos(hall.rotation.y)*(x+(k-2)*.31)+Math.sin(hall.rotation.y)*.57,
      5.19,hall.position.z-Math.sin(hall.rotation.y)*(x+(k-2)*.31)+Math.cos(hall.rotation.y)*.57,.14,.12,.14,k%2?'#a14643':'#5f743d');
  }
  for(let i=-38;i<=38;i++)block(hall,i*.22,5.12,.63,.036,.71,.04,'#40352a');
  block(hall,0,5.49,.65,17.1,.053,.08,'#40352a');
  block(hall,0,7.23,.40,2.1,2.6,.34,cream);
  for(const sign of [-1,1]){
    const x=sign*10.4;
    block(hall,x,5.35,-1.7,5.1,10.7,4.15,red);
    block(hall,x,10.69,-1.7,5.43,.30,4.57,cream);
    const roof=new T.Mesh(new T.ConeGeometry(3.84,1.65,4),material('#80543d'));
    roof.rotation.y=Math.PI/4;roof.position.set(x,11.62,-1.7);roof.castShadow=true;hall.add(roof);
    const clock=new T.Mesh(new T.CircleGeometry(.54,32),material('#eae4d7'));
    clock.position.set(x,9.1,.394);hall.add(clock);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6,m=block(hall,x+Math.sin(a)*.45,9.1+Math.cos(a)*.45,.405,.027,.077,.022,'#3e3a32');
      m.rotation.z=-a;
    }
    block(hall,x+.12,9.10,.42,.29,.034,.03,'#3e3a32');
    block(hall,x,9.26,.42,.032,.33,.03,'#3e3a32');
    arch(hall,x,5.12,.40,2.1,2.75,'#72463b');
  }
  for(const [i,colors] of [['-1',['#c89838','#b13d3e']],[0,['#f2ce4f','#ad3132']],[1,['#354b86','#d4b351']]]){
    const x=Number(i)*.83;
    block(hall,x,6.45,.80,.045,2.55,.045,'#c8b487');
    block(hall,x+.32,7.12,.8,.67,.68,.04,colors[0]);
    for(const dy of [-.27,.27])block(hall,x+.32,7.12+dy,.828,.67,.14,.024,colors[1]);
  }

  for(const s of roads.filter(s=>ids.includes(s.id))){
    let spacing=8, counter=0;
    for(let i=1;i<s.points.length;i++){
      const a=s.points[i-1],b=s.points[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
      if(len<.1)continue;
      const grande=s.id==='146233005', latter=grande&&i>=4;
      const martires=s.id==='4498152';
      const half=latter?3.9:grande?3:s.width/2;
      if(grande||martires){
        paving(a,b,-half,half,grande?dark:pavers,-.006);
        paving(a,b,-half-3.1,-half,light,latter?.002:.104);
        paving(a,b,half,half+3.1,light,latter?.002:.104);
        paving(a,b,-half-.14,-half,material('#ccc2b0'),latter?.012:.116);
        paving(a,b,half,half+.14,material('#ccc2b0'),latter?.012:.116);
        if(!latter){
          // The curb face meets the road under the two top strips.
          for(const side of [-1,1])for(let part=0;part<Math.ceil(len/2);part++){
            const pieces=Math.ceil(len/2),step=len/pieces,along=(part+.5)*step;
            const x=a[0]+(dx*along-dz*half*side)/len,z=a[1]+(dz*along+dx*half*side)/len;
            const curb=block(world,x,terrain.height(x,z)+.051,z,step+.018,.115,.115,'#a49b8e',Math.atan2(-dz,dx));
            const delta=terrain.height(x+dx/len,z+dz/len)-terrain.height(x-dx/len,z-dz/len);
            curb.rotateZ(Math.atan2(delta,2));
          }
        }
        while(spacing<len-1){
          const side=latter?1:(counter%2?1:-1);
          const x=a[0]+(dx*spacing-dz*(half+1.3)*side)/len;
          const z=a[1]+(dz*spacing+dx*(half+1.3)*side)/len;
          if(!blocks(x,z)){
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
    const offset=i*.56;
    const p=[crossing[0]+across[0]*offset,crossing[1]+across[1]*offset];
    paving([p[0]-line[0],p[1]-line[1]],[p[0]+line[0],p[1]+line[1]],-.15,.15,material('#dfd7c6'),.016);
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
  return {island,props,routeRoads:roads.filter(s=>ids.includes(s.id))};
}
