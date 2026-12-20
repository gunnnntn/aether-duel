// Procedural WebAudio: SFX + ambience + adaptive music + character voice blips.
// No audio files, offline. Mute/volume persisted by main.js profile.
(function(){
let ctx=null,muted=false,volume=0.9,master=null,musicGain=null,ambGain=null;
let musicTimer=null,ambNodes=[],intensity=0.3,arenaKind='sunset';
function ac(){ if(!ctx){ try{ ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain(); master.gain.value=muted?0:volume;
    const comp=ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    musicGain=ctx.createGain(); musicGain.gain.value=0.16; musicGain.connect(master);
    ambGain=ctx.createGain(); ambGain.gain.value=0.05; ambGain.connect(master);
  }catch(e){} }
  if(ctx&&ctx.state==='suspended') ctx.resume(); return ctx; }
function out(pan){ if(pan&&ctx.createStereoPanner){ const p=ctx.createStereoPanner();
  p.pan.value=Math.max(-0.8,Math.min(0.8,pan)); p.connect(master); return p; } return master; }
function tone(freq,dur,type,vol,slide,delay,pan,dest){
  if(muted||!ac()) return; const t0=ctx.currentTime+(delay||0);
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type||'sine'; o.frequency.setValueAtTime(freq,t0);
  if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+dur);
  g.gain.setValueAtTime(vol||0.16,t0); g.gain.exponentialRampToValueAtTime(0.001,t0+dur);
  o.connect(g).connect(dest||out(pan)); o.start(t0); o.stop(t0+dur+0.05);
}
function noise(dur,vol,freq,delay,pan){
  if(muted||!ac()) return; const t0=ctx.currentTime+(delay||0);
  const len=Math.floor(ctx.sampleRate*dur), buf=ctx.createBuffer(1,len,ctx.sampleRate);
  const d=buf.getChannelData(0); for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*(1-i/len);
  const src=ctx.createBufferSource(); src.buffer=buf;
  const f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=freq||900;
  const g=ctx.createGain(); g.gain.setValueAtTime(vol||0.2,t0);
  g.gain.exponentialRampToValueAtTime(0.001,t0+dur);
  src.connect(f).connect(g).connect(out(pan)); src.start(t0);
}
// Character voice: short formant blip, consistent pitch/timbre per speaker.
// Muse decides voice types: Zeus deep booming, Poseidon resonant, Hades whisper-low,
// Athena clear alto, Kael sly tenor, Bram gruff, Luma bright, etc. (map by name/faction)
const VOICES={zeus:{f:98,t:'sawtooth'},poseidon:{f:110,t:'triangle'},hades:{f:82,t:'sine'},
  athena:{f:220,t:'triangle'},medusa:{f:196,t:'sine'},phoenix:{f:880,t:'sine'},
  kraken:{f:65,t:'sawtooth'},kael:{f:165,t:'triangle'},bram:{f:123,t:'square'},
  luma:{f:262,t:'triangle'},Olympus:{f:147,t:'triangle'},Sea:{f:131,t:'sine'},
  Underworld:{f:98,t:'sine'}};
function voice(who,syllables,pan){ const v=VOICES[String(who||'').toLowerCase()]||VOICES[who]||{f:160,t:'triangle'};
  const n=syllables||3; for(let i=0;i<n;i++){ const f=v.f*(1+((i*37)%5-2)*0.06);
    tone(f,0.13,v.t,0.10,f*0.92,i*0.14,pan); tone(f*2.7,0.09,'sine',0.035,null,i*0.14,pan); } }
// Adaptive music: slow modal pad arpeggio; intensity raises tempo/brightness.
const SCALE=[220,262,294,330,392,440,523];
function musicStep(){ if(muted||!ctx) return;
  const i=Math.floor(Math.random()*SCALE.length);
  tone(SCALE[i]/2,1.6,'triangle',0.10+intensity*0.06,null,0,0,musicGain);
  if(intensity>0.55&&Math.random()<0.7) tone(SCALE[(i+2)%SCALE.length],0.7,'sine',0.05,null,0.18,0,musicGain);
  if(intensity>0.8) tone(110,0.5,'sine',0.12,55,0,0,musicGain); }
function startMusic(){ if(!ac()||musicTimer) return; musicStep();
  musicTimer=setInterval(musicStep,1400); }
function setIntensity(x){ intensity=Math.max(0,Math.min(1,x));
  if(musicGain) musicGain.gain.value=0.10+intensity*0.14; }
// Ambience per arena: each arena id gets a distinct soundscape — filtered
// noise bed (wind / waves / river / lava / rain / snow hush) + optional low
// drone + sparse gentle events (temple bells, bubbles, soul whispers, lava
// crackle, chimes, birds, drums). Eye/ear-comfort: low gains, slow LFOs,
// no sudden loud events. Mythology ids map to their own recipes; aliases
// (asgard/nil/sakura, aztec/maya...) resolve like arenas.js.
const AMB_ALIAS={asgard:'norse',nil:'egyptian',sakura:'japanese',aztec:'aztec-maya',
  maya:'aztec-maya',aztecmaya:'aztec-maya',egypt:'egyptian',japan:'japanese',
  china:'chinese',india:'hindu'};
const AMBIENCE={
  // bed: [filterType, freq, lfoRate, lfoDepth, gain]; drone: Hz or 0;
  // event: kind; every: [minSec, maxSec] between events.
  sunset:      {bed:['bandpass',520,0.06,260,0.55], drone:0,   event:'windgust', every:[6,13]},
  olympus:     {bed:['bandpass',760,0.05,300,0.42], drone:98,  event:'bell',     every:[7,15]},
  sea:         {bed:['lowpass',340,0.09,150,0.85],  drone:55,  event:'bubble',   every:[1.6,4.5]},
  underworld:  {bed:['lowpass',210,0.05,80,0.8],    drone:49,  event:'whisper',  every:[5,11]},
  volcano:     {bed:['lowpass',260,0.07,110,0.95],  drone:41,  event:'crackle',  every:[1.2,3.6]},
  norse:       {bed:['bandpass',640,0.07,320,0.5],  drone:73,  event:'bell',     every:[9,18]},
  egyptian:    {bed:['bandpass',430,0.05,200,0.5],  drone:0,   event:'windgust', every:[7,14]},
  japanese:    {bed:['bandpass',700,0.06,280,0.4],  drone:0,   event:'chime',    every:[4,10]},
  hindu:       {bed:['lowpass',480,0.08,180,0.5],   drone:65,  event:'bell',     every:[6,12]},
  chinese:     {bed:['bandpass',820,0.05,300,0.38], drone:0,   event:'chime',    every:[5,11]},
  'aztec-maya':{bed:['lowpass',560,0.07,220,0.5],   drone:58,  event:'drum',     every:[4,9]},
  celtic:      {bed:['lowpass',900,0.11,350,0.45],  drone:0,   event:'pluck',    every:[5,12]},
  mesopotamian:{bed:['lowpass',440,0.08,170,0.55],  drone:62,  event:'reed',     every:[6,13]},
  slavic:      {bed:['bandpass',580,0.06,260,0.48], drone:0,   event:'crackle',  every:[3,8]},
  polynesian:  {bed:['lowpass',420,0.1,240,0.8],    drone:0,   event:'wave',     every:[5,10]},
};
let ambTimer=null;
function ambTone(freq,dur,type,vol,slide,delay){
  // Like tone() but routed through ambGain and always soft.
  if(muted||!ctx) return; const t0=ctx.currentTime+(delay||0);
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type||'sine'; o.frequency.setValueAtTime(freq,t0);
  if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+dur);
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(vol,t0+Math.min(0.08,dur*0.3));
  g.gain.exponentialRampToValueAtTime(0.001,t0+dur);
  o.connect(g).connect(ambGain); o.start(t0); o.stop(t0+dur+0.05);
}
function ambNoise(dur,vol,freq,type,delay,sweepTo){
  if(muted||!ctx) return; const t0=ctx.currentTime+(delay||0);
  const len=Math.floor(ctx.sampleRate*dur), buf=ctx.createBuffer(1,len,ctx.sampleRate);
  const d=buf.getChannelData(0); let last=0;
  for(let i=0;i<len;i++){ const w=Math.random()*2-1; last=(last+0.03*w)/1.03;
    d[i]=last*2.6*Math.sin(Math.PI*i/len); }
  const src=ctx.createBufferSource(); src.buffer=buf;
  const f=ctx.createBiquadFilter(); f.type=type||'lowpass';
  f.frequency.setValueAtTime(freq,t0);
  if(sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo,t0+dur);
  const g=ctx.createGain(); g.gain.value=vol;
  src.connect(f).connect(g).connect(ambGain); src.start(t0);
}
function ambEvent(kind){
  const r=Math.random;
  switch(kind){
    case 'bell': { const f=[392,440,523,587][(r()*4)|0];
      ambTone(f,2.6,'sine',0.16); ambTone(f*2.76,1.7,'sine',0.05); ambTone(f*5.4,0.7,'sine',0.018); break; }
    case 'bubble': for(let i=0;i<3;i++){ const f=380+r()*520;
      ambTone(f,0.22,'sine',0.07,f*1.7,i*(0.14+r()*0.2)); } break;
    case 'whisper': ambNoise(1.8,0.16,1100,'bandpass',0,520);
      ambTone(196+r()*80,1.4,'sine',0.025,150); break;
    case 'crackle': for(let i=0;i<4;i++)
      ambNoise(0.09+r()*0.1,0.12,900+r()*1400,'bandpass',i*(0.08+r()*0.22)); break;
    case 'windgust': ambNoise(3.2,0.22,420,'bandpass',0,880); break;
    case 'chime': { const scale=[880,1047,1175,1319,1568];
      for(let i=0;i<3;i++) ambTone(scale[(r()*scale.length)|0],1.5,'sine',0.055,null,i*0.22); break; }
    case 'drum': ambTone(92,0.55,'sine',0.2,58); ambTone(92,0.4,'sine',0.12,62,0.42);
      ambNoise(0.3,0.05,2400,'bandpass',0.1); break;
    case 'pluck': { const scale=[587,659,784,880,988];
      ambTone(scale[(r()*scale.length)|0],1.3,'triangle',0.07);
      ambTone(scale[(r()*scale.length)|0],1.1,'triangle',0.05,null,0.3); break; }
    case 'reed': ambTone(233,1.8,'triangle',0.05,220); ambTone(349,1.5,'sine',0.03,null,0.25);
      ambNoise(1.6,0.07,700,'bandpass',0,420); break;
    case 'wave': ambNoise(3.6,0.26,520,'lowpass',0,240); break;
  }
}
function stopAmbience(){
  if(ambTimer){ clearTimeout(ambTimer); ambTimer=null; }
  ambNodes.forEach(n=>{ try{n.stop()}catch(e){} try{n.disconnect()}catch(e){} });
  ambNodes=[];
}
function startAmbience(kind){
  arenaKind=AMB_ALIAS[String(kind||'').toLowerCase()]||String(kind||arenaKind).toLowerCase();
  if(!AMBIENCE[arenaKind]) arenaKind='sunset';
  if(!ac()) return;
  stopAmbience();
  const cfg=AMBIENCE[arenaKind];
  ambGain.gain.value=0.05*cfg.bed[4]/0.55; // keep overall bed level balanced
  const len=ctx.sampleRate*2, buf=ctx.createBuffer(1,len,ctx.sampleRate);
  const d=buf.getChannelData(0); let last=0;
  for(let i=0;i<len;i++){ const w=Math.random()*2-1; last=(last+0.02*w)/1.02; d[i]=last*3; }
  const src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
  const f=ctx.createBiquadFilter(); f.type=cfg.bed[0]; f.frequency.value=cfg.bed[1];
  if(cfg.bed[0]==='bandpass') f.Q.value=0.55;
  const lfo=ctx.createOscillator(),lg=ctx.createGain();
  lfo.frequency.value=cfg.bed[2]; lg.gain.value=cfg.bed[3];
  lfo.connect(lg).connect(f.frequency);
  src.connect(f).connect(ambGain); src.start(); lfo.start();
  ambNodes=[src,lfo];
  if(cfg.drone){ // very low, slow-breathing drone (temple / deep / lava)
    const o=ctx.createOscillator(),g=ctx.createGain();
    o.type='sine'; o.frequency.value=cfg.drone; g.gain.value=0.16;
    const dl=ctx.createOscillator(),dg=ctx.createGain();
    dl.frequency.value=0.05; dg.gain.value=0.07;
    dl.connect(dg).connect(g.gain);
    o.connect(g).connect(ambGain); o.start(); dl.start();
    ambNodes.push(o,dl);
  }
  const schedule=()=>{ const [lo,hi]=cfg.every;
    ambTimer=setTimeout(()=>{ ambEvent(cfg.event); schedule(); },
      (lo+Math.random()*(hi-lo))*1000); };
  schedule();
}
const lanePan=lane=>[-0.55,0,0.55][lane]||0;
const SFX={
  setMuted(m){muted=m; if(master) master.gain.value=m?0:volume;},
  isMuted(){return muted;}, unlock(){ac();},
  setVolume(v){volume=Math.max(0,Math.min(1,v)); if(master&&!muted) master.gain.value=volume;},
  getVolume(){return volume;},
  voice, startMusic, setIntensity, startAmbience, stopAmbience, lanePan,
  ambienceKind(){return arenaKind;}, ambienceKinds(){return Object.keys(AMBIENCE);},
  click(){tone(660,0.07,'triangle',0.08);},
  summon(rarity,lane){ const p=lanePan(lane); tone(220,0.35,'triangle',0.14,440,0,p); noise(0.3,0.07,1400,0,p);
    if(rarity==='Epic'||rarity==='Legendary'){ tone(523,0.5,'sine',0.14,null,0.08,p); tone(784,0.6,'sine',0.12,null,0.18,p); } },
  legendary(lane){ const p=lanePan(lane); [196,262,392,523,784].forEach((f,i)=>tone(f,0.9,'triangle',0.16,null,i*0.11,p));
    noise(1.1,0.14,2400,0.1,p); tone(98,1.2,'sine',0.22,49,0.05,p); setIntensity(0.9);
    setTimeout(()=>setIntensity(0.45),2600); },
  fusion(lane){ const p=lanePan(lane); tone(330,0.7,'sawtooth',0.07,990,0,p); tone(495,0.7,'triangle',0.12,1320,0.1,p); noise(0.8,0.12,1800,0.15,p); },
  attack(lane){ const p=lanePan(lane); noise(0.16,0.16,1100,0,p); tone(160,0.14,'square',0.05,80,0,p); },
  hit(lane){ const p=lanePan(lane); tone(120,0.18,'sine',0.2,55,0,p); noise(0.14,0.13,700,0,p); },
  crystal(lane){ const p=lanePan(lane); tone(880,0.5,'sine',0.15,440,0,p); tone(1320,0.4,'sine',0.1,660,0.05,p); noise(0.35,0.12,3200,0,p); },
  death(lane){ const p=lanePan(lane); tone(300,0.5,'triangle',0.12,70,0,p); noise(0.4,0.08,600,0,p); },
  spell(lane){ const p=lanePan(lane); tone(740,0.4,'sine',0.11,1480,0,p); noise(0.35,0.07,2600,0,p); },
  hero(){ tone(440,0.45,'triangle',0.15,880); },
  freeze(lane){ tone(1560,0.35,'sine',0.09,1040,0,lanePan(lane)); },
  error(){ tone(180,0.16,'square',0.07,140); },
  victory(){ setIntensity(0.3); [523,659,784,1047].forEach((f,i)=>tone(f,0.7,'triangle',0.16,null,i*0.16)); },
  defeat(){ setIntensity(0.15); [392,330,262,196].forEach((f,i)=>tone(f,0.8,'triangle',0.15,null,i*0.2)); },
};
window.AD=window.AD||{}; window.AD.SFX=SFX;
})();
