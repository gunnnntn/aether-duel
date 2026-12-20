// AETHER ARENA — Duel Tiga Jalur (MOCKUP KONSEP, belum full build)
// Blueprint baru: duel kartu taktik 3 jalur arena langit fantasi universal.
const cv=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=false;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x1a0f2a);scene.fog=new THREE.Fog(0x2a1430,26,70);
const cam=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,200);cam.position.set(0,10.5,15.5);cam.lookAt(0,.4,-1.5);
scene.add(new THREE.HemisphereLight(0xffd9a8,0x2a1838,.85));
const key=new THREE.DirectionalLight(0xffc27a,1.5);key.position.set(-7,13,7);key.castShadow=true;
key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-16;key.shadow.camera.right=16;key.shadow.camera.top=16;key.shadow.camera.bottom=-16;key.shadow.bias=-0.0004;scene.add(key);
const glow=new THREE.PointLight(0xff9a3c,1.1,34);glow.position.set(0,6,-6);scene.add(glow);

function cnv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t;}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};

const woodTex=cnv(512,512,(g,w,h)=>{g.fillStyle='#6b4020';g.fillRect(0,0,w,h);
 for(let i=0;i<7;i++){g.fillStyle=`hsl(${24+rnd()*8},52%,${20+rnd()*9}%)`;g.fillRect(0,i*h/7,w,h/7-3);}
 for(let i=0;i<900;i++){g.strokeStyle=`rgba(40,20,6,${.08+rnd()*.16})`;g.beginPath();const y=rnd()*h;g.moveTo(0,y);
  g.bezierCurveTo(w*.3,y+rnd()*6-3,w*.7,y+rnd()*6-3,w,y);g.stroke();}
 for(let i=0;i<26;i++){const x=rnd()*w,y=rnd()*h;g.strokeStyle='rgba(35,17,4,.5)';g.beginPath();g.ellipse(x,y,4+rnd()*8,2+rnd()*4,0,0,7);g.stroke();}});
woodTex.wrapS=woodTex.wrapT=THREE.RepeatWrapping;woodTex.repeat.set(3,2);
const batikTex=cnv(512,512,(g,w,h)=>{g.fillStyle='#274d3d';g.fillRect(0,0,w,h);
 g.strokeStyle='rgba(232,196,110,.55)';g.lineWidth=3;
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){const cx=x*64+32,cy=y*64+32;
  g.beginPath();g.arc(cx,cy,20,0,7);g.stroke();g.beginPath();g.arc(cx,cy,9,0,7);g.stroke();
  g.fillStyle='rgba(232,196,110,.7)';g.beginPath();g.arc(cx,cy,3,0,7);g.fill();}
 for(let i=0;i<1600;i++){g.fillStyle=`rgba(0,0,0,${rnd()*.14})`;g.fillRect(rnd()*w,rnd()*h,2,2);}});
batikTex.wrapS=batikTex.wrapT=THREE.RepeatWrapping;batikTex.repeat.set(2,2);

// --- meja + alas batik ---
const table=new THREE.Mesh(new THREE.BoxGeometry(22,.7,15),new THREE.MeshStandardMaterial({map:woodTex,roughness:.72}));
table.position.y=-.35;table.receiveShadow=true;scene.add(table);
const mat=new THREE.Mesh(new THREE.BoxGeometry(15.6,.12,10.6),new THREE.MeshStandardMaterial({map:batikTex,roughness:.95}));
mat.position.y=.06;mat.receiveShadow=true;scene.add(mat);
// 3 jalur lapak
const laneCols=[0xe09a2e,0x3fae8a,0xc94f6d];
for(let i=0;i<3;i++){const x=(i-1)*4.9;
 const strip=new THREE.Mesh(new THREE.BoxGeometry(4.1,.06,9.6),
  new THREE.MeshStandardMaterial({color:0x1d3a2e,roughness:.9,emissive:laneCols[i],emissiveIntensity:.10}));
 strip.position.set(x,.15,0);strip.receiveShadow=true;scene.add(strip);
 const rim=new THREE.Mesh(new THREE.BoxGeometry(4.24,.05,9.74),
  new THREE.MeshStandardMaterial({color:laneCols[i],roughness:.45,metalness:.35,emissive:laneCols[i],emissiveIntensity:.22}));
 rim.position.set(x,.115,0);scene.add(rim);
 const sign=cnv(256,80,(g,w,h)=>{g.fillStyle='#2a1608';g.fillRect(0,0,w,h);g.strokeStyle='#e8c46e';g.lineWidth=5;g.strokeRect(4,4,w-8,h-8);
  g.fillStyle='#ffd98a';g.font='bold 34px Georgia';g.textAlign='center';
  g.fillText(['GERBANG API','GERBANG ES','GERBANG BADAI'][i],w/2,52);});
 const sp=new THREE.Mesh(new THREE.PlaneGeometry(3.4,1.06),new THREE.MeshBasicMaterial({map:sign}));
 sp.position.set(x,.75,-5.15);sp.rotation.x=-.18;scene.add(sp);}

