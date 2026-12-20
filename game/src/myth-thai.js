// Aether Duel — expansion mythology: Thai (8 cards).
// Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Units + 1 Spell + 1 Artefact.
// Schema matches game/src/cards.js. Balance: value = atk + hp*0.8 +
// effectValue; budget = cost*2.1 + 0.6; every ratio 0.90-1.10
// (validateExpansion() recomputes; table in docs/myth-thai.md).
// Slugs: thai-hanuman / thai-garuda are prefixed because the bare slugs
// belong to the earlier Hindu set (myth-hindu-china-aztec.js).
// RESEARCH FIRST (Gun): RESEARCH[id] = canonical form researched before
// art/model; ART_SPECS (2D) and MODEL_SPECS/buildModel (3D) follow it.
// Respectful limits are binding: Phra Ram/Mae Thorani are venerated,
// Garuda must NOT copy Thailand's regulated royal/state emblem
// (Phra Khrut Pha frontal heraldic pose), no Buddha image, no sacred
// text baked into art, no caricature. Coordinator integration: append
// CARDS, merge FACTIONS/HERO_POWERS/VOICES/ARENAS, add FUSIONS recipes
// into existing fusion pool, register buildModel(slug, THREE).
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_THAI = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = { Thai: { name: 'Thai', god: 'Phra Ram', color: '#2e9e6b',
  hero: { name: 'Panah Dharma', cost: 2,
    desc: '2 damage ke unit musuh terkuat. Tanpa unit musuh: sembuhkan kristalmu terlemah 2.' } } };
