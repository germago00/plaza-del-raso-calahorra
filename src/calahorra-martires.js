import * as T from 'three';

export const martiresBuildings={
  '5542926WM8854S':{number:'26',style:'low',wall:'#c0b29b'},
  '5542925WM8854S':{number:'24',style:'look',wall:'#b9aa93'},
  '5542924WM8854S':{number:'22',style:'optica',wall:'#b6a58e'},
  '5540101WM8854S':{number:'17',style:'cajamar',wall:'#b9b3a5'},
  '5540102WM8854S':{number:'15',style:'brick',wall:'#a66e54'},
  '5540103WM8854S':{number:'13',style:'light',wall:'#bdae96'},
  '5542923WM8854S':{number:'20',style:'office',wall:'#b7a990'},
};
export const teatroCrossing=[-237.16,-169.60];
export const firstMartires=[-271.82,-197.61];

const metal='#434039',sill='#c7b9a2',glass='#435455',wood='#69513e';
const signs=new Map();

function sign(f,message,x,y,z,w,h,background,foreground='#e6e3d8'){
  const key=JSON.stringify([message,background,foreground]);
  if(!signs.has(key)){
    const canvas=document.createElement('canvas');
    canvas.width=512;canvas.height=96;
    const c=canvas.getContext('2d');
    c.fillStyle=background;c.fillRect(0,0,512,96);
    c.fillStyle=foreground;c.font='600 43px Arial';c.textAlign='center';c.textBaseline='middle';
    c.fillText(message,256,50,490);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
    signs.set(key,new T.MeshStandardMaterial({map,roughness:.86}));
  }
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),signs.get(key));
  mesh.position.set(x,y,z);f.add(mesh);
}

export function relevantMartiresEdge(ref,a,b){
  const [x,z]=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(ref==='5542923WM8854S')return Math.hypot(x+233,z+180)<12;
  if(ref==='5540103WM8854S')return Math.hypot(x+236,z+166)<13;
  return x>-277&&x<-223&&z>-211&&z<-157;
}

