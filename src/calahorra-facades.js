const iron='#393833', wood='#644b3c', stoneColor='#c5ad8b', glass='#4e5e65';

function windowBox(f,x,y,z,w,h,trim,block,style='glass'){
  block(f,x,y,z,w+.19,h+.18,.15,trim);
  block(f,x,y,z+.09,w,h,.066,style==='shutter'?'#777166':glass);
  if(style==='shutter'){
    for(let i=1;i<8;i++)block(f,x,y-h/2+i*h/8,z+.13,w,.021,.022,'#625d52');
  }else{
    block(f,x,y,z+.14,.042,h,.043,wood);
    block(f,x,y+.24*h,z+.14,w,.043,.043,wood);
    block(f,x-w*.20,y+.04,z+.127,w*.27,h*.85,.012,'#65757b');
  }
  block(f,x,y-h/2-.05,z+.09,w+.28,.08,.23,trim);
}

function rail(f,x,y,z,w,block,color=iron){
  for(const yy of [y,y+.57])block(f,x,yy,z,w,.049,.043,color);
  for(let i=-Math.floor(w/.28);i<=Math.floor(w/.28);i++){
    block(f,x+i*.125,y+.27,z,.025,.56,.035,color);
  }
  for(const sign of [-1,1])block(f,x+sign*w*.5,y+.57,z-.26,.045,.045,.55,color);
}

function balcony(f,x,y,z,w,block,trim){
  block(f,x,y-.08,z-.22,w+.15,.15,.65,trim);
  rail(f,x,y+.06,z+.095,w,block);
  for(const sign of [-1,1])block(f,x+sign*w*.34,y-.28,z-.25,.12,.26,.42,trim);
}

function cladding(f,width,threshold,block){
  const sections=Math.ceil(width/.92),step=width/sections;
  for(let i=0;i<sections;i++){
    const x=(i+.5)*step-width*.5;
    const trim=block(f,x,threshold(x)+.16,.039,step+.015,.38,.096,'#a2998a');
    trim.rotation.z=Math.atan2(threshold(x+step*.5)-threshold(x-step*.5),step);
  }
}

export function frontage(f,width,height,index,threshold,onRoute,{block,arch}){
  const bays=Math.max(1,Math.floor(width/(onRoute?2.55:2.9))),step=width/bays;
  const trim=['#d3c7b1','#bda485','#ddd0b6','#ab9073'][index%4];
  const shop=onRoute&&width>4&&index%7!==0;
  block(f,0,height-.15,.19,width,.25,.32,index%3===0?trim:'#765c4b');
  block(f,0,height-.42,.08,width,.088,.14,trim);
  cladding(f,width,threshold,block);
  if(shop)block(f,0,Math.max(threshold(0)+2.95,2.7),.12,width,.16,.28,trim);
  for(let i=0;i<bays;i++){
    const x=(i+.5)*step-width/2, bottom=threshold(x);
    if(i===0 || !shop){
      const w=Math.min(1.05,step*.58);
      block(f,x,bottom+.071,.19,w+.2,.14,.41,'#a89c87');
      block(f,x,bottom+1.075,.12,w+.17,2.12,.15,trim);
      block(f,x,bottom+1.06,.22,w,1.98,.067,index%4===0?'#545f50':wood);
      for(const sign of [-1,1])block(f,x+sign*w*.23,bottom+1.06,.27,w*.36,1.72,.042,'#755b48');
      block(f,x+w*.25,bottom+1.02,.30,.057,.044,.052,'#ab9b6e');
    }else{
      const w=Math.min(1.89,step*.78);
      const frame=index%3===0?'#58645f':index%3===1?'#594239':'#726c5e';
      block(f,x,bottom+1.34,.12,w+.22,2.54,.18,trim);
      block(f,x,bottom+1.31,.24,w,2.28,.07,frame);
      block(f,x,bottom+1.28,.29,w-.22,1.88,.04,'#3f504f');
      block(f,x,bottom+1.43,.321,.047,1.83,.046,frame);
      block(f,x,bottom+2.35,.32,w-.18,.20,.08,frame);
      if(index%5===0){
        const awning=block(f,x,bottom+2.58,.50,w+.15,.075,.68,index%2?'#7b554e':'#928474');
        awning.rotation.x=.22;
      }
    }
    for(let y=3.63,floor=0;y<height-1.11;y+=2.8,floor++){
      const useShutter=(index+floor)%5===0;
      const tall=onRoute&&(index%3!==2||i===0);
      windowBox(f,x,y,.13,tall?.86:.98,tall?1.79:1.40,trim,block,useShutter?'shutter':'glass');
      if(tall&&(floor===0||index%2===0))balcony(f,x,y-.87,.66,Math.min(step*.8,1.48),block,trim);
      if(onRoute&&index%8===0&&i===bays-1&&!useShutter){
        block(f,x,y-.49,.47,.86,.21,.24,'#774e3b');
        block(f,x,y-.34,.48,.79,.13,.20,'#566647');
      }
    }
  }
}