var HERO_POWERS = { Thai: FACTIONS.Thai.hero };
var RARITIES = ['Common','Rare','Epic','Legendary'];
var TYPES = ['Unit','Spell','Artefact','Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// Voice profiles, audio.js VOICES-compatible {f:Hz,t:waveform}+character.
// Procedural tones only; no imitation of chanting/sacred recitation.
var VOICES = {
  Thai:        { f: 165, t: 'sine',     character: 'warm, measured, khon-narrator clarity (no chant imitation)' },
  'phra-ram':  { f: 147, t: 'triangle', character: 'calm princely tenor, precise, unhurried' },
  'mae-thorani':{ f: 220, t: 'sine',    character: 'gentle maternal alto, water-soft, dignified' },
  'thai-hanuman':     { f: 196, t: 'square',   character: 'bright agile tenor, playful but never mocking' },
  'thai-garuda':      { f: 110, t: 'sawtooth', character: 'deep resonant eagle cry edge, regal' },
  'phaya-nak': { f: 73,  t: 'sine',     character: 'river-deep rumble, slow swell' },
  kinnari:     { f: 330, t: 'sine',     character: 'clear songbird soprano, musical' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses engine keys; new: spellHimmapan, artTriPhet, hanumanWind,
// garudaHunt, phraRamArrow, thoraniFlood (nearest existing noted in docs).
var RAW = [
  ['kinnari','Kinnari','Penyanyi Himmapan','Thai','Common','Unit',2,2,3,0.6,
    'Terbang: lewati unit darat','flying',['flying'],'kinnari',0.38,
    'Lagunya menyeberang antara dunia manusia dan hutan ajaib.'],
  ['hujan-bunga-himmapan','Hujan Bunga Himmapan','Karunia Hutan Ajaib','Thai','Common','Spell',3,0,0,6.6,
    'Sembuhkan kristal 2, unitmu +1 HP','spellHimmapan',['heal','buff'],'spell-himmapan-flowers',0.45,
    'Bunga jatuh tanpa angin. Hutan sedang memberi restu.'],
  ['phaya-nak','Phaya Nak','Penjaga Sungai Mekong','Thai','Rare','Unit',5,4,7,1.8,
    'Arus penjaga: tarik musuh ke jalurnya, kunci 1 ronde','pull',['pull','root'],'naga-five-head',0.42,
    'Ia menjaga tangga menuju tempat suci, dan sungai menuju pulang.'],
  ['tri-phet','Tri Phet','Trisula Berlian Hanuman','Thai','Rare','Artefact',4,0,0,8.2,
    'Unit Thai +1 ATK','artTriPhet',['buff'],'artefact-trident',0.45,
    'Hadiah dari langit, dipegang tangan yang setia.'],
  ['thai-hanuman','Hanuman','Kera Putih Ramakien','Thai','Epic','Unit',6,6,6,2.4,
    'Angin menghidupkan: bangkit lemah sekali, serangan ganda sekali','hanumanWind',['revive','double'],'thai-hanuman-white',0.36,
    'Putih bulunya, terang akalnya, setia langkahnya.'],
  ['thai-garuda','Garuda','Raja Burung Himmapan','Thai','Epic','Unit',6,5,6,3.2,
    'Terbang: lewati unit darat, buru unit terlemah','garudaHunt',['flying','hunt'],'thai-garuda-flight',0.36,
    'Sayapnya membuka langit. Naga pun menunduk di sungai.'],
  ['phra-ram','Phra Ram','Pangeran Ayodhya','Thai','Legendary','Unit',8,6,7,4.6,
    'Panah dharma: 3 damage ke satu jalur','phraRamArrow',['crystal-damage'],'phra-ram-archer',0.34,
    'Busurnya tenang. Sasarannya tidak pernah ragu.'],
  ['mae-thorani','Mae Thorani','Ibu Bumi, Saksi Kebaikan','Thai','Legendary','Unit',7,4,8,4.4,
    'Air saksi bumi: 2 damage + dorong satu jalur, sembuhkan kristal 2','thoraniFlood',['pull','heal'],'mae-thorani',0.36,
    'Ia memeras rambutnya, dan bumi sendiri yang bersaksi.']
];
var CARDS = RAW.map(function (r) {
  return { id: r[0], slug: r[0], name: r[1], epithet: r[2], faction: r[3],
    rarity: r[4], type: r[5], cost: r[6], atk: r[7], hp: r[8],
    effectValue: r[9], effect: r[10], fx: r[11], keywords: r[12],
    model: r[13], artFocus: { x: 0.5, y: r[14] }, flavour: r[15],
    art: 'assets/art/' + r[0] + '.jpg',
    cardArt: 'assets/cards/' + r[0] + '.jpg',
    legendaryArrival: r[4] === 'Legendary' };
});
var byId = {}; CARDS.forEach(function (c) { byId[c.id] = c; });

// Cross-mythology fusion recipes into the EXISTING fusion pool (no new
// fusion cards/art). Invented combinations, labelled as such.
var FUSIONS = [
  { id: 'naga-aether', home: 'Thai', recipe: ['phaya-nak', 'pegasus'],
    minCombinedCost: 7, energyCost: 1,
    note: 'INVENTED fusion Thai x Olympus: river Naga + winged horse' },
  { id: 'griffin-badai', home: 'Thai', recipe: ['thai-garuda', 'kinnari'],
    minCombinedCost: 7, energyCost: 1,
    note: 'INVENTED fusion Thai x Thai sky: Garuda + Kinnari (both Himmapan winged)' },
  { id: 'ksatria-eclipse', home: 'Thai', recipe: ['thai-hanuman', 'achilles'],
    minCombinedCost: 8, energyCost: 1,
    note: 'INVENTED fusion Thai x Olympus: white monkey general + Greek hero' }
];

// Arena in arenas.js palette format. Pillars on existing rim/plinth system,
// symmetric, following lanes, plinths sunk into floor, never in a lane or
// before a crystal. No Buddha image, no royal Garuda emblem, no temple
// replica: Himmapan river-stair fantasy only.
var ARENAS = {
  himmapan: { id: 'himmapan', name: 'Tangga Naga Himmapan',
    unlock: 'Menang melawan kubu Thai',
    sky: { low: [0.10,0.28,0.24], mid: [0.42,0.68,0.52], top: [0.96,0.86,0.58],
           sunDir: [-0.5,0.35,-0.8], sunCol: [1.0,0.88,0.6] },
    fog: { color: 0x2e5e4a, near: 40, far: 128 },
    hemi: [0xd8f0d8, 0x1e3428, 1.05],
    sun: [0xffe8b0, 3.0, -22, 26, -26], fill: [0x8fd8c8, 0.5],
    stone: { h: 150, s: 14, l: 38 }, marble: '#2e4a3e',
    rock: { h: 150, s: 18, l: 26 },
    trim: 0xd9a83f, trimEmissive: 0x5a3805, rune: '160,255,200',
    heart: 0x5ee8a8, heartEmissive: 0x1fa85e, flame: 0xffb45e,
    flameLight: 0xffc078, clouds: 0xe8f4dc, cloudOpacity: 0.45,
    ambient: 'wisps', pillarH: 1.08, lintel: true,
    props: ['emerald Naga balustrade silhouettes flanking far rim (abstract, 5-head flare, not a temple copy)',
            'lotus pond discs + lily pads at floor edge', 'Himmapan rain-tree canopy silhouettes on rim rocks',
            'falling gold flower petals (particle ambience)', 'river mist band behind opponent crystals'],
    pillars: 'dark green stone, gold lai-kanok-inspired abstract flame trim (no sacred text/motif copy), lotus capitals, warm braziers on sunk plinths' }
};
var ARENA_LIST = [{ id: 'himmapan', name: ARENAS.himmapan.name,
  unlock: ARENAS.himmapan.unlock }];

// ---- Research sheet: canonical form BEFORE art/model (Gun rule). ----
var RESEARCH = {
 kinnari:{form:'Female kinnara of Himmapan/Himavanta; Manora (Manohara) is the famous Thai heroine of Sudhana Jataka',head:'young woman head, dark hair in topknot with gold ornament',body:'human female torso/arms in modest angel-like Thai costume; lower body bird (swan/goose)',limbs:'human arms; wings at back/shoulders, feathered tail, bird legs/feet',clothing:'modest gold-green sabai-style top and sash, never sexualised',weapons:'none; music/song',symbols:'Himmapan forest, lotus pond',colours:'gold, emerald, cream feathers',variants:'male = kinnara/kinnon; Indian forms differ (horse-bird) — Thai form is half-maiden half-goose (Wat Phra Kaew golden figures)',limits:'not an apsara (no bird lower body = wrong); modest dress',mustNotChange:'woman upper + bird lower/wings/tail/feet'},
 'hujan-bunga-himmapan':{form:'INVENTED spell set in Himmapan forest (no deity depicted)',head:'none (spell)',body:'falling gold/pink celestial flowers over lotus pond and rain trees',limbs:'none',clothing:'none',weapons:'none',symbols:'lotus, Himmapan canopy',colours:'emerald, gold, soft pink',variants:'none claimed',limits:'labelled invented spell; no sacred rite depicted',mustNotChange:'flower rain, lotus pond, no figure'},
 'phaya-nak':{form:'Phaya Nak, great Naga: sacred serpent protector of Thai Buddhist iconography, Mekong guardian, Mucalinda sheltering Buddha (Buddha NOT depicted)',head:'FIVE heads (odd counts 1/3/5/7/9 canonical; 5 = significant commission), flame-crested crowns, open mouths, fangs, forked tongues, heads splayed like peacock tail',body:'long undulating serpent body, emerald scales, gold belly/collar',limbs:'NO wings, NO legs (Thai Naga is a serpent, not a Western/Chinese dragon)',clothing:'none; gold collar of stylised scales',weapons:'none; guardian presence',symbols:'river, temple stair balustrade (abstract), lotus',colours:'emerald green, gold',variants:'Lanna compressed/angular, Isan Khmer proportions, Central Rattanakosin slender flame-tipped — use Central Thai',limits:'protector, never evil dragon; no Buddha figure on coils',mustNotChange:'5 flame-crested heads, serpent body, no wings/legs'},
 'tri-phet':{form:'Tri Phet (diamond trident), one of three divine weapons Phra Isuan (Shiva) gave via Phra Phai (wind) at Hanuman conception in Ramakien; khon Hanuman carries the trident',head:'none (artefact)',body:'golden three-pronged trident, central prong tallest, diamond-bright tips',limbs:'long shaft, small crossguard',clothing:'none',weapons:'itself',symbols:'wind swirl, white fur tuft at base (abstract)',colours:'gold, diamond white-blue',variants:'Hanuman also has mace (khatha) and crystal discus — artefact shows trident only',limits:'artefact still life, no deity hand',mustNotChange:'exactly 3 prongs, gold, diamond tips'},
 'thai-hanuman':{form:'Thai Ramakien Hanuman: white monkey (ling phueak) general of Phra Ram, son of Nang Sawaha and Phra Phai the wind; distinct from Indian Ramayana Hanuman (Thai form is clever, playful, amorous in text — card keeps heroic/playful, no romance)',head:'WHITE monkey face, open mouth with teeth, crystal fang in palate (hinted, not grotesque), gold coronet, earrings, diamond hair',body:'white-furred monkey warrior, agile khon dancer posture',limbs:'monkey arms/legs, long tail; TWO arms in normal form (4 faces/8 arms is the display form at birth/battle — not base card)',clothing:'khon-style gold-red patterned lower garment, chest ornament, armlets',weapons:'Tri Phet trident (and mace in lore)',symbols:'wind swirls (revives through wind), clouds',colours:'white fur, gold, red accents',variants:'shapeshifter/invisible in lore; base = white warrior form',limits:'heroic, never comic-grotesque caricature; no sacred amulet copy',mustNotChange:'white fur/face, gold coronet, open mouth, tail, trident'},
 'thai-garuda':{form:'Garuda / Phra Khrut: king of birds, Vishnu (Phra Narai) mount, Naga enemy, Himmapan being in Traiphum',head:'eagle head, hooked beak, fierce eye, feather crest (NO royal chada crown)',body:'muscular human male torso, feathered shoulders',limbs:'human arms, great spread wings, bird legs with talons, tail feathers',clothing:'simple draped lower cloth, plain gold armlets',weapons:'talons, strength',symbols:'sky, sun, river below with Naga silhouette far beneath',colours:'golden-red plumage, bronze skin',variants:'temple Garuda vs STATE emblem: Phra Khrut Pha (1911, Rama VI) frontal heraldic Garuda is Thailand national/royal emblem, use regulated (Royal Warrant, 1991 Act)',limits:'BINDING: 3/4 flight pose, never frontal heraldic emblem pose, no crown, no royal seal/warrant implication, no text',mustNotChange:'eagle head/beak, human torso, wings, talon legs, in flight'},
 'phra-ram':{form:'Phra Ram, hero of Ramakien (Thai national epic, Rama I recension), avatar of Vishnu/Phra Narai, prince of Ayodhya, husband of Nang Sida, foe of Thotsakan',head:'GREEN complexion face (Thai depiction; khon mask green + gold chada, or unmasked with chada), tall pointed gold chada crown',body:'celestial prince, dignified khon posture',limbs:'TWO arms drawing bow in prince form (four arms = divine Phra Narai form in some Thai depictions — variant noted, not used)',clothing:'elaborate gold-patterned royal garments, ornamental jewellery, sash',weapons:'bow and arrow (magical arrow from Shiva in lore)',symbols:'Ayodhya palace silhouette far behind, gold light',colours:'green skin, gold, deep red/green garments',variants:'puppetry white complexion, divine Narai purple — card uses mural/khon green',limits:'venerated ideal king; dignified, no caricature, no modern royal likeness',mustNotChange:'green skin, gold chada, bow drawn, royal garments'},
 'mae-thorani':{form:'Phra Mae Thorani (Vasundhara/Dharani), earth goddess of Theravada Southeast Asia; witnessed Buddha merit, wrung hair-water to wash away Mara army (Pathomsomphot); venerated today, waterworks emblem',head:'young woman, long black hair partly unbound, serene face, gold headdress',body:'beautiful woman rising from earth/lotus, modest traditional dress',limbs:'both hands twisting/wringing long hair to one side, torrent of water pouring from hair',clothing:'modest gold-green traditional Thai dress, sash, jewellery',weapons:'none; water of generosity (dana parami)',symbols:'lotus, earth mound, flood water, bodhi leaves at edge (NO Buddha, NO Mara figures)',colours:'gold, emerald, deep blue water, black hair',variants:'Khmer Preah Thorani, Burmese Wathondara, Lao forms share hair-wringing gesture (no Indian precedent)',limits:'venerated goddess: modest, serene, never sexualised/pin-up, no Buddha/Mara depiction, no logo copy',mustNotChange:'wringing long hair with both hands, water torrent, modest dress, serene'}
};

// ---- 2D art specs (flat hand card, painterly, anti-AI-slop QC). ----
var ART_SPECS = {
 kinnari:'3/4 flight over lotus pond, woman torso + swan lower body/wings/tail, modest gold-green costume, singing pose, one light source, clean hands',
 'hujan-bunga-himmapan':'no figure; gold-pink flower rain over emerald lotus pond, rain-tree canopy, soft dawn light',
 'phaya-nak':'river surface, 5 flame-crested heads splayed, emerald undulating coils, gold collar, lotus, mist; no wings, no Buddha',
 'tri-phet':'still life: golden 3-prong trident upright on dark stone, diamond tips glowing, wind swirl, white fur tuft at base',
 'thai-hanuman':'white monkey warrior mid-leap on clouds, gold coronet, khon garment, Tri Phet in hand, tail curled, playful-heroic grin, correct monkey anatomy',
 'thai-garuda':'3/4 flight (NOT frontal emblem), eagle head, human torso, spread golden-red wings, talon legs, river far below',
 'phra-ram':'green-skinned prince drawing long bow, tall gold chada, patterned royal garments, Ayodhya silhouette, dignified profile-3/4',
 'mae-thorani':'serene woman on lotus/earth mound wringing long black hair with both hands, blue torrent pouring, modest gold-green dress, bodhi leaves, no other figures'
};
var MODEL_SPECS = {
 kinnari:{plan:'kinnari',aura:0xffd890}, 'hujan-bunga-himmapan':{plan:'spell',aura:0xffc8d8},
 'phaya-nak':{plan:'naga',aura:0x5ee8a8}, 'tri-phet':{plan:'artefact',aura:0xc8e8ff},
 'thai-hanuman':{plan:'thai-hanuman',aura:0xffffff}, 'thai-garuda':{plan:'thai-garuda',aura:0xffb060},
 'phra-ram':{plan:'phraram',aura:0xa8e8a0}, 'mae-thorani':{plan:'thorani',aura:0x6fc8e8}
};
var RARITY_SCALE = { Common:0.78, Rare:0.95, Epic:1.18, Legendary:1.45 };

// ---- 3D: living procedural model matching art/research. No BoxGeometry.
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown Thai card ' + id);
  var anim = [], parts = {}, meshes = 0;
  var root = new THREE.Group(); root.name = 'model-' + id;
  function mat(c,o){o=o||{};return new THREE.MeshStandardMaterial({color:c,
    roughness:o.rough!=null?o.rough:0.65,metalness:o.metal||0,
    emissive:o.emissive||0,emissiveIntensity:o.ei||0,
    transparent:!!o.opacity,opacity:o.opacity||1,
    side:o.side?THREE.DoubleSide:THREE.FrontSide});}
  function add(p,g,m,x,y,z,sx,sy,sz,rx,ry,rz){var q=new THREE.Mesh(g,m);
    q.position.set(x||0,y||0,z||0);q.scale.set(sx==null?1:sx,sy==null?1:sy,sz==null?1:sz);
    q.rotation.set(rx||0,ry||0,rz||0);q.castShadow=true;q.receiveShadow=true;
    p.add(q);meshes++;return q;}
  var SPH=new THREE.SphereGeometry(1,18,13),CONE=new THREE.ConeGeometry(1,1,14),
      TOR=new THREE.TorusGeometry(1,0.12,10,36);
  function ell(p,m,x,y,z,sx,sy,sz,rx,ry,rz){return add(p,SPH,m,x,y,z,sx,sy,sz,rx,ry,rz);}
  function seg(p,a,b,r1,r2,m){var va=new THREE.Vector3(a[0],a[1],a[2]),
    vb=new THREE.Vector3(b[0],b[1],b[2]),d=vb.clone().sub(va),len=d.length();
    var q=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,len,10),m);
    q.position.copy(va).add(vb).multiplyScalar(0.5);
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
    q.castShadow=true;p.add(q);meshes++;return q;}
  function tube(p,pts,r,m){var c=new THREE.CatmullRomCurve3(pts.map(function(q){
    return new THREE.Vector3(q[0],q[1],q[2]);}));
    var q=new THREE.Mesh(new THREE.TubeGeometry(c,28,r,9,false),m);
    q.castShadow=true;p.add(q);meshes++;return q;}
  function lathe(p,prof,m,x,y,z,sx,sy,sz){var g=new THREE.LatheGeometry(
    prof.map(function(q){return new THREE.Vector2(q[0],q[1]);}),26);
    return add(p,g,m,x,y,z,sx,sy,sz);}
  function grp(p,x,y,z){var g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g;}
  var GOLD=mat(0xd9a83f,{metal:0.75,rough:0.35}),EMER=mat(0x1e8a5a,{rough:0.5}),
      CREAM=mat(0xf4ead2,{rough:0.85}),SKIN=mat(0xc89870,{rough:0.6}),
      HAIR=mat(0x181210,{rough:0.9}),WHITE=mat(0xf6f2e8,{rough:0.9}),
      RED=mat(0xa82e22,{rough:0.8}),WATER=mat(0x2e8ab8,{rough:0.25,opacity:0.88});
  function wing(p,side,color,scale,y){var w=grp(p,side*0.2,y||1.3,-0.14),m=mat(color,{rough:0.8});
    for(var i=0;i<6;i++){var t=i/5;ell(w,m,side*(0.2+t*0.62)*scale,(0.36-t*t*0.55)*scale,
      -0.05-t*0.08,0.36*scale,0.09*scale,0.2*scale,0,side*-0.25,side*(0.7-t*0.8));}
    anim.push(function(t){w.rotation.z=side*(0.1+Math.sin(t*2.8)*0.18);});return w;}
  function chada(p,s){lathe(p,[[0.2,0],[0.17,0.14],[0.12,0.34],[0.06,0.58],[0.015,0.82]],
    GOLD,0,0.12,0,s,s,s);ell(p,mat(0xc82e3a,{emissive:0x5a0a12,ei:0.6}),0,0.2*s,0.17*s,0.05,0.06,0.04);}
  function waterDisc(){var d=lathe(root,[[0.01,0],[0.8,0.01],[0.88,0.07],[0.7,0.12],[0.01,0.13]],WATER,0,0,0);
    anim.push(function(t){var s=1+Math.sin(t*2.1)*0.025;d.scale.set(s,1,s);});}
  function lotus(p,x,z,s){var g=grp(p,x,0.1,z);
    for(var i=0;i<6;i++){var a=i/6*Math.PI*2;
      ell(g,mat(0xe88ab0,{rough:0.7}),Math.cos(a)*0.16*s,0.06,Math.sin(a)*0.16*s,
        0.13*s,0.06*s,0.09*s,Math.sin(a)*0.5,0,-Math.cos(a)*0.5);}
    ell(g,mat(0xffd060,{emissive:0x8a5a10,ei:0.5}),0,0.1,0,0.09*s,0.08*s,0.09*s);return g;}
  function aura(color){var n=42,pos=new Float32Array(n*3);
    for(var i=0;i<n;i++){var a=i/n*Math.PI*2;pos[i*3]=Math.cos(a)*0.95;
      pos[i*3+1]=(i%7)/7*1.5;pos[i*3+2]=Math.sin(a)*0.95;}
    var g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    var pts=new THREE.Points(g,new THREE.PointsMaterial({color:color,size:0.055,
      transparent:true,opacity:0.85}));pts.position.y=0.12;root.add(pts);parts.aura=pts;
    anim.push(function(t){pts.rotation.y=t*0.55;pts.position.y=0.12+Math.sin(t*1.7)*0.05;});}
  function womanTorso(g,cloth,skin){lathe(g,[[0.34,0],[0.36,0.3],[0.26,0.62],[0.3,0.95],[0.3,1.12],[0.16,1.28]],
      cloth,0,0.37,0,1,1,0.82);
    seg(g,[-0.28,1.42,0],[-0.52,0.95,0.18],0.08,0.06,skin);
    seg(g,[0.28,1.42,0],[0.52,0.95,0.18],0.08,0.06,skin);
    var hd=grp(g,0,1.82,0);parts.head=hd;ell(hd,skin,0,0,0,0.19,0.23,0.2);
    ell(hd,HAIR,0,0.1,-0.06,0.21,0.2,0.2);ell(hd,HAIR,0,0.3,-0.02,0.11,0.11,0.11);
    add(hd,TOR,GOLD,0,0.22,0,0.15,0.15,0.15,Math.PI/2);
    anim.push(function(t){hd.rotation.y=Math.sin(t*0.9)*0.14;});return hd;}

  var body=grp(root,0,0,0);parts.body=body;
  if (spec.plan==='kinnari'){waterDisc();lotus(root,0.55,0.4,0.8);lotus(root,-0.6,0.3,0.6);
    var g=grp(body,0,0.25,0);womanTorso(g,EMER,SKIN);
    ell(g,CREAM,0,0.42,-0.05,0.34,0.3,0.48,0.35); // bird lower body
    for(var i=-2;i<=2;i++)ell(g,mat(0xe8d8a8,{rough:0.85}),i*0.13,0.3,-0.55,0.1,0.05,0.42,0.7,0,i*0.18); // tail
    [-1,1].forEach(function(sd){seg(g,[sd*0.16,0.25,0.15],[sd*0.2,-0.18,0.2],0.045,0.035,mat(0xc89850));
      add(g,CONE,mat(0xc89850),sd*0.2,-0.22,0.3,0.06,0.18,0.06,Math.PI/2);wing(g,sd,0xf0e2c0,0.95,1.35);});
    anim.push(function(t){g.position.y=0.25+Math.sin(t*2.2)*0.07;g.rotation.z=Math.sin(t*1.6)*0.04;});
  } else if (spec.plan==='spell'){waterDisc();lotus(root,0,0.25,1.2);lotus(root,0.6,-0.2,0.8);lotus(root,-0.6,-0.15,0.7);
    var fl=grp(body,0,0,0);parts.flowers=fl;
    for(var j=0;j<26;j++){var a=j*2.4,r=0.25+(j%5)*0.16;
      ell(fl,mat(j%3?0xffc8d8:0xffd890,{rough:0.7,emissive:j%3?0x6a2a3a:0x6a4a10,ei:0.35}),
        Math.cos(a)*r,0.5+(j%7)*0.22,Math.sin(a)*r,0.09,0.04,0.09,0.4,a,0.3);}
    tube(body,[[-0.75,0, -0.45],[-0.8,0.9,-0.5],[-0.45,1.55,-0.4]],0.09,mat(0x4a3422,{rough:0.95}));
    ell(body,EMER,-0.4,1.75,-0.4,0.62,0.36,0.5);ell(body,mat(0x2e7a4a,{rough:0.9}),0.15,1.9,-0.5,0.55,0.32,0.45);
    anim.push(function(t){fl.rotation.y=t*0.5;fl.position.y=Math.sin(t*1.8)*0.06;});
  } else if (spec.plan==='naga'){waterDisc();lotus(root,0.7,0.45,0.7);
    tube(body,[[0,0.18,-0.75],[0.55,0.22,-0.3],[-0.5,0.24,0.15],[0.3,0.3,0.45],[0,0.75,0.25]],0.21,EMER);
    tube(body,[[0,0.75,0.25],[0,1.15,0.1],[0,1.45,0]],0.19,EMER);
    add(body,TOR,GOLD,0,1.32,0.03,0.24,0.24,0.24,Math.PI/2); // scale collar
    for(var h=-2;h<=2;h++){var hg=grp(body,h*0.34,1.62+ (2-Math.abs(h))*0.14,0);
      ell(hg,EMER,0,0,0.05,0.17,0.19,0.26);
      ell(hg,mat(0xd8b060,{rough:0.6}),0,-0.09,0.24,0.12,0.08,0.16); // jaw
      add(hg,CONE,GOLD,0,0.34,-0.05,0.09,0.42,0.05,-0.35,0,0); // flame crest
      [-1,1].forEach(function(sd){ell(hg,mat(0xff4030,{emissive:0x8a1008,ei:0.8}),sd*0.1,0.07,0.24,0.035,0.045,0.03);
        add(hg,CONE,WHITE,sd*0.07,-0.16,0.32,0.025,0.12,0.025,Math.PI);}); // fangs
      tube(hg,[[0,-0.12,0.36],[0,-0.16,0.52],[0.05,-0.14,0.62]],0.018,RED); // forked tongue hint
      (function(hg2,ph){anim.push(function(t){hg2.rotation.z=Math.sin(t*1.7+ph)*0.09;
        hg2.position.y+=Math.sin(t*2+ph)*0.0006;});})(hg,h);}
    anim.push(function(t){body.rotation.y=Math.sin(t*0.8)*0.1;});
  } else if (spec.plan==='artefact'){
    lathe(body,[[0.55,0],[0.5,0.12],[0.38,0.3],[0.42,0.42]],mat(0x3a4a42,{rough:0.9}),0,0,0);
    ell(body,WHITE,0,0.46,0.18,0.3,0.12,0.2); // white fur tuft
    seg(body,[0,0.4,0],[0,1.55,0],0.045,0.04,GOLD);
    [-0.34,0,0.34].forEach(function(x,i){var top=i===1?2.25:2.0;
      tube(body,[[0,1.5,0],[x*0.7,1.68,0],[x,1.85,0]],0.035,GOLD);
      seg(body,[x,1.82,0],[x,top-0.18,0],0.032,0.02,GOLD);
      add(body,CONE,mat(0xe8f4ff,{metal:0.4,rough:0.2,emissive:0x4a7aa8,ei:0.7}),
        x,top-0.02,0,0.07,0.34,0.07);});
    add(body,TOR,GOLD,0,1.45,0,0.16,0.16,0.16,Math.PI/2);
    anim.push(function(t){body.rotation.y=Math.sin(t*0.9)*0.22;body.position.y=Math.sin(t*1.8)*0.04;});
  } else if (spec.plan==='thai-hanuman'){
    ell(body,mat(0xe8ecec,{rough:0.95,opacity:0.92}),0,0.16,0,0.75,0.2,0.55);
    ell(body,mat(0xdfe6e8,{rough:0.95,opacity:0.9}),0.55,0.22,-0.15,0.45,0.16,0.4);
    var hm=grp(body,0,0.3,0);hm.rotation.z=0.1;
    lathe(hm,[[0.34,0],[0.36,0.3],[0.28,0.62],[0.32,0.95],[0.3,1.1],[0.17,1.26]],WHITE,0,0.35,0,1,1,0.85);
    lathe(hm,[[0.37,0],[0.38,0.28],[0.32,0.5]],RED,0,0.32,0,1,1,0.86); // khon lower garment
    add(hm,TOR,GOLD,0,1.28,0.05,0.3,0.3,0.3,Math.PI/2.4);
    seg(hm,[-0.3,1.35,0],[-0.62,0.9,0.25],0.09,0.065,WHITE);
    seg(hm,[0.3,1.35,0],[0.6,1.65,0.2],0.09,0.065,WHITE);
    seg(hm,[-0.16,0.45,0],[-0.4,0.02,0.28],0.11,0.075,WHITE);
    seg(hm,[0.16,0.45,0],[0.48,0.18,-0.15],0.11,0.075,WHITE);
    tube(hm,[[0,0.55,-0.3],[-0.55,0.5,-0.55],[-0.75,1.05,-0.4],[-0.45,1.35,-0.2]],0.055,WHITE); // tail
    var hd2=grp(hm,0,1.82,0);parts.head=hd2;
    ell(hd2,WHITE,0,0,0,0.24,0.26,0.24);ell(hd2,mat(0xe8d8c8,{rough:0.8}),0,-0.1,0.2,0.17,0.13,0.14);
    ell(hd2,mat(0x7a2a22,{rough:0.7}),0,-0.13,0.3,0.1,0.07,0.05); // open mouth
    [-1,1].forEach(function(sd){ell(hd2,mat(0x181210),sd*0.1,0.08,0.21,0.04,0.05,0.03);
      ell(hd2,WHITE,sd*0.26,0.02,0,0.09,0.11,0.05);
      add(hd2,TOR,GOLD,sd*0.27,-0.12,0.02,0.055,0.055,0.055);}); // earrings
    lathe(hd2,[[0.22,0],[0.18,0.16],[0.1,0.34],[0.02,0.5]],GOLD,0,0.2,0); // coronet
    seg(hm,[0.62,0.95,0.22],[0.72,2.05,0.22],0.032,0.028,GOLD); // tri phet shaft
    [-0.14,0,0.14].forEach(function(dx,i){add(hm,CONE,GOLD,0.72+dx,2.2+(i===1?0.14:0),0.22,0.045,0.3,0.045);});
    anim.push(function(t){hm.position.y=0.3+Math.abs(Math.sin(t*2.6))*0.14;
      hm.rotation.y=Math.sin(t*1.4)*0.18;hd2.rotation.z=Math.sin(t*2)*0.07;});
  } else if (spec.plan==='thai-garuda'){
    var gd=grp(body,0,0.35,0);gd.rotation.x=0.12; // 3/4 flight, NOT emblem frontal
    lathe(gd,[[0.32,0],[0.34,0.3],[0.27,0.62],[0.33,0.98],[0.3,1.14],[0.17,1.28]],
      mat(0xa87048,{rough:0.6}),0,0.35,0,1,1,0.82);
    lathe(gd,[[0.35,0],[0.36,0.26],[0.3,0.46]],mat(0x2e4a7a,{rough:0.85}),0,0.32,0,1,1,0.84);
    seg(gd,[-0.3,1.38,0],[-0.58,0.95,0.22],0.1,0.07,mat(0xa87048));
    seg(gd,[0.3,1.38,0],[0.58,0.95,0.22],0.1,0.07,mat(0xa87048));
    wing(gd,-1,0xc85a22,1.35,1.45);wing(gd,1,0xc85a22,1.35,1.45);
    [-1,1].forEach(function(sd){seg(gd,[sd*0.17,0.45,0],[sd*0.24,0.02,0.12],0.09,0.06,mat(0xd9a83f,{rough:0.7}));
      for(var c=-1;c<=1;c++)add(gd,CONE,mat(0xe8e0cc,{rough:0.5}),sd*0.24+c*0.09,-0.04,0.3,0.035,0.2,0.035,Math.PI/2.3,0,c*0.4);});
    for(var f=-2;f<=2;f++)ell(gd,mat(0xa83a1e,{rough:0.85}),f*0.14,0.28,-0.5,0.11,0.05,0.45,0.65,0,f*0.16);
    var gh=grp(gd,0,1.86,0.05);parts.head=gh;
    ell(gh,mat(0xf0e6d2,{rough:0.8}),0,0,0,0.2,0.22,0.22);
    add(gh,CONE,mat(0xd9a83f,{rough:0.5}),0,-0.05,0.34,0.11,0.34,0.09,Math.PI/1.8); // hooked beak
    [-1,1].forEach(function(sd){ell(gh,mat(0x181210),sd*0.12,0.08,0.17,0.04,0.05,0.03);});
    for(var cr=-1;cr<=1;cr++)add(gh,CONE,mat(0xc85a22,{rough:0.85}),cr*0.1,0.3,-0.08,0.06,0.34,0.04,-0.5,0,cr*0.35); // feather crest, no crown
    anim.push(function(t){gd.position.y=0.35+Math.sin(t*2.4)*0.09;gd.rotation.z=Math.sin(t*1.7)*0.05;});
  } else if (spec.plan==='phraram'){
    var pr=grp(body,0,0,0),GREEN=mat(0x3e9e5a,{rough:0.55});
    lathe(pr,[[0.36,0],[0.38,0.32],[0.28,0.64],[0.32,0.98],[0.31,1.14],[0.17,1.3]],
      mat(0x7a2a3a,{rough:0.8}),0,0.37,0,1,1,0.82);
    lathe(pr,[[0.38,0],[0.39,0.3],[0.33,0.52]],mat(0x1e6e4a,{rough:0.85}),0,0.34,0,1,1,0.84);
    add(pr,TOR,GOLD,0,1.32,0.04,0.3,0.3,0.3,Math.PI/2.4);
    seg(pr,[-0.15,0.5,0],[-0.3,0.05,0.18],0.1,0.07,GREEN);
    seg(pr,[0.15,0.5,0],[0.34,0.05,-0.12],0.1,0.07,GREEN);
    seg(pr,[-0.3,1.42,0],[-0.72,1.55,0.28],0.085,0.06,GREEN); // bow arm extended
    seg(pr,[0.3,1.42,0],[0.18,1.5,0.34],0.085,0.06,GREEN);   // draw arm
    tube(pr,[[-0.78,2.25,0.3],[-0.95,1.55,0.3],[-0.78,0.85,0.3]],0.032,mat(0x8a5a22,{rough:0.7}));
    seg(pr,[-0.78,2.25,0.3],[0.12,1.52,0.34],0.007,0.007,mat(0xe8e0cc));
    seg(pr,[-0.78,0.85,0.3],[0.12,1.52,0.34],0.007,0.007,mat(0xe8e0cc));
    seg(pr,[0.2,1.52,0.34],[-0.95,1.55,0.3],0.014,0.014,mat(0x8a5a22));
    add(pr,CONE,GOLD,-1.05,1.55,0.3,0.045,0.2,0.045,0,0,Math.PI/2);
    var ph=grp(pr,0,1.86,0);parts.head=ph;ell(ph,GREEN,0,0,0,0.2,0.24,0.21);
    [-1,1].forEach(function(sd){ell(ph,mat(0x181210),sd*0.09,0.04,0.19,0.035,0.045,0.03);});
    chada(ph,1);
    anim.push(function(t){pr.rotation.y=-0.25+Math.sin(t*0.8)*0.08;
      pr.position.y=Math.sin(t*1.6)*0.03;ph.rotation.y=Math.sin(t*0.7)*0.1;});
  } else if (spec.plan==='thorani'){waterDisc();lotus(root,0.65,0.4,0.9);lotus(root,-0.65,0.35,0.7);
    lathe(body,[[0.62,0],[0.55,0.14],[0.4,0.3]],mat(0x5e4a32,{rough:0.95}),0,0.05,0); // earth mound
    var th=grp(body,0,0.28,0);
    lathe(th,[[0.4,0],[0.38,0.34],[0.27,0.66],[0.3,0.98],[0.3,1.14],[0.16,1.3]],EMER,0,0.3,0,1,1,0.84);
    lathe(th,[[0.42,0],[0.4,0.3],[0.34,0.55]],GOLD,0,0.28,0,1,1,0.85);
    seg(th,[-0.28,1.42,0],[-0.5,1.05,0.3],0.08,0.06,SKIN);
    seg(th,[0.28,1.42,0],[0.42,1.12,0.32],0.08,0.06,SKIN); // both hands to hair
    var thd=grp(th,0,1.86,0);parts.head=thd;ell(thd,SKIN,0,0,0,0.2,0.24,0.21);
    ell(thd,HAIR,0,0.12,-0.07,0.22,0.21,0.21);
    [-1,1].forEach(function(sd){ell(thd,mat(0x181210),sd*0.09,0.02,0.19,0.035,0.045,0.03);});
    add(thd,TOR,GOLD,0,0.26,0,0.16,0.16,0.16,Math.PI/2);
    tube(th,[[0.12,2.0,-0.1],[0.45,1.55,0.22],[0.48,1.1,0.34],[0.52,0.75,0.4]],0.09,HAIR); // hair rope wrung
    tube(th,[[0.52,0.78,0.4],[0.58,0.4,0.48],[0.62,0.02,0.55]],0.11,WATER); // torrent
    tube(th,[[0.45,0.7,0.36],[0.42,0.3,0.44],[0.4,0.0,0.5]],0.06,WATER);
    ell(body,WATER,0.62,0.1,0.58,0.3,0.08,0.24);
    anim.push(function(t){th.rotation.z=Math.sin(t*1.3)*0.035;
      thd.rotation.x=0.12+Math.sin(t*1.3)*0.05;});
  }
  aura(spec.aura||0xffd890);
  var scale=RARITY_SCALE[card.rarity];
  root.scale.set(scale,scale,scale);
  root.userData={idle:function(t){for(var i=0;i<anim.length;i++)anim[i](t);},
    parts:parts,meta:{id:id,rarity:card.rarity,scale:scale,height:2.2*scale,
      meshes:meshes,plan:spec.plan,research:RESEARCH[id],artSpec:ART_SPECS[id]}};
  return root;
}

