import {MathUtils} from 'three';
import {projectSegment} from './calahorra-terrain.js';

const teatro=[-237.16,-169.60];
const cavas=[-148.47,-91.04],sol=[-113.15,-65.97];
export const surfacedIds=new Set(['4498152','146233005','50220099']);

export function streetSection(road,index){
  if(road.id==='50220099')return {half:5.2,north:2.6,south:2.8,curb:0,park:true};
  if(road.id==='146233005'){
    if(index>=4)return {half:3.9,north:2.4,south:3.1,curb:0,park:true};
    const t=(index-1.0)/2;
    return {half:3,north:MathUtils.lerp(3.7,2.9,t),south:MathUtils.lerp(5,3.1,t),curb:.105,park:false};
  }
  return {half:3,north:2.75,south:2.9,curb:.105,park:false};
}

export function curbHeight(x,z,curb){
  if(!curb)return 0;
  let height=curb*MathUtils.smoothstep(Math.hypot(x-cavas[0],z-cavas[1]),5.8,10.8);
  height*=MathUtils.smoothstep(Math.hypot(x-sol[0],z-sol[1]),4.1,8.0);
  height*=MathUtils.smoothstep(Math.hypot(x-teatro[0],z-teatro[1]),4.3,8.0);
  return height;
}

export function makeStreetGrade(roads,terrain){
  const sections=roads.filter(road=>surfacedIds.has(road.id)).flatMap(road=>
    road.points.slice(1).map((b,i)=>({a:road.points[i],b,...streetSection(road,i+1)})));
  return (x,z)=>{
    let raised=0,distance=Infinity;
    for(const segment of sections){
      const p=projectSegment(x,z,segment.a,segment.b);
      const sideWidth=p.side<0?segment.north:segment.south;
      if(p.distance>=distance||p.distance>segment.half+sideWidth+.1)continue;
      distance=p.distance;
      const edge=Math.abs(p.side)-segment.half;
      raised=MathUtils.smoothstep(edge,-.08,.12)*curbHeight(x,z,segment.curb);
    }
    return terrain(x,z)+raised;
  };
}
