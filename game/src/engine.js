// Aether Duel — pure game engine (no DOM). Shared by browser UI, AI and headless sim.
// Rules: 3 lanes (Api/Es/Badai), 2 slots/side/lane, crystal 30 HP/side/lane, life 20.
// Win: destroy 2 enemy crystals OR reduce enemy life to 0. Deck 24, hand 5, draw 1/turn,
// energy 3 -> +1/turn cap 8, refill each turn. Combat is simultaneous at end of each turn:
// every unit attacks the opposing unit in its lane (same slot first), else the lane crystal
// (or life once that crystal is destroyed). Flying units skip ground units.
// Fusion counter: Kabut Styx splits an enemy fusion in the target lane back into its parts.
// Keywords: shield / poison / double-attack / revive-once / buff (+ flying, freeze, burn...).
// Lane effects rotate: each round one lane is EMPOWERED (Api->Es->Badai): Api burn 2,
// Es freeze chance 40%, Badai +2 ATK. Base lane effects always apply.
// Turn timer: tickTimer(state,dtSeconds) auto-ends the turn at state.turnTimeLimit (default 90s).
// Events (state.events, UI drains them): summon, arrival (legendary/fusion special entrance),
// attack, damage, death, revive, fusionStart, split, hero, spell, artefact, crystalDamage,
// lifeDamage, lastStand, laneEmpowered, timeout, win, draw, buff, debuff, freeze, shieldBlock,
// immune, heal*, burnTick, poisonTick, move, pull, frozenSkip, turnStart, combatStart/End.
(function(){
const DATA = (typeof module!=='undefined'&&module.exports) ? require('./data.js') : window.AD.DATA;
const C = DATA.bySlug;
let UID = 1;
function rng(state){ // mulberry32, state stored for save/resume determinism
  state.rngState = (state.rngState + 0x6D2B79F5) >>> 0;
  let t = state.rngState;
  t = Math.imul(t ^ (t>>>15), t | 1); t ^= t + Math.imul(t ^ (t>>>7), t | 61);
  return ((t ^ (t>>>14))>>>0) / 4294967296;
}
function shuffle(state,a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(rng(state)*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function ev(state,e){ state.events.push(e); }
function card(slug){ return C[slug]; }
// Keyword layer over catalogue fx (data.js stays the catalogue source of truth).
// Poison source: Hercules' Hydra-venom arrows (1 stack/hit, ticks 1/stack at
// owner's turn start, persists until death, cap 3; sim-placed on Olympus, the
// weakest faction). NOTE for data owner: add "Racun Hydra" to Hercules' effect
// text in data.js/catalogue when convenient.
const EXTRA_KEYWORDS={ 'hercules':['poison'] };
const FX_KEYWORDS={ shield:'shield', doubleOnce:'double-attack', revive3:'revive-once',
  reviveWeak:'revive-once', laneAura:'buff', tritonBuff:'buff', hydraGrow:'buff',
  flying:'flying', griffin:'flying', burn:'burn', freeze1:'freeze', freezeLane:'freeze',
  root2:'freeze', lifesteal:'lifesteal', spellImmune:'spell-immune', moveOnce:'mobile' };
function keywordsOf(slug){ const out=[]; const k=FX_KEYWORDS[C[slug].fx]; if(k) out.push(k);
  for(const x of (EXTRA_KEYWORDS[slug]||[])) if(!out.includes(x)) out.push(x); return out; }
function hasKeyword(slug,kw){ return keywordsOf(slug).includes(kw); }
function empoweredLane(state){ return (state.round-1)%3; } // 0 Api, 1 Es, 2 Badai, rotates/round
function isFlying(u){ const fx=C[u.slug].fx; return fx==='flying'||fx==='griffin'; }
function spellImmune(state,u){
  if(C[u.slug].fx==='spellImmune') return true;
  const art = state.sides[u.side].artefact;
  return art && C[art].fx==='artHelm';
}
function units(state,side){ const out=[]; for(let l=0;l<3;l++) for(let s=0;s<2;s++){ const u=state.board[l][side][s]; if(u) out.push(u); } return out; }
function unitById(state,uid){ for(let l=0;l<3;l++) for(const side of [0,1]) for(let s=0;s<2;s++){ const u=state.board[l][side][s]; if(u&&u.uid===uid) return u; } return null; }
function freeSlots(state,side,lane){ const out=[]; const lanes = lane==null?[0,1,2]:[lane];
  for(const l of lanes) for(let s=0;s<2;s++) if(!state.board[l][side][s]) out.push({lane:l,slot:s}); return out; }

function effAtk(state,u){
  const c=C[u.slug]; let a=c.atk + (u.bonusAtk||0);
  if(u.lane===2) a+= empoweredLane(state)===2?2:1;        // Badai lane buff (empowered: +2)
  if(c.fx==='esBonus' && u.lane===1) a+=1;                // Nelayan Tombak
  if(c.fx==='enrage' && u.hp<u.maxHp) a+=1;               // Minotaur Muda
  for(const f of units(state,u.side)){
    if(f.uid!==u.uid && f.lane===u.lane && C[f.slug].fx==='laneAura') a+=1; // Athena
  }
  const art=state.sides[u.side].artefact;
  if(art && C[art].fx==='artTrisula' && c.faction==='Sea') a+=1;
  for(const e of units(state,1-u.side)){
    if(e.lane===u.lane && C[e.slug].fx==='sirenAura') a-=1; // Siren
  }
  if(u.debuff>0) a-=u.debuff;                             // Kabut Styx
  return Math.max(0,a);
}

function createGame(opts){
  const state={ round:1, turn:0, winner:null, winReason:null, events:[], rngState:(opts.seed||1234567)>>>0,
    turnTimeLimit:opts.turnTimeLimit!=null?opts.turnTimeLimit:90, turnElapsed:0,
    board:[0,1,2].map(()=>[[null,null],[null,null]]), deferDeaths:false, combatCount:0,
    sides:opts.factions.map((f,i)=>({ faction:f, life:20, energy:3, maxEnergy:3, turnCount:0,
      deck:opts.decks[i].slice(), hand:[], crystals:[30,30,30], artefact:null, heroUsed:false,
      lastStandUsed:false, lastStandPending:0, graveyard:[], fatigue:0, fusionsMade:0 })) };
  for(const s of state.sides){ shuffle(state,s.deck); for(let i=0;i<5;i++) drawCard(state,state.sides.indexOf(s),true); }
  state.sides[0].turnCount=1;
  state.sides[1].coinTurns=3; // kompensasi pemain kedua: +1 energi di 3 giliran pertama
  ev(state,{type:'laneEmpowered',lane:empoweredLane(state),round:1});
  ev(state,{type:'turnStart',side:0,round:1,energy:state.sides[0].energy,maxEnergy:3});
  return state;
}
function drawCard(state,side,silent){
  const s=state.sides[side];
  if(s.deck.length===0){ s.fatigue+=1; damageLife(state,side,2,'fatigue'); return null; }
  const slug=s.deck.pop(); s.hand.push(slug);
  if(!silent) ev(state,{type:'draw',side,slug});
  return slug;
}
function checkWin(state){
  if(state.winner!==null) return;
  for(const side of [0,1]){
    const s=state.sides[side], destroyed=s.crystals.filter(h=>h<=0).length;
    if(s.life<=0){ state.winner=1-side; state.winReason='life'; }
    else if(destroyed>=2){ state.winner=1-side; state.winReason='crystals'; }
    if(state.winner!==null){ ev(state,{type:'win',winner:state.winner,reason:state.winReason}); return; }
  }
}
function damageLife(state,side,amount,source){
  if(amount<=0||state.winner!==null) return;
  const s=state.sides[side]; s.life-=amount;
  ev(state,{type:'lifeDamage',side,amount,life:s.life,source});
  checkWin(state);
}
function healLife(state,side,amount){ const s=state.sides[side]; const n=Math.min(20-s.life,amount); if(n>0){s.life+=n; ev(state,{type:'healLife',side,amount:n});} }
function damageCrystal(state,side,lane,amount,source){
  if(amount<=0||state.winner!==null) return;
  const s=state.sides[side];
  if(s.crystals[lane]<=0){ damageLife(state,side,amount,source); return; }
  s.crystals[lane]-=amount;
  ev(state,{type:'crystalDamage',side,lane,amount,hp:Math.max(0,s.crystals[lane]),source});
  if(s.crystals[lane]<=8 && !s.lastStandUsed){ // Last Stand, once per player
    s.lastStandUsed=true;
    if(state.turn===side){ s.energy+=1; drawCard(state,side); }
    else s.lastStandPending+=1;
    ev(state,{type:'lastStand',side,lane});
  }
  if(s.crystals[lane]<0){ const excess=-s.crystals[lane]; s.crystals[lane]=0; checkWin(state); damageLife(state,side,excess,source); }
  else checkWin(state);
}
function healCrystal(state,side,lane,amount){
  const s=state.sides[side];
  if(s.crystals[lane]<=0){ // heal weakest living crystal instead
    let best=-1; for(let l=0;l<3;l++) if(s.crystals[l]>0&&(best<0||s.crystals[l]<s.crystals[best])) best=l;
    if(best<0) return; lane=best;
  }
  const n=Math.min(30-s.crystals[lane],amount);
  if(n>0){ s.crystals[lane]+=n; ev(state,{type:'healCrystal',side,lane,amount:n,hp:s.crystals[lane]}); }
}

function spawnUnit(state,side,slug,lane,slot,opts){
  opts=opts||{}; const c=C[slug];
  const u={ uid:UID++, slug, side, lane, slot, hp:opts.hp!=null?opts.hp:c.hp, maxHp:opts.maxHp!=null?opts.maxHp:c.hp,
    bonusAtk:opts.bonusAtk||0, shield:c.fx==='shield'?1:0, root:0, burn:0, poison:0, debuff:0, debuffTurns:0,
    revived:!!opts.revived, doubleUsed:false, firstAtkUsed:false, moved:false,
    fusionOf:opts.fusionOf||null, summonedRound:state.round, sick:!opts.ready };
  state.board[lane][side][slot]=u;
  ev(state,{type:'summon',uid:u.uid,slug,side,lane,slot,rarity:c.rarity,fusion:!!u.fusionOf,keywords:keywordsOf(slug)});
  if(c.rarity==='Legendary'||u.fusionOf) // special arrival: UI plays the big entrance
    ev(state,{type:'arrival',uid:u.uid,slug,side,lane,slot,rarity:c.rarity,fusion:!!u.fusionOf,
      tier:u.fusionOf?'fusion':'legendary'});
  return u;
}
function removeUnit(state,u){ if(state.board[u.lane][u.side][u.slot]===u) state.board[u.lane][u.side][u.slot]=null; }

function killUnit(state,u,cause){
  removeUnit(state,u);
  const s=state.sides[u.side];
  ev(state,{type:'death',uid:u.uid,slug:u.slug,side:u.side,lane:u.lane,slot:u.slot,cause});
  const fx=C[u.slug].fx;
  if(!u.revived && fx==='revive3'){ // Phoenix
    const r=spawnUnit(state,u.side,u.slug,u.lane,u.slot,{hp:3,revived:true});
    ev(state,{type:'revive',uid:r.uid,slug:u.slug,side:u.side,lane:u.lane,slot:u.slot}); return;
  }
  if(!u.revived && fx==='reviveWeak'){ // Prajurit Tulang: bangkit lemah 1/1
    const r=spawnUnit(state,u.side,u.slug,u.lane,u.slot,{hp:1,maxHp:1,bonusAtk:-1,revived:true});
    ev(state,{type:'revive',uid:r.uid,slug:u.slug,side:u.side,lane:u.lane,slot:u.slot}); return;
  }
  s.graveyard.push(u.slug);
  if(u.fusionOf) for(const part of u.fusionOf) s.graveyard.push(part.slug);
  if(fx==='deathDraw') drawCard(state,u.side); // Roh Pengembara
}
function damageUnit(state,u,amount,source,opts){
  opts=opts||{};
  if(amount<=0||u.hp<=0) return 0;
  if(opts.spell && spellImmune(state,u)){ ev(state,{type:'immune',uid:u.uid,side:u.side,lane:u.lane,slot:u.slot}); return 0; }
  let dmg=amount;
  if(u.shield>0){ dmg=Math.max(0,dmg-1); u.shield-=1; ev(state,{type:'shieldBlock',uid:u.uid,side:u.side,lane:u.lane,slot:u.slot}); }
  const art=state.sides[u.side].artefact;
  if(art && C[art].fx==='artAegis' && dmg>0) dmg=Math.max(1,dmg-1); // Aegis, min 1 gets through
  if(dmg<=0){ ev(state,{type:'damage',uid:u.uid,slug:u.slug,side:u.side,lane:u.lane,slot:u.slot,amount:0,source}); return 0; }
  u.hp-=dmg;
  ev(state,{type:'damage',uid:u.uid,slug:u.slug,side:u.side,lane:u.lane,slot:u.slot,amount:dmg,hp:u.hp,source});
  if(C[u.slug].fx==='hydraGrow' && u.hp>0){ u.bonusAtk+=1; ev(state,{type:'buff',uid:u.uid,side:u.side,lane:u.lane,slot:u.slot,text:'+1 ATK'}); }
  if(u.hp<=0 && !state.deferDeaths) killUnit(state,u,source);
  return dmg;
}
function processDeaths(state){
  let guard=0;
  while(guard++<50){
    const dead=[]; for(const side of [0,1]) for(const u of units(state,side)) if(u.hp<=0) dead.push(u);
    if(!dead.length) break;
    for(const u of dead) if(u.hp<=0 && state.board[u.lane][u.side][u.slot]===u) killUnit(state,u,'combat');
  }
}
function rootUnit(state,u,turns,source){
  if(u.hp<=0) return; u.root=Math.max(u.root,turns);
  ev(state,{type:'freeze',uid:u.uid,slug:u.slug,side:u.side,lane:u.lane,slot:u.slot,source});
}

// ---- on-play effects -------------------------------------------------------
function onPlay(state,u){
  const side=u.side, foe=1-side, fx=C[u.slug].fx, lane=u.lane;
  const foeLane=()=>units(state,foe).filter(x=>x.lane===lane);
  const strongest=a=>a.slice().sort((x,y)=>(effAtk(state,y)+y.hp)-(effAtk(state,x)+x.hp))[0];
  switch(fx){
    case 'zeusLane': case 'nagaBlast': foeLane().forEach(t=>damageUnit(state,t,fx==='zeusLane'?3:2,u.slug)); break;
    case 'griffin': foeLane().forEach(t=>damageUnit(state,t,1,u.slug)); break;
    case 'poseidonWave': case 'titanQuake': units(state,foe).forEach(t=>damageUnit(state,t,2,u.slug)); break;
    case 'freezeLane': foeLane().forEach(t=>rootUnit(state,t,1,u.slug)); break; // Medusa / Leviathan Es
    case 'freeze1': { const t=strongest(foeLane())||strongest(units(state,foe)); if(t) rootUnit(state,t,1,u.slug); break; }
    case 'root2': units(state,foe).slice().sort((a,b)=>(effAtk(state,b)+b.hp)-(effAtk(state,a)+a.hp)).slice(0,2).forEach(t=>rootUnit(state,t,1,u.slug)); break;
    case 'healCrystal': healCrystal(state,side,lane,2); break;
    case 'tritonBuff': units(state,side).filter(x=>C[x.slug].faction==='Sea').forEach(x=>{x.maxHp+=1;x.hp+=1;ev(state,{type:'buff',uid:x.uid,side,lane:x.lane,slot:x.slot,text:'+1 HP'});}); break;
    case 'pull': { const free=freeSlots(state,foe,lane); const cand=units(state,foe).filter(x=>x.lane!==lane);
      if(free.length&&cand.length){ const t=strongest(cand); removeUnit(state,t); t.lane=lane; t.slot=free[0].slot; state.board[lane][foe][t.slot]=t;
        ev(state,{type:'pull',uid:t.uid,slug:t.slug,side:foe,lane,slot:t.slot}); } break; }
    case 'execute': { const cand=units(state,foe).filter(x=>x.hp<=2).sort((a,b)=>a.hp-b.hp)[0];
      if(cand){ cand.hp=0; ev(state,{type:'damage',uid:cand.uid,slug:cand.slug,side:foe,lane:cand.lane,slot:cand.slot,amount:99,hp:0,source:u.slug}); killUnit(state,cand,'execute'); } break; }
    case 'reviveCheap': case 'reviveEpic': {
      const s=state.sides[side];
      let idx=-1;
      const ok=g=>C[g].type==='Unit' && (fx==='reviveCheap'?C[g].cost<=3:(C[g].rarity==='Epic'||C[g].rarity==='Legendary'));
      const sorted=s.graveyard.map((g,i)=>[g,i]).filter(([g])=>ok(g)).sort((a,b)=>C[a[0]].cost-C[b[0]].cost);
      if(sorted.length) idx=fx==='reviveCheap'?sorted[0][1]:sorted[sorted.length-1][1];
      const free=freeSlots(state,side,lane).concat(freeSlots(state,side).filter(f=>f.lane!==lane));
      if(idx>=0&&free.length){ const slug=s.graveyard.splice(idx,1)[0];
        const r=spawnUnit(state,side,slug,free[0].lane,free[0].slot,{revived:true,hp:Math.ceil(C[slug].hp/2)}); // jiwa bangkit dengan setengah HP
        ev(state,{type:'revive',uid:r.uid,slug,side,lane:free[0].lane,slot:free[0].slot}); }
      break; }
  }
  processDeaths(state);
}

// ---- actions ---------------------------------------------------------------
function playCard(state,side,handIdx,target){
  target=target||{};
  const s=state.sides[side]; if(state.winner!==null||state.turn!==side) return {ok:false,why:'bukan giliranmu'};
  const slug=s.hand[handIdx]; if(!slug) return {ok:false,why:'kartu tidak ada'};
  const c=C[slug];
  if(c.cost>s.energy) return {ok:false,why:'energi kurang'};
  if(c.type==='Unit'||c.type==='Fusion'){
    const {lane,slot}=target;
    if(lane==null||slot==null||state.board[lane][side][slot]) return {ok:false,why:'slot tidak kosong'};
    s.energy-=c.cost; s.hand.splice(handIdx,1);
    const u=spawnUnit(state,side,slug,lane,slot);
    onPlay(state,u);
    return {ok:true,uid:u.uid};
  }
  if(c.type==='Artefact'){
    s.energy-=c.cost; s.hand.splice(handIdx,1); s.artefact=slug;
    ev(state,{type:'artefact',side,slug,rarity:c.rarity});
    return {ok:true};
  }
  // Spells
  if(c.fx==='spellBolt'){
    let t=target.uid!=null?unitById(state,target.uid):null;
    if(t&&(t.side===side||spellImmune(state,t))) return {ok:false,why:'target kebal spell'};
    s.energy-=c.cost; s.hand.splice(handIdx,1);
    ev(state,{type:'spell',side,slug,rarity:c.rarity,lane:t?t.lane:(target.lane||0)});
    if(t) damageUnit(state,t,3,slug,{spell:true});
    else { let lane=target.lane; if(lane==null){ lane=0; for(let l=1;l<3;l++) if(state.sides[1-side].crystals[l]<state.sides[1-side].crystals[lane]) lane=l; }
      damageCrystal(state,1-side,lane,3,slug); }
    processDeaths(state); return {ok:true};
  }
  if(c.fx==='spellWave'||c.fx==='spellFog'){
    const lane=target.lane; if(lane==null) return {ok:false,why:'pilih jalur'};
    s.energy-=c.cost; s.hand.splice(handIdx,1);
    ev(state,{type:'spell',side,slug,rarity:c.rarity,lane});
    if(c.fx==='spellWave'){
      units(state,1-side).filter(x=>x.lane===lane).forEach(t=>{ damageUnit(state,t,2,slug,{spell:true}); if(t.hp>0) rootUnit(state,t,1,slug); });
    } else { // Kabut Styx: -2 ATK 1 ronde + belah fusion musuh di jalur itu (counter fusion)
      const fus=units(state,1-side).find(x=>x.lane===lane&&x.fusionOf);
      if(fus) splitFusion(state,fus);
      units(state,1-side).filter(x=>x.lane===lane).forEach(t=>{ t.debuff=2; t.debuffTurns=1;
        ev(state,{type:'debuff',uid:t.uid,side:1-side,lane,slot:t.slot,text:'-2 ATK'}); });
    }
    processDeaths(state); return {ok:true};
  }
  return {ok:false,why:'kartu tidak bisa dimainkan'};
}
function splitFusion(state,u){
  const parts=u.fusionOf||[]; const side=u.side,lane=u.lane,slot=u.slot;
  removeUnit(state,u);
  ev(state,{type:'split',uid:u.uid,slug:u.slug,side,lane,slot});
  parts.forEach((p,i)=>{
    const hp=Math.max(1,Math.min(C[p.slug].hp,Math.ceil(u.hp/2)));
    const free=freeSlots(state,side,lane);
    if(free.length){ const r=spawnUnit(state,side,p.slug,lane,free[0].slot,{hp,bonusAtk:p.bonusAtk||0,fusionOf:p.fusionOf||null});
      ev(state,{type:'revive',uid:r.uid,slug:p.slug,side,lane,slot:free[0].slot}); }
    else state.sides[side].hand.push(p.slug); // no room: part returns to hand
  });
}
function previewFusion(state,a,b){
  const ca=C[a.slug],cb=C[b.slug];
  if(ca.type==='Fusion'||cb.type==='Fusion') return 'titan-aether';
  if(ca.rarity==='Legendary'&&cb.rarity==='Legendary') return 'titan-aether';
  const pair=[ca.faction,cb.faction].sort().join('+');
  if(pair==='Olympus+Underworld') return 'ksatria-eclipse';   // rahasia: cahaya + gelap
  if(pair==='Olympus+Sea') return 'naga-aether';              // rahasia: langit + laut
  return ['hydra-api','leviathan-es','griffin-badai'][a.lane]; // fusion elemen per jalur
}
function fuse(state,side,uidA,uidB){
  const s=state.sides[side];
  if(state.winner!==null||state.turn!==side) return {ok:false,why:'bukan giliranmu'};
  const a=unitById(state,uidA),b=unitById(state,uidB);
  if(!a||!b||a===b||a.side!==side||b.side!==side) return {ok:false,why:'pilih dua unitmu'};
  if(a.lane!==b.lane) return {ok:false,why:'fusion harus segaris (jalur sama)'};
  if(s.energy<1) return {ok:false,why:'fusion butuh +1 energi'};
  const slug=previewFusion(state,a,b), lane=a.lane, slot=Math.min(a.slot,b.slot);
  const parts=[a,b].map(u=>({slug:u.slug,bonusAtk:u.bonusAtk||0,fusionOf:u.fusionOf||null}));
  s.energy-=1; s.fusionsMade+=1;
  removeUnit(state,a); removeUnit(state,b);
  ev(state,{type:'fusionStart',side,lane,slot,slug,parts:parts.map(p=>p.slug)});
  // fusion arrives sick (sim: ready-fusion broke balance, UW token-fusion 62.7% vs Olympus)
  const u=spawnUnit(state,side,slug,lane,slot,{fusionOf:parts});
  onPlay(state,u);
  return {ok:true,uid:u.uid,slug};
}
function moveUnit(state,side,uid,lane,slot){
  const u=unitById(state,uid);
  if(!u||u.side!==side||state.turn!==side) return {ok:false,why:'tidak bisa pindah'};
  if(C[u.slug].fx!=='moveOnce'||u.moved) return {ok:false,why:'unit ini tidak bisa pindah jalur'};
  if(lane===u.lane||state.board[lane][side][slot]) return {ok:false,why:'slot tujuan tidak kosong / jalur sama'};
  removeUnit(state,u); u.lane=lane; u.slot=slot; u.moved=true; state.board[lane][side][slot]=u;
  ev(state,{type:'move',uid,slug:u.slug,side,lane,slot});
  return {ok:true};
}
function heroPower(state,side,target){
  target=target||{}; const s=state.sides[side], foe=1-side;
  if(state.winner!==null||state.turn!==side) return {ok:false,why:'bukan giliranmu'};
  if(s.heroUsed) return {ok:false,why:'hero power sudah dipakai giliran ini'};
  if(s.energy<2) return {ok:false,why:'hero power butuh 2 energi'};
  const fac=s.faction;
  if(fac==='Olympus'){
    let t=target.uid!=null?unitById(state,target.uid):null;
    if(t&&(t.side===side||spellImmune(state,t))) return {ok:false,why:'target kebal'};
    s.energy-=2; s.heroUsed=true;
    ev(state,{type:'hero',side,faction:fac,lane:t?t.lane:1});
    if(t){ const big=t.fusionOf||C[t.slug].rarity==='Legendary';
      damageUnit(state,t,big?4:3,'hero-zeus',{spell:true}); } // Zeus bolt 3, 4 vs fusion/legendary (balance 2026-12-21: Olympus 55.4% vs Sea @1000/pairing)
    else { let lane=0; for(let l=1;l<3;l++) if(state.sides[foe].crystals[l]<state.sides[foe].crystals[lane]) lane=l;
      damageCrystal(state,foe,lane,2,'hero-zeus'); }
  } else if(fac==='Sea'){
    s.energy-=2; s.heroUsed=true;
    ev(state,{type:'hero',side,faction:fac,lane:1});
    let bl=0,bc=-1; for(let l=0;l<3;l++){const n=units(state,foe).filter(t=>t.lane===l).length; if(n>bc){bc=n;bl=l;}}
    units(state,foe).filter(t=>t.lane===bl).forEach(t=>damageUnit(state,t,1,'hero-poseidon'));
    healCrystal(state,side,0,2); // Poseidon heal 2 (balance: Sea was 56% vs UW)
  } else { // Underworld: panggil roh / hisap jiwa
    const free=target.lane!=null&&!state.board[target.lane][side][target.slot]
      ?[{lane:target.lane,slot:target.slot}]:freeSlots(state,side);
    s.energy-=2; s.heroUsed=true;
    ev(state,{type:'hero',side,faction:fac,lane:free.length?free[0].lane:1});
    if(free.length) spawnUnit(state,side,'roh-pengembara',free[0].lane,free[0].slot,{hp:1,maxHp:1,bonusAtk:-1}); // token Jiwa 0/1 (balance)
    else { damageLife(state,foe,2,'hero-hades'); healLife(state,side,2); }
  }
  processDeaths(state);
  return {ok:true};
}
function surrender(state,side){ if(state.winner===null){ state.winner=1-side; state.winReason='surrender';
  ev(state,{type:'win',winner:state.winner,reason:'surrender'}); } }

// ---- combat ----------------------------------------------------------------
function combat(state){
  state.combatCount+=1;
  ev(state,{type:'combatStart',round:state.round,turn:state.turn});
  const hits=[]; // snapshot: {from, kind:'unit'|'crystal', targetUid, lane, amount}
  const all=units(state,state.turn).filter(u=>!u.sick); // active side attacks; defenders retaliate
  for(const u of all){
    if(u.hp<=0) continue;
    if(u.root>0){ u.root-=1; ev(state,{type:'frozenSkip',uid:u.uid,slug:u.slug,side:u.side,lane:u.lane,slot:u.slot}); continue; }
    let atk=effAtk(state,u);
    if(C[u.slug].fx==='firstStrike'&&!u.firstAtkUsed){ atk+=1; u.firstAtkUsed=true; }
    const foe=1-u.side, lane=u.lane;
    const foes=units(state,foe).filter(x=>x.lane===lane&&x.hp>0);
    const push=(kind,target,amount)=>hits.push({fromUid:u.uid,fromSlug:u.slug,side:u.side,lane,slot:u.slot,kind,
      targetUid:target?target.uid:null,targetLane:target?target.lane:lane,targetSlot:target?target.slot:null,amount});
    const crystalHit=()=>{ let a=atk; if(C[u.slug].fx==='crystalBonus') a+=2; push('crystal',null,a); };
    const mainTarget=()=>{
      if(isFlying(u)) return foes.find(x=>isFlying(x))||null;
      if(C[u.slug].fx==='huntWeak') return foes.slice().sort((a,b)=>a.hp-b.hp)[0]||null;
      return foes.find(x=>x.slot===u.slot&&!isFlying(x))||foes.find(x=>!isFlying(x))||null;
    };
    const doAttack=()=>{
      if(C[u.slug].fx==='multi2'){ // Scylla
        if(!foes.length) crystalHit();
        else { foes.slice(0,2).forEach(t=>push('unit',t,atk)); if(foes.length===1) crystalHit(); }
        return;
      }
      const t=mainTarget();
      if(t) push('unit',t,atk); else crystalHit();
      if(C[u.slug].fx==='cerberus'){ // 2 damage ke unit di jalur sebelah
        for(const l of [lane-1,lane+1]) if(l>=0&&l<3){
          const t2=units(state,foe).find(x=>x.lane===l&&x.hp>0);
          if(t2) hits.push({fromUid:u.uid,fromSlug:u.slug,side:u.side,lane,slot:u.slot,kind:'unit',
            targetUid:t2.uid,targetLane:l,targetSlot:t2.slot,amount:2,sideHit:true});
        }
      }
    };
    doAttack();
    if(C[u.slug].fx==='doubleOnce'&&!u.doubleUsed){ u.doubleUsed=true; doAttack(); } // Achilles
  }
  state.deferDeaths=true; state._retaliated={};
  for(const h of hits){
    if(state.winner!==null) break;
    const attacker=unitById(state,h.fromUid);
    ev(state,{type:'attack',uid:h.fromUid,slug:h.fromSlug,side:h.side,lane:h.lane,slot:h.slot,
      targetUid:h.targetUid,targetLane:h.targetLane,targetSlot:h.targetSlot,kind:h.kind,amount:h.amount});
    let dealt=0;
    if(h.kind==='unit'){
      const t=unitById(state,h.targetUid);
      if(t&&t.hp>-99){ dealt=damageUnit(state,t,h.amount,h.fromSlug);
        if(t.hp>0){
          if(C[h.fromSlug].fx==='burn') t.burn+=1;              // Pemanah Api
          if(hasKeyword(h.fromSlug,'poison')&&t.poison<3){ t.poison+=1;
            ev(state,{type:'poison',uid:t.uid,side:t.side,lane:t.lane,slot:t.slot,stacks:t.poison}); }
          if(h.lane===0) t.burn+= empoweredLane(state)===0?2:1; // jalur Api membakar (empowered: 2)
          if(h.lane===1&&rng(state)<(empoweredLane(state)===1?0.40:0.20)) rootUnit(state,t,1,'jalur-es'); // Es membekukan
        }
      }
    } else {
      damageCrystal(state,1-h.side,h.lane,h.amount,h.fromSlug); dealt=h.amount;
    }
    if(h.kind==='unit'&&!h.sideHit&&attacker&&attacker.hp>0){
      const t=unitById(state,h.targetUid);
      if(t&&t.hp>0&&t.root===0&&!(isFlying(attacker)&&!isFlying(t))&&!h._retaliated){
        // retaliate once per attacker per combat
        if(!state._retaliated) state._retaliated={};
        if(!state._retaliated[attacker.uid]){ state._retaliated[attacker.uid]=1;
          ev(state,{type:'attack',uid:t.uid,slug:t.slug,side:t.side,lane:t.lane,slot:t.slot,targetUid:attacker.uid,targetLane:attacker.lane,targetSlot:attacker.slot,kind:'unit',amount:effAtk(state,t),retaliate:true});
          damageUnit(state,attacker,effAtk(state,t),t.slug);
          if(attacker.hp>0){ if(C[t.slug].fx==='burn') attacker.burn+=1;
            if(hasKeyword(t.slug,'poison')&&attacker.poison<3) attacker.poison+=1;
            if(t.lane===0) attacker.burn+= empoweredLane(state)===0?2:1; }
        }
      }
    }
    if(attacker&&C[attacker.slug].fx==='lifesteal'&&dealt>0&&attacker.hp>0){
      const n=Math.min(attacker.maxHp-attacker.hp,dealt);
      if(n>0){ attacker.hp+=n; ev(state,{type:'healUnit',uid:attacker.uid,side:attacker.side,lane:attacker.lane,slot:attacker.slot,amount:n}); }
    }
  }
  state.deferDeaths=false;
  processDeaths(state);
  for(const u of [...units(state,0),...units(state,1)]){
    if(u.debuffTurns>0){ u.debuffTurns-=1; if(u.debuffTurns===0) u.debuff=0; }
  }
  ev(state,{type:'combatEnd'});
}
function startTurn(state,side){
  const s=state.sides[side];
  state.turnElapsed=0;
  s.turnCount+=1;
  s.maxEnergy=Math.min(8,2+s.turnCount); // turn1=3 ... cap 8
  s.energy=s.maxEnergy + (s.lastStandPending||0) + (s.coinTurns>0?1:0); if(s.coinTurns>0)s.coinTurns-=1; s.lastStandPending=0;
  s.heroUsed=false;
  for(const u of units(state,side)) u.sick=false;
  drawCard(state,side);
  // burn ticks at start of owner's turn (consumed); poison ticks and persists
  for(const u of units(state,side).slice()){
    if(u.burn>0&&u.hp>0){ const b=u.burn; u.burn=0; ev(state,{type:'burnTick',uid:u.uid,side,lane:u.lane,slot:u.slot,amount:b});
      damageUnit(state,u,b,'burn'); }
    if(u.poison>0&&u.hp>0){ ev(state,{type:'poisonTick',uid:u.uid,side,lane:u.lane,slot:u.slot,amount:u.poison,stacks:u.poison});
      damageUnit(state,u,u.poison,'poison'); }
  }
  processDeaths(state);
  ev(state,{type:'turnStart',side,round:state.round,energy:s.energy,maxEnergy:s.maxEnergy});
}
function endTurn(state){
  if(state.winner!==null) return;
  combat(state);
  if(state.winner!==null) return;
  state.turn=1-state.turn;
  if(state.turn===0){ state.round+=1;
    ev(state,{type:'laneEmpowered',lane:empoweredLane(state),round:state.round}); }
  startTurn(state,state.turn);
}
// Turn timer (pure logic; UI feeds real elapsed seconds, e.g. from rAF/setInterval).
// Returns seconds remaining; on expiry auto-ends the turn (combat still resolves).
function tickTimer(state,dtSeconds){
  if(state.winner!==null||!state.turnTimeLimit) return Infinity;
  state.turnElapsed=(state.turnElapsed||0)+Math.max(0,dtSeconds||0);
  const left=state.turnTimeLimit-state.turnElapsed;
  if(left<=0){ ev(state,{type:'timeout',side:state.turn}); endTurn(state); return state.turnTimeLimit; }
  return left;
}
function timeLeft(state){ return state.turnTimeLimit?Math.max(0,state.turnTimeLimit-(state.turnElapsed||0)):Infinity; }
// Deck builder (AI + quick deck). quality 0..1 shifts rarity weights up.
function buildDeck(state,faction,quality){
  const pool=DATA.CARDS.filter(c=>c.faction===faction);
  const w={Common:10-5*quality,Rare:7,Epic:3+4*quality,Legendary:1+3.5*quality};
  const deck=[],counts={};
  let guard=0;
  while(deck.length<24&&guard++<5000){
    let tot=0; for(const c of pool) tot+=w[c.rarity];
    let r=rng(state)*tot, pick=pool[0];
    for(const c of pool){ r-=w[c.rarity]; if(r<=0){ pick=c; break; } }
    const cap=pick.type==='Artefact'?1:(pick.rarity==='Legendary'?2:3);
    if((counts[pick.slug]||0)>=cap) continue;
    counts[pick.slug]=(counts[pick.slug]||0)+1; deck.push(pick.slug);
  }
  return deck;
}
// ---- legal moves / public view / save-resume -------------------------------
// Every action a side may take right now. AI picks from these; UI can highlight
// from these; sim asserts AI actions are always in this set (no illegal moves).
function legalMoves(state,side){
  const out=[]; if(state.winner!==null||state.turn!==side) return out;
  const s=state.sides[side], foe=1-side;
  s.hand.forEach((slug,i)=>{ const c=C[slug]; if(c.cost>s.energy) return;
    if(c.type==='Unit'||c.type==='Fusion')
      for(const f of freeSlots(state,side)) out.push({kind:'play',handIdx:i,slug,target:f});
    else if(c.type==='Artefact') out.push({kind:'play',handIdx:i,slug,target:{}});
    else if(c.fx==='spellBolt'){
      for(const u of units(state,foe)) if(!spellImmune(state,u))
        out.push({kind:'play',handIdx:i,slug,target:{uid:u.uid}});
      for(let l=0;l<3;l++) out.push({kind:'play',handIdx:i,slug,target:{lane:l}});
    } else if(c.fx==='spellWave'||c.fx==='spellFog')
      for(let l=0;l<3;l++) out.push({kind:'play',handIdx:i,slug,target:{lane:l}});
  });
  if(s.energy>=1) for(let l=0;l<3;l++){ const m=units(state,side).filter(u=>u.lane===l);
    if(m.length===2) out.push({kind:'fuse',a:m[0].uid,b:m[1].uid,lane:l,result:previewFusion(state,m[0],m[1])}); }
  for(const u of units(state,side)) if(C[u.slug].fx==='moveOnce'&&!u.moved)
    for(const f of freeSlots(state,side)) if(f.lane!==u.lane)
      out.push({kind:'move',uid:u.uid,lane:f.lane,slot:f.slot});
  if(!s.heroUsed&&s.energy>=2){
    if(s.faction==='Olympus'){ out.push({kind:'hero',target:{}});
      for(const u of units(state,foe)) if(!spellImmune(state,u)) out.push({kind:'hero',target:{uid:u.uid}}); }
    else if(s.faction==='Underworld'){ const free=freeSlots(state,side);
      if(free.length) for(const f of free) out.push({kind:'hero',target:f});
      else out.push({kind:'hero',target:{}}); }
    else out.push({kind:'hero',target:{}});
  }
  out.push({kind:'end'});
  return out;
}
// What `side` is allowed to see: own hand/deck order hidden from opponent,
// enemy hand + deck order masked (counts only). AI decides on this view.
function publicView(state,side){
  const view=Object.assign({},state);
  view.sides=state.sides.map((s,i)=> i===side ? s
    : Object.assign({},s,{hand:[],deck:[],handCount:s.hand.length,deckCount:s.deck.length}));
  return view;
}
function serialize(state){
  const copy=JSON.parse(JSON.stringify(state,(k,v)=>k==='_retaliated'?undefined:v));
  copy.events=[]; return copy;
}
function deserialize(data){
  const state=typeof data==='string'?JSON.parse(data):JSON.parse(JSON.stringify(data));
  state.events=state.events||[];
  let max=0; for(const side of [0,1]) for(const u of units(state,side)) max=Math.max(max,u.uid);
  if(max>=UID) UID=max+1; // never reuse a uid after resume
  return state;
}
const ENGINE={createGame,playCard,heroPower,fuse,previewFusion,moveUnit,endTurn,surrender,effAtk,units,unitById,
  freeSlots,buildDeck,card,isFlying,spellImmune,rng,drawCard,damageCrystal,
  keywordsOf,hasKeyword,empoweredLane,tickTimer,timeLeft,legalMoves,publicView,serialize,deserialize};
if(typeof module!=='undefined'&&module.exports)module.exports=ENGINE; else (window.AD=window.AD||{}).ENGINE=ENGINE;
})();
