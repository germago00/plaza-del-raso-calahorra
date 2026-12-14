import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const HALL_REF='5442701WM8854S';
const bays=[-5.92,-2.96,0,2.96,5.92];
const sideBays=[-9.62,9.62];
const piers=[-11.60,-7.55,-4.44,-1.48,1.48,4.44,7.55,11.60];
const treads=[{front:1.04,top:.138},{front:.733,top:.276},{front:.426,top:.414}];
const platform=.414, rear=-2.84, half=11.94;

export function makeTownHallSite(data,streetGrade){
  const [a,,,b]=data.route.hall;
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const tx=(b[0]-a[0])/length,tz=(b[1]-a[1])/length;
  const ox=(a[0]+b[0])/2+.445*tx-1.10*tz,oz=(a[1]+b[1])/2+.445*tz+1.10*tx;
  const point=(u,v)=>[ox+u*tx-v*tz,oz+u*tz+v*tx];
  const local=(x,z)=>[(x-ox)*tx+(z-oz)*tz,(z-oz)*tx-(x-ox)*tz];
  const level=streetGrade(...point(0,1.07))+.023;
  const site={
    rear,
    angle:Math.atan2(-tz,tx),point,local,level,
    walkable(x,z){
      const [u,v]=local(x,z);
      return Math.abs(u)<13.7&&v>rear&&v<6.2;
    },
    blocks(x,z){
      const [u,v]=local(x,z),xAbs=Math.abs(u);
      if(v<rear||v>1.09||xAbs>12.05)return false;
      if(v>-.56&&v<.35&&piers.some((p,i)=>Math.abs(p-u)<(i===0||i===7?.49:.31)))return true;
      return xAbs>11.32&&v<-.32&&(v>-0.62||v<-2.37);
    },
    grade(x,z){
      const original=streetGrade(x,z);
      if(Math.abs(x-ox)>18||Math.abs(z-oz)>18)return original;
      const [u,v]=local(x,z),abs=Math.abs(u);
      if(abs>13.7||v<rear||v>5.1)return original;
      if(abs<=half&&v<treads[2].front)return level+platform;
      if(abs<=half){
        const tread=treads.findLast(step=>v<=step.front);
        if(tread)return level+tread.top;
      }
      return original+(level-original)*(1-T.MathUtils.smoothstep(v,1.06,5.1))*
        (1-T.MathUtils.smoothstep(abs,half,13.7));
    },
  };
  return site;
}

function clipRing(ring,limit,site){
  const points=ring.map(p=>site.local(...p)),cut=[];
  for(let i=1;i<points.length;i++){
    const [u0,v0]=points[i-1],[u1,v1]=points[i];
    if(v0<=limit)cut.push(site.point(u0,v0));
    if((v0<limit)!==(v1<limit)){
      const t=(limit-v0)/(v1-v0);
      cut.push(site.point(T.MathUtils.lerp(u0,u1,t),limit));
    }
  }
  if(cut.length)cut.push(cut[0]);
  return cut;
}

function stampedTexture(width,height,draw){
  const canvas=document.createElement('canvas');
  canvas.width=width;canvas.height=height;
  draw(canvas.getContext('2d'));
  const texture=new T.CanvasTexture(canvas);
  texture.colorSpace=T.SRGBColorSpace;
  texture.anisotropy=4;
  return texture;
}

function clockFace(){
  const map=stampedTexture(256,256,ctx=>{
    ctx.fillStyle='#eeeae0';ctx.fillRect(0,0,256,256);
    ctx.strokeStyle='#4b4d44';ctx.lineWidth=6;
    ctx.beginPath();ctx.arc(128,128,119,0,Math.PI*2);ctx.stroke();
    ctx.fillStyle='#343631';ctx.font='22px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
    ['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((label,i)=>{
      const a=i*Math.PI/6;
      ctx.fillText(label,128+91*Math.sin(a),128-91*Math.cos(a));
    });
    ctx.lineCap='round';
    for(const [a,length,weight] of [[-.94,63,8],[.20,82,5]]){
      ctx.strokeStyle='#272b28';ctx.lineWidth=weight;
      ctx.beginPath();ctx.moveTo(128,128);ctx.lineTo(128+Math.sin(a)*length,128-Math.cos(a)*length);ctx.stroke();
    }
  });
  return new T.MeshStandardMaterial({map,roughness:.72});
}

