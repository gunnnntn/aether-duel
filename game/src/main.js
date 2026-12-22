// Aether Duel — main game: screens, draft, ladder, collection, Three.js battle,
// living 3D emergence for every card, AI turns, tutorial, autosave/resume.
// Modules: data.js (Greek catalogue) · myth-*.js + phase1.js (Phase 1: 106 cards,
//          10 factions merged into DATA = 149 cards / 13 factions) · engine.js
//          (rules) · ai.js · arenas.js · models.js (Greek 3D) + Phase 1 module
//          builders via PHASE1.buildModel dispatch · audio.js (procedural SFX)
//          · animations.js (AD.ANIM attack/hit VFX, wired in initGL below)
(function(){
'use strict';
const {DATA,ENGINE:E,AI,MODELS,SFX,PHASE1}=window.AD;
const C=DATA.bySlug, $=id=>document.getElementById(id);
const LANE_X=[-4.9,0,4.9], SLOT_Z={1:[-3.1,-1.05],0:[1.35,3.55]}, CRY_Z={1:-6.55,0:6.15};

// Drawn inline icons (gun-unslop: no emoji as UI icons). currentColor, .ic sizing in style.css.
const IC={
 bolt:'<svg class="ic ic-bolt" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/></svg>',
 heart:'<svg class="ic ic-heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4c.9-1.3 2.3-2.4 4.3-2.4 3.4 0 5.3 3.6 3.7 6.7C19.5 16.1 12 21 12 21z" transform="scale(.92) translate(1,0)"/></svg>',
 flame:'<svg class="ic ic-flame" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4-3 5.5-3 9a3 3 0 0 0 6 0c0-1.2-.5-2-1-3 2.6 1.3 4 3.8 4 6.5A6.5 6.5 0 0 1 5.5 21 6.8 6.8 0 0 1 5 14c0-5 5-7 7-12z"/></svg>',
 shield:'<svg class="ic ic-shield" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 20 5v6c0 5-3.4 8.7-8 11C7.4 19.7 4 16 4 11V5z"/></svg>',
 frost:'<svg class="ic ic-frost" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 2h2v20h-2zM3.3 6.5l1.7-1 15 8.7-1.7 1zM20.7 6.5l-15 8.7-1.7-1 15-8.7z" transform="rotate(30 12 12)"/></svg>',
 sick:'<svg class="ic ic-sick" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',
 gem:'<svg class="ic ic-gem" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10l4 6-9 12L3 9z"/></svg>',
 skull:'<svg class="ic ic-skull" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a8 8 0 0 1 8 8c0 3-1.6 5-3.5 6.2V20h-9v-3.8C5.6 15 4 13 4 10a8 8 0 0 1 8-8zM8.5 13a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6zm7 0a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z"/></svg>',
 fuse:'<svg class="ic ic-fuse" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="12" r="5.5"/><circle cx="16" cy="12" r="5.5" opacity=".65"/></svg>',
};
const slotPos=(side,lane,slot)=>new THREE.Vector3(LANE_X[lane],0.27,SLOT_Z[side][slot]);
const cryPos=(side,lane)=>new THREE.Vector3(LANE_X[lane],side?2.0:1.35,CRY_Z[side]);

// ---------- profile / persistence ----------
const PKEY='aether-duel-profile-v1', SKEY='aether-duel-save-v1';
let profile={collection:{},unlockedOpp:1,arenas:['sunset'],wins:0,muted:false,tutorialDone:false};
try{ const p=JSON.parse(localStorage.getItem(PKEY)); if(p) profile=Object.assign(profile,p); }catch(e){}
function saveProfile(){ try{localStorage.setItem(PKEY,JSON.stringify(profile));}catch(e){} }
SFX.setMuted(profile.muted);
let selOpp=DATA.OPPONENTS[0], selArena='sunset', selFaction=null, draftDeck=[], draftPick=0;
let G=null; // {state, meta:{opp,arena,faction}, busy, mode...}

function show(id){ document.querySelectorAll('.screen').forEach(s=>s.classList.add('hidden'));
  $(id).classList.remove('hidden'); }
function refreshMenu(){
  $('btn-resume').classList.toggle('hidden',!localStorage.getItem(SKEY));
  $('btn-mute').textContent=profile.muted?'Suara: Mati':'Suara: Nyala';
  $('btn-mute2').textContent=profile.muted?'Suara mati':'Suara';
  const owned=Object.keys(profile.collection).filter(k=>profile.collection[k]>0&&C[k]).length;
  $('menu-progress').textContent=`Kemenangan: ${profile.wins} · Koleksi: ${owned}/${DATA.CARDS.length} kartu · Arena terbuka: ${profile.arenas.length}/5`;
}
$('btn-mute').onclick=$('btn-mute2').onclick=()=>{ profile.muted=!profile.muted;
  SFX.setMuted(profile.muted); saveProfile(); refreshMenu(); };
document.addEventListener('pointerdown',()=>SFX.unlock(),{once:true});

// ---------- ladder / arena select ----------
function renderLadder(){
  const list=$('ladder-list'); list.innerHTML='';
  DATA.OPPONENTS.forEach((o,i)=>{
    const locked=i>=profile.unlockedOpp, d=document.createElement('div');
    d.className='opp-card'+(selOpp===o?' selected':'')+(locked?' locked':'');
    d.innerHTML=`<b>${i+1}. ${o.name}</b>
      <div class="meta">Kubu ${DATA.FACTIONS[o.faction].name} · gaya ${{aggressive:'agresif',defensive:'defensif',control:'kontrol',fusion:'fusion'}[o.personality]} · kekuatan ${Math.round(o.quality*100)}%${o.boss?' · BOSS FUSION':''}</div>
      <div class="line">"${o.line}"</div>`;
    if(!locked) d.onclick=()=>{ selOpp=o; SFX.click(); renderLadder(); };
    list.appendChild(d);
  });
  const al=$('arena-list'); al.innerHTML='';
  DATA.ARENAS.forEach(a=>{
    const unlocked=profile.arenas.includes(a.id), d=document.createElement('div');
    d.className='arena-card'+(selArena===a.id?' selected':'')+(unlocked?'':' locked');
    d.innerHTML=`<img src="assets/arena/${a.id}.jpg" alt="${a.name}"><b>${a.name}</b>
      <div class="meta">${unlocked?'Terbuka':a.unlock}</div>`;
    if(unlocked) d.onclick=()=>{ selArena=a.id; SFX.click(); renderLadder(); };
    al.appendChild(d);
  });
}
$('btn-play').onclick=()=>{ SFX.click(); renderLadder(); show('scr-ladder'); };
$('btn-ladder-back').onclick=()=>{ refreshMenu(); show('scr-menu'); };
$('btn-to-draft').onclick=()=>{ SFX.click(); startDraft(); };
$('btn-draft-back').onclick=()=>{ renderLadder(); show('scr-ladder'); };

// ---------- draft ----------
function startDraft(){
  selFaction=null; draftDeck=[]; draftPick=0;
  $('draft-title').textContent='Pilih Kubumu';
  $('draft-sub').textContent=`Melawan ${selOpp.name} (${DATA.FACTIONS[selOpp.faction].name}) di arena ${DATA.ARENAS.find(a=>a.id===selArena).name}. Tiap kubu punya hero power dan gaya sendiri.`;
  $('btn-draft-auto').classList.add('hidden'); $('btn-start-duel').classList.add('hidden');
  $('draft-deck').textContent='';
  const area=$('draft-area'); area.innerHTML='';
  Object.entries(DATA.FACTIONS).forEach(([key,f])=>{
    const d=document.createElement('div'); d.className='faction-card';
    d.style.borderColor=f.color;
    d.innerHTML=`<h3 style="color:${f.color}">${f.name}</h3>
      <div class="meta" style="color:#d8c49a;font-size:13.5px;line-height:1.5">
      ${f.blurb||(key==='Olympus'?'Petir &amp; buff. Damage langsung, serangan ganda, kebangkitan Phoenix.':
        key==='Sea'?'Kontrol ombak. Bekukan, tarik, sembuhkan kristal, tentakel Kraken.':
        'Jiwa &amp; kebangkitan. Hisap nyawa, bangkit dari kubur, tatapan Medusa.')}<br>
      <b style="color:#ffd98a">Hero power — ${f.hero.name} (2 energi):</b> ${f.hero.desc}</div>`;
    d.onclick=()=>{ selFaction=key; SFX.click(); draftPick=0; draftDeck=[];
      $('btn-draft-auto').classList.remove('hidden'); nextDraftPick(); };
    area.appendChild(d);
  });
  show('scr-draft');
}
function draftOffers(){
  const ally=DATA.ALLIES&&DATA.ALLIES[selFaction]; // kubu Fase 1 draft hybrid dgn sekutu
  const pool=DATA.CARDS.filter(c=>c.faction===selFaction||(ally&&c.faction===ally));
  const counts={}; draftDeck.forEach(s=>counts[s]=(counts[s]||0)+1);
  // Same composition caps as engine.buildDeck (QA 2026-12-21): ally <=8,
  // Artefact <=1 total, Legendary <=4 total, Spell <=4 total. One pick adds
  // 3 copies, so a card is offered only if +3 stays within its cap — an
  // Artefact pick (+3) would break the <=1 cap, so artefacts are not offered
  // in manual draft (auto-deck via buildDeck can still carry 1). Per-slug
  // copies stay capped at 6 (two picks of one slug) as before.
  const comp={ally:0,artefact:0,legendary:0,spell:0};
  draftDeck.forEach(s=>{ const c=C[s]; if(!c) return;
    if(ally&&c.faction===ally) comp.ally++;
    if(c.type==='Artefact') comp.artefact++;
    if(c.rarity==='Legendary') comp.legendary++;
    if(c.type==='Spell') comp.spell++; });
  const avail=pool.filter(c=>(counts[c.slug]||0)+3<=6
    &&!(ally&&c.faction===ally&&comp.ally+3>8)
    &&!(c.type==='Artefact'&&comp.artefact+3>1)
    &&!(c.rarity==='Legendary'&&comp.legendary+3>4)
    &&!(c.type==='Spell'&&comp.spell+3>4));
  const offers=[]; let guard=0;
  while(offers.length<3&&guard++<200){
    const w={Common:10,Rare:7,Epic:4,Legendary:2};
    const wt=c=>w[c.rarity]*(c.faction===selFaction?1:0.45);
    let tot=avail.reduce((a,c)=>a+wt(c),0), r=Math.random()*tot, pick=avail[0];
    for(const c of avail){ r-=wt(c); if(r<=0){pick=c;break;} }
    if(!offers.includes(pick)) offers.push(pick);
  }
  return offers;
}
function nextDraftPick(){
  if(draftPick>=8){ $('draft-title').textContent='Deck Siap! (24 kartu)';
    $('draft-sub').textContent='Tekan Mulai Duel. Ingat: hancurkan 2 kristal lawan atau habiskan nyawanya.';
    $('draft-area').innerHTML=''; $('btn-draft-auto').classList.add('hidden');
    $('btn-start-duel').classList.remove('hidden'); renderDraftDeck(); return; }
  $('draft-title').textContent=`Draft ${DATA.FACTIONS[selFaction].name} — Pilihan ${draftPick+1}/8`;
  const ally=DATA.ALLIES&&DATA.ALLIES[selFaction];
  $('draft-sub').textContent='Pilih 1 kartu, kamu mendapat 3 salinannya. Seimbangkan biaya: kartu murah untuk awal, epik/legendaris untuk akhir.'+
    (ally?` Pool hybrid: ${DATA.FACTIONS[selFaction].name} + sekutu ${DATA.FACTIONS[ally].name}.`:'');
  const area=$('draft-area'); area.innerHTML='';
  draftOffers().forEach(c=>{
    const d=document.createElement('div'); d.className='draft-card';
    d.innerHTML=`<img src="assets/cards/${c.slug}.jpg" alt="${c.name}">`;
    d.title=`${c.name} — ${c.effect}`;
    d.onclick=()=>{ SFX.summon(c.rarity); draftDeck.push(c.slug,c.slug,c.slug);
      draftPick++; renderDraftDeck(); nextDraftPick(); };
    area.appendChild(d);
  });
  renderDraftDeck();
}
function renderDraftDeck(){
  if(!draftDeck.length){ $('draft-deck').textContent=''; return; }
  const counts={}; draftDeck.forEach(s=>counts[s]=(counts[s]||0)+1);
  $('draft-deck').innerHTML=`<b>Deck (${draftDeck.length}/24):</b> `+
    Object.entries(counts).map(([s,n])=>`${C[s].name} ×${n}`).join(' · ');
}
$('btn-draft-auto').onclick=()=>{ const tmp={rngState:(Math.random()*1e9)>>>0,events:[]};
  draftDeck=E.buildDeck(tmp,selFaction,0.6); draftPick=8; SFX.click(); nextDraftPick(); };
$('btn-start-duel').onclick=()=>{ SFX.click(); startDuel(selFaction,draftDeck,selOpp,selArena); };

// ---------- collection ----------
$('btn-collection').onclick=()=>{ SFX.click(); renderCollection(); show('scr-collection'); };
$('btn-collection-back').onclick=()=>{ refreshMenu(); show('scr-menu'); };
function renderCollection(){
  const owned=Object.keys(profile.collection).filter(k=>profile.collection[k]>0&&C[k]).length;
  $('collection-sub').textContent=`${owned}/${DATA.CARDS.length} kartu terkumpul. Menang duel untuk mendapat kartu baru (tanpa gacha). Klik galeri 3D untuk melihat wujud 3D kartu Yunani; kartu Fase 1 muncul 3D di arena.`;
  const grid=$('collection-grid'); grid.innerHTML='';
  for(const fac of [...Object.keys(DATA.FACTIONS),'Fusion']){
    const h=document.createElement('div'); h.className='col-faction';
    h.textContent=fac==='Fusion'?'FUSION':DATA.FACTIONS[fac].name.toUpperCase(); grid.appendChild(h);
    DATA.CARDS.filter(c=>c.faction===fac).forEach(c=>{
      const n=profile.collection[c.slug]||0, d=document.createElement('div');
      d.className='col-card'+(n?'':' locked');
      d.innerHTML=`<img src="assets/cards/${c.slug}.jpg" alt="${c.name}" loading="lazy">
        <div class="nm">${n?c.name:'???'}</div><div class="ct">${c.rarity} · ${n?'×'+n:'belum punya'}</div>`;
      d.title=n?`${c.name} — ${c.effect}`:'Menang duel untuk membuka kartu ini';
      grid.appendChild(d);
    });
  }
}

// ---------- Three.js battle scene ----------
let renderer,scene,camera,arenaObj=null,clockT=0,shake=0,camZoom=null,anim=null;
const models=new Map();      // uid -> THREE.Group
const plates=new Map();      // uid -> div
const tweens=[];
let particleSys=null;
function initGL(){
  if(renderer) return;
  renderer=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
  renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  // adaptive quality: software rasterisers (headless CI) get lower res + no shadow pass
  try{ const gl=renderer.getContext(), ext=gl.getExtension('WEBGL_debug_renderer_info');
    const name=ext?String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)):'';
    if(/swiftshader|llvmpipe|software/i.test(name)){
      renderer.setPixelRatio(0.6); renderer.shadowMap.enabled=false; // unslop P1: 0.42 was visibly blurry
      window.__AD_SOFTWARE_GL=name;
    } }catch(e){}
  renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.24;
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(47,1,0.1,300);
  if(!window.AD.buildArena){ // fallback lights (arenas.js brings its own rig)
    scene.add(new THREE.HemisphereLight(0xffd9b0,0x33261a,0.95));
    const sun=new THREE.DirectionalLight(0xffb37a,2.4);
    sun.position.set(-14,20,10); sun.castShadow=true;
    sun.shadow.mapSize.set(1024,1024);
    sun.shadow.camera.left=-16; sun.shadow.camera.right=16;
    sun.shadow.camera.top=16; sun.shadow.camera.bottom=-16; sun.shadow.camera.far=60;
    scene.add(sun);
    const fill=new THREE.DirectionalLight(0x9db8ff,0.55); fill.position.set(12,10,16); scene.add(fill);
  }
  const camFill=new THREE.DirectionalLight(0xffe0b8,1.35);
  camFill.position.set(6,12,18); scene.add(camFill); // keep player-side forms readable
  const rim=new THREE.DirectionalLight(0x9fd0ff,1.05);
  rim.position.set(-4,15,-18); scene.add(rim); // cool rim so silhouettes separate from the arena
  scene.add(new THREE.HemisphereLight(0xffe2c0,0x3a2c1e,0.38));
  makeParticles();
  // Attack/hit VFX (animations.js). Optional: if it failed to load, anim stays
  // null and animateEvent falls back to the original lunge/hit tweens.
  // deferImpactToDamage: attack() plays delivery only (small ring at target);
  // the following damage/crystalDamage event plays the impact + the ONE
  // damage number, so nothing is shown twice. onCamera routes all animator
  // camera feedback into the existing shake variable (frame() owns the camera
  // transform, so the animator must not move it directly), scaled down and
  // capped for eye comfort; 'punch' becomes a gentle shake floor, never a
  // zoom that would fight the arrival camZoom.
  if(window.AD.ANIM){
    const reducedMotion=typeof matchMedia==='function'&&
      matchMedia('(prefers-reduced-motion: reduce)').matches;
    anim=window.AD.ANIM.createAnimator({THREE,scene,camera,
      getModel:uid=>models.get(uid)||null,
      lanePos:(side,lane,slot)=>slotPos(side,lane,slot),
      crystalPos:(side,lane)=>cryPos(side,lane),
      cardInfo:slug=>C[slug],
      deferImpactToDamage:true,
      // Animator passes a position already raised ~1.6; dmgFloat adds its own
      // 1.6 lift, so subtract it back to keep numbers at the usual height.
      // Burn/poison ticks arrive as a plain damage event (source 'burn' /
      // 'poison') right after their tick event, so the ONE number is shown
      // here with its icon instead of floating a second one in burnTick.
      damageNumber:(pos,text,opts)=>{
        const p=pos&&pos.clone?pos.clone():new THREE.Vector3(pos.x,pos.y,pos.z);
        p.y-=1.6;
        const src=opts&&opts.profile&&opts.profile.slug;
        if(src==='burn'||src==='poison')
          dmgFloat(p,(src==='burn'?IC.flame+' ':IC.skull+' ')+text,'small');
        else dmgFloat(p,text,opts&&(opts.kind==='heal'||opts.kind==='small')?opts.kind:'');
      },
      onCamera:(kind,amount)=>{
        if(reducedMotion) return;
        if(kind==='shake') shake=Math.max(shake,Math.min(0.14,(amount||0)*0.55));
        else if(kind==='punch') shake=Math.max(shake,0.09);
      },
    });
  }
  resizeGL(); addEventListener('resize',resizeGL);
  requestAnimationFrame(frame);
}
function resizeGL(){
  if(!renderer) return;
  const w=innerWidth,h=innerHeight;
  renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
}
function camBase(){
  const a=camera.aspect||1.6;
  if(a<0.75) return {pos:new THREE.Vector3(0,17.5,25.5),look:new THREE.Vector3(0,0.2,-2.6)};
  if(a<1.15) return {pos:new THREE.Vector3(0,14.5,21.5),look:new THREE.Vector3(0,0.4,-2.4)};
  return {pos:new THREE.Vector3(0,11.8,17.6),look:new THREE.Vector3(0,0.6,-2.2)};
}
function makeParticles(){
  const N=700, pos=new Float32Array(N*3), col=new Float32Array(N*3);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.BufferAttribute(col,3));
  const mat=new THREE.PointsMaterial({size:0.16,vertexColors:true,transparent:true,opacity:0.95,
    depthWrite:false,blending:THREE.AdditiveBlending});
  const points=new THREE.Points(geo,mat); points.frustumCulled=false; scene.add(points);
  particleSys={N,pos,col,vel:new Float32Array(N*3),life:new Float32Array(N),head:0,geo};
}
const _c=new THREE.Color();
function burst(p,colorHex,count,speed,up){
  if(!particleSys) return; _c.setHex(colorHex);
  for(let i=0;i<count;i++){
    const j=particleSys.head; particleSys.head=(j+1)%particleSys.N;
    particleSys.pos.set([p.x,p.y,p.z],j*3);
    const a=Math.random()*Math.PI*2, r=(0.3+Math.random()*0.7)*(speed||2.2);
    particleSys.vel.set([Math.cos(a)*r,Math.random()*(up||2.6),Math.sin(a)*r],j*3);
    particleSys.col.set([_c.r,_c.g,_c.b],j*3);
    particleSys.life[j]=0.7+Math.random()*0.8;
  }
}
function updateParticles(dt){
  if(!particleSys) return;
  for(let j=0;j<particleSys.N;j++){
    if(particleSys.life[j]<=0) continue;
    particleSys.life[j]-=dt;
    const i=j*3;
    particleSys.vel[i+1]-=3.2*dt;
    particleSys.pos[i]+=particleSys.vel[i]*dt;
    particleSys.pos[i+1]+=particleSys.vel[i+1]*dt;
    particleSys.pos[i+2]+=particleSys.vel[i+2]*dt;
    if(particleSys.life[j]<=0) particleSys.pos[i+1]=-50;
  }
  particleSys.geo.attributes.position.needsUpdate=true;
  particleSys.geo.attributes.color.needsUpdate=true;
}
function tween(dur,onUpdate,ease){ return new Promise(res=>{
  tweens.push({t:0,dur,onUpdate,ease:ease||(k=>1-Math.pow(1-k,3)),res}); }); }
