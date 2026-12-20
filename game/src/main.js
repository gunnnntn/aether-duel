// AETHER DUEL — MOCKUP TAMPILAN v2 (contoh konsep, BUKAN full build)
// Blueprint terkunci: duel 3 jalur kristal Api/Es/Badai, arena batu kuno melayang
// di atas awan senja, kubu Olympus/Laut/Dunia Bawah, fusion + legendaris mitos
// Yunani wujud 3D keluar dari kartu, rarity common/rare/epic/legendary,
// pertandingan 7-15 menit, balance berbasis damage, tanpa gacha.
const cv=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0x5e3a5c,48,135);
const cam=new THREE.PerspectiveCamera(47,innerWidth/innerHeight,.1,400);
cam.position.set(0,11.8,17.6);cam.lookAt(0,.6,-2.2);

// ---------- cahaya senja (standar Lantern: ACES, sun rendah, bayangan lembut) ----------
scene.add(new THREE.HemisphereLight(0xffc9a3,0x2c1c3e,1.05));
const sun=new THREE.DirectionalLight(0xff9a4e,3.1);
sun.position.set(-26,15,-30);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-20;sun.shadow.camera.right=20;
sun.shadow.camera.top=20;sun.shadow.camera.bottom=-20;
sun.shadow.camera.near=4;sun.shadow.camera.far=110;
sun.shadow.bias=-0.0004;sun.shadow.normalBias=.03;
scene.add(sun);
const fill=new THREE.DirectionalLight(0x9db8ff,.55);fill.position.set(18,20,24);scene.add(fill);
const warm=new THREE.PointLight(0xff8a3c,220,60,2);warm.position.set(0,7,-14);scene.add(warm);

// ---------- util tekstur prosedural ----------
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
function cnv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;
 fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);
 t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function speckle(g,w,h,n,cols,aMax,sMax){for(let i=0;i<n;i++){
 g.fillStyle=cols[(rnd()*cols.length)|0];g.globalAlpha=rnd()*aMax;
 const s=1+rnd()*sMax;g.fillRect(rnd()*w,rnd()*h,s,s);}g.globalAlpha=1;}

const stoneTex=cnv(512,512,(g,w,h)=>{g.fillStyle='#6e5f68';g.fillRect(0,0,w,h);
 const rows=6;for(let r=0;r<rows;r++){const y=r*h/rows,off=(r%2)*64;
  for(let x=-1;x<5;x++){const bx=x*128+off;
   g.fillStyle=`hsl(${22+rnd()*20},${10+rnd()*8}%,${33+rnd()*13}%)`;
   g.fillRect(bx+3,y+3,122,h/rows-6);
   g.fillStyle='rgba(255,220,190,.10)';g.fillRect(bx+3,y+3,122,5);
   g.fillStyle='rgba(10,4,16,.35)';g.fillRect(bx+3,y+h/rows-8,122,5);}}
 speckle(g,w,h,5200,['#2e2230','#8d7a84','#c9a98e','#4a3a48'],.30,3);
 g.strokeStyle='rgba(24,14,26,.55)';g.lineWidth=1.4;
 for(let i=0;i<26;i++){g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);
  for(let k=0;k<5;k++){x+=rnd()*46-23;y+=rnd()*30-6;g.lineTo(x,y);}g.stroke();}});
stoneTex.wrapS=stoneTex.wrapT=THREE.RepeatWrapping;
const marbleTex=cnv(512,512,(g,w,h)=>{g.fillStyle='#4c4258';g.fillRect(0,0,w,h);
 for(let i=0;i<90;i++){g.strokeStyle=`rgba(${170+rnd()*60},${150+rnd()*50},${190+rnd()*40},${.05+rnd()*.13})`;
  g.lineWidth=.8+rnd()*2.4;g.beginPath();let x=rnd()*w,y=0;g.moveTo(x,y);
  while(y<h){y+=26+rnd()*40;x+=rnd()*44-22;g.lineTo(x,y);}g.stroke();}
 speckle(g,w,h,2600,['#241a30','#6d5f7e','#a08bb0'],.25,2.6);});
marbleTex.wrapS=marbleTex.wrapT=THREE.RepeatWrapping;
const rockTex=cnv(512,512,(g,w,h)=>{g.fillStyle='#57434e';g.fillRect(0,0,w,h);
 for(let i=0;i<130;i++){const x=rnd()*w,y=rnd()*h,r=18+rnd()*72;
  const gr=g.createRadialGradient(x,y,2,x,y,r);
  gr.addColorStop(0,`hsla(${18+rnd()*24},18%,${25+rnd()*19}%,.55)`);
  gr.addColorStop(1,'hsla(285,16%,20%,0)');g.fillStyle=gr;
  g.beginPath();g.arc(x,y,r,0,7);g.fill();}
 speckle(g,w,h,7000,['#2a1c28','#7d6270','#b08a72','#3d2c3c'],.32,3.4);
 g.strokeStyle='rgba(16,8,18,.6)';
 for(let i=0;i<40;i++){g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);
  for(let k=0;k<4;k++){x+=rnd()*60-30;y+=rnd()*44;g.lineTo(x,y);}g.stroke();}});
rockTex.wrapS=rockTex.wrapT=THREE.RepeatWrapping;
const robeTex=cnv(512,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);
 gr.addColorStop(0,'#3d2660');gr.addColorStop(1,'#221238');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let x=0;x<w;x+=7){g.fillStyle=`rgba(0,0,0,${.10+Math.abs(Math.sin(x*.055))*.20})`;g.fillRect(x,0,4,h);
  g.fillStyle='rgba(196,160,255,.07)';g.fillRect(x+4,0,2,h);}
 g.fillStyle='rgba(255,217,138,.85)';
 for(let i=0;i<70;i++){const x=rnd()*w,y=rnd()*h,r=2+rnd()*4;
  g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r*.32,y-r*.32);g.lineTo(x+r,y);g.lineTo(x+r*.32,y+r*.32);
  g.lineTo(x,y+r);g.lineTo(x-r*.32,y+r*.32);g.lineTo(x-r,y);g.lineTo(x-r*.32,y-r*.32);g.fill();}
 g.strokeStyle='rgba(255,217,138,.5)';g.lineWidth=3;
 for(let i=0;i<14;i++){const x=30+rnd()*(w-60),y=40+rnd()*(h-80);
  g.beginPath();g.arc(x,y,9+rnd()*7,0,7);g.stroke();}});
robeTex.wrapS=robeTex.wrapT=THREE.RepeatWrapping;
const scaleTex=cnv(512,512,(g,w,h)=>{g.fillStyle='#8e2f16';g.fillRect(0,0,w,h);
 const sw=42,sh=34;
 for(let r=0;r<h/sh+1;r++)for(let c=-1;c<w/sw+1;c++){
  const x=c*sw+(r%2)*sw/2,y=r*sh;
  const gr=g.createRadialGradient(x+sw/2,y+6,3,x+sw/2,y+sh,sw*.72);
  gr.addColorStop(0,`hsl(${16+rnd()*14},72%,${40+rnd()*14}%)`);
  gr.addColorStop(.75,`hsl(${10+rnd()*10},70%,26%)`);gr.addColorStop(1,'#4a1408');
  g.fillStyle=gr;g.beginPath();g.arc(x+sw/2,y,sw/2,0,Math.PI);g.fill();
  g.strokeStyle='rgba(255,170,90,.35)';g.lineWidth=1.6;g.stroke();}
 speckle(g,w,h,1500,['#ffd9a0','#3a0e04'],.22,2.4);});
scaleTex.wrapS=scaleTex.wrapT=THREE.RepeatWrapping;scaleTex.repeat.set(3,3);
const cloudTex=cnv(256,160,(g,w,h)=>{g.clearRect(0,0,w,h);
 for(let i=0;i<46;i++){const x=30+rnd()*(w-60),y=52+rnd()*(h-86),r=16+rnd()*42;
  const gr=g.createRadialGradient(x,y-r*.25,2,x,y,r);
  gr.addColorStop(0,'rgba(255,226,205,.34)');gr.addColorStop(.6,'rgba(244,190,190,.18)');
  gr.addColorStop(1,'rgba(244,190,190,0)');g.fillStyle=gr;
  g.beginPath();g.arc(x,y,r,0,7);g.fill();}});

