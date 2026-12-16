import * as T from 'three';

export function makeTerrain(grid) {
  const {origin:[x0,z0],step:[sx,sz],size:[cols,rows],values,metresAboveSeaLevel:zero}=grid;
  // Separate axis passes remove the visible one-metre steps in the source samples.
  const smooth=(input, axis)=>Float32Array.from(input,(_,i)=>{
    const coord=axis===1?i%cols:Math.floor(i/cols);
    const limit=axis===1?cols:rows;
    const sample=offset=>input[i+axis*(T.MathUtils.clamp(coord+offset,0,limit-1)-coord)];
    return (sample(-2)+4*sample(-1)+6*sample(0)+4*sample(1)+sample(2))/16;
  });
  const samples=smooth(smooth(values,1),cols);
  function height(x,z) {
    const u=T.MathUtils.clamp((x-x0)/sx,0,cols-1),v=T.MathUtils.clamp((z-z0)/sz,0,rows-1);
    const a=Math.min(cols-2,Math.floor(u)),b=Math.min(rows-2,Math.floor(v));
    const s=u-a,t=v-b,i=b*cols+a;
    return T.MathUtils.lerp(T.MathUtils.lerp(samples[i],samples[i+1],s),
      T.MathUtils.lerp(samples[i+cols],samples[i+cols+1],s),t)-zero;
  }
  function base(parent,color,bounds) {
    const [minX,maxX,minZ,maxZ]=bounds||[-470,160,-408,147];
    const width=maxX-minX,depth=maxZ-minZ;
    const spacing=Math.max(9,Math.ceil(Math.max(width,depth)/550));
    const xSteps=Math.ceil(width/spacing),zSteps=Math.ceil(depth/spacing);
    const dx=width/xSteps,dz=depth/zSteps,stepsPerTile=24;
    const material=new T.MeshStandardMaterial({color,roughness:1});
    for(let a=0;a<xSteps;a+=stepsPerTile)for(let b=0;b<zSteps;b+=stepsPerTile){
      const nx=Math.min(stepsPerTile,xSteps-a),nz=Math.min(stepsPerTile,zSteps-b);
      const cx=minX+(a+nx/2)*dx,cz=minZ+(b+nz/2)*dz;
      const geometry=new T.PlaneGeometry(nx*dx,nz*dz,nx,nz);
      geometry.rotateX(-Math.PI/2);
      const positions=geometry.attributes.position;
      for(let i=0;i<positions.count;i++){
        positions.setY(i,height(cx+positions.getX(i),cz+positions.getZ(i))-.15);
      }
      geometry.computeVertexNormals();
      const mesh=new T.Mesh(geometry,material);
      mesh.position.set(cx,0,cz);
      mesh.receiveShadow=true;
      parent.add(mesh);
    }
  }
  const layers=new Map();
  function surface(geometry,mat,offset=0,grade=height) {
    const position=geometry.attributes.position,uv=geometry.attributes.uv;
    const vertex=i=>[position.getX(i),position.getY(i),uv.getX(i),uv.getY(i)];
    const middle=(a,b)=>a.map((v,i)=>(v+b[i])/2);
    function draw(a,b,c) {
      const pairs=[[a,b,c],[b,c,a],[c,a,b]];
      const lengths=pairs.map(([p,q])=>(p[0]-q[0])**2+(p[1]-q[1])**2);
      const maximum=Math.max(...lengths);
      if(maximum>12.25){
        const [p,q,r]=pairs[lengths.indexOf(maximum)],m=middle(p,q);
        draw(p,m,r);draw(m,q,r);
        return;
      }
      const tileX=Math.floor((a[0]+b[0]+c[0])/144),tileZ=Math.floor((a[1]+b[1]+c[1])/144);
      const key=[mat.id,tileX,tileZ].join(':');
      if(!layers.has(key))layers.set(key,{mat,vertices:[],texCoords:[]});
      const {vertices,texCoords}=layers.get(key);
      for(const [x,z,u,v] of [a,c,b]){
        vertices.push(x,grade(x,z)+offset,z);
        texCoords.push(u,v);
      }
    }
    const index=geometry.index, count=index?.count??position.count;
    for(let i=0;i<count;i+=3)draw(...[0,1,2].map(j=>vertex(index?index.getX(i+j):i+j)));
    geometry.dispose();
  }
  function finish(parent){
    for(const {mat,vertices,texCoords} of layers.values()){
      const meshGeometry=new T.BufferGeometry();
      meshGeometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      meshGeometry.setAttribute('uv',new T.Float32BufferAttribute(texCoords,2));
      meshGeometry.computeVertexNormals();
      const mesh=new T.Mesh(meshGeometry,mat);
      mesh.receiveShadow=true;
      parent.add(mesh);
    }
    layers.clear();
  }
  return {height,base,surface,finish,zero};
}

export function projectSegment(x,z,a,b) {
  const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)||1;
  const along=T.MathUtils.clamp(((x-a[0])*dx+(z-a[1])*dz)/(length*length),0,1);
  const px=a[0]+along*dx,pz=a[1]+along*dz;
  return {distance:Math.hypot(x-px,z-pz),side:((z-pz)*dx-(x-px)*dz)/length};
}