const wait=s=>tween(s,()=>{},k=>k);
let lastFrameT=performance.now();
function frame(){
  requestAnimationFrame(frame);
  const now=performance.now();
  const dt=Math.min(0.4,Math.max(0.001,(now-lastFrameT)/1000)); // wall-clock: animations stay on time even at low fps (0.12 cap made tweens run ~3x slow under SwiftShader)
  lastFrameT=now;
  clockT+=dt;
  for(let i=tweens.length-1;i>=0;i--){ const tw=tweens[i]; tw.t+=dt;
    const k=Math.min(1,tw.t/tw.dur); tw.onUpdate(tw.ease(k),k);
    if(k>=1){ tweens.splice(i,1); tw.res(); } }
  // Animator clamps its internal dt to 0.05; substep so attack VFX keep
  // wall-clock pace at low fps like the tweens above (dt here is <=0.4).
  if(anim) for(let rem=dt;rem>0;rem-=0.05) anim.update(Math.min(0.05,rem));
  if(arenaObj) arenaObj.update(clockT);
  for(const [uid,root] of models){
    const u=G&&E.unitById(G.state,uid);
    const pose=root.userData.pose, phase=root.userData.posePhase;
    MODELS.animateModel(root,clockT,phase,pose);
    // ambient element particles
    if(u&&Math.random()<0.10){
      const col=[0xff7a3c,0x7fd4ff,0xb8c7d9][u.lane];
      burst(new THREE.Vector3(root.position.x+(Math.random()-0.5)*0.9,0.45,root.position.z+(Math.random()-0.5)*0.9),col,1,0.25,1.1);
    }
  }
  updateParticles(dt);
  // camera
  const base=camBase(); let pos=base.pos, look=base.look;
  if(camZoom){ pos=base.pos.clone().lerp(camZoom.pos,camZoom.k);
    look=base.look.clone().lerp(camZoom.look,camZoom.k); }
  camera.position.copy(pos);
  if(shake>0.001){ camera.position.x+=(Math.random()-0.5)*shake;
    camera.position.y+=(Math.random()-0.5)*shake; shake*=Math.pow(0.02,dt); }
  camera.lookAt(look);
  if(G&&!$('scr-battle').classList.contains('hidden')){ updateLabels(); tickTimer(dt); }
  renderer.render(scene,camera);
}
const texCache={};
function cardTexture(slug){
  if(!texCache[slug]){ texCache[slug]=new THREE.TextureLoader().load('assets/cards/'+slug+'.jpg');
    texCache[slug].colorSpace=THREE.SRGBColorSpace; }
  return texCache[slug];
}
function setupArena(arenaId){
  initGL();
  if(arenaObj){ arenaObj.dispose(); arenaObj=null; }
  for(const [,root] of models) scene.remove(root);
  models.clear(); plates.forEach(d=>d.remove()); plates.clear();
  // NOTE: fullscreen scene.background texture tanked frame time (swiftshader + low-end);
  // arenas.js builds its own sky/pillars per arena, menu/draft use the painted arena art.
  scene.background=new THREE.Color(0x241a12);
  scene.fog=new THREE.Fog(0x4a3423,42,120);
  if(window.AD.buildArena){
    arenaObj=window.AD.buildArena(arenaId,THREE);
    scene.add(arenaObj.group);
    // perf: 8 point lights + 2048 shadow map is too costly on mid phones;
    // crystal/flame glow reads via emissive+halos, keep hemi+sun+fill.
    arenaObj.group.traverse(o=>{
      if(o.isPointLight) o.visible=false;
      if(o.isDirectionalLight&&o.castShadow){ o.shadow.mapSize.set(1024,1024);
        if(o.shadow.map){ o.shadow.map.dispose(); o.shadow.map=null; } }
    });
    if(arenaObj.fog) scene.fog=new THREE.Fog(arenaObj.fog.color,arenaObj.fog.near,arenaObj.fog.far);
  }
  buildLabelLayer();
}
// ---------- labels / hit areas ----------
let slotHits=[],crystalChips=[];
function buildLabelLayer(){
  const layer=$('labels'); layer.innerHTML=''; slotHits=[]; crystalChips=[];
  for(const side of [1,0]) for(let lane=0;lane<3;lane++) for(let slot=0;slot<2;slot++){
    const d=document.createElement('div'); d.className='slot-hit';
    d.dataset.side=side; d.dataset.lane=lane; d.dataset.slot=slot;
    d.id=`slot-${side}-${lane}-${slot}`;
    d.onclick=()=>onSlotClick(side,lane,slot);
    d.ondragover=e=>e.preventDefault();
    d.ondrop=e=>{ e.preventDefault(); onSlotClick(side,lane,slot); };
    layer.appendChild(d); slotHits.push(d);
  }
  for(const side of [1,0]) for(let lane=0;lane<3;lane++){
    const d=document.createElement('div'); d.className='crystal-chip';
    d.id=`crystal-${side}-${lane}`;
    d.style.background=['rgba(168,35,28,.9)','rgba(28,90,138,.9)','rgba(71,85,105,.94)'][lane];
    d.onclick=()=>onCrystalClick(side,lane);
    layer.appendChild(d); crystalChips.push({el:d,side,lane});
  }
}
const _v=new THREE.Vector3();
function project(p,yOff){
  _v.copy(p); _v.y+=(yOff||0); _v.project(camera);
  return {x:(_v.x*0.5+0.5)*innerWidth,y:(-_v.y*0.5+0.5)*innerHeight,behind:_v.z>1};
}
function updateLabels(){
  if(!G) return;
  for(const d of slotHits){
    const p=project(slotPos(+d.dataset.side,+d.dataset.lane,+d.dataset.slot),0.15);
    d.style.left=p.x+'px'; d.style.top=p.y+'px'; d.style.zIndex=Math.round(p.y);
    d.classList.toggle('occupied',!!G.state.board[+d.dataset.lane][+d.dataset.side][+d.dataset.slot]);
  }
  const bbTop=$('bottombar').getBoundingClientRect().top;
  for(const c of crystalChips){
    const p=project(cryPos(c.side,c.lane),0);
    // player crystals sit behind the hand: pin their chips just above it, never under cards
    if(c.side===0) p.y=Math.min(p.y,bbTop-18);
    p.x=Math.max(54,Math.min(innerWidth-54,p.x)); // chips never clip at narrow widths
    c.el.style.left=p.x+'px'; c.el.style.top=p.y+'px';
    c.el.style.opacity=(camZoom&&camZoom.arrival&&camZoom.k>0.04)?'0.15':''; // fade lane chips during legendary arrival
    const hp=G.state.sides[c.side].crystals[c.lane];
    c.el.textContent=`${DATA.LANES[c.lane].name} · ${Math.max(0,hp)}`;
    c.el.classList.toggle('dead',hp<=0);
  }
  for(const [uid,root] of models){
    let plate=plates.get(uid);
    if(!plate){ plate=document.createElement('div'); plate.className='unit-plate';
      $('labels').appendChild(plate); plates.set(uid,plate); }
    const u=E.unitById(G.state,uid);
    if(!u){ plate.style.display='none'; continue; }
    const p=project(root.position,0.12);
    plate.style.display=''; plate.style.left=p.x+'px';
    plate.style.top=(Math.min(p.y+6,bbTop-76)-(u.side===0&&u.slot===1?30:0))+'px'; // clears hand/chips; back-slot plate lifted so same-lane plates don't stack
    const st=(u.root>0?IC.frost:'')+(u.burn>0?IC.flame:'')+(u.shield>0?IC.shield:'')+(u.sick?IC.sick:'');
    plate.innerHTML=`<span class="nm">${C[u.slug].name}${st?' '+st:''}</span>
      <span class="atk">${E.effAtk(G.state,u)}</span><span class="hp${u.hp<u.maxHp?' hurt':''}">${u.hp}</span>`;
  }
  for(const [uid,plate] of plates) if(!models.has(uid)){ plate.remove(); plates.delete(uid); }
}
function dmgFloat(worldPos,text,cls){
  const p=project(worldPos,1.6), d=document.createElement('div');
  d.className='dmg-float '+(cls||''); d.innerHTML=text; // callers pass numbers + IC icons only
  d.style.left=p.x+'px'; d.style.top=p.y+'px';
  $('labels').appendChild(d); setTimeout(()=>d.remove(),1100);
}
function logLine(text){
  const log=$('log'), d=document.createElement('div'); d.textContent=text;
  log.appendChild(d); while(log.children.length>3) log.firstChild.remove();
}
function banner(title,sub,ms){
  $('banner-title').textContent=title; $('banner-sub').textContent=sub||'';
  $('banner').classList.remove('hidden');
  clearTimeout(banner._t); banner._t=setTimeout(()=>$('banner').classList.add('hidden'),ms||1900);
}
function hint(text){
  if(!text){ $('hint').classList.add('hidden'); return; }
  $('hint').textContent=text; $('hint').classList.remove('hidden');
}

