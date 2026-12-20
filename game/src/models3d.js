// Aether Duel — procedural Three.js models for ALL 43 catalogue cards.
// Every card emerges as a real 3D form (no flat art planes): sculpted low-poly bodies
// built from tapered limbs, lathe robes, shaped wings/fins, chained tails/tentacles,
// armour plates, weapons and per-card accessories/colours matching the 2D artwork.
// Shared geometries + materials; animation via named parts (head/arms/wings/tails/cloth).
(function(){
const T = window.THREE;
const geoCache={}, matCache={};
function G(key,make){ return geoCache[key]||(geoCache[key]=make()); }
const sphereG=()=>G('sph',()=>new T.SphereGeometry(1,13,10));
const coneG=()=>G('cone',()=>new T.ConeGeometry(1,1,11));
const cylG=()=>G('cyl',()=>new T.CylinderGeometry(0.72,1,1,11)); // tapered limb segment
const boxG=()=>G('box',()=>new T.BoxGeometry(1,1,1));
const torusG=()=>G('tor',()=>new T.TorusGeometry(1,0.16,8,20));
const discG=()=>G('disc',()=>new T.CylinderGeometry(1,1,0.12,20));
function M(color,opts){
  opts=opts||{}; const key=color+'|'+(opts.rough??0.65)+'|'+(opts.metal??0.05)+'|'+(opts.emissive||0)+'|'+(opts.opacity??1);
  if(!matCache[key]) matCache[key]=new T.MeshStandardMaterial({color,roughness:opts.rough??0.65,metalness:opts.metal??0.05,
    emissive:opts.emissive||0x000000,emissiveIntensity:opts.ei??0.9,transparent:(opts.opacity??1)<1,opacity:opts.opacity??1,
    side:opts.double?T.DoubleSide:T.FrontSide,flatShading:!!opts.flat});
  return matCache[key];
}
const GOLD=()=>M(0xc9973f,{metal:0.75,rough:0.35}), BRONZE=()=>M(0xa8732f,{metal:0.7,rough:0.42}),
 SILVER=()=>M(0xb9c2cc,{metal:0.8,rough:0.3}), IRON=()=>M(0x4a4f58,{metal:0.65,rough:0.5}),
 WOOD=()=>M(0x6b4423,{rough:0.85}), BONE=()=>M(0xe6dcc3,{rough:0.8}), DARK=()=>M(0x23202b,{rough:0.7});
function mesh(parent,geo,mat,x,y,z,sx,sy,sz,rx,ry,rz){
  if(Array.isArray(rx)){ rz=rx[2]; ry=rx[1]; rx=rx[0]; } // many callers pass a rot array (was NaN quaternion)
  const m=new T.Mesh(geo,mat); m.position.set(x||0,y||0,z||0);
  m.scale.set(sx??1,sy??1,sz??1); m.rotation.set(rx||0,ry||0,rz||0);
  m.castShadow=true; parent.add(m); return m;
}
const ell=(p,mat,x,y,z,rx,ry,rz,rot)=>mesh(p,sphereG(),mat,x,y,z,rx,ry,rz,rot&&rot[0],rot&&rot[1],rot&&rot[2]);
const cone=(p,mat,x,y,z,r,h,rot)=>mesh(p,coneG(),mat,x,y,z,r,h,r,rot&&rot[0],rot&&rot[1],rot&&rot[2]);
const V=(x,y,z)=>new T.Vector3(x,y,z);
// tapered limb between two points with joint spheres — no raw cylinders floating
function limb(p,mat,a,b,r){
  const dir=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]), len=dir.length();
  const m=new T.Mesh(cylG(),mat); m.castShadow=true;
  m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);
  m.scale.set(r,len,r);
  m.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());
  p.add(m); ell(p,mat,a[0],a[1],a[2],r*0.95,r*0.95,r*0.95);
  ell(p,mat,b[0],b[1],b[2],r*0.8,r*0.8,r*0.8);
  return m;
}
// chained tapering tail / tentacle / neck / snake; returns segment groups for sway
function chain(p,mat,points,r0,opts){
  opts=opts||{}; const segs=[]; let parent=p, prev=points[0];
  const root=new T.Group(); root.position.set(prev[0],prev[1],prev[2]); p.add(root); parent=root;
  for(let i=1;i<points.length;i++){
    const g=new T.Group(); if(i>1) g.position.set(points[i-1][0]-points[i-2][0],points[i-1][1]-points[i-2][1],points[i-1][2]-points[i-2][2]);
    parent.add(g); segs.push(g);
    const a=[0,0,0], b=[points[i][0]-points[i-1][0],points[i][1]-points[i-1][1],points[i][2]-points[i-1][2]];
    const r=r0*(1-(i-1)/(points.length)*0.55);
    limb(g,mat,a,b,r);
    if(opts.suckers) ell(g,M(0xf2d7c9,{rough:0.9}),b[0]*0.6,b[1]*0.6- r*0.7,b[2]*0.6+r*0.5,r*0.45,r*0.3,r*0.45);
    if(opts.spines) cone(g,opts.spines,b[0]*0.5,b[1]*0.5+r*0.9,b[2]*0.5,r*0.5,r*1.5,[-0.4,0,0]);
    parent=g;
  }
  return {root,segs,end:parent,endLocal:[points[points.length-1][0]-points[points.length-2][0],
    points[points.length-1][1]-points[points.length-2][1],points[points.length-1][2]-points[points.length-2][2]]};
}
// shaped wing / fin / feather membrane (scalloped trailing edge), extends +X
function wingGeo(){
  return G('wing',()=>{
    const s=new T.Shape();
    s.moveTo(0,0); s.quadraticCurveTo(0.55,0.42,1.25,0.5); s.quadraticCurveTo(1.7,0.52,2.0,0.34);
    s.quadraticCurveTo(1.62,0.16,1.66,-0.08); s.quadraticCurveTo(1.3,0.02,1.28,-0.26);
    s.quadraticCurveTo(0.95,-0.08,0.88,-0.34); s.quadraticCurveTo(0.5,-0.14,0.4,-0.36);
    s.quadraticCurveTo(0.12,-0.2,0,0);
    const g=new T.ExtrudeGeometry(s,{depth:0.045,bevelEnabled:true,bevelThickness:0.02,bevelSize:0.02,bevelSegments:1,curveSegments:7});
    return g;
  });
}
function makeWing(p,mat,side,x,y,z,scale,featherMat){
  const g=new T.Group(); g.position.set(x,y,z); g.scale.set(side*scale,scale,scale); p.add(g);
  const w=mesh(g,wingGeo(),mat,0,0,0,1,1,1); w.material=mat;
  // finger struts + feather ridges
  for(let i=0;i<4;i++){
    const a=0.15+i*0.42;
    limb(g,featherMat||mat,[0.05,0.02,0.05],[0.5+i*0.45,0.42-i*0.16,0.05],0.035);
    ell(g,featherMat||mat,0.35+i*0.4,-0.02-i*0.05,0.04,0.34,0.09,0.03,[0,0,-0.5+i*0.12]);
  }
  return g;
}
function cloth(p,mat,x,y,z,w,h,rot){
  const g=new T.Group(); g.position.set(x,y,z); g.rotation.set(rot?rot[0]:0,rot?rot[1]:0,rot?rot[2]:0); p.add(g);
  const geo=G('cloth',()=>{ const g2=new T.PlaneGeometry(1,1,6,8); const pos=g2.attributes.position;
    for(let i=0;i<pos.count;i++){ const px=pos.getX(i),py=pos.getY(i);
      pos.setZ(i,Math.sin(px*5)*0.05*(0.5-py)+Math.sin(py*4)*0.03); pos.setX(i,px*(1.15-py*0.35)); }
    g2.computeVertexNormals(); return g2; });
  const m=mesh(g,geo,M(mat.color.getHex(),{rough:0.9,double:true,opacity:mat.opacity}),0,-h/2,0,w,h,1);
  m.castShadow=true; return g;
}
function robe(p,mat,x,y,z,rTop,rBot,h){
  const pts=[]; const prof=[[0.02,0],[rBot,0.02],[rBot*0.92,h*0.25],[rTop*1.25,h*0.62],[rTop,h*0.92],[rTop*0.8,h]];
  for(const q of prof) pts.push(new T.Vector2(q[0],q[1]));
  const key='robe'+rTop+'_'+rBot+'_'+h;
  const m=mesh(p,G(key,()=>new T.LatheGeometry(pts,16)),mat,x,y,z,1,1,0.86);
  // wavy hem folds
  for(let i=0;i<7;i++){ const a=i/7*Math.PI*2;
    ell(p,mat,x+Math.cos(a)*rBot*0.92,y+0.05,z+Math.sin(a)*rBot*0.8,rBot*0.22,0.09,rBot*0.22); }
  return m;
}
// ---- body part builders ----------------------------------------------------
function humanHead(p,o){
  o=o||{}; const skin=M(o.skin||0xd9a077,{rough:0.6});
  const g=new T.Group(); g.position.set(o.x||0,o.y||0,o.z||0); p.add(g);
  ell(g,skin,0,0,0,0.21,0.26,0.22);                       // skull
  ell(g,skin,0,-0.16,0.05,0.15,0.14,0.16);                // jaw/cheeks
  cone(g,skin,0,-0.03,0.23,0.045,0.13,[Math.PI/2.3,0,0]);// nose
  const eyeM=M(0x1c1410,{rough:0.35});
  const eL=ell(g,eyeM,-0.085,0.03,0.19,0.032,0.04,0.03), eR=ell(g,eyeM,0.085,0.03,0.19,0.032,0.04,0.03);
  ell(g,M(0xffffff,{rough:0.3}),-0.075,0.05,0.215,0.012,0.014,0.01);
  ell(g,M(0xffffff,{rough:0.3}),0.095,0.05,0.215,0.012,0.014,0.01);
  const browM=M(o.hair||0x3a2415,{rough:0.9});
  ell(g,browM,-0.09,0.11,0.2,0.06,0.018,0.03,[0,0,0.15]); ell(g,browM,0.09,0.11,0.2,0.06,0.018,0.03,[0,0,-0.15]);
  ell(g,M(0x9c5a4a,{rough:0.7}),0,-0.17,0.18,0.06,0.02,0.03); // lips
  ell(g,skin,-0.21,-0.02,0,0.045,0.07,0.05); ell(g,skin,0.21,-0.02,0,0.045,0.07,0.05); // ears
  if(o.beard){ const bm=M(o.beard,{rough:0.95});
    cone(g,bm,0,-0.42,0.1,0.2,0.62,[0.25,0,0]);
    ell(g,bm,-0.13,-0.2,0.12,0.09,0.2,0.1); ell(g,bm,0.13,-0.2,0.12,0.09,0.2,0.1);
    ell(g,bm,0,-0.13,0.2,0.13,0.05,0.06); }
  if(o.hairStyle==='long'){ const hm=M(o.hair||0x2c1a10,{rough:0.9});
    ell(g,hm,0,0.1,-0.06,0.24,0.24,0.24);
    const back=cloth(g,hm,0,0.05,-0.2,0.42,0.85,[0.12,0,0]); g.userData.hairCloth=back;
    ell(g,hm,-0.2,-0.25,0.02,0.08,0.34,0.09); ell(g,hm,0.2,-0.25,0.02,0.08,0.34,0.09);
  } else if(o.hairStyle==='ponytail'){ const hm=M(o.hair||0x1e140d,{rough:0.9});
    ell(g,hm,0,0.12,-0.05,0.23,0.2,0.23);
    chain(g,hm,[[0,0.16,-0.2],[0.03,-0.15,-0.34],[-0.02,-0.5,-0.3]],0.07);
  } else if(o.hairStyle==='bun'){ const hm=M(o.hair||0x2c1a10,{rough:0.9});
    ell(g,hm,0,0.12,-0.05,0.23,0.2,0.23); ell(g,hm,0,0.3,-0.14,0.11,0.11,0.11);
  } else if(o.hairStyle!=='bald'&&!o.helmet){ const hm=M(o.hair||0x3a2415,{rough:0.9});
    ell(g,hm,0,0.13,-0.05,0.23,0.19,0.23); ell(g,hm,0,0.2,0.1,0.2,0.1,0.14);
  }
  if(o.helmet){ const hm=o.helmetMat||BRONZE();
    ell(g,hm,0,0.09,-0.02,0.25,0.24,0.25);
    ell(g,hm,-0.2,-0.14,0.05,0.07,0.2,0.16); ell(g,hm,0.2,-0.14,0.05,0.07,0.2,0.16); // cheek guards
    cone(g,hm,0,-0.08,0.24,0.035,0.22,[0.2,0,0]); // nose guard
    if(o.crest){ const cm=M(o.crest,{rough:0.9});
      for(let i=0;i<7;i++){ const a=-0.9+i*0.3;
        ell(g,cm,0,0.3+Math.cos(a)*0.1,Math.sin(a)*0.24,0.035,0.17,0.09,[a*0.7,0,0]); } }
  }
  if(o.laurel){ for(let i=0;i<9;i++){ const a=(i/8-0.5)*2.4;
      ell(g,M(0x5a7d2e,{rough:0.8}),Math.sin(a)*0.22,0.24-Math.abs(a)*0.05,Math.cos(a)*0.2,0.035,0.09,0.02,[0,a,Math.sin(a)*0.6]); } }
  if(o.crown){ const cm=o.crownMat||GOLD();
    mesh(g,discG(),cm,0,0.26,0,0.23,0.5,0.23);
    for(let i=0;i<6;i++){ const a=i/6*Math.PI*2; cone(g,cm,Math.cos(a)*0.2,0.38,Math.sin(a)*0.2,0.045,0.18); } }
  g.userData.eyes=[eL,eR];
  return g;
}
function arm(p,o){ // shoulder group at o.x,o.y; pose angles
  const g=new T.Group(); g.position.set(o.x,o.y,o.z||0); p.add(g);
  const skin=M(o.skin||0xd9a077,{rough:0.6}), sleeve=o.sleeve?M(o.sleeve,{rough:0.85}):skin;
  const side=o.x<0?-1:1, up=o.raise||0;
  const elbow=[side*0.16,-0.34+up*0.42,(o.fwd||0)*0.4], hand=[side*(0.2-(o.inward||0)),-0.62+up*0.95,(o.fwd||0)];
  limb(g,sleeve,[0,0,0],elbow,o.bulk||0.095);
  limb(g,o.bracer?BRONZE():skin,elbow,hand,(o.bulk||0.095)*0.82);
  ell(g,skin,hand[0],hand[1],hand[2],0.075,0.1,0.075); // hand
  for(let i=0;i<3;i++) limb(g,skin,[hand[0]+(i-1)*0.045,hand[1]-0.07,hand[2]+0.02],
    [hand[0]+(i-1)*0.05,hand[1]-0.16,hand[2]+0.05],0.02); // fingers
  if(o.pauldron){ ell(g,o.pauldronMat||BRONZE(),side*0.03,0.05,0,0.19,0.15,0.19);
    ell(g,o.pauldronMat||BRONZE(),side*0.08,-0.06,0,0.17,0.1,0.17); }
  g.userData.hand=hand;
  return g;
}
function legs(p,o){
  o=o||{}; const skin=M(o.skin||0xd9a077,{rough:0.6});
  const mat=o.pants?M(o.pants,{rough:0.85}):skin, boot=o.boots?M(o.boots,{rough:0.8}):skin;
  for(const side of [-1,1]){
    const hip=[side*0.17,o.y||0.95,0], knee=[side*0.21,0.52,(o.stride||0)*side], ank=[side*0.22,0.1,(o.stride||0)*side*1.5];
    limb(p,mat,hip,knee,o.bulk||0.13); limb(p,o.greaves?BRONZE():skin,knee,ank,(o.bulk||0.13)*0.78);
    ell(p,boot,ank[0],0.05,ank[2]+0.09,0.09,0.06,0.17); // foot/boot
  }
}
function torso(p,o){
  o=o||{}; const g=new T.Group(); g.position.set(0,o.y||0.95,0); p.add(g);
  const clothM=M(o.cloth||0x7a4a2b,{rough:0.85}), skin=M(o.skin||0xd9a077,{rough:0.6});
  if(o.robe){ robe(g,clothM,0,-0.95,0,0.34,0.62,1.55); }
  else{
    ell(g,o.bare?skin:clothM,0,0.32,0,0.36*(o.bulk||1),0.42,0.26*(o.bulk||1)); // chest
    ell(g,o.bare?skin:clothM,0,-0.05,0.02,0.3*(o.bulk||1),0.3,0.23*(o.bulk||1)); // abdomen
    if(o.armour){ const am=o.armourMat||BRONZE();
      ell(g,am,0,0.38,0.1,0.38*(o.bulk||1),0.4,0.24);   // cuirass
      ell(g,am,-0.16,0.44,0.3,0.16,0.18,0.08); ell(g,am,0.16,0.44,0.3,0.16,0.18,0.08); // pecs
      for(let i=0;i<3;i++) ell(g,am,0,0.12-i*0.16,0.24-i*0.02,0.3-i*0.03,0.07,0.1); // ab plates
      mesh(g,torusG(),GOLD(),0,0.62,0.12,0.2,0.2,0.2,[0.5,0,0]); // gorget trim
    }
    if(o.sash){ const sm=M(o.sash,{rough:0.85});
      const sash=cloth(g,sm,-0.1,0.62,0.24,0.34,1.15,[0.1,0,0.7]); g.userData.sash=sash; }
    // skirt of leather strips (pteruges) or cloth skirt
    const skM=M(o.skirt||o.cloth||0x5d3a22,{rough:0.9});
    for(let i=0;i<9;i++){ const a=(i/8-0.5)*2.6;
      ell(g,skM,Math.sin(a)*0.33,-0.34,Math.cos(a)*0.26,0.09,0.24,0.04,[0.18,a,0]); }
    mesh(g,torusG(),M(0x4a2f18,{rough:0.8}),0,-0.18,0,0.32,0.32,0.32,[Math.PI/2,0,0]); // belt
    ell(g,GOLD(),0,-0.18,0.3,0.09,0.09,0.05); // buckle
  }
  if(o.cape){ const cp=cloth(g,M(o.cape,{rough:0.9}),0,0.68,-0.26,0.78,1.5,[0.14,0,0]); g.userData.cape=cp; }
  return g;
}
function spear(p,x,y,z,len,mat,rot){
  const g=new T.Group(); g.position.set(x,y,z); g.rotation.set(rot?rot[0]:0,rot?rot[1]:0,rot?rot[2]:0); p.add(g);
  limb(g,WOOD(),[0,-len/2,0],[0,len/2,0],0.035);
  cone(g,mat||SILVER(),0,len/2+0.16,0,0.075,0.36); ell(g,mat||SILVER(),0,len/2+0.1,0,0.03,0.2,0.075);
  return g;
}
function sword(p,x,y,z,mat,rot,glow){
  const g=new T.Group(); g.position.set(x,y,z); g.rotation.set(rot?rot[0]:0,rot?rot[1]:0,rot?rot[2]:0); p.add(g);
  limb(g,M(0x3a2a1a,{rough:0.8}),[0,-0.14,0],[0,0.05,0],0.035);
  ell(g,GOLD(),0,0.07,0,0.16,0.035,0.05);
  const bm=glow?M(glow,{emissive:glow,ei:1.2,rough:0.3}):(mat||SILVER());
  ell(g,bm,0,0.55,0,0.055,0.5,0.018); cone(g,bm,0,1.12,0,0.055,0.2);
  g.children[g.children.length-1].scale.z=0.35;
  return g;
}
function shield(p,x,y,z,r,mat,emblem,rot){
  const g=new T.Group(); g.position.set(x,y,z); g.rotation.set(rot?rot[0]:0,rot?rot[1]:0,rot?rot[2]:0); p.add(g);
  ell(g,mat||BRONZE(),0,0,0,r,r*1.08,r*0.28);
  mesh(g,torusG(),GOLD(),0,0,r*0.16,r*0.92,r*0.98,r*0.92);
  ell(g,GOLD(),0,0,r*0.3,r*0.22,r*0.22,r*0.16);
  if(emblem) ell(g,M(emblem,{rough:0.5,metal:0.3}),0,r*0.35,r*0.26,r*0.3,r*0.3,r*0.1);
  for(let i=0;i<8;i++){ const a=i/8*Math.PI*2;
    ell(g,GOLD(),Math.cos(a)*r*0.8,Math.sin(a)*r*0.86,r*0.2,0.035,0.035,0.035); }
  return g;
}
function bow(p,x,y,z,rot){
  const g=new T.Group(); g.position.set(x,y,z); g.rotation.set(rot?rot[0]:0,rot?rot[1]:0,rot?rot[2]:0); p.add(g);
  const arc=mesh(g,G('bowarc2',()=>new T.TorusGeometry(0.8,0.05,8,26,Math.PI*1.15)),M(0x8a5a2b,{rough:0.8}),0,0,0,1,1,1,[0,0,Math.PI*0.92]);
  limb(g,M(0xf2e8cc,{rough:0.9}),[-0.36,0.72,0],[-0.36,-0.72,0],0.012); // string
  limb(g,WOOD(),[-0.36,0,0],[0.68,0,0],0.022);                          // arrow
  cone(g,SILVER(),0.78,0,0,0.055,0.2,[0,0,-Math.PI/2]);
  ell(g,M(0xff7a3c,{emissive:0xff5a1c,ei:2.0}),0.62,0,0,0.09,0.09,0.09); // fire tip
  cone(g,M(0xffa63c,{emissive:0xff7a1c,ei:1.6}),0.62,0.14,0,0.06,0.24); // flame lick
  return g;
}
function trident(p,x,y,z,len,mat,rot){
  const g=new T.Group(); g.position.set(x,y,z); g.rotation.set(rot?rot[0]:0,rot?rot[1]:0,rot?rot[2]:0); p.add(g);
  limb(g,mat||GOLD(),[0,-len/2,0],[0,len/2,0],0.04);
  for(const dx of [-0.21,0,0.21]){
    limb(g,mat||GOLD(),[0,len/2-0.05,0],[dx,len/2+0.3,0],0.035);
    cone(g,mat||GOLD(),dx,len/2+0.48,0,0.065,0.32);
  }
  ell(g,M(0x3fa7d6,{emissive:0x1c6ea8,ei:0.9}),0,len/2-0.12,0.05,0.07,0.09,0.07);
  return g;
}
function lightningBolt(p,x,y,z,scale,rot){
  const g=new T.Group(); g.position.set(x,y,z); g.rotation.set(rot?rot[0]:0,rot?rot[1]:0,rot?rot[2]:0);
  g.scale.setScalar(scale||1); p.add(g);
  const s=new T.Shape();
  s.moveTo(0.12,0.7); s.lineTo(-0.22,0.05); s.lineTo(0.02,0.05); s.lineTo(-0.14,-0.7);
  s.lineTo(0.3,0.12); s.lineTo(0.05,0.12); s.lineTo(0.3,0.7); s.closePath();
  const geo=G('bolt',()=>new T.ExtrudeGeometry(s,{depth:0.07,bevelEnabled:false}));
  mesh(g,geo,M(0xffd23c,{emissive:0xffa81c,ei:2.0,rough:0.3}),0,0,0,1,1,1);
  ell(g,M(0xffe98a,{emissive:0xffc93c,ei:1.8,opacity:0.35}),0,0,0.05,0.16,0.5,0.06);
  return g;
}
function owl(p,x,y,z,scale,bodyC){
  const g=new T.Group(); g.position.set(x,y,z); g.scale.setScalar(scale||1); p.add(g);
  const bm=M(bodyC||0x8a6a45,{rough:0.9});
  ell(g,bm,0,0,0,0.2,0.27,0.18); ell(g,M(0xe8dcc0,{rough:0.9}),0,-0.05,0.12,0.14,0.19,0.09);
  ell(g,bm,0,0.3,0,0.19,0.17,0.17);
  ell(g,M(0xf5eeda,{rough:0.9}),-0.08,0.32,0.13,0.085,0.095,0.05);
  ell(g,M(0xf5eeda,{rough:0.9}),0.08,0.32,0.13,0.085,0.095,0.05);
  ell(g,M(0x201409,{rough:0.3}),-0.08,0.32,0.18,0.04,0.05,0.03);
  ell(g,M(0x201409,{rough:0.3}),0.08,0.32,0.18,0.04,0.05,0.03);
  cone(g,M(0xe0a52e,{rough:0.6}),0,0.22,0.18,0.04,0.09,[Math.PI/2,0,0]);
  cone(g,bm,-0.13,0.46,0,0.05,0.16,[0,0,0.4]); cone(g,bm,0.13,0.46,0,0.05,0.16,[0,0,-0.4]);
  const wL=makeWing(g,bm,-1,-0.16,0.12,-0.05,0.42,bm), wR=makeWing(g,bm,1,0.16,0.12,-0.05,0.42,bm);
  wL.rotation.z=0.9; wR.rotation.z=-0.9;
  return g;
}
// quadruped / creature helpers
function beastHead(p,o){
  o=o||{}; const g=new T.Group(); g.position.set(o.x||0,o.y||0,o.z||0); p.add(g);
  const mat=o.mat, s=o.scale||1; g.scale.setScalar(s);
  ell(g,mat,0,0,0,0.3,0.3,0.34);                                   // skull
  ell(g,mat,0,-0.08,0.34,0.2,0.17,0.3);                            // snout
  ell(g,o.belly||mat,0,-0.2,0.3,0.16,0.1,0.26);                    // jaw
  ell(g,M(0x2a1a1a,{rough:0.5}),0,-0.02,0.62,0.09,0.07,0.07);      // nose
  const eyeM=o.eyeGlow?M(o.eyeGlow,{emissive:o.eyeGlow,ei:1.8}):M(0x1c1410,{rough:0.3});
  const eL=ell(g,eyeM,-0.17,0.1,0.24,0.05,0.06,0.045), eR=ell(g,eyeM,0.17,0.1,0.24,0.05,0.06,0.045);
  ell(g,mat,-0.18,0.2,0.18,0.1,0.05,0.08,[0,0,0.4]); ell(g,mat,0.18,0.2,0.18,0.1,0.05,0.08,[0,0,-0.4]); // brows
  if(o.ears!=='none'){ cone(g,mat,-0.2,0.34,-0.05,0.1,0.3,[0,0,0.35]); cone(g,mat,0.2,0.34,-0.05,0.1,0.3,[0,0,-0.35]);
    cone(g,M(0xd9a0a0,{rough:0.8}),-0.2,0.32,0,0.05,0.18,[0,0,0.35]); cone(g,M(0xd9a0a0,{rough:0.8}),0.2,0.32,0,0.05,0.18,[0,0,-0.35]); }
  if(o.horns){ const hm=o.hornMat||BONE();
    for(const side of [-1,1]){
      chain(g,hm,[[side*0.24,0.22,-0.05],[side*0.48,0.34,-0.12],[side*0.56,0.6,-0.05]],0.07);
    } }
  if(o.fangs){ for(const dx of [-0.11,0.11]) cone(g,BONE(),dx,-0.24,0.52,0.035,0.17,[Math.PI,0,0]);
    for(const dx of [-0.06,0.06]) cone(g,BONE(),dx,-0.16,0.55,0.025,0.1); }
  if(o.mane){ const mm=M(o.mane,{rough:0.95});
    for(let i=0;i<9;i++){ const a=i/9*Math.PI*2;
      ell(g,mm,Math.cos(a)*0.34,Math.sin(a)*0.34-0.05,-0.16,0.13,0.2,0.1,[0,0,a]); } }
  g.userData.eyes=[eL,eR];
  return g;
}
function quadLegs(p,mat,o){
  o=o||{}; const y=o.y||0.75,len=o.len||0.75,r=o.r||0.13,spread=o.spread||0.3,depth=o.depth||0.55;
  for(const sx of [-1,1]) for(const sz of [-1,1]){
    const hip=[sx*spread,y,sz*depth], knee=[sx*(spread+0.04),y-len*0.55,sz*depth+(sz>0?0.06:-0.1)],
          ank=[sx*(spread+0.02),0.09,sz*depth+(sz>0?0.1:-0.04)];
    limb(p,mat,hip,knee,r); limb(p,mat,knee,ank,r*0.75);
    ell(p,mat,ank[0],0.06,ank[2]+0.08,r*0.95,0.07,r*1.5); // paw/hoof
    if(o.claws) for(let i=-1;i<=1;i++) cone(p,BONE(),ank[0]+i*r*0.6,0.05,ank[2]+0.24,0.03,0.13,[Math.PI/2.2,0,0]);
  }
}
function dragonHead(p,o){
  o=o||{}; const g=new T.Group(); g.position.set(o.x||0,o.y||0,o.z||0); p.add(g);
  const mat=o.mat, belly=o.belly||mat, s=o.scale||1; g.scale.setScalar(s);
  ell(g,mat,0,0,0,0.3,0.28,0.36);
  ell(g,mat,0,-0.05,0.42,0.19,0.16,0.34);                        // long snout
  const jaw=new T.Group(); jaw.position.set(0,-0.14,0.05); g.add(jaw);
  ell(jaw,belly,0,-0.05,0.36,0.15,0.09,0.32);
  for(let i=0;i<5;i++){ cone(g,BONE(),-0.13,-0.2,0.2+i*0.13,0.03,0.13,[Math.PI,0,0]);
    cone(g,BONE(),0.13,-0.2,0.2+i*0.13,0.03,0.13,[Math.PI,0,0]); }
  ell(g,mat,-0.08,0.08,0.72,0.05,0.05,0.06); ell(g,mat,0.08,0.08,0.72,0.05,0.05,0.06); // nostrils
  const eyeM=M(o.eyeGlow||0xffc93c,{emissive:o.eyeGlow||0xff9a1c,ei:1.9});
  const eL=ell(g,eyeM,-0.2,0.12,0.2,0.055,0.07,0.05), eR=ell(g,eyeM,0.2,0.12,0.2,0.055,0.07,0.05);
  ell(g,mat,-0.2,0.24,0.16,0.13,0.06,0.1,[0,0,0.5]); ell(g,mat,0.2,0.24,0.16,0.13,0.06,0.1,[0,0,-0.5]); // brow ridges
  for(const side of [-1,1]){ // swept horns + frill fins
    chain(g,o.hornMat||BONE(),[[side*0.18,0.26,-0.1],[side*0.34,0.44,-0.4],[side*0.3,0.52,-0.72]],0.07);
    const fin=makeWing(g,o.finMat||mat,side,side*0.26,0.05,-0.15,0.4,o.finMat||mat);
    fin.rotation.set(0,side*0.9,side*0.5);
  }
  for(let i=0;i<4;i++) cone(g,o.spineMat||mat,0,0.3-i*0.03,-0.05-i*0.16,0.06,0.24,[-0.5,0,0]);
  g.userData.eyes=[eL,eR]; g.userData.jaw=jaw;
  return g;
}
function birdHead(p,o){
  o=o||{}; const g=new T.Group(); g.position.set(o.x||0,o.y||0,o.z||0); p.add(g);
  const mat=o.mat; g.scale.setScalar(o.scale||1);
  ell(g,mat,0,0,0,0.24,0.26,0.28);
  cone(g,o.beakMat||M(0xe0a52e,{rough:0.5}),0,-0.04,0.42,0.11,0.42,[Math.PI/2.15,0,0]);
  cone(g,o.beakMat||M(0xc98a1e,{rough:0.5}),0,-0.16,0.34,0.08,0.3,[Math.PI/1.9,0,0]);
  const eyeM=M(o.eyeGlow||0x201409,{emissive:o.eyeGlow||0x000000,ei:1.4,rough:0.3});
  const eL=ell(g,eyeM,-0.15,0.08,0.18,0.045,0.055,0.04), eR=ell(g,eyeM,0.15,0.08,0.18,0.045,0.055,0.04);
  ell(g,M(0xffffff,{rough:0.6}),-0.16,0.16,0.16,0.09,0.04,0.07,[0,0,0.4]);
  ell(g,M(0xffffff,{rough:0.6}),0.16,0.16,0.16,0.09,0.04,0.07,[0,0,-0.4]);
  if(o.crest) for(let i=0;i<5;i++){ const a=-0.5+i*0.25;
    ell(g,M(o.crest,{rough:0.85,emissive:o.crestGlow||0x000000,ei:0.7}),Math.sin(a)*0.1,0.34,-0.05-Math.abs(a)*0.08,0.045,0.3,0.09,[a*0.4,0,-a*0.9]); }
  g.userData.eyes=[eL,eR];
  return g;
}