export function buildTownHall(world,building,site,{block,arch,stone,material,terrain,shape,polygon}){
  const hall=new T.Group();
  hall.position.set(site.point(0,0)[0],site.level,site.point(0,0)[1]);
  hall.rotation.y=site.angle;
  world.add(hall);
  const brick=stone('#ae684e','#9a7661',11,30,2.43);
  const redBase=stone('#a67158','#8c7262',9,20,2.2);
  const ashlar=stone('#c4b397','#a6967d',4,7,3.8);
  const paving=stone('#a49584','#82796d',7,8,2.5);
  const cement='#cab79a', cream='#e6dfd0', dark='#332a23', iron='#403c30';
  const base=Math.min(...building.polygons[0][0].map(p=>site.grade(...p)))-.40;
  for(const [outline,...holes] of building.polygons){
    const lower=clipRing(outline,rear,site);
    if(lower.length>3)polygon(world,[lower,...holes],site.level+4.04-base,brick,'#704f42',base);
    polygon(world,[clipRing(outline,-.27,site),...holes],3.64,brick,'#744e3d',site.level+4.04);
  }

  const apron=[site.point(-13.7,1.04),site.point(13.7,1.04),site.point(13.7,5.1),site.point(-13.7,5.1)];
  terrain.surface(new T.ShapeGeometry(shape([apron])),paving,.008,site.grade);
  for(const [u,v] of [[-12.31,-.85],[12.31,-.85]]){
    const approach=[site.point(u-.36,v-2.0),site.point(u+.36,v-2.0),site.point(u+.36,1.05),site.point(u-.36,1.05)];
    terrain.surface(new T.ShapeGeometry(shape([approach])),paving,.014,site.grade);
  }
  block(hall,0,(platform-.78)/2,(rear+.426)/2,half*2,platform+.78,.426-rear,paving);
  for(let i=0;i<2;i++){
    const {front,top}=treads[i],inner=treads[i+1].front;
    block(hall,0,(top-.76)/2,(front+inner)/2,half*2,top+.76,front-inner,redBase);
    block(hall,0,top-.021,front-.021,half*2,.042,.063,cement);
  }
  block(hall,0,platform-.022,.412,half*2,.044,.058,cement);

  function opening(parent,x,z,width,span,spring,top,depth,wall,trim,rotation=0){
    const r=span/2,bottom=.045;
    const s=new T.Shape();
    s.moveTo(-width/2,bottom).lineTo(-r,bottom).lineTo(-r,spring);
    s.absarc(0,spring,r,Math.PI,0,true);
    s.lineTo(r,bottom).lineTo(width/2,bottom).lineTo(width/2,top).lineTo(-width/2,top).closePath();
    const geometry=new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:13});
    const mesh=new T.Mesh(geometry,material(wall));
    const group=new T.Group();
    group.position.set(x,0,z);group.rotation.y=rotation;parent.add(group);
    mesh.position.set(0,0,-depth/2);
    mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);
    const pieces=[];
    for(let i=0;i<13;i++){
      const a=i*Math.PI/13+.012,b=(i+1)*Math.PI/13-.012;
      const p=new T.Shape();
      p.moveTo(Math.cos(a)*r,spring+Math.sin(a)*r);
      for(const [rr,t] of [[r+.235,a],[r+.235,b],[r,b]])p.lineTo(Math.cos(t)*rr,spring+Math.sin(t)*rr);
      p.closePath();
      const voussoir=new T.ExtrudeGeometry(p,{depth:.07,bevelEnabled:false});
      voussoir.translate(0,0,depth/2-.022);
      pieces.push(voussoir);
    }
    const ring=new T.Mesh(mergeGeometries(pieces),material(trim));
    for(const piece of pieces)piece.dispose();
    ring.receiveShadow=true;group.add(ring);
  }
  for(const x of bays)opening(hall,x,0,2.96,2.30,2.37,4.10,.64,ashlar,'#bfaa89');
  for(const x of sideBays)opening(hall,x,-.036,4.5,2.34,2.40,4.15,.72,brick,'#b17b62');
  for(const sign of [-1,1]){
    opening(hall,sign*11.60,-1.55,2.93,1.92,2.23,4.12,.68,brick,'#b17b62',sign*Math.PI/2);
    block(hall,sign*11.61,.39,-2.90,.69,.76,.39,cement);
  }
  for(const [i,x] of piers.entries()){
    const end=i===0||i===7;
    block(hall,x,.40,.01,end?.96:.61,.80,end?1.00:.68,cement);
    if(!end)block(hall,x,3.88,.355,.18,.52,.11,'#aa987a');
  }

  block(hall,0,3.98,-1.60,23.70,.20,2.79,ashlar);
  block(hall,0,5.91,-.233,15.10,3.56,.52,brick);
  block(hall,0,6.76,.039,15.14,.12,.17,'#aa785f');
  block(hall,0,7.56,-.11,15.43,.16,.56,'#77513e');
  for(const x of [...sideBays,...bays]){
    arch(hall,x,.44,rear+.016,1.57,2.72,'#544032');
    block(hall,x,1.60,rear+.103,1.30,2.19,.10,'#372e28');
    for(const dx of [-.32,.32]){
      block(hall,x+dx,1.76,rear+.164,.47,1.33,.034,'#50463b');
      block(hall,x+dx,2.13,rear+.186,.37,.45,.022,'#444443');
    }
    block(hall,x,1.54,rear+.199,.058,.11,.053,'#9b7955');
    block(hall,x+.12,3.61,-1.58,.27,.25,.27,'#ceb88c');
  }

  const signMap=stampedTexture(1024,128,ctx=>{
    ctx.fillStyle='#49382b';ctx.font='68px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText('C A S A   C O N S I S T O R I A L',512,66,1000);
  });
  const letters=new T.Mesh(new T.PlaneGeometry(10.3,.49),new T.MeshStandardMaterial({map:signMap,transparent:true,alphaTest:.16}));
  letters.position.set(0,3.86,.339);hall.add(letters);

  const foliage=new Map();
  const leaf=new T.IcosahedronGeometry(1,1);
  const transform=new T.Object3D();
  function leaves(color,x,y,z,sx,sy,sz){
    if(!foliage.has(color))foliage.set(color,[]);
    transform.position.set(x,y,z);
    transform.scale.set(sx,sy,sz);
    transform.updateMatrix();
    foliage.get(color).push(transform.matrix.clone());
  }
  function planter(x,y,z,w){
    block(hall,x,y,z,w,.16,.28,'#69503a');
    for(let i=0;i<Math.ceil(w/.31);i++){
      const t=(i+.5)/Math.ceil(w/.31)-.5;
      const size=.135+(i%3)*.016;
      leaves(['#647038','#758247','#536637'][i%3],x+t*w,y+.125,z+Math.sin(i*2.9)*.082,size,.123,.155);
    }
  }
  function balcony(x,wide,z,depth){
    block(hall,x,4.19,z-depth/2,wide,.24,depth,cement);
    block(hall,x,4.32,z-depth/2,wide+.09,.07,depth+.065,'#e2cbab');
    for(const y of [4.43,5.145])block(hall,x,y,z-.045,wide,.043,.043,iron);
    const n=Math.ceil(wide/.126);
    for(let i=0;i<=n;i++)block(hall,x+(i/n-.5)*wide,4.79,z-.045,.021,.72,.027,iron);
    for(const side of [-1,1])for(const y of [4.43,5.145])block(hall,x+side*wide/2,y,z-depth*.55,.033,.039,depth,iron);
    for(let i=0;i<Math.floor(wide/1.26);i++){
      const n=Math.floor(wide/1.26);
      planter(x+((i+.5)/n-.5)*wide,5.11,z,wide/n-.14);
    }
  }
  balcony(0,14.95,.78,1.02);
  for(const x of [-7.34,-4.43,4.43,7.34]){
    block(hall,x,4.73,.69,.32,.82,.22,cement);
    block(hall,x,5.14,.69,.47,.12,.31,'#cfb793');
  }
  const basketGeometry=new T.SphereGeometry(.21,9,6,0,Math.PI*2,Math.PI*.51,Math.PI*.43);
  for(const x of [-7.29,-4.44,-1.48,1.48,4.44,7.29]){
    const basket=new T.Mesh(basketGeometry,material('#614a36'));
    basket.position.set(x,1.86,.55);hall.add(basket);
    block(hall,x,2.16,.445,.024,.57,.035,iron);
    block(hall,x,2.44,.45,.028,.031,.31,iron);
    for(let i=0;i<5;i++){
      const a=i*2.399;
      const u=x+.143*Math.cos(a),y=1.87+i*.032,v=.57+.146*Math.sin(a);
      leaves(i%2?'#627841':'#748942',u,y,v,.144,.144,.137);
      leaves(i%2?'#bc7946':'#aa573a',u+.025,y+.112,v+.043,.042,.034,.038);
    }
  }
  for(const x of sideBays)balcony(x,3.55,.61,.90);
  for(const [color,matrices] of foliage){
    const instances=new T.InstancedMesh(leaf,material(color),matrices.length);
    matrices.forEach((matrix,index)=>instances.setMatrixAt(index,matrix));
    instances.receiveShadow=true;hall.add(instances);
  }
  for(const x of [...sideBays,...bays]){
    const wide=x===0?1.54:1.30;
    block(hall,x,5.56,.07,wide+.18,2.13,.21,'#79503a');
    block(hall,x,5.54,.192,wide,1.93,.074,'#674f3e');
    for(let i=0;i<17;i++)block(hall,x,4.64+i*.108,.233,wide-.05,.017,.024,'#806653');
    block(hall,x,4.56,.19,wide+.12,.11,.23,cement);
  }

  const towerClock=clockFace();
  function roof(x,z,y,w,d,rise){
    const ridge=Math.max(0,(w-d)*.5),a=w*.5,b=d*.5;
    const positions=[],uv=[];
    const corners=[[-a,0,b],[a,0,b],[a,0,-b],[-a,0,-b]];
    const ends=[[-ridge,rise,0],[ridge,rise,0]];
    const planes=[[corners[0],corners[1],ends[1],ends[0]],[corners[1],corners[2],ends[1]],
      [corners[2],corners[3],ends[0],ends[1]],[corners[3],corners[0],ends[0]]];
    for(const points of planes){
      const p=new T.Vector3(...points[0]),dir=new T.Vector3(...points[1]).sub(p).normalize();
      const up=new T.Vector3(...points[2]).sub(p);
      up.addScaledVector(dir,-up.dot(dir)).normalize();
      for(let i=1;i<points.length-1;i++)for(const j of [0,i,i+1]){
        const v=new T.Vector3(...points[j]).sub(p);
        positions.push(...points[j]);
        uv.push(v.dot(dir),v.dot(up));
      }
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geometry.computeVertexNormals();
    const mesh=new T.Mesh(geometry,tiles);
    mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;hall.add(mesh);
  }
  const tiles=stone('#9a7354','#624b3e',7,5,1.75);
  roof(0,-2.81,7.71,15.92,6.20,1.12);
  for(const x of sideBays){
    block(hall,x,6.64,-1.93,4.58,5.06,4.22,brick);
    block(hall,x,9.22,-1.93,4.70,.66,4.48,cream);
    block(hall,x,8.85,-1.93,4.63,.19,4.40,'#a66c50');
    roof(x,-1.93,9.57,5.40,5.06,1.36);
    for(const dx of [-1.12,1.12])arch(hall,x+dx,8.16,.237,.45,1.00,'#514f47');
    for(let i=0;i<28;i++){
      const a=i*Math.PI/14;
      const voussoir=block(hall,x+Math.sin(a)*.70,7.39+Math.cos(a)*.70,.243,.124,.197,.12,'#ba8565');
      voussoir.rotation.z=-a;
    }
    const clock=new T.Mesh(new T.CircleGeometry(.60,40),towerClock);
    clock.position.set(x,7.39,.317);hall.add(clock);
    block(hall,x,11.14,-1.93,.059,.84,.061,iron);
    block(hall,x,11.44,-1.93,.39,.047,.061,iron);
  }

  for(const dir of [-1,1]){
    for(const z of [-5.35,-8.22,-11.08,-13.95,-16.82,-19.69,-22.56]){
      const x=dir===1?11.84+(z+5.42)*.035:-12.06+(z+4.77)*.029;
      const y=z===-11.08?1.63:1.55;
      const side=new T.Group();side.position.set(x,0,z);side.rotation.y=dir*Math.PI/2;hall.add(side);
      for(const row of [y,5.51]){
        block(side,0,row,.08,.91,1.76,.14,'#916e53');
        block(side,0,row,.161,.73,1.56,.07,'#4e4236');
        block(side,0,row-.86,.14,1.04,.095,.33,cement);
        block(side,0,row,.209,.041,1.54,.065,'#785d45');
      }
    }
  }

  for(const x of [-1.33,1.33]){
    block(hall,x,6.38,.29,.26,3.55,.39,cement);
    for(const y of [4.61,7.12,7.77])block(hall,x,y,.33,.43,.20,.51,'#ab9070');
  }
  arch(hall,0,6.32,.25,2.47,2.05,'#bda17c');
  arch(hall,0,6.70,.34,1.89,1.76,'#cfb793');
  const shield=new T.Shape();
  shield.moveTo(-.39,.48).lineTo(.39,.48).lineTo(.32,-.13).quadraticCurveTo(.29,-.39,0,-.52)
    .quadraticCurveTo(-.29,-.39,-.32,-.13).closePath();
  const crest=new T.Mesh(new T.ExtrudeGeometry(shield,{depth:.07,bevelSize:.038,bevelThickness:.033,bevelSegments:2}),material('#ab906b'));
  crest.position.set(0,7.43,.515);hall.add(crest);
  for(const [x,colors] of [[-1.25,['#ae2633','#d6ae47','#ae2633']],[0,['#af4144','#ebdfc9','#567140']],[1.25,['#344980','#344980','#344980']]]){
    const flag=new T.Group();
    flag.position.set(x,5.22,.72);flag.rotation.x=.25;hall.add(flag);
    block(flag,0,1.21,0,.043,2.55,.043,'#635541');
    for(const [i,color] of colors.entries())block(flag,.32,1.91-i*.28,.016,.68,.285,.025,color);
  }
}