// --- ilustrasi kartu prosedural ---
const CARDS=[
 {n:'Dragon Knight',s:'LEGION',c:3,a:4,h:5,hue:16,icon:'silat',t:'Combo Legion: +2 serang.'},
 {n:'Healing Sprite',s:'NATURE',c:2,a:2,h:6,hue:130,icon:'food',t:'Sembuhkan gerbangmu 3.'},
 {n:'Void Reaper',s:'SHADOW',c:5,a:6,h:7,hue:275,icon:'barong',t:'Fear: musuh -2 serang.'},
 {n:'Flame Archer',s:'LEGION',c:1,a:3,h:2,hue:24,icon:'sate',t:'Serang dulu sebelum dibalas.'},
 {n:'Storm Assassin',s:'STORM',c:4,a:5,h:4,hue:210,icon:'keris',t:'Tembus pertahanan.'},
 {n:'Goblin Trickster',s:'SHADOW',c:2,a:3,h:3,hue:100,icon:'tuyul',t:'Curi 1 energi lawan.'},
 {n:'Chrono Golem',s:'ARCANE',c:3,a:1,h:8,hue:280,icon:'wheel',t:'Tarik 1 kartu tiap ronde.'},
 {n:'Aether King',s:'ARCANE',c:6,a:7,h:6,hue:45,icon:'king',t:'Semua kawan +1/+1.'}];