// ---- archetype builders ----------------------------------------------------
// Each returns {group, parts} ; model faces +Z, feet at y=0, ~2.2 units tall (scaled by rarity outside)
function baseParts(){ return {tails:[],cloths:[],wings:[],arms:[],eyes:[]}; }
function humanoid(o){
  const g=new T.Group(), parts=baseParts();
  const body=new T.Group(); g.add(body); parts.body=body;
  if(!o.robe&&!o.tail) legs(body,{skin:o.skin,pants:o.pants,boots:o.boots,greaves:o.greaves,bulk:o.bulk?0.15:0.13,stride:o.stride});
  const tor=torso(body,{y:0.95,cloth:o.cloth,skin:o.skin,armour:o.armour,armourMat:o.armourMat,robe:o.robe,
    sash:o.sash,cape:o.cape,skirt:o.skirt,bare:o.bare,bulk:o.bulk?1.18:1});
  parts.chest=tor; if(tor.userData.cape)parts.cloths.push(tor.userData.cape);
  if(tor.userData.sash)parts.cloths.push(tor.userData.sash);
  const headY=o.robe?2.02:1.98;
  const head=humanHead(body,{x:0,y:headY,z:0,skin:o.skin,hair:o.hair,hairStyle:o.hairStyle,beard:o.beard,
    helmet:o.helmet,helmetMat:o.helmetMat,crest:o.crest,laurel:o.laurel,crown:o.crown,crownMat:o.crownMat});
  parts.head=head; parts.eyes=head.userData.eyes;
  if(head.userData.hairCloth)parts.cloths.push(head.userData.hairCloth);
  const aL=arm(body,{x:-0.42,y:1.62,skin:o.skin,sleeve:o.sleeve,pauldron:o.pauldron,pauldronMat:o.armourMat,
    raise:o.raiseL,fwd:o.fwdL,inward:o.inwardL,bulk:o.bulk?0.12:0.095,bracer:o.greaves});
  const aR=arm(body,{x:0.42,y:1.62,skin:o.skin,sleeve:o.sleeve,pauldron:o.pauldron,pauldronMat:o.armourMat,
    raise:o.raiseR,fwd:o.fwdR,inward:o.inwardR,bulk:o.bulk?0.12:0.095,bracer:o.greaves});
  parts.arms=[aL,aR]; parts.handL=aL.userData.hand; parts.handR=aR.userData.hand;
  if(o.tail){ // mermaid / siren tail instead of legs
    const tm=M(o.tail,{rough:0.45,metal:0.25});
    const t=chain(body,tm,[[0,0.85,0],[0.08,0.5,-0.12],[-0.05,0.22,-0.3],[0.1,0.12,-0.55]],0.24);
    parts.tails.push(t);
    for(let i=0;i<4;i++) ell(body,tm,0,0.72-i*0.17,-0.02-i*0.1,0.27-i*0.04,0.07,0.2); // scale bands
    const fL=makeWing(body,M(o.fin||o.tail,{rough:0.5,double:true,opacity:0.9}),-1,0.08,0.14,-0.55,0.55);
    const fR=makeWing(body,M(o.fin||o.tail,{rough:0.5,double:true,opacity:0.9}),1,0.08,0.14,-0.55,0.55);
    fL.rotation.set(0.4,0.5,2.4); fR.rotation.set(0.4,-0.5,-2.4);
    ell(body,M(0x2e8f86,{rough:0.6}),-0.16,1.32,0.22,0.13,0.11,0.08); // shell top
    ell(body,M(0x2e8f86,{rough:0.6}),0.16,1.32,0.22,0.13,0.11,0.08);
  }
  if(o.wings){ const wm=M(o.wings,{rough:0.8,double:true});
    const wL=makeWing(body,wm,-1,-0.3,1.66,-0.2,o.wingScale||0.95,M(o.wingFeather||o.wings,{rough:0.85,double:true}));
    const wR=makeWing(body,wm,1,0.3,1.66,-0.2,o.wingScale||0.95,M(o.wingFeather||o.wings,{rough:0.85,double:true}));
    wL.rotation.z=0.55; wR.rotation.z=-0.55; parts.wings=[wL,wR]; }
  return {group:g,parts,body};
}
function dragon(o){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const mat=M(o.color,{rough:0.55,metal:0.15}), belly=M(o.belly||0xe8dcc0,{rough:0.7});
  ell(body,mat,0,0.95,-0.1,0.52,0.5,0.85); ell(body,mat,0,1.05,0.45,0.44,0.44,0.5); // ribcage+chest
  for(let i=0;i<5;i++) ell(body,belly,0,0.62,0.55-i*0.3,0.36-i*0.02,0.12,0.16);     // belly plates
  const neck=chain(body,mat,[[0,1.25,0.7],[0,1.7,1.0],[0,2.05,1.15]],0.3,{spines:M(o.spine||o.color,{rough:0.6})});
  parts.tails.push(neck);
  const head=dragonHead(neck.end,{x:neck.endLocal[0],y:neck.endLocal[1]+0.08,z:neck.endLocal[2]+0.12,
    mat,belly,eyeGlow:o.eyeGlow,hornMat:o.hornMat,finMat:M(o.fin||o.color,{rough:0.6,double:true,opacity:0.92}),
    spineMat:M(o.spine||o.color,{rough:0.6}),scale:o.headScale||1});
  parts.head=head; parts.eyes=head.userData.eyes; parts.jaw=head.userData.jaw;
  quadLegs(body,mat,{y:0.8,len:0.8,r:0.17,spread:0.42,depth:0.55,claws:true});
  const tail=chain(body,mat,[[0,0.95,-0.85],[0.15,0.7,-1.5],[-0.1,0.45,-2.1],[0.2,0.55,-2.6]],0.3,
    {spines:M(o.spine||o.color,{rough:0.6})});
  parts.tails.push(tail);
  cone(body,M(o.fin||o.color,{rough:0.6,double:true}),0.2,0.62,-2.75,0.22,0.5,[Math.PI/2.4,0,0]); // tail spade
  for(let i=0;i<6;i++) cone(body,M(o.spine||o.color,{rough:0.6}),0,1.5-Math.abs(i-2)*0.06,0.5-i*0.28,0.09,0.34,[-0.45,0,0]);
  const wm=M(o.wing||o.color,{rough:0.6,double:true,opacity:0.94});
  const wL=makeWing(body,wm,-1,-0.42,1.4,-0.1,1.25,mat), wR=makeWing(body,wm,1,0.42,1.4,-0.1,1.25,mat);
  wL.rotation.set(-0.25,0.35,0.75); wR.rotation.set(-0.25,-0.35,-0.75);
  parts.wings=[wL,wR]; parts.chest=body;
  if(o.iceCrystals) for(let i=0;i<7;i++){ const a=i*1.7;
    cone(body,M(0xbfeaff,{emissive:0x5fb8e8,ei:0.8,rough:0.25,opacity:0.92}),
      Math.sin(a)*0.4,1.45+((i*37)%3)*0.12,0.4-i*0.22,0.09,0.42,[Math.sin(a)*0.5,0,Math.cos(a)*0.4]); }
  return {group:g,parts,body};
}
function bird(o){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const mat=M(o.color,{rough:0.8,emissive:o.glow||0x000000,ei:0.55}), belly=M(o.belly||0xf2e3c2,{rough:0.85});
  ell(body,mat,0,1.0,0,0.42,0.52,0.62); ell(body,belly,0,0.92,0.3,0.3,0.4,0.36);
  for(let i=0;i<4;i++) ell(body,mat,0,1.28-i*0.2,0.42-i*0.05,0.3-i*0.04,0.09,0.2,[0.5,0,0]); // chest feathers
  const head=birdHead(body,{x:0,y:1.72,z:0.42,mat,beakMat:o.beakMat,crest:o.crest,crestGlow:o.glow,eyeGlow:o.eyeGlow,scale:o.headScale||1});
  parts.head=head; parts.eyes=head.userData.eyes;
  const wm=M(o.wing||o.color,{rough:0.8,double:true,emissive:o.glow||0x000000,ei:0.4});
  const wL=makeWing(body,wm,-1,-0.36,1.32,-0.05,1.2,M(o.feather||o.wing||o.color,{rough:0.85,double:true}));
  const wR=makeWing(body,wm,1,0.36,1.32,-0.05,1.2,M(o.feather||o.wing||o.color,{rough:0.85,double:true}));
  wL.rotation.set(-0.2,0.3,0.85); wR.rotation.set(-0.2,-0.3,-0.85); parts.wings=[wL,wR];
  // long tail feathers
  for(let i=-2;i<=2;i++){
    const t=chain(body,M(o.tail||o.color,{rough:0.8,emissive:o.glow||0x000000,ei:0.5}),
      [[i*0.12,0.72,-0.5],[i*0.2,0.4,-1.15],[i*0.26,0.22,-1.8]],0.07);
    parts.tails.push(t);
    ell(body,M(o.tailTip||o.tail||o.color,{rough:0.7,emissive:o.glow||0x000000,ei:0.9}),i*0.26,0.2,-1.9,0.09,0.16,0.05,[0.7,0,i*0.2]);
  }
  for(const side of [-1,1]){ limb(body,M(0xd9a03c,{rough:0.7}),[side*0.18,0.55,0.15],[side*0.2,0.12,0.2],0.06);
    for(let i=-1;i<=1;i++) cone(body,M(0x3a2c1c,{rough:0.6}),side*0.2+i*0.09,0.06,0.38,0.035,0.2,[Math.PI/2.2,0,i*0.4]); }
  parts.chest=body;
  return {group:g,parts,body};
}
function quadruped(o){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const mat=M(o.color,{rough:0.8}), belly=M(o.belly||o.color,{rough:0.85});
  ell(body,mat,0,0.92,-0.05,0.46,0.46,0.78); ell(body,mat,0,1.0,0.5,0.42,0.44,0.42);
  ell(body,belly,0,0.68,0.05,0.38,0.3,0.66);
  if(o.saddle) ell(body,M(o.saddle,{rough:0.8}),0,1.36,-0.05,0.4,0.12,0.45);
  const head=beastHead(body,{x:0,y:o.headY||1.32,z:0.95,mat,belly,eyeGlow:o.eyeGlow,horns:o.horns,
    hornMat:o.hornMat,fangs:o.fangs,mane:o.mane,ears:o.ears,scale:o.headScale||1});
  parts.head=head; parts.eyes=head.userData.eyes;
  quadLegs(body,mat,{y:0.78,len:0.78,r:o.legR||0.14,spread:0.34,depth:0.52,claws:o.claws});
  const tail=chain(body,M(o.tailColor||o.color,{rough:0.85}),
    [[0,1.05,-0.78],[0.12,0.75,-1.25],[-0.05,0.45,-1.6]],o.tailR||0.09);
  parts.tails.push(tail);
  if(o.tailTuft) ell(body,M(o.tailTuft,{rough:0.95}),-0.05,0.38,-1.66,0.13,0.2,0.13);
  if(o.wings){ const wm=M(o.wings,{rough:0.8,double:true});
    const wL=makeWing(body,wm,-1,-0.4,1.32,0.15,1.15,M(o.wingFeather||o.wings,{rough:0.85,double:true}));
    const wR=makeWing(body,wm,1,0.4,1.32,0.15,1.15,M(o.wingFeather||o.wings,{rough:0.85,double:true}));
    wL.rotation.set(-0.2,0.3,0.8); wR.rotation.set(-0.2,-0.3,-0.8); parts.wings=[wL,wR]; }
  parts.chest=body;
  return {group:g,parts,body};
}
function horse(o){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const mat=M(o.color,{rough:0.65}), mane=M(o.mane||0x4a3421,{rough:0.95});
  ell(body,mat,0,1.05,-0.1,0.44,0.46,0.82); ell(body,mat,0,1.14,0.5,0.4,0.44,0.42);
  const neck=chain(body,mat,[[0,1.3,0.65],[0,1.75,0.95],[0,2.02,1.12]],0.27);
  parts.tails.push(neck);
  for(let i=0;i<6;i++) ell(body,mane,0,1.45+i*0.13,0.62+i*0.1,0.07,0.22,0.16,[0.6,0,0]); // mane
  const head=new T.Group(); head.position.set(0,2.12,1.2); body.add(head); parts.head=head;
  ell(head,mat,0,0,0,0.24,0.3,0.34); ell(head,mat,0,-0.16,0.36,0.16,0.18,0.34); // long face+muzzle
  ell(head,M(0x8a6a55,{rough:0.7}),0,-0.22,0.66,0.13,0.12,0.12);
  ell(head,M(0x2a1a1a,{rough:0.5}),-0.07,-0.18,0.76,0.04,0.04,0.04);
  ell(head,M(0x2a1a1a,{rough:0.5}),0.07,-0.18,0.76,0.04,0.04,0.04);
  const eL=ell(head,M(0x1c1410,{rough:0.3}),-0.19,0.1,0.16,0.045,0.055,0.04);
  const eR=ell(head,M(0x1c1410,{rough:0.3}),0.19,0.1,0.16,0.045,0.055,0.04);
  parts.eyes=[eL,eR];
  cone(head,mat,-0.14,0.38,-0.08,0.07,0.26,[0,0,0.3]); cone(head,mat,0.14,0.38,-0.08,0.07,0.26,[0,0,-0.3]);
  ell(head,mane,0,0.3,0.08,0.12,0.16,0.2);
  if(o.horn) cone(head,M(0xf5eeda,{emissive:0xffe9a8,ei:0.6,rough:0.35}),0,0.34,0.3,0.055,0.5,[0.7,0,0]);
  if(o.fishTail){
    const tm=M(o.tailColor||0x2e8f86,{rough:0.45,metal:0.25});
    const t=chain(body,tm,[[0,1.0,-0.85],[0.15,0.7,-1.5],[-0.1,0.4,-2.0],[0.25,0.5,-2.45]],0.3);
    parts.tails.push(t);
    const fL=makeWing(body,M(o.fin||0x7fd4c9,{double:true,opacity:0.9,rough:0.5}),-1,0.25,0.5,-2.45,0.6);
    const fR=makeWing(body,M(o.fin||0x7fd4c9,{double:true,opacity:0.9,rough:0.5}),1,0.25,0.5,-2.45,0.6);
    fL.rotation.set(0.3,0.6,2.5); fR.rotation.set(0.3,-0.6,-2.5);
    for(let i=0;i<4;i++) ell(body,tm,0,1.32-i*0.05,0.3-i*0.35,0.05,0.2,0.14,[0.5,0,0]); // dorsal fin
    quadLegs(body,mat,{y:0.85,len:0.85,r:0.13,spread:0.32,depth:0.45});
    // hide rear legs illusion: front legs only look odd; keep 4 (hippocampus art varies) — front pair webbed
  } else {
    quadLegs(body,mat,{y:0.9,len:0.9,r:0.13,spread:0.32,depth:0.55});
    const tail=chain(body,mane,[[0,1.25,-0.88],[0.08,0.8,-1.15],[-0.04,0.35,-1.2]],0.11);
    parts.tails.push(tail);
  }
  if(o.wings){ const wm=M(o.wings,{rough:0.8,double:true});
    const wL=makeWing(body,wm,-1,-0.4,1.45,0.1,1.25,M(o.wingFeather||o.wings,{rough:0.85,double:true}));
    const wR=makeWing(body,wm,1,0.4,1.45,0.1,1.25,M(o.wingFeather||o.wings,{rough:0.85,double:true}));
    wL.rotation.set(-0.2,0.3,0.85); wR.rotation.set(-0.2,-0.3,-0.85); parts.wings=[wL,wR]; }
  if(o.saddle){ ell(body,M(0x7a3b2e,{rough:0.8}),0,1.48,-0.1,0.42,0.13,0.46);
    ell(body,GOLD(),0,1.42,0.36,0.3,0.08,0.1); }
  parts.chest=body;
  return {group:g,parts,body};
}