// ---------- duel flow ----------
function startDuel(faction,deck,opp,arenaId,opts){
  opts=opts||{};
  const tmp={rngState:(Math.random()*1e9)>>>0,events:[]};
  const oppDeck=E.buildDeck(tmp,opp.faction,opp.quality);
  const state=E.createGame({factions:[faction,opp.faction],decks:[deck.slice(),oppDeck],
    seed:(Math.random()*1e9)>>>0});
  G={state,meta:{oppId:opp.id,arena:arenaId,faction,deck:deck.slice()},
     opp,busy:false,selHand:-1,selUnit:null,fusePair:null,targeting:null,
     timer:90,tutorial:!!opts.tutorial,over:false};
  state.events.length=0;
  setupArena(arenaId);
  show('scr-battle'); $('gameover').classList.add('hidden');
  $('log').innerHTML='';
  logLine(`${opp.name}: "${opp.line}"`); // subtitle dialog lawan
  SFX.startAmbience(arenaId); SFX.startMusic(); SFX.setIntensity(0.35);
  SFX.voice(opp.id||opp.faction,4,0.3);
  logLine('Hancurkan 2 kristal lawan! Klik kartu, lalu klik slot jalur.');
  refreshHUD(); renderHand(); autosave();
  if(opts.tutorial) startTutorial();
}
function autosave(){
  if(!G||G.over) return;
  try{ const copy=JSON.parse(JSON.stringify(G.state,(k,v)=>k==='_retaliated'||k==='events'?undefined:v));
    copy.events=[];
    localStorage.setItem(SKEY,JSON.stringify({state:copy,meta:G.meta})); }catch(e){}
}
$('btn-resume').onclick=()=>{
  try{ const save=JSON.parse(localStorage.getItem(SKEY)); if(!save) return;
    const opp=DATA.OPPONENTS.find(o=>o.id===save.meta.oppId)||DATA.OPPONENTS[0];
    G={state:save.state,meta:save.meta,opp,busy:false,selHand:-1,selUnit:null,
       fusePair:null,targeting:null,timer:90,tutorial:false,over:false};
    G.state.events=[];
    setupArena(save.meta.arena); show('scr-battle');
    $('gameover').classList.add('hidden'); $('log').innerHTML='';
    syncModelsInstant(); refreshHUD(); renderHand();
    logLine('Duel dilanjutkan dari simpanan.');
    if(G.state.turn===1) aiTurn();
  }catch(e){ logLine('Simpanan rusak.'); }
};
function refreshHUD(){
  if(!G) return; const s=G.state, me=s.sides[0], foe=s.sides[1];
  $('opp-chip').innerHTML=`<b>${G.opp.name}</b> · ${DATA.FACTIONS[foe.faction].name}<br>
    ${IC.heart} ${foe.life} · tangan ${foe.hand.length} · dek ${foe.deck.length} · ${IC.bolt} ${foe.energy}/${foe.maxEnergy}
    ${foe.artefact?'<br>artefak: '+C[foe.artefact].name:''}`;
  const emp=E.empoweredLane?E.empoweredLane(s):-1;
  $('round-chip').innerHTML=`RONDE ${s.round} · ${s.turn===0?'GILIRANMU':'GILIRAN LAWAN'}`+
    (emp>=0?`<br><span class="emp">Jalur ${DATA.LANES[emp].name} menguat!</span>`:'');
  $('player-chip').innerHTML=`<b>Kamu</b> · ${DATA.FACTIONS[me.faction].name}<br>
    ${IC.heart} ${me.life} · ${IC.bolt} <b>${me.energy}</b>/${me.maxEnergy} · dek ${me.deck.length}
    ${me.artefact?'<br>artefak: '+C[me.artefact].name:''}`;
  const hero=DATA.FACTIONS[me.faction].hero;
  const hb=$('btn-hero');
  hb.innerHTML=`${hero.name} (2${IC.bolt})`;
  hb.title=hero.desc;
  hb.disabled=!(s.turn===0&&!G.busy&&!me.heroUsed&&me.energy>=2&&!G.over);
  $('btn-end').disabled=!(s.turn===0&&!G.busy&&!G.over);
  updateFuseButton();
}
function updateFuseButton(){
  const b=$('btn-fuse');
  if(G&&G.fusePair){
    const a=E.unitById(G.state,G.fusePair[0]),bb=E.unitById(G.state,G.fusePair[1]);
    if(a&&bb){ const slug=E.previewFusion(G.state,a,bb);
      b.classList.remove('hidden');
      if(!slug){ b.innerHTML=IC.fuse+' Fusion butuh gabungan biaya ≥4';
        b.disabled=true;
        hint(`${C[a.slug].name} (${C[a.slug].cost} energi) + ${C[bb.slug].name} (${C[bb.slug].cost} energi) = ${E.combinedCost(a,bb)} energi — fusion butuh gabungan biaya minimal 4.`);
        return; }
      b.innerHTML=`${IC.fuse} FUSION → ${C[slug].name} (1${IC.bolt})`;
      b.disabled=G.busy||G.state.sides[0].energy<1;
      hint(`${C[a.slug].name} + ${C[bb.slug].name} → ${C[slug].name} (${C[slug].atk}/${C[slug].hp}, ${C[slug].effect}). Klik FUSION untuk menyatukan!`);
      return; }
  }
  b.classList.add('hidden');
}
function renderHand(){
  const hand=$('hand'); hand.innerHTML='';
  if(!G) return; const me=G.state.sides[0];
  me.hand.forEach((slug,i)=>{
    const c=C[slug], d=document.createElement('div');
    d.className='hand-card'+(G.selHand===i?' selected':'')+(c.cost>me.energy?' unplayable':'')
      +(c.rarity==='Legendary'?' hc-legendary':'');
    // unslop P1: readable name + ATK/HP overlay, border in faction identity colour
    const fc=(DATA.FACTIONS[c.faction]&&DATA.FACTIONS[c.faction].color)||'#c9973f';
    const stats=(c.type==='Unit'||c.type==='Fusion')
      ?`<span class="hc-stats"><span class="hc-atk">${c.atk}</span><span class="hc-hp">${c.hp}</span></span>`:'';
    d.innerHTML=`<img src="assets/cards/${slug}.jpg" alt="${c.name}" style="border-color:${fc}"><span class="cost">${c.cost}</span>${stats}<span class="hc-name">${c.name}</span>`;
    d.title=`${c.name} (${c.rarity} ${c.type}) — ${c.effect}`;
    d.draggable=true;
    d.onclick=()=>onHandClick(i);
    d.ondragstart=e=>{ onHandClick(i); e.dataTransfer.setData('text/plain',String(i)); };
    hand.appendChild(d);
  });
}
function clearTargeting(){
  G.selHand=-1; G.targeting=null;
  slotHits.forEach(d=>d.classList.remove('targetable','enemy-target'));
  renderHand();
}
function markSlots(pred,cls){
  slotHits.forEach(d=>{
    const side=+d.dataset.side,lane=+d.dataset.lane,slot=+d.dataset.slot;
    d.classList.toggle(cls||'targetable',!!pred(side,lane,slot));
  });
}
function onHandClick(i){
  if(!G||G.busy||G.over||G.state.turn!==0) return;
  SFX.unlock();
  if(G.selHand===i){ clearTargeting(); hint(null); return; }
  const slug=G.state.sides[0].hand[i], c=C[slug];
  if(c.type==='Fusion'){ SFX.error(); hint(`${c.name} kartu fusion — tidak bisa dimainkan dari tangan, hanya lahir dari fusion dua unit.`); return; }
  if(c.cost>G.state.sides[0].energy){ SFX.error(); hint(`Energi kurang: ${c.name} butuh ${c.cost} energi.`); return; }
  G.selHand=i; G.selUnit=null; G.fusePair=null; updateFuseButton(); renderHand();
  if(c.type==='Unit'){
    G.targeting={kind:'unit'};
    markSlots((side,lane,slot)=>side===0&&!G.state.board[lane][0][slot]);
    hint(`${c.name}: klik slot kosong di jalur Api/Es/Badai — wujud 3D-nya akan muncul di sana.`);
  } else if(c.type==='Artefact'){
    playSelected({});
  } else if(c.fx==='spellBolt'||c.fx==='freeze1'){
    G.targeting={kind:'spell-unit'};
    markSlots((side,lane,slot)=>side===1&&!!G.state.board[lane][1][slot],'enemy-target');
    hint(`${c.name}: ${c.effect}. Klik unit musuh, atau klik kristal musuh.`);
  } else if(c.fx==='spellBifrost'){
    if(!E.units(G.state,0).length){ playSelected({}); return; }
    G.targeting={kind:'bifrost-unit'};
    markSlots((side,lane,slot)=>side===0&&!!G.state.board[lane][0][slot]);
    hint(`${c.name}: klik unitmu yang mau dipindah ke jalur lain (+1 ATK).`);
  } else if(c.fx==='spellPeach'){
    if(!E.units(G.state,0).length){ playSelected({}); return; }
    G.targeting={kind:'spell-own-unit'};
    markSlots((side,lane,slot)=>side===0&&!!G.state.board[lane][0][slot]);
    hint(`${c.name}: klik unitmu — sembuh 3 + Perisai.`);
  } else if(c.fx==='poseidonWave'){
    playSelected({});
  } else {
    G.targeting={kind:'spell-lane'};
    markSlots(side=>side===1,'enemy-target');
    hint(`${c.name}: klik jalur musuh — ${c.effect}.`+
      (c.fx==='spellFog'?' Fusion musuh di jalur itu TERBELAH kembali!':''));
  }
}
async function playSelected(target){
  const i=G.selHand; if(i<0) return;
  const slug=G.state.sides[0].hand[i];
  const r=E.playCard(G.state,0,i,target);
  if(!r.ok){ SFX.error(); hint(r.why); return; }
  clearTargeting(); hint(null);
  await processEvents(); afterAction();
}
function onCrystalClick(side,lane){
  if(!G||G.busy||G.over||G.state.turn!==0) return;
  if(G.targeting&&G.targeting.kind==='spell-unit'&&side===1){ playSelected({lane,crystal:true}); return; }
  if(G.targeting&&G.targeting.kind==='spell-lane'&&side===1){ playSelected({lane}); return; }
  if(G.targeting&&G.targeting.kind==='hero-unit'&&side===1){ useHero({crystal:true}); return; }
  if(G.targeting&&G.targeting.kind==='hero-lane'&&side===1){ useHero({lane}); return; }
  if(G.targeting&&G.targeting.kind==='hero-poly'&&side===0){ useHero({lane:0}); return; }
}
function onSlotClick(side,lane,slot){
  if(!G||G.busy||G.over||G.state.turn!==0) return;
  const u=G.state.board[lane][side][slot];
  if(G.targeting){
    const k=G.targeting.kind;
    if(k==='unit'&&side===0&&!u){ playSelected({lane,slot}); return; }
    if(k==='spell-unit'&&side===1&&u){ playSelected({uid:u.uid}); return; }
    if(k==='spell-lane'&&side===1){ playSelected({lane}); return; }
    if(k==='hero-unit'&&side===1&&u){ useHero({uid:u.uid}); return; }
    if(k==='hero-slot'&&side===0&&!u){ useHero({lane,slot}); return; }
    if(k==='hero-lane'&&side===1){ useHero({lane}); return; }
    if(k==='hero-poly'&&side===1&&u){ useHero({uid:u.uid}); return; }
    if(k==='hero-own-unit'&&side===0&&u){ useHero({uid:u.uid}); return; }
    if(k==='spell-own-unit'&&side===0&&u){ playSelected({uid:u.uid}); return; }
    if(k==='bifrost-unit'&&side===0&&u){
      G.targeting={kind:'bifrost-dest',uid:u.uid};
      markSlots((s2,l2,sl2)=>s2===0&&l2!==lane&&!G.state.board[l2][0][sl2]);
      hint(`${C[u.slug].name}: klik slot kosong di jalur lain.`); return; }
    if(k==='bifrost-dest'&&side===0&&!u){ playSelected({uid:G.targeting.uid,lane,slot}); return; }
  }
  // own unit: select for fusion / move
  if(side===0&&u){
    if(G.selUnit===u.uid){ G.selUnit=null; G.fusePair=null; hint(null); updateFuseButton(); return; }
    if(G.selUnit!=null){
      const a=E.unitById(G.state,G.selUnit);
      if(a&&a.lane===lane){ G.fusePair=[a.uid,u.uid]; SFX.click(); updateFuseButton(); return; }
      hint('Fusion harus dua unit di jalur yang sama.');
    }
    G.selUnit=u.uid; G.fusePair=null; SFX.click();
    const canMove=['moveOnce','nezhaWheels','wukongStaff'].includes(C[u.slug].fx)&&!u.moved;
    if(canMove) markSlots((s2,l2,sl2)=>s2===0&&l2!==lane&&!G.state.board[l2][0][sl2]);
    else slotHits.forEach(d=>d.classList.remove('targetable','enemy-target'));
    hint(`${C[u.slug].name} dipilih. Klik unitmu lain di jalur ${DATA.LANES[lane].name} untuk FUSION (1 energi)`+
      (canMove?', atau klik slot kosong jalur lain untuk pindah (Arus).':'.'));
    updateFuseButton(); return;
  }
  if(side===0&&!u&&G.selUnit!=null){
    const a=E.unitById(G.state,G.selUnit);
    if(a&&['moveOnce','nezhaWheels','wukongStaff'].includes(C[a.slug].fx)&&!a.moved){
      const r=E.moveUnit(G.state,0,a.uid,lane,slot);
      if(r.ok){ G.selUnit=null; slotHits.forEach(d=>d.classList.remove('targetable'));
        processEvents().then(afterAction); return; }
      hint(r.why);
    }
  }
}
$('btn-fuse').onclick=async()=>{
  if(!G||!G.fusePair||G.busy) return;
  const r=E.fuse(G.state,0,G.fusePair[0],G.fusePair[1]);
  if(!r.ok){ SFX.error(); hint(r.why); return; }
  G.fusePair=null; G.selUnit=null; hint(null);
  await processEvents(); afterAction();
};
$('btn-hero').onclick=()=>{
  if(!G||G.busy||G.state.turn!==0) return;
  const fac=G.state.sides[0].faction;
  const hero=DATA.FACTIONS[fac].hero;
  clearTargeting();
  if(fac==='Olympus'||fac==='Norse'||fac==='Slavic'){
    const foes=E.units(G.state,1);
    if(!foes.length){ useHero({crystal:true}); return; }
    G.targeting={kind:'hero-unit'};
    markSlots((side,lane,slot)=>side===1&&!!G.state.board[lane][1][slot],'enemy-target');
    hint(`${hero.name}: ${hero.desc} Klik unit musuh, atau klik kristal musuh.`);
  } else if(fac==='Underworld'){
    const free=E.freeSlots(G.state,0);
    if(!free.length){ useHero({}); return; }
    G.targeting={kind:'hero-slot'};
    markSlots((side,lane,slot)=>side===0&&!G.state.board[lane][0][slot]);
    hint('Jiwa Hades: klik slot kosong untuk memanggil token Jiwa 0/1.');
  } else if(fac==='Chinese'){
    if(!E.units(G.state,0).length){ useHero({}); return; }
    G.targeting={kind:'hero-own-unit'};
    markSlots((side,lane,slot)=>side===0&&!!G.state.board[lane][0][slot]);
    hint(`${hero.name}: klik unitmu — pindah ke jalur sebelah + Perisai.`);
  } else if(fac==='AztecMaya'||fac==='Celtic'){
    G.targeting={kind:'hero-lane'};
    markSlots(side=>side===1,'enemy-target');
    hint(`${hero.name}: ${hero.desc} Klik jalur${fac==='Celtic'?' musuh':''}.`);
  } else if(fac==='Polynesian'){
    G.targeting={kind:'hero-poly'};
    markSlots((side,lane,slot)=>side===1&&!!G.state.board[lane][1][slot],'enemy-target');
    hint(`${hero.name}: klik unit musuh untuk menggesernya, atau klik kristalmu untuk sembuh 3.`);
  } else { useHero({}); } // Sea/Egyptian/Japanese/Hindu/Mesopotamian: target otomatis
};
async function useHero(target){
  const r=E.heroPower(G.state,0,target);
  if(!r.ok){ SFX.error(); hint(r.why); return; }
  clearTargeting(); hint(null);
  await processEvents(); afterAction();
}
$('btn-end').onclick=async()=>{
  if(!G||G.busy||G.state.turn!==0||G.over) return;
  clearTargeting(); G.selUnit=null; G.fusePair=null; hint(null);
  SFX.click();
  E.endTurn(G.state);
  await processEvents(); afterAction();
  if(!G.over&&G.state.turn===1) aiTurn();
};
$('btn-surrender').onclick=async()=>{
  if(!G||G.over||G.busy) return;
  E.surrender(G.state,0);
  await processEvents(); afterAction();
};
function tickTimer(dt){
  if(!G||G.over||G.busy||G.state.turn!==0||G.tutorial&&tutorialStep>=0) return;
  G.timer-=dt;
  if(G.timer<=0){ G.timer=90; hint('Waktu habis — giliran selesai otomatis.');
    $('btn-end').click(); return; }
  const k=Math.max(0,G.timer/90);
  $('timer-bar').style.transform=`scaleX(${k})`;
  $('timer-text').textContent=Math.ceil(G.timer)+'s';
}
async function aiTurn(){
  if(!G||G.over) return;
  G.busy=true; refreshHUD();
  await wait(0.65);
  let guard=0;
  while(G.state.winner===null&&guard++<16){
    const a=AI.decide(G.state,1,{personality:G.opp.personality,quality:G.opp.quality});
    if(a.kind==='end') break;
    const r=AI.apply(G.state,1,a);
    if(!r.ok) break;
    await processEvents(true);
    refreshHUD();
    await wait(0.55);
  }
  if(G.state.winner===null){ E.endTurn(G.state); await processEvents(true); }
  G.busy=false; G.timer=90;
  afterAction();
}
function afterAction(){
  refreshHUD(); renderHand(); syncModelsInstant();
  if(G.state.winner!==null&&!G.over){ G.over=true; onGameOver(); return; }
  autosave();
}
function onGameOver(){
  const won=G.state.winner===0;
  localStorage.removeItem(SKEY);
  const rewards=[];
  if(won){
    SFX.victory(); profile.wins++;
    const idx=DATA.OPPONENTS.indexOf(G.opp);
    if(idx+1>=profile.unlockedOpp&&idx+1<DATA.OPPONENTS.length){
      profile.unlockedOpp=idx+2; rewards.push({text:'Lawan baru terbuka: '+DATA.OPPONENTS[idx+1].name});
    }
    const arenaByFaction={Olympus:'olympus',Sea:'sea',Underworld:'underworld'};
    const ar=arenaByFaction[G.opp.faction];
    if(ar&&!profile.arenas.includes(ar)){ profile.arenas.push(ar);
      rewards.push({text:'Arena terbuka: '+DATA.ARENAS.find(a=>a.id===ar).name}); }
    if(G.opp.boss&&!profile.arenas.includes('volcano')){ profile.arenas.push('volcano');
      rewards.push({text:'Arena terbuka: Vulkanik Obsidian'}); }
    // cards earned by winning (no gacha)
    const pool=DATA.CARDS.filter(c=>c.faction===G.meta.faction||c.faction===G.opp.faction);
    const sorted=pool.slice().sort((a,b)=>(profile.collection[a.slug]||0)-(profile.collection[b.slug]||0));
    const picks=[sorted[0],sorted[1+Math.floor(Math.random()*Math.min(4,sorted.length-1))]];
    if(G.state.sides[0].fusionsMade>0){
      const fus=DATA.CARDS.filter(c=>c.faction==='Fusion')
        .sort((a,b)=>(profile.collection[a.slug]||0)-(profile.collection[b.slug]||0))[0];
      picks.push(fus);
    }
    picks.forEach(c=>{ if(!c)return; profile.collection[c.slug]=(profile.collection[c.slug]||0)+1;
      rewards.push({slug:c.slug,text:c.name}); });
    saveProfile();
  } else SFX.defeat();
  $('gameover-title').textContent=won?'🏆 MENANG!':'💀 KALAH';
  $('gameover-text').textContent=won
    ?`Kamu mengalahkan ${G.opp.name} di ronde ${G.state.round}. Kartu baru masuk koleksimu — tanpa gacha.`
    :`${G.opp.name} menang di ronde ${G.state.round}. "${G.opp.line}" Coba draft dan jalur yang berbeda.`;
  $('gameover-rewards').innerHTML=rewards.map(r=>r.slug
    ?`<div class="rw"><img src="assets/cards/${r.slug}.jpg" alt="${r.text}">${r.text}</div>`
    :`<div class="rw" style="align-self:center;font-size:15px;color:#ffd98a">🔓 ${r.text}</div>`).join('');
  setTimeout(()=>$('gameover').classList.remove('hidden'),900);
  refreshHUD();
}
$('btn-rematch').onclick=()=>{ $('gameover').classList.add('hidden');
  selOpp=G.opp; selArena=G.meta.arena; startDraft(); };