function cardValue(c){return c.atk+c.hp*0.8+c.effectValue;}
function cardBudget(c){return c.cost*2.1+0.6;}
function balanceRatio(c){return cardValue(c)/cardBudget(c);}
function validateExpansion(existingIds){
  var problems=[],seen={};
  CARDS.forEach(function(c){
    if(seen[c.id])problems.push('duplicate '+c.id);seen[c.id]=1;
    if(existingIds&&existingIds.indexOf(c.id)>=0)problems.push(c.id+' collides');
    if(c.faction!=='Thai')problems.push(c.id+' bad faction');
    var r=balanceRatio(c);if(r<0.9||r>1.1)problems.push(c.id+' ratio '+r.toFixed(3));
    c.keywords.forEach(function(k){if(KEYWORDS.indexOf(k)<0)problems.push(c.id+' keyword '+k);});
    if(!RESEARCH[c.id])problems.push(c.id+' missing research');
    if(!ART_SPECS[c.id])problems.push(c.id+' missing art spec');
    if(!MODEL_SPECS[c.id])problems.push(c.id+' missing model spec');
  });
  if(CARDS.length!==8)problems.push('Thai has '+CARDS.length+' cards');
  RARITIES.forEach(function(r){var n=CARDS.filter(function(c){return c.rarity===r;}).length;
    if(n!==2)problems.push('Thai '+r+' count '+n);});
  if(!CARDS.some(function(c){return c.type==='Spell';}))problems.push('no spell');
  if(!CARDS.some(function(c){return c.type==='Artefact';}))problems.push('no artefact');
  FUSIONS.forEach(function(f){if(!byId[f.recipe[0]])problems.push('fusion home missing '+f.id);});
  return problems;
}
return { FACTIONS:FACTIONS,HERO_POWERS:HERO_POWERS,RARITIES:RARITIES,TYPES:TYPES,
  KEYWORDS:KEYWORDS,CARDS:CARDS,byId:byId,FUSIONS:FUSIONS,VOICES:VOICES,
  ARENAS:ARENAS,ARENA_LIST:ARENA_LIST,RESEARCH:RESEARCH,ART_SPECS:ART_SPECS,
  MODEL_SPECS:MODEL_SPECS,buildModel:buildModel,cardValue:cardValue,
  cardBudget:cardBudget,balanceRatio:balanceRatio,validateExpansion:validateExpansion };
});
