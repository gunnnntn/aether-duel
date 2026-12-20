// Aether Duel — AI opponents. Personalities: aggressive / defensive / fusion-focused
// (alias fusion) / trickster (alias control in older data: holds removal, snipes
// fusions & legendaries, splits enemy fusions first). Difficulty tiers easy/normal/
// hard/boss set quality+mistake rate; profile.quality 0..1 overrides.
// NO CHEATING: decide() runs on engine.publicView(state,side) — enemy hand and deck
// order are masked out; only public board/crystals/energy + own hand are read.
// Every returned action is drawn from / validated against engine.legalMoves.
(function(){
const DATA = (typeof module!=='undefined'&&module.exports) ? require('./data.js') : window.AD.DATA;
const E = (typeof module!=='undefined'&&module.exports) ? require('./engine.js') : window.AD.ENGINE;
const C=DATA.bySlug;
const DIFFICULTY={ easy:{quality:0.1,deckQuality:0.1,mistakeMul:1.9,label:'Mudah'},
  normal:{quality:0.45,deckQuality:0.45,mistakeMul:1.0,label:'Normal'},
  hard:{quality:0.75,deckQuality:0.85,mistakeMul:0.4,label:'Sulit'},
  boss:{quality:1.0,deckQuality:1.3,mistakeMul:0.1,label:'Boss'} };
function normProfile(profile){
  profile=profile||{};
  let pers=profile.personality||'aggressive';
  if(pers==='fusion-focused') pers='fusion';
  if(pers==='control') pers='trickster';
  const tier=DIFFICULTY[profile.difficulty]||null;
  const quality=profile.quality!=null?profile.quality:(tier?tier.quality:0.6);
  return {personality:pers,quality,mistakeMul:tier?tier.mistakeMul:1,
    deckQuality:profile.deckQuality!=null?profile.deckQuality:(tier?tier.deckQuality:quality)};
}
function laneThreat(state,side,lane){ return E.units(state,1-side).filter(u=>u.lane===lane).reduce((a,u)=>a+E.effAtk(state,u),0); }
function laneMine(state,side,lane){ return E.units(state,side).filter(u=>u.lane===lane); }
function laneScore(state,side,lane,pers){
  const foe=1-side, s=state.sides[side];
  const enemyCrystal=state.sides[foe].crystals[lane];
  const threat=laneThreat(state,side,lane), mine=laneMine(state,side,lane).length;
  const foeCount=E.units(state,foe).filter(u=>u.lane===lane).length;
  let sc=0;
  if(enemyCrystal<=0) sc+=6;                       // open lane -> hit life
  sc += (30-Math.max(0,enemyCrystal))*0.12;        // focus wounded crystal
  if(foeCount===0) sc+=3;                          // unblocked damage
  if(pers==='aggressive'){ sc += (30-Math.max(0,enemyCrystal))*0.25 + (foeCount===0?3:0); }
  if(pers==='defensive'){ sc += threat*0.9 - mine*2 + (s.crystals[lane]<=12?4:0); }
  if(pers==='trickster'){ const foes=E.units(state,foe).filter(u=>u.lane===lane);
    sc += threat*0.5 + foeCount*1.2 + (foes.some(u=>u.fusionOf)?6:0)
        + foes.reduce((a,u)=>Math.max(a,E.effAtk(state,u)),0)*0.4; } // hunt the big one
  if(pers==='fusion'){ sc += mine===1?7:0; }       // stack a lane to fuse
  if(lane===2) sc+=0.6;                            // Badai +1 ATK
  return sc;
}
function bestSlot(state,side,pers,slug){
  const free=E.freeSlots(state,side); if(!free.length) return null;
  let best=null,bestSc=-1e9;
  for(const f of free){
    let sc=laneScore(state,side,f.lane,pers);
    const c=C[slug];
    if(c.fx==='esBonus'&&f.lane===1) sc+=2;
    if((c.fx==='zeusLane'||c.fx==='freezeLane'||c.fx==='nagaBlast') )
      sc+=E.units(state,1-side).filter(u=>u.lane===f.lane).length*3;
    if(c.fx==='healCrystal') sc+=(30-state.sides[side].crystals[f.lane])*0.2;
    if(sc>bestSc){bestSc=sc;best=f;}
  }
  return best;
}
function spellTarget(state,side,slug,pers){
  const foe=1-side,c=C[slug];
  if(c.fx==='spellBolt'){
    const cand=E.units(state,foe).filter(u=>!E.spellImmune(state,u));
    if(!cand.length) return {lane:[0,1,2].sort((a,b)=>state.sides[foe].crystals[a]-state.sides[foe].crystals[b])[0]};
    const killable=cand.filter(u=>u.hp<=3).sort((a,b)=>E.effAtk(state,b)-E.effAtk(state,a))[0];
    const prio=u=>(E.effAtk(state,u)+u.hp)+(pers==='trickster'&&u.fusionOf?8:0)
      +(pers==='trickster'&&C[u.slug].rarity==='Legendary'?5:0);
    const t=killable||cand.sort((a,b)=>prio(b)-prio(a))[0];
    return {uid:t.uid};
  }
  if(c.fx==='spellWave'||c.fx==='spellFog'){
    let best=0,bestSc=-1;
    for(let l=0;l<3;l++){
      const us=E.units(state,foe).filter(u=>u.lane===l);
      let sc=us.reduce((a,u)=>a+Math.min(2,u.hp)+E.effAtk(state,u)*0.4,0);
      if(c.fx==='spellFog'&&us.some(u=>u.fusionOf)) sc+=20; // split the fusion!
      if(sc>bestSc){bestSc=sc;best=l;}
    }
    return {lane:best,score:bestSc};
  }
  return {};
}
function decide(state,side,profile){
  const prof=normProfile(profile), pers=prof.personality, q=prof.quality;
  const s=state.sides[side];
  if(state.winner!==null) return {kind:'end'};
  const mistake=E.rng(state) < (1-q)*0.40*prof.mistakeMul;
  if(q>=0.9&&!mistake){ const la=lookahead(state,side); if(la) return la; }
  // 1) Fusion?
  if(s.energy>=1){
    for(let l=0;l<3;l++){
      const mine=laneMine(state,side,l);
      if(mine.length===2){
        const slug=E.previewFusion(state,mine[0],mine[1]);
        const gain=(C[slug].atk+C[slug].hp*0.8) - mine.reduce((a,u)=>a+E.effAtk(state,u)+u.hp*0.8,0);
        const weak=mine.some(u=>u.hp<=2);
        const want = pers==='fusion' ? (gain>-4||weak)
          : pers==='trickster' ? gain>3||(weak&&gain>0)   // trickster keeps bodies, fuses late
          : (weak&&gain>-2)||gain>1.5;
        if(want&&!mistake) return {kind:'fuse',a:mine[0].uid,b:mine[1].uid};
      }
    }
  }
  // 2) Play a card: score hand options
  const options=[];
  s.hand.forEach((slug,i)=>{
    const c=C[slug]; if(c.cost>s.energy) return;
    if(c.type==='Unit'){ const slot=bestSlot(state,side,pers,slug); if(!slot) return;
      let sc=c.atk+c.hp*0.8 + laneScore(state,side,slot.lane,pers)*0.4 - c.cost*0.3;
      if(pers==='fusion'&&laneMine(state,side,slot.lane).length===1) sc+=4;
      options.push({kind:'play',handIdx:i,target:slot,score:sc,slug});
    } else if(c.type==='Artefact'){
      if(s.artefact===slug) return;
      options.push({kind:'play',handIdx:i,target:{},score:5+ (pers==='trickster'?3:0),slug});
    } else { // spell
      const t=spellTarget(state,side,slug,pers);
      let sc=2;
      if(c.fx==='spellBolt'){ const u=t.uid!=null?E.unitById(state,t.uid):null;
        sc=u?(u.hp<=3?9:4):1.5;
        if(pers==='trickster'){ sc+=2;
          if(u&&(u.fusionOf||C[u.slug].rarity==='Legendary')) sc+=4;      // snipe the arrival
          else if(u&&u.hp>3&&s.energy<4) sc-=2; } }                     // else hold the bolt briefly
      if(c.fx==='spellWave') sc=(t.score||0)*1.2;
      if(c.fx==='spellFog') sc=(t.score||0)*1.1;
      if(sc<3&&pers==='trickster'&&s.energy<6) return; // hold removal
      options.push({kind:'play',handIdx:i,target:t.uid!=null?{uid:t.uid}:{lane:t.lane},score:sc,slug});
    }
  });
  options.sort((a,b)=>b.score-a.score);
  if(options.length){
    if(mistake&&options.length>1) return options[Math.floor(E.rng(state)*options.length)];
    // low-quality AI sometimes stops early with energy unspent
    if(E.rng(state)<(1-q)*0.18 && s.energy<=3) return {kind:'end'};
    return options[0];
  }
  // 3) Hero power
  if(!s.heroUsed&&s.energy>=2){
    const foe=1-side;
    if(s.faction==='Olympus'){
      const cand=E.units(state,foe).filter(u=>!E.spellImmune(state,u)).sort((a,b)=>E.effAtk(state,b)-E.effAtk(state,a))[0];
      if(cand&&(cand.hp<=3||s.energy>=4||pers==='aggressive')) return {kind:'hero',target:{uid:cand.uid}};
      if(!cand&&pers==='aggressive') return {kind:'hero',target:{}};
    } else if(s.faction==='Sea'){
      if(E.units(state,foe).length>=2||Math.min(...s.crystals.filter(h=>h>0).concat([30]))<=24) return {kind:'hero',target:{}};
    } else {
      const free=E.freeSlots(state,side);
      if(free.length){ const slot=bestSlot(state,side,pers,'roh-pengembara'); return {kind:'hero',target:slot}; }
      return {kind:'hero',target:{}};
    }
  }
  return {kind:'end'};
}
// 1-ply lookahead (boss tier): clone the public view, apply each legal action,
// score the resulting position. Still no hidden information — clones the view.
function positionScore(state,side){
  const foe=1-side, me=state.sides[side], en=state.sides[foe];
  if(state.winner===side) return 1000; if(state.winner===foe) return -1000;
  const cry=s=>s.crystals.reduce((a,h)=>a+Math.max(0,h),0);
  const board=sd=>E.units(state,sd).reduce((a,u)=>a+E.effAtk(state,u)+u.hp*0.7+(u.fusionOf?2:0),0);
  const handN=s=>s.handCount!=null?s.handCount:s.hand.length;
  return (cry(me)-cry(en))*0.35+(me.life-en.life)*1.1+board(side)-board(foe)
    +(handN(me)-handN(en))*0.4+me.energy*0.15;
}
function lookahead(state,side){
  let best=null,bestScore=-1e9;
  const base=positionScore(state,side);
  for(const m of E.legalMoves(state,side)){
    if(m.kind==='end') continue;
    const clone=JSON.parse(JSON.stringify(state)); clone.events=[];
    const r=apply(clone,side,m); if(!r.ok) continue;
    const sc=positionScore(clone,side);
    if(sc>bestScore){ bestScore=sc; best=m; }
  }
  return best&&bestScore>base+0.4?best:null;
}
function apply(state,side,action){
  if(action.kind==='play') return E.playCard(state,side,action.handIdx,action.target);
  if(action.kind==='hero') return E.heroPower(state,side,action.target);
  if(action.kind==='fuse') return E.fuse(state,side,action.a,action.b);
  if(action.kind==='move') return E.moveUnit(state,side,action.uid,action.lane,action.slot);
  return {ok:true};
}
// Is this action in engine.legalMoves? (sim asserts this for every AI action)
function isLegal(state,side,a){
  return E.legalMoves(state,side).some(m=>{
    if(m.kind!==a.kind) return false;
    if(a.kind==='end') return true;
    if(a.kind==='play') return m.handIdx===a.handIdx
      && m.target.lane===(a.target||{}).lane && m.target.slot===(a.target||{}).slot
      && m.target.uid===(a.target||{}).uid;
    if(a.kind==='fuse') return (m.a===a.a&&m.b===a.b)||(m.a===a.b&&m.b===a.a);
    if(a.kind==='move') return m.uid===a.uid&&m.lane===a.lane&&m.slot===a.slot;
    if(a.kind==='hero') return m.target.lane===(a.target||{}).lane
      && m.target.slot===(a.target||{}).slot && m.target.uid===(a.target||{}).uid;
    return false;
  });
}
// One AI decision on the masked public view (no cheating), rng synced back.
function decideFair(state,side,profile){
  const view=E.publicView(state,side);
  const a=decide(view,side,profile);
  state.rngState=view.rngState;
  return a;
}
// Full AI turn for sim (no pacing). Returns number of actions.
// opts.onAction(action, legal) — sim hook for legality auditing.
function takeTurn(state,side,profile,opts){
  let n=0;
  while(state.winner===null&&n++<20){
    const a=decideFair(state,side,profile);
    if(opts&&opts.onAction) opts.onAction(a,isLegal(state,side,a));
    if(a.kind==='end') break;
    const r=apply(state,side,a);
    if(!r.ok) break;
  }
  if(state.winner===null) E.endTurn(state);
  return n;
}
const AI={decide,decideFair,apply,takeTurn,laneScore,isLegal,normProfile,DIFFICULTY,lookahead,positionScore,
  PERSONALITIES:['aggressive','defensive','fusion-focused','trickster']};
if(typeof module!=='undefined'&&module.exports)module.exports=AI; else (window.AD=window.AD||{}).AI=AI;
})();