function anchor(world,a,b,{facade,grade}){
  const angle=Math.atan2(a[1]-b[1],b[0]-a[0]);
  return facade(world,a,b,grade((a[0]+b[0])/2+Math.sin(angle)*.62,
    (a[1]+b[1])/2+Math.cos(angle)*.62));
}

function baronesa(world,tools){
  const {block,arch,grade}=tools;
  const f=anchor(world,[-85.54,-42.23],[-100.28,-51.56],tools);
  const width=17.4;
  const threshold=x=>grade(f.position.x+Math.cos(f.rotation.y)*x+Math.sin(f.rotation.y)*.45,
    f.position.z-Math.sin(f.rotation.y)*x+Math.cos(f.rotation.y)*.45)-f.position.y;
  cladding(f,width,threshold,block);
  block(f,0,4,.02,width,8,.06,'#c7ab8e');
  block(f,0,8.27,.13,width,.28,.35,'#9b795a');
  const x=-1.85,y=threshold(x);
  arch(f,x,y+.05,.18,3.55,3.27,'#a58a69');
  arch(f,x,y+.10,.275,2.68,2.95,'#4e3e32');
  for(let i=-4;i<=4;i++){
    block(f,x+i*.27,y+1.14,.367,.245,2.06,.047,i%3?'#68513e':'#755943');
    for(let j=0;j<4;j++)block(f,x+i*.27,y+.34+j*.54,.401,.049,.049,.043,iron);
  }
  block(f,x,y+.13,.34,4.0,.22,.57,stoneColor);
  block(f,x,y+3.26,.31,4.72,.22,.50,stoneColor);
  for(const sign of [-1,1]){
    for(const d of [1.71,2.05]){
      const p=x+sign*d;
      block(f,p,y+.53,.31,.32,.96,.35,'#ab8b66');
      block(f,p,y+1.72,.30,.23,1.59,.23,stoneColor);
      block(f,p,y+2.65,.32,.43,.27,.39,'#b39570');
    }
    block(f,x+sign*1.35,y+2.88,.34,.26,.20,.08,'#66594d');
  }
  windowBox(f,x,4.5,.15,1.41,1.7,stoneColor,block);
  balcony(f,x,3.49,.78,3.58,block,stoneColor);
  for(const p of [-6.5,2.35,6.35]){
    block(f,p,threshold(p)+1.08,.14,1.06,2.08,.13,'#6b5445');
    for(const level of [4.24,6.82])windowBox(f,p,level,.11,.95,1.45,'#bc9e7d',block);
  }
}

