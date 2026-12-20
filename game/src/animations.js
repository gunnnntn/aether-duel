// AETHER DUEL — animations.js (Agent 5). UI-agnostic animation layer.
// Takes THREE scene/camera + model refs supplied by main.js; consumes engine
// event log (state.events entries). No DOM, no game rules, no asset loading.
// Browser: window.AD.ANIM   Node (tests): module.exports (THREE optional there).
//
// INTEGRATION (coordinator):
//   const anim = AD.ANIM.createAnimator({THREE, scene, camera,
//     getModel: uid => modelsByUid[uid],          // -> THREE.Group (unit root)
//     lanePos: (side,lane,slot) => new THREE.Vector3(...), // floor anchor
//     cardMeshFor: slug => meshOrNull,            // flat 2D card for arrival
//     nameplate: (title,sub)=>{},                 // HUD callback (optional)
//     darken: f=>{},                              // 0..1 arena dim (optional)
//     elementColor: slug => 0xffd98a });          // optional
//   each frame: anim.update(dtSeconds);
//   after an engine action: await anim.playEvents(events.splice(0));
//   idle: anim.setIdle(uid, group, {flying}) / anim.clearIdle(uid)
(function () {
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const EASE={
  linear:t=>t, outCubic:t=>1-Math.pow(1-t,3), inCubic:t=>t*t*t,
  inOut:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,
  outBack:t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);},
  outElastic:t=>t===0?0:t===1?1:Math.pow(2,-10*t)*Math.sin((t*10-.75)*(2*Math.PI/3))+1,
  outBounce:t=>{const n=7.5625,d=2.75;
    if(t<1/d)return n*t*t; if(t<2/d)return n*(t-=1.5/d)*t+.75;
    if(t<2.5/d)return n*(t-=2.25/d)*t+.9375; return n*(t-=2.625/d)*t+.984375;}
};