$('btn-gameover-menu').onclick=()=>{ $('gameover').classList.add('hidden');
  refreshMenu(); show('scr-menu'); };

// ---------- model sync + event animation ----------
function modelScale(slug){ return 1.38*(MODELS.RARITY_SCALE[C[slug].rarity]||1); } // common ≈1.24, legendary ≈1.88
function buildModel(slug){ // Phase 1 slugs -> owning myth module builder; Greek -> models.js
  const m=PHASE1&&PHASE1.buildModel(slug,THREE);
  return m||MODELS.buildModel(slug,THREE);
}
function placeModel(root,side,lane,slot){
  root.position.copy(slotPos(side,lane,slot));
  root.rotation.y=side===0?0.62:-0.55; // three-quarter to camera: face/armour/weapon readable (was back-to-camera)
  root.scale.setScalar(modelScale(root.userData.slug));
}
function syncModelsInstant(){
  if(!G) return;
  const alive=new Set();
  for(const side of [0,1]) for(const u of E.units(G.state,side)){
    alive.add(u.uid);
    let root=models.get(u.uid);
    if(!root){ root=buildModel(u.slug); root.userData.seed=Math.random()*10;
      scene.add(root); models.set(u.uid,root); }
    if(!root.userData.animating) placeModel(root,side,u.lane,u.slot);
  }
  for(const [uid,root] of models) if(!alive.has(uid)&&!root.userData.animating){
    scene.remove(root); models.delete(uid); }
  if(arenaObj) for(const side of [0,1]) for(let l=0;l<3;l++)
    arenaObj.setCrystalHP(l,side===0?'player':'opponent',Math.max(0,G.state.sides[side].crystals[l]),30);
}
async function arrivalAnim(root,side,lane,slot,slug,opts){
  opts=opts||{};
  const c=C[slug], big=c.rarity==='Legendary'||opts.fusion;
  const target=slotPos(side,lane,slot);
  root.userData.animating=true;
  root.position.copy(target); root.scale.setScalar(0.01);
  root.rotation.y=side===0?0:0; // face camera during emergence
  // spinning card that the form emerges from
  const cardMesh=new THREE.Mesh(new THREE.PlaneGeometry(1.05,1.5),
    new THREE.MeshBasicMaterial({map:cardTexture(slug),transparent:true,side:THREE.DoubleSide}));
  cardMesh.position.copy(target).y+=1.15; scene.add(cardMesh);
  const col=[0xff7a3c,0x7fd4ff,0xb8c7d9][lane];
  if(big){ SFX.legendary(lane); banner(opts.fusion?'FUSION!':c.name.toUpperCase(),
      `${c.epithet} · ${c.effect}`,3400);
    // Safe arrival framing: pull toward centre + well back/high so the camera never
    // enters the crystal arch/pillars and the whole form + lane stay in frame.
    const asp=camera.aspect||1.6, extra=asp<0.75?4.4:(asp<1.15?2.0:0); // narrow: pull further back, whole form in frame
    const camPos=new THREE.Vector3(target.x*(asp<0.75?0.18:0.32),5.4+extra*0.25,Math.min(17.5,target.z+11.2+extra));
    camZoom={pos:camPos,look:target.clone().add(new THREE.Vector3(0,1.35,0)),k:0,arrival:true};
    tween(0.55,k=>{ camZoom.k=k; if(arenaObj&&arenaObj.setLabelFade) arenaObj.setLabelFade(1-k*0.88); });
    shake=Math.max(shake,0.32);
  } else SFX.summon(c.rarity);
  burst(target.clone().add(new THREE.Vector3(0,0.4,0)),col,big?130:42,big?3.4:2.0,big?4.2:2.6);
  const dur=big?2.15:(c.rarity==='Epic'?1.0:0.72), full=modelScale(slug);
  await tween(dur,(k,raw)=>{
    cardMesh.rotation.y=raw*Math.PI*(big?5:3);
    cardMesh.position.y=target.y+1.15+Math.sin(raw*Math.PI)*(big?1.1:0.55)-raw*0.75;
    cardMesh.material.opacity=raw<0.62?1:1-(raw-0.62)/0.38;
    const emerge=Math.max(0,(raw-0.3)/0.7);
    const e=1-Math.pow(1-emerge,3);
    root.scale.setScalar(Math.max(0.01,full*e*(1+Math.sin(emerge*Math.PI)*0.07)));
    root.position.y=target.y-(1-e)*0.85;
    root.rotation.y=(side===0?0.62:-0.55)*e + Math.sin(raw*Math.PI*2)*(1-e)*0.7;
    if(raw>0.35&&Math.random()<0.75)
      burst(target.clone().add(new THREE.Vector3((Math.random()-0.5)*1.3,Math.random()*1.6,(Math.random()-0.5)*1.3)),col,2,0.7,1.8);
  });
  scene.remove(cardMesh); cardMesh.geometry.dispose(); cardMesh.material.dispose();
  placeModel(root,side,lane,slot);
  root.userData.animating=false;
  if(big&&camZoom){ const z=camZoom;
    await wait(0.45); // hold the arrival framing a beat before pulling back
    await tween(0.6,k=>{ z.k=1-k; if(arenaObj&&arenaObj.setLabelFade) arenaObj.setLabelFade(0.12+k*0.88); });
    if(camZoom===z)camZoom=null;
    if(arenaObj&&arenaObj.setLabelFade) arenaObj.setLabelFade(1); }
}
async function processEvents(fromAI){
  if(!G) return;
  const wasBusy=G.busy; G.busy=true; refreshHUD();
  const events=G.state.events.splice(0);
  for(const e of events){
    try{ await animateEvent(e); }catch(err){ console.error('event anim',e,err); }
    refreshHUD();
  }
  G.busy=wasBusy&&fromAI?true:false;
  if(!fromAI) G.busy=false;
  refreshHUD(); renderHand();
}
async function animateEvent(e){
  const st=G.state;
  switch(e.type){
    case 'summon': {
      let root=models.get(e.uid);
      if(!root){ root=buildModel(e.slug); root.userData.seed=Math.random()*10;
        scene.add(root); models.set(e.uid,root); }
      logLine(`${e.side===0?'Kamu':G.opp.name} memainkan ${C[e.slug].name} di jalur ${DATA.LANES[e.lane].name}.`);
      await arrivalAnim(root,e.side,e.lane,e.slot,e.slug,{fusion:e.fusion});
      break; }
    case 'fusionStart': {
      SFX.fusion();
      banner('FUSION!',`${C[e.parts[0]].name} + ${C[e.parts[1]].name} → ${C[e.slug].name}`,2000);
      const target=slotPos(e.side,e.lane,e.slot);
      burst(target.clone().add(new THREE.Vector3(0,1.2,0)),0xc39bff,110,3.2,3.6);
      shake=Math.max(shake,0.28);
      // parts converge and shrink into the fusion point
      const partRoots=[...models.entries()].filter(([uid])=>!E.unitById(st,uid));
      await tween(0.65,k=>{
        for(const [,root] of partRoots){
          root.position.lerp(target.clone().add(new THREE.Vector3(0,0.9,0)),0.22);
          root.rotation.y+=0.35;
          root.scale.multiplyScalar(0.9);
        }
      });
      for(const [uid,root] of partRoots){ scene.remove(root); models.delete(uid); }
      break; }
    case 'split': {
      SFX.spell(); banner('🌫 FUSION TERBELAH!',`${C[e.slug].name} pecah kembali jadi dua unit.`,1800);
      const root=models.get(e.uid);
      if(root){ burst(root.position.clone().add(new THREE.Vector3(0,1.2,0)),0x9ab8c9,80,3,3);
        scene.remove(root); models.delete(e.uid); }
      logLine(`Kabut Styx membelah ${C[e.slug].name}!`);
      break; }
    case 'attack': {
      const root=models.get(e.uid); if(!root) break;
      SFX.attack();
      const tp=e.kind==='crystal'?cryPos(1-e.side,e.lane)
        :slotPos(1-e.side,e.targetLane,e.targetSlot);
      // Themed delivery VFX; animator drives the same pose='attack' +
      // posePhase the fallback below does (frame loop keeps posing the
      // model), and restores the home position. Impact/number are deferred
      // to the damage/crystalDamage event that follows.
      if(anim){ await anim.attack(e,root,tp); break; }
      const from=root.position.clone();
      const dir=tp.clone().sub(from); dir.y=0;
      const lunge=from.clone().add(dir.normalize().multiplyScalar(e.kind==='crystal'?1.15:0.95));
      root.userData.animating=true; root.userData.pose='attack';
      await tween(0.34,(k,raw)=>{ root.position.lerpVectors(from,lunge,Math.sin(raw*Math.PI));
        root.userData.posePhase=raw; });
      root.userData.pose=null; root.userData.posePhase=null;
      root.position.copy(from); root.userData.animating=false;
      break; }
    case 'damage': {
      const root=models.get(e.uid);
      // Themed hit: light impact + flash + knockback, pose='hit' (same pose
      // system as fallback), and the single damage number via the
      // damageNumber callback. Shielded (amount 0) gets its calm ring + shield-icon 0.
      if(anim){ if(e.amount>0) SFX.hit(); await anim.hit(e,root); break; }
      const p=root?root.position.clone():slotPos(e.side,e.lane,e.slot);
      if(e.amount>0){ dmgFloat(p,'-'+e.amount); SFX.hit();
        burst(p.clone().add(new THREE.Vector3(0,1.2,0)),0xff5a3c,16,1.8,2.2);
        if(root){ root.userData.pose='hit';
          await tween(0.3,(k,raw)=>root.userData.posePhase=raw);
          root.userData.pose=null; root.userData.posePhase=null; }
      } else dmgFloat(p,IC.shield+' 0','small');
      break; }
    case 'death': {
      SFX.death();
      const root=models.get(e.uid);
      logLine(`${C[e.slug].name} gugur di jalur ${DATA.LANES[e.lane].name}.`);
      if(root){ root.userData.animating=true;
        burst(root.position.clone().add(new THREE.Vector3(0,1,0)),0xcdb4ff,46,2.2,2.8);
        const y0=root.position.y,s0=root.scale.x;
        await tween(0.62,k=>{ root.position.y=y0+k*0.9; root.rotation.y+=0.14;
          root.scale.setScalar(Math.max(0.01,s0*(1-k))); });
        scene.remove(root); models.delete(e.uid);
      }
      break; }
    case 'crystalDamage': {
      SFX.crystal();
      logLine(`Kristal ${DATA.LANES[e.lane].name} ${e.side===0?'kamu':'lawan'} kena ${e.amount} (sisa ${e.hp}).`);
      if(arenaObj) arenaObj.setCrystalHP(e.lane,e.side===0?'player':'opponent',e.hp,30);
      // Impact deferred from the attack event lands here (themed, one
      // gem-icon '-n' number, capped shake via onCamera); fallback keeps the
      // original burst + shake. Also covers spell/hero crystal damage.
      if(anim){ await anim.crystalHit(e); break; }
      shake=Math.max(shake,0.2);
      const p=cryPos(e.side,e.lane);
      dmgFloat(p,IC.gem+' -'+e.amount);
      burst(p,DATA.LANES[e.lane].color==='#ff7a3c'?0xff7a3c:e.lane===1?0x7fd4ff:0xb8c7d9,42,2.6,3);
      await wait(0.28);
      break; }
    case 'lifeDamage':
      dmgFloat(cryPos(e.side,1),IC.heart+' -'+e.amount);
      logLine(`Nyawa ${e.side===0?'kamu':G.opp.name} berkurang ${e.amount} (sisa ${e.life}).`);
      break;
    case 'healCrystal': dmgFloat(cryPos(e.side,e.lane),IC.gem+' +'+e.amount,'heal'); break;
    case 'healLife': case 'healUnit': {
      const root=e.uid?models.get(e.uid):null;
      dmgFloat(root?root.position.clone():cryPos(e.side,1),'+'+e.amount,'heal'); break; }
    case 'spell': case 'artefact': {
      SFX.spell();
      const lane=e.lane!=null?e.lane:1;
      const p=e.type==='artefact'?slotPos(e.side,1,1).add(new THREE.Vector3(e.side?3.4:-3.4,0,0))
        :slotPos(1-e.side,lane,0);
      const m=buildModel(e.slug); m.userData.seed=Math.random()*10;
      m.position.copy(p); m.rotation.y=e.side===0?0.3:-0.3;
      m.scale.setScalar(0.01); scene.add(m);
      logLine(`${e.side===0?'Kamu':G.opp.name}: ${C[e.slug].name} — ${C[e.slug].effect}`);
      if(C[e.slug].rarity==='Epic') banner('artefak: '+C[e.slug].name.toUpperCase(),C[e.slug].effect,1500);
      const full=modelScale(e.slug)*(e.type==='artefact'?0.85:1.05);
      await tween(0.85,k=>{ m.scale.setScalar(Math.max(0.01,full*Math.sin(Math.min(1,k*1.15)*Math.PI*0.5)));
        m.rotation.y+=0.05; MODELS.animateModel(m,clockT,null,null); });
      burst(p.clone().add(new THREE.Vector3(0,1.3,0)),0xffd98a,36,2.4,2.6);
      if(e.type==='artefact'){ // artefact stays floating by its owner
        const keep=m; keep.userData.artefactSide=e.side;
        for(const [uid,root] of models) if(root.userData.artefactSide===e.side){ scene.remove(root); models.delete(uid); }
        models.set('art-'+e.side,keep);
        tween(0.5,k=>{ keep.scale.setScalar(full*(1-k*0.25)); });
      } else {
        await tween(0.45,k=>m.scale.setScalar(Math.max(0.01,full*(1-k))));
        scene.remove(m);
      }
      break; }
    case 'hero': {
      SFX.hero();
      const hero=DATA.FACTIONS[G.state.sides[e.side].faction].hero;
      banner(hero.name.toUpperCase(),e.side===0?'Hero power kamu!':'Hero power lawan!',1300);
      burst(cryPos(1-e.side,e.lane||1),0xffd98a,50,2.8,3.2);
      await wait(0.55);
      break; }
    case 'freeze': case 'frozenSkip': {
      SFX.freeze();
      const root=models.get(e.uid);
      if(root){ dmgFloat(root.position.clone(),IC.frost,'small');
        burst(root.position.clone().add(new THREE.Vector3(0,1.1,0)),0x7fd4ff,22,1.4,1.8); }
      break; }
    case 'burnTick': case 'poisonTick':
      // No float here: the damage event that immediately follows plays the
      // hit VFX and the single flame/skull '-n' number (see damageNumber above).
      break;
    case 'debuff': { const root=models.get(e.uid);
      if(root) dmgFloat(root.position.clone(),e.text,'small'); break; }
    case 'buff': { const root=models.get(e.uid);
      if(root) dmgFloat(root.position.clone(),e.text,'heal'); break; }
    case 'revive': {
      const root=models.get(e.uid);
      if(root) burst(root.position.clone().add(new THREE.Vector3(0,1.1,0)),0x8affa8,44,2.2,3);
      logLine(`${C[e.slug].name} bangkit kembali!`);
      break; }
    case 'pull': case 'move': {
      const root=models.get(e.uid);
      if(root){ const from=root.position.clone(), to=slotPos(e.side,e.lane,e.slot);
        root.userData.animating=true;
        await tween(0.55,k=>{ root.position.lerpVectors(from,to,k);
          root.position.y=0.27+Math.sin(k*Math.PI)*0.8; });
        placeModel(root,e.side,e.lane,e.slot); root.userData.animating=false; }
      break; }
    case 'lastStand':
      banner('LAST STAND!',e.side===0?'Kristalmu sekarat: +1 energi & tarik 1 kartu!':'Kristal lawan sekarat — ia dapat +1 energi & 1 kartu!',1900);
      SFX.legendary(e.lane??1); await wait(0.7);
      break;
    case 'turnStart':
      if(e.side===0){ G.timer=90; logLine(`— Ronde ${e.round}, giliranmu (energi ${e.energy}) —`); }
      break;
    case 'combatStart': logLine('⚔ Unit menyerang otomatis!'); break;
    case 'draw': if(e.side===0) logLine('Kamu menarik 1 kartu.'); break;
    case 'win': break;
    default: break;
  }
}

