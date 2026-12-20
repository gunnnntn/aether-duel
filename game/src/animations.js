// AETHER DUEL — animations.js. UI-agnostic animation + attack-VFX layer.
// Takes THREE scene/camera + model refs supplied by the integrator; consumes
// engine event log (state.events entries). No DOM, no game rules, no assets.
// Browser: window.AD.ANIM   Node (tests): module.exports (THREE optional).
//
// INTEGRATION (all ctx fields optional except THREE/scene for visuals):
//   const anim = AD.ANIM.createAnimator({THREE, scene, camera,
//     getModel: uid => modelsByUid[uid],          // -> THREE.Group (unit root)
//     lanePos: (side,lane,slot) => new THREE.Vector3(...), // floor anchor
//     crystalPos: (side,lane) => new THREE.Vector3(...),   // crystal anchor
//     cardInfo: slug => DATA.bySlug[slug],        // catalogue lookup (or
//     cards: DATA.bySlug,                         //   bySlug map / CARDS array)
//     cardMeshFor: slug => meshOrNull,            // flat 2D card for arrival
//     nameplate: (title,sub)=>{},                 // HUD callback
//     darken: f=>{},                              // 0..1 arena dim
//     damageNumber: (pos,text,{kind,amount,profile})=>{}, // floating numbers
//     onCamera: (kind,amount,profile)=>{},        // 'shake'|'punch' feedback;
//                                                 // omit to shake ctx.camera
//     deferImpactToDamage: true,                  // attack() skips its impact
//                                                 // burst; hit() plays it
//     elementColor: slug => 0xffd98a });          // overrides primary colour
//   each frame: anim.update(dtSeconds);
//   after an engine action: await anim.playEvents(events.splice(0));
//   idle: anim.setIdle(uid, group, {flying}) / anim.clearIdle(uid)
//
// ATTACK VFX: every card resolves to a themed profile — slug override ->
// fx hint -> keywords -> faction theme -> slug-word/hash fallback (never a
// plain generic hit). Engine attack events carry only {slug,kind,amount,...},
// so a compact built-in index of the 149-card catalogue (Greek + Phase 1:
// Norse/Egyptian/Japanese/Hindu/Chinese/AztecMaya/Celtic/Mesopotamian/
// Slavic/Polynesian + Fusion) supplies faction/rarity/type/fx when the
// integrator passes no catalogue; cardInfo/cards above always win, so new
// cards theme correctly without editing this file. Delivery variants:
// slash/lunge, projectile, beam, wave, sky-strike; scaled Common (simple) ->
// Rare -> Epic (charge-up, double ring) -> Legendary (cinematic: charge,
// arena dim pulse, camera punch) -> Fusion (dual-colour aether special).
// Eye comfort: muted/desaturated palettes, opacity capped <=0.85, smooth
// single-pulse envelopes (no strobe/flicker), capped particle counts, small
// camera shake. Pure resolver + coverage are exported for headless tests:
//   AD.ANIM.resolveAttackProfile(evOrSlugOrCard, cardInfo?)
//   AD.ANIM.attackCoverage(cards?)  animator.attackProfile(ev)
//   animator.fxLog  (recent {kind,slug,element,delivery,tier,...} entries)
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