// ---- per-card builders -----------------------------------------------------
const BUILDERS={
 'sprite-petir':()=>{ const m=humanoid({skin:0xf2c99a,hair:0xffe98a,hairStyle:'bun',cloth:0xf2b33d,sash:0xfff3b0,skirt:0xffd98a,pants:0xf2b33d,boots:0xc9973f,wings:0xbfeaff,wingFeather:0xffffff,wingScale:0.62,raiseR:0.9,fwdR:0.25});
   lightningBolt(m.parts.arms[1],m.parts.handR[0],m.parts.handR[1]+0.25,m.parts.handR[2],0.55,[0,0,-0.3]);
   ell(m.body,M(0xffe98a,{emissive:0xffc93c,ei:1.8,opacity:0.5}),0,1.35,0,0.62,0.85,0.62); return m; },
 'prajurit-perunggu':()=>{ const m=humanoid({cloth:0x8a3b2e,armour:true,pauldron:true,greaves:true,helmet:true,crest:0xb03a2e,skirt:0x6b2f24,cape:0x8a3b2e,raiseR:0.25,fwdR:0.3,stride:0.08});
   spear(m.parts.arms[1],m.parts.handR[0],m.parts.handR[1]+0.5,m.parts.handR[2],2.1);
   shield(m.parts.arms[0],m.parts.handL[0]-0.12,m.parts.handL[1]+0.1,m.parts.handL[2]+0.18,0.46,BRONZE(),0xb03a2e,[0,-0.35,0]); return m; },
 'pemanah-api':()=>{ const m=humanoid({skin:0xc98a5e,hair:0x1e140d,hairStyle:'ponytail',cloth:0x7a4a2b,sash:0xb03a2e,skirt:0x5d3a22,pants:0x4a3421,boots:0x3a2a1a,raiseL:0.55,fwdL:0.55,inwardL:0.1,raiseR:0.5,fwdR:0.1,inwardR:0.35,stride:0.14});
   bow(m.parts.arms[0],m.parts.handL[0]-0.08,m.parts.handL[1]+0.05,m.parts.handL[2]+0.28,[0,0.12,0.05]);
   limb(m.body,M(0x6b4423,{rough:0.85}),[0.22,1.75,-0.3],[0.34,1.05,-0.36],0.11); // quiver
   for(let i=0;i<3;i++) limb(m.body,WOOD(),[0.2+i*0.06,1.8,-0.3],[0.26+i*0.06,2.05,-0.34],0.016);
   return m; },
 'pegasus':()=>horse({color:0xf2ede2,mane:0xd9c9a8,wings:0xffffff,wingFeather:0xe8e2d2,saddle:true}),
 'minotaur-muda':()=>{ const m=humanoid({skin:0x8a5a3b,bulk:true,bare:true,cloth:0x5d3a22,skirt:0x4a2f18,pants:0x6b4423,boots:0x3a2a1a,raiseR:0.7,fwdR:0.3,stride:0.1});
   // bull head over human head position
   m.parts.head.visible=false;
   const bh=beastHead(m.body,{x:0,y:2.05,z:0.08,mat:M(0x7a4a2b,{rough:0.85}),belly:M(0xa87a55,{rough:0.85}),horns:true,eyeGlow:0xff5a1c,fangs:false,scale:1.25});
   m.parts.head=bh; m.parts.eyes=bh.userData.eyes;
   mesh(bh,torusG(),GOLD(),0,-0.16,0.68,0.14,0.14,0.14); // nose ring
   ell(m.body,M(0x5d3a22,{rough:0.95}),0,1.62,-0.1,0.52,0.3,0.4); // fur shoulders
   const axe=new T.Group(); axe.position.set(m.parts.handR[0],m.parts.handR[1],m.parts.handR[2]); axe.rotation.z=-0.5; m.parts.arms[1].add(axe);
   limb(axe,WOOD(),[0,-0.45,0],[0,0.62,0],0.05);
   cone(axe,SILVER(),0.3,0.52,0,0.34,0.62,[0,0,-Math.PI/2.15]); // main wedge blade
   cone(axe,IRON(),-0.2,0.52,0,0.2,0.4,[0,0,Math.PI/2.2]);      // rear spike blade
   ell(axe,BRONZE(),0,0.52,0,0.1,0.13,0.09);
   return m; },
 'hercules':()=>{ const m=humanoid({skin:0xc98a5e,bulk:true,bare:true,hair:0x2c1a10,beard:0x2c1a10,cloth:0x8a6a45,skirt:0x6b4a2b,pants:0x8a6a45,raiseR:0.85,fwdR:0.2,stride:0.1});
   // lion skin: mane hood + paws over shoulders
   for(let i=0;i<10;i++){ const a=i/10*Math.PI*2;
     ell(m.body,M(0xa8732f,{rough:0.95}),Math.cos(a)*0.34,2.02+Math.sin(a)*0.3,-0.1,0.14,0.2,0.12,[0,0,a]); }
   ell(m.body,M(0xc9973f,{rough:0.95}),-0.42,1.66,0.18,0.13,0.3,0.13); ell(m.body,M(0xc9973f,{rough:0.95}),0.42,1.66,0.18,0.13,0.3,0.13);
   const club=new T.Group(); club.position.set(m.parts.handR[0],m.parts.handR[1],m.parts.handR[2]); club.rotation.z=-0.7; m.parts.arms[1].add(club);
   limb(club,WOOD(),[0,-0.25,0],[0,0.35,0],0.06); ell(club,WOOD(),0,0.62,0,0.17,0.34,0.17);
   for(let i=0;i<6;i++) cone(club,M(0x4a3421,{rough:0.9}),Math.sin(i*2.4)*0.15,0.5+i*0.07,Math.cos(i*2.4)*0.15,0.04,0.13,[Math.cos(i*2.4),0,Math.sin(i*2.4)]);
   return m; },
 'achilles':()=>{ const m=humanoid({cloth:0x2e4a6b,armour:true,pauldron:true,greaves:true,helmet:true,crest:0x2e6ea8,cape:0x2e4a6b,skirt:0x24384f,raiseR:0.9,fwdR:0.35,stride:0.16});
   spear(m.parts.arms[1],m.parts.handR[0],m.parts.handR[1]+0.35,m.parts.handR[2],2.3,SILVER(),[0.9,0,-0.25]);
   shield(m.parts.arms[0],m.parts.handL[0]-0.1,m.parts.handL[1]+0.12,m.parts.handL[2]+0.2,0.5,BRONZE(),0x2e6ea8,[0,-0.4,0]); return m; },
 'athena':()=>{ const m=humanoid({skin:0xe8b48c,hair:0x4a2f18,hairStyle:'long',cloth:0xe8dcc0,armour:true,armourMat:GOLD(),pauldron:true,helmet:true,helmetMat:GOLD(),crest:0xe8e2d2,cape:0x2e4a8a,skirt:0xe8dcc0,sash:0x2e4a8a,raiseR:0.3,fwdR:0.3});
   spear(m.parts.arms[1],m.parts.handR[0],m.parts.handR[1]+0.55,m.parts.handR[2],2.4,GOLD());
   shield(m.parts.arms[0],m.parts.handL[0]-0.12,m.parts.handL[1]+0.1,m.parts.handL[2]+0.2,0.52,GOLD(),0x2e4a8a,[0,-0.35,0]);
   owl(m.body,-0.52,1.92,0.12,0.62); return m; },
 'phoenix':()=>bird({color:0xb03a1c,belly:0xf2a03c,wing:0xd95a1c,feather:0x8a2a3b,tail:0xe07a2e,tailTip:0xffc93c,crest:0xff8a3c,glow:0xff5a1c,eyeGlow:0xffc93c,beakMat:M(0x6b3a1c,{rough:0.5})}),
 'zeus':()=>{ const m=humanoid({skin:0xd9a077,bulk:true,bare:true,hair:0xe8e2d2,beard:0xe8e2d2,laurel:true,cloth:0xf2e3c2,sash:0xc9973f,skirt:0xe8dcc0,cape:0x2e4a8a,raiseR:1.0,fwdR:0.3,raiseL:0.15,fwdL:0.35,stride:0.1});
   lightningBolt(m.parts.arms[1],m.parts.handR[0],m.parts.handR[1]+0.45,m.parts.handR[2],1.15,[0,0,-0.25]);
   for(let i=0;i<7;i++){ const a=i/7*Math.PI*2;
     ell(m.body,M(i%2?0xdfe6f2:0xc9d4e8,{rough:0.95,opacity:0.8}),Math.cos(a)*0.52,0.12+(i%3)*0.05,Math.sin(a)*0.42,0.34,0.15,0.3); } // cloud puffs
   return m; },
 'petir-olympus':()=>spellBolt(), 'aegis':()=>artefactShield(),
 'nelayan-tombak':()=>{ const m=humanoid({skin:0xb87a4e,hair:0x1e140d,cloth:0x3f6b5a,sash:0xc9a86a,skirt:0x2e4a3f,pants:0x3a4a42,boots:0x2c1a10,raiseR:0.75,fwdR:0.4,stride:0.12});
   cone(m.body,M(0xd9c98a,{rough:0.9}),0,2.28,0,0.42,0.22); // straw hat
   trident(m.parts.arms[1],m.parts.handR[0],m.parts.handR[1]+0.4,m.parts.handR[2],2.0,SILVER(),[0.5,0,-0.3]);
   mesh(m.parts.arms[0],torusG(),M(0xc9b98a,{rough:0.95}),m.parts.handL[0],m.parts.handL[1]-0.15,m.parts.handL[2]+0.1,0.3,0.36,0.3,[0.4,0,0]); // net
   return m; },
 'kepiting-karang':()=>crab(),
 'siren':()=>{ const m=humanoid({skin:0xe8c9a8,hair:0x2e6ea8,hairStyle:'long',cloth:0x2e8f86,tail:0x2e8f86,fin:0x7fd4c9,raiseR:0.55,fwdR:0.4,raiseL:0.3,fwdL:0.4});
   // conch shell in hand
   const cg=new T.Group(); cg.position.set(m.parts.handR[0],m.parts.handR[1]+0.12,m.parts.handR[2]+0.1); m.parts.arms[1].add(cg);
   cone(cg,M(0xf2d7c9,{rough:0.6}),0,0,0,0.16,0.42,[0,0,2.2]);
   mesh(cg,torusG(),M(0xe8a8a0,{rough:0.6}),-0.12,0.1,0,0.14,0.14,0.14,[0,1.2,0]);
   ell(m.body,M(0x7fd4ff,{emissive:0x3fa7d6,ei:0.7,opacity:0.5}),0,0.14,0,0.75,0.16,0.75); // water pool
   return m; },
 'hippocampus':()=>horse({color:0x3f8fa8,mane:0x2e6ea8,fishTail:true,tailColor:0x2e8f86,fin:0x7fd4c9}),
 'nereid':()=>{ const m=humanoid({skin:0xf2d0b0,hair:0x7a4a6b,hairStyle:'long',cloth:0x7fd4c9,sash:0xf2d7e8,skirt:0x5fb8c9,pants:0x5fb8c9,raiseR:0.6,fwdR:0.45,raiseL:0.2,fwdL:0.3});
   ell(m.parts.arms[1],M(0xf2e3f2,{rough:0.4,metal:0.3,emissive:0xc9a8e8,ei:0.5}),m.parts.handR[0],m.parts.handR[1]+0.22,m.parts.handR[2]+0.08,0.13,0.13,0.13); // pearl
   for(let i=0;i<5;i++) ell(m.body,M(0xf2a8c9,{rough:0.8}),Math.sin(i*2.2)*0.3,2.24,Math.cos(i*2.2)*0.16,0.06,0.06,0.06); // flower crown
   return m; },
 'scylla':()=>multiNeck({color:0x3f6b5a,belly:0xc9d9b8,necks:4,eyeGlow:0xffc93c,tentacles:true}),
 'triton':()=>{ const m=humanoid({skin:0x9ac9b8,hair:0x1e4a5a,beard:0x2e6b7a,cloth:0x2e6b7a,tail:0x2e7a8a,fin:0x7fd4c9,raiseR:0.7,fwdR:0.3,raiseL:0.45,fwdL:0.45});
   trident(m.parts.arms[1],m.parts.handR[0],m.parts.handR[1]+0.45,m.parts.handR[2],2.2,GOLD());
   cone(m.parts.arms[0],M(0xf2d7c9,{rough:0.6}),m.parts.handL[0],m.parts.handL[1]+0.15,m.parts.handL[2]+0.12,0.15,0.4,[0,0,2.0]); // conch
   return m; },
 'charybdis':()=>whirlpool(),
 'kraken':()=>kraken(),
 'poseidon':()=>{ const m=humanoid({skin:0xc98a5e,bulk:true,bare:true,hair:0x9ab8c9,beard:0x7a9ab0,crown:true,crownMat:GOLD(),cloth:0x1e4a6b,sash:0x3fa7d6,skirt:0x1e4a6b,cape:0x14384f,raiseR:0.85,fwdR:0.3,stride:0.1});
   trident(m.parts.arms[1],m.parts.handR[0],m.parts.handR[1]+0.5,m.parts.handR[2],2.6,GOLD());
   mesh(m.body,torusG(),M(0x3fa7d6,{rough:0.35,opacity:0.85,emissive:0x1c6ea8,ei:0.5}),0,0.14,0,0.85,0.85,0.85,[Math.PI/2,0,0]); // wave ring
   for(let i=0;i<6;i++){ const a=i/6*Math.PI*2+0.4;
     ell(m.body,M(0xbfe0f2,{rough:0.9,opacity:0.85}),Math.cos(a)*0.72,0.16,Math.sin(a)*0.6,0.24,0.11,0.2); } // foam ring
   return m; },
 'gelombang-pasang':()=>spellWave(), 'trisula-poseidon':()=>artefactTrident(),
 'roh-pengembara':()=>ghost(),
 'prajurit-tulang':()=>skeleton(),
 'anjing-kubur':()=>quadruped({color:0x2b2733,belly:0x3d3748,eyeGlow:0xff3b30,fangs:true,claws:true,tailTuft:0x17141f,headScale:1.05}),
 'harpy':()=>{ const m=humanoid({skin:0xd9a88c,hair:0x4a2f3a,hairStyle:'long',cloth:0x6b3a4a,sash:0x3a2c3a,skirt:0x4a2f3a,pants:0x8a6a3a,wings:0x5d4356,wingFeather:0x8a6a7a,wingScale:1.0,raiseR:0.7,fwdR:0.45,raiseL:0.7,fwdL:0.45});
   for(let i=-2;i<=2;i++) ell(m.body,M(0x5d4356,{rough:0.9}),i*0.13,0.55,-0.42,0.08,0.42,0.04,[0.6,0,i*0.18]); // tail feathers
   return m; },
 'gorgon-muda':()=>gorgon(false),
 'strix':()=>{ const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
   const o=owl(body,0,0.95,0,2.1,0x4a3a4f); parts.head=o; parts.eyes=[];
   ell(body,M(0x6b2f3a,{rough:0.85}),0,1.15,0.34,0.3,0.36,0.14); // blood-red chest
   parts.chest=body; return {group:g,parts,body}; },
 'charon':()=>charon(),
 'thanatos':()=>{ const m=humanoid({skin:0xc9b8a8,hair:0x17141f,hairStyle:'long',cloth:0x23202b,robe:true,sash:0x4a3a5a,cape:0x17141f,wings:0x2b2733,wingFeather:0x4a4356,wingScale:1.15,raiseR:0.8,fwdR:0.35});
   cone(m.body,M(0x17141f,{rough:0.9}),0,2.18,-0.06,0.3,0.5,[0.35,0,0]); // hood
   const sc=new T.Group(); sc.position.set(m.parts.handR[0],m.parts.handR[1],m.parts.handR[2]); sc.rotation.z=-0.35; m.parts.arms[1].add(sc);
   limb(sc,WOOD(),[0,-0.7,0],[0,0.8,0],0.04);
   const blade=mesh(sc,G('scythe',()=>new T.TorusGeometry(0.55,0.045,8,20,Math.PI*0.85)),SILVER(),0.1,0.85,0,1,1.25,0.35,[0,0,2.5]);
   return m; },
 'medusa':()=>gorgon(true),
 'cerberus':()=>cerberus(),
 'hades':()=>{ const m=humanoid({skin:0xc9b8c9,bulk:true,hair:0x23202b,beard:0x2b2733,crown:true,crownMat:IRON(),cloth:0x2b2138,robe:true,sash:0x6b4a8a,cape:0x17141f,raiseR:0.8,fwdR:0.3,raiseL:0.2,fwdL:0.4});
   // bident (two-pronged spear)
   const bi=new T.Group(); bi.position.set(m.parts.handR[0],m.parts.handR[1]+0.4,m.parts.handR[2]); m.parts.arms[1].add(bi);
   limb(bi,IRON(),[0,-1.1,0],[0,0.9,0],0.045);
   for(const dx of [-0.14,0.14]){ limb(bi,IRON(),[0,0.85,0],[dx,1.25,0],0.035); cone(bi,SILVER(),dx,1.42,0,0.05,0.26); }
   ell(bi,M(0x9b6dd6,{emissive:0x7a3fd6,ei:1.6}),0,0.8,0.06,0.08,0.1,0.08);
   ell(m.parts.arms[0],M(0x9b6dd6,{emissive:0x7a3fd6,ei:1.4,opacity:0.75}),m.parts.handL[0],m.parts.handL[1]+0.18,m.parts.handL[2]+0.1,0.14,0.17,0.14); // soul flame
   return m; },
 'kabut-styx':()=>spellFog(), 'helm-hades':()=>artefactHelm(),
 'naga-aether':()=>dragon({color:0x5fb8d9,belly:0xe8f4ff,wing:0x9adcf5,fin:0x7fd4ff,spine:0x2e8fc9,eyeGlow:0xbfeaff,hornMat:M(0xe8f4ff,{rough:0.4})}),
 'griffin-badai':()=>griffin(),
 'hydra-api':()=>multiNeck({color:0x8a3b1c,belly:0xe8a85c,necks:5,eyeGlow:0xffc93c,glow:0xff5a1c}),
 'leviathan-es':()=>dragon({color:0x2e6ea8,belly:0xbfeaff,wing:0x7fd4ff,fin:0x9adcf5,spine:0xbfeaff,eyeGlow:0x7fd4ff,iceCrystals:true,hornMat:M(0xbfeaff,{rough:0.3,emissive:0x5fb8e8,ei:0.5})}),
 'ksatria-eclipse':()=>{ const m=humanoid({skin:0xd9c9b8,cloth:0x23202b,armour:true,armourMat:M(0x2b2733,{metal:0.7,rough:0.35}),pauldron:true,greaves:true,helmet:true,helmetMat:M(0x2b2733,{metal:0.7,rough:0.35}),crest:0xf2b33d,cape:0x17141f,skirt:0x23202b,raiseR:0.85,fwdR:0.3,stride:0.12});
   sword(m.parts.arms[1],m.parts.handR[0],m.parts.handR[1],m.parts.handR[2],null,[0,0,-0.4],0xffc93c);
   shield(m.parts.arms[0],m.parts.handL[0]-0.12,m.parts.handL[1]+0.1,m.parts.handL[2]+0.2,0.54,M(0x2b2733,{metal:0.7,rough:0.35}),0xf2b33d,[0,-0.35,0]);
   ell(m.body,M(0x17141f,{rough:0.4}),0,1.42,0.36,0.16,0.16,0.06); // eclipse disc
   mesh(m.body,torusG(),M(0xffc93c,{emissive:0xff9a1c,ei:1.4}),0,1.42,0.38,0.17,0.17,0.17);
   return m; },
 'titan-aether':()=>titan(),
};
function crab(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const mat=M(0xb85a3a,{rough:0.6}), dark=M(0x8a3b24,{rough:0.65});
  ell(body,mat,0,0.72,0,0.85,0.42,0.62); ell(body,dark,0,0.92,-0.05,0.7,0.3,0.5);
  for(let i=0;i<5;i++) ell(body,dark,0,1.02-Math.abs(i-2)*0.05,0.32-i*0.2,0.62-Math.abs(i-2)*0.1,0.07,0.09); // shell ridges
  for(let i=0;i<7;i++){ const a=(i/6-0.5)*2.2; cone(body,dark,Math.sin(a)*0.78,0.85,Math.cos(a)*0.5,0.07,0.26,[Math.cos(a)*0.7,0,-Math.sin(a)*0.7]); }
  for(const side of [-1,1]){ // eye stalks
    limb(body,dark,[side*0.2,0.95,0.5],[side*0.26,1.3,0.62],0.045);
    ell(body,M(0x1c1410,{rough:0.3}),side*0.26,1.36,0.64,0.08,0.09,0.08);
    // big claw arm
    const armG=new T.Group(); armG.position.set(side*0.7,0.7,0.35); body.add(armG); parts.arms.push(armG);
    limb(armG,mat,[0,0,0],[side*0.3,0.25,0.35],0.14);
    ell(armG,mat,side*0.42,0.38,0.55,0.24,0.3,0.34);
    cone(armG,dark,side*0.36,0.62,0.78,0.13,0.42,[1.1,0,side*0.35]);  // pincer top
    cone(armG,dark,side*0.52,0.3,0.82,0.11,0.38,[1.35,0,-side*0.3]); // pincer bottom
    for(let i=0;i<3;i++){ // walking legs
      const hip=[side*0.75,0.6,0.15-i*0.35],knee=[side*1.25,0.85,0.05-i*0.4],foot=[side*1.45,0.05,-0.1-i*0.42];
      limb(body,dark,hip,knee,0.09); limb(body,dark,knee,foot,0.06);
    }
  }
  parts.head=body; parts.chest=body;
  return {group:g,parts,body};
}
function multiNeck(o){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const mat=M(o.color,{rough:0.6}), belly=M(o.belly,{rough:0.75});
  ell(body,mat,0,0.8,-0.2,0.72,0.62,0.85); ell(body,belly,0,0.55,0.15,0.55,0.4,0.6);
  for(let i=0;i<6;i++) cone(body,mat,Math.sin(i*2.4)*0.55,1.25,0.25-i*0.22,0.09,0.3,[Math.cos(i*2.4)*0.4,0,Math.sin(i*2.4)*0.4]);
  const n=o.necks||4;
  for(let i=0;i<n;i++){
    const a=(i/(n-1)-0.5)*1.7, hx=Math.sin(a)*1.05, hy=1.95+Math.cos(a)*0.35, hz=0.75-Math.abs(a)*0.25;
    const neck=chain(body,mat,[[Math.sin(a)*0.4,1.05,0.35],[Math.sin(a)*0.75,1.55,0.6],[hx,hy,hz]],0.2,
      {spines:mat});
    parts.tails.push(neck);
    const head=dragonHead(neck.end,{x:neck.endLocal[0],y:neck.endLocal[1]+0.05,z:neck.endLocal[2]+0.1,
      mat,belly,eyeGlow:o.eyeGlow,finMat:mat,spineMat:mat,scale:0.78});
    if(i===Math.floor(n/2)){ parts.head=head; parts.eyes=head.userData.eyes; parts.jaw=head.userData.jaw; }
  }
  if(o.tentacles){ for(const side of [-1,1]) for(let i=0;i<2;i++){
      const t=chain(body,mat,[[side*0.65,0.6,0.2-i*0.5],[side*1.15,0.35,0.35-i*0.6],[side*1.35,0.75,0.5-i*0.65]],0.13,{suckers:true});
      parts.tails.push(t); }
    ell(body,M(0x3fa7d6,{opacity:0.45,rough:0.3,emissive:0x1c6ea8,ei:0.4}),0,0.12,0,1.15,0.14,1.0);
  } else {
    quadLegs(body,mat,{y:0.7,len:0.7,r:0.16,spread:0.5,depth:0.5,claws:true});
    const tail=chain(body,mat,[[0,0.8,-0.95],[0.2,0.5,-1.6],[-0.15,0.35,-2.2]],0.26,{spines:mat});
    parts.tails.push(tail);
    if(o.glow) ell(body,M(o.glow,{emissive:o.glow,ei:1.2,opacity:0.4}),0,0.9,0.3,0.5,0.45,0.5);
  }
  parts.chest=body;
  return {group:g,parts,body};
}
function kraken(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const mat=M(0x5a3a6b,{rough:0.55}), belly=M(0x9a7ab0,{rough:0.7});
  ell(body,mat,0,1.55,-0.1,0.62,0.85,0.6); ell(body,mat,0,2.25,-0.15,0.45,0.5,0.45); // mantle dome
  ell(body,belly,0,1.35,0.38,0.42,0.6,0.3);
  for(let i=0;i<6;i++) ell(body,M(0x7a5290,{rough:0.6}),Math.sin(i*2.6)*0.45,1.9+((i*29)%3)*0.3,-0.45+Math.cos(i*2.6)*0.2,0.12,0.12,0.08);
  const eL=ell(body,M(0xffc93c,{emissive:0xff9a1c,ei:1.6}),-0.34,1.62,0.42,0.11,0.13,0.09);
  const eR=ell(body,M(0xffc93c,{emissive:0xff9a1c,ei:1.6}),0.34,1.62,0.42,0.11,0.13,0.09);
  parts.eyes=[eL,eR]; parts.head=body;
  cone(body,IRON(),0,0.95,0.45,0.16,0.34,[Math.PI,0,0]); // beak
  for(let i=0;i<8;i++){
    const a=i/8*Math.PI*2, sx=Math.cos(a)*0.5, sz=Math.sin(a)*0.45;
    const t=chain(body,mat,[[sx,1.0,sz],[sx*1.9,0.45,sz*1.9+0.15],[sx*2.3,0.75,sz*2.2+0.3],[sx*2.0,1.15,sz*2.0+0.45]],0.17,{suckers:true});
    parts.tails.push(t);
  }
  ell(body,M(0x1e4a6b,{opacity:0.5,rough:0.3,emissive:0x1c6ea8,ei:0.4}),0,0.12,0,1.5,0.15,1.3);
  parts.chest=body;
  return {group:g,parts,body};
}
function whirlpool(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const wm=M(0x2e7ab0,{rough:0.3,opacity:0.82,emissive:0x1c5a8a,ei:0.5,double:true});
  const pts=[]; for(let i=0;i<=8;i++){ const t=i/8; pts.push(new T.Vector2(0.25+t*1.05,t*1.9)); }
  mesh(body,G('whirl',()=>new T.LatheGeometry(pts,26)),wm,0,0.1,0,1,1,1);
  for(let i=0;i<3;i++) mesh(body,torusG(),M(0x7fd4ff,{rough:0.35,opacity:0.75,emissive:0x3fa7d6,ei:0.6}),
    0,0.5+i*0.55,0,0.55+i*0.3,0.55+i*0.3,0.55+i*0.3,[Math.PI/2,0,i*0.7]);
  // toothy mouth ring at top
  const mouth=new T.Group(); mouth.position.set(0,2.05,0); body.add(mouth); parts.head=mouth;
  mesh(mouth,torusG(),M(0x5a3a4a,{rough:0.6}),0,0,0,0.62,0.62,0.62,[Math.PI/2,0,0]);
  for(let i=0;i<16;i++){ const a=i/16*Math.PI*2;
    cone(mouth,BONE(),Math.cos(a)*0.6,-0.16,Math.sin(a)*0.6,0.07,0.42,[Math.PI,0,0]); }
  // spiral foam streaks wrapping the funnel so it reads as spinning water
  for(let i=0;i<26;i++){ const t=i/26, a=t*Math.PI*5.2, r=0.32+t*0.95;
    ell(body,M(0xd8f2ff,{rough:0.85,opacity:0.9}),Math.cos(a)*r,0.25+t*1.75,Math.sin(a)*r,0.16,0.09,0.13,[0,-a,0.5]); }
  ell(mouth,M(0x0d2438,{rough:0.9}),0,-0.05,0,0.5,0.12,0.5);
  const mat=M(0x3f6b7a,{rough:0.6});
  for(let i=0;i<5;i++){ const a=i/5*Math.PI*2+0.4;
    const t=chain(body,mat,[[Math.cos(a)*0.8,0.5,Math.sin(a)*0.8],[Math.cos(a)*1.35,0.8,Math.sin(a)*1.35],
      [Math.cos(a+0.5)*1.5,1.35,Math.sin(a+0.5)*1.5]],0.17,{suckers:true});
    parts.tails.push(t); }
  parts.chest=body;
  return {group:g,parts,body};
}
function ghost(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const gm=M(0xcfd8e8,{rough:0.9,opacity:0.72,emissive:0x8aa8d9,ei:0.55,double:true});
  robe(body,gm,0,0.25,0,0.36,0.66,1.6);
  const head=new T.Group(); head.position.set(0,2.0,0); body.add(head); parts.head=head;
  ell(head,gm,0,0,0,0.26,0.32,0.26);
  cone(head,gm,0,0.28,-0.12,0.3,0.55,[0.5,0,0]); // hood point
  const eL=ell(head,M(0x1c2a3f,{emissive:0x7fd4ff,ei:1.2}),-0.09,0.02,0.22,0.04,0.07,0.03);
  const eR=ell(head,M(0x1c2a3f,{emissive:0x7fd4ff,ei:1.2}),0.09,0.02,0.22,0.04,0.07,0.03);
  parts.eyes=[eL,eR];
  ell(head,M(0x2c3a4f,{rough:0.9}),0,-0.16,0.22,0.05,0.08,0.03); // mouth
  for(const side of [-1,1]){
    const a=new T.Group(); a.position.set(side*0.36,1.62,0); body.add(a); parts.arms.push(a);
    limb(a,gm,[0,0,0],[side*0.22,-0.4,0.22],0.09);
    ell(a,gm,side*0.24,-0.44,0.26,0.08,0.11,0.08);
  }
  // lantern in right hand
  const lg=new T.Group(); lg.position.set(0.24,-0.62,0.3); parts.arms[1].add(lg);
  limb(lg,IRON(),[0,0.18,0],[0,0.02,0],0.02);
  mesh(lg,discG(),IRON(),0,0.02,0,0.16,0.6,0.16); mesh(lg,discG(),IRON(),0,-0.34,0,0.16,0.6,0.16);
  ell(lg,M(0xffc93c,{emissive:0xff9a1c,ei:2.4,opacity:0.9}),0,-0.16,0,0.12,0.16,0.12);
  for(let i=0;i<4;i++){ const a=i/4*Math.PI*2+0.4;
    limb(lg,IRON(),[Math.cos(a)*0.14,0.0,Math.sin(a)*0.14],[Math.cos(a)*0.14,-0.32,Math.sin(a)*0.14],0.018); }
  parts.chest=body; parts.float=true;
  return {group:g,parts,body};
}
function skeleton(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const bone=BONE(), dark=M(0x3a3428,{rough:0.9});
  for(const side of [-1,1]){
    limb(body,bone,[side*0.17,0.95,0],[side*0.21,0.52,0.03*side],0.07);
    limb(body,bone,[side*0.21,0.52,0.03*side],[side*0.22,0.1,0.06*side],0.055);
    ell(body,bone,side*0.22,0.05,0.14,0.08,0.05,0.16);
    ell(body,bone,side*0.21,0.52,0.08,0.09,0.09,0.09); // knee
  }
  ell(body,bone,0,1.0,0,0.3,0.16,0.22); // pelvis
  limb(body,bone,[0,1.05,-0.05],[0,1.62,-0.05],0.07); // spine
  for(let i=0;i<4;i++) mesh(body,torusG(),bone,0,1.58-i*0.14,0,0.34-i*0.03,0.3-i*0.02,0.3,[Math.PI/2.15,0,0]); // ribs
  ell(body,M(0x4a3a2e,{rough:0.95,double:true,opacity:0.92}),0.18,1.3,-0.24,0.3,0.55,0.05,[0.15,0,0.2]); // tattered cloth
  const head=new T.Group(); head.position.set(0,1.95,0); body.add(head); parts.head=head;
  ell(head,bone,0,0,0,0.23,0.27,0.24); ell(head,bone,0,-0.2,0.06,0.16,0.12,0.16);
  const eL=ell(head,M(0x17110a,{emissive:0x7fd4ff,ei:0.9}),-0.09,0.02,0.2,0.06,0.07,0.04);
  const eR=ell(head,M(0x17110a,{emissive:0x7fd4ff,ei:0.9}),0.09,0.02,0.2,0.06,0.07,0.04);
  parts.eyes=[eL,eR];
  cone(head,dark,0,-0.08,0.23,0.04,0.1,[Math.PI/2,0,0]);
  for(let i=0;i<5;i++) ell(head,bone,-0.1+i*0.05,-0.17,0.2,0.02,0.06,0.02); // teeth
  ell(head,M(0x5d4a35,{metal:0.5,rough:0.6}),0,0.16,-0.04,0.26,0.16,0.26); // rusty helm cap
  for(const side of [-1,1]){
    const a=new T.Group(); a.position.set(side*0.4,1.62,0); body.add(a); parts.arms.push(a);
    const elbow=[side*0.16,-0.34,0.1],hand=[side*0.2,-0.62,side>0?0.3:0.15];
    limb(a,bone,[0,0,0],elbow,0.06); limb(a,bone,elbow,hand,0.05);
    ell(a,bone,hand[0],hand[1],hand[2],0.07,0.1,0.07);
    a.userData.hand=hand;
  }
  sword(parts.arms[1],parts.arms[1].userData.hand[0],parts.arms[1].userData.hand[1],parts.arms[1].userData.hand[2],
    M(0x8a8f96,{metal:0.6,rough:0.55}),[0.5,0,-0.5]);
  shield(parts.arms[0],parts.arms[0].userData.hand[0]-0.1,parts.arms[0].userData.hand[1]+0.1,
    parts.arms[0].userData.hand[2]+0.16,0.42,M(0x5d4a35,{metal:0.5,rough:0.6}),0x3a3428,[0,-0.35,0.15]);
  parts.chest=body;
  return {group:g,parts,body};
}
function gorgon(grand){
  const m=humanoid({skin:grand?0xb8c9a0:0xa8b88a,hair:0x2e4a2e,hairStyle:'bald',
    cloth:grand?0x2e4a3a:0x3f5a3a,sash:0xc9973f,skirt:grand?0x24382c:0x2e4630,pants:0x2e4630,
    tail:grand?0x3f6b3a:null,fin:0x7ab85c,raiseR:0.65,fwdR:0.4,raiseL:0.3,fwdL:0.35});
  const sm=M(0x3f7a3a,{rough:0.55}), sm2=M(0x7ab85c,{rough:0.6});
  ell(m.parts.head,sm,0,0.14,-0.06,0.25,0.2,0.25); // snake-hair cap
  const n=grand?9:7;
  for(let i=0;i<n;i++){
    const a=(i/(n-1)-0.5)*2.4, sx=Math.sin(a)*0.22, sz=-Math.cos(a)*0.1+0.02;
    const t=chain(m.parts.head,i%2?sm:sm2,[[sx,0.24,sz],[sx*1.7,0.42,sz-0.12],[sx*2.0,0.3,sz+0.14]],0.045);
    m.parts.tails.push(t);
    const sh=new T.Group(); sh.position.set(t.endLocal[0],t.endLocal[1],t.endLocal[2]); t.end.add(sh);
    ell(sh,sm,0,0,0.03,0.07,0.06,0.11);
    ell(sh,M(0xff3b30,{emissive:0xd61c0c,ei:1.4}),-0.035,0.03,0.1,0.018,0.022,0.018);
    ell(sh,M(0xff3b30,{emissive:0xd61c0c,ei:1.4}),0.035,0.03,0.1,0.018,0.022,0.018);
    limb(sh,M(0xd61c4a,{rough:0.6}),[0,-0.02,0.12],[0,-0.03,0.24],0.012); // tongue
  }
  if(grand){ bow(m.parts.arms[0],m.parts.handL[0],m.parts.handL[1],m.parts.handL[2]+0.12,[0,0.5,0.1]);
    ell(m.body,M(0x7ab85c,{emissive:0x3f7a1c,ei:0.7,opacity:0.35}),0,0.16,0,0.8,0.16,0.8); }
  return m;
}
function cerberus(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const mat=M(0x33262b,{rough:0.8}), belly=M(0x4a3740,{rough:0.85});
  ell(body,mat,0,0.95,-0.1,0.55,0.52,0.85); ell(body,mat,0,1.08,0.45,0.5,0.5,0.45);
  ell(body,belly,0,0.7,0,0.44,0.32,0.7);
  for(let i=0;i<7;i++) cone(body,M(0x17141f,{rough:0.85}),Math.sin(i*2.2)*0.4,1.5,0.35-i*0.2,0.08,0.3,[Math.cos(i*2.2)*0.4,0,Math.sin(i*2.2)*0.4]);
  quadLegs(body,mat,{y:0.82,len:0.82,r:0.17,spread:0.4,depth:0.55,claws:true});
  const heads=[[-0.52,1.62,0.95,-0.35],[0,1.85,1.05,0],[0.52,1.62,0.95,0.35]];
  heads.forEach((h,i)=>{
    const neck=chain(body,mat,[[h[0]*0.5,1.25,0.6],[h[0]*0.85,1.5,0.85],[h[0],h[1],h[2]]],0.24);
    parts.tails.push(neck);
    const head=beastHead(neck.end,{x:neck.endLocal[0],y:neck.endLocal[1]+0.05,z:neck.endLocal[2]+0.08,
      mat,belly,eyeGlow:0xff5a1c,fangs:true,scale:0.95});
    head.rotation.y=h[3];
    if(i===1){ parts.head=head; parts.eyes=head.userData.eyes; }
    mesh(head,torusG(),M(0x8a2a1c,{rough:0.6}),0,-0.32,-0.18,0.34,0.34,0.34,[1.1,0,0]); // collar
    for(let k=0;k<6;k++){ const a=k/6*Math.PI*2;
      cone(head,SILVER(),Math.cos(a)*0.34,-0.32+Math.sin(a)*0.3,-0.1,0.035,0.13,[Math.sin(a),0,-Math.cos(a)]); }
  });
  // serpent tail
  const sm=M(0x3f6b3a,{rough:0.6});
  const tail=chain(body,sm,[[0,1.05,-0.9],[0.2,1.2,-1.5],[-0.1,1.55,-1.85]],0.13);
  parts.tails.push(tail);
  const sh=dragonHead(tail.end,{x:tail.endLocal[0],y:tail.endLocal[1],z:tail.endLocal[2],mat:sm,belly,eyeGlow:0xff3b30,finMat:sm,spineMat:sm,scale:0.55});
  sh.rotation.y=Math.PI;
  parts.chest=body;
  return {group:g,parts,body};
}
function charon(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  // boat hull
  const hullM=M(0x4a3421,{rough:0.9});
  ell(body,hullM,0,0.32,0,0.62,0.34,1.35);
  ell(body,M(0x2c1e12,{rough:0.95}),0,0.52,0,0.52,0.22,1.2);
  cone(body,hullM,0,0.62,1.42,0.2,0.7,[1.15,0,0]); cone(body,hullM,0,0.62,-1.42,0.2,0.7,[-1.15,0,0]);
  for(let i=0;i<5;i++) ell(body,M(0x6b4a2b,{rough:0.9}),0,0.42,0.9-i*0.45,0.58,0.06,0.16);
  ell(body,M(0x1e3a4a,{opacity:0.55,rough:0.3,emissive:0x14384f,ei:0.5}),0,0.1,0,1.05,0.13,1.7); // Styx water
  const m=humanoid({skin:0xb8a88c,hair:0x8a7a66,beard:0x8a7a66,cloth:0x3a3230,robe:true,sash:0x5a4a3a,cape:0x2c2624,raiseR:0.55,fwdR:0.45,raiseL:0.35,fwdL:0.5});
  m.group.position.y=0.42; body.add(m.group);
  cone(m.body,M(0x2c2624,{rough:0.95}),0,2.2,-0.08,0.32,0.55,[0.4,0,0]); // hood
  limb(m.parts.arms[1],WOOD(),[m.parts.handR[0],m.parts.handR[1]+0.9,m.parts.handR[2]+0.1],
    [m.parts.handR[0]+0.15,m.parts.handR[1]-1.5,m.parts.handR[2]+0.55],0.04); // ferry pole
  ell(m.parts.arms[0],M(0xffc93c,{emissive:0xff9a1c,ei:1.8}),m.parts.handL[0],m.parts.handL[1]-0.1,m.parts.handL[2]+0.15,0.09,0.11,0.09); // coin/lamp glow
  parts.head=m.parts.head; parts.eyes=m.parts.eyes; parts.arms=m.parts.arms; parts.cloths=m.parts.cloths;
  parts.chest=body;
  return {group:g,parts,body};
}
function griffin(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const lion=M(0xc9973f,{rough:0.85}), feather=M(0xe8e2d2,{rough:0.85}), wingM=M(0x8a6a45,{rough:0.85,double:true});
  ell(body,lion,0,0.95,-0.15,0.46,0.46,0.8); ell(body,lion,0,1.05,0.45,0.42,0.46,0.45); ell(body,feather,0,1.32,0.62,0.3,0.34,0.3);
  const head=birdHead(body,{x:0,y:1.78,z:0.78,mat:feather,beakMat:M(0xe0a52e,{rough:0.45}),scale:1.15});
  parts.head=head; parts.eyes=head.userData.eyes;
  for(let i=0;i<7;i++){ const a=i/7*Math.PI*2;
    ell(body,feather,Math.cos(a)*0.36,1.5+Math.sin(a)*0.28,0.55,0.12,0.2,0.1,[0,0,a]); } // feather ruff
  const wL=makeWing(body,wingM,-1,-0.4,1.4,0.05,1.3,M(0x6b4a2b,{rough:0.85,double:true}));
  const wR=makeWing(body,wingM,1,0.4,1.4,0.05,1.3,M(0x6b4a2b,{rough:0.85,double:true}));
  wL.rotation.set(-0.2,0.3,0.85); wR.rotation.set(-0.2,-0.3,-0.85); parts.wings=[wL,wR];
  // front eagle legs with talons, rear lion legs
  for(const side of [-1,1]){
    limb(body,M(0xe0a52e,{rough:0.7}),[side*0.3,0.8,0.5],[side*0.32,0.14,0.58],0.1);
    for(let i=-1;i<=1;i++) cone(body,M(0x2c1e12,{rough:0.5}),side*0.32+i*0.11,0.07,0.82,0.04,0.26,[Math.PI/2.1,0,i*0.45]);
    limb(body,lion,[side*0.34,0.82,-0.62],[side*0.38,0.45,-0.72],0.15);
    limb(body,lion,[side*0.38,0.45,-0.72],[side*0.36,0.1,-0.55],0.11);
    ell(body,lion,side*0.36,0.06,-0.42,0.13,0.07,0.2);
  }
  const tail=chain(body,lion,[[0,1.1,-0.9],[0.15,0.85,-1.45],[-0.05,1.15,-1.85]],0.09);
  parts.tails.push(tail); ell(body,M(0x6b4a2b,{rough:0.95}),-0.05,1.22,-1.9,0.13,0.2,0.13);
  parts.chest=body;
  return {group:g,parts,body};
}
function titan(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const rock=M(0x6b6259,{rough:0.95,flat:true}), rockD=M(0x4f4841,{rough:0.95,flat:true});
  const glow=M(0xffc93c,{emissive:0xff9a1c,ei:1.7,rough:0.4});
  for(const side of [-1,1]){
    limb(body,rock,[side*0.34,1.0,0],[side*0.42,0.52,0.05*side],0.24);
    limb(body,rockD,[side*0.42,0.52,0.05*side],[side*0.44,0.12,0.08*side],0.2);
    ell(body,rockD,side*0.44,0.08,0.2,0.2,0.1,0.34);
    mesh(body,G('rock',()=>new T.DodecahedronGeometry(1,0)),rock,side*0.4,0.75,0.12,0.3,0.36,0.3,[0.4,side,0.3]);
  }
  ell(body,rock,0,1.45,0,0.62,0.58,0.44); ell(body,rockD,0,1.05,0.05,0.5,0.36,0.38);
  for(let i=0;i<8;i++){ const a=i*2.4;
    mesh(body,G('rock',()=>new T.DodecahedronGeometry(1,0)),i%2?rock:rockD,
      Math.sin(a)*0.52,1.3+((i*31)%4)*0.22,Math.cos(a)*0.36,0.24,0.3,0.2,[a,i,a*0.5]); }
  // glowing aether cracks across chest
  for(let i=0;i<5;i++) ell(body,glow,-0.3+i*0.15,1.62-Math.abs(i-2)*0.12,0.42,0.035,0.2,0.03,[0,0,(i-2)*0.45]);
  ell(body,glow,0,1.42,0.44,0.14,0.17,0.07); // core
  const head=new T.Group(); head.position.set(0,2.22,0.05); body.add(head); parts.head=head;
  ell(head,rock,0,0,0,0.32,0.36,0.32); ell(head,rockD,0,-0.24,0.12,0.24,0.18,0.22);
  ell(head,rockD,-0.14,0.14,0.26,0.13,0.07,0.09,[0,0,0.35]); ell(head,rockD,0.14,0.14,0.26,0.13,0.07,0.09,[0,0,-0.35]);
  const eL=ell(head,glow,-0.13,0.02,0.29,0.055,0.045,0.04), eR=ell(head,glow,0.13,0.02,0.29,0.055,0.045,0.04);
  parts.eyes=[eL,eR];
  for(let i=0;i<6;i++){ const a=(i/5-0.5)*2.2;
    cone(head,rockD,Math.sin(a)*0.3,0.42,Math.cos(a)*0.22-0.08,0.09,0.4,[Math.cos(a)*0.35,0,-Math.sin(a)*0.35]); } // stone crown
  for(const side of [-1,1]){
    const a=new T.Group(); a.position.set(side*0.66,1.78,0); body.add(a); parts.arms.push(a);
    mesh(a,G('rock',()=>new T.DodecahedronGeometry(1,0)),rock,side*0.08,0.05,0,0.34,0.3,0.34,[0.3,side,0.2]);
    limb(a,rock,[0,0,0],[side*0.24,-0.52,0.12],0.2);
    limb(a,rockD,[side*0.24,-0.52,0.12],[side*0.3,-1.0,0.3],0.17);
    ell(a,rockD,side*0.32,-1.12,0.36,0.2,0.22,0.2); // fist
    for(let i=0;i<3;i++) ell(a,rock,side*0.32+(i-1)*0.13,-1.3,0.44,0.07,0.13,0.08);
  }
  for(const side of [-1,1]){ // aether crystal shards on shoulders/back
    cone(body,M(0x9fd8ff,{emissive:0x3fa7d6,ei:1.1,rough:0.25,flat:true}),side*0.55,2.05,-0.18,0.16,0.62,[0.35,0,-side*0.4]);
    cone(body,M(0xc39bff,{emissive:0x7a3fd6,ei:1.0,rough:0.25,flat:true}),side*0.3,2.12,-0.34,0.12,0.5,[0.5,0,-side*0.2]);
  }
  parts.chest=body;
  return {group:g,parts,body};
}
function spellBolt(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const cloud=M(0x3d4356,{rough:0.95});
  ell(body,cloud,0,2.25,0,0.85,0.42,0.6); ell(body,cloud,-0.6,2.1,0.1,0.55,0.34,0.48);
  ell(body,cloud,0.62,2.12,-0.05,0.58,0.36,0.5); ell(body,M(0x565f78,{rough:0.95}),0,2.5,-0.1,0.6,0.36,0.5);
  const bolt=lightningBolt(body,0,1.15,0.15,2.1,[0,0,0.12]); parts.head=bolt;
  lightningBolt(body,-0.55,1.35,-0.1,1.25,[0,0,-0.35]);
  lightningBolt(body,0.58,1.4,-0.15,1.1,[0,0,0.4]);
  ell(body,M(0xffe98a,{emissive:0xffc93c,ei:1.6,opacity:0.4}),0,0.35,0.1,0.75,0.3,0.65);
  parts.chest=body; parts.float=true;
  return {group:g,parts,body};
}
function spellWave(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const wm=M(0x2e7ab0,{rough:0.28,opacity:0.88,emissive:0x1c5a8a,ei:0.45,double:true});
  // curling wave: torus arc + sloped wall
  mesh(body,G('wavecurl',()=>new T.TorusGeometry(0.95,0.34,14,28,Math.PI*1.25)),wm,0,1.55,0,1.25,1.15,0.75,[0,0,2.35]);
  ell(body,wm,0,0.75,-0.25,1.25,0.85,0.55);
  ell(body,M(0x5fb8e8,{rough:0.3,opacity:0.8,emissive:0x2e7ab0,ei:0.4}),0,0.45,0.25,1.35,0.5,0.7);
  const foam=M(0xe8f4ff,{rough:0.9});
  for(let i=0;i<12;i++){ const a=i/11*Math.PI*1.2+2.3;
    ell(body,foam,Math.cos(a)*1.2,1.55+Math.sin(a)*1.1,0.3,0.3,0.14,0.2,[0,0,a+1.2]); } // elongated crest foam
  for(let i=0;i<8;i++) ell(body,foam,-1.1+i*0.31,0.28+((i*37)%3)*0.09,0.72,0.19,0.13,0.17);
  parts.head=body; parts.chest=body;
  return {group:g,parts,body};
}
function spellFog(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const fm=M(0x8a9ab0,{rough:1,opacity:0.5,emissive:0x3d5a6b,ei:0.4});
  const fm2=M(0xb8c9d9,{rough:1,opacity:0.38,emissive:0x5a7a8a,ei:0.35});
  for(let i=0;i<11;i++){ const a=i*2.4, r=0.35+(i%4)*0.24;
    ell(body,i%2?fm:fm2,Math.cos(a)*r,0.45+(i%5)*0.34,Math.sin(a)*r*0.8,0.62,0.34,0.55); }
  mesh(body,torusG(),fm2,0,1.15,0,0.95,0.95,0.95,[Math.PI/2.3,0,0.6]);
  mesh(body,torusG(),fm,0,0.55,0,1.2,1.2,1.2,[Math.PI/1.8,0,-0.4]);
  // ghostly skull in the mist
  const sk=new T.Group(); sk.position.set(0,1.5,0.42); body.add(sk); parts.head=sk;
  ell(sk,M(0xe6dcc3,{rough:0.85,opacity:0.92}),0,0,0,0.3,0.34,0.3);
  ell(sk,M(0x17110a,{emissive:0x7fd4ff,ei:1.1}),-0.11,0.03,0.25,0.07,0.09,0.05);
  ell(sk,M(0x17110a,{emissive:0x7fd4ff,ei:1.1}),0.11,0.03,0.25,0.07,0.09,0.05);
  for(let i=0;i<5;i++) ell(sk,BONE(),-0.12+i*0.06,-0.26,0.24,0.025,0.08,0.025);
  parts.chest=body; parts.float=true;
  return {group:g,parts,body};
}
function artefactShield(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  shield(body,0,1.35,0,0.85,GOLD(),0x8a3b2e);
  // medusa emblem relief
  ell(body,M(0x7ab85c,{rough:0.6}),0,1.62,0.3,0.2,0.24,0.12);
  for(let i=0;i<7;i++){ const a=(i/6-0.5)*2.6;
    chain(body,M(0x3f7a3a,{rough:0.6}),[[Math.sin(a)*0.18,1.8,0.3],[Math.sin(a)*0.36,1.95,0.28],[Math.sin(a)*0.44,1.78,0.34]],0.035); }
  mesh(body,torusG(),M(0xffe98a,{emissive:0xffc93c,ei:1.1,opacity:0.65}),0,1.35,-0.12,1.05,1.12,1.05);
  parts.head=body; parts.chest=body; parts.float=true;
  return {group:g,parts,body};
}
function artefactTrident(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const tr=trident(body,0,1.3,0.08,2.75,GOLD(),[0,0,0.1]); tr.scale.set(1.4,1.05,1.4);
  mesh(body,torusG(),M(0x7fd4ff,{emissive:0x3fa7d6,ei:0.8,opacity:0.28}),0,1.3,-0.22,0.5,0.8,0.5);
  ell(body,M(0x3fa7d6,{opacity:0.45,rough:0.3,emissive:0x1c6ea8,ei:0.5}),0,0.18,0,0.8,0.15,0.8);
  parts.head=body; parts.chest=body; parts.float=true;
  return {group:g,parts,body};
}
function artefactHelm(){
  const g=new T.Group(),parts=baseParts(); const body=new T.Group(); g.add(body); parts.body=body;
  const hm=M(0x2b2733,{metal:0.75,rough:0.32});
  ell(body,hm,0,1.45,0,0.62,0.66,0.62);
  ell(body,hm,-0.52,1.05,0.1,0.18,0.48,0.4); ell(body,hm,0.52,1.05,0.1,0.18,0.48,0.4); // cheek guards
  cone(body,hm,0,1.28,0.62,0.09,0.55,[0.15,0,0]); // nose guard
  ell(body,M(0x0d0b12,{rough:0.9}),0,1.32,0.5,0.42,0.4,0.25); // dark face void
  ell(body,M(0x9b6dd6,{emissive:0x7a3fd6,ei:1.8}),-0.17,1.42,0.68,0.055,0.04,0.04);
  ell(body,M(0x9b6dd6,{emissive:0x7a3fd6,ei:1.8}),0.17,1.42,0.68,0.055,0.04,0.04);
  for(let i=0;i<9;i++){ const a=-1.1+i*0.275; // dark plume crest
    ell(body,M(0x4a2f6b,{rough:0.9}),0,2.12+Math.cos(a)*0.22,Math.sin(a)*0.55,0.07,0.34,0.16,[a*0.7,0,0]); }
  mesh(body,torusG(),M(0x9b6dd6,{emissive:0x7a3fd6,ei:1.0,opacity:0.55}),0,1.4,-0.14,0.92,0.98,0.92);
  parts.head=body; parts.chest=body; parts.float=true;
  return {group:g,parts,body};
}