function cardTex(cd){return cnv(384,540,(g,w,h)=>{
 const grd=g.createLinearGradient(0,0,0,h);grd.addColorStop(0,`hsl(${cd.hue},58%,30%)`);grd.addColorStop(1,`hsl(${cd.hue},64%,13%)`);
 g.fillStyle=grd;g.fillRect(0,0,w,h);
 // langit + bulan + siluet tenda
 g.fillStyle='rgba(255,233,190,.92)';g.beginPath();g.arc(w*.78,86,30,0,7);g.fill();
 g.fillStyle='rgba(0,0,0,.32)';for(let i=0;i<4;i++){const x=i*105-14;g.beginPath();g.moveTo(x,300);g.lineTo(x+52,238);g.lineTo(x+104,300);g.fill();}
 // ikon besar
 g.save();g.translate(w/2,196);g.fillStyle=`hsl(${cd.hue},85%,72%)`;g.strokeStyle=`hsl(${cd.hue},85%,72%)`;g.lineWidth=13;g.lineCap='round';
 if(cd.icon==='keris'){g.beginPath();for(let i=0;i<=20;i++){const y=86-i*8.6,x=Math.sin(i*.85)*17; i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();
  g.fillRect(-34,84,68,13);g.beginPath();g.arc(0,116,17,0,7);g.fill();}
 else if(cd.icon==='sate'){for(let k=-1;k<=1;k++){g.save();g.rotate(k*.28);g.fillRect(-4,-96,8,210);
   for(let i=0;i<4;i++){g.beginPath();g.ellipse(0,-66+i*40,27,19,0,0,7);g.fill();}g.restore();}}
 else if(cd.icon==='wheel'){g.beginPath();g.arc(0,0,84,0,7);g.stroke();
  for(let i=0;i<8;i++){const a=i/8*6.283;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*84,Math.sin(a)*84);g.stroke();
   g.beginPath();g.arc(Math.cos(a)*84,Math.sin(a)*84,15,0,7);g.fill();}g.beginPath();g.moveTo(-58,118);g.lineTo(0,0);g.lineTo(58,118);g.stroke();}
 else if(cd.icon==='food'){g.beginPath();g.ellipse(0,42,96,30,0,0,7);g.fill();
  g.beginPath();g.moveTo(-96,42);g.quadraticCurveTo(0,118,96,42);g.fill();
  g.beginPath();g.moveTo(0,38);g.quadraticCurveTo(-52,-40,0,-78);g.quadraticCurveTo(52,-40,0,38);g.fill();}
 else{ // wajah karakter / barong / jawara / tuyul / raja
  g.beginPath();g.ellipse(0,6,74,88,0,0,7);g.fill();
  g.fillStyle=`hsl(${cd.hue},60%,16%)`;
  g.beginPath();g.ellipse(-28,-16,13,17,0,0,7);g.ellipse(28,-16,13,17,0,0,7);g.fill();
  g.strokeStyle=`hsl(${cd.hue},60%,16%)`;g.lineWidth=10;g.beginPath();g.arc(0,34,34,.25,2.89);g.stroke();
  if(cd.icon==='barong'){g.fillStyle=`hsl(${cd.hue},85%,72%)`;
   for(let i=0;i<9;i++){const a=-2.7+i*.42;g.save();g.rotate(a);g.beginPath();g.moveTo(-11,-82);g.lineTo(0,-138);g.lineTo(11,-82);g.fill();g.restore();}}
  if(cd.icon==='king'){g.fillStyle='#ffd24a';g.beginPath();g.moveTo(-62,-64);g.lineTo(-62,-116);g.lineTo(-30,-84);
   g.lineTo(0,-128);g.lineTo(30,-84);g.lineTo(62,-116);g.lineTo(62,-64);g.fill();}
  if(cd.icon==='silat'){g.strokeStyle=`hsl(${cd.hue},85%,72%)`;g.lineWidth=15;
   g.beginPath();g.moveTo(-96,104);g.quadraticCurveTo(0,40,96,104);g.stroke();}}
 g.restore();
 // bingkai emas + nama + suku + teks
 g.strokeStyle='#e8c46e';g.lineWidth=10;g.strokeRect(9,9,w-18,h-18);
 g.strokeStyle='rgba(232,196,110,.6)';g.lineWidth=3;g.strokeRect(24,24,w-48,h-48);
 g.fillStyle='rgba(20,9,3,.88)';g.fillRect(24,326,w-48,64);g.fillRect(24,404,w-48,86);
 g.fillStyle='#ffd98a';g.font='bold 37px Georgia';g.textAlign='center';g.fillText(cd.n,w/2,366);
 g.font='bold 19px Georgia';g.fillStyle=`hsl(${cd.hue},85%,74%)`;g.fillText('— '+cd.s+' —',w/2,386);
 g.fillStyle='#f3ddba';g.font='italic 24px Georgia';
 const words=cd.t.split(' ');let line='',yy=440;
 for(const wd of words){if((line+' '+wd).length>24){g.fillText(line,w/2,yy);yy+=31;line=wd;}else line=line?line+' '+wd:wd;}
 g.fillText(line,w/2,yy);
 // permata biaya + serang/nyawa
 const gem=(x,y,r,col,txt)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();
  g.strokeStyle='#ffe9b0';g.lineWidth=4;g.stroke();g.fillStyle='#fff';g.font='bold 40px Georgia';g.fillText(txt,x,y+14);};
 gem(52,52,34,'#2563eb',cd.c);gem(52,h-52,34,'#b45309',cd.a);gem(w-52,h-52,34,'#be123c',cd.h);
 g.font='bold 17px Georgia';g.fillStyle='#ffe9b0';g.fillText('⚡',52,30);
});}
const texCache=CARDS.map(cardTex);
function makeCard(i,scale=1){const grp=new THREE.Group();
 const body=new THREE.Mesh(new THREE.BoxGeometry(1.72,2.42,.07),
  [0,0,0,0,0,0].map((_,k)=>new THREE.MeshStandardMaterial({map:k===4?texCache[i]:undefined,
   color:k===4?0xffffff:0x3a2410,roughness:.55})));
 body.castShadow=true;grp.add(body);grp.scale.setScalar(scale);return grp;}

// papan: kartu berdiri berhadapan di 3 jalur
const board=[[0,2],[3,5],[6,1]];
board.forEach((pair,lane)=>{const x=(lane-1)*4.9;
 const mine=makeCard(pair[0],1.06);mine.position.set(x,1.42,2.15);mine.rotation.x=-.10;scene.add(mine);
 const foe=makeCard(pair[1],1.06);foe.position.set(x,1.42,-2.15);foe.rotation.y=Math.PI;foe.rotation.x=.10;scene.add(foe);});