// ---------- tutorial ----------
const TUT=[
 ['Selamat datang di Aether Duel!','Ada 3 jalur: Api, Es, Badai. Tiap jalur punya kristal 30 HP di kedua sisi. Hancurkan 2 kristal lawan — atau habiskan nyawanya (20) — untuk menang.'],
 ['Mainkan kartu','Klik kartu di tanganmu, lalu klik slot kosong yang menyala di jalur mana pun. Kartu itu langsung muncul sebagai wujud 3D hidup di arena — coba sekarang setelah tutorial ini.'],
 ['Energi & giliran','Energi mulai 3, naik +1 tiap giliran (maks 8) dan terisi penuh. Kamu menarik 1 kartu tiap giliran. Ada timer 90 detik per giliran.'],
 ['Serangan otomatis','Saat kamu menekan SELESAI GILIRAN, unitmu menyerang unit lawan di jalurnya. Jalur tanpa penjaga menembus kristal! Unit yang baru dimainkan menyerang mulai giliran berikutnya.'],
 ['Fusion & hero power','Klik dua unitmu di jalur yang sama untuk FUSION jadi makhluk lebih kuat (1 energi) — ada fusion rahasia! Hero power kubumu bisa dipakai sekali per giliran (2 energi). Hati-hati: Kabut Styx bisa membelah fusion.'],
 ['Last Stand & jalur','Kristal ≤8 HP memicu Last Stand: +1 energi & tarik 1 kartu (sekali). Jalur Api membakar, Es membekukan, Badai memberi +1 ATK — dan satu jalur menguat bergantian tiap ronde. Selamat bertarung!'],
];
let tutorialStep=-1;
function startTutorial(){ tutorialStep=0; $('tutorial').classList.remove('hidden'); showTut(); }
function showTut(){
  $('tutorial-title').textContent=`🎓 ${tutorialStep+1}/${TUT.length} — ${TUT[tutorialStep][0]}`;
  $('tutorial-text').textContent=TUT[tutorialStep][1];
  $('btn-tutorial-next').textContent=tutorialStep===TUT.length-1?'Mulai Bertarung! ⚔':'Lanjut ▸';
}
function endTutorial(){ tutorialStep=-1; $('tutorial').classList.add('hidden');
  profile.tutorialDone=true; saveProfile(); hint('Klik kartu di tangan, lalu klik slot yang menyala!'); }