// Merge direct mesh children of each animated group by material: same look,
// far fewer draw calls (12 units on arena). Animated groups keep their transforms.
function mergeStatic(root,keep){
  const groups=[];
  root.traverse(o=>{ if(o.isGroup) groups.push(o); });
  for(const g of groups){
    const byMat=new Map();
    for(const child of g.children.slice()){
      if(!child.isMesh||keep.has(child)) continue;
      if(!byMat.has(child.material)) byMat.set(child.material,[]);
      byMat.get(child.material).push(child);
    }
    for(const [mat,meshes] of byMat){
      if(meshes.length<2) continue;
      let total=0; const parts=[];
      for(const m of meshes){
        m.updateMatrix();
        let geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
        geo.applyMatrix4(m.matrix);
        if(!geo.attributes.uv){ const n=geo.attributes.position.count;
          geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2)); }
        parts.push(geo); total+=geo.attributes.position.count;
        g.remove(m);
      }
      const pos=new Float32Array(total*3),nor=new Float32Array(total*3),uv=new Float32Array(total*2);
      let off=0;
      for(const geo of parts){
        pos.set(geo.attributes.position.array,off*3);
        nor.set(geo.attributes.normal.array,off*3);
        uv.set(geo.attributes.uv.array,off*2);
        off+=geo.attributes.position.count; geo.dispose();
      }
      const merged=new T.BufferGeometry();
      merged.setAttribute('position',new T.BufferAttribute(pos,3));
      merged.setAttribute('normal',new T.BufferAttribute(nor,3));
      merged.setAttribute('uv',new T.BufferAttribute(uv,2));
      const mesh=new T.Mesh(merged,mat); mesh.castShadow=true; mesh.receiveShadow=true;
      g.add(mesh);
    }
  }
}