// ---- tween/timeline core -------------------------------------------------
function createAnimator(ctx){
  ctx=ctx||{}; const THREE=ctx.THREE||(typeof window!=='undefined'?window.THREE:null);
  const scene=ctx.scene||null, camera=ctx.camera||null;
  const tweens=new Set(), idles=new Map(); let shakeAmt=0, camBase=null, time=0;
  const V=(x,y,z)=>THREE?new THREE.Vector3(x,y,z):{x,y,z};

  function tween(dur,onUpdate,opts){
    opts=opts||{}; const ease=EASE[opts.ease]||EASE.outCubic;
    return new Promise(res=>{const tw={t:-(opts.delay||0),dur:Math.max(.001,dur),
      step(dt){this.t+=dt; if(this.t<0)return false;
        const k=clamp(this.t/this.dur,0,1); onUpdate(ease(k),k);
        if(k>=1){res();return true;} return false;}}; tweens.add(tw);});
  }
  const wait=s=>tween(s,()=>{},{ease:'linear'});
  // timeline: steps = [[atSeconds, fnReturningPromise],...] run overlapped
  function timeline(steps){return Promise.all(steps.map(([at,fn])=>wait(at).then(fn)));}
  const seq=fns=>fns.reduce((p,f)=>p.then(f),Promise.resolve());

  function update(dt){
    time+=dt; dt=Math.min(dt,.05);
    for(const tw of[...tweens]) if(tw.step(dt)) tweens.delete(tw);
    for(const[idle]of idles){const g=idle.group; if(!g||!g.position)continue;
      const t=time*idle.speed+idle.phase;
      g.position.y=idle.baseY+Math.sin(t)*(idle.flying?.16:.045);
      if(g.rotation){g.rotation.y=idle.baseRotY+Math.sin(t*.6)*.05;
        if(idle.flying)g.rotation.z=Math.sin(t*.8)*.04;}
      const s=1+Math.sin(t*1.4)*.012; if(g.scale&&idle.baseScale)g.scale.setScalar(idle.baseScale*s);}
    if(camera&&shakeAmt>.0005){ if(!camBase&&camera.position)camBase=camera.position.clone();
      if(camBase){camera.position.x=camBase.x+(Math.random()-.5)*shakeAmt;
        camera.position.y=camBase.y+(Math.random()-.5)*shakeAmt*.7;}
      shakeAmt*=Math.pow(.0018,dt); if(shakeAmt<=.0005&&camBase)camera.position.copy(camBase);}
  }
  const shake=(amt=.35)=>{shakeAmt=Math.max(shakeAmt,amt);};
  function zoomTo(scale,dur){ // dolly camera toward its look target factor
    if(!camera||!camera.position)return wait(dur||.6);
    if(!camBase)camBase=camera.position.clone();
    const from=camera.position.clone(), to=camBase.clone().multiplyScalar(scale);
    return tween(dur||.6,k=>camera.position.lerpVectors(from,to,k),{ease:'inOut'});}
  const zoomReset=(dur=.7)=>zoomTo(1,dur);

  // ---- fx primitives (all guarded: missing THREE/scene => timed no-op) ----
  function ring(pos,color,maxR=.9,dur=.55){
    if(!THREE||!scene)return wait(dur);
    const m=new THREE.Mesh(new THREE.RingGeometry(.82,1,48),
      new THREE.MeshBasicMaterial({color,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));
    m.rotation.x=-Math.PI/2;m.position.copy(pos);m.position.y+=.04;scene.add(m);
    return tween(dur,k=>{m.scale.setScalar(.2+maxR*k);m.material.opacity=.9*(1-k);})
      .then(()=>{scene.remove(m);m.geometry.dispose();m.material.dispose();});}
  function burst(pos,color,n=26,speed=2.4,dur=.7,up=1.6){
    if(!THREE||!scene)return wait(dur);
    const g=new THREE.BufferGeometry(),p=new Float32Array(n*3),vel=[];
    for(let i=0;i<n;i++){p.set([pos.x,pos.y+.4,pos.z],i*3);
      const a=Math.random()*Math.PI*2,r=speed*(.35+Math.random()*.75);
      vel.push([Math.cos(a)*r,up*(.4+Math.random()),Math.sin(a)*r]);}
    g.setAttribute('position',new THREE.BufferAttribute(p,3));
    const pts=new THREE.Points(g,new THREE.PointsMaterial({color,size:.14,transparent:true,opacity:1,depthWrite:false}));
    scene.add(pts); let last=0;
    return tween(dur,(k,raw)=>{const dt=(raw-last)*dur;last=raw;
      for(let i=0;i<n;i++){vel[i][1]-=4.5*dt;
        p[i*3]+=vel[i][0]*dt;p[i*3+1]=Math.max(.05,p[i*3+1]+vel[i][1]*dt);p[i*3+2]+=vel[i][2]*dt;}
      g.attributes.position.needsUpdate=true;pts.material.opacity=1-k;},{ease:'linear'})
      .then(()=>{scene.remove(pts);g.dispose();pts.material.dispose();});}
  function strike(pos,color,dur=.5){ // element bolt: jagged line sky->floor + flash
    if(!THREE||!scene)return wait(dur);
    const pts=[];let x=pos.x,z=pos.z;
    for(let i=0;i<=7;i++){pts.push(new THREE.Vector3(x,9-(9-pos.y)*i/7,z));
      x+=(Math.random()-.5)*.7;z+=(Math.random()-.5)*.7;}
    pts[7].set(pos.x,pos.y,pos.z);
    const geo=new THREE.BufferGeometry().setFromPoints(pts);
    const line=new THREE.Line(geo,new THREE.LineBasicMaterial({color,transparent:true,opacity:1}));
    const light=new THREE.PointLight(color,60,18,2);light.position.set(pos.x,pos.y+2.4,pos.z);
    scene.add(line);scene.add(light);
    return tween(dur,k=>{const f=(Math.random()<.35?.25:1)*(1-k);
        line.material.opacity=f;light.intensity=60*f;},{ease:'linear'})
      .then(()=>{scene.remove(line);scene.remove(light);geo.dispose();line.material.dispose();});}
  function column(pos,color,dur=.8){ // rising light pillar the form emerges in
    if(!THREE||!scene)return wait(dur);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(.85,1.15,6.5,24,1,true),
      new THREE.MeshBasicMaterial({color,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));
    m.position.set(pos.x,pos.y+3.2,pos.z);scene.add(m);
    return tween(dur,k=>{m.material.opacity=.34*Math.sin(Math.PI*Math.min(1,k*1.15));
        m.rotation.y+=.06;m.scale.x=m.scale.z=.7+.5*k;},{ease:'linear'})
      .then(()=>{scene.remove(m);m.geometry.dispose();m.material.dispose();});}
  function flashModel(group,color=0xffffff,dur=.28){
    if(!group||!group.traverse)return wait(dur); const mats=[];
    group.traverse(o=>{if(o.material&&o.material.emissive){o.material=o.material.clone();
      mats.push([o.material,o.material.emissive.getHex(),o.material.emissiveIntensity]);}});
    return tween(dur,k=>{const f=Math.sin(Math.PI*k);
      for(const[m,,ei]of mats){m.emissive.setHex(color);m.emissiveIntensity=ei+f*1.6;}})
      .then(()=>{for(const[m,hex,ei]of mats){m.emissive.setHex(hex);m.emissiveIntensity=ei;}});}

  const modelOf=uid=>ctx.getModel?ctx.getModel(uid):null;
  const posOf=(side,lane,slot)=>ctx.lanePos?ctx.lanePos(side,lane,slot):V((lane-1)*4,0,side? -4:4);
  const colorOf=slug=>(ctx.elementColor&&ctx.elementColor(slug))||0xffd98a;

  // ---- choreography -------------------------------------------------------
  // Normal summon: quick emergence — form rises/scales out of a floor ring.
  async function summon(ev,group){
    group=group||modelOf(ev.uid); const pos=posOf(ev.side,ev.lane,ev.slot), col=colorOf(ev.slug);
    if(group){group.visible=true;
      if(group.position)group.position.set(pos.x,pos.y-1.4,pos.z);
      const s=group.scale?group.scale.x:1; if(group.scale)group.scale.setScalar(s*.25);
      await Promise.all([ring(pos,col,.95,.5),burst(pos,col,18,1.8,.55),
        tween(.55,k=>{if(group.position)group.position.y=lerp(pos.y-1.4,pos.y,EASE.outBack(k));
          if(group.scale)group.scale.setScalar(s*lerp(.25,1,EASE.outBack(k)));})]);
      if(group.position)group.position.y=pos.y; if(group.scale)group.scale.setScalar(s);}
    else await ring(pos,col,.95,.5);
    setIdle(ev.uid,group,{flying:!!ev.flying});}

  // Legendary / fusion arrival (the Gun-approved sequence): flat card rises
  // and spins centre-stage, arena darkens, element strike hits the lane,
  // camera pushes in + shakes, the FULL 3D form emerges from the light and
  // lands alive on the floor, nameplate shows. Never a flat artwork plane.
  async function legendaryArrival(ev,group,opts){
    opts=opts||{}; group=group||modelOf(ev.uid);
    const pos=posOf(ev.side,ev.lane,ev.slot), col=colorOf(ev.slug);
    const card=opts.card||(ctx.cardMeshFor?ctx.cardMeshFor(ev.slug):null);
    const name=opts.name||ev.name||ev.slug, sub=opts.sub||ev.sub||'LEGENDARY';
    if(group)group.visible=false;
    if(ctx.darken)await tween(.5,k=>ctx.darken(k*.62));
    if(card){card.visible=true; const home=card.position?card.position.clone():null;
      const hs=card.scale?card.scale.x:1;
      await tween(.85,k=>{const e=EASE.outCubic(k);
        if(card.position)card.position.set(lerp(home?home.x:0,pos.x,e),
          lerp(home?home.y:1,pos.y+2.6,e)+Math.sin(k*Math.PI)*.5,lerp(home?home.z:6,pos.z,e));
        if(card.rotation)card.rotation.y=k*Math.PI*4;             // two full spins
        if(card.scale)card.scale.setScalar(hs*lerp(1,1.5,e));});
      await Promise.all([strike(pos,col,.55),shake(.32),zoomTo(.82,.55)]);
      card.visible=false; if(card.rotation)card.rotation.y=0;
      if(home&&card.position)card.position.copy(home); if(card.scale)card.scale.setScalar(hs);
    } else { await Promise.all([strike(pos,col,.55),shake(.32),zoomTo(.82,.55)]); }
    if(ctx.nameplate)ctx.nameplate(name,sub);
    if(group){group.visible=true; const s=group.scale?group.scale.x:1;
      if(group.position)group.position.set(pos.x,pos.y+2.5,pos.z);
      if(group.scale)group.scale.setScalar(s*.3);
      await Promise.all([column(pos,col,1.05),ring(pos,col,1.5,.9),
        tween(1.0,k=>{const e=EASE.outCubic(k);
          if(group.position)group.position.y=lerp(pos.y+2.5,pos.y,Math.pow(e,1.6));
          if(group.scale)group.scale.setScalar(s*lerp(.3,1,EASE.outBack(Math.min(1,k*1.12))));
          if(group.rotation)group.rotation.y=(1-e)*Math.PI*2;})]);
      if(group.position)group.position.y=pos.y; if(group.scale)group.scale.setScalar(s);
      if(group.rotation)group.rotation.y=0;
      shake(.45); // landing thud
      await Promise.all([ring(pos,col,1.9,.6),burst(pos,col,34,3,.75),flashModel(group,col,.4)]);
    } else await burst(pos,col,34,3,.75);
    if(ctx.darken)tween(.8,k=>ctx.darken(.62*(1-k)));
    zoomReset(.9); setIdle(ev.uid,group,{flying:!!ev.flying});}

  // Fusion: both parts spin into each other, aether burst, result arrives.
  async function fusionMerge(ev,groupA,groupB,resultGroup){
    const pos=posOf(ev.side,ev.lane,ev.slot), col=0xc084fc;
    const parts=[groupA,groupB].filter(Boolean);
    const homes=parts.map(g=>g.position?g.position.clone():null);
    await tween(.8,k=>{parts.forEach((g,i)=>{if(!g.position||!homes[i])return;
        const a=k*Math.PI*3+i*Math.PI, r=lerp(1.6,.12,k);
        g.position.set(pos.x+Math.cos(a)*r,pos.y+.4+Math.sin(k*Math.PI)*1.3,pos.z+Math.sin(a)*r);
        if(g.rotation)g.rotation.y+=.35;});},{ease:'inOut'});
    parts.forEach(g=>g.visible=false); shake(.4);
    await Promise.all([burst(pos,col,48,3.6,.9,2.4),ring(pos,col,2.1,.8),strike(pos,col,.5)]);
    await legendaryArrival({...ev,sub:'FUSION LEGENDARIS'},resultGroup,{name:ev.name});}

  async function attack(ev,group,targetPos){
    group=group||modelOf(ev.uid); if(!group||!group.position)return wait(.45);
    const home=group.position.clone();
    const tp=targetPos||posOf(1-ev.side,ev.targetLane!=null?ev.targetLane:ev.lane,
                               ev.targetSlot!=null?ev.targetSlot:ev.slot);
    const dir=V(tp.x-home.x,0,tp.z-home.z), len=Math.hypot(dir.x,dir.z)||1;
    const lunge=V(home.x+dir.x/len*Math.min(1.5,len*.55),home.y+.35,home.z+dir.z/len*Math.min(1.5,len*.55));
    if(ev.ranged){ // projectile orb instead of lunge
      if(THREE&&scene){const orb=new THREE.Mesh(new THREE.SphereGeometry(.17,16,12),
          new THREE.MeshBasicMaterial({color:colorOf(ev.slug)}));
        orb.position.set(home.x,home.y+1.4,home.z);scene.add(orb);
        await tween(.42,k=>orb.position.set(lerp(home.x,tp.x,k),
          lerp(home.y+1.4,tp.y+1.1,k)+Math.sin(k*Math.PI)*.7,lerp(home.z,tp.z,k)),{ease:'inCubic'});
        scene.remove(orb);orb.geometry.dispose();orb.material.dispose();
        await burst(tp,colorOf(ev.slug),20,2.2,.5);}
      else await wait(.45);
      return;}
    await tween(.22,k=>group.position.lerpVectors(home,lunge,EASE.inCubic(k)),{ease:'linear'});
    shake(.16); await burst(tp,colorOf(ev.slug),16,2,.45);
    await tween(.34,k=>group.position.lerpVectors(lunge,home,EASE.outBack(k)),{ease:'linear'});
    group.position.copy(home);}

  async function hit(ev,group){
    group=group||modelOf(ev.uid); const pos=posOf(ev.side,ev.lane,ev.slot);
    const jobs=[flashModel(group,0xff5544,.3),burst(pos,0xff8855,14,1.7,.45)];
    if(group&&group.position){const home=group.position.clone();
      const back=ev.side? -1:1; // knocked away from attacker side
      jobs.push(tween(.32,k=>{group.position.z=home.z+back*Math.sin(Math.PI*k)*.38;
        group.position.y=home.y+Math.sin(Math.PI*k)*.12;},{ease:'linear'})
        .then(()=>group.position.copy(home)));}
    shake(.13); await Promise.all(jobs);}

  async function death(ev,group){
    group=group||modelOf(ev.uid); clearIdle(ev.uid);
    const pos=posOf(ev.side,ev.lane,ev.slot);
    if(group){const s=group.scale?group.scale.x:1;
      await Promise.all([burst(pos,0xbfa8ff,30,2.2,.8,2.2),ring(pos,0x8a7ab8,1.2,.7),
        flashModel(group,0xaa88ff,.5),
        tween(.65,k=>{if(group.scale)group.scale.setScalar(s*(1-k*.92));
          if(group.position)group.position.y=pos.y-k*.5;
          if(group.rotation)group.rotation.y+=.12;})]);
      group.visible=false; if(group.scale)group.scale.setScalar(s);}
    else await burst(pos,0xbfa8ff,24,2,.7);}

  async function spellFx(ev){const pos=posOf(ev.side,ev.lane,0);
    await Promise.all([strike(pos,colorOf(ev.slug),.5),ring(pos,colorOf(ev.slug),1.6,.7),
      burst(pos,colorOf(ev.slug),26,2.6,.7)]); shake(.2);}
  async function crystalHit(ev){const pos=posOf(ev.side,ev.lane,0);
    shake(.3); await Promise.all([burst(pos,0xffcc66,30,2.8,.7),ring(pos,0xffcc66,1.7,.7),
      flashModel(modelOf('crystal:'+ev.side+':'+ev.lane),0xffaa33,.4)]);}

  // ---- idle hooks ---------------------------------------------------------
  function setIdle(uid,group,opts){ if(!group||uid==null)return;
    idles.set(uid,{group,flying:!!(opts&&opts.flying),
      baseY:group.position?group.position.y:0,
      baseRotY:group.rotation?group.rotation.y:0,
      baseScale:group.scale?group.scale.x:1,
      phase:Math.random()*Math.PI*2,speed:1.5+Math.random()*.7});}
  function clearIdle(uid){idles.delete(uid);}

  // ---- engine event-log playback ------------------------------------------
  // Legendary/fusion summons get the full arrival; others the quick emergence.
  const isLegendary=ev=>ev.fusion||/legendary/i.test(ev.rarity||'');
  async function playEvent(ev){
    switch(ev.type){
      case 'summon': return isLegendary(ev)?legendaryArrival(ev):summon(ev);
      case 'fusionStart': return fusionMerge(ev,modelOf(ev.uidA),modelOf(ev.uidB),modelOf(ev.uid));
      case 'attack': return attack(ev);
      case 'damage': return ev.amount>0?hit(ev):wait(.12);
      case 'death': return death(ev);
      case 'spell': case 'hero': return spellFx(ev);
      case 'crystalDamage': case 'lifeDamage': return crystalHit(ev);
      case 'healUnit': case 'healCrystal': case 'healLife': case 'revive': {
        const p=posOf(ev.side,ev.lane||0,ev.slot||0);
        return Promise.all([ring(p,0x7dffb0,1.1,.6),burst(p,0x7dffb0,16,1.4,.6,2.2)]);}
      case 'freeze': case 'root': case 'debuff': case 'buff': case 'shieldBlock':
      case 'immune': case 'lastStand': case 'split': case 'pull': case 'move': {
        const p=posOf(ev.side,ev.lane||0,ev.slot||0);
        return Promise.all([ring(p,colorOf(ev.slug),.9,.45),
          flashModel(modelOf(ev.uid),colorOf(ev.slug),.35)]);}
      default: return wait(.05); // draw/turnStart/combat*/win: HUD-only
    }}
  async function playEvents(events){ // sequential: log order = visual order
    for(const ev of events||[]) await playEvent(ev);}

  return {update,tween,wait,timeline,seq,shake,zoomTo,zoomReset,
    ring,burst,strike,column,flashModel,
    summon,legendaryArrival,fusionMerge,attack,hit,death,spellFx,crystalHit,
    setIdle,clearIdle,playEvent,playEvents,EASE,
    get busy(){return tweens.size>0;}};
}
const ANIM={createAnimator,EASE};
if(typeof module!=='undefined'&&module.exports)module.exports=ANIM;
else (window.AD=window.AD||{}).ANIM=ANIM;
})();