// ---------- langit senja + matahari ----------
const sky=new THREE.Mesh(new THREE.SphereGeometry(190,32,20),new THREE.ShaderMaterial({
 side:THREE.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 vP;void main(){float t=clamp(normalize(vP).y*1.35+.28,0.,1.);
  vec3 low=vec3(.92,.42,.24),mid=vec3(.42,.20,.42),top=vec3(.09,.07,.26);
  vec3 c=t<.42?mix(low,mid,t/.42):mix(mid,top,(t-.42)/.58);
  vec3 d=normalize(vP);vec3 s=normalize(vec3(-.55,.20,-.81));
  float g=max(dot(d,s),0.);c+=vec3(1.,.55,.25)*pow(g,26.)*.55+vec3(1.,.72,.42)*pow(g,240.)*1.6;
  gl_FragColor=vec4(c,1.);}`}));
scene.add(sky);

// awan di bawah + sekitar arena
const cloudMat=new THREE.SpriteMaterial({map:cloudTex,color:0xeab9c6,transparent:true,opacity:.9,depthWrite:false,fog:false});
for(let i=0;i<64;i++){const sp=new THREE.Sprite(cloudMat);
 const a=rnd()*Math.PI*2,r=24+rnd()*62;
 sp.position.set(Math.cos(a)*r,-13-rnd()*13,Math.sin(a)*r*.72-20);
 const s=26+rnd()*38;sp.scale.set(s,s*.42,1);scene.add(sp);}
for(let i=0;i<20;i++){const sp=new THREE.Sprite(cloudMat);
 const a=i/20*Math.PI*2+rnd()*.25,r=19+rnd()*13;
 sp.position.set(Math.cos(a)*r,-7.4-rnd()*2.2,Math.sin(a)*r*.7-6);
 const s=17+rnd()*13;sp.scale.set(s,s*.38,1);scene.add(sp);}
for(let i=0;i<14;i++){const sp=new THREE.Sprite(cloudMat);
 sp.position.set(-52+i*8+rnd()*5,-10.5-rnd()*3,-40-rnd()*16);
 const s=30+rnd()*22;sp.scale.set(s,s*.4,1);scene.add(sp);}

// ---------- arena batu kuno melayang ----------
const arena=new THREE.Group();scene.add(arena);
const stoneMat=new THREE.MeshStandardMaterial({map:stoneTex,roughness:.94});
const marbleMat=new THREE.MeshStandardMaterial({map:marbleTex,roughness:.62,metalness:.08});
const rockMat=new THREE.MeshStandardMaterial({map:rockTex,roughness:1,flatShading:true});
const goldMat=new THREE.MeshStandardMaterial({color:0xc9973f,roughness:.34,metalness:.85,emissive:0x4a2c05,emissiveIntensity:.35});

const deck=new THREE.Mesh(new THREE.CylinderGeometry(12.6,13.4,1.15,9),stoneMat);
deck.position.y=-.58;deck.receiveShadow=true;deck.castShadow=true;arena.add(deck);
const floor=new THREE.Mesh(new THREE.CylinderGeometry(12.15,12.15,.22,9),marbleMat);
floor.position.y=.02;floor.receiveShadow=true;arena.add(floor);
const rimRing=new THREE.Mesh(new THREE.TorusGeometry(12.35,.17,10,9),goldMat);
rimRing.rotation.x=Math.PI/2;rimRing.rotation.z=Math.PI/9;rimRing.position.y=.10;arena.add(rimRing);
// underside: kerucut batu terbalik berlapis + kristal aether menggantung
const under=new THREE.Mesh(new THREE.ConeGeometry(11.6,9.5,9,5),rockMat);
under.rotation.x=Math.PI;under.rotation.y=Math.PI/9;under.position.y=-5.85;arena.add(under);
const under2=new THREE.Mesh(new THREE.ConeGeometry(6.4,7,7,4),rockMat);
under2.rotation.x=Math.PI;under2.position.y=-12.4;arena.add(under2);
const heartCry=new THREE.Mesh(new THREE.OctahedronGeometry(1.15,0),
 new THREE.MeshStandardMaterial({color:0xb478ff,emissive:0x8b3dff,emissiveIntensity:2.2,roughness:.15,metalness:.2,transparent:true,opacity:.95}));
heartCry.scale.y=1.9;heartCry.position.y=-16.6;arena.add(heartCry);
// rune ring besar di lantai
const runeRingTex=cnv(1024,1024,(g,w,h)=>{g.clearRect(0,0,w,h);
 g.strokeStyle='rgba(255,205,120,.9)';
 [492,452,330].forEach((r,i)=>{g.lineWidth=i===1?3:6;g.beginPath();g.arc(512,512,r,0,7);g.stroke();});
 g.fillStyle='rgba(255,220,150,.95)';g.font='bold 44px Georgia';g.textAlign='center';g.textBaseline='middle';
 const runes='ᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟᚦᚢᚱ';
 for(let i=0;i<runes.length;i++){const a=i/runes.length*Math.PI*2;
  g.save();g.translate(512+Math.cos(a)*472,512+Math.sin(a)*472);g.rotate(a+Math.PI/2);
  g.fillText(runes[i],0,0);g.restore();}});
const runeRing=new THREE.Mesh(new THREE.CircleGeometry(11.7,48),
 new THREE.MeshBasicMaterial({map:runeRingTex,transparent:true,opacity:.34,depthWrite:false}));
runeRing.rotation.x=-Math.PI/2;runeRing.position.y=.145;arena.add(runeRing);

// pilar kuno patah di rim belakang + obor api
function column(x,z,hgt,broken){const grp=new THREE.Group();
 const base=new THREE.Mesh(new THREE.BoxGeometry(1.25,.5,1.25),stoneMat);
 base.position.y=.25;base.castShadow=base.receiveShadow=true;grp.add(base);
 const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.42,.5,hgt,14),stoneMat);
 shaft.position.y=.5+hgt/2;shaft.castShadow=true;grp.add(shaft);
 for(let i=0;i<8;i++){const flute=new THREE.Mesh(new THREE.BoxGeometry(.07,hgt,.07),rockMat);
  const a=i/8*Math.PI*2;flute.position.set(Math.cos(a)*.45,.5+hgt/2,Math.sin(a)*.45);grp.add(flute);}
 if(!broken){const cap=new THREE.Mesh(new THREE.BoxGeometry(1.2,.42,1.2),stoneMat);
  cap.position.y=.72+hgt;cap.castShadow=true;grp.add(cap);}
 else{const rub=new THREE.Mesh(new THREE.DodecahedronGeometry(.55,0),rockMat);
  rub.position.set(.85,.3,.4);rub.castShadow=true;grp.add(rub);}
 grp.position.set(x,.12,z);arena.add(grp);return grp;}
column(-11,-4.6,5.6,false);column(-9.2,-8.6,3.4,true);
column(11,-4.6,5.6,false);column(9.2,-8.6,4.4,false);
column(-11.6,.8,2.6,true);column(11.6,.8,3.1,true);
// obor di pilar depan-samping
const flameMat=new THREE.MeshBasicMaterial({color:0xff6a1a,transparent:true,opacity:.88,blending:THREE.AdditiveBlending,depthWrite:false});
[[-10.6,4.6],[10.6,4.6]].forEach(p=>{
 const bowl=new THREE.Mesh(new THREE.CylinderGeometry(.62,.3,.5,12),goldMat);
 bowl.position.set(p[0],1.55,p[1]);bowl.castShadow=true;arena.add(bowl);
 const post=new THREE.Mesh(new THREE.CylinderGeometry(.14,.22,1.5,10),stoneMat);
 post.position.set(p[0],.8,p[1]);arena.add(post);
 const flame=new THREE.Mesh(new THREE.ConeGeometry(.42,1.35,12),flameMat);
 flame.position.set(p[0],2.45,p[1]);arena.add(flame);
 const l=new THREE.PointLight(0xff8a3c,60,20,2);l.position.set(p[0],2.7,p[1]);arena.add(l);});

// pulau batu kecil melayang jauh (tanpa rumah/atap)
for(let i=0;i<13;i++){const isl=new THREE.Group();
 const top=new THREE.Mesh(new THREE.CylinderGeometry(1.4+rnd()*1.8,1.1+rnd()*1.4,.7,7),rockMat);
 isl.add(top);
 const tip=new THREE.Mesh(new THREE.ConeGeometry(1.1+rnd()*1.3,2.6+rnd()*2.6,7),rockMat);
 tip.rotation.x=Math.PI;tip.position.y=-1.7;isl.add(tip);
 if(rnd()>.42){const cry=new THREE.Mesh(new THREE.OctahedronGeometry(.42+rnd()*.4,0),
   new THREE.MeshStandardMaterial({color:0x9fd8ff,emissive:0x3d8bff,emissiveIntensity:1.5,roughness:.2,transparent:true,opacity:.92}));
  cry.scale.y=2.1;cry.position.y=1.05;cry.rotation.z=(rnd()-.5)*.4;isl.add(cry);}
 const a=(i/13)*Math.PI*2+rnd()*.3,r=46+rnd()*30;
 isl.position.set(Math.cos(a)*r,-11+rnd()*5,Math.sin(a)*r*.66-28);isl.scale.setScalar(.65);
 isl.rotation.y=rnd()*3;scene.add(isl);}

// ---------- 3 jalur kristal: API / ES / BADAI ----------
const LANES=[
 {name:'API',x:-4.9,col:0xff6a26,css:'#ff8a3c',hpFoe:22,hpMine:30},
 {name:'ES',x:0,col:0x3ec6e0,css:'#6fe3ff',hpFoe:30,hpMine:26},
 {name:'BADAI',x:4.9,col:0xb478ff,css:'#c99aff',hpFoe:18,hpMine:30}];
function textSprite(txt,fg,bg,scale=1){const t=cnv(320,128,(g,w,h)=>{
  g.fillStyle=bg;const r=34;g.beginPath();g.roundRect(6,14,w-12,h-28,r);g.fill();
  g.strokeStyle=fg;g.lineWidth=5;g.stroke();
  g.fillStyle=fg;g.font='bold '+(txt.length>8?40:58)+'px Georgia';g.textAlign='center';g.textBaseline='middle';
  g.fillText(txt,w/2,h/2+3);});
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,depthTest:false}));sp.renderOrder=20;
 sp.scale.set(1.9*scale,.76*scale,1);return sp;}
const crystalMats=[];
function crystalCluster(lane,z,big){const grp=new THREE.Group();
 const mat=new THREE.MeshStandardMaterial({color:new THREE.Color(lane.col).multiplyScalar(.5),emissive:lane.col,
  emissiveIntensity:.95,roughness:.14,metalness:.25,transparent:true,opacity:.98,flatShading:true});
 crystalMats.push(mat);
 // alas batu + lengkung gerbang
 const plinth=new THREE.Mesh(new THREE.CylinderGeometry(big?1.35:1.05,big?1.6:1.25,.55,8),stoneMat);
 plinth.position.y=.28;plinth.castShadow=plinth.receiveShadow=true;grp.add(plinth);
 [-1,1].forEach(s=>{const pil=new THREE.Mesh(new THREE.BoxGeometry(.34,big?3.1:2.3,.34),stoneMat);
  pil.position.set(s*(big?1.18:.92),(big?3.1:2.3)/2+.4,0);pil.castShadow=true;grp.add(pil);
  const orb=new THREE.Mesh(new THREE.SphereGeometry(.17,12,10),
   new THREE.MeshStandardMaterial({color:lane.col,emissive:lane.col,emissiveIntensity:2.4,roughness:.2}));
  orb.position.set(s*(big?1.18:.92),(big?3.1:2.3)+.62,0);grp.add(orb);});
 const arch=new THREE.Mesh(new THREE.TorusGeometry(big?1.18:.92,.15,10,24,Math.PI),goldMat);
 arch.position.y=(big?3.1:2.3)+.4;arch.castShadow=true;grp.add(arch);
 // kristal utama + serpih samping
 const main=new THREE.Mesh(new THREE.OctahedronGeometry(big?.82:.62,0),mat);
 main.scale.y=2.15;main.position.y=big?2.05:1.62;main.castShadow=true;grp.add(main);
 [[-.72,.95,.5],[.74,1.2,-.45],[.45,.7,.75],[-.5,.62,-.7]].forEach(p=>{
  const sh=new THREE.Mesh(new THREE.OctahedronGeometry(.30,0),mat);
  sh.scale.y=1.9;sh.position.set(p[0]*(big?1:.8),p[1],p[2]*.4);sh.rotation.z=p[2]*.5;grp.add(sh);});
 const halo=new THREE.Mesh(new THREE.TorusGeometry(big?1.02:.8,.045,8,40),
  new THREE.MeshBasicMaterial({color:lane.col,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));
 halo.rotation.x=Math.PI/2.25;halo.position.y=big?2.0:1.6;grp.add(halo);
 grp.userData.halo=halo;
 const l=new THREE.PointLight(lane.col,big?95:55,15,2);l.position.y=2.2;grp.add(l);
 grp.position.set(lane.x,.13,z);arena.add(grp);return grp;}
LANES.forEach(lane=>{
 // strip jalur marmer berwarna + garis tepi menyala
 const strip=new THREE.Mesh(new THREE.BoxGeometry(3.9,.14,12.6),
  new THREE.MeshStandardMaterial({map:marbleTex,color:new THREE.Color(lane.col).lerp(new THREE.Color(0x8a7a8e),.55),
   roughness:.55,emissive:lane.col,emissiveIntensity:.08}));
 strip.position.set(lane.x,.20,-.4);strip.receiveShadow=true;arena.add(strip);
 [-1.98,1.98].forEach(dx=>{const edge=new THREE.Mesh(new THREE.BoxGeometry(.13,.17,12.6),
   new THREE.MeshStandardMaterial({color:lane.col,emissive:lane.col,emissiveIntensity:1.5,roughness:.3}));
  edge.position.set(lane.x+dx,.22,-.4);arena.add(edge);});
 // 2 slot kartu per sisi: lingkaran rune
 [-3.1,-1.05,1.35,3.55].forEach((z,i)=>{
  const ringSlot=new THREE.Mesh(new THREE.TorusGeometry(.98,.05,8,36),
   new THREE.MeshStandardMaterial({color:i<2?0xffd98a:lane.col,emissive:i<2?0xc9973f:lane.col,
    emissiveIntensity:.9,roughness:.35,metalness:.5}));
  ringSlot.rotation.x=Math.PI/2;ringSlot.position.set(lane.x,.30,z);arena.add(ringSlot);});
 // panah arah serangan di tengah jalur
 const arrow=new THREE.Mesh(new THREE.ConeGeometry(.42,.95,4),
  new THREE.MeshBasicMaterial({color:lane.col,transparent:true,opacity:.75}));
 arrow.rotation.x=-Math.PI/2;arrow.rotation.y=Math.PI/4;
 arrow.position.set(lane.x,.32,.15);arena.add(arrow);
 // kristal lawan (besar, jauh) + kristal pemain (dekat)
 crystalCluster(lane,-6.55,true);
 const pc=crystalCluster(lane,6.15,false);pc.scale.setScalar(.66);
 // label nama jalur + HP kristal
 const nameSp=textSprite('JALUR '+lane.name,lane.css,'rgba(16,8,26,.88)',1.06);
 nameSp.position.set(lane.x,6.35,-6.9);arena.add(nameSp);
 const hpF=textSprite('\u2764 '+lane.hpFoe,'#ffd9d9','rgba(60,8,16,.9)',.82);
 hpF.position.set(lane.x,4.55,-5.45);arena.add(hpF);
 const hpM=textSprite('\u2764 '+lane.hpMine,'#d9ffe2','rgba(8,44,24,.9)',.74);
 hpM.position.set(lane.x,2.62,6.15);arena.add(hpM);});

// ---------- ilustrasi kartu: siluet epik prosedural (bukan emoji) ----------
function paintScene(g,w,h,hue){const gr=g.createLinearGradient(0,0,0,h);
 gr.addColorStop(0,`hsl(${hue},62%,34%)`);gr.addColorStop(.55,`hsl(${hue+18},58%,20%)`);
 gr.addColorStop(1,`hsl(${hue+30},60%,10%)`);g.fillStyle=gr;g.fillRect(0,0,w,h);
 // bintang + bulan sabit
 g.fillStyle='rgba(255,240,210,.9)';
 for(let i=0;i<70;i++){g.globalAlpha=.25+rnd()*.75;g.fillRect(rnd()*w,rnd()*h*.5,2,2);}
 g.globalAlpha=1;g.beginPath();g.arc(w*.80,h*.16,34,0,7);g.fillStyle='#ffe9bd';g.fill();
 g.beginPath();g.arc(w*.845,h*.135,29,0,7);g.fillStyle=`hsl(${hue},62%,30%)`;g.fill();
 // gunung berlapis + kabut
 [[.52,.16],[.62,.10]].forEach((L,li)=>{g.fillStyle=`hsla(${hue+24},45%,${13-li*4}%,.92)`;
  g.beginPath();g.moveTo(0,h*L[0]+40);
  for(let x=0;x<=w;x+=38)g.lineTo(x,h*L[0]-Math.abs(Math.sin(x*.021+li*2.4))*h*L[1]-rnd()*16);
  g.lineTo(w,h);g.lineTo(0,h);g.fill();});
 const fog=g.createLinearGradient(0,h*.55,0,h*.8);
 fog.addColorStop(0,'rgba(255,214,180,0)');fog.addColorStop(.5,'rgba(255,214,180,.20)');
 fog.addColorStop(1,'rgba(255,214,180,0)');g.fillStyle=fog;g.fillRect(0,h*.55,w,h*.25);}
function silhouette(g,fn,hue){
 const halo=g.createRadialGradient(192,232,16,192,232,196);
 halo.addColorStop(0,`hsla(${hue},96%,76%,.52)`);
 halo.addColorStop(.55,`hsla(${hue},90%,58%,.20)`);
 halo.addColorStop(1,`hsla(${hue},90%,50%,0)`);
 g.fillStyle=halo;g.fillRect(0,20,384,430);
 g.save();g.translate(192,242);g.scale(1.13,1.13);
 g.shadowColor=`hsla(${hue},95%,72%,.95)`;g.shadowBlur=22;
 g.fillStyle=`hsl(${hue+16},48%,15%)`;g.strokeStyle=`hsl(${hue+16},48%,15%)`;
 g.lineCap='round';g.lineJoin='round';
 fn(g);g.restore();
 // garis rim cahaya tipis di atas siluet
 g.save();g.translate(192,238);g.scale(1.13,1.13);g.globalAlpha=.55;
 g.fillStyle='none';g.strokeStyle=`hsla(${hue},95%,78%,.8)`;g.lineWidth=2.2;fn(g,true);g.restore();}
const ART={
 knight(g,rim){const f=rim?'stroke':'fill';
  g.beginPath();g.arc(0,-104,27,0,7);g[f]();                       // helm
  g.beginPath();g.moveTo(-8,-128);g.quadraticCurveTo(38,-168,64,-140);
  g.quadraticCurveTo(28,-128,10,-108);g.fill();                     // jambul helm
  g.beginPath();g.moveTo(-34,-78);g.lineTo(34,-78);g.lineTo(26,34);g.lineTo(-26,34);g.closePath();g[f](); // badan zirah
  g.beginPath();g.moveTo(-30,34);g.lineTo(-8,34);g.lineTo(-16,138);g.lineTo(-40,138);g.closePath();g[f]();
  g.beginPath();g.moveTo(30,34);g.lineTo(8,34);g.lineTo(24,138);g.lineTo(48,138);g.closePath();g[f](); // kaki
  g.beginPath();g.moveTo(-96,-66);g.lineTo(-38,-84);g.lineTo(-38,44);
  g.quadraticCurveTo(-66,96,-96,44);g.closePath();g[f]();           // perisai
  g.lineWidth=17;g.beginPath();g.moveTo(30,-62);g.lineTo(86,-104);g.stroke(); // lengan pedang
  g.lineWidth=9;g.beginPath();g.moveTo(80,-98);g.lineTo(142,-196);g.stroke(); // bilah
  g.lineWidth=7;g.beginPath();g.moveTo(62,-112);g.lineTo(102,-84);g.stroke();},
 archer(g,rim){const f=rim?'stroke':'fill';
  g.beginPath();g.arc(-6,-112,24,0,7);g[f]();
  g.beginPath();g.moveTo(-30,-134);g.quadraticCurveTo(-96,-84,-82,-6);
  g.quadraticCurveTo(-52,-56,-24,-72);g.closePath();g.fill();       // rambut/jubah
  g.beginPath();g.moveTo(-26,-86);g.lineTo(22,-80);g.lineTo(40,60);g.lineTo(-6,140);
  g.lineTo(-44,60);g.closePath();g[f]();                            // gaun
  g.lineWidth=13;g.beginPath();g.moveTo(8,-70);g.lineTo(96,-58);g.stroke();
  g.beginPath();g.moveTo(2,-52);g.lineTo(52,-24);g.stroke();        // lengan
  g.lineWidth=8;g.beginPath();g.arc(96,-58,86,-1.25,1.25);g.stroke(); // busur
  g.lineWidth=3;g.beginPath();g.moveTo(96+Math.cos(-1.25)*86,-58+Math.sin(-1.25)*86);
  g.lineTo(40,-46);g.lineTo(96+Math.cos(1.25)*86,-58+Math.sin(1.25)*86);g.stroke();
  g.lineWidth=5;g.beginPath();g.moveTo(30,-50);g.lineTo(196,-50);g.stroke(); // anak panah
  g.beginPath();g.moveTo(196,-50);g.lineTo(172,-62);g.lineTo(172,-38);g.closePath();g.fill();},
 pegasus(g,rim){const f=rim?'stroke':'fill';
  g.beginPath();g.ellipse(6,26,104,46,-.12,0,7);g[f]();            // badan kuda
  g.beginPath();g.moveTo(78,-2);g.quadraticCurveTo(116,-84,150,-96);
  g.lineTo(196,-66);g.lineTo(158,-38);g.quadraticCurveTo(122,-30,102,30);g.closePath();g[f](); // leher+kepala
  g.beginPath();g.moveTo(146,-96);g.lineTo(178,-150);g.lineTo(158,-88);g.closePath();g.fill(); // tanduk
  g.lineWidth=19;g.beginPath();g.moveTo(66,58);g.quadraticCurveTo(104,96,138,88);g.stroke();
  g.beginPath();g.moveTo(40,64);g.quadraticCurveTo(48,116,20,150);g.stroke();
  g.beginPath();g.moveTo(-70,56);g.quadraticCurveTo(-116,84,-142,66);g.stroke();
  g.beginPath();g.moveTo(-44,66);g.quadraticCurveTo(-40,122,-70,152);g.stroke(); // kaki
  g.lineWidth=15;g.beginPath();g.moveTo(-100,6);g.quadraticCurveTo(-168,44,-158,128);g.stroke(); // ekor
  g.beginPath();g.moveTo(-16,-6);g.quadraticCurveTo(-70,-150,-176,-176);
  g.quadraticCurveTo(-110,-96,-128,-70);g.quadraticCurveTo(-76,-76,-92,-38);
  g.quadraticCurveTo(-44,-52,-16,-6);g.closePath();g[f]();},        // sayap
 hydra(g,rim){const f=rim?'stroke':'fill';
  g.beginPath();g.ellipse(0,96,118,58,0,0,7);g[f]();
  [[-104,-96],[-38,-150],[38,-158],[106,-104]].forEach(p=>{
   g.lineWidth=30;g.beginPath();g.moveTo(p[0]*.45,80);
   g.quadraticCurveTo(p[0]*1.05,10,p[0],p[1]+26);g.stroke();       // leher
   g.beginPath();g.ellipse(p[0]+14,p[1],40,22,.35,0,7);g[f]();     // kepala
   g.beginPath();g.moveTo(p[0]+8,p[1]-18);g.lineTo(p[0]-16,p[1]-52);g.lineTo(p[0]+26,p[1]-24);g.closePath();g.fill();});
  g.lineWidth=17;g.beginPath();g.moveTo(-104,116);g.quadraticCurveTo(-176,140,-188,86);g.stroke();},
 zeus(g,rim){const f=rim?'stroke':'fill';
  g.beginPath();g.arc(0,-128,27,0,7);g[f]();
  g.beginPath();g.moveTo(-26,-118);g.quadraticCurveTo(0,-52,26,-118);
  g.quadraticCurveTo(14,-66,0,-44);g.quadraticCurveTo(-14,-66,-26,-118);g.fill(); // janggut
  g.beginPath();g.moveTo(-52,-92);g.lineTo(30,-96);g.lineTo(58,142);g.lineTo(-30,142);
  g.lineTo(-66,10);g.closePath();g[f]();                            // toga
  g.lineWidth=17;g.beginPath();g.moveTo(24,-84);g.lineTo(104,-138);g.stroke();
  g.beginPath();g.moveTo(-44,-70);g.lineTo(-104,-18);g.stroke();
  g.fillStyle=rim?'none':'#ffe27a';g.strokeStyle='#ffe27a';
  g.beginPath();g.moveTo(128,-196);g.lineTo(92,-112);g.lineTo(122,-112);
  g.lineTo(84,-24);g.lineTo(154,-128);g.lineTo(120,-128);g.lineTo(160,-196);g.closePath();
  if(rim)g.stroke();else g.fill();},                                // petir
 athena(g,rim){const f=rim?'stroke':'fill';
  g.beginPath();g.arc(0,-108,25,0,7);g[f]();
  g.beginPath();g.moveTo(-30,-116);g.quadraticCurveTo(0,-176,30,-116);
  g.lineTo(44,-108);g.lineTo(-44,-108);g.closePath();g[f]();        // helm corinthian
  g.beginPath();g.moveTo(0,-168);g.quadraticCurveTo(58,-196,84,-158);
  g.quadraticCurveTo(40,-148,8,-138);g.closePath();g.fill();        // jambul
  g.beginPath();g.moveTo(-36,-80);g.lineTo(36,-80);g.lineTo(30,30);g.lineTo(-30,30);g.closePath();g[f]();
  g.beginPath();g.moveTo(-30,30);g.lineTo(30,30);g.lineTo(48,142);g.lineTo(-48,142);g.closePath();g[f]();
  g.beginPath();g.arc(-98,-2,47,0,7);g[f]();                        // perisai bundar Aegis
  g.lineWidth=8;g.beginPath();g.moveTo(34,-66);g.lineTo(104,128);g.stroke(); // tombak
  g.beginPath();g.moveTo(34,-66);g.lineTo(-2,-196);g.lineTo(58,-196);g.closePath();g.fill();
  g.beginPath();g.ellipse(74,-96,17,24,0,0,7);g[f]();},            // burung hantu
 medusa(g,rim){const f=rim?'stroke':'fill';
  g.beginPath();g.arc(0,-84,34,0,7);g[f]();
  for(let i=0;i<9;i++){const a=-2.6+i*.42;
   g.lineWidth=13;g.beginPath();g.moveTo(Math.cos(a)*26,-84+Math.sin(a)*26);
   g.quadraticCurveTo(Math.cos(a)*88,-84+Math.sin(a)*88-26,
    Math.cos(a)*122,-84+Math.sin(a)*104);g.stroke();               // ular rambut
   g.beginPath();g.ellipse(Math.cos(a)*128,-84+Math.sin(a)*106,17,11,a,0,7);g[f]();}
  g.beginPath();g.moveTo(-30,-48);g.lineTo(30,-48);g.quadraticCurveTo(52,60,20,142);
  g.lineTo(-38,142);g.quadraticCurveTo(-52,50,-30,-48);g.closePath();g[f]();
  g.lineWidth=14;g.beginPath();g.moveTo(-26,-30);g.quadraticCurveTo(-96,6,-112,66);g.stroke();
  g.beginPath();g.moveTo(26,-30);g.quadraticCurveTo(96,6,112,66);g.stroke();},
 phoenix(g,rim){const f=rim?'stroke':'fill';
  g.beginPath();g.ellipse(0,36,40,78,.2,0,7);g[f]();
  g.beginPath();g.arc(24,-52,25,0,7);g[f]();
  g.beginPath();g.moveTo(44,-58);g.lineTo(96,-38);g.lineTo(42,-30);g.closePath();g.fill(); // paruh
  g.beginPath();g.moveTo(10,-74);g.quadraticCurveTo(-6,-128,26,-158);
  g.quadraticCurveTo(30,-112,38,-82);g.closePath();g.fill();        // jambul api
  [-1,1].forEach(s=>{g.beginPath();g.moveTo(s*22,-6);
   g.quadraticCurveTo(s*120,-130,s*196,-148);g.quadraticCurveTo(s*128,-70,s*150,-52);
   g.quadraticCurveTo(s*88,-58,s*104,-22);g.quadraticCurveTo(s*52,-30,s*22,-6);
   g.closePath();g[f]();});                                         // sayap
  for(let i=-2;i<=2;i++){g.lineWidth=13;g.beginPath();g.moveTo(i*13,104);
   g.quadraticCurveTo(i*34,168,i*52,196);g.stroke();}},            // ekor api
 golem(g,rim){const f=rim?'stroke':'fill';
  g.beginPath();g.moveTo(-34,-96);g.lineTo(34,-96);g.lineTo(28,-52);g.lineTo(-28,-52);g.closePath();g[f]();
  g.beginPath();g.moveTo(-78,-52);g.lineTo(78,-52);g.lineTo(60,58);g.lineTo(-60,58);g.closePath();g[f]();
  g.lineWidth=40;g.beginPath();g.moveTo(-72,-34);g.quadraticCurveTo(-128,40,-108,128);g.stroke();
  g.beginPath();g.moveTo(72,-34);g.quadraticCurveTo(128,40,108,128);g.stroke();
  g.lineWidth=34;g.beginPath();g.moveTo(-34,58);g.lineTo(-44,146);g.stroke();
  g.beginPath();g.moveTo(34,58);g.lineTo(48,146);g.stroke();
  g.fillStyle=rim?'none':'#7df0ff';g.beginPath();g.arc(0,2,17,0,7);
  if(rim)g.stroke();else g.fill();},                                // inti kristal
 kraken(g,rim){const f=rim?'stroke':'fill';
  g.beginPath();g.ellipse(0,-62,54,88,0,0,7);g[f]();
  g.beginPath();g.moveTo(-30,-140);g.quadraticCurveTo(0,-196,30,-140);
  g.quadraticCurveTo(0,-164,-30,-140);g.fill();
  for(let i=0;i<6;i++){const x=-120+i*48;
   g.lineWidth=24-i*1.6;g.beginPath();g.moveTo(x*.42,18);
   g.bezierCurveTo(x,86,x+(i%2?56:-56),128,x+(i%2?-24:24),182);g.stroke();}}, // tentakel
 dragonArt(g,rim){const f=rim?'stroke':'fill';
  g.beginPath();g.ellipse(-6,52,104,50,-.18,0,7);g[f]();
  g.lineWidth=36;g.beginPath();g.moveTo(66,26);g.quadraticCurveTo(118,-46,132,-104);g.stroke();
  g.beginPath();g.ellipse(150,-118,46,27,.5,0,7);g[f]();
  g.beginPath();g.moveTo(118,-136);g.lineTo(84,-188);g.lineTo(140,-150);g.closePath();g.fill();
  g.beginPath();g.moveTo(-16,10);g.quadraticCurveTo(-84,-128,-196,-158);
  g.quadraticCurveTo(-124,-82,-146,-52);g.quadraticCurveTo(-84,-62,-98,-18);
  g.quadraticCurveTo(-48,-34,-16,10);g.closePath();g[f]();         // sayap
  g.lineWidth=17;g.beginPath();g.moveTo(-98,72);g.quadraticCurveTo(-172,108,-186,44);g.stroke();
  g.beginPath();g.moveTo(52,88);g.quadraticCurveTo(84,132,126,126);g.stroke();
  g.beginPath();g.moveTo(-52,92);g.quadraticCurveTo(-62,142,-30,162);g.stroke();}
};

// rarity: beda BENTUK bingkai (bukan cuma warna) — aksesibel buta warna
const RARITY={
 common:{frame:'#b8bcc4',w:7,label:'COMMON'},
 rare:{frame:'#4da3ff',w:10,label:'RARE'},
 epic:{frame:'#c084fc',w:12,label:'EPIC'},
 legendary:{frame:'#ffd24a',w:15,label:'LEGENDARY'}};
const CARDS=[
 {n:'Ksatria Naga',ep:'Penjaga Olympus',fac:'OLYMPUS',rar:'rare',c:3,a:4,h:5,hue:22,art:'knight',t:'Fusion: menyatu jadi Naga Aether.'},
 {n:'Pemanah Api',ep:'Panah Pertama',fac:'OLYMPUS',rar:'common',c:2,a:3,h:3,hue:14,art:'archer',t:'Menyerang sebelum dibalas.'},
 {n:'Pegasus',ep:'Sayap Fajar',fac:'OLYMPUS',rar:'rare',c:3,a:3,h:4,hue:205,art:'pegasus',t:'Terbang: abaikan penjaga darat.'},
 {n:'Hydra Muda',ep:'Empat Kepala',fac:'LAUT',rar:'epic',c:5,a:5,h:7,hue:152,art:'hydra',t:'Kepala tumbuh: +1 nyawa tiap ronde.'},
 {n:'Zeus',ep:'Raja Petir',fac:'OLYMPUS',rar:'legendary',c:8,a:8,h:8,hue:46,art:'zeus',t:'Petir: 4 damage ke semua musuh sejalur.'},
 {n:'Athena',ep:'Dewi Strategi',fac:'OLYMPUS',rar:'legendary',c:7,a:6,h:9,hue:210,art:'athena',t:'Aegis: sekutu sejalur kebal 1 serangan.'},
 {n:'Medusa',ep:'Tatapan Batu',fac:'DUNIA BAWAH',rar:'epic',c:5,a:4,h:6,hue:118,art:'medusa',t:'Membatukan musuh berhadapan 1 ronde.'},
 {n:'Phoenix',ep:'Api Abadi',fac:'OLYMPUS',rar:'legendary',c:7,a:7,h:6,hue:8,art:'phoenix',t:'Bangkit sekali dengan separuh nyawa.'},
 {n:'Golem Chrono',ep:'Penjaga Waktu',fac:'DUNIA BAWAH',rar:'epic',c:4,a:2,h:9,hue:272,art:'golem',t:'Tarik 1 kartu tiap ronde.'},
 {n:'Kraken',ep:'Teror Kedalaman',fac:'LAUT',rar:'legendary',c:8,a:9,h:9,hue:196,art:'kraken',t:'Tentakel: kunci 2 jalur lawan.'},
 {n:'Naga Aether',ep:'Hasil Fusion',fac:'OLYMPUS',rar:'legendary',c:6,a:9,h:8,hue:18,art:'dragonArt',t:'Semburan aether menembus kristal.'}];
function cardTex(cd){return cnv(384,540,(g,w,h)=>{
 const R=RARITY[cd.rar];
 paintScene(g,w,h,cd.hue);
 silhouette(g,ART[cd.art],cd.hue);
 // panel nama + teks
 const panel=(y,hh)=>{const gr=g.createLinearGradient(0,y,0,y+hh);
  gr.addColorStop(0,'rgba(24,12,36,.94)');gr.addColorStop(1,'rgba(12,6,20,.96)');
  g.fillStyle=gr;g.beginPath();g.roundRect(26,y,w-52,hh,14);g.fill();
  g.strokeStyle=R.frame;g.lineWidth=2.4;g.stroke();};
 panel(344,72);panel(428,80);
 g.textAlign='center';
 g.fillStyle='#ffe9bd';g.font='bold 36px Georgia';g.fillText(cd.n,w/2,380);
 g.font='italic 20px Georgia';g.fillStyle=R.frame;
 g.fillText(cd.ep+'  •  '+cd.fac,w/2,406);
 g.fillStyle='#f3ddba';g.font='italic 21px Georgia';
 const words=cd.t.split(' ');let line='',yy=462;
 for(const wd of words){if((line+' '+wd).length>27){g.fillText(line,w/2,yy);yy+=28;line=wd;}
  else line=line?line+' '+wd:wd;}
 g.fillText(line,w/2,yy);
 // bingkai rarity
 g.strokeStyle=R.frame;g.lineWidth=R.w;g.beginPath();g.roundRect(10,10,w-20,h-20,26);g.stroke();
 g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=2;g.beginPath();g.roundRect(10+R.w/2+3,10+R.w/2+3,w-26-R.w,h-26-R.w,20);g.stroke();
 if(cd.rar!=='common'){ // permata sudut (rare+)
  [[26,26],[w-26,26],[26,h-26],[w-26,h-26]].forEach(p=>{
   g.save();g.translate(p[0],p[1]);g.rotate(Math.PI/4);
   g.fillStyle=R.frame;g.fillRect(-10,-10,20,20);
   g.fillStyle='rgba(255,255,255,.85)';g.fillRect(-4,-4,8,8);g.restore();});}
 if(cd.rar==='epic'||cd.rar==='legendary'){ // duri sisi (epic+)
  g.fillStyle=R.frame;
  [120,270,420].forEach(y=>{[-1,1].forEach(s=>{g.beginPath();
   g.moveTo(s<0?4:w-4,y);g.lineTo(s<0?34:w-34,y-17);g.lineTo(s<0?34:w-34,y+17);
   g.closePath();g.fill();});});}
 if(cd.rar==='legendary'){ // mahkota + bingkai ganda
  g.strokeStyle='rgba(255,210,74,.65)';g.lineWidth=3;
  g.beginPath();g.roundRect(30,30,w-60,h-60,18);g.stroke();
  g.fillStyle='#ffd24a';g.beginPath();
  g.moveTo(w/2-34,16);g.lineTo(w/2-34,-6);g.lineTo(w/2-15,8);g.lineTo(w/2,-14);
  g.lineTo(w/2+15,8);g.lineTo(w/2+34,-6);g.lineTo(w/2+34,16);g.closePath();g.fill();
  g.beginPath();g.arc(w/2,26,11,0,7);g.fillStyle='#ff5d47';g.fill();
  g.strokeStyle='#ffe9bd';g.lineWidth=3;g.stroke();}
 // label rarity pita atas
 g.fillStyle='rgba(14,7,22,.92)';g.beginPath();g.roundRect(w/2-74,34,148,30,15);g.fill();
 g.strokeStyle=R.frame;g.lineWidth=2;g.stroke();
 g.fillStyle=R.frame;g.font='bold 17px Georgia';g.fillText(R.label,w/2,55);
 // permata biaya / serangan / nyawa
 const gem=(x,y,col,txt,shape)=>{g.save();g.translate(x,y);
  g.fillStyle=col;g.strokeStyle='#ffe9bd';g.lineWidth=3.4;
  g.beginPath();
  if(shape==='dia'){g.moveTo(0,-34);g.lineTo(27,0);g.lineTo(0,34);g.lineTo(-27,0);g.closePath();}
  else if(shape==='sword'){g.arc(0,0,31,0,7);}
  else{g.moveTo(0,30);g.bezierCurveTo(-40,2,-30,-32,-12,-32);
   g.bezierCurveTo(-3,-32,0,-24,0,-18);g.bezierCurveTo(0,-24,3,-32,12,-32);
   g.bezierCurveTo(30,-32,40,2,0,30);g.closePath();}
  g.fill();g.stroke();
  g.fillStyle='#fff';g.font='bold 36px Georgia';g.textBaseline='middle';
  g.fillText(txt,0,2);g.restore();g.textBaseline='alphabetic';};
 gem(54,58,'#2563eb',cd.c,'dia');
 gem(54,h-54,'#b45309',cd.a,'sword');
 gem(w-54,h-54,'#be123c',cd.h,'heart');
});}
const texCache=CARDS.map(cardTex);
const cardBackTex=cnv(384,540,(g,w,h)=>{
 const gr=g.createRadialGradient(w/2,h/2,40,w/2,h/2,360);
 gr.addColorStop(0,'#4a2a72');gr.addColorStop(1,'#180b2a');g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.strokeStyle='#c9973f';g.lineWidth=10;g.beginPath();g.roundRect(12,12,w-24,h-24,26);g.stroke();
 g.strokeStyle='rgba(255,217,138,.75)';g.lineWidth=3;
 [118,88].forEach(r=>{g.beginPath();g.arc(w/2,h/2,r,0,7);g.stroke();});
 g.fillStyle='#ffd98a';g.font='bold 40px Georgia';g.textAlign='center';
 const runes='ᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉ';
 for(let i=0;i<runes.length;i++){const a=i/runes.length*Math.PI*2;
  g.save();g.translate(w/2+Math.cos(a)*103,h/2+Math.sin(a)*103);g.rotate(a+Math.PI/2);
  g.fillText(runes[i],0,12);g.restore();}
 g.beginPath();g.moveTo(w/2,h/2-58);g.lineTo(w/2+40,h/2);g.lineTo(w/2,h/2+58);
 g.lineTo(w/2-40,h/2);g.closePath();g.fillStyle='#b478ff';g.fill();
 g.strokeStyle='#ffe9bd';g.lineWidth=4;g.stroke();});
function makeCard(i,scale=1){const grp=new THREE.Group();
 const edge=new THREE.MeshStandardMaterial({color:0x2a1a3e,roughness:.5,metalness:.3});
 const face=new THREE.MeshStandardMaterial({map:texCache[i],roughness:.42,metalness:.06,
  emissive:0xffffff,emissiveMap:texCache[i],emissiveIntensity:.16});
 const back=new THREE.MeshStandardMaterial({map:cardBackTex,roughness:.5});
 const body=new THREE.Mesh(new THREE.BoxGeometry(1.66,2.34,.07),
  [edge,edge,edge,edge,face,back]);
 body.castShadow=true;grp.add(body);
 // alas cahaya di bawah kartu papan
 const glowPlane=new THREE.Mesh(new THREE.CircleGeometry(1.02,28),
  new THREE.MeshBasicMaterial({color:new THREE.Color(RARITY[CARDS[i].rar].frame),
   transparent:true,opacity:.20,blending:THREE.AdditiveBlending,depthWrite:false}));
 glowPlane.rotation.x=-Math.PI/2;glowPlane.position.y=-1.22;grp.add(glowPlane);
 grp.scale.setScalar(scale);return grp;}
// papan: kartu berdiri di slot (milikku menghadap kamera, lawan membelakangi)
function boardCard(idx,laneX,z,foe,scale=1.02){const c=makeCard(idx,scale);
 c.position.set(laneX,1.52*scale,z);
 c.rotation.x=foe?.10:-.10;if(foe)c.rotation.y=Math.PI;
 arena.add(c);return c;}
boardCard(0,-4.9,1.35,false);          // Ksatria Naga (Api, milikku)
boardCard(1,-4.9,-1.05,true);          // Pemanah Api (Api, lawan)
boardCard(2,0,3.75,false,.86);         // Pegasus (Es, milikku)
boardCard(8,0,-3.1,true,.94);          // Golem Chrono (Es, lawan)
boardCard(6,4.9,1.35,false);           // Medusa (Badai, milikku)
boardCard(3,4.9,-1.05,true);           // Hydra Muda (Badai, lawan)
// dek kedua sisi
[[9.4,4.2],[-9.4,-4.4]].forEach((p,i)=>{
 const d=new THREE.Mesh(new THREE.BoxGeometry(1.66,.62,2.34),
  [0,0,0,0,0,0].map((_,k)=>new THREE.MeshStandardMaterial({
   map:k===2?cardBackTex:undefined,color:k===2?0xffffff:0x3a2456,roughness:.55})));
 d.position.set(p[0],.45,p[1]);d.rotation.y=i?.5:-.4;d.castShadow=true;arena.add(d);});
// tangan pemain: 5 kartu kipas besar di foreground
const handIdx=[4,5,7,9,1];
handIdx.forEach((ci,i)=>{const c=makeCard(ci,1.30);const a=(i-2)*.27;
 c.position.set(Math.sin(a)*8.9,1.78,8.45-Math.abs(i-2)*.42);
 c.rotation.set(-.46,-a*.62,a*.34);scene.add(c);});

// ---------- lawan: Kael, Penyihir Void (manusia proporsional) ----------
const wiz=new THREE.Group();
const skinMat=new THREE.MeshStandardMaterial({color:0xd9a077,roughness:.58});
const robeMat=new THREE.MeshStandardMaterial({map:robeTex,roughness:.88});
const trimMat=new THREE.MeshStandardMaterial({color:0xc9973f,roughness:.36,metalness:.8,emissive:0x3a2204,emissiveIntensity:.4});
const hairMat=new THREE.MeshStandardMaterial({color:0x3a2c34,roughness:.92});
const greyMat=new THREE.MeshStandardMaterial({color:0xb9b3c4,roughness:.95});
// jubah panjang berlipat (lathe) — kaki tertutup jubah, proporsi manusia
const robePts=[];[[1.02,0],[.98,.5],[.82,1.15],[.64,1.8],[.55,2.35],[.60,2.9],[.66,3.25],[.52,3.55],[.30,3.72]]
 .forEach(p=>robePts.push(new THREE.Vector2(p[0],p[1])));
const robe=new THREE.Mesh(new THREE.LatheGeometry(robePts,30),robeMat);
robe.castShadow=true;wiz.add(robe);
const hem=new THREE.Mesh(new THREE.TorusGeometry(1.0,.07,8,32),trimMat);
hem.rotation.x=Math.PI/2;hem.position.y=.10;wiz.add(hem);
const belt=new THREE.Mesh(new THREE.CylinderGeometry(.60,.63,.24,26),trimMat);
belt.position.y=2.42;wiz.add(belt);
const buckle=new THREE.Mesh(new THREE.OctahedronGeometry(.17,0),
 new THREE.MeshStandardMaterial({color:0xb478ff,emissive:0x8b3dff,emissiveIntensity:1.8,roughness:.2}));
buckle.scale.z=.5;buckle.position.set(0,2.42,.60);wiz.add(buckle);
// kerah + jubah bahu (capelet)
const cape=new THREE.Mesh(new THREE.CylinderGeometry(.34,1.02,1.05,26,1,true),
 new THREE.MeshStandardMaterial({map:robeTex,roughness:.9,side:THREE.DoubleSide}));
cape.position.y=3.28;cape.castShadow=true;wiz.add(cape);
const collar=new THREE.Mesh(new THREE.TorusGeometry(.36,.09,10,24),trimMat);
collar.rotation.x=Math.PI/2.25;collar.position.y=3.78;wiz.add(collar);
const amulet=new THREE.Mesh(new THREE.OctahedronGeometry(.15,0),
 new THREE.MeshStandardMaterial({color:0x6fe3ff,emissive:0x2ea8d8,emissiveIntensity:2.2,roughness:.15}));
amulet.scale.y=1.5;amulet.position.set(0,3.42,.56);wiz.add(amulet);
// kepala: wajah manusia (mata berputih+iris, hidung, mulut, alis, telinga)
const headG=new THREE.Group();headG.position.y=4.18;wiz.add(headG);
const skull=new THREE.Mesh(new THREE.SphereGeometry(.42,30,24),skinMat);
skull.scale.set(.88,1.06,.94);skull.castShadow=true;headG.add(skull);
const jawM=new THREE.Mesh(new THREE.SphereGeometry(.30,22,16),skinMat);
jawM.scale.set(.82,.9,.88);jawM.position.set(0,-.24,.06);headG.add(jawM);
[-1,1].forEach(s=>{
 const ear=new THREE.Mesh(new THREE.SphereGeometry(.11,12,10),skinMat);
 ear.scale.set(.45,.85,.65);ear.position.set(s*.38,-.02,0);headG.add(ear);
 const white=new THREE.Mesh(new THREE.SphereGeometry(.075,14,12),
  new THREE.MeshStandardMaterial({color:0xfff6ea,roughness:.3}));
 white.scale.set(1,.82,.55);white.position.set(s*.145,.07,.345);headG.add(white);
 const iris=new THREE.Mesh(new THREE.SphereGeometry(.04,12,10),
  new THREE.MeshStandardMaterial({color:0x7c3aed,emissive:0x5b21b6,emissiveIntensity:.9,roughness:.2}));
 iris.position.set(s*.145,.07,.395);headG.add(iris);
 const brow=new THREE.Mesh(new THREE.BoxGeometry(.19,.045,.05),hairMat);
 brow.position.set(s*.15,.205,.36);brow.rotation.z=s*-.28;headG.add(brow);});
const nose=new THREE.Mesh(new THREE.ConeGeometry(.075,.26,12),skinMat);
nose.rotation.x=Math.PI/2.15;nose.position.set(0,-.06,.42);headG.add(nose);
const mouth=new THREE.Mesh(new THREE.TorusGeometry(.11,.028,8,18,2.2),
 new THREE.MeshStandardMaterial({color:0x7a3b2c,roughness:.6}));
mouth.position.set(0,-.27,.34);mouth.rotation.z=Math.PI+.47;headG.add(mouth);
// janggut + kumis abu-abu panjang
const beard=new THREE.Mesh(new THREE.ConeGeometry(.30,1.25,20),greyMat);
beard.scale.set(1,1,.72);beard.position.set(0,-.86,.17);beard.rotation.x=.10;headG.add(beard);
[-1,1].forEach(s=>{const mus=new THREE.Mesh(new THREE.ConeGeometry(.075,.42,10),greyMat);
 mus.position.set(s*.14,-.34,.36);mus.rotation.z=s*1.15;headG.add(mus);
 const side=new THREE.Mesh(new THREE.CylinderGeometry(.10,.16,1.15,12),greyMat);
 side.position.set(s*.40,-.62,-.04);side.rotation.z=s*.10;headG.add(side);});
// topi penyihir runcing melengkung + pita emas + bintang
const hatG=new THREE.Group();hatG.position.y=.34;hatG.rotation.z=.07;headG.add(hatG);
const brim=new THREE.Mesh(new THREE.CylinderGeometry(.78,.84,.07,30),robeMat);
brim.castShadow=true;hatG.add(brim);
const crownPts=[];[[.46,0],[.42,.34],[.34,.68],[.24,1.0],[.13,1.3],[.045,1.58]]
 .forEach(p=>crownPts.push(new THREE.Vector2(p[0],p[1])));
const crown=new THREE.Mesh(new THREE.LatheGeometry(crownPts,26),robeMat);
crown.position.y=.03;crown.rotation.z=.16;crown.castShadow=true;hatG.add(crown);
const hatBand=new THREE.Mesh(new THREE.CylinderGeometry(.475,.49,.20,26),trimMat);
hatBand.position.y=.13;hatG.add(hatBand);
const hatGem=new THREE.Mesh(new THREE.OctahedronGeometry(.11,0),
 new THREE.MeshStandardMaterial({color:0xb478ff,emissive:0x8b3dff,emissiveIntensity:2,roughness:.2}));
hatGem.position.set(0,.14,.48);hatG.add(hatGem);
// lengan: bahu-siku-pergelangan, tangan berjari; kanan pegang tongkat, kiri terangkat merapal
function limb(r1,r2,len,mat){const m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,len,14),mat);
 m.position.y=-len/2;m.castShadow=true;return m;}
function hand(){const g=new THREE.Group();
 const palm=new THREE.Mesh(new THREE.SphereGeometry(.16,16,12),skinMat);
 palm.scale.set(.85,1.15,.5);g.add(palm);
 for(let f=0;f<4;f++){const fg=new THREE.Mesh(new THREE.CylinderGeometry(.032,.027,.26,8),skinMat);
  fg.position.set(-.095+f*.063,-.24,.01);fg.rotation.x=.35;g.add(fg);}
 const thumb=new THREE.Mesh(new THREE.CylinderGeometry(.034,.028,.20,8),skinMat);
 thumb.position.set(.15,-.10,.03);thumb.rotation.z=-.8;g.add(thumb);return g;}
function arm(side,shoulderZ,shoulderX,elbowX){const sh=new THREE.Group();
 sh.position.set(side*.56,3.52,0);sh.rotation.set(shoulderX,0,side*shoulderZ);
 const sleeve=new THREE.Mesh(new THREE.CylinderGeometry(.20,.34,.95,16,1,true),
  new THREE.MeshStandardMaterial({map:robeTex,roughness:.9,side:THREE.DoubleSide}));
 sleeve.position.y=-.42;sleeve.castShadow=true;sh.add(sleeve);
 sh.add(limb(.17,.14,.78,robeMat));
 const el=new THREE.Group();el.position.y=-.78;el.rotation.x=elbowX;sh.add(el);
 el.add(limb(.13,.105,.68,robeMat));
 const cuff=new THREE.Mesh(new THREE.CylinderGeometry(.17,.13,.20,14),trimMat);
 cuff.position.y=-.60;el.add(cuff);
 const hd=hand();hd.position.y=-.76;el.add(hd);
 wiz.add(sh);return{sh,el,hd};}
const armR=arm(1,.52,-.30,-.55);   // kanan turun memegang tongkat
const armL=arm(-1,1.02,-.85,-.30); // kiri terangkat merapal
// tongkat: kayu bengkok + cakar emas + kristal orb menyala
const staff=new THREE.Group();
const staffWood=new THREE.MeshStandardMaterial({color:0x4a2e1c,roughness:.82});
const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.055,.075,4.6,12),staffWood);
shaft.position.y=2.3;shaft.castShadow=true;staff.add(shaft);
for(let i=0;i<4;i++){const knot=new THREE.Mesh(new THREE.TorusGeometry(.085,.032,8,14),staffWood);
 knot.rotation.x=Math.PI/2;knot.position.y=.8+i*1.05;staff.add(knot);}
const orb=new THREE.Mesh(new THREE.SphereGeometry(.30,22,18),
 new THREE.MeshStandardMaterial({color:0x9fd8ff,emissive:0x2ea8d8,emissiveIntensity:2.4,roughness:.12,transparent:true,opacity:.96}));
orb.position.y=4.95;staff.add(orb);
for(let i=0;i<3;i++){const a=i/3*Math.PI*2;
 const claw=new THREE.Mesh(new THREE.ConeGeometry(.07,.62,8),trimMat);
 claw.position.set(Math.cos(a)*.30,4.78,Math.sin(a)*.30);
 claw.rotation.set(Math.sin(a)*.55,0,-Math.cos(a)*.55);staff.add(claw);}
const orbLight=new THREE.PointLight(0x54c8ff,90,18,2);orbLight.position.y=4.95;staff.add(orbLight);
staff.position.set(1.28,0,.55);staff.rotation.z=-.06;wiz.add(staff);
// percikan sihir di tangan kiri
const sparkGeo=new THREE.BufferGeometry();const spk=[];
for(let i=0;i<130;i++){const a=rnd()*6.283,r=.14+rnd()*.55;
 spk.push(Math.cos(a)*r,(rnd()-.5)*.8,Math.sin(a)*r);}
sparkGeo.setAttribute('position',new THREE.Float32BufferAttribute(spk,3));
const sparks=new THREE.Points(sparkGeo,new THREE.PointsMaterial({color:0xc99aff,size:.075,
 transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));
sparks.position.set(-1.72,4.55,.72);wiz.add(sparks);
wiz.position.set(-8.65,.13,-6.15);wiz.rotation.y=.42;wiz.scale.setScalar(1.16);
scene.add(wiz);

// ---------- MOMEN FUSION LEGENDARIS: Naga Aether keluar dari kartu ----------
const fusion=new THREE.Group();scene.add(fusion);
// kartu dasar fusion miring di slot tengah jalur Es
const baseCard=makeCard(10,1.28);
baseCard.position.set(0,.92,1.30);baseCard.rotation.x=-.98;fusion.add(baseCard);
// cincin fusion + lingkaran rune berputar
const fusionRing=new THREE.Mesh(new THREE.TorusGeometry(2.05,.075,10,64),
 new THREE.MeshStandardMaterial({color:0xc084fc,emissive:0x9333ea,emissiveIntensity:2.6,roughness:.25}));
fusionRing.rotation.x=Math.PI/2;fusionRing.position.set(0,.55,1.05);fusion.add(fusionRing);
const fusionDisc=new THREE.Mesh(new THREE.CircleGeometry(2.3,44),
 new THREE.MeshBasicMaterial({map:runeRingTex,transparent:true,opacity:.85,
  blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
fusionDisc.rotation.x=-Math.PI/2;fusionDisc.position.set(0,.42,1.05);fusion.add(fusionDisc);
// dua kartu bahan fusion mengorbit menyatu
const orbitCards=[makeCard(0,.74),makeCard(1,.74)];
orbitCards.forEach((c,i)=>{c.rotation.set(-.3,i?-.7:.7,i?-.5:.5);fusion.add(c);});
// pilar cahaya aether dari kartu
const pillar=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.55,5.6,24,1,true),
 new THREE.MeshBasicMaterial({color:0xb478ff,transparent:true,opacity:.13,
  blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
pillar.position.set(0,3.1,1.0);fusion.add(pillar);

const dragon=new THREE.Group();fusion.add(dragon);
const dMat=new THREE.MeshStandardMaterial({map:scaleTex,roughness:.46,metalness:.18,
 emissive:0x4a0f04,emissiveIntensity:.5});
const dDark=new THREE.MeshStandardMaterial({color:0x6e2410,roughness:.55,metalness:.12});
const bellyMat=new THREE.MeshStandardMaterial({color:0xc98a4a,roughness:.7});
const wingMat=new THREE.MeshStandardMaterial({map:scaleTex,color:0xe08a52,roughness:.58,side:THREE.DoubleSide,
 emissive:0x6e1e06,emissiveIntensity:.55,transparent:true,opacity:.96});
const boneMat=new THREE.MeshStandardMaterial({color:0xf6e3bc,roughness:.42});
// tabung radius bervariasi mengikuti kurva (badan menyatu, bukan bola bersegmen)
function taperedTube(points,r0,r1,mat,seg=42,radial=16){
 const curve=new THREE.CatmullRomCurve3(points);
 const frames=curve.computeFrenetFrames(seg,false);
 const pos=[],nor=[],uv=[],idx=[];
 for(let i=0;i<=seg;i++){const t=i/seg,p=curve.getPointAt(t);
  const r=r0+(r1-r0)*t*(0.82+0.18*Math.sin(t*Math.PI));
  const N=frames.normals[i],B=frames.binormals[i];
  for(let j=0;j<=radial;j++){const a=j/radial*Math.PI*2;
   const nx=Math.cos(a)*N.x+Math.sin(a)*B.x,
         ny=Math.cos(a)*N.y+Math.sin(a)*B.y,
         nz=Math.cos(a)*N.z+Math.sin(a)*B.z;
   pos.push(p.x+nx*r,p.y+ny*r,p.z+nz*r);nor.push(nx,ny,nz);uv.push(j/radial*3,t*5);}}
 for(let i=0;i<seg;i++)for(let j=0;j<radial;j++){
  const a=i*(radial+1)+j,b=a+radial+1;idx.push(a,b,a+1,b,b+1,a+1);}
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 geo.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
 geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 geo.setIndex(idx);
 const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=true;
 mesh.userData.curve=curve;return mesh;}
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
// badan S menjulang dari kartu
const body=taperedTube([V3(0,.75,1.15),V3(.30,1.95,.88),V3(-.34,3.15,.55),
 V3(.30,4.35,.12),V3(.92,5.42,-.30)],.66,.33,dMat);
dragon.add(body);
// ekor melingkar di sekitar kartu dasar + ujung spade
const tail=taperedTube([V3(-.35,.85,1.35),V3(-1.55,.62,1.95),V3(-2.15,.55,.75),
 V3(-1.55,.62,-.35),V3(-.45,.85,-.55)],.34,.07,dMat,36,12);
dragon.add(tail);
const spade=new THREE.Mesh(new THREE.ConeGeometry(.30,.78,4),bellyMat);
spade.position.set(-.28,1.12,-.58);spade.rotation.set(.5,0,-.7);spade.scale.z=.35;dragon.add(spade);
// pelat perut terang mengikuti lekuk badan
const bodyCurve=body.userData.curve;
for(let i=2;i<=13;i++){const t=i/15,p=bodyCurve.getPointAt(t);
 const spike=new THREE.Mesh(new THREE.ConeGeometry(.11,.46-t*.18,8),boneMat);
 spike.position.set(p.x,p.y+.42-t*.14,p.z-.30);spike.rotation.x=-.55;dragon.add(spike);}
// sayap lebar bermembran berlekuk + tulang jari
function wing(side){const g=new THREE.Group();
 const s=new THREE.Shape();s.moveTo(0,0);
 s.quadraticCurveTo(side*1.7,1.55,side*3.55,1.95);
 s.quadraticCurveTo(side*2.85,1.05,side*3.25,.42);
 s.quadraticCurveTo(side*2.45,.62,side*2.30,-.28);
 s.quadraticCurveTo(side*1.55,.02,side*1.28,-.72);
 s.quadraticCurveTo(side*.62,-.30,0,-.62);s.closePath();
 const mem=new THREE.Mesh(new THREE.ShapeGeometry(s,18),wingMat);
 mem.castShadow=true;g.add(mem);
 [[3.55,1.95],[3.25,.42],[2.30,-.28],[1.28,-.72]].forEach(p=>{
  const len=Math.hypot(p[0],p[1]);
  const bone=new THREE.Mesh(new THREE.CylinderGeometry(.035,.06,len,8),dDark);
  bone.position.set(side*p[0]/2,p[1]/2,.03);
  bone.rotation.z=Math.atan2(p[1],side*p[0])-Math.PI/2;g.add(bone);});
 const claw=new THREE.Mesh(new THREE.ConeGeometry(.09,.42,8),boneMat);
 claw.position.set(side*.12,.34,.05);claw.rotation.z=side*-.5;g.add(claw);
 g.position.set(side*.34,4.42,-.18);g.rotation.set(-.14,side*-.30,side*.16);
 dragon.add(g);return g;}
const wingL=wing(-1),wingR=wing(1);
// lengan bercakar terangkat + kaki mencengkeram tepi kartu
function dragonArm(side){const g=new THREE.Group();
 const up=new THREE.Mesh(new THREE.CylinderGeometry(.17,.13,.95,12),dMat);
 up.position.y=-.45;up.castShadow=true;g.add(up);
 const fo=new THREE.Group();fo.position.y=-.92;fo.rotation.x=-1.15;g.add(fo);
 const fore=new THREE.Mesh(new THREE.CylinderGeometry(.12,.09,.8,12),dMat);
 fore.position.y=-.38;fo.add(fore);
 for(let f=0;f<3;f++){const cl=new THREE.Mesh(new THREE.ConeGeometry(.05,.34,7),boneMat);
  cl.position.set(-.13+f*.13,-.88,.06);cl.rotation.x=2.65;fo.add(cl);}
 g.position.set(side*.62,4.05,.30);g.rotation.set(-.5,0,side*.85);dragon.add(g);}
dragonArm(-1);dragonArm(1);
[-1,1].forEach(side=>{
 const thigh=new THREE.Mesh(new THREE.CylinderGeometry(.26,.17,1.05,12),dMat);
 thigh.position.set(side*.78,1.28,1.18);thigh.rotation.z=side*.65;thigh.castShadow=true;dragon.add(thigh);
 for(let f=0;f<3;f++){const cl=new THREE.Mesh(new THREE.ConeGeometry(.055,.36,7),boneMat);
  cl.position.set(side*1.18+(f-1)*.16,.72,1.62);cl.rotation.x=1.9;dragon.add(cl);}});
// kepala naga detail: tengkorak, moncong, rahang terbuka, taring, tanduk melengkung, sirip
const dHead=new THREE.Group();dHead.position.set(1.30,5.86,-.30);dHead.scale.setScalar(1.34);
dHead.rotation.set(.34,.62,-.06);dragon.add(dHead);
const dSkull=new THREE.Mesh(new THREE.SphereGeometry(.46,24,18),dMat);
dSkull.scale.set(.86,.80,1.22);dSkull.castShadow=true;dHead.add(dSkull);
const browRidge=new THREE.Mesh(new THREE.SphereGeometry(.34,18,12),dDark);
browRidge.scale.set(1.15,.5,.9);browRidge.position.set(0,.24,.24);dHead.add(browRidge);
const snout=new THREE.Mesh(new THREE.CylinderGeometry(.20,.34,.92,14),dMat);
snout.rotation.x=Math.PI/2.12;snout.position.set(0,-.08,.66);snout.castShadow=true;dHead.add(snout);
const noseHorn=new THREE.Mesh(new THREE.ConeGeometry(.09,.42,9),boneMat);
noseHorn.position.set(0,.18,.98);noseHorn.rotation.x=-.5;dHead.add(noseHorn);
const jawG=new THREE.Group();jawG.position.set(0,-.30,.08);jawG.rotation.x=.52;dHead.add(jawG);
const jawMesh=new THREE.Mesh(new THREE.CylinderGeometry(.13,.24,.88,12),bellyMat);
jawMesh.rotation.x=Math.PI/2.1;jawMesh.position.set(0,-.05,.52);jawG.add(jawMesh);
const tongue=new THREE.Mesh(new THREE.SphereGeometry(.16,14,10),
 new THREE.MeshStandardMaterial({color:0xc23b4e,roughness:.45}));
tongue.scale.set(.8,.32,2.1);tongue.position.set(0,.03,.55);jawG.add(tongue);
[-1,1].forEach(s=>{
 const eye=new THREE.Mesh(new THREE.SphereGeometry(.085,14,12),
  new THREE.MeshStandardMaterial({color:0xffd24a,emissive:0xff9a00,emissiveIntensity:3,roughness:.15}));
 eye.position.set(s*.30,.14,.40);dHead.add(eye);
 // tanduk melengkung 3 ruas
 let px=s*.30,py=.34,pz=-.26;
 [[.10,.52,-.95],[.075,.44,-1.35],[.045,.36,-1.75]].forEach(seg=>{
  const horn=new THREE.Mesh(new THREE.ConeGeometry(seg[0],seg[1],9),boneMat);
  horn.position.set(px,py,pz);horn.rotation.set(seg[2],0,s*.30);dHead.add(horn);
  px+=s*.10;py+=.13;pz-=.30;});
 // sirip pipi
 const finShape=new THREE.Shape();finShape.moveTo(0,0);
 finShape.lineTo(s*.62,.34);finShape.lineTo(s*.50,-.06);finShape.lineTo(s*.68,-.42);
 finShape.lineTo(0,-.34);finShape.closePath();
 const fin=new THREE.Mesh(new THREE.ShapeGeometry(finShape),wingMat);
 fin.position.set(s*.34,-.02,-.18);fin.rotation.y=s*.5;dHead.add(fin);
 // taring atas + gigi rahang
 for(let k=0;k<4;k++){const tooth=new THREE.Mesh(new THREE.ConeGeometry(.042,.24-k*.03,7),boneMat);
  tooth.position.set(s*(.09+k*.055),-.34,.42+k*.22);tooth.rotation.x=Math.PI;dHead.add(tooth);
  const lt=new THREE.Mesh(new THREE.ConeGeometry(.036,.17,7),boneMat);
  lt.position.set(s*(.08+k*.05),.10,.34+k*.20);jawG.add(lt);}});
const mouthGlow=new THREE.PointLight(0xff7a26,120,16,2);
mouthGlow.position.set(0,-.15,1.15);dHead.add(mouthGlow);
// semburan api melengkung ke kristal Badai lawan + bara aether
function particleStream(n,fn,color,size,opacity){const geo=new THREE.BufferGeometry();
 const arr=[];for(let i=0;i<n;i++)arr.push(...fn(i/n));
 geo.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({color,size,transparent:true,
  opacity,blending:THREE.AdditiveBlending,depthWrite:false}));
 fusion.add(pts);return pts;}
const fireCurve=new THREE.QuadraticBezierCurve3(
 V3(2.35,5.55,.45),V3(4.6,4.7,-2.6),V3(4.9,2.6,-6.2));
const fireCone=taperedTube(fireCurve.getPoints(14),.16,.82,
 new THREE.MeshBasicMaterial({color:0xff6a1a,transparent:true,opacity:.52,
  blending:THREE.AdditiveBlending,depthWrite:false}),36,12);
fireCone.castShadow=false;fusion.add(fireCone);
const fireCore=taperedTube(fireCurve.getPoints(14),.08,.42,
 new THREE.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.68,
  blending:THREE.AdditiveBlending,depthWrite:false}),36,10);
fireCore.castShadow=false;fusion.add(fireCore);
particleStream(650,t=>{const p=fireCurve.getPoint(t);const spread=.10+t*.85;
 return[p.x+(rnd()-.5)*spread,p.y+(rnd()-.5)*spread,p.z+(rnd()-.5)*spread];},
 0xff7a1a,.30,.95);
particleStream(320,t=>{const p=fireCurve.getPoint(t*.72);const spread=.06+t*.4;
 return[p.x+(rnd()-.5)*spread,p.y+(rnd()-.5)*spread,p.z+(rnd()-.5)*spread];},
 0xffd24a,.20,.95);
particleStream(700,()=>{const a=rnd()*6.283,r=.4+rnd()*2.5;
 return[Math.cos(a)*r,.5+rnd()*5.4,1.05+Math.sin(a)*r*.62];},0xc084fc,.115,.95);
particleStream(260,()=>[(rnd()-.5)*15,.4+rnd()*7.5,(rnd()-.5)*11-1],0xffc46b,.085,.8);

// ---------- animasi halus + mode shot ----------
let t=0;
function loop(){requestAnimationFrame(loop);t+=.016;
 wiz.position.y=.13+Math.sin(t*1.6)*.045;
 wiz.rotation.y=.42+Math.sin(t*.55)*.05;
 armL.sh.rotation.z=-1.02+Math.sin(t*2.2)*.08;
 sparks.rotation.y=t*2.6;sparks.position.y=4.55+Math.sin(t*3.1)*.09;
 dragon.position.y=Math.sin(t*1.9)*.13;
 dragon.rotation.y=Math.sin(t*.8)*.045;
 wingL.rotation.z=-.16+Math.sin(t*2.4)*.10;
 wingR.rotation.z=.16-Math.sin(t*2.4)*.10;
 fusionRing.rotation.z=t*.9;fusionDisc.rotation.z=-t*.55;
 orbitCards.forEach((c,i)=>{const a=t*1.15+i*Math.PI;
  c.position.set(Math.cos(a)*2.65,1.7+Math.sin(t*2.4+i*2)*.22,1.05+Math.sin(a)*1.3);
  c.rotation.y=Math.sin(a)*.55;});
 heartCry.rotation.y=t*.8;
 crystalMats.forEach((m,i)=>{m.emissiveIntensity=.92+Math.sin(t*2.6+i*1.3)*.22;});
 renderer.render(scene,cam);}
loop();
addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;
 cam.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
window.__AETHER_MOCKUP={version:2,cards:CARDS.map(c=>c.n),lanes:LANES.map(l=>l.name)};
