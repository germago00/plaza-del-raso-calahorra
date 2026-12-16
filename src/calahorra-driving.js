import * as T from 'three';

const {clamp,damp}=T.MathUtils;
const carFootprint=[[-.81,-1.63],[.81,-1.63],[-.81,0],[.81,0],[-.81,1.64],[.81,1.64],[0,1.79],[0,-1.82]];

export function createDriving({car,grade,canDrive,blocks=()=>false}){
  const {root,wheels}=car;
  let driving=false,speed=0,turn=0,alignGround=true;
  let ax=root.position.x,az=root.position.z,heading=root.rotation.y;
  function localPoint(x,z,h,u,v){
    const c=Math.cos(h),s=Math.sin(h);
    return [x+c*u+s*v,z-s*u+c*v];
  }
  function occupied(x,z){
    const u=(x-ax)*Math.cos(heading)-(z-az)*Math.sin(heading);
    const v=(x-ax)*Math.sin(heading)+(z-az)*Math.cos(heading);
    return Math.abs(u)<.91&&Math.abs(v)<1.86;
  }
  function nearby(position){return Math.hypot(ax-position.x,az-position.z)<2.95;}
  function start(){
    driving=true;
    speed=0;
    alignGround=true;
    return heading;
  }
  function pause(){speed=0;}
  function exit(pass){
    if(Math.abs(speed)>.48)return null;
    const offsets=[[-1.42,.23],[1.42,.23],[0,-2.16],[-1.54,-1.40],[1.54,-1.40],[0,2.13]];
    const point=offsets.map(([u,v])=>localPoint(ax,az,heading,u,v)).find(([x,z])=>pass(x,z));
    if(!point)return null;
    driving=false;speed=0;
    return point;
  }
  function update(dt,throttle,steer,brake){
    turn=damp(turn,clamp(-steer,-1,1)*.52,10,dt);
    const push=clamp(throttle,-1,1);
    const opposing=(push<0&&speed>.20)||(push>0&&speed<-.20);
    const acceleration=opposing?11:push<0?3.2:5.4;
    if(brake||Math.abs(push)<.04)speed=damp(speed,0,brake?12:2.1,dt);
    else speed=clamp(speed+push*acceleration*dt,-4.5,18);
    // Keep the car center on the driveable street/shoulder, but let its tyres
    // cross the curb. Solid buildings and props still test the full footprint.
    const legal=(x,z,h)=>{
      if(!canDrive(x,z))return false;
      const c=Math.cos(h),s=Math.sin(h);
      return carFootprint.every(([u,v])=>!blocks(x+c*u+s*v,z-s*u+c*v));
    };
    // Break fast movement into short swept steps. This prevents the footprint
    // jumping across narrow road edges and removes the speed spikes at corners.
    const steps=Math.max(1,Math.ceil(Math.abs(speed*dt)/.24));
    const subDt=dt/steps;
    let distance=0;
    for(let i=0;i<steps;i++){
      const limit=1/(1+Math.abs(speed)*.085);
      const nextYaw=heading+speed*Math.tan(turn*limit)/2.23*subDt;
      const step=speed*subDt;
      const nx=ax+Math.sin((heading+nextYaw)*.5)*step;
      const nz=az+Math.cos((heading+nextYaw)*.5)*step;
      if(!legal(nx,nz,nextYaw)){
        speed=0;
        break;
      }
      ax=nx;az=nz;heading=nextYaw;
      distance+=step;
    }
    const front=grade(...localPoint(ax,az,heading,0,1.11)),rear=grade(...localPoint(ax,az,heading,0,-1.12));
    const left=grade(...localPoint(ax,az,heading,-.72,0)),right=grade(...localPoint(ax,az,heading,.72,0));
    const height=(front+rear+left+right)*.25+.023;
    const pitch=clamp(-Math.atan2(front-rear,2.23),-.16,.16);
    const roll=clamp(Math.atan2(right-left,1.44),-.10,.10);
    root.position.set(ax,alignGround?height:damp(root.position.y,height,18,dt),az);
    root.rotation.set(alignGround?pitch:damp(root.rotation.x,pitch,12,dt),
      heading,alignGround?roll:damp(root.rotation.z,roll,12,dt),'YXZ');
    alignGround=false;
    const steeringLimit=1/(1+Math.abs(speed)*.085);
    for(const {steering,hub,front} of wheels){
      steering.rotation.y=front?turn*steeringLimit:0;
      hub.rotation.x+=distance/.333;
    }
  }
  return {root,nearby,occupied,start,pause,exit,update,
    driving:()=>driving,speed:()=>speed,heading:()=>heading};
}