// ---- attack-VFX themes ----------------------------------------------------
// Muted, eye-comfortable palettes: [primary, secondary, accent].
const ELEMENT_THEMES={
  lightning:{colors:[0xdec27a,0x9db8d9,0xf2e6c4],shape:'shard', motif:'bolt',    spell:'strike'},
  fire:     {colors:[0xd98a5f,0xb85c43,0xecc39a],shape:'orb',   motif:'ember',   spell:'projectile'},
  water:    {colors:[0x6fa8bf,0x4a7d99,0xbcd9e2],shape:'droplet',motif:'wave',   spell:'wave'},
  frost:    {colors:[0xa8c8d8,0x7fa3b8,0xe2eef2],shape:'shard', motif:'crystal', spell:'projectile'},
  shadow:   {colors:[0x8a7aa8,0x5d5178,0xc4b8d9],shape:'wisp',  motif:'wisp',    spell:'beam'},
  sun:      {colors:[0xe0bd7d,0xc49a52,0xf4e3b8],shape:'disc',  motif:'sun-disc',spell:'beam'},
  nature:   {colors:[0x8fae7d,0x5f7f52,0xcfe0bd],shape:'leaf',  motif:'leaf',    spell:'wave'},
  earth:    {colors:[0xb09a7a,0x7d6a4f,0xd9c9a8],shape:'rock',  motif:'stone',   spell:'wave'},
  wind:     {colors:[0xa9c4b5,0x74907f,0xdcebe2],shape:'leaf',  motif:'feather', spell:'slash'},
  poison:   {colors:[0x9db877,0x6d8a4a,0xd6e4b8],shape:'droplet',motif:'venom',  spell:'projectile'},
  arcane:   {colors:[0xa893c4,0x77679c,0xdccfec],shape:'ring',  motif:'rune',    spell:'beam'},
  spirit:   {colors:[0xb8c4cc,0x8496a3,0xe8eef0],shape:'wisp',  motif:'soul',    spell:'projectile'},
  metal:    {colors:[0xb9b3a4,0x8a8474,0xe6e0d0],shape:'blade', motif:'blade',   spell:'slash'},
  sand:     {colors:[0xd6bd8f,0xb09468,0xeee0c0],shape:'orb',   motif:'sand',    spell:'wave'},
  moon:     {colors:[0xaebfd4,0x7c8fa8,0xe4ebf2],shape:'disc',  motif:'crescent',spell:'beam'}
};
// Faction identity: base element + motif (+ optional colour trio override).
const FACTION_THEMES={
  Olympus:{element:'lightning',motif:'sky-bolt'},
  Sea:{element:'water',motif:'tide'},
  Underworld:{element:'shadow',motif:'styx-wisp'},
  Fusion:{element:'arcane',motif:'aether-rune'},
  Norse:{element:'frost',motif:'rune-frost',colors:[0xa9c6d4,0x6f8fa3,0xe6eef2]},
  Egyptian:{element:'sun',motif:'sun-disc',colors:[0xe2c07e,0xb08d57,0xf4e6c0]},
  Japanese:{element:'wind',motif:'sakura',colors:[0xd9b8c4,0x9db8a8,0xf2e4e8]},
  Hindu:{element:'sun',motif:'lotus',colors:[0xe0b87d,0xc47d52,0xf4e0b8]},
  Chinese:{element:'nature',motif:'jade-cloud',colors:[0x93b89a,0x5f8a72,0xe4d9ae]},
  AztecMaya:{element:'sun',motif:'calendar',colors:[0xd9a86a,0x6a5a4a,0xeccfa0]},
  Celtic:{element:'nature',motif:'mist-leaf',colors:[0x93b08a,0x5d7a63,0xd6e2c8]},
  Mesopotamian:{element:'earth',motif:'tablet-star',colors:[0xc2a878,0x8a7350,0xe8dcc0]},
  Slavic:{element:'frost',motif:'winter',colors:[0xb4c9d6,0x7d97a8,0xeaf2f5]},
  Polynesian:{element:'water',motif:'star-wave',colors:[0x74aebf,0x4a7d8f,0xd9b48a]}
};
// fx -> hint. element omitted = keep faction element, delivery still themed.
const FX_HINTS={
  firstStrike:{element:'metal',delivery:'slash'}, shield:{element:'metal',delivery:'slash'},
  burn:{element:'fire',delivery:'projectile'}, flying:{element:'wind',delivery:'slash'},
  enrage:{element:'earth',delivery:'lunge'}, crystalBonus:{element:'earth',delivery:'lunge'},
  doubleOnce:{element:'metal',delivery:'slash',hits:2}, laneAura:{element:'sun',delivery:'slash'},
  revive3:{element:'fire',delivery:'projectile'}, zeusLane:{element:'lightning',delivery:'strike'},
  spellBolt:{element:'lightning',delivery:'strike'}, artAegis:{element:'sun',delivery:'beam'},
  esBonus:{element:'frost',delivery:'slash'}, sirenAura:{element:'water',delivery:'beam',motif:'song-ring'},
  moveOnce:{delivery:'lunge'}, healCrystal:{delivery:'projectile'}, healLane:{element:'nature',delivery:'projectile'},
  multi2:{delivery:'slash',hits:2}, tritonBuff:{element:'water',delivery:'wave'},
  pull:{delivery:'wave',motif:'undertow'}, root2:{element:'nature',delivery:'wave',motif:'root'},
  poseidonWave:{element:'water',delivery:'wave'}, spellWave:{element:'water',delivery:'wave'},
  artTrisula:{element:'water',delivery:'projectile'}, deathDraw:{element:'shadow',delivery:'slash'},
  reviveWeak:{element:'shadow',delivery:'slash'}, huntWeak:{delivery:'lunge'},
  freeze1:{element:'frost',delivery:'projectile'}, lifesteal:{element:'shadow',delivery:'slash',motif:'drain'},
  reviveCheap:{element:'shadow',delivery:'slash'}, execute:{element:'shadow',delivery:'slash',motif:'reap'},
  freezeLane:{element:'frost',delivery:'wave'}, cerberus:{element:'fire',delivery:'slash',hits:3},
  reviveEpic:{element:'shadow',delivery:'beam'}, spellFog:{element:'shadow',delivery:'wave',motif:'fog'},
  artHelm:{element:'shadow',delivery:'beam'}, nagaBlast:{element:'arcane',delivery:'beam'},
  griffin:{element:'wind',delivery:'slash'}, hydraGrow:{element:'fire',delivery:'projectile',hits:3},
  spellImmune:{element:'moon',delivery:'slash',motif:'eclipse'}, titanQuake:{element:'earth',delivery:'lunge',motif:'quake'},
  poisonLane:{element:'poison',delivery:'wave'}, poison1:{element:'poison',delivery:'projectile'},
  flyingHeal:{element:'wind',delivery:'slash'}, drawOnEnter:{delivery:'projectile'},
  drawOnPlay:{delivery:'projectile'}, lokiSwap:{element:'arcane',delivery:'projectile',motif:'illusion'},
  freyaBless:{element:'nature',delivery:'projectile'}, odinRavens:{element:'wind',delivery:'projectile',motif:'raven'},
  raSun:{element:'sun',delivery:'beam'}, anubisWeigh:{element:'shadow',delivery:'beam',motif:'scales'},
  amaterasuDawn:{element:'sun',delivery:'beam'}, susanooStorm:{element:'water',delivery:'wave',motif:'storm'},
  raijinDrums:{element:'lightning',delivery:'strike',motif:'drum-bolt'},
  spellBifrost:{element:'arcane',delivery:'beam',motif:'bifrost'}, artMjolnir:{element:'lightning',delivery:'projectile',motif:'hammer'},
  artKusanagi:{element:'wind',delivery:'slash'}, artVajra:{element:'lightning',delivery:'beam'},
  artRuyi:{element:'metal',delivery:'slash'}, artMacuahuitl:{element:'earth',delivery:'slash',motif:'obsidian'},
  artCauldron:{element:'nature',delivery:'wave'}, artFirebird:{element:'fire',delivery:'projectile'},
  artMere:{element:'nature',delivery:'slash',motif:'pounamu'}, artTablet:{element:'earth',delivery:'beam',motif:'tablet-star'},
  hanumanLeap:{element:'fire',delivery:'lunge',motif:'leap'}, garudaWind:{element:'wind',delivery:'slash',hits:2},
  nezhaWheels:{element:'fire',delivery:'projectile',motif:'wheel'}, wukongStaff:{element:'metal',delivery:'slash',hits:2,motif:'staff'},
  qinglongRain:{element:'water',delivery:'wave',motif:'rain'}, quetzalWind:{element:'wind',delivery:'slash'},
  jadeGuard:{element:'nature',delivery:'slash',motif:'jade'}, spellMonsoon:{element:'water',delivery:'wave',motif:'monsoon'},
  spellPeach:{element:'nature',delivery:'projectile',motif:'peach'}
};
const KEYWORD_HINTS={
  freeze:{element:'frost'}, poison:{element:'poison',delivery:'projectile'},
  flying:{element:'wind',delivery:'slash'}, shield:{element:'metal'},
  lifesteal:{element:'shadow',motif:'drain'}, execute:{element:'shadow',motif:'reap'},
  root:{element:'nature',delivery:'wave'}, hunt:{delivery:'lunge'},
  double:{hits:2}, 'multi-attack':{hits:2}, 'crystal-damage':{element:'earth',delivery:'lunge'},
  enrage:{element:'earth',delivery:'lunge'}, heal:{element:'nature'},
  pull:{delivery:'wave'}, 'spell-immune':{element:'arcane'}, revive:{}, buff:{}, move:{delivery:'lunge'}, draw:{}
};
// Iconic per-card overrides: [element, delivery, motif?, hits?]
const SLUG_OVERRIDES={
  'zeus':['lightning','strike','sky-bolt'],'thor':['lightning','strike','hammer-bolt'],
  'perun':['lightning','strike'],'ishtar':['sun','beam','star'],'pele':['fire','wave','lava'],
  'phoenix':['fire','projectile','phoenix-ember'],'phoenix-burung-api':['fire','projectile','phoenix-ember'],
  'medusa':['earth','beam','stone-gaze'],'gorgon-muda':['earth','beam','stone-gaze'],
  'kraken':['water','wave','tentacle'],'taniwha-kraken':['water','wave','tentacle'],
  'poseidon':['water','wave','trident-wave'],'tangaroa':['water','wave'],
  'hades':['shadow','beam','soul-chain'],'cerberus':['fire','slash','triple-bite',3],
  'scylla':['water','slash','many-heads',2],'hydra-api':['fire','projectile','hydra-heads',3],
  'naga-aether':['arcane','beam','aether-breath'],'titan-aether':['earth','lunge','quake'],
  'leviathan-es':['frost','wave','ice-wave'],'griffin-badai':['lightning','projectile','storm-feather'],
  'ksatria-eclipse':['moon','slash','eclipse'],'ratu-gagak-eclipse':['frost','slash','eclipse-crow'],
  'ra':['sun','beam','sun-disc'],'amaterasu':['sun','beam','dawn'],
  'hanuman':['fire','lunge','leap'],'garuda':['wind','slash','talon',2],
  'elang-garuda-surya':['sun','slash','talon',2],'sun-wukong':['metal','slash','staff',2],
  'nezha':['fire','projectile','wheel'],'loki':['arcane','projectile','illusion'],
  'odin':['wind','projectile','raven'],'fenrir':['frost','slash','fang'],
  'jormungandr':['water','wave','serpent'],'anubis':['shadow','beam','scales'],
  'sobek':['water','slash','croc-jaw'],'bastet':['sun','slash','claw',2],
  'kitsune':['arcane','projectile','foxfire'],'huli-jing':['arcane','projectile','foxfire'],
  'oni':['earth','lunge','club'],'tengu':['wind','slash','fan'],
  'raijin':['lightning','strike','drum-bolt'],'susanoo':['water','wave','storm'],
  'arjuna':['sun','projectile','arrow',2],'pemanah-api':['fire','projectile','arrow'],
  'bhima':['earth','lunge','mace'],'rakshasa':['shadow','slash','claw'],
  'naga-sungai':['poison','projectile','venom'],'naga-dua-sungai':['poison','wave','twin-river'],
  'naga-laut-timur':['water','wave','dragon'],'naga-qinglong':['water','wave','rain'],
  'qilin-bersayap':['nature','slash','jade'],'qilin':['nature','slash','jade'],
  'jiangshi':['shadow','lunge','talisman'],'quetzalcoatl':['wind','slash','feather-serpent'],
  'kukulkan':['frost','wave','feather-serpent'],'cipactli':['earth','lunge','croc-jaw'],
  'cipactli-kedalaman':['earth','lunge','croc-jaw',2],'ah-puch':['shadow','slash','death'],
  'morrigan':['shadow','slash','crow'],'cernunnos':['nature','wave','antler-root'],
  'banshee':['spirit','beam','wail'],'kelpie':['water','lunge','mist-horse'],
  'cu-chulainn':['metal','slash','spear',2],'gilgamesh':['metal','slash','sword',2],
  'enkidu':['nature','lunge','wild'],'pazuzu':['wind','slash','demon-wing'],
  'raja-sungai-bintang':['water','slash','star-river',2],'baba-yaga':['shadow','projectile','mortar'],
  'veles':['shadow','wave','underworld-river'],'leshy':['nature','slash','forest'],
  'rusalka':['water','projectile','song'],'maui':['sun','slash','fish-hook',2],
  'taniwha':['water','wave','serpent'],'athena':['sun','slash','spear'],
  'achilles':['metal','slash','spear',2],'hercules':['earth','lunge','club'],
  'pegasus':['wind','slash','wing'],'sprite-petir':['lightning','projectile','spark'],
  'siren':['water','beam','song-ring'],'triton':['water','wave','conch'],
  'charybdis':['water','wave','whirlpool'],'thanatos':['shadow','slash','scythe'],
  'charon':['shadow','projectile','coin'],'harpy':['wind','slash','talon'],
  'strix':['shadow','slash','night-wing'],'anjing-kubur':['shadow','lunge','fang'],
  'nelayan-tombak':['water','projectile','spear'],'kepiting-karang':['earth','lunge','claw'],
  'minotaur-muda':['earth','lunge','horn'],'prajurit-perunggu':['metal','slash','spear'],
  'roh-pengembara':['spirit','projectile','lantern'],'prajurit-tulang':['shadow','slash','bone'],
  'hippocampus':['water','lunge','wave-horse'],'nereid':['water','projectile','foam'],
  'draugr':['frost','slash','grave'],'valkyrie':['wind','slash','wing'],
  'freya':['nature','projectile','falcon'],'sphinx':['sand','beam','riddle'],
  'kumbang-scarab':['sun','slash','scarab'],'pendeta-nil':['water','projectile','nile'],
  'kappa':['water','lunge','river'],'roh-samurai':['metal','slash','katana'],
  'apsara':['sun','projectile','dance'],'penjaga-kuil':['metal','slash','spear'],
  'roh-lentera':['spirit','projectile','lantern'],'penjaga-giok':['nature','slash','jade'],
  'prajurit-jaguar':['earth','lunge','claw'],'prajurit-elang':['wind','slash','talon'],
  'ular-obsidian':['poison','slash','obsidian'],'druid-penjaga':['nature','projectile','oak'],
  'manusia-kalajengking':['sand','slash','sting'],'lamassu-muda':['earth','lunge','bull-wing'],
  'domovoi':['earth','projectile','hearth'],'penjaga-arus':['water','slash','current'],
  'navigator-bintang':['moon','projectile','star'],'letusan-vulkanik':['fire','wave','lava'],
  'pelayar-lava':['fire','slash','lava'],'beruang-badai':['frost','lunge','claw'],
  'rusa-badai':['wind','slash','antler'],'jaguar-bertanduk':['earth','lunge','claw'],
  'singa-bersayap-aether':['arcane','slash','wing']
};
// Built-in catalogue index: slug -> "faction|rarity|type|fx" (149 cards).
// Only a fallback for bare engine events; integrator catalogue wins.
const CARD_INDEX={"sprite-petir":"Olympus|Common|Unit|firstStrike","prajurit-perunggu":"Olympus|Common|Unit|shield","pemanah-api":"Olympus|Rare|Unit|burn","pegasus":"Olympus|Rare|Unit|flying","minotaur-muda":"Olympus|Rare|Unit|enrage","hercules":"Olympus|Epic|Unit|crystalBonus","achilles":"Olympus|Epic|Unit|doubleOnce","athena":"Olympus|Epic|Unit|laneAura","phoenix":"Olympus|Legendary|Unit|revive3","zeus":"Olympus|Legendary|Unit|zeusLane","petir-olympus":"Olympus|Rare|Spell|spellBolt","aegis":"Olympus|Epic|Artefact|artAegis","nelayan-tombak":"Sea|Common|Unit|esBonus","kepiting-karang":"Sea|Common|Unit|shield","siren":"Sea|Rare|Unit|sirenAura","hippocampus":"Sea|Rare|Unit|moveOnce","nereid":"Sea|Rare|Unit|healCrystal","scylla":"Sea|Epic|Unit|multi2","triton":"Sea|Epic|Unit|tritonBuff","charybdis":"Sea|Epic|Unit|pull","kraken":"Sea|Legendary|Unit|root2","poseidon":"Sea|Legendary|Unit|poseidonWave","gelombang-pasang":"Sea|Rare|Spell|spellWave","trisula-poseidon":"Sea|Epic|Artefact|artTrisula","roh-pengembara":"Underworld|Common|Unit|deathDraw","prajurit-tulang":"Underworld|Common|Unit|reviveWeak","anjing-kubur":"Underworld|Common|Unit|huntWeak","harpy":"Underworld|Rare|Unit|flying","gorgon-muda":"Underworld|Rare|Unit|freeze1","strix":"Underworld|Rare|Unit|lifesteal","charon":"Underworld|Epic|Unit|reviveCheap","thanatos":"Underworld|Epic|Unit|execute","medusa":"Underworld|Legendary|Unit|freezeLane","cerberus":"Underworld|Legendary|Unit|cerberus","hades":"Underworld|Legendary|Unit|reviveEpic","kabut-styx":"Underworld|Rare|Spell|spellFog","helm-hades":"Underworld|Epic|Artefact|artHelm","naga-aether":"Fusion|Legendary|Fusion|nagaBlast","griffin-badai":"Fusion|Epic|Fusion|griffin","hydra-api":"Fusion|Legendary|Fusion|hydraGrow","leviathan-es":"Fusion|Epic|Fusion|freezeLane","ksatria-eclipse":"Fusion|Epic|Fusion|spellImmune","titan-aether":"Fusion|Legendary|Fusion|titanQuake","draugr":"Norse|Common|Unit|reviveWeak","valkyrie":"Norse|Common|Unit|flying","fenrir":"Norse|Rare|Unit|enrage","bifrost":"Norse|Rare|Spell|spellBifrost","mjolnir":"Norse|Rare|Artefact|artMjolnir","loki":"Norse|Epic|Unit|lokiSwap","freya":"Norse|Epic|Unit|freyaBless","jormungandr":"Norse|Epic|Unit|pull","odin":"Norse|Legendary|Unit|odinRavens","thor":"Norse|Legendary|Unit|zeusLane","kumbang-scarab":"Egyptian|Common|Unit|shield","pendeta-nil":"Egyptian|Common|Unit|healCrystal","sphinx":"Egyptian|Rare|Unit|freeze1","banjir-nil":"Egyptian|Rare|Spell|spellWave","mata-horus":"Egyptian|Rare|Artefact|artHelm","sobek":"Egyptian|Epic|Unit|lifesteal","ammit":"Egyptian|Epic|Unit|execute","bastet":"Egyptian|Epic|Unit|doubleOnce","ra":"Egyptian|Legendary|Unit|raSun","anubis":"Egyptian|Legendary|Unit|anubisWeigh","kappa":"Japanese|Common|Unit|moveOnce","roh-samurai":"Japanese|Common|Unit|firstStrike","kitsune":"Japanese|Rare|Unit|sirenAura","badai-sakura":"Japanese|Rare|Spell|spellFog","kusanagi":"Japanese|Rare|Artefact|artKusanagi","raijin":"Japanese|Epic|Unit|raijinDrums","tengu":"Japanese|Epic|Unit|flying","oni":"Japanese|Epic|Unit|enrage","amaterasu":"Japanese|Legendary|Unit|amaterasuDawn","susanoo":"Japanese|Legendary|Unit|susanooStorm","naga-sungai":"Hindu|Common|Unit|poison1","penjaga-kuil":"Hindu|Common|Unit|shield","apsara":"Hindu|Rare|Unit|healLane","rakshasa":"Hindu|Rare|Unit|enrage","hujan-monsun":"Hindu|Rare|Spell|spellMonsoon","arjuna":"Hindu|Epic|Unit|doubleOnce","bhima":"Hindu|Epic|Unit|crystalBonus","vajra":"Hindu|Epic|Artefact|artVajra","hanuman":"Hindu|Legendary|Unit|hanumanLeap","garuda":"Hindu|Legendary|Unit|garudaWind","roh-lentera":"Chinese|Common|Unit|deathDraw","jiangshi":"Chinese|Common|Unit|lifesteal","huli-jing":"Chinese|Rare|Unit|sirenAura","qilin":"Chinese|Rare|Unit|healCrystal","persik-keabadian":"Chinese|Rare|Spell|spellPeach","nezha":"Chinese|Epic|Unit|nezhaWheels","penjaga-giok":"Chinese|Epic|Unit|jadeGuard","ruyi-jingu-bang":"Chinese|Epic|Artefact|artRuyi","sun-wukong":"Chinese|Legendary|Unit|wukongStaff","naga-qinglong":"Chinese|Legendary|Unit|qinglongRain","prajurit-jaguar":"AztecMaya|Common|Unit|huntWeak","pendeta-kalender":"AztecMaya|Common|Unit|drawOnEnter","prajurit-elang":"AztecMaya|Rare|Unit|firstStrike","ular-obsidian":"AztecMaya|Rare|Unit|poison1","gerhana-matahari":"AztecMaya|Rare|Spell|spellFog","cipactli":"AztecMaya|Epic|Unit|pull","ah-puch":"AztecMaya|Epic|Unit|execute","macuahuitl":"AztecMaya|Epic|Artefact|artMacuahuitl","quetzalcoatl":"AztecMaya|Legendary|Unit|quetzalWind","kukulkan":"AztecMaya|Legendary|Unit|freezeLane","naga-dua-sungai":"Fusion|Legendary|Fusion|poisonLane","elang-garuda-surya":"Fusion|Epic|Fusion|griffin","qilin-bersayap":"Fusion|Epic|Fusion|flyingHeal","naga-laut-timur":"Fusion|Legendary|Fusion|root2","cipactli-kedalaman":"Fusion|Legendary|Fusion|pull","jaguar-bertanduk":"Fusion|Epic|Fusion|enrage","kelpie":"Celtic|Common|Unit|moveOnce","druid-penjaga":"Celtic|Common|Unit|healCrystal","banshee":"Celtic|Rare|Unit|sirenAura","kabut-avalon":"Celtic|Rare|Spell|spellFog","cu-chulainn":"Celtic|Epic|Unit|doubleOnce","kuali-dagda":"Celtic|Epic|Artefact|artCauldron","cernunnos":"Celtic|Legendary|Unit|root2","morrigan":"Celtic|Legendary|Unit|freezeLane","manusia-kalajengking":"Mesopotamian|Common|Unit|huntWeak","lamassu-muda":"Mesopotamian|Common|Unit|shield","enkidu":"Mesopotamian|Rare|Unit|enrage","banjir-utnapishtim":"Mesopotamian|Rare|Spell|spellWave","pazuzu":"Mesopotamian|Epic|Unit|sirenAura","tablet-takdir":"Mesopotamian|Epic|Artefact|artTablet","gilgamesh":"Mesopotamian|Legendary|Unit|multi2","ishtar":"Mesopotamian|Legendary|Unit|zeusLane","domovoi":"Slavic|Common|Unit|healCrystal","rusalka":"Slavic|Common|Unit|esBonus","leshy":"Slavic|Rare|Unit|moveOnce","badai-musim-dingin":"Slavic|Rare|Spell|freeze1","baba-yaga":"Slavic|Epic|Unit|reviveCheap","bulu-burung-api":"Slavic|Epic|Artefact|artFirebird","perun":"Slavic|Legendary|Unit|zeusLane","veles":"Slavic|Legendary|Unit|pull","penjaga-arus":"Polynesian|Common|Unit|shield","navigator-bintang":"Polynesian|Common|Unit|drawOnPlay","taniwha":"Polynesian|Rare|Unit|pull","mere-pounamu":"Polynesian|Rare|Artefact|artMere","letusan-vulkanik":"Polynesian|Epic|Spell|poseidonWave","tangaroa":"Polynesian|Epic|Unit|root2","maui":"Polynesian|Legendary|Unit|doubleOnce","pele":"Polynesian|Legendary|Unit|zeusLane","rusa-badai":"Fusion|Epic|Fusion|griffin","ratu-gagak-eclipse":"Fusion|Legendary|Fusion|freezeLane","singa-bersayap-aether":"Fusion|Epic|Fusion|shield","raja-sungai-bintang":"Fusion|Legendary|Fusion|multi2","beruang-badai":"Fusion|Epic|Fusion|enrage","phoenix-burung-api":"Fusion|Legendary|Fusion|revive3","taniwha-kraken":"Fusion|Legendary|Fusion|root2","pelayar-lava":"Fusion|Epic|Fusion|flying"};
const RARITY_TIER={common:0,rare:1,epic:2,legendary:3};
const TIER_PARAMS=[ // Common, Rare, Epic, Legendary, Fusion
  {scale:.8, particles:10,shake:.05,windup:0,   rings:1,charge:false,cinematic:false},
  {scale:1,  particles:16,shake:.08,windup:0,   rings:1,charge:false,cinematic:false},
  {scale:1.25,particles:24,shake:.13,windup:.16,rings:2,charge:true, cinematic:false},
  {scale:1.55,particles:34,shake:.19,windup:.28,rings:2,charge:true, cinematic:true},
  {scale:1.7, particles:40,shake:.22,windup:.32,rings:3,charge:true, cinematic:true}
];
const SLUG_WORD_ELEMENT=[[/petir|kilat|lightning|thunder/,'lightning'],[/api|fire|lava|ember|surya.*api/,'fire'],
  [/es|frost|ice|salju|winter|beku/,'frost'],[/laut|ombak|air|wave|sea|river|sungai/,'water'],
  [/racun|poison|venom|bisa/,'poison'],[/bayang|shadow|gelap|mati|death/,'shadow'],
  [/surya|matahari|sun|solar/,'sun'],[/bulan|moon|lunar|eclipse|gerhana/,'moon'],
  [/badai|angin|wind|storm/,'wind'],[/hutan|forest|daun|leaf|nature/,'nature'],
  [/tanah|batu|earth|rock|gunung/,'earth'],[/pasir|sand|gurun/,'sand'],
  [/roh|jiwa|spirit|soul|hantu/,'spirit'],[/besi|pedang|metal|blade|tombak/,'metal']];
