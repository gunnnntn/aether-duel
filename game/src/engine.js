// Aether Duel — pure game engine (no DOM). Shared by browser UI, AI and headless sim.
// Rules: 3 lanes (Api/Es/Badai), 2 slots/side/lane, crystal 30 HP/side/lane, life 20.
// Win: destroy 2 enemy crystals OR reduce enemy life to 0. Deck 24, hand 5, draw 1/turn,
// energy 3 -> +1/turn cap 8, refill each turn. Combat is simultaneous at end of each turn:
// every unit attacks the opposing unit in its lane (same slot first), else the lane crystal
// (or life once that crystal is destroyed). Flying units skip ground units.
// Fusion counter: Kabut Styx splits an enemy fusion in the target lane back into its parts.
// Phase 1 (phase1.js merges 106 cards / 10 factions into DATA): all module fx are
// implemented below (spells, artefact passives, on-play, poison/flying/etc keywords),
// hero powers dispatch per faction, and fusion is gated by combined ingredient cost
// (balance plan §6: <4 cannot fuse; tiers 4/5/6/8 -> nominal cost 5/6/7/9; exact
// recipes from DATA.FUSIONS take precedence when ingredients match and gate is met).
// Keywords: shield / poison / double-attack / revive-once / buff (+ flying, freeze, burn...).
// Lane effects rotate: each round one lane is EMPOWERED (Api->Es->Badai):
// Es freeze chance 40% when empowered (20% base); Api burn 1 and Badai +1 ATK
// are flat (empowered extras removed in 2026-12-21 balance tuning).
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
  root2:'freeze', lifesteal:'lifesteal', spellImmune:'spell-immune', moveOnce:'mobile',
  poison1:'poison', poisonLane:'poison', hanumanLeap:'flying', garudaWind:'flying',
  flyingHeal:'flying', quetzalWind:'flying', nezhaWheels:'mobile', wukongStaff:'mobile',
  jadeGuard:'shield', huntWeak:'hunt', multi2:'multi-attack', cerberus:'multi-attack',
  crystalBonus:'crystal-damage', enrage:'enrage', execute:'execute', pull:'pull',
  deathDraw:'draw', drawOnEnter:'draw', drawOnPlay:'draw', healCrystal:'heal',
  healLane:'heal', freyaBless:'heal', amaterasuDawn:'heal', sirenAura:'buff' };
function keywordsOf(slug){ const out=[]; const c=C[slug]; if(!c) return out;
  const k=FX_KEYWORDS[c.fx]; if(k) out.push(k);
  for(const x of (c.keywords||[])) if(!out.includes(x)) out.push(x); // catalogue keywords (Phase 1)
  for(const x of (EXTRA_KEYWORDS[slug]||[])) if(!out.includes(x)) out.push(x); return out; }
function hasKeyword(slug,kw){ return keywordsOf(slug).includes(kw); }
function empoweredLane(state){ return (state.round-1)%3; } // 0 Api, 1 Es, 2 Badai, rotates/round
const FLYING_FX=new Set(['flying','griffin','hanumanLeap','garudaWind','flyingHeal','quetzalWind']);
function isFlying(u){ return FLYING_FX.has(C[u.slug].fx)||hasKeyword(u.slug,'flying'); }
function spellImmune(state,u){
  if(C[u.slug].fx==='spellImmune') return true;
  const art = state.sides[u.side].artefact;
  return !!(art && C[art].fx==='artHelm'); // Helm Hades / Mata Horus
}
// Artefact passives, keyed by fx. Faction-scoped +1 ATK artefacts map fx->faction;
// artMere is unscoped (+1 ATK all own units, cost 3). artTablet +1 HP is applied
// as a spawn-time maxHp bonus (see spawnUnit); artCauldron/artFirebird act in
// startTurn/killUnit.
const ART_ATK_FACTION={ artTrisula:'Sea', artMjolnir:'Norse', artKusanagi:'Japanese',
  artVajra:'Hindu', artRuyi:'Chinese', artMacuahuitl:'AztecMaya' };
function artefactFx(state,side){ const a=state.sides[side].artefact; return a?C[a].fx:null; }
function units(state,side){ const out=[]; for(let l=0;l<3;l++) for(let s=0;s<2;s++){ const u=state.board[l][side][s]; if(u) out.push(u); } return out; }
function unitById(state,uid){ for(let l=0;l<3;l++) for(const side of [0,1]) for(let s=0;s<2;s++){ const u=state.board[l][side][s]; if(u&&u.uid===uid) return u; } return null; }
function freeSlots(state,side,lane){ const out=[]; const lanes = lane==null?[0,1,2]:[lane];
  for(const l of lanes) for(let s=0;s<2;s++) if(!state.board[l][side][s]) out.push({lane:l,slot:s}); return out; }