// tangan pemain melengkung di bawah
[4,7,2,5,0].forEach((ci,i)=>{const c=makeCard(ci,1.22);const a=(i-2)*.30;
 c.position.set(Math.sin(a)*8.6,1.05,6.9-Math.abs(i-2)*.34);c.rotation.set(-.52,-a*.55,a*.38);scene.add(c);});
// dek + tumpukan buang
[[8.9,3.4],[8.9,5.6]].forEach(p=>{const d=new THREE.Mesh(new THREE.BoxGeometry(1.72,.5,2.42),
 new THREE.MeshStandardMaterial({color:0x5b2a6e,roughness:.6}));d.position.set(p[0],.42,p[1]);d.castShadow=true;scene.add(d);});

// --- lawan: Kael, Void Champion (manusia halus) ---
const opp=new THREE.Group();
const skin=new THREE.MeshStandardMaterial({color:0xc98a5e,roughness:.62});
const shirt=new THREE.MeshStandardMaterial({color:0x2c2450,roughness:.85});
const torsoPts=[];for(let i=0;i<=10;i++){const t=i/10;torsoPts.push(new THREE.Vector2(.62+Math.sin(t*2.6)*.30,t*1.9));}
const torso=new THREE.Mesh(new THREE.LatheGeometry(torsoPts,26),shirt);torso.castShadow=true;opp.add(torso);
const vest=new THREE.Mesh(new THREE.CylinderGeometry(.86,.98,1.05,26,1,true),
 new THREE.MeshStandardMaterial({color:0x6d28a8,roughness:.65,metalness:.3,side:THREE.DoubleSide}));
vest.position.y=1.32;opp.add(vest);
const head=new THREE.Mesh(new THREE.SphereGeometry(.62,30,24),skin);
head.scale.set(.92,1.08,.96);head.position.y=2.62;head.castShadow=true;opp.add(head);
const hair=new THREE.Mesh(new THREE.SphereGeometry(.65,26,18,0,6.29,0,1.75),
 new THREE.MeshStandardMaterial({color:0x1c1210,roughness:.92}));
hair.scale.set(.94,1.05,.98);hair.position.y=2.70;opp.add(hair);
for(let i=-2;i<=2;i++){const spike=new THREE.Mesh(new THREE.ConeGeometry(.13,.62-Math.abs(i)*.09,8),
 new THREE.MeshStandardMaterial({color:0x9b5de5,emissive:0x6d28a8,emissiveIntensity:.8,roughness:.3,metalness:.4}));
 spike.position.set(i*.24,3.34-Math.abs(i)*.05,-.05);spike.rotation.z=-i*.16;opp.add(spike);}
[-.21,.21].forEach(x=>{const eye=new THREE.Mesh(new THREE.SphereGeometry(.065,14,12),
 new THREE.MeshStandardMaterial({color:0x140c08,roughness:.25}));eye.position.set(x,2.68,.55);opp.add(eye);
 const brow=new THREE.Mesh(new THREE.BoxGeometry(.24,.05,.05),
  new THREE.MeshStandardMaterial({color:0x1c1210}));brow.position.set(x,2.84,.56);brow.rotation.z=x<0?.22:-.22;opp.add(brow);});
const nose=new THREE.Mesh(new THREE.SphereGeometry(.10,14,12),skin);
nose.scale.set(.8,1.25,.9);nose.position.set(0,2.52,.60);opp.add(nose);
const smile=new THREE.Mesh(new THREE.TorusGeometry(.20,.035,10,22,2.4),
 new THREE.MeshStandardMaterial({color:0x6e3524,roughness:.6}));
smile.position.set(0,2.34,.55);smile.rotation.z=3.49;opp.add(smile);
[-1,1].forEach(s=>{const arm=new THREE.Group();arm.position.set(s*.88,1.78,0);
 const up=new THREE.Mesh(new THREE.CylinderGeometry(.20,.16,1.05,16),shirt);
 up.position.y=-.5;up.castShadow=true;arm.add(up);
 const hand=new THREE.Mesh(new THREE.SphereGeometry(.21,18,14),skin);
 hand.scale.set(.85,1.15,.9);hand.position.set(0,-1.12,.12);arm.add(hand);
 for(let f=0;f<4;f++){const fg=new THREE.Mesh(new THREE.CylinderGeometry(.045,.04,.30,8),skin);
  fg.position.set(-.12+f*.08,-1.34,.20);fg.rotation.x=.7;arm.add(fg);}
 arm.rotation.z=s*.62;arm.rotation.x=-.55;opp.add(arm);});
