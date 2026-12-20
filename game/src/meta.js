// Aether Duel — meta systems (pure logic, UI-agnostic, Node-testable).
// Draft (pick faction, then 24x pick-1-of-3), opponent ladder, collection earned
// by wins (NO gacha: deterministic reward order, legendary guaranteed every 5th
// win), arena unlocks, 1-minute tutorial script, versioned autosave schema.
// Storage is injected: pass localStorage in browser, META.memoryStorage() in Node.
(function(){
const DATA = (typeof module!=='undefined'&&module.exports) ? require('./data.js') : window.AD.DATA;
const E = (typeof module!=='undefined'&&module.exports) ? require('./engine.js') : window.AD.ENGINE;
const C=DATA.bySlug;
const SAVE_KEY='aether-duel-save-v1';
const SCHEMA=1;
const LEGENDARY_EVERY=5; // every 5th win guarantees a legendary (no gacha, ever)

// ---- save schema -----------------------------------------------------------
function newSave(){
  return { version:SCHEMA, createdAt:Date.now(),
    collection:{},                                   // slug -> copies owned
    stats:{games:0,wins:0,losses:0,winStreak:0,bestStreak:0,fusions:0,arrivals:0},
    ladder:{beaten:{},stars:{}},                     // opponentId -> true / 1..3
    arenasUnlocked:['sunset'],
    tutorialDone:false,
    settings:{difficulty:'normal',arena:'sunset',turnTimeLimit:90},
    draft:null, lastGame:null };                     // in-progress draft / engine state
}
function memoryStorage(){ const m={}; return {
  getItem:k=>k in m?m[k]:null, setItem:(k,v)=>{m[k]=String(v);}, removeItem:k=>{delete m[k];} }; }
function autosave(storage,save){ storage.setItem(SAVE_KEY,JSON.stringify(save)); return save; }
function loadSave(storage){
  try{ const raw=storage.getItem(SAVE_KEY); if(!raw) return newSave();
    const s=JSON.parse(raw); if(!s||typeof s!=='object') return newSave();
    const base=newSave(); // forward-compatible merge: unknown/missing fields get defaults
    const merged=Object.assign(base,s);
    merged.stats=Object.assign(newSave().stats,s.stats||{});
    merged.settings=Object.assign(newSave().settings,s.settings||{});
    merged.ladder=Object.assign({beaten:{},stars:{}},s.ladder||{});
    merged.version=SCHEMA; return merged;
  }catch(err){ return newSave(); }
}
// Mid-game resume: store serialized engine state (engine.serialize/deserialize).
function saveGameState(save,state){ save.lastGame=state?E.serialize(state):null; return save; }
function resumeGameState(save){ return save.lastGame?E.deserialize(save.lastGame):null; }

// ---- draft -----------------------------------------------------------------
// startDraft(faction, seed) -> draft; draftPick(draft, offerIdx) -> next draft
// (input not mutated). 24 picks of 1-of-3 from the faction pool, rarity-weighted,
// copy caps artefact 1 / legendary 2 / else 3. draft.done when deck has 24.
function draftRng(d){ d.rngState=(d.rngState+0x6D2B79F5)>>>0; let t=d.rngState;
  t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61);
  return ((t^(t>>>14))>>>0)/4294967296; }
function capOf(slug){ const c=C[slug]; return c.type==='Artefact'?1:(c.rarity==='Legendary'?2:3); }
function makeOffers(d){
  const pool=DATA.CARDS.filter(c=>c.faction===d.faction
    && (d.counts[c.slug]||0)<capOf(c.slug));
  const w={Common:6.75,Rare:7,Epic:5.6,Legendary:3.275}; // ~buildDeck quality 0.65
  const offers=[]; let guard=0;
  while(offers.length<3&&guard++<500){
    let tot=0; for(const c of pool) if(!offers.includes(c.slug)) tot+=w[c.rarity];
    if(tot<=0) break;
    let r=draftRng(d)*tot, pick=null;
    for(const c of pool){ if(offers.includes(c.slug)) continue; r-=w[c.rarity]; if(r<=0){pick=c;break;} }
    if(pick) offers.push(pick.slug);
  }
  return offers;
}
function startDraft(faction,seed){
  const d={faction,seed:(seed||Date.now())>>>0,rngState:(seed||Date.now())>>>0,
    deck:[],counts:{},offers:[],done:false};
  d.offers=makeOffers(d); return d;
}
function draftPick(draft,idx){
  if(draft.done) return draft;
  const slug=draft.offers[idx]; if(!slug) return draft;
  const d=JSON.parse(JSON.stringify(draft));
  d.deck.push(slug); d.counts[slug]=(d.counts[slug]||0)+1;
  if(d.deck.length>=24){ d.done=true; d.offers=[]; }
  else d.offers=makeOffers(d);
  return d;
}
function validateDeck(deck,faction){
  const errors=[]; const counts={};
  if(!Array.isArray(deck)||deck.length!==24) errors.push('deck harus 24 kartu');
  for(const slug of deck||[]){ const c=C[slug];
    if(!c){ errors.push('kartu tidak dikenal: '+slug); continue; }
    if(faction&&c.faction!==faction) errors.push(slug+' bukan kubu '+faction);
    counts[slug]=(counts[slug]||0)+1;
    if(counts[slug]>capOf(slug)) errors.push(slug+' melebihi batas salinan '+capOf(slug));
  }
  return {ok:errors.length===0,errors};
}

// ---- ladder + arenas -------------------------------------------------------
// Opponents unlock sequentially (data.OPPONENTS order); beating one unlocks next.
// Arena unlocks: win vs a faction unlocks its arena; beating boss Kael -> volcano.
function ladderState(save){
  return DATA.OPPONENTS.map((o,i)=>Object.assign({},o,{
    unlocked:i===0||!!save.ladder.beaten[DATA.OPPONENTS[i-1].id],
    beaten:!!save.ladder.beaten[o.id], stars:save.ladder.stars[o.id]||0 }));
}
function nextOpponent(save){ return ladderState(save).find(o=>o.unlocked&&!o.beaten)
  || ladderState(save)[DATA.OPPONENTS.length-1]; }
const ARENA_BY_FACTION={Olympus:'olympus',Sea:'sea',Underworld:'underworld'};

// ---- collection (earned by wins, deterministic, no gacha) ------------------
const COLLECTIBLE=DATA.CARDS.filter(c=>c.type!=='Fusion');
const RARITY_ORDER={Common:0,Rare:1,Epic:2,Legendary:3};
const REWARD_ORDER=COLLECTIBLE.filter(c=>c.rarity!=='Legendary')
  .sort((a,b)=>RARITY_ORDER[a.rarity]-RARITY_ORDER[b.rarity]||a.slug.localeCompare(b.slug))
  .map(c=>c.slug);
const LEGENDARY_ORDER=COLLECTIBLE.filter(c=>c.rarity==='Legendary')
  .sort((a,b)=>a.slug.localeCompare(b.slug)).map(c=>c.slug);
function nextReward(save){
  const wins=save.stats.wins;
  const legendaryTurn=wins>0&&wins%LEGENDARY_EVERY===0;
  const order=legendaryTurn?LEGENDARY_ORDER:REWARD_ORDER;
  const unowned=order.find(slug=>!save.collection[slug]);
  const slug=unowned||order[(wins-1)%order.length]; // album full -> deterministic duplicate
  return {slug,rarity:C[slug].rarity,legendaryGuarantee:legendaryTurn,newCard:!save.collection[slug]};
}
function collectionProgress(save){
  const byRarity={};
  for(const c of COLLECTIBLE){ byRarity[c.rarity]=byRarity[c.rarity]||{owned:0,total:0};
    byRarity[c.rarity].total++; if(save.collection[c.slug]) byRarity[c.rarity].owned++; }
  return {owned:Object.keys(save.collection).filter(s=>C[s]&&C[s].type!=='Fusion').length,
    total:COLLECTIBLE.length,byRarity,
    missing:COLLECTIBLE.filter(c=>!save.collection[c.slug]).map(c=>c.slug)};
}
// Record a finished game. Mutates save; returns what the UI should celebrate.
function recordResult(save,result){
  const out={reward:null,unlockedArena:null,unlockedOpponent:null};
  save.stats.games++;
  if(result.fusions) save.stats.fusions+=result.fusions;
  if(result.arrivals) save.stats.arrivals+=result.arrivals;
  save.lastGame=null;
  if(!result.won){ save.stats.losses++; save.stats.winStreak=0; return out; }
  save.stats.wins++; save.stats.winStreak++;
  save.stats.bestStreak=Math.max(save.stats.bestStreak,save.stats.winStreak);
  out.reward=nextReward(save);
  save.collection[out.reward.slug]=(save.collection[out.reward.slug]||0)+1;
  const opp=DATA.OPPONENTS.find(o=>o.id===result.opponentId);
  if(opp&&!save.ladder.beaten[opp.id]){
    save.ladder.beaten[opp.id]=true;
    const idx=DATA.OPPONENTS.indexOf(opp);
    if(DATA.OPPONENTS[idx+1]) out.unlockedOpponent=DATA.OPPONENTS[idx+1].id;
  }
  if(opp) save.ladder.stars[opp.id]=Math.max(save.ladder.stars[opp.id]||0,result.stars||1);
  const arena=opp&&opp.boss?'volcano':ARENA_BY_FACTION[result.faction||(opp&&opp.faction)];
  if(arena&&!save.arenasUnlocked.includes(arena)){
    save.arenasUnlocked.push(arena); out.unlockedArena=arena; }
  return out;
}

// ---- tutorial (1 minute) ---------------------------------------------------
// Scripted steps; UI shows text/highlight and calls advanceTutorial(t, signal)
// where signal is an engine event type or UI action ('play','fuse','hero','end').
const TUTORIAL=[
 {id:'welcome',seconds:6,highlight:'lanes',trigger:'tap',
  text:'Tiga jalur kristal: Api, Es, Badai. Hancurkan 2 dari 3 kristal lawan untuk menang!'},
 {id:'energy',seconds:6,highlight:'energy',trigger:'tap',
  text:'Energimu mulai 3 dan naik tiap giliran (maks 8). Kartu di tanganmu 5.'},
 {id:'play',seconds:10,highlight:'hand',trigger:'play',
  text:'Pilih kartu unit, lalu ketuk slot kosong di jalur mana pun untuk menurunkannya.'},
 {id:'lanes',seconds:8,highlight:'lanes',trigger:'tap',
  text:'Api membakar, Es membekukan, Badai +1 ATK. Satu jalur diperkuat bergantian tiap ronde!'},
 {id:'combat',seconds:10,highlight:'endTurn',trigger:'end',
  text:'Tekan Selesai Giliran: unitmu menyerang otomatis — unit lawan dulu, kalau kosong kristalnya kena.'},
 {id:'fusion',seconds:10,highlight:'board',trigger:'fuse',
  text:'Dua unit segaris bisa Fusion (+1 energi) jadi makhluk lebih kuat. Hati-hati: Kabut Styx membelah fusion!'},
 {id:'hero',seconds:6,highlight:'hero',trigger:'hero',
  text:'Hero power kubumu: 2 energi, sekali per giliran. Pakai di saat genting.'},
 {id:'laststand',seconds:6,highlight:'crystals',trigger:'tap',
  text:'Kristalmu tinggal ≤8? Last Stand: +1 energi dan tarik 1 kartu, sekali. Ayo duel!'},
];
function createTutorial(){ return {step:0,done:false}; }
function advanceTutorial(t,signal){
  if(t.done) return t;
  const cur=TUTORIAL[t.step];
  if(cur&&(signal===cur.trigger||signal==='skip')){
    t.step++; if(t.step>=TUTORIAL.length) t.done=true;
  }
  return t;
}

const META={SAVE_KEY,SCHEMA,LEGENDARY_EVERY,newSave,memoryStorage,autosave,loadSave,
  saveGameState,resumeGameState,startDraft,draftPick,validateDeck,
  ladderState,nextOpponent,recordResult,nextReward,collectionProgress,
  TUTORIAL,createTutorial,advanceTutorial};
if(typeof module!=='undefined'&&module.exports)module.exports=META; else (window.AD=window.AD||{}).META=META;
})();