export function drawMartiresFacade(f,width,height,threshold,entry,{block,arch}){
  const B=(x,y,z,w,h,d,m)=>block(f,x,y,z,w,h,d,m);
  const {style,curve=false,returnSide=false}=entry;
  const edgeLength=width;
  const count=style==='low'?2:style==='look'?4:style==='optica'?5:style==='office'?4:style==='cajamar'?6:style==='brick'?3:4;
  const divisions=curve?Math.ceil(edgeLength/3.05):count;
  const xs=Array.from({length:divisions},(_,i)=>((i+.5)/divisions-.5)*width);
  const face=entry.wall,trim=style==='cajamar'?'#d6cec0':'#c5b399';
  const basePaint=style==='low'?'#d4cabe':style==='brick'?'#bcb0a0':'#a9977f';
  B(0,1.53,.036,width,3.04,.10,basePaint);
  if(style==='office'||style==='optica'){
    for(let i=1;i<=5;i++)B(0,i*.53,.089,width,.022,.019,'#8e806b');
  }
  B(0,3.11,.105,width,.13,.29,trim);
  B(0,height-.15,.095,width,.21,.33,trim);
  if(style==='cajamar'&&curve){
    B(0,2.77,.141,width+.017,.425,.127,'#267888');
    if(width>2.3)sign(f,'cajamar',0,2.78,.208,Math.min(width-.11,2.53),.36,'#267888');
    B(0,3.40,.25,width+.021,.18,.52,'#887663');
  }
  if(style==='office'&&!returnSide)sign(f,'Oficinas Municipales',0,5.05,.128,Math.min(width*.80,4.2),.48,'#b7a990','#403a33');

  const portal=xs.length===0?Infinity:style==='cajamar'&&curve?xs[Math.floor(xs.length/2)]:xs[0];
  const bayW=Math.min(3.2,edgeLength/divisions);
  for(const [i,x] of xs.entries()){
    const bottom=threshold(x),w=Math.min(bayW*.82,width*.86),isPortal=x===portal;
    B(x,bottom+.056,.235,w+.15,.11,.44,'#aea191');
    if(isPortal&&style==='look'){
      arch(f,x,bottom+.08,.111,w,2.54,'#856e55');
      B(x,bottom+1.043,.21,w*.74,1.94,.09,'#634934');
      B(x,bottom+1.44,.267,w*.65,1.11,.021,'#39423b');
      for(const q of [-1,0,1])B(x+q*w*.23,bottom+1.46,.296,.043,1.13,.052,wood);
      sign(f,'24',x,bottom+2.68,.176,.40,.22,basePaint,'#51453a');
      continue;
    }
    const display=style==='look'?(i===1?'ANDREA':'LOOK'):
      style==='optica'?(returnSide||i>=3?'Kutxabank':'primera ópticos'):
      style==='cajamar'?(curve?'cajamar':i===1?'SONRISALUD':''):
      '';
    const panel=style==='optica'?(display==='Kutxabank'?'#272824':'#29364f'):
      style==='cajamar'&&curve?'#267888':style==='look'&&display==='ANDREA'?'#554438':'#393835';
    B(x,bottom+1.32,.102,w+.15,2.51,.10,'#7b7162');
    B(x,bottom+1.36,.171,w,2.35,.055,isPortal&&style==='low'?'#5c4d42':glass);
    const muted=style==='cajamar'&&!curve||style==='office'||display==='Kutxabank';
    B(x,bottom+.85,.209,w*.91,1.18,.024,muted?'#71837d':'#3e4945');
    B(x-w*.27,bottom+1.51,.217,w*.32,1.46,.018,muted?'#85948f':'#687570');
    for(const q of [-1,0,1])B(x+q*w*.45,bottom+1.31,.221,.038,2.28,.04,style==='look'?wood:'#908c80');
    if(display&&!(style==='cajamar'&&curve)){
      B(x,bottom+2.60,.155,w+.09,.38,.16,panel);
      sign(f,display,x,bottom+2.59,.243,w,.33,panel);
    }
    if(style==='cajamar'&&curve&&xs.length>=2&&i===xs.length-1){
      B(x-w*.22,bottom+.93,.272,.43,.98,.12,'#858d84');
      B(x-w*.22,bottom+1.10,.34,.29,.26,.02,'#465958');
    }
    if(style==='office'&&i===0)sign(f,'20',x,bottom+2.72,.167,.40,.23,basePaint,'#695845');
    if(style==='brick')B(x,bottom+2.58,.24,w,.19,.25,'#776b57');
  }

  for(let y=4.32,floor=0;y<height-.99;y+=2.79,floor++){
    if(curve&&(style==='cajamar'||style==='low')){
      B(0,y-.96,.24,width+.014,.16,.50,style==='cajamar'?'#8f7a68':trim);
      B(0,y-.17,.469,width+.017,.071,.041,metal);
    }
    for(const x of xs){
      const offset=(x/width)+.5;
      const woodBay=(style==='optica'&&(!returnSide&&(offset<.22||offset>.76)))||(style==='look'&&offset>.33&&offset<.69);
      const paleBay=style==='cajamar'&&!curve&&(offset<.21||offset>.72);
      const depth=woodBay||paleBay ? .38 : .085;
      const wide=Math.min(bayW*(woodBay?.91:.71),width*.91);
      const trimColor=woodBay?'#85705b':paleBay?'#978777':trim;
      const heightWin=style==='brick'?1.66:1.88;
      B(x,y,depth*.53,wide+.18,heightWin+.16,depth+.071,trimColor);
      B(x,y,depth+.067,wide,heightWin,.046,'#4e534e');
      B(x,y+.195,depth+.099,wide-.087,heightWin*.73,.036,woodBay?'#82624a':paleBay?'#b6ad98':'#837263');
      for(let j=0;j<7;j++)B(x,y+.76-j*.143,depth+.12,wide-.103,.019,.016,woodBay?'#71523e':'#746758');
      if(!woodBay)B(x,y,depth+.131,.048,heightWin,.037,paleBay?'#c6c1b4':wood);
      B(x,y-heightWin*.52,depth+.105,wide+.231,.111,.267,trim);
      if(woodBay||paleBay||style==='office')continue;
      if(curve&&style==='cajamar')continue;
      const deck=style==='brick'?.86:style==='optica'?.43:.61;
      const railW=style==='brick'?Math.min(width*.9,bayW*.94):wide+.19;
      B(x,y-.97,.20+deck*.23,railW,.142,deck,style==='brick'?'#96735c':sill);
      const rz=.16+deck*.72;
      B(x,y-.29,rz,railW,.042,.044,metal);
      for(let k=0;k<=8;k++)B(x+(k/8-.5)*railW,y-.595,rz,.018,.58,.021,metal);
      if(style==='look'&&floor===0)B(x,y-.39,rz+.045,railW*.86,.102,.107,'#657252');
    }
  }
  if(style==='brick'){
    B(0,height-.44,.17,width,.18,.44,'#986d54');
    for(let k=0;k<4;k++)B((k-1.5)*width*.22,height-1.53,.018,width*.105,.25,.061,face);
  }
}