opp.position.set(-6.9,.15,-7.9);opp.scale.setScalar(1.28);scene.add(opp);

// --- latar arena langit: menara kristal, orb cahaya, portal ---
for(let i=0;i<7;i++){const x=-15+i*5;if(Math.abs(x)<3.4)continue;
 const stall=new THREE.Group();
 const box=new THREE.Mesh(new THREE.BoxGeometry(3.6,2.4,2.2),
  new THREE.MeshStandardMaterial({color:0x6b5a6e,roughness:.92}));
 box.position.y=1.2;stall.add(box);
 const awnTex=cnv(256,128,(g,w,h)=>{for(let k=0;k<8;k++){g.fillStyle=k%2?'#e8e0cc':`hsl(${i*47%360},62%,44%)`;g.fillRect(k*w/8,0,w/8,h);}});
 const awn=new THREE.Mesh(new THREE.ConeGeometry(2.9,1.7,4),new THREE.MeshStandardMaterial({color:new THREE.Color().setHSL(i/7,.55,.42),roughness:.55,emissive:new THREE.Color().setHSL(i/7,.7,.28),emissiveIntensity:.55,flatShading:true}));
 awn.position.set(0,3.45,0);awn.rotation.y=Math.PI/4;stall.add(awn);
 const win=new THREE.Mesh(new THREE.PlaneGeometry(.85,1.15),new THREE.MeshBasicMaterial({color:0xffc46b}));
 win.position.set(0,1.35,1.12);stall.add(win);
 const lamp=new THREE.Mesh(new THREE.SphereGeometry(.30,16,12),
  new THREE.MeshStandardMaterial({color:0xffc46b,emissive:0xff9a2e,emissiveIntensity:2.2}));
 lamp.position.set(0,2.25,1.25);stall.add(lamp);
 stall.position.set(x,0,-13.5-Math.abs(i-3)*.8);stall.rotation.y=(i-3)*-.07;scene.add(stall);}
const bulbGeo=new THREE.SphereGeometry(.11,10,8);
const bulbMat=new THREE.MeshStandardMaterial({color:0xffd98a,emissive:0xffb03a,emissiveIntensity:2.6});
for(let row=0;row<3;row++){const z=-9-row*2.6,y=6.4+row*.7;
 for(let i=0;i<=30;i++){const t=i/30,x=-16+t*32;
  const b=new THREE.Mesh(bulbGeo,bulbMat);b.position.set(x,y-Math.sin(t*Math.PI)*.85,z);scene.add(b);}}
const wheel=new THREE.Group();
const rimW=new THREE.Mesh(new THREE.TorusGeometry(4.6,.09,10,48),
 new THREE.MeshStandardMaterial({color:0x8a5a9e,roughness:.5,metalness:.4,emissive:0x5b2a7e,emissiveIntensity:.5}));
wheel.add(rimW);
for(let i=0;i<8;i++){const a=i/8*6.283;
 const cab=new THREE.Mesh(new THREE.BoxGeometry(.72,.72,.72),
  new THREE.MeshStandardMaterial({color:new THREE.Color().setHSL(i/8,.65,.55),emissive:new THREE.Color().setHSL(i/8,.8,.4),emissiveIntensity:.75,roughness:.6}));
 cab.position.set(Math.cos(a)*4.6,Math.sin(a)*4.6,0);wheel.add(cab);}
wheel.position.set(-13.5,5.4,-19);scene.add(wheel);
// lampion gantung dekat kamera
[-8.5,8.5].forEach(x=>{const l=new THREE.Mesh(new THREE.SphereGeometry(.55,20,16),
 new THREE.MeshStandardMaterial({color:0xd94f3d,emissive:0xb02a18,emissiveIntensity:1.15,roughness:.7}));
 l.scale.y=.82;l.position.set(x,5.6,2.5);scene.add(l);});