function hashSlug(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function cardFrom(info,slug){
  if(!info||!slug)return null;
  try{
    if(typeof info==='function')return info(slug)||null;
    if(Array.isArray(info))return info.find(c=>c&&c.slug===slug)||null;
    return info[slug]||null;
  }catch(e){return null;}
}
// Pure profile resolver. input: slug string | engine event | card object.
// cardInfo: fn(slug)->card | bySlug map | CARDS array (optional).
function resolveAttackProfile(input,cardInfo){
  const ev=(typeof input==='string')?{slug:input}:(input||{});
  const slug=ev.slug||ev.source||'';
  const card=cardFrom(cardInfo,slug)||{};
  let idx=null;
  if(CARD_INDEX[slug]){const p=CARD_INDEX[slug].split('|');
    idx={faction:p[0],rarity:p[1],type:p[2],fx:p[3]};}
  const pick=k=>ev[k]!=null?ev[k]:(card[k]!=null?card[k]:(idx?idx[k]:undefined));
  const faction=pick('faction')||null, rarity=pick('rarity')||null,
        type=pick('type')||null, fx=pick('fx')||null;
  const keywords=[].concat(ev.keywords||[],card.keywords||[])
    .filter((v,i,a)=>a.indexOf(v)===i);
  const fusion=!!(ev.fusion||type==='Fusion'||faction==='Fusion');
  let tier=fusion?4:(RARITY_TIER[String(rarity||'').toLowerCase()]!=null
    ?RARITY_TIER[String(rarity).toLowerCase()]:1);
  if(ev.tier==='fusion')tier=4; else if(ev.tier==='legendary'&&tier<3)tier=3;
  const facTheme=faction?FACTION_THEMES[faction]:null;
  const ov=SLUG_OVERRIDES[slug], fxHint=fx?FX_HINTS[fx]:null;
  let kwHint=null;
  for(const k of keywords){const h=KEYWORD_HINTS[k];
    if(h&&(h.element||h.delivery||h.hits)){kwHint=h;if(h.element)break;}}
  let element=null,source=null;
  if(ov){element=ov[0];source='slug-override';}
  else if(fxHint&&fxHint.element){element=fxHint.element;source='fx';}
  else if(kwHint&&kwHint.element){element=kwHint.element;source='keyword';}
  else if(facTheme){element=facTheme.element;source='faction';}
  else if(faction){ // unknown/future mythology: themed, deterministic
    const names=Object.keys(ELEMENT_THEMES);
    element=names[hashSlug(String(faction))%names.length];source='faction-hash';}
  else{const w=SLUG_WORD_ELEMENT.find(([re])=>re.test(slug));
    if(w){element=w[1];source='slug-word';}
    else{const names=Object.keys(ELEMENT_THEMES);
      element=names[hashSlug(slug||'aether')%names.length];source='hash-fallback';}}
  const el=ELEMENT_THEMES[element]||ELEMENT_THEMES.arcane;
  const motif=(ov&&ov[2])||(fxHint&&fxHint.motif)||(kwHint&&kwHint.motif)
    ||(facTheme&&facTheme.motif)||el.motif;
  let delivery=null;
  if(ev.ranged)delivery='projectile';
  else if(ov&&ov[1])delivery=ov[1];
  else if(fxHint&&fxHint.delivery)delivery=fxHint.delivery;
  else if(kwHint&&kwHint.delivery)delivery=kwHint.delivery;
  else if(type==='Spell'||type==='Artefact')delivery=el.spell;
  else if(['fire','lightning','sun','arcane','poison','spirit','frost'].includes(element))
    delivery=(element==='lightning'&&tier>=2)?'strike':(el.spell==='slash'?'slash':'projectile');
  else delivery=(element==='earth')?'lunge':'slash';
  if(delivery==='strike'&&tier<1)delivery='projectile'; // commons stay simple
  const hits=clamp((ov&&ov[3])||(fxHint&&fxHint.hits)||(kwHint&&kwHint.hits)||1,1,3);
  const colors=(facTheme&&facTheme.colors&&source==='faction')
    ?facTheme.colors.slice():el.colors.slice();
  if(fusion)colors[1]=ELEMENT_THEMES.arcane.colors[0]; // aether second colour
  const tp=TIER_PARAMS[tier];
  return {slug,faction:faction||'Unknown',rarity:rarity||(fusion?'Fusion':'Rare'),
    type:type||'Unit',fx,keywords,element,motif,delivery,hits,fusion,tier,
    tierName:['Common','Rare','Epic','Legendary','Fusion'][tier],
    colors:{primary:colors[0],secondary:colors[1],accent:colors[2]},
    shape:el.shape,scale:tp.scale,particles:tp.particles,shake:tp.shake,
    windup:tp.windup,rings:tp.rings,charge:tp.charge,cinematic:tp.cinematic,
    source,themed:source!=='hash-fallback'};
}
// Coverage report (headless): cards array/map, or built-in index by default.
function attackCoverage(cards){
  const list=Array.isArray(cards)?cards
    :(cards&&typeof cards==='object'?Object.values(cards)
      :Object.keys(CARD_INDEX).map(slug=>({slug})));
  const out={total:list.length,themed:0,generic:[],byFaction:{},byElement:{},
    byDelivery:{},byTier:{},bySource:{}};
  for(const c of list){const p=resolveAttackProfile(c,cards);
    if(p.themed)out.themed++;else out.generic.push(p.slug);
    const bump=(m,k)=>m[k]=(m[k]||0)+1;
    bump(out.byFaction,p.faction);bump(out.byElement,p.element);
    bump(out.byDelivery,p.delivery);bump(out.byTier,p.tierName);bump(out.bySource,p.source);}
  return out;
}

// ---- tween/timeline core -------------------------------------------------
function createAnimator(ctx){
  ctx=ctx||{}; const THREE=ctx.THREE||(typeof window!=='undefined'?window.THREE:null);
  const scene=ctx.scene||null, camera=ctx.camera||null;
  const tweens=new Set(), idles=new Map(), known=new Map(), fxLog=[];
  let shakeAmt=0, camBase=null, time=0, lastProfile=null;
  const V=(x,y,z)=>THREE?new THREE.Vector3(x,y,z):{x,y,z};
  const cardInfo=ctx.cardInfo||ctx.cards||ctx.bySlug||ctx.catalogue||null;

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
  const shake=(amt=.3)=>{shakeAmt=Math.max(shakeAmt,amt);};
  function zoomTo(scale,dur){ // dolly camera toward its look target factor
    if(!camera||!camera.position)return wait(dur||.6);
    if(!camBase)camBase=camera.position.clone();
    const from=camera.position.clone(), to=camBase.clone().multiplyScalar(scale);
    return tween(dur||.6,k=>camera.position.lerpVectors(from,to,k),{ease:'inOut'});}
  const zoomReset=(dur=.7)=>zoomTo(1,dur);
  // Camera feedback hook: integrator camera (main.js camZoom/shake) wins;
  // otherwise shake/punch ctx.camera directly (unless ctx.cameraFx===false).
  function cameraPulse(kind,amount,profile){
    if(ctx.onCamera){try{ctx.onCamera(kind,amount,profile);}catch(e){} return;}
    if(ctx.cameraFx===false)return;
    if(kind==='shake')shake(amount);
    else if(kind==='punch'&&camera)zoomTo(.94,.18).then(()=>zoomReset(.45));}
  function damageNumber(pos,text,kind,amount,profile){
    const fn=ctx.damageNumber||ctx.onDamageNumber; if(!fn)return;
    try{fn(pos,text,{kind:kind||'',amount,profile});}catch(e){}}
  function logFx(kind,ev,profile,extra){
    lastProfile=profile;
    fxLog.push(Object.assign({kind,slug:profile.slug,element:profile.element,
      motif:profile.motif,delivery:profile.delivery,tier:profile.tier,
      tierName:profile.tierName,faction:profile.faction,source:profile.source,
      amount:ev&&ev.amount},extra||{}));
    if(fxLog.length>64)fxLog.splice(0,fxLog.length-64);}
  // Profile for an event, enriched with summon memory (rarity/keywords).
  function profileFor(ev){
    ev=ev||{}; const mem=ev.uid!=null?known.get(ev.uid):null;
    const merged=Object.assign({},mem||{},ev);
    if(!merged.slug&&mem)merged.slug=mem.slug;
    const p=resolveAttackProfile(merged,cardInfo);
    if(ctx.elementColor&&p.slug){try{const c=ctx.elementColor(p.slug);
      if(c!=null)p.colors.primary=c;}catch(e){}}
    return p;}

  // ---- fx primitives (guarded: missing THREE/scene => timed no-op) --------
  // All materials: normal blending, opacity <=0.85, smooth envelopes.
  function ring(pos,color,maxR=.9,dur=.55){
    if(!THREE||!scene)return wait(dur);
    const m=new THREE.Mesh(new THREE.RingGeometry(.82,1,48),
      new THREE.MeshBasicMaterial({color,transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));
    m.rotation.x=-Math.PI/2;m.position.copy(pos);m.position.y+=.04;scene.add(m);
    return tween(dur,k=>{m.scale.setScalar(.2+maxR*k);m.material.opacity=.8*(1-k);})
      .then(()=>{scene.remove(m);m.geometry.dispose();m.material.dispose();});}
  function burst(pos,color,n=26,speed=2.4,dur=.7,up=1.6){
    n=Math.min(n,44); // particle cap (eye comfort + perf)
    if(!THREE||!scene)return wait(dur);
    const g=new THREE.BufferGeometry(),p=new Float32Array(n*3),vel=[];
    for(let i=0;i<n;i++){p.set([pos.x,pos.y+.4,pos.z],i*3);
      const a=Math.random()*Math.PI*2,r=speed*(.35+Math.random()*.75);
      vel.push([Math.cos(a)*r,up*(.4+Math.random()),Math.sin(a)*r]);}
    g.setAttribute('position',new THREE.BufferAttribute(p,3));
    const pts=new THREE.Points(g,new THREE.PointsMaterial({color,size:.13,transparent:true,opacity:.85,depthWrite:false}));
    scene.add(pts); let last=0;
    return tween(dur,(k,raw)=>{const dt=(raw-last)*dur;last=raw;
      for(let i=0;i<n;i++){vel[i][1]-=4.5*dt;
        p[i*3]+=vel[i][0]*dt;p[i*3+1]=Math.max(.05,p[i*3+1]+vel[i][1]*dt);p[i*3+2]+=vel[i][2]*dt;}
      g.attributes.position.needsUpdate=true;pts.material.opacity=.85*(1-k);},{ease:'linear'})
      .then(()=>{scene.remove(pts);g.dispose();pts.material.dispose();});}
  function strike(pos,color,dur=.5){ // element bolt: jagged line sky->floor
    if(!THREE||!scene)return wait(dur);
    const pts=[];let x=pos.x,z=pos.z;
    for(let i=0;i<=7;i++){pts.push(new THREE.Vector3(x,9-(9-pos.y)*i/7,z));
      x+=(Math.random()-.5)*.7;z+=(Math.random()-.5)*.7;}
    pts[7].set(pos.x,pos.y,pos.z);
    const geo=new THREE.BufferGeometry().setFromPoints(pts);
    const line=new THREE.Line(geo,new THREE.LineBasicMaterial({color,transparent:true,opacity:.85}));
    const light=new THREE.PointLight(color,26,16,2);light.position.set(pos.x,pos.y+2.4,pos.z);
    scene.add(line);scene.add(light);
    return tween(dur,k=>{const f=Math.sin(Math.PI*Math.min(1,k*1.08)); // one smooth pulse, no flicker
        line.material.opacity=.85*f;light.intensity=26*f;},{ease:'linear'})
      .then(()=>{scene.remove(line);scene.remove(light);geo.dispose();line.material.dispose();});}
  function column(pos,color,dur=.8){ // rising light pillar the form emerges in
    if(!THREE||!scene)return wait(dur);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(.85,1.15,6.5,24,1,true),
      new THREE.MeshBasicMaterial({color,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));
    m.position.set(pos.x,pos.y+3.2,pos.z);scene.add(m);
    return tween(dur,k=>{m.material.opacity=.3*Math.sin(Math.PI*Math.min(1,k*1.15));
        m.rotation.y+=.06;m.scale.x=m.scale.z=.7+.5*k;},{ease:'linear'})
      .then(()=>{scene.remove(m);m.geometry.dispose();m.material.dispose();});}
  function flashModel(group,color=0xffffff,dur=.28){
    if(!group||!group.traverse)return wait(dur); const mats=[];
    group.traverse(o=>{if(o.material&&o.material.emissive){o.material=o.material.clone();
      mats.push([o.material,o.material.emissive.getHex(),o.material.emissiveIntensity]);}});
    return tween(dur,k=>{const f=Math.sin(Math.PI*k);
      for(const[m,,ei]of mats){m.emissive.setHex(color);m.emissiveIntensity=ei+f*.9;}})
      .then(()=>{for(const[m,hex,ei]of mats){m.emissive.setHex(hex);m.emissiveIntensity=ei;}});}

  const modelOf=uid=>ctx.getModel?ctx.getModel(uid):null;
  const posOf=(side,lane,slot)=>ctx.lanePos?ctx.lanePos(side,lane,slot):V((lane-1)*4,0,side? -4:4);
  const crystalPosOf=(side,lane)=>ctx.crystalPos?ctx.crystalPos(side,lane):posOf(side,lane,0);
  const colorOf=slug=>(ctx.elementColor&&ctx.elementColor(slug))
    ||resolveAttackProfile(slug,cardInfo).colors.primary;
  const clonePos=p=>THREE&&p&&p.clone?p.clone():{x:p.x,y:p.y,z:p.z};
  const addY=(p,y)=>{const q=clonePos(p);q.y+=y;return q;};

  // Themed projectile: shaped head (orb/shard/arrow/disc/ring/blade/leaf/
  // droplet/rock/wisp) + fading trail, arc by element.
  function projectile(from,to,profile,dur){
    dur=dur||(.34+.1*profile.scale);
    if(!THREE||!scene)return wait(dur);
    const s=.16*profile.scale, shape=profile.shape;
    const geo=shape==='shard'||shape==='rock'?new THREE.OctahedronGeometry(s*1.25)
      :shape==='disc'?new THREE.CylinderGeometry(s*1.5,s*1.5,s*.45,20)
      :shape==='ring'?new THREE.TorusGeometry(s*1.25,s*.42,10,24)
      :shape==='blade'||shape==='leaf'?new THREE.ConeGeometry(s*.8,s*3.2,10)
      :new THREE.SphereGeometry(s,16,12);
    const head=new THREE.Mesh(geo,new THREE.MeshBasicMaterial(
      {color:profile.colors.primary,transparent:true,opacity:.88}));
    if(shape==='droplet'||shape==='wisp')head.scale.set(.85,1.45,.85);
    const a=addY(from,1.35), b=addY(to,1.1);
    head.position.copy(a); scene.add(head);
    const TN=16,tp=new Float32Array(TN*3),hist=[];
    for(let i=0;i<TN;i++)tp.set([a.x,a.y,a.z],i*3);
    const tg=new THREE.BufferGeometry();
    tg.setAttribute('position',new THREE.BufferAttribute(tp,3));
    const trail=new THREE.Points(tg,new THREE.PointsMaterial({color:profile.colors.secondary,
      size:.11*profile.scale,transparent:true,opacity:.55,depthWrite:false}));
    scene.add(trail);
    const arc=(profile.element==='earth'||profile.element==='metal')?.25:.75;
    return tween(dur,(k,raw)=>{
      head.position.set(lerp(a.x,b.x,k),lerp(a.y,b.y,k)+Math.sin(raw*Math.PI)*arc,
        lerp(a.z,b.z,k));
      head.rotation.x+=.22;head.rotation.y+=.3;
      hist.unshift([head.position.x,head.position.y,head.position.z]);
      if(hist.length>TN)hist.pop();
      for(let i=0;i<TN;i++){const h=hist[Math.min(i,hist.length-1)]||[a.x,a.y,a.z];
        tp.set(h,i*3);}
      tg.attributes.position.needsUpdate=true;
      trail.material.opacity=.55*(1-raw*.6);},{ease:'inCubic'})
      .then(()=>{scene.remove(head);scene.remove(trail);
        geo.dispose();head.material.dispose();tg.dispose();trail.material.dispose();});}
  // Crescent slash arc(s) at the target, sweeping across the facing axis.
  function slashArc(pos,fromPos,profile,dur){
    dur=dur||.34;
    if(!THREE||!scene)return wait(dur);
    const arcs=[],n=profile.tier>=4?3:(profile.tier>=2?2:1);
    const face=Math.atan2((fromPos?fromPos.x:pos.x)-pos.x,(fromPos?fromPos.z:pos.z-1)-pos.z);
    for(let i=0;i<n;i++){
      const m=new THREE.Mesh(new THREE.RingGeometry(.55,.98,28,1,0,2.1),
        new THREE.MeshBasicMaterial({color:i?profile.colors.secondary:profile.colors.primary,
          transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));
      m.position.copy(addY(pos,1.1));m.rotation.y=face;
      m.scale.setScalar(profile.scale*(1-i*.14));scene.add(m);arcs.push(m);}
    return tween(dur,(k,raw)=>{arcs.forEach((m,i)=>{
        const local=clamp(raw*1.25-i*.16,0,1);
        m.rotation.z=lerp(-1.15,1.15,EASE.outCubic(local))+(i%2?.5:-.2);
        m.material.opacity=.8*Math.sin(Math.PI*local);});},{ease:'linear'})
      .then(()=>arcs.forEach(m=>{scene.remove(m);m.geometry.dispose();m.material.dispose();}));}
  // Sustained beam: soft outer cylinder + pale core, one smooth envelope.
  function beam(from,to,profile,dur){
    dur=dur||(.36+.08*profile.tier);
    if(!THREE||!scene)return wait(dur);
    const a=addY(from,1.35),b=addY(to,1.1);
    const dir=new THREE.Vector3(b.x-a.x,b.y-a.y,b.z-a.z),len=dir.length()||1;
    const mk=(r,color,op)=>{const m=new THREE.Mesh(
      new THREE.CylinderGeometry(r,r,len,14,1,true),
      new THREE.MeshBasicMaterial({color,transparent:true,opacity:0,
        side:THREE.DoubleSide,depthWrite:false}));
      m.position.copy(a).add(b).multiplyScalar(.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.clone().normalize());
      scene.add(m);return[m,op];};
    const parts=[mk(.085*profile.scale,profile.colors.primary,.5),
                 mk(.04*profile.scale,profile.colors.accent,.75)];
    const glow=new THREE.Mesh(new THREE.SphereGeometry(.24*profile.scale,16,12),
      new THREE.MeshBasicMaterial({color:profile.colors.accent,transparent:true,opacity:0,depthWrite:false}));
    glow.position.copy(b);scene.add(glow);
    return tween(dur,k=>{const f=Math.sin(Math.PI*Math.min(1,k*1.05));
        for(const[m,op]of parts)m.material.opacity=op*f;
        glow.material.opacity=.65*f;glow.scale.setScalar(.7+.5*f);},{ease:'linear'})
      .then(()=>{for(const[m]of parts){scene.remove(m);m.geometry.dispose();m.material.dispose();}
        scene.remove(glow);glow.geometry.dispose();glow.material.dispose();});}
  // Ground wave: staggered rings travelling attacker -> target.
  function wave(from,to,profile,dur){
    dur=dur||.5;
    if(!THREE||!scene)return wait(dur);
    const jobs=[];
    for(let i=0;i<3;i++){const at=i*.11;
      const mid={x:lerp(from.x,to.x,.35+i*.3),y:to.y,z:lerp(from.z,to.z,.35+i*.3)};
      jobs.push(wait(at).then(()=>ring(mid,i?profile.colors.secondary:profile.colors.primary,
        (0.8+i*.35)*profile.scale,.42)));}
    return Promise.all(jobs);}
  // Impact: capped burst + tier rings + a few motif shards (gravity, spin).
  function impact(pos,profile,opts){
    opts=opts||{}; const n=Math.round(profile.particles*(opts.light?.45:1));
    const jobs=[burst(pos,profile.colors.primary,n,2.1*profile.scale,.55,1.7)];
    if(!opts.light)for(let i=0;i<profile.rings;i++)
      jobs.push(wait(i*.09).then(()=>ring(pos,i?profile.colors.secondary:profile.colors.primary,
        (1+i*.45)*profile.scale,.5)));
    if(THREE&&scene&&!opts.light){
      const count=profile.tier>=3?10:(profile.tier>=2?7:4),shards=[];
      for(let i=0;i<count;i++){
        const m=new THREE.Mesh(new THREE.OctahedronGeometry(.09*profile.scale),
          new THREE.MeshBasicMaterial({color:i%2?profile.colors.accent:profile.colors.secondary,
            transparent:true,opacity:.85,depthWrite:false}));
        m.position.copy(addY(pos,.7));
        const a=Math.random()*Math.PI*2,r=1.4+Math.random()*1.6;
        shards.push({m,vx:Math.cos(a)*r,vy:2+Math.random()*1.8,vz:Math.sin(a)*r,
          rx:Math.random()*6,rz:Math.random()*6});scene.add(m);}
      let last=0;
      jobs.push(tween(.6,(k,raw)=>{const dt=(raw-last)*.6;last=raw;
        for(const s of shards){s.vy-=6*dt;s.m.position.x+=s.vx*dt;
          s.m.position.y=Math.max(.06,s.m.position.y+s.vy*dt);s.m.position.z+=s.vz*dt;
          s.m.rotation.x+=s.rx*dt;s.m.rotation.z+=s.rz*dt;
          s.m.material.opacity=.85*(1-k);}},
        {ease:'linear'}).then(()=>shards.forEach(s=>{scene.remove(s.m);
          s.m.geometry.dispose();s.m.material.dispose();})));}
    return Promise.all(jobs);}
  // Epic+ windup: contracting ring + rising motes at the attacker.
  function chargeUp(pos,profile){
    if(!profile.charge||profile.windup<=0)return wait(0);
    const jobs=[burst(pos,profile.colors.secondary,12,1.1,profile.windup,2.4)];
    if(THREE&&scene){
      const m=new THREE.Mesh(new THREE.RingGeometry(.86,1,40),
        new THREE.MeshBasicMaterial({color:profile.colors.primary,transparent:true,
          opacity:.65,side:THREE.DoubleSide,depthWrite:false}));
      m.rotation.x=-Math.PI/2;m.position.copy(pos);m.position.y+=.05;scene.add(m);
      jobs.push(tween(profile.windup,k=>{m.scale.setScalar(lerp(1.7,.65,k)*profile.scale);
          m.material.opacity=.65*Math.sin(Math.PI*Math.min(1,k*1.1));})
        .then(()=>{scene.remove(m);m.geometry.dispose();m.material.dispose();}));}
    else jobs.push(wait(profile.windup));
    if(profile.cinematic)jobs.push(column(pos,profile.colors.secondary,profile.windup+.25));
    return Promise.all(jobs);}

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

  // Legendary / fusion arrival: flat card rises and spins centre-stage, arena
  // darkens, element strike hits the lane, camera pushes in + shakes, the
  // FULL 3D form emerges from the light and lands alive, nameplate shows.
  async function legendaryArrival(ev,group,opts){
    opts=opts||{}; group=group||modelOf(ev.uid);
    const pos=posOf(ev.side,ev.lane,ev.slot), col=colorOf(ev.slug);
    const card=opts.card||(ctx.cardMeshFor?ctx.cardMeshFor(ev.slug):null);
    const name=opts.name||ev.name||ev.slug, sub=opts.sub||ev.sub||'LEGENDARY';
    if(group)group.visible=false;
    if(ctx.darken)await tween(.5,k=>ctx.darken(k*.55));
    if(card){card.visible=true; const home=card.position?card.position.clone():null;
      const hs=card.scale?card.scale.x:1;
      await tween(.85,k=>{const e=EASE.outCubic(k);
        if(card.position)card.position.set(lerp(home?home.x:0,pos.x,e),
          lerp(home?home.y:1,pos.y+2.6,e)+Math.sin(k*Math.PI)*.5,lerp(home?home.z:6,pos.z,e));
        if(card.rotation)card.rotation.y=k*Math.PI*4;             // two full spins
        if(card.scale)card.scale.setScalar(hs*lerp(1,1.5,e));});
      await Promise.all([strike(pos,col,.55),shake(.3),zoomTo(.82,.55)]);
      card.visible=false; if(card.rotation)card.rotation.y=0;
      if(home&&card.position)card.position.copy(home); if(card.scale)card.scale.setScalar(hs);
    } else { await Promise.all([strike(pos,col,.55),shake(.3),zoomTo(.82,.55)]); }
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
      shake(.4); // landing thud
      await Promise.all([ring(pos,col,1.9,.6),burst(pos,col,34,3,.75),flashModel(group,col,.4)]);
    } else await burst(pos,col,34,3,.75);
    if(ctx.darken)tween(.8,k=>ctx.darken(.55*(1-k)));
    zoomReset(.9); setIdle(ev.uid,group,{flying:!!ev.flying});}

  // Fusion: both parts spin into each other, aether burst, result arrives.
  async function fusionMerge(ev,groupA,groupB,resultGroup){
    const pos=posOf(ev.side,ev.lane,ev.slot), col=0xa893c4;
    const parts=[groupA,groupB].filter(Boolean);
    const homes=parts.map(g=>g.position?g.position.clone():null);
    await tween(.8,k=>{parts.forEach((g,i)=>{if(!g.position||!homes[i])return;
        const a=k*Math.PI*3+i*Math.PI, r=lerp(1.6,.12,k);
        g.position.set(pos.x+Math.cos(a)*r,pos.y+.4+Math.sin(k*Math.PI)*1.3,pos.z+Math.sin(a)*r);
        if(g.rotation)g.rotation.y+=.35;});},{ease:'inOut'});
    parts.forEach(g=>g.visible=false); shake(.38);
    await Promise.all([burst(pos,col,44,3.4,.9,2.4),ring(pos,col,2.1,.8),strike(pos,col,.5)]);
    await legendaryArrival({...ev,sub:'FUSION LEGENDARIS'},resultGroup,{name:ev.name});}

  // Themed attack for EVERY card. ev: engine attack event (slug, side, lane,
  // slot, targetLane/targetSlot/targetUid, kind 'unit'|'crystal', amount,
  // retaliate?) — faction/rarity/fx/keywords used when present, else resolved
  // from summon memory / catalogue / built-in index. Optional ev.showDamage
  // shows the number here (default: on the following damage event via hit()).
  async function attack(ev,group,targetPos){
    ev=ev||{}; const profile=profileFor(ev);
    group=group||modelOf(ev.uid);
    const home=(group&&group.position)?group.position.clone()
      :posOf(ev.side||0,ev.lane||0,ev.slot||0);
    const tp=targetPos||(ev.kind==='crystal'
      ?crystalPosOf(1-(ev.side||0),ev.targetLane!=null?ev.targetLane:(ev.lane||0))
      :posOf(1-(ev.side||0),ev.targetLane!=null?ev.targetLane:(ev.lane||0),
             ev.targetSlot!=null?ev.targetSlot:(ev.slot||0)));
    logFx('attack',ev,profile,{kind2:ev.kind||'unit',retaliate:!!ev.retaliate});
    const targetGroup=ev.targetUid!=null?modelOf(ev.targetUid):null;
    const defer=!!(ev.deferImpact||ctx.deferImpactToDamage);
    const dimAmt=profile.cinematic&&ctx.darken?(profile.fusion?.2:.16):0;
    if(group&&group.userData){group.userData.animating=true;
      group.userData.pose='attack';group.userData.posePhase=0;}
    try{
      if(dimAmt)tween(.22,k=>ctx.darken(k*dimAmt));
      await chargeUp(home,profile);
      const dir=V(tp.x-home.x,0,tp.z-home.z),len=Math.hypot(dir.x,dir.z)||1;
      const lungeDist=Math.min(1.5,len*.55);
      const lunge=V(home.x+dir.x/len*lungeDist,home.y+.32,home.z+dir.z/len*lungeDist);
      const recoil=V(home.x-dir.x/len*.22,home.y+.1,home.z-dir.z/len*.22);
      const lungeTo=(from,to,dur)=>{const start=group&&group.position
          ?group.position.clone():from;
        return group&&group.position
        ?tween(dur,(k,raw)=>{group.position.lerpVectors(start,to,EASE.inOut(k));
            if(group.userData)group.userData.posePhase=raw;},{ease:'linear'})
        :wait(dur);};
      // One delivery pass; multi-hit cards repeat the strike, overlapped.
      const deliver=async()=>{
        switch(profile.delivery){
          case 'projectile':{
            const back=lungeTo(home,recoil,.12);
            await Promise.all([back,projectile(home,tp,profile)]);
            break;}
          case 'beam':{
            await Promise.all([lungeTo(home,recoil,.14),beam(home,tp,profile)]);
            break;}
          case 'wave':{
            await Promise.all([lungeTo(home,V(home.x+dir.x/len*.5,home.y+.18,
              home.z+dir.z/len*.5),.2),wave(home,tp,profile)]);
            break;}
          case 'strike':{
            await Promise.all([lungeTo(home,recoil,.16),
              strike(tp,profile.colors.primary,.42+.06*profile.tier)]);
            break;}
          case 'lunge':{ // heavy body slam: travel most of the way, land hard
            const slam=V(home.x+dir.x/len*Math.min(2.1,len*.78),home.y+.55,
              home.z+dir.z/len*Math.min(2.1,len*.78));
            await lungeTo(home,slam,.26);
            break;}
          default:{ // slash: lunge in, crescent arc at the target
            await lungeTo(home,lunge,.22);
            await slashArc(tp,home,profile);
          }
        }};
      if(profile.hits>1){
        const jobs=[];
        for(let i=0;i<profile.hits;i++)
          jobs.push(wait(i*.16).then(deliver));
        await Promise.all(jobs);
      } else await deliver();
      cameraPulse('shake',profile.shake*(ev.kind==='crystal'?1.25:1)
        *(ev.retaliate?.7:1),profile);
      if(profile.tier>=2&&!ev.retaliate)cameraPulse('punch',profile.tier,profile);
      const impactJobs=[];
      if(!defer)impactJobs.push(impact(tp,profile));
      else impactJobs.push(ring(tp,profile.colors.primary,.8*profile.scale,.35));
      if(targetGroup)impactJobs.push(flashModel(targetGroup,profile.colors.primary,.3));
      if(ev.showDamage&&ev.amount!=null)
        damageNumber(addY(tp,1.6),'-'+ev.amount,
          profile.tier>=3||ev.amount>=5?'crit':'',ev.amount,profile);
      impactJobs.push(lungeTo(group&&group.position?group.position.clone():home,home,.34));
      await Promise.all(impactJobs);
    }finally{
      if(group&&group.position)group.position.copy(home);
      if(group&&group.userData){group.userData.pose=null;
        group.userData.posePhase=null;group.userData.animating=false;}
      if(dimAmt)tween(.5,k=>ctx.darken(dimAmt*(1-k)));}
    return profile;}

  // Hit reaction for a damage event: themed spark (attacker's element via
  // ev.source slug), knockback + squash, soft flash, damage number hook.
  async function hit(ev,group){
    ev=ev||{}; group=group||modelOf(ev.uid);
    const pos=(group&&group.position)?group.position.clone()
      :posOf(ev.side||0,ev.lane||0,ev.slot||0);
    const profile=profileFor(ev.source?{slug:ev.source}:ev);
    logFx('hit',ev,profile);
    if(!(ev.amount>0)){ // shielded / immune: calm ring + number, no shake
      damageNumber(addY(pos,1.6),'🛡 0','small',0,profile);
      await Promise.all([ring(pos,0xb9b3a4,.8,.4),
        flashModel(group,0xb9b3a4,.25)]);
      return profile;}
    const crit=ev.amount>=5||profile.tier>=3;
    damageNumber(addY(pos,1.6),'-'+ev.amount,crit?'crit':'',ev.amount,profile);
    const jobs=[impact(pos,profile,{light:true}),
      flashModel(group,profile.colors.primary,.3)];
    if(group&&group.position){const home=group.position.clone();
      const back=ev.side?-1:1; // knocked toward own side, away from attacker
      const s0=group.scale?group.scale.x:1;
      if(group.userData){group.userData.pose='hit';group.userData.posePhase=0;}
      jobs.push(tween(.34,(k,raw)=>{const f=Math.sin(Math.PI*raw);
          group.position.z=home.z+back*f*.36;
          group.position.y=home.y+f*.1;
          if(group.scale)group.scale.set(s0*(1+f*.07),s0*(1-f*.1),s0*(1+f*.07));
          if(group.userData)group.userData.posePhase=raw;},{ease:'linear'})
        .then(()=>{group.position.copy(home);
          if(group.scale)group.scale.setScalar(s0);
          if(group.userData){group.userData.pose=null;group.userData.posePhase=null;}}));}
    cameraPulse('shake',Math.min(.2,.05+ev.amount*.018+profile.tier*.015),profile);
    await Promise.all(jobs);
    return profile;}

  async function death(ev,group){
    group=group||modelOf(ev.uid); clearIdle(ev.uid);
    const pos=posOf(ev.side,ev.lane,ev.slot), profile=profileFor(ev);
    logFx('death',ev,profile);
    if(group){const s=group.scale?group.scale.x:1;
      await Promise.all([burst(pos,profile.colors.secondary,30,2.2,.8,2.2),
        ring(pos,profile.colors.primary,1.2,.7),
        flashModel(group,profile.colors.accent,.5),
        tween(.65,k=>{if(group.scale)group.scale.setScalar(s*(1-k*.92));
          if(group.position)group.position.y=pos.y-k*.5;
          if(group.rotation)group.rotation.y+=.12;})]);
      group.visible=false; if(group.scale)group.scale.setScalar(s);}
    else await burst(pos,profile.colors.secondary,24,2,.7);}

  // Spells/artefacts/hero powers: same themed delivery, cast at the lane.
  async function spellFx(ev){
    ev=ev||{}; const profile=profileFor(ev);
    logFx('spell',ev,profile);
    const from=posOf(ev.side||0,ev.lane||0,0);
    const to=posOf(1-(ev.side||0),ev.lane||0,0);
    await chargeUp(from,profile);
    if(profile.delivery==='wave')await wave(from,to,profile,.55);
    else if(profile.delivery==='beam')await beam(from,to,profile);
    else if(profile.delivery==='projectile')await projectile(from,to,profile);
    else if(profile.delivery==='strike')
      await strike(to,profile.colors.primary,.45+.05*profile.tier);
    else await slashArc(to,from,profile,.4);
    cameraPulse('shake',profile.shake,profile);
    await impact(to,profile);
    return profile;}
  async function crystalHit(ev){
    ev=ev||{}; const profile=profileFor(ev.source?{slug:ev.source}:ev);
    logFx('crystalHit',ev,profile);
    const pos=crystalPosOf(ev.side||0,ev.lane||0);
    if(ev.amount!=null)damageNumber(addY(pos,1.4),'💎 -'+ev.amount,
      profile.tier>=3?'crit':'',ev.amount,profile);
    cameraPulse('shake',Math.max(.14,profile.shake*1.2),profile);
    await Promise.all([impact(pos,profile),
      flashModel(modelOf('crystal:'+ev.side+':'+ev.lane),profile.colors.primary,.4)]);
    return profile;}

  // ---- idle hooks ---------------------------------------------------------
  function setIdle(uid,group,opts){ if(!group||uid==null)return;
    idles.set(uid,{group,flying:!!(opts&&opts.flying),
      baseY:group.position?group.position.y:0,
      baseRotY:group.rotation?group.rotation.y:0,
      baseScale:group.scale?group.scale.x:1,
      phase:Math.random()*Math.PI*2,speed:1.5+Math.random()*.7});}
  function clearIdle(uid){idles.delete(uid);}

  // ---- engine event-log playback ------------------------------------------
  const isLegendary=ev=>ev.fusion||/legendary/i.test(ev.rarity||'')
    ||profileFor(ev).tier>=4;
  async function playEvent(ev){
    switch(ev.type){
      case 'summon':{
        if(ev.uid!=null)known.set(ev.uid,{slug:ev.slug,rarity:ev.rarity,
          keywords:ev.keywords,fusion:ev.fusion});
        return isLegendary(ev)?legendaryArrival(ev):summon(ev);}
      case 'arrival': return wait(.01); // summon already plays the arrival
      case 'fusionStart':{
        if(ev.uid!=null)known.set(ev.uid,{slug:ev.slug,fusion:true});
        return fusionMerge(ev,modelOf(ev.uidA),modelOf(ev.uidB),modelOf(ev.uid));}
      case 'attack': return attack(ev);
      case 'damage': return hit(ev);
      case 'death': return death(ev);
      case 'spell': case 'artefact': case 'hero': return spellFx(ev);
      case 'crystalDamage': return crystalHit(ev);
      case 'lifeDamage':{
        const p=profileFor(ev.source?{slug:ev.source}:ev);
        damageNumber(addY(crystalPosOf(ev.side,1),1.4),'❤ -'+ev.amount,'',
          ev.amount,p);
        cameraPulse('shake',.16,p); return wait(.25);}
      case 'healUnit': case 'healCrystal': case 'healLife': case 'revive': {
        const p=posOf(ev.side,ev.lane||0,ev.slot||0);
        if(ev.amount!=null)damageNumber(addY(p,1.5),'+'+ev.amount,'heal',ev.amount,null);
        return Promise.all([ring(p,0x93b89a,1.1,.6),burst(p,0x93b89a,16,1.4,.6,2.2)]);}
      case 'burnTick': case 'poisonTick': case 'poison':{
        const g=modelOf(ev.uid),p=g&&g.position?g.position.clone()
          :posOf(ev.side||0,ev.lane||0,ev.slot||0);
        const prof=resolveAttackProfile(
          ev.type==='burnTick'?'pemanah-api':'naga-sungai',cardInfo);
        if(ev.amount!=null)damageNumber(addY(p,1.5),
          (ev.type==='burnTick'?'🔥 -':'☠ -')+ev.amount,'small',ev.amount,prof);
        return burst(p,prof.colors.primary,12,1.3,.45,1.6);}
      case 'freeze': case 'frozenSkip': case 'root': case 'debuff': case 'buff':
      case 'shieldBlock': case 'immune': case 'lastStand': case 'split':
      case 'pull': case 'move': {
        const p=posOf(ev.side,ev.lane||0,ev.slot||0);
        const col=ev.type==='freeze'||ev.type==='frozenSkip'?0xa8c8d8:colorOf(ev.slug);
        return Promise.all([ring(p,col,.9,.45),
          flashModel(modelOf(ev.uid),col,.35)]);}
      default: return wait(.05); // draw/turnStart/combat*/win: HUD-only
    }}
  async function playEvents(events){ // sequential: log order = visual order
    for(const ev of events||[]) await playEvent(ev);}

  return {update,tween,wait,timeline,seq,shake,zoomTo,zoomReset,
    ring,burst,strike,column,flashModel,
    projectile,slashArc,beam,wave,impact,chargeUp,
    summon,legendaryArrival,fusionMerge,attack,hit,death,spellFx,crystalHit,
    setIdle,clearIdle,playEvent,playEvents,EASE,
    attackProfile:profileFor,fxLog,
    get lastProfile(){return lastProfile;},
    get busy(){return tweens.size>0;}};
}
const ANIM={createAnimator,EASE,resolveAttackProfile,attackCoverage,
  ELEMENT_THEMES,FACTION_THEMES,RARITY_TIER,TIER_PARAMS,CARD_INDEX};
if(typeof module!=='undefined'&&module.exports)module.exports=ANIM;
else (window.AD=window.AD||{}).ANIM=ANIM;
})();
