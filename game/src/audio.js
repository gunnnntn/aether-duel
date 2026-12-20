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
// Ambience per arena: filtered noise bed (wind/sea/underworld rumble/volcano).
function startAmbience(kind){ arenaKind=kind||arenaKind; if(!ac()) return;
  ambNodes.forEach(n=>{try{n.stop()}catch(e){}}); ambNodes=[];
  const len=ctx.sampleRate*2, buf=ctx.createBuffer(1,len,ctx.sampleRate);
  const d=buf.getChannelData(0); let last=0;
  for(let i=0;i<len;i++){ const w=Math.random()*2-1; last=(last+0.02*w)/1.02; d[i]=last*3; }
  const src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
  const f=ctx.createBiquadFilter(); f.type='lowpass';
  f.frequency.value={sunset:500,olympus:700,sea:380,underworld:220,volcano:300}[arenaKind]||450;
  const lfo=ctx.createOscillator(),lg=ctx.createGain();
  lfo.frequency.value=arenaKind==='sea'?0.12:0.07; lg.gain.value=140;
  lfo.connect(lg).connect(f.frequency);
  src.connect(f).connect(ambGain); src.start(); lfo.start();
  ambNodes=[src,lfo]; }
const lanePan=lane=>[-0.55,0,0.55][lane]||0;
const SFX={
  setMuted(m){muted=m; if(master) master.gain.value=m?0:volume;},
  isMuted(){return muted;}, unlock(){ac();},
  setVolume(v){volume=Math.max(0,Math.min(1,v)); if(master&&!muted) master.gain.value=volume;},
  getVolume(){return volume;},
  voice, startMusic, setIntensity, startAmbience, lanePan,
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