// --- MOMEN FUSION LEGENDARIS: naga 3D keluar dari kartu tengah ---
const dragon=new THREE.Group();
const dMat=new THREE.MeshStandardMaterial({color:0xb33a1e,roughness:.48,metalness:.22,emissive:0x5e1408,emissiveIntensity:.55});
const bellyMat=new THREE.MeshStandardMaterial({color:0xf2c078,roughness:.7});
const wingMat=new THREE.MeshStandardMaterial({color:0xe06a2e,roughness:.6,side:THREE.DoubleSide,emissive:0x7e2a0c,emissiveIntensity:.5,transparent:true,opacity:.94});
for(let i=0;i<9;i++){const t=i/8;const seg=new THREE.Mesh(new THREE.SphereGeometry(.52-t*.30,18,14),dMat);
 seg.scale.set(1,.88,1.25);seg.position.set(Math.sin(t*2.4)*.55,t*2.5,-t*1.15);seg.castShadow=true;dragon.add(seg);
 const bel=new THREE.Mesh(new THREE.SphereGeometry(.40-t*.22,14,10),bellyMat);
 bel.scale.set(.82,.7,1.1);bel.position.set(seg.position.x,seg.position.y-.20,seg.position.z+.20);dragon.add(bel);
 const spike=new THREE.Mesh(new THREE.ConeGeometry(.13,.44,8),bellyMat);
 spike.position.set(seg.position.x,seg.position.y+.48-t*.2,seg.position.z-.12);spike.rotation.x=-.5;dragon.add(spike);}
const dHead=new THREE.Group();dHead.position.set(.62,2.72,-1.35);
const skull=new THREE.Mesh(new THREE.SphereGeometry(.52,22,18),dMat);skull.scale.set(.88,.82,1.25);skull.castShadow=true;dHead.add(skull);
const snout=new THREE.Mesh(new THREE.CylinderGeometry(.24,.38,.85,14),dMat);
snout.rotation.x=Math.PI/2.25;snout.position.set(0,-.10,.62);dHead.add(snout);
const jaw=new THREE.Mesh(new THREE.CylinderGeometry(.17,.28,.78,12),bellyMat);
jaw.rotation.x=Math.PI/2.05;jaw.position.set(0,-.34,.56);dHead.add(jaw);
[-1,1].forEach(s=>{const horn=new THREE.Mesh(new THREE.ConeGeometry(.11,.78,10),bellyMat);
 horn.position.set(s*.34,.42,-.34);horn.rotation.set(-.85,0,s*.35);dHead.add(horn);
 const eye=new THREE.Mesh(new THREE.SphereGeometry(.085,12,10),
  new THREE.MeshStandardMaterial({color:0xffd24a,emissive:0xff9a00,emissiveIntensity:2.6}));
 eye.position.set(s*.34,.16,.38);dHead.add(eye);
 for(let k=0;k<3;k++){const tooth=new THREE.Mesh(new THREE.ConeGeometry(.045,.20,7),
  new THREE.MeshStandardMaterial({color:0xfff6dd,roughness:.35}));
  tooth.position.set(s*(.10+k*.09),-.34,.48+k*.24);tooth.rotation.x=Math.PI;dHead.add(tooth);}});
dragon.add(dHead);
[-1,1].forEach(s=>{const wing=new THREE.Group();wing.position.set(s*.42,1.95,-.55);
 const shape=new THREE.Shape();shape.moveTo(0,0);shape.lineTo(s*2.9,1.15);shape.lineTo(s*2.35,.18);
 shape.lineTo(s*2.95,-.42);shape.lineTo(s*1.55,-.28);shape.lineTo(s*1.7,-.95);shape.lineTo(0,-.55);shape.closePath();
 const mem=new THREE.Mesh(new THREE.ShapeGeometry(shape),wingMat);mem.castShadow=true;wing.add(mem);
 for(let k=0;k<3;k++){const bone=new THREE.Mesh(new THREE.CylinderGeometry(.045,.03,2.9-k*.35,8),dMat);
  bone.position.set(s*(1.35-k*.18),.55-k*.42,0);bone.rotation.z=s*(1.18-k*.38);wing.add(bone);}
 wing.rotation.set(-.18,s*-.22,s*.30);dragon.add(wing);});