function effAtk(state,u){
  const c=C[u.slug]; let a=c.atk + (u.bonusAtk||0);
  if(u.lane===2) a+= 1;        // Badai lane buff +1 (flat; empowered +2 removed for balance)
  if(c.fx==='esBonus' && u.lane===1) a+=1;                // Nelayan Tombak
  if(c.fx==='enrage' && u.hp<u.maxHp) a+=1;               // Minotaur Muda
  for(const f of units(state,u.side)){
    if(f.uid!==u.uid && f.lane===u.lane && C[f.slug].fx==='laneAura') a+=1; // Athena
  }
  const artFx=artefactFx(state,u.side);
  if(artFx && ART_ATK_FACTION[artFx]===c.faction) a+=1;   // Trisula/Mjolnir/Kusanagi/Vajra/Ruyi/Macuahuitl
  if(artFx==='artMere') a+=1;                              // Mere Pounamu: semua unitmu +1 ATK
  if(u.tempAtk) a+=u.tempAtk;                              // hero Kalender / Bifrost (until owner's next turn)
  if(u.slug==='tengu' && u.lane===2) a+=1;                 // Tengu: +1 ATK di Badai (di luar bonus jalur)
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
    bonusAtk:opts.bonusAtk||0, tempAtk:0,
    shield:(c.fx==='shield'||c.fx==='hanumanLeap'||(c.phase1&&c.fx!=='jadeGuard'&&hasKeyword(slug,'shield')))?1:0,
    root:0, burn:0, poison:0, debuff:0, debuffTurns:0,
    revived:!!opts.revived, doubleUsed:false, firstAtkUsed:false, moved:false,
    fusionOf:opts.fusionOf||null, summonedRound:state.round, sick:!opts.ready };
  if(artefactFx(state,side)==='artTablet' && opts.hp==null){ u.maxHp+=1; u.hp+=1; } // Tablet Takdir: unit baru +1 HP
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
  if(!u.revived && artefactFx(state,u.side)==='artFirebird'){ // Bulu Burung Api: bangkit lemah sekali
    const r=spawnUnit(state,u.side,u.slug,u.lane,u.slot,{hp:1,maxHp:1,bonusAtk:(u.bonusAtk||0)-1,revived:true,fusionOf:u.fusionOf});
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
  // Penjaga Giok: unit segaris (selain dirinya) -1 damage diterima, min 1
  if(dmg>0 && C[u.slug].fx!=='jadeGuard' &&
     units(state,u.side).some(x=>x.uid!==u.uid&&x.lane===u.lane&&C[x.slug].fx==='jadeGuard'))
    dmg=Math.max(1,dmg-1);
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
function healUnit(state,u,amount,source){
  if(u.hp<=0) return 0;
  const n=Math.min(u.maxHp-u.hp,amount);
  if(n>0){ u.hp+=n; ev(state,{type:'healUnit',uid:u.uid,side:u.side,lane:u.lane,slot:u.slot,amount:n,source}); }
  return n;
}
function weakestCrystalLane(state,side){
  let best=0; for(let l=1;l<3;l++) if(state.sides[side].crystals[l]<state.sides[side].crystals[best]) best=l;
  return best;
}
function densestLane(state,side){ // lane with most units of `side` (ties: lowest lane)
  let bl=0,bc=-1; for(let l=0;l<3;l++){ const n=units(state,side).filter(t=>t.lane===l).length;
    if(n>bc){bc=n;bl=l;} } return bl;
}
function onPlay(state,u){
  const side=u.side, foe=1-side, fx=C[u.slug].fx, lane=u.lane;
  const foeLane=()=>units(state,foe).filter(x=>x.lane===lane);
  const strongest=a=>a.slice().sort((x,y)=>(effAtk(state,y)+y.hp)-(effAtk(state,x)+x.hp))[0];
  const laneDmg=(amt)=>foeLane().forEach(t=>damageUnit(state,t,amt,u.slug));
  const allDmg=(amt)=>units(state,foe).forEach(t=>damageUnit(state,t,amt,u.slug));
  const reviveFromGrave=(ok,pickLast)=>{
    const s=state.sides[side];
    const sorted=s.graveyard.map((g,i)=>[g,i]).filter(([g])=>ok(g)).sort((a,b)=>C[a[0]].cost-C[b[0]].cost);
    const free=freeSlots(state,side,lane).concat(freeSlots(state,side).filter(f=>f.lane!==lane));
    if(!sorted.length||!free.length) return;
    const idx=pickLast?sorted[sorted.length-1][1]:sorted[0][1];
    const slug=s.graveyard.splice(idx,1)[0];
    const r=spawnUnit(state,side,slug,free[0].lane,free[0].slot,{revived:true,hp:Math.ceil(C[slug].hp/2)});
    ev(state,{type:'revive',uid:r.uid,slug,side,lane:free[0].lane,slot:free[0].slot});
  };
  switch(fx){
    case 'zeusLane': laneDmg(3); break;                       // Zeus / Thor / Ishtar / Perun / Pele
    case 'nagaBlast': laneDmg(2); break;
    case 'griffin': laneDmg(1); break;                        // Griffin Badai / Rusa Badai (+flying)
    case 'poseidonWave': case 'titanQuake': allDmg(2); break; // Poseidon / Titan / Letusan Vulkanik (spell)
    case 'freezeLane': foeLane().forEach(t=>rootUnit(state,t,1,u.slug)); break; // Medusa/Leviathan/Morrigan/Kukulkan/Ratu Gagak
    case 'freeze1': { const t=strongest(foeLane())||strongest(units(state,foe)); if(t) rootUnit(state,t,1,u.slug); break; }
    case 'root2': units(state,foe).slice().sort((a,b)=>(effAtk(state,b)+b.hp)-(effAtk(state,a)+a.hp)).slice(0,2).forEach(t=>rootUnit(state,t,1,u.slug)); break;
    case 'healCrystal': { // Nereid 2 / Pendeta Nil 1 / Qilin 2 / Druid 2 / Domovoi 1 (angka dari teks efek)
      const m=/\d+/.exec(C[u.slug].effect); healCrystal(state,side,lane,m?+m[0]:2); break; }
    case 'tritonBuff': units(state,side).filter(x=>C[x.slug].faction==='Sea').forEach(x=>{x.maxHp+=1;x.hp+=1;ev(state,{type:'buff',uid:x.uid,side,lane:x.lane,slot:x.slot,text:'+1 HP'});}); break;
    case 'pull': { const free=freeSlots(state,foe,lane); const cand=units(state,foe).filter(x=>x.lane!==lane);
      if(free.length&&cand.length){ const t=strongest(cand); removeUnit(state,t); t.lane=lane; t.slot=free[0].slot; state.board[lane][foe][t.slot]=t;
        ev(state,{type:'pull',uid:t.uid,slug:t.slug,side:foe,lane,slot:t.slot}); } break; }
    case 'execute': { const cand=units(state,foe).filter(x=>x.hp<=2).sort((a,b)=>a.hp-b.hp)[0];
      if(cand){ cand.hp=0; ev(state,{type:'damage',uid:cand.uid,slug:cand.slug,side:foe,lane:cand.lane,slot:cand.slot,amount:99,hp:0,source:u.slug}); killUnit(state,cand,'execute'); } break; }
    case 'reviveCheap': reviveFromGrave(g=>C[g].type==='Unit'&&C[g].cost<=3,false); break; // Charon / Baba Yaga
    case 'reviveEpic': reviveFromGrave(g=>C[g].type==='Unit'&&(C[g].rarity==='Epic'||C[g].rarity==='Legendary'),true); break; // Hades
    // ---- Phase 1 on-play ----
    case 'lokiSwap': { // tukar posisi dua unit musuh terkuat di jalur berbeda
      const foes=units(state,foe).slice().sort((a,b)=>(effAtk(state,b)+b.hp)-(effAtk(state,a)+a.hp));
      const a=foes[0], b=foes.find(x=>a&&x.lane!==a.lane);
      if(a&&b){ const la=a.lane,sa=a.slot; removeUnit(state,a); removeUnit(state,b);
        a.lane=b.lane; a.slot=b.slot; b.lane=la; b.slot=sa;
        state.board[a.lane][foe][a.slot]=a; state.board[b.lane][foe][b.slot]=b;
        ev(state,{type:'move',uid:a.uid,slug:a.slug,side:foe,lane:a.lane,slot:a.slot});
        ev(state,{type:'move',uid:b.uid,slug:b.slug,side:foe,lane:b.lane,slot:b.slot}); }
      break; }
    case 'freyaBless': healCrystal(state,side,lane,3);
      units(state,side).filter(x=>x.lane===lane).forEach(x=>{x.maxHp+=1;x.hp+=1;
        ev(state,{type:'buff',uid:x.uid,side,lane:x.lane,slot:x.slot,text:'+1 HP'});}); break;
    case 'odinRavens': drawCard(state,side); drawCard(state,side); laneDmg(2); break;
    case 'raSun': allDmg(2); break;
    case 'anubisWeigh': reviveFromGrave(g=>C[g].type==='Unit'&&(C[g].rarity==='Epic'||C[g].rarity==='Legendary'),true); break;
    case 'raijinDrums': laneDmg(2); break;
    case 'amaterasuDawn': healCrystal(state,side,weakestCrystalLane(state,side),4); allDmg(1); break;
    case 'susanooStorm': foeLane().forEach(t=>{ damageUnit(state,t,2,u.slug); if(t.hp>0) rootUnit(state,t,1,u.slug); }); break;
    case 'healLane': units(state,side).filter(x=>x.lane===lane).forEach(x=>healUnit(state,x,2,u.slug)); break; // Apsara
    case 'garudaWind': laneDmg(2); break;                     // + flying (keyword)
    case 'hanumanLeap': break;                                // flying + Perisai (spawn)
    case 'nezhaWheels': case 'wukongStaff': break;            // pindah jalur (moveUnit) + serangan ganda (combat)
    case 'jadeGuard': break;                                  // aura -1 damage segaris (damageUnit)
    case 'qinglongRain': allDmg(1); healCrystal(state,side,weakestCrystalLane(state,side),2); break;
    case 'drawOnEnter': case 'drawOnPlay': drawCard(state,side); break;
    case 'quetzalWind': laneDmg(2); healCrystal(state,side,weakestCrystalLane(state,side),2); break;
    case 'poisonLane': foeLane().forEach(t=>{ if(t.poison<3){ t.poison+=1;
      ev(state,{type:'poison',uid:t.uid,side:foe,lane:t.lane,slot:t.slot,stacks:t.poison}); } }); break;
    case 'flyingHeal': healCrystal(state,side,lane,2); break; // Qilin Bersayap
    case 'poison1': break;                                    // racun saat menyerang (combat)
  }
  processDeaths(state);
}

// ---- actions ---------------------------------------------------------------
function playCard(state,side,handIdx,target){
  target=target||{};
  const s=state.sides[side]; if(state.winner!==null||state.turn!==side) return {ok:false,why:'bukan giliranmu'};
  const slug=s.hand[handIdx]; if(!slug) return {ok:false,why:'kartu tidak ada'};
  const c=C[slug];
  // Fusion cards are never playable from hand (only born from fuse()); one can
  // land in hand when a nested fusion is split with no free slot (splitFusion).
  if(c.type==='Fusion') return {ok:false,why:'kartu fusion tidak bisa dimainkan dari tangan'};
  if(c.cost>s.energy) return {ok:false,why:'energi kurang'};
  if(c.type==='Unit'){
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
    if(c.fx==='artTablet') units(state,side).forEach(x=>{ x.maxHp+=1; x.hp+=1; // unit yang sudah ada ikut +1 HP
      ev(state,{type:'buff',uid:x.uid,side,lane:x.lane,slot:x.slot,text:'+1 HP'}); });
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
  if(c.fx==='spellWave'||c.fx==='spellFog'||c.fx==='spellMonsoon'){
    const lane=target.lane; if(lane==null) return {ok:false,why:'pilih jalur'};
    s.energy-=c.cost; s.hand.splice(handIdx,1);
    ev(state,{type:'spell',side,slug,rarity:c.rarity,lane});
    if(c.fx==='spellWave'){ // Gelombang Pasang / Banjir Nil / Banjir Utnapishtim
      units(state,1-side).filter(x=>x.lane===lane).forEach(t=>{ damageUnit(state,t,2,slug,{spell:true}); if(t.hp>0) rootUnit(state,t,1,slug); });
    } else if(c.fx==='spellMonsoon'){ // Hujan Monsun: 1 damage jalur musuh + sembuh kristal 2
      units(state,1-side).filter(x=>x.lane===lane).forEach(t=>damageUnit(state,t,1,slug,{spell:true}));
      healCrystal(state,side,weakestCrystalLane(state,side),2);
    } else { // Kabut Styx/Avalon/Sakura/Gerhana: -2 ATK 1 ronde + belah fusion musuh di jalur itu
      const fus=units(state,1-side).find(x=>x.lane===lane&&x.fusionOf);
      if(fus) splitFusion(state,fus);
      units(state,1-side).filter(x=>x.lane===lane).forEach(t=>{ t.debuff=2; t.debuffTurns=1;
        ev(state,{type:'debuff',uid:t.uid,side:1-side,lane,slot:t.slot,text:'-2 ATK'}); });
    }
    processDeaths(state); return {ok:true};
  }
  if(c.fx==='spellBifrost'){ // pindahkan unitmu ke jalur lain, +1 ATK (target: uid + lane/slot tujuan)
    let t=target.uid!=null?unitById(state,target.uid):null;
    if(!t||t.side!==side) t=units(state,side).slice().sort((a,b)=>effAtk(state,b)-effAtk(state,a))[0]||null;
    if(!t){ // tanpa unit: tarik 1 kartu (tidak pernah kartu mati)
      s.energy-=c.cost; s.hand.splice(handIdx,1);
      ev(state,{type:'spell',side,slug,rarity:c.rarity,lane:1}); drawCard(state,side);
      return {ok:true};
    }
    let dest=null;
    if(target.lane!=null&&target.lane!==t.lane){
      const slot=target.slot!=null&&!state.board[target.lane][side][target.slot]?target.slot
        :(freeSlots(state,side,target.lane)[0]||{}).slot;
      if(slot!=null) dest={lane:target.lane,slot};
    }
    if(!dest) dest=freeSlots(state,side).find(f=>f.lane!==t.lane)||null;
    if(!dest) return {ok:false,why:'tidak ada slot kosong di jalur lain'};
    s.energy-=c.cost; s.hand.splice(handIdx,1);
    ev(state,{type:'spell',side,slug,rarity:c.rarity,lane:dest.lane});
    removeUnit(state,t); t.lane=dest.lane; t.slot=dest.slot; state.board[dest.lane][side][dest.slot]=t;
    t.tempAtk=(t.tempAtk||0)+1;
    ev(state,{type:'move',uid:t.uid,slug:t.slug,side,lane:dest.lane,slot:dest.slot});
    ev(state,{type:'buff',uid:t.uid,side,lane:dest.lane,slot:dest.slot,text:'+1 ATK'});
    return {ok:true};
  }
  if(c.fx==='spellPeach'){ // Persik Keabadian: sembuhkan unit 3 + Perisai
    let t=target.uid!=null?unitById(state,target.uid):null;
    if(t&&t.side!==side) return {ok:false,why:'target harus unitmu'};
    if(!t) t=units(state,side).slice().sort((a,b)=>(a.hp-a.maxHp)-(b.hp-b.maxHp))[0]||null;
    s.energy-=c.cost; s.hand.splice(handIdx,1);
    ev(state,{type:'spell',side,slug,rarity:c.rarity,lane:t?t.lane:1});
    if(t){ healUnit(state,t,3,slug); t.shield=Math.max(t.shield,1);
      ev(state,{type:'buff',uid:t.uid,side,lane:t.lane,slot:t.slot,text:'🛡 Perisai'}); }
    else healCrystal(state,side,weakestCrystalLane(state,side),3); // tanpa unit: sembuh kristal 3
    return {ok:true};
  }
  if(c.fx==='freeze1'){ // Badai Musim Dingin (spell): bekukan 1 unit musuh
    let t=target.crystal?null:(target.uid!=null?unitById(state,target.uid):null);
    if(t&&(t.side===side||spellImmune(state,t))) return {ok:false,why:'target kebal spell'};
    if(!t&&!target.crystal) t=units(state,1-side).filter(x=>!spellImmune(state,x))
      .sort((a,b)=>(effAtk(state,b)+b.hp)-(effAtk(state,a)+a.hp))[0]||null;
    s.energy-=c.cost; s.hand.splice(handIdx,1);
    ev(state,{type:'spell',side,slug,rarity:c.rarity,lane:t?t.lane:(target.lane||0)});
    if(t) rootUnit(state,t,1,slug);
    else drawCard(state,side); // tanpa target: tarik 1 kartu
    return {ok:true};
  }
  if(c.fx==='poseidonWave'){ // Letusan Vulkanik (spell): 2 damage semua jalur
    s.energy-=c.cost; s.hand.splice(handIdx,1);
    ev(state,{type:'spell',side,slug,rarity:c.rarity,lane:1});
    units(state,1-side).forEach(t=>damageUnit(state,t,2,slug,{spell:true}));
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
// Fusion resolution (balance plan §6): combined ingredient cost gates the
// result tier — <4 cannot fuse; >=4 Epic cost-5, >=5 Epic cost-6, >=6
// Legendary cost-7, >=8 (or legendary pair / fusion ingredient) Legendary
// cost-9. Exact recipes (DATA.FUSIONS, merged by phase1.js; Greek six when
// phase1 is not loaded) take precedence when the ingredient pair matches AND
// the gate (max(4, recipe.minCombinedCost)) is met. Generic tier results are
// picked from the whole fusion pool by nominal cost, preferring the lane's
// elemental Greek fusion, then a same-faction fusion, then slug order —
// deterministic, so preview == fuse result.
const GREEK_FUSION_RECIPES=[
  {id:'griffin-badai',recipe:['pegasus','sprite-petir'],minCombinedCost:4},
  {id:'ksatria-eclipse',recipe:['achilles','charon'],minCombinedCost:5},
  {id:'leviathan-es',recipe:['hippocampus','kepiting-karang'],minCombinedCost:5},
  {id:'naga-aether',recipe:['pegasus','scylla'],minCombinedCost:6},
  {id:'hydra-api',recipe:['minotaur-muda','phoenix'],minCombinedCost:6},
  {id:'titan-aether',recipe:['hercules','charybdis'],minCombinedCost:8}];
function fusionRecipes(){ return DATA.FUSIONS&&DATA.FUSIONS.length?DATA.FUSIONS:GREEK_FUSION_RECIPES; }
function combinedCost(a,b){ return C[a.slug].cost+C[b.slug].cost; }
function fusionTierCost(state,a,b){
  const total=combinedCost(a,b);
  if(total<4) return 0;
  const ca=C[a.slug],cb=C[b.slug];
  if(total>=8||ca.type==='Fusion'||cb.type==='Fusion'||
     (ca.rarity==='Legendary'&&cb.rarity==='Legendary')) return 9;
  if(total>=6) return 7;
  if(total>=5) return 6;
  return 5;
}
function previewFusion(state,a,b){
  if(!a||!b) return null;
  const total=combinedCost(a,b);
  if(total<4) return null; // gate: combined cost <4 cannot fuse
  const pair=[a.slug,b.slug].sort().join('+');
  for(const r of fusionRecipes()){
    if(r.recipe.slice().sort().join('+')===pair && total>=Math.max(4,r.minCombinedCost||4)
       && C[r.id]) return r.id; // exact recipe takes precedence
  }
  const tier=fusionTierCost(state,a,b);
  // Greek secret pairs keep their identity when the tier matches their cost.
  const facPair=[C[a.slug].faction,C[b.slug].faction].sort().join('+');
  if(facPair==='Olympus+Underworld'&&tier===6) return 'ksatria-eclipse';
  if(facPair==='Olympus+Sea'&&tier===7) return 'naga-aether';
  const lanePick=['hydra-api','leviathan-es','griffin-badai'][a.lane];
  if(C[lanePick]&&C[lanePick].cost===tier) return lanePick;
  const pool=DATA.CARDS.filter(c=>c.type==='Fusion'&&c.cost===tier);
  if(!pool.length){ // no fusion at this nominal cost in pool: nearest lower tier
    const lower=DATA.CARDS.filter(c=>c.type==='Fusion'&&c.cost<tier)
      .sort((x,y)=>y.cost-x.cost||x.slug.localeCompare(y.slug))[0];
    return lower?lower.slug:null;
  }
  // Thematic generic pick: fusion whose recipes share a faction (or an exact
  // ingredient) with the pair scores highest; slug order breaks ties.
  const facs=new Set([C[a.slug].faction,C[b.slug].faction]);
  const score=c=>Math.max(0,...fusionRecipes().filter(r=>r.id===c.slug).map(r=>
    r.recipe.reduce((n,slug)=>n+(slug===a.slug||slug===b.slug?2:(C[slug]&&facs.has(C[slug].faction)?1:0)),0)));
  const pick=pool.slice().sort((x,y)=>score(y)-score(x)||x.slug.localeCompare(y.slug))[0];
  return pick.slug;
}
function fuse(state,side,uidA,uidB){
  const s=state.sides[side];
  if(state.winner!==null||state.turn!==side) return {ok:false,why:'bukan giliranmu'};
  const a=unitById(state,uidA),b=unitById(state,uidB);
  if(!a||!b||a===b||a.side!==side||b.side!==side) return {ok:false,why:'pilih dua unitmu'};
  if(a.lane!==b.lane) return {ok:false,why:'fusion harus segaris (jalur sama)'};
  if(s.energy<1) return {ok:false,why:'fusion butuh +1 energi'};
  const slug=previewFusion(state,a,b);
  if(!slug) return {ok:false,why:'fusion butuh gabungan biaya ≥4 (sekarang '+combinedCost(a,b)+')'};
  const lane=a.lane, slot=Math.min(a.slot,b.slot);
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
  if(!['moveOnce','nezhaWheels','wukongStaff'].includes(C[u.slug].fx)||u.moved) return {ok:false,why:'unit ini tidak bisa pindah jalur'};
  if(lane===u.lane||state.board[lane][side][slot]) return {ok:false,why:'slot tujuan tidak kosong / jalur sama'};
  removeUnit(state,u); u.lane=lane; u.slot=slot; u.moved=true; state.board[lane][side][slot]=u;
  ev(state,{type:'move',uid,slug:u.slug,side,lane,slot});
  return {ok:true};
}
// Hero powers: 2 energy, once/turn. Greek three unchanged; Phase 1 ten
// implement their module desc text exactly (targeting: target.uid for a unit,
// target.lane/slot for a lane/slot; sensible auto-target when omitted, which
// is what AI/legalMoves use).
function heroPower(state,side,target){
  target=target||{}; const s=state.sides[side], foe=1-side;
  if(state.winner!==null||state.turn!==side) return {ok:false,why:'bukan giliranmu'};
  if(s.heroUsed) return {ok:false,why:'hero power sudah dipakai giliran ini'};
  if(s.energy<2) return {ok:false,why:'hero power butuh 2 energi'};
  const fac=s.faction;
  const pay=(lane)=>{ s.energy-=2; s.heroUsed=true;
    ev(state,{type:'hero',side,faction:fac,lane:lane!=null?lane:1}); };
  const foeUnit=(immuneOk)=>{ if(target.crystal) return null; // paksa fallback kristal
    let t=target.uid!=null?unitById(state,target.uid):null;
    if(t&&(t.side===side||(!immuneOk&&spellImmune(state,t)))) return 'immune';
    if(!t) t=units(state,foe).filter(x=>immuneOk||!spellImmune(state,x))
      .sort((a,b)=>(effAtk(state,b)+b.hp)-(effAtk(state,a)+a.hp))[0]||null;
    return t; };
  const ownUnit=()=>{ let t=target.uid!=null?unitById(state,target.uid):null;
    if(t&&t.side!==side) return 'immune';
    return t; };
  switch(fac){
    case 'Olympus': {
      let t=target.uid!=null?unitById(state,target.uid):null;
      if(t&&(t.side===side||spellImmune(state,t))) return {ok:false,why:'target kebal'};
      pay(t?t.lane:1);
      if(t){ const big=t.fusionOf||C[t.slug].rarity==='Legendary';
        damageUnit(state,t,3,'hero-zeus',{spell:true}); } // Zeus bolt flat 3 (balance 2026-12-21: Olympus 58.2% vs Sea after catalogue retune; no fusion/legendary bonus)
      else damageCrystal(state,foe,weakestCrystalLane(state,foe),2,'hero-zeus');
      break; }
    case 'Sea': {
      pay(1);
      const bl=densestLane(state,foe);
      units(state,foe).filter(t=>t.lane===bl).forEach(t=>damageUnit(state,t,1,'hero-poseidon'));
      healCrystal(state,side,weakestCrystalLane(state,side),2); // Poseidon heal weakest 2 (bugfix 2026-12-21: was always lane 0)
      break; }
    case 'Underworld': { // panggil roh / hisap jiwa
      const free=target.lane!=null&&target.slot!=null&&!state.board[target.lane][side][target.slot]
        ?[{lane:target.lane,slot:target.slot}]:freeSlots(state,side);
      pay(free.length?free[0].lane:1);
      if(free.length) spawnUnit(state,side,'roh-pengembara',free[0].lane,free[0].slot,{hp:1,maxHp:1,bonusAtk:-1}); // token Jiwa 0/1 (balance)
      else { damageLife(state,foe,2,'hero-hades'); healLife(state,side,2); }
      break; }
    case 'Norse': { // Mata Odin: tarik 1, 1 damage satu unit musuh; tanpa unit: 2 ke kristal terlemah
      const t=foeUnit(false); if(t==='immune') return {ok:false,why:'target kebal'};
      pay(t?t.lane:1); drawCard(state,side);
      if(t) damageUnit(state,t,1,'hero-odin',{spell:true});
      else damageCrystal(state,foe,weakestCrystalLane(state,foe),2,'hero-odin');
      break; }
    case 'Egyptian': { // Sinar Ra: 1 damage jalur terpadat + sembuh kristal terlemah 2
      const bl=densestLane(state,foe); pay(bl);
      units(state,foe).filter(t=>t.lane===bl).forEach(t=>damageUnit(state,t,1,'hero-ra'));
      healCrystal(state,side,weakestCrystalLane(state,side),2);
      break; }
    case 'Japanese': { // Fajar Amaterasu: sembuh kristal terlemah 3 + unit terlemah +1 ATK; tanpa unit: kristal 4
      const mine=units(state,side).slice().sort((a,b)=>a.hp-b.hp)[0]||null;
      pay(mine?mine.lane:1);
      healCrystal(state,side,weakestCrystalLane(state,side),mine?3:4);
      if(mine){ mine.bonusAtk+=1;
        ev(state,{type:'buff',uid:mine.uid,side,lane:mine.lane,slot:mine.slot,text:'+1 ATK'}); }
      break; }
    case 'Hindu': { // Berkat Monsun: sembuh kristal terlemah 2 + unit sekutu terlemah 2
      const mine=units(state,side).slice().sort((a,b)=>(a.hp-a.maxHp)-(b.hp-b.maxHp))[0]||null;
      pay(mine?mine.lane:1);
      healCrystal(state,side,weakestCrystalLane(state,side),2);
      if(mine) healUnit(state,mine,2,'hero-monsoon');
      break; }
    case 'Chinese': { // Langkah Awan: pindah 1 unit sekutu ke jalur sebelah + Perisai
      let t=ownUnit(); if(t==='immune') return {ok:false,why:'target harus unitmu'};
      if(!t) t=units(state,side).slice().sort((a,b)=>effAtk(state,b)-effAtk(state,a))[0]||null;
      if(!t){ pay(1); drawCard(state,side); break; } // tanpa unit: tarik 1 (fallback)
      let dest=null;
      if(target.lane!=null&&target.lane!==t.lane){
        const slot=target.slot!=null&&!state.board[target.lane][side][target.slot]?target.slot
          :(freeSlots(state,side,target.lane)[0]||{}).slot;
        if(slot!=null) dest={lane:target.lane,slot};
      }
      if(!dest) for(const l of [t.lane-1,t.lane+1]) if(l>=0&&l<3){
        const f=freeSlots(state,side,l)[0]; if(f){ dest=f; break; } }
      pay(dest?dest.lane:t.lane);
      if(dest){ removeUnit(state,t); t.lane=dest.lane; t.slot=dest.slot;
        state.board[dest.lane][side][dest.slot]=t;
        ev(state,{type:'move',uid:t.uid,slug:t.slug,side,lane:dest.lane,slot:dest.slot}); }
      t.shield=Math.max(t.shield,1);
      ev(state,{type:'buff',uid:t.uid,side,lane:t.lane,slot:t.slot,text:'🛡 Perisai'});
      break; }
    case 'AztecMaya': { // Siklus Kalender: tarik 1; unit sekutu satu jalur +1 ATK ronde ini
      const lane=target.lane!=null?target.lane:densestLane(state,side);
      pay(lane); drawCard(state,side);
      units(state,side).filter(x=>x.lane===lane).forEach(x=>{ x.tempAtk=(x.tempAtk||0)+1;
        ev(state,{type:'buff',uid:x.uid,side,lane:x.lane,slot:x.slot,text:'+1 ATK'}); });
      break; }
    case 'Celtic': { // Kabut Morrigan: musuh satu jalur -1 ATK 1 ronde; jalur kosong: tarik 1
      const lane=target.lane!=null?target.lane:densestLane(state,foe);
      const targets=units(state,foe).filter(x=>x.lane===lane);
      pay(lane);
      if(!targets.length) drawCard(state,side);
      else targets.forEach(t=>{ t.debuff=Math.max(t.debuff,1); t.debuffTurns=Math.max(t.debuffTurns,1);
        ev(state,{type:'debuff',uid:t.uid,side:foe,lane,slot:t.slot,text:'-1 ATK'}); });
      break; }
    case 'Mesopotamian': { // Tablet Takdir: tarik 1 + sembuh kristal terlemah 1
      pay(1); drawCard(state,side);
      healCrystal(state,side,weakestCrystalLane(state,side),1);
      break; }
    case 'Slavic': { // Kapak Perun: 2 damage satu unit musuh; jika selamat, membeku 1 ronde
      const t=foeUnit(false); if(t==='immune') return {ok:false,why:'target kebal'};
      pay(t?t.lane:1);
      if(t){ damageUnit(state,t,2,'hero-perun',{spell:true});
        if(t.hp>0) rootUnit(state,t,1,'hero-perun'); }
      else damageCrystal(state,foe,weakestCrystalLane(state,foe),2,'hero-perun');
      break; }
    case 'Polynesian': { // Arus Tangaroa: geser unit musuh ke jalur sebelah, atau sembuh kristal terlemah 3
      let t=target.uid!=null?unitById(state,target.uid):null;
      if(t&&t.side===side) return {ok:false,why:'target harus unit musuh'};
      if(!t&&target.lane==null) t=units(state,foe).slice()
        .sort((a,b)=>(effAtk(state,b)+b.hp)-(effAtk(state,a)+a.hp))[0]||null;
      let dest=null;
      if(t) for(const l of [t.lane-1,t.lane+1]) if(l>=0&&l<3){
        const f=freeSlots(state,foe,l)[0]; if(f){ dest=f; break; } }
      pay(t?t.lane:1);
      if(t&&dest){ removeUnit(state,t); t.lane=dest.lane; t.slot=dest.slot;
        state.board[dest.lane][foe][dest.slot]=t;
        ev(state,{type:'move',uid:t.uid,slug:t.slug,side:foe,lane:dest.lane,slot:dest.slot}); }
      else healCrystal(state,side,weakestCrystalLane(state,side),3);
      break; }
    default: return {ok:false,why:'kubu tidak dikenal: '+fac};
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
    if((C[u.slug].fx==='firstStrike'||u.slug==='elang-garuda-surya')&&!u.firstAtkUsed){ atk+=1; u.firstAtkUsed=true; }
    const foe=1-u.side, lane=u.lane;
    const foes=units(state,foe).filter(x=>x.lane===lane&&x.hp>0);
    const push=(kind,target,amount)=>hits.push({fromUid:u.uid,fromSlug:u.slug,side:u.side,lane,slot:u.slot,kind,
      targetUid:target?target.uid:null,targetLane:target?target.lane:lane,targetSlot:target?target.slot:null,amount});
    const crystalHit=()=>{ let a=atk; if(C[u.slug].fx==='crystalBonus') a+=2; push('crystal',null,a); };
    const mainTarget=()=>{
      if(isFlying(u)) return foes.find(x=>isFlying(x))||null;
      if(C[u.slug].fx==='huntWeak'||hasKeyword(u.slug,'hunt')) return foes.slice().sort((a,b)=>a.hp-b.hp)[0]||null;
      return foes.find(x=>x.slot===u.slot&&!isFlying(x))||foes.find(x=>!isFlying(x))||null;
    };
    const doAttack=()=>{
      if(C[u.slug].fx==='multi2'||u.slug==='cipactli-kedalaman'){ // Scylla / Gilgamesh / Raja Sungai / Cipactli Kedalaman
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
    if((C[u.slug].fx==='doubleOnce'||C[u.slug].fx==='nezhaWheels'||C[u.slug].fx==='wukongStaff')&&!u.doubleUsed){ u.doubleUsed=true; doAttack(); } // Achilles/Bastet/Arjuna/Cu Chulainn/Maui/Nezha/Wukong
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
          if((C[h.fromSlug].fx==='poison1'||h.fromSlug==='hercules')&&t.poison<3){ t.poison+=1;
            ev(state,{type:'poison',uid:t.uid,side:t.side,lane:t.lane,slot:t.slot,stacks:t.poison}); }
          if(h.lane===0) t.burn+= 1; // jalur Api membakar 1 (balance 2026-12-21: empowered burn 2->1, Olympus 57% vs Sea)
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
            if((C[t.slug].fx==='poison1'||t.slug==='hercules')&&attacker.poison<3) attacker.poison+=1;
            if(t.lane===0) attacker.burn+= 1; }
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
  for(const u of units(state,side)){ u.sick=false; u.tempAtk=0; } // buff "ronde ini" berakhir
  if(artefactFx(state,side)==='artCauldron') // Kuali Dagda: unitmu sembuh 1 tiap giliran
    units(state,side).forEach(u=>healUnit(state,u,1,'kuali-dagda'));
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
  // Phase 1 factions have 8-10 card pools: draft hybrid with their ally
  // faction (balance plan §8) so a 24-card deck is buildable. Greek pools
  // (12-13) stay pure. Ally cards are weighted 0.45 vs primary 1.0.
  const ally=DATA.ALLIES&&DATA.ALLIES[faction];
  const pool=DATA.CARDS.filter(c=>c.faction===faction||(ally&&c.faction===ally));
  const w={Common:10-5*quality,Rare:7,Epic:3+4*quality,Legendary:1+3.5*quality};
  const weight=c=>w[c.rarity]*(c.faction===faction?1:0.45);
  // Composition caps (QA 2026-12-21), on top of the per-slug cap below
  // (Artefact 1 / Legendary 2 / other 3 copies of one slug):
  // ally-faction cards <=8, Artefact <=1 total, Legendary <=4 total, Spell <=4 total.
  // Greedy picks can paint into a corner (23 cards, every cap maxed, nothing
  // eligible — seen in audit for Celtic/Mesopotamian/Polynesian), so a stuck
  // attempt restarts with fresh rng draws; a completable deck always exists
  // for current pools (max feasible 28-34) and stuck attempts are ~0.1%.
  let best=[];
  for(let attempt=0;attempt<100;attempt++){
    const deck=[],counts={},comp={ally:0,artefact:0,legendary:0,spell:0};
    const eligible=c=>{
      const cap=c.type==='Artefact'?1:(c.rarity==='Legendary'?2:3);
      if((counts[c.slug]||0)>=cap) return false;
      if(ally&&c.faction===ally&&comp.ally>=8) return false;
      if(c.type==='Artefact'&&comp.artefact>=1) return false;
      if(c.rarity==='Legendary'&&comp.legendary>=4) return false;
      if(c.type==='Spell'&&comp.spell>=4) return false;
      return true;
    };
    while(deck.length<24){
      const avail=pool.filter(eligible);
      if(!avail.length) break; // cornered: restart attempt
      let tot=0; for(const c of avail) tot+=weight(c);
      let r=rng(state)*tot, pick=avail[avail.length-1];
      for(const c of avail){ r-=weight(c); if(r<=0){ pick=c; break; } }
      counts[pick.slug]=(counts[pick.slug]||0)+1; deck.push(pick.slug);
      if(ally&&pick.faction===ally) comp.ally++;
      if(pick.type==='Artefact') comp.artefact++;
      if(pick.rarity==='Legendary') comp.legendary++;
      if(pick.type==='Spell') comp.spell++;
    }
    if(deck.length===24) return deck;
    if(deck.length>best.length) best=deck;
  }
  return best; // unreachable for current pools; longest cap-legal deck found
}
// ---- legal moves / public view / save-resume -------------------------------
// Every action a side may take right now. AI picks from these; UI can highlight
// from these; sim asserts AI actions are always in this set (no illegal moves).
function legalMoves(state,side){
  const out=[]; if(state.winner!==null||state.turn!==side) return out;
  const s=state.sides[side], foe=1-side;
  s.hand.forEach((slug,i)=>{ const c=C[slug]; if(c.cost>s.energy) return;
    if(c.type==='Fusion') return; // fusion cards in hand (split overflow) are not playable
    if(c.type==='Unit')
      for(const f of freeSlots(state,side)) out.push({kind:'play',handIdx:i,slug,target:f});
    else if(c.type==='Artefact') out.push({kind:'play',handIdx:i,slug,target:{}});
    else if(c.fx==='spellBolt'||c.fx==='freeze1'){
      for(const u of units(state,foe)) if(!spellImmune(state,u))
        out.push({kind:'play',handIdx:i,slug,target:{uid:u.uid}});
      for(let l=0;l<3;l++) out.push({kind:'play',handIdx:i,slug,target:{lane:l}});
    } else if(c.fx==='spellWave'||c.fx==='spellFog'||c.fx==='spellMonsoon')
      for(let l=0;l<3;l++) out.push({kind:'play',handIdx:i,slug,target:{lane:l}});
    else if(c.fx==='spellBifrost'){
      const mine=units(state,side);
      if(!mine.length) out.push({kind:'play',handIdx:i,slug,target:{}});
      for(const u of mine) for(const f of freeSlots(state,side)) if(f.lane!==u.lane)
        out.push({kind:'play',handIdx:i,slug,target:{uid:u.uid,lane:f.lane,slot:f.slot}});
    } else if(c.fx==='spellPeach'){
      const mine=units(state,side);
      if(!mine.length) out.push({kind:'play',handIdx:i,slug,target:{}});
      for(const u of mine) out.push({kind:'play',handIdx:i,slug,target:{uid:u.uid}});
    } else if(c.fx==='poseidonWave') out.push({kind:'play',handIdx:i,slug,target:{}});
  });
  if(s.energy>=1) for(let l=0;l<3;l++){ const m=units(state,side).filter(u=>u.lane===l);
    if(m.length===2){ const result=previewFusion(state,m[0],m[1]);
      if(result) out.push({kind:'fuse',a:m[0].uid,b:m[1].uid,lane:l,result}); } }
  for(const u of units(state,side))
    if(['moveOnce','nezhaWheels','wukongStaff'].includes(C[u.slug].fx)&&!u.moved)
      for(const f of freeSlots(state,side)) if(f.lane!==u.lane)
        out.push({kind:'move',uid:u.uid,lane:f.lane,slot:f.slot});
  if(!s.heroUsed&&s.energy>=2){
    const fac=s.faction;
    if(fac==='Olympus'||fac==='Norse'||fac==='Slavic'){
      out.push({kind:'hero',target:{}});
      for(const u of units(state,foe)) if(!spellImmune(state,u)) out.push({kind:'hero',target:{uid:u.uid}});
    } else if(fac==='Underworld'){ const free=freeSlots(state,side);
      if(free.length) for(const f of free) out.push({kind:'hero',target:f});
      else out.push({kind:'hero',target:{}}); }
    else if(fac==='Chinese'){
      const mine=units(state,side);
      if(!mine.length) out.push({kind:'hero',target:{}});
      for(const u of mine){ out.push({kind:'hero',target:{uid:u.uid}});
        for(const f of freeSlots(state,side)) if(Math.abs(f.lane-u.lane)===1)
          out.push({kind:'hero',target:{uid:u.uid,lane:f.lane,slot:f.slot}}); }
    } else if(fac==='AztecMaya'||fac==='Celtic'){
      for(let l=0;l<3;l++) out.push({kind:'hero',target:{lane:l}});
    } else if(fac==='Polynesian'){
      out.push({kind:'hero',target:{lane:0}}); // heal fallback (no uid)
      for(const u of units(state,foe)) out.push({kind:'hero',target:{uid:u.uid}});
    } else out.push({kind:'hero',target:{}}); // Sea/Egyptian/Japanese/Hindu/Mesopotamian auto-target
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
const ENGINE={createGame,playCard,heroPower,fuse,previewFusion,combinedCost,fusionTierCost,moveUnit,endTurn,surrender,effAtk,units,unitById,
  freeSlots,buildDeck,card,isFlying,spellImmune,rng,drawCard,damageCrystal,
  keywordsOf,hasKeyword,empoweredLane,tickTimer,timeLeft,legalMoves,publicView,serialize,deserialize};
if(typeof module!=='undefined'&&module.exports)module.exports=ENGINE; else (window.AD=window.AD||{}).ENGINE=ENGINE;
})();