function cariatides(world,tools){
  const {block,arch,stone}=tools;
  const f=anchor(world,[-221.23,-163.91],[-210.94,-154.8],tools);
  const brick=stone('#a14d37','#9e7561',8,20,2.35), gold='#b8996a';
  block(f,0,5.25,.10,13.7,10.6,.24,brick);
  block(f,0,.37,.247,13.73,.79,.13,'#a39985');
  block(f,0,10.55,.25,13.9,.30,.51,brick);
  block(f,0,4.14,.42,13.9,.32,.96,gold);
  for(const x of [-4.75,-1.6,1.6,4.75]){
    arch(f,x,.10,.26,2.13,3.33,'#c4b8a5');
    for(let i=-1;i<=1;i++)block(f,x+i*.35,2.7+Math.abs(i)*.19,.347,.078,.20,.03,'#464039');
  }
  for(const side of [-1,1]){
    const x=side*4.85;
    for(const y of [5.55,8.45]){
      block(f,x,y,.54,3.00,2.65,.84,'#8e7758');
      block(f,x,y+.18,1.00,2.8,2.31,.087,'#67747a');
      block(f,x,y-1.08,1.06,3.1,.19,.28,gold);
      for(let i=-4;i<=4;i++){
        block(f,x+i*.336,y+.15,1.057,.05,2.28,.054,gold);
        if(i%2===0){
          const l=block(f,x+i*.336,y+.70,1.10,.035,.59,.025,gold);
          l.rotation.z=i%4===0?.52:-.52;
        }
      }
      for(const dy of [-.64,.52,1.13])block(f,x,y+dy,1.063,2.81,.065,.044,gold);
      for(const sh of [-1,1])block(f,x+sh*1.45,y,.95,.16,2.65,.22,gold);
    }
    block(f,x,9.98,.66,3.3,.28,1.16,gold);
    for(const offset of [-1.23,1.23]){
      const p=x+offset;
      block(f,p,3.63,.43,.27,.78,.26,gold);
      block(f,p,3.90,.57,.40,.48,.29,gold);
      block(f,p,3.28,.30,.16,.40,.23,gold);
    }
  }
  for(const x of [-1.45,1.45]){
    for(const y of [5.75,8.57])windowBox(f,x,y,.28,1.04,1.94,gold,block);
    balcony(f,x,7.66,.83,1.74,block,gold);
  }
  rail(f,0,4.32,.93,6.65,block,gold);
}

function pasaje(world,tools){
  const {block,arch,stone}=tools;
  const f=anchor(world,[-182.45,-129.24],[-169.61,-117.9],tools);
  const trim='#c8b69b', brick=stone('#8e5142','#8e6e5f',7,18,2.3);
  block(f,0,5.30,.09,17.1,10.55,.25,brick);
  block(f,0,2.03,.22,17.21,4.02,.26,'#aaa293');
  block(f,0,4.19,.51,17.25,.30,.61,trim);
  block(f,0,10.55,.28,17.56,.25,.65,trim);
  block(f,0,1.81,.44,3.63,3.6,.22,'#363431');
  block(f,0,3.55,.61,4.02,.26,.27,trim);
  block(f,0,6.02,.47,4.95,3.06,.68,trim);
  for(const x of [-1.57,0,1.57])windowBox(f,x,6.03,.83,1.35,2.63,trim,block,'shutter');
  balcony(f,0,7.59,1.11,4.9,block,trim);
  for(const side of [-1,1]){
    const x=side*5.74;
    block(f,x,7.09,.24,3.46,7.1,.38,trim);
    block(f,x,11.06,-.35,3.6,.95,1.5,'#615653');
    arch(f,x,7.49,.51,2.32,2.58,'#6f6354');
    windowBox(f,x,6.4,.51,1.66,1.86,trim,block,'shutter');
    balcony(f,x,5.38,.9,2.38,block,trim);
    arch(f,x,0.12,.38,2.89,3.46,'#74675b');
    arch(f,x,.17,.48,2.54,3.10,'#47443d');
    for(const side2 of [-1,1])block(f,x+side2*1.55,7.29,.53,.26,6.7,.44,trim);
  }
  rail(f,0,10.67,.53,7.1,block,trim);
}

export const historicFronts={
  '5640602WM8854S':{height:8.7,wall:'#c7ab8e',draw:baronesa},
  '5642672WM8854S':{height:10.45,wall:'#a64d37',draw:cariatides},
  '5642667WM8854S':{height:10.3,wall:'#b5a28d',draw:pasaje},
};