const tailTip=new THREE.Mesh(new THREE.ConeGeometry(.34,.85,4),bellyMat);
tailTip.position.set(-.15,-.35,.35);tailTip.rotation.set(.7,0,.8);dragon.add(tailTip);
dragon.position.set(0,1.55,.6);dragon.rotation.y=Math.PI-.25;dragon.scale.setScalar(1.12);scene.add(dragon);
// semburan api + ledakan aether fusion
const fireGeo=new THREE.BufferGeometry();const fp=[];
for(let i=0;i<420;i++){const t=rnd();fp.push(.75+(rnd()-.5)*t*1.5,3.75-t*1.15+(rnd()-.5)*t*.8,.55+t*4.6);}
fireGeo.setAttribute('position',new THREE.Float32BufferAttribute(fp,3));
const fire=new THREE.Points(fireGeo,new THREE.PointsMaterial({color:0xff8a2a,size:.17,transparent:true,opacity:.92,blending:THREE.AdditiveBlending,depthWrite:false}));
scene.add(fire);
const burstGeo=new THREE.BufferGeometry();const bp=[];
for(let i=0;i<520;i++){const a=rnd()*6.283,r=.5+rnd()*3.4;bp.push(Math.cos(a)*r,1.25+rnd()*3.6,.6+Math.sin(a)*r*.55);}
burstGeo.setAttribute('position',new THREE.Float32BufferAttribute(bp,3));
scene.add(new THREE.Points(burstGeo,new THREE.PointsMaterial({color:0xc084fc,size:.14,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false})));
const ring=new THREE.Mesh(new THREE.TorusGeometry(2.25,.07,10,64),
 new THREE.MeshStandardMaterial({color:0xc084fc,emissive:0x9333ea,emissiveIntensity:2.4,roughness:.3}));
ring.position.set(0,1.05,.6);ring.rotation.x=Math.PI/2;scene.add(ring);
// kristal jalur + batu melayang arena senja
for(let i=0;i<3;i++){const x=(i-1)*4.9;
 [-4.4,4.4].forEach(z=>{const cry=new THREE.Mesh(new THREE.ConeGeometry(.42,1.7,6),
  new THREE.MeshStandardMaterial({color:laneCols[i],emissive:laneCols[i],emissiveIntensity:1.15,roughness:.22,metalness:.25,transparent:true,opacity:.92}));
  cry.position.set(x,1.0,z);cry.rotation.z=(rnd()-.5)*.25;cry.castShadow=true;scene.add(cry);});}
for(let i=0;i<16;i++){const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.5+rnd()*1.5,0),
 new THREE.MeshStandardMaterial({color:0x5a4a52,roughness:.95,flatShading:true}));
 const a=rnd()*6.283;rock.position.set(Math.cos(a)*(17+rnd()*13),-2+rnd()*9,-8-Math.abs(Math.sin(a))*14);
 rock.rotation.set(rnd()*3,rnd()*3,rnd()*3);scene.add(rock);}
const sunDisc=new THREE.Mesh(new THREE.CircleGeometry(3.4,40),
 new THREE.MeshBasicMaterial({color:0xffb066}));
sunDisc.position.set(9,7.5,-34);scene.add(sunDisc);

document.getElementById('oppHand').textContent='• 🃏 5 kartu';
document.getElementById('deckInfo').textContent='Dek 15 • Buang 2 • Combo Legion x2 🔥';
document.getElementById('hint').textContent='🔥 FUSION LEGENDARIS! Dragon Knight + Flame Archer = AETHER DRAGON!';
const qs=new URLSearchParams(location.search);
if(qs.get('shot'))document.getElementById('overlay').style.display='none';
document.getElementById('startBtn').onclick=()=>document.getElementById('overlay').style.display='none';

let t=0;
function loop(){requestAnimationFrame(loop);t+=.016;
 opp.position.y=.15+Math.sin(t*1.7)*.05;opp.rotation.y=Math.sin(t*.6)*.07;dragon.position.y=1.55+Math.sin(t*2.1)*.14;dragon.rotation.y=Math.PI-.25+Math.sin(t*.9)*.08;ring.rotation.z=t*.8;ring.scale.setScalar(1+Math.sin(t*3.2)*.05);
 wheel.rotation.z=t*.12;glow.intensity=1.05+Math.sin(t*7)*.08;
 renderer.render(scene,cam);}
console.log('STAGE loop();');
loop();
addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
window.__PM={mockup:true,cards:CARDS.map(c=>c.n)};
