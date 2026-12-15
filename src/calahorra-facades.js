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

export function frontage(f,width,height,index,threshold,onRoute,{block,arch},style){
  if(style==='historic-garages'&&width>=4.5){
    const trim=['#bca98e','#cbb8a4','#9b9e91'][index%3];
    const bays=Math.max(2,Math.round(width/3.5)),step=width/bays;
    cladding(f,width,threshold,block);
    block(f,0,height-.14,.13,width,.23,.39,'#866c55');
    for(let i=0;i<bays;i++){
      const x=(i+.5)*step-width/2, bottom=threshold(x);
      if(i%3===0){
        const w=Math.min(step*.86,3.8), color=['#594639','#777c78','#695747'][index%3];
        block(f,x,bottom+1.23,.12,w+.16,2.50,.22,trim);
        block(f,x,bottom+1.22,.25,w,2.39,.082,color);
        for(let l=1;l<10;l++)block(f,x+w*(l/10-.5),bottom+1.22,.302,.023,2.36,.018,'#4e4b42');
        block(f,x,bottom+2.32,.32,w,.10,.10,trim);
      }else if(i===1){
        block(f,x,bottom+1.04,.15,.96,2.08,.22,trim);
        block(f,x,bottom+1.04,.29,.80,2.05,.08,wood);
      }else{
        windowBox(f,x,bottom+1.45,.14,Math.min(1.46,step*.56),1.24,trim,block);
        for(let j=-3;j<=3;j++)block(f,x+j*.15,bottom+1.45,.35,.024,1.22,.025,iron);
      }
      for(let y=4.18,floor=0;y<height-.9;y+=2.76,floor++){
        const hasBalcony=(index+i+floor)%4!==0;
        windowBox(f,x,y,.13,.98,hasBalcony?1.66:1.26,trim,block,hasBalcony?'glass':'shutter');
        if(hasBalcony)balcony(f,x,y-.78,.66,Math.min(step*.72,1.55),block,trim);
      }
    }
    return;
  }
  if(style==='apartment')return apartment(f,width,height,threshold,block);
  if(style==='b5-najerilla')return b5Residential(f,width,height,index,threshold,block);
  if(style==='raso-white'||style==='raso-red')return plazaHouse(f,width,height,threshold,block,style);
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
      block(f,x-w*.21,bottom+1.50,.324,w*.35,.87,.012,'#657370');
      block(f,x+w*.17,bottom+.59,.340,w*.26,.48,.022,'#847961');
      if(index%5===0){
        const awning=block(f,x,bottom+2.58,.50,w+.15,.075,.68,index%2?'#7b554e':'#928474');
        awning.rotation.x=.22;
      }
    }
    for(let y=4.25,floor=0;y<height-1.11;y+=2.8,floor++){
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

function b5Residential(f,width,height,index,threshold,block){
  if(width<3.6)return frontage(f,width,height,index,threshold,false,{block,arch},null);
  const palettes=[
    {wall:'#e1d8c6',trim:'#f0e9da',base:'#918779',frame:'#4d514e'},
    {wall:'#d7c8b3',trim:'#e9ddc9',base:'#876f5e',frame:'#51463e'},
    {wall:'#c8c8bd',trim:'#e1dfd5',base:'#777971',frame:'#4b5352'},
    {wall:'#d8c4ad',trim:'#ead7bd',base:'#906f59',frame:'#53443b'}
  ];
  const p=palettes[index%palettes.length], bays=Math.max(1,Math.floor(width/3.45)), step=width/bays;
  block(f,0,height-.18,.12,width,.22,.28,p.trim);
  for(let i=0;i<bays;i++){
    const x=(i+.5)*step-width/2, bottom=threshold(x), w=Math.min(1.12,step*.42);
    block(f,x,bottom+.23,.12,step-.04,.46,.24,p.base);
    if(i===0&&width>7&&index%3!==1){
      const doorW=Math.min(1.32,step*.54);
      block(f,x,bottom+1.12,.17,doorW+.18,2.18,.16,p.trim);
      block(f,x,bottom+1.10,.27,doorW,2.03,.06,'#55483d');
      block(f,x,bottom+1.08,.31,doorW*.78,1.82,.025,index%2?'#5c675e':'#71513d');
      for(let slat=0;slat<6;slat++)block(f,x,bottom+.34+slat*.25,.345,doorW*.76,.025,.02,'#a89170');
      block(f,x+doorW*.34,bottom+1.06,.36,.045,.045,.035,'#c4a36a');
    }else{
      const doorW=Math.min(1.05,step*.52);
      block(f,x,bottom+1.08,.18,doorW+.16,2.12,.15,p.trim);
      block(f,x,bottom+1.07,.28,doorW,1.98,.06,index%2?'#58483b':'#3e4a46');
      block(f,x,bottom+1.06,.32,doorW*.72,1.78,.025,index%3?'#765b42':'#4c6056');
      block(f,x+doorW*.29,bottom+1.02,.35,.04,.05,.035,'#c4a36a');
      if(step>3.9)windowBox(f,x+step*.29,bottom+1.55,.14,Math.min(.78,step*.22),1.08,p.trim,block,index%4===0?'shutter':'glass');
    }
  }
  for(let y=4.18,floor=0;y<height-1.0;y+=2.78,floor++){
    block(f,0,y-.91,.04,width,.10,.19,p.trim);
    for(let i=0;i<bays;i++){
      const x=(i+.5)*step-width/2,bottom=threshold(x),w=Math.min(1.14,step*.47);
      const shutter=(index+floor+i)%4===0;
      windowBox(f,x,bottom+y,.12,w,1.46,p.trim,block,shutter?'shutter':'glass');
      if(floor===0||(floor===1&&(i+index)%2===0)){
        balcony(f,x,bottom+y-.78,.65,Math.min(step*.72,1.62),block,p.base);
      }
    }
  }
  for(const sign of [-1,1])block(f,sign*(width*.5-.09),height*.5,.13,.16,height-.4,.18,p.trim);
  block(f,0,height-.38,.18,width+.12,.18,.38,p.base);
}

function apartment(f,width,height,threshold,block){
  const count=Math.max(2,Math.round(width/3.5)),step=width/count;
  const plaster='#ad8f65',railColor='#444443';
  cladding(f,width,threshold,block);
  block(f,0,height-.15,.16,width,.24,.42,plaster);
  for(let i=0;i<count;i++){
    const x=(i+.5)*step-width/2, bottom=threshold(x), w=step*.84;
    block(f,x,bottom+1.36,.1,w,2.52,.17,'#544f47');
    block(f,x,bottom+1.31,.20,w-.17,2.14,.049,'#404a4b');
    for(const sign of [-1,1])block(f,x+sign*w*.17,bottom+1.35,.24,.04,2.12,.04,'#c4c0ac');
    block(f,x,bottom+2.56,.225,w,.22,.11,railColor);
    block(f,x-step*.5,3.0,.22,.24,.42,.3,plaster);
    for(let y=4.40,floor=0;y<height-1;y+=2.8,floor++){
      const windowWidth=step*.64, roller=(floor+i)%4;
      block(f,x,y,.048,width/count*.78,1.96,.14,plaster);
      windowBox(f,x,y,.14,windowWidth,1.45,'#c7c1af',block);
      if(roller){
        const open=roller===1?.40:roller===2?.69:.96;
        const h=1.36*open;
        block(f,x,y+.66-h*.5,.34,windowWidth-.065,h,.034,roller===3?'#d7d0bc':'#b0a694');
        for(let l=.10;l<h;l+=.115)block(f,x,y+.66-l,.363,windowWidth-.068,.012,.013,'#968e80');
      }
      if(i===0||i===count-1){
        block(f,x,y-.92,.45,step*.93,.13,.78,'#a79a89');
        rail(f,x,y-.82,.83,step*.87,block,railColor);
      }
    }
  }
}

function plazaHouse(f,width,height,threshold,block,style){
  const white=style==='raso-white';
  const baseColor=white?'#ddd7c8':'#a75e4c', trim=white?'#c5bcb0':'#e0cbbb';
  const n=Math.max(1,Math.round(width/(white?2.45:2.55))),step=width/n;
  block(f,0,height*.5,.027,width,height,.085,baseColor);
  cladding(f,width,threshold,block);
  for(const sign of [-1,1])block(f,sign*(width*.5-.13),height*.52,.089,.21,height*.95,.14,trim);
  for(const y of [2.77,height-.23])block(f,0,y,.19,width,.18,.36,trim);
  for(let i=0;i<n;i++){
    const x=(i+.5)*step-width/2, bottom=threshold(x);
    block(f,x,bottom+1.21,.12,step*.85,2.34,.07,trim);
    block(f,x,bottom+1.14,.19,step*.69,2.12,.07,white?'#4c5450':'#78614f');
    if(white)block(f,x,bottom+2.28,.25,step*.74,.21,.15,'#514c40');
    for(let y=4.12,floor=0;y<height-1.15;y+=2.8,floor++){
      const w=Math.min(step*.65,white?1.06:1.55);
      windowBox(f,x,y,.12,w,1.70,trim,block);
      if(white)balcony(f,x,y-.83,.69,Math.min(step*.87,1.83),block,trim);
      else {
        for(const z of [.29,.35])for(const offset of [-.25,.25])block(f,x+w*offset,y,z,.028,1.68,.04,trim);
        for(const v of [-.4,0,.4])block(f,x,y+v,.339,w,.034,.059,trim);
        if(floor===0)balcony(f,x,y-.86,.68,Math.min(step*.9,2.0),block,trim);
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