$('btn-tutorial-next').onclick=()=>{ SFX.click();
  if(tutorialStep>=TUT.length-1) endTutorial(); else { tutorialStep++; showTut(); } };
$('btn-tutorial-skip').onclick=endTutorial;
$('btn-tutorial').onclick=()=>{ SFX.click(); selOpp=DATA.OPPONENTS[0]; selArena='sunset';
  const tmp={rngState:424242,events:[]};
  startDuel('Olympus',E.buildDeck(tmp,'Olympus',0.55),DATA.OPPONENTS[0],'sunset',{tutorial:true}); };

// ---------- debug / test hooks ----------
window.__AD={
  get arena(){return arenaObj;}, get renderer(){return renderer;}, get scene(){return scene;}, get camera(){return camera;},
  get anim(){return anim;},
  get state(){ return G&&G.state; }, get game(){ return G; }, profile,
  models, startDuel, renderLadder,
  quickStart(faction,oppIdx,arena){ const tmp={rngState:777,events:[]};
    startDuel(faction||'Olympus',E.buildDeck(tmp,faction||'Olympus',0.7),
      DATA.OPPONENTS[oppIdx||0],arena||'sunset'); },
  give(slug){ G.state.sides[0].hand.push(slug); renderHand(); },
  setEnergy(n){ G.state.sides[0].energy=n; refreshHUD(); renderHand(); },
  setCamera(pos,look){ camZoom={pos:new THREE.Vector3(...pos),look:new THREE.Vector3(...look),k:1}; },
  clearCamera(){ camZoom=null; },
  unlockAll(){ profile.unlockedOpp=6; profile.arenas=DATA.ARENAS.map(a=>a.id);
    DATA.CARDS.forEach(c=>profile.collection[c.slug]=Math.max(1,profile.collection[c.slug]||0));
    saveProfile(); refreshMenu(); },
  renderInfo(){ return renderer?{calls:renderer.info.render.calls,tris:renderer.info.render.triangles}:null; },
  fpsProbe(){ return new Promise(res=>{ let frames=0; const t0=performance.now();
    function f(){ frames++; if(performance.now()-t0<2000) requestAnimationFrame(f);
      else res(frames/2); } requestAnimationFrame(f); }); },
};
refreshMenu();
show('scr-menu');
})();