// ---- public API ------------------------------------------------------------
const RARITY_SCALE={Common:0.90,Rare:1.02,Epic:1.18,Legendary:1.36}; // common still smallest, but readable at slot distance
function buildModel(slug){
  const fn=BUILDERS[slug];
  if(!fn) throw new Error('no 3D model for '+slug);
  const m=fn();
  mergeStatic(m.group,new Set(m.parts.eyes||[]));
  const root=new T.Group(); root.add(m.group);
  root.userData.model=m; root.userData.slug=slug;
  // store base transforms for animation
  m.group.traverse(o=>{ o.userData.base={p:o.position.clone(),r:o.rotation.clone(),s:o.scale.clone()}; });
  let tris=0,meshes=0;
  m.group.traverse(o=>{ if(o.isMesh){ meshes++; const g=o.geometry;
    tris+= (g.index?g.index.count:g.attributes.position.count)/3; } });
  root.userData.stats={triangles:Math.round(tris),meshes};
  return root;
}
// pose: 'idle' | 'attack' (phase 0..1) | 'hit' (phase) ; t seconds
function animateModel(root,t,phase,pose){
  const m=root.userData.model, p=m.parts, seed=(root.userData.seed||0);
  const body=m.body;
  const bob=Math.sin(t*2.1+seed)*(p.float?0.09:0.035);
  body.position.y=bob+(p.float?0.22:0);
  body.rotation.y=Math.sin(t*0.55+seed)*0.06;
  if(p.chest&&p.chest!==body){ const br=1+Math.sin(t*2.4+seed)*0.018; p.chest.scale.set(br,1,br); }
  if(p.head&&p.head!==body){ p.head.rotation.y=Math.sin(t*0.7+seed*1.7)*0.22;
    p.head.rotation.x=Math.sin(t*0.9+seed)*0.06; }
  // blink
  const blink=(t*0.45+seed)%3.4>3.28?0.12:1;
  for(const e of p.eyes||[]) if(e.userData.base) e.scale.y=e.userData.base.s.y*blink;
  p.wings.forEach((w,i)=>{ const base=w.userData.base; if(!base)return;
    const flap=Math.sin(t*3.4+seed+i*0.15)*0.34;
    w.rotation.z=base.r.z+(i===0?flap:-flap); });
  p.tails.forEach((tail,ti)=>{ tail.segs.forEach((s,i)=>{
    s.rotation.y=Math.sin(t*2.0+seed+i*0.85+ti)*0.14;
    s.rotation.x=Math.sin(t*1.6+seed+i*0.7)*0.06; }); });
  p.cloths.forEach((c,i)=>{ const base=c.userData.base; if(!base)return;
    c.rotation.x=base.r.x+Math.sin(t*1.8+seed+i)*0.09;
    c.rotation.z=base.r.z+Math.sin(t*1.4+seed+i*1.3)*0.05; });
  p.arms.forEach((a,i)=>{ const base=a.userData.base; if(!base)return;
    a.rotation.x=Math.sin(t*1.9+seed+i*2.4)*0.07;
    a.rotation.z=Math.sin(t*1.5+seed+i)*0.04; });
  if(p.jaw) p.jaw.rotation.x=0.06+Math.max(0,Math.sin(t*0.8+seed))*0.1;
  if(pose==='attack'&&phase!=null){
    const k=Math.sin(Math.min(1,phase)*Math.PI);
    body.rotation.x=k*0.38;
    p.arms.forEach((a,i)=>{ a.rotation.x-=k*(i===1?1.5:0.7); });
    p.wings.forEach((w,i)=>{ w.rotation.z+=(i===0?1:-1)*k*0.55; });
    if(p.jaw) p.jaw.rotation.x+=k*0.55;
    if(p.head&&p.head!==body) p.head.rotation.x+=k*0.3;
  } else if(pose==='hit'&&phase!=null){
    const k=Math.sin(Math.min(1,phase)*Math.PI);
    body.rotation.x=-k*0.22; body.position.z=-k*0.18;
    body.rotation.z=Math.sin(phase*22)*0.05*k;
  } else { body.rotation.x=0; body.rotation.z=0; body.position.z=0; }
}
window.AD=window.AD||{};
window.AD.MODELS={buildModel,animateModel,RARITY_SCALE,BUILDERS,ObjectKeys:Object.keys(BUILDERS)};
})();
