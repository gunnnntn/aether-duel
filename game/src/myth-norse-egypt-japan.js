// Aether Duel — expansion mythologies: Norse, Egyptian, Japanese (30 cards).
// Plain script like data.js/arenas.js/models.js: attaches window.AD.MYTH_NEJ
// in the browser, module.exports under Node. Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js exactly:
//              id/slug,name,epithet,faction,rarity,type,cost,atk,hp,effect,
//              effectValue,fx,keywords,model,flavour,art,cardArt,artFocus,
//              legendaryArrival). Art: assets/art/<slug>.jpg (raw panel),
//              assets/cards/<slug>.jpg (framed 420x600, UI-typeset text).
//   FACTIONS-> merge into data.js FACTIONS (hero powers included).
//   VOICES  -> merge into audio.js VOICES map (same {f,t} shape; keys are
//              lowercase slug for legendaries + faction name, as in audio.js).
//   ARENAS  -> palette objects use the exact field names of arenas.js ARENAS
//              entries, plus props/pillars notes for the builder; drop the
//              palette fields in and add prop placement per `props`.
//   FUSIONS -> extra recipes into the existing 6-card fusion pool (no new
//              fusion cards, so no extra art/rarity slots); same shape as
//              cards.js FUSIONS {id,recipe,minCombinedCost,energyCost}.
//   buildModel(slug, THREE) -> living procedural 3D model matching the art,
//              same contract as models.js: THREE.Group base at y=0, faces +Z,
//              userData.idle(t), userData.parts, userData.meta. Or call
//              registerModels(registryObject) to add slug->builder entries.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes). Retune 2026-12-21
// (AI sim): Norse/Japanese buffed (+1 stat on epics/legendaries, mjolnir
// cost 3, bifrost cost 2), Egyptian nerfed to ratio ~0.90 (mata-horus
// cost 5). Hero powers unchanged. (Table in
// docs/myth-norse-egypt-japan.md). Per mythology: 10 cards =
// Common 2, Rare 3, Epic 3, Legendary 2; 8 Units + 1 Spell + 1 Artefact.
// Rarity is deck frequency, not lore rank (a lone Valkyrie/Fenrir can be
// Common/Rare while named gods sit Epic/Legendary). Depictions are
// respectful: gods/kami are dignified, no caricature, no sacred text baked
// into art; Amaterasu/Ra are radiant rather than mocked, Anubis/Ammit keep
// their funerary-judgement roles.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_NEJ = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Norse: { name: 'Norse', god: 'Odin', color: '#7fb2d9',
    hero: { name: 'Mata Odin', cost: 2,
      desc: 'Hugin & Munin: tarik 1 kartu, lalu 1 damage ke satu unit musuh. Tanpa unit musuh: 2 damage ke kristal terlemah.' } },
  Egyptian: { name: 'Mesir', god: 'Ra', color: '#e0a83c',
    hero: { name: 'Sinar Ra', cost: 2,
      desc: '1 damage ke unit musuh di jalur terpadat + sembuhkan kristalmu terlemah 2.' } },
  Japanese: { name: 'Jepang', god: 'Amaterasu', color: '#e58aa5',
    hero: { name: 'Fajar Amaterasu', cost: 2,
      desc: 'Sembuhkan kristalmu terlemah 3 dan unitmu terlemah +1 ATK. Tanpa unit: sembuhkan kristal 4.' } }
};

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) per legendary
// and per faction fallback, plus a short timbre note for the coordinator.
var VOICES = {
  odin:      { f: 87,  t: 'triangle', timbre: 'deep, weathered, slow; raven-caw formant' },
  thor:      { f: 104, t: 'sawtooth', timbre: 'booming baritone, thunder crackle' },
  ra:        { f: 117, t: 'triangle', timbre: 'resonant solar tenor, bright overtone' },
  anubis:    { f: 78,  t: 'sine',     timbre: 'low funerary whisper, dry and calm' },
  amaterasu: { f: 262, t: 'sine',     timbre: 'clear warm soprano, gentle dawn bell' },
  susanoo:   { f: 131, t: 'sawtooth', timbre: 'wild storm tenor, rough sea edge' },
  Norse:     { f: 123, t: 'triangle', timbre: 'northern, sturdy' },
  Egyptian:  { f: 139, t: 'triangle', timbre: 'warm, ceremonial' },
  Japanese:  { f: 175, t: 'sine',     timbre: 'soft, precise' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: reuses existing engine keys where behaviour matches; new keys
// (lokiSwap, freyaBless, odinRavens, spellBifrost, artMjolnir, raSun,
// anubisWeigh, amaterasuDawn, susanooStorm, raijinDrums, artKusanagi)
// are flagged in docs for engine implementation; until then the coordinator
// can map them to the nearest existing fx noted there.
var RAW = [
  // ---- Norse (10) ----
  ['draugr','Draugr','Penjaga Gundukan','Norse','Common','Unit',2,2,3,0.6,
    'Bangkit lemah sekali','reviveWeak',['revive'],'draugr',0.12,
    'Gundukan itu bukan tempat istirahat. Itu pos jaga.'],
  ['valkyrie','Valkyrie','Pemilih yang Gugur','Norse','Common','Unit',2,2,3,0.8,
    'Terbang: lewati unit darat','flying',['flying'],'valkyrie',0.26,
    'Ia tidak datang untuk menyelamatkan. Ia datang untuk memilih.'],
  ['fenrir','Fenrir','Serigala Terantai','Norse','Rare','Unit',4,5,5,0.7,
    'Amuk: +1 ATK saat terluka','enrage',['enrage','buff'],'fenrir-wolf',0.40,
    'Rantai itu menahannya hari ini. Besok cerita lain.'],
  ['bifrost','Bifrost','Jembatan Pelangi','Norse','Rare','Spell',2,0,0,5.0,
    'Pindahkan unitmu ke jalur lain, +1 ATK','spellBifrost',['move','buff'],'spell-rainbow',0.45,
    'Tiga warna untuk menyeberang, satu untuk berperang.'],
  ['mjolnir','Mjolnir','Palu Petir','Norse','Rare','Artefact',3,0,0,7.0,
    'Unit Norse +1 ATK','artMjolnir',['buff'],'artefact-hammer',0.42,
    'Pendek gagangnya, panjang ceritanya.'],
  ['loki','Loki','Penipu Ulung','Norse','Epic','Unit',5,5,5,2.2,
    'Tukar posisi dua unit musuh','lokiSwap',['move'],'loki',0.34,
    'Rencanamu bagus. Sayang ia sudah menukarnya.'],
  ['freya','Freya','Dewi Fajar Cinta','Norse','Epic','Unit',5,4,6,2.6,
    'Sembuhkan kristal 3, unit segaris +1 HP','freyaBless',['heal','buff'],'freya-cats',0.48,
    'Dua kucingnya menarik kereta. Hatinya menarik sisanya.'],
  ['jormungandr','Jormungandr','Ular Dunia','Norse','Epic','Unit',6,5,8,2.2,
    'Pusaran: tarik musuh ke jalurnya','pull',['pull'],'world-serpent',0.42,
    'Ia melingkari dunia. Jalurmu hanya lingkaran kecil.'],
  ['odin','Odin','Bapak Segala','Norse','Legendary','Unit',8,7,7,4.4,
    'Hugin & Munin: tarik 2 kartu, 2 damage satu jalur','odinRavens',['draw'],'odin-ravens',0.28,
    'Satu mata untuk kebijaksanaan. Dua gagak untuk sisanya.'],
  ['thor','Thor','Dewa Petir','Norse','Legendary','Unit',8,7,7,4.2,
    'Petir: 3 damage ke satu jalur','zeusLane',['poison'],'thor-hammer',0.06,
    'Guntur hanya bunyi palunya yang sudah lewat.'],

  // ---- Egyptian (10) ----
  ['kumbang-scarab','Kumbang Scarab','Penggulung Matahari','Egyptian','Common','Unit',1,1,2,0.2,
    'Perisai: -1 damage pertama','shield',['shield'],'scarab',0.50,
    'Setiap pagi ia menggulung matahari naik. Tanpa keluh.'],
  ['pendeta-nil','Pendeta Nil','Penjaga Arus Suci','Egyptian','Common','Unit',2,1,4,0.6,
    'Sembuhkan kristal 1','healCrystal',['heal'],'nile-priest',0.06,
    'Air naik, doa naik, panen menyusul.'],
  ['sphinx','Sphinx','Penjaga Teka-Teki','Egyptian','Rare','Unit',4,3,5,1.2,
    'Teka-teki: bekukan 1 unit','freeze1',['freeze'],'sphinx',0.44,
    'Jawab dulu, baru lewat. Salah jawab, jadi batu penanda.'],
  ['banjir-nil','Banjir Nil','Karunia Sungai','Egyptian','Rare','Spell',4,0,0,8.4,
    '2 damage + dorong mundur','spellWave',['pull'],'spell-nile-wave',0.48,
    'Sungai yang memberi hidup juga bisa mengambil pijakan.'],
  ['mata-horus','Mata Horus','Mata Pelindung','Egyptian','Rare','Artefact',5,0,0,10.0,
    'Unitmu tak bisa ditarget spell','artHelm',['spell-immune','shield'],'artefact-eye',0.45,
    'Yang diawasi mata ini sulit disambar diam-diam.'],
  ['sobek','Sobek','Penguasa Rawa','Egyptian','Epic','Unit',6,5,5,2.9,
    'Hisap: sembuh sebesar damage','lifesteal',['lifesteal','heal'],'sobek-croc',0.36,
    'Rawa tidak berunding dengan yang masuk tanpa izin.'],
  ['ammit','Ammit','Pelahap Hati','Egyptian','Epic','Unit',6,4,5,3.9,
    'Hakimi: bunuh unit HP<=2','execute',['execute'],'ammit',0.46,
    'Hati yang berat tidak lolos timbangan.'],
  ['bastet','Bastet','Dewi Kucing','Egyptian','Epic','Unit',5,4,4,2.8,
    'Serangan ganda sekali','doubleOnce',['double'],'bastet-cat',0.30,
    'Lembut di rumah, cakar di medan perang.'],
  ['ra','Ra','Dewa Matahari','Egyptian','Legendary','Unit',8,6,6,4.9,
    'Sinar matahari: 2 damage semua jalur','raSun',[],'ra-falcon',0.04,
    'Setiap fajar ia menang lagi melawan gelap.'],
  ['anubis','Anubis','Penimbang Jiwa','Egyptian','Legendary','Unit',7,5,6,4.0,
    'Timbang jiwa: bangkitkan unit epic','anubisWeigh',['revive'],'anubis-jackal',0.30,
    'Ia tidak menghakimi dengan marah. Ia menimbang dengan tenang.'],

  // ---- Japanese (10) ----
  ['kappa','Kappa','Penjaga Sungai','Japanese','Common','Unit',2,2,3,0.6,
    'Arus: pindah jalur sekali','moveOnce',['move'],'kappa',0.46,
    'Sopan dulu, baru tawar-menawar soal mentimun.'],
  ['roh-samurai','Roh Samurai','Sumpah Terakhir','Japanese','Common','Unit',2,3,2,0.4,
    'Serangan pertama +1 damage','firstStrike',['buff'],'samurai-ghost',0.36,
    'Pedangnya sudah berkarat. Sumpahnya belum.'],
  ['kitsune','Kitsune','Rubah Ekor Tiga','Japanese','Rare','Unit',3,3,4,1.3,
    'Ilusi: musuh segaris -1 ATK','sirenAura',['buff'],'kitsune',0.42,
    'Tiga ekor terlihat. Sisanya urusanmu menebak.'],
  ['badai-sakura','Badai Sakura','Hujan Kelopak','Japanese','Rare','Spell',3,0,0,6.6,
    'Musuh segaris -2 ATK 1 ronde','spellFog',['poison','buff'],'spell-sakura',0.45,
    'Indah bukan berarti tidak bisa membutakan.'],
  ['kusanagi','Kusanagi','Pedang Pemotong Rumput','Japanese','Rare','Artefact',4,0,0,8.2,
    'Unit Jepang +1 ATK','artKusanagi',['buff'],'artefact-katana',0.48,
    'Satu ayunan, ladang pun tunduk.'],
  ['raijin','Raijin','Dewa Guntur','Japanese','Epic','Unit',6,5,6,2.4,
    'Genderang petir: 2 damage satu jalur','raijinDrums',['poison'],'raijin-drums',0.28,
    'Dengarkan genderangnya. Petirnya menyusul.'],
  ['tengu','Tengu','Penjaga Gunung','Japanese','Epic','Unit',5,5,4,3.0,
    'Terbang: lewati unit darat, +1 ATK di Badai','flying',['flying','buff'],'tengu',0.32,
    'Gunung ini ada penjaganya. Ia baru saja melihatmu.'],
  ['oni','Oni','Raksasa Gunung','Japanese','Epic','Unit',6,6,6,1.8,
    'Amuk: +1 ATK saat terluka','enrage',['enrage','buff'],'oni',0.34,
    'Semakin terluka, semakin ia tertawa.'],
  ['amaterasu','Amaterasu','Dewi Matahari','Japanese','Legendary','Unit',8,5,8,4.6,
    'Fajar: sembuhkan kristal 4, 1 damage semua musuh','amaterasuDawn',['heal'],'amaterasu-sun',0.30,
    'Saat ia keluar dari gua, dunia ingat cara bercahaya.'],
  ['susanoo','Susanoo','Dewa Badai Laut','Japanese','Legendary','Unit',8,7,6,4.2,
    'Badai laut: 2 damage + dorong jalur lawan','susanooStorm',['pull'],'susanoo-storm',0.30,
    'Laut dan langit sama-sama tidak bisa menenangkannya.']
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

// Cross-mythology fusion recipes (2 per mythology) into the existing fusion
// pool. Ingredients may be Greek or another new mythology.
var FUSIONS = [
  { id: 'griffin-badai',  recipe: ['valkyrie', 'pegasus'],        minCombinedCost: 4, energyCost: 1, note: 'Norse x Olympus: winged chooser + winged horse' },
  { id: 'leviathan-es',   recipe: ['jormungandr', 'kraken'],      minCombinedCost: 8, energyCost: 1, note: 'Norse x Sea: world serpent + deep king' },
  { id: 'naga-aether',    recipe: ['bastet', 'phoenix'],          minCombinedCost: 7, energyCost: 1, note: 'Egyptian x Olympus: cat goddess + fire bird' },
  { id: 'hydra-api',      recipe: ['ammit', 'cerberus'],          minCombinedCost: 8, energyCost: 1, note: 'Egyptian x Underworld: devourer + gate hound' },
  { id: 'titan-aether',   recipe: ['oni', 'minotaur-muda'],       minCombinedCost: 7, energyCost: 1, note: 'Japanese x Olympus: mountain ogre + bull youth' },
  { id: 'ksatria-eclipse',recipe: ['roh-samurai', 'anubis'],      minCombinedCost: 7, energyCost: 1, note: 'Japanese x Egyptian: oath spirit + soul weigher' }
];

// Arena theme specs. Palette fields match arenas.js ARENAS entries exactly
// (sky/fog/hemi/sun/fill/stone/marble/rock/trim/trimEmissive/rune/heart/
// heartEmissive/flame/flameLight/clouds/cloudOpacity/ambient/pillarH/lintel)
// so the coordinator can drop them into that table; `props`/`pillars` say
// what to build on the existing rim/plinth system (pillars stay on the rim
// following the lanes, plinths sunk into the floor, never in a lane or in
// front of a crystal — same seating rules as arenas.js header).
var ARENAS = {
  asgard: {
    id: 'asgard', name: 'Jembatan Bifrost Asgard', unlock: 'Menang melawan kubu Norse',
    sky: { low: [0.10, 0.16, 0.30], mid: [0.25, 0.42, 0.55], top: [0.55, 0.75, 0.80],
           sunDir: [-0.5, 0.35, -0.79], sunCol: [0.75, 0.9, 1.0] },
    fog: { color: 0x2a4258, near: 42, far: 130 },
    hemi: [0xcfe4ff, 0x24303e, 1.0],
    sun: [0xd8ecff, 2.8, -22, 24, -26], fill: [0x9fd8c8, 0.5],
    stone: { h: 210, s: 10, l: 42 }, marble: '#46586a', rock: { h: 215, s: 14, l: 30 },
    trim: 0xb8c8d8, trimEmissive: 0x2a3a4a, rune: '170,225,255',
    heart: 0x7fd4ff, heartEmissive: 0x2a8fd8, flame: 0x6fe8c8, flameLight: 0x6fe8c8,
    clouds: 0xd8e8f0, cloudOpacity: 0.45, ambient: 'wisps', pillarH: 1.12, lintel: true,
    props: ['rainbow arc (3 translucent torus bands) behind opponent crystals',
            'snow-capped pine silhouettes on rim rocks', 'aurora ribbons in sky shader band',
            'carved knotwork band on pillar shafts'],
    pillars: 'grey-blue stone, knotwork trim, aurora-teal brazier flames; lintel pair frames the rainbow arc'
  },
  nil: {
    id: 'nil', name: 'Tepi Nil & Piramida', unlock: 'Menang melawan kubu Mesir',
    sky: { low: [0.55, 0.42, 0.28], mid: [0.92, 0.72, 0.45], top: [1.0, 0.88, 0.62],
           sunDir: [-0.45, 0.4, -0.79], sunCol: [1.0, 0.82, 0.5] },
    fog: { color: 0xc8a878, near: 46, far: 140 },
    hemi: [0xffe8c0, 0x6a5638, 1.12],
    sun: [0xffdfa8, 3.2, -20, 28, -24], fill: [0xa8d8e8, 0.45],
    stone: { h: 38, s: 26, l: 52 }, marble: '#8a7a58', rock: { h: 36, s: 24, l: 40 },
    trim: 0xd9a83f, trimEmissive: 0x5a3805, rune: '255,214,130',
    heart: 0xffc85e, heartEmissive: 0xd88a1e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xfff0d8, cloudOpacity: 0.35, ambient: 'clouds', pillarH: 1.08, lintel: true,
    props: ['two distant pyramids + sphinx silhouette beyond opponent rim',
            'papyrus reed clusters at floor edge (tapered stems, fan heads)',
            'gold sun disc with wings above lintel', 'sand drifts against plinths'],
    pillars: 'sandstone with lotus capitals, gold trim, warm brazier flames; lintel carries the winged sun disc'
  },
  sakura: {
    id: 'sakura', name: 'Kuil Sakura', unlock: 'Menang melawan kubu Jepang',
    sky: { low: [0.36, 0.30, 0.44], mid: [0.78, 0.58, 0.62], top: [1.0, 0.82, 0.72],
           sunDir: [-0.5, 0.3, -0.8], sunCol: [1.0, 0.78, 0.66] },
    fog: { color: 0x8a6a7a, near: 44, far: 132 },
    hemi: [0xffe0d8, 0x3e3444, 1.05],
    sun: [0xffd8c0, 3.0, -24, 22, -26], fill: [0xb8c8ff, 0.5],
    stone: { h: 330, s: 8, l: 44 }, marble: '#5c505e', rock: { h: 300, s: 9, l: 32 },
    trim: 0xc86a7a, trimEmissive: 0x4a1e28, rune: '255,190,205',
    heart: 0xffa8c0, heartEmissive: 0xd85e8a, flame: 0xffb45e, flameLight: 0xffc078,
    clouds: 0xf8d8dc, cloudOpacity: 0.5, ambient: 'wisps', pillarH: 1.0, lintel: true,
    props: ['vermilion torii gate behind opponent crystals (lintel pair recoloured)',
            'sakura trees on rim rocks, falling petal particles',
            'stone lanterns replacing braziers', 'bamboo cluster silhouettes at rim'],
    pillars: 'dark stone, vermilion trim, lantern glow instead of open flame; torii lintel frames the far crystals'
  }
};
var ARENA_LIST = ['asgard', 'nil', 'sakura'].map(function (id) {
  var a = ARENAS[id]; return { id: a.id, name: a.name, unlock: a.unlock };
});

// ---- balance helpers (same formula as cards.js) ----
function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }
function emergenceFor(card) {
  if (card.rarity === 'Legendary')
    return { scale: 1.6, arrival: 'cinematic', particles: 'large', camera: 'zoom-shake' };
  if (card.rarity === 'Epic')
    return { scale: 1.3, arrival: 'dramatic', particles: 'medium', camera: 'push-in' };
  if (card.rarity === 'Rare')
    return { scale: 1.1, arrival: 'clear', particles: 'small', camera: 'none' };
  return { scale: 0.85, arrival: 'simple', particles: 'tiny', camera: 'none' };
}
function validate() {
  var problems = [], seen = {};
  var counts = {};
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    counts[c.faction] = counts[c.faction] || {};
    counts[c.faction][c.rarity] = (counts[c.faction][c.rarity] || 0) + 1;
    counts[c.faction][c.type] = (counts[c.faction][c.type] || 0) + 1;
  });
  Object.keys(counts).forEach(function (f) {
    var k = counts[f];
    if (k.Common !== 2 || k.Rare !== 3 || k.Epic !== 3 || k.Legendary !== 2)
      problems.push(f + ' rarity split wrong');
    if (k.Spell !== 1 || k.Artefact !== 1 || k.Unit !== 8)
      problems.push(f + ' type split wrong');
  });
  return problems;
}

// ---- 3D model specs: archetype + colours + accessories per card.
// Colours sampled from the painted art so the emerged form matches it.
var MODEL_SPECS = {
  'draugr':        { archetype: 'humanoid', skin: 0x7e8a96, garment: 0x4a4a42, hair: 0x6a6a5e, bulk: 1.12, accessories: ['sword', 'tatteredCloak', 'glowEyes'] },
  'valkyrie':      { archetype: 'humanoid', skin: 0xe8c8a8, garment: 0x8a94a4, hair: 0xd8b878, female: true, accessories: ['wings', 'spear', 'shield', 'armour', 'braid'] },
  'fenrir':        { archetype: 'quadruped', head: 'wolf', fur: 0x6a7078, belly: 0x9aa0a8, bulk: 1.25, accessories: ['gleipnir', 'fangs'] },
  'bifrost':       { archetype: 'spell-rainbow', colours: [0xe85e5e, 0xe8a83c, 0xe8d85e, 0x5ec86a, 0x4a8fd8, 0x8a5ec8] },
  'mjolnir':       { archetype: 'artefact-hammer', metal: 0x7a828e, grip: 0x4a3626 },
  'loki':          { archetype: 'humanoid', skin: 0xe0b898, garment: 0x2e4a34, hair: 0x1e1a18, bulk: 0.9, accessories: ['featherCloak', 'goldTrim'] },
  'freya':         { archetype: 'humanoid', skin: 0xf0d0b0, garment: 0x8a6a4a, hair: 0xd8a85e, female: true, accessories: ['featherCloak', 'necklace', 'cats', 'braid'] },
  'jormungandr':   { archetype: 'serpent', scales: 0x2e5a52, belly: 0x7aa898, bulk: 1.3, accessories: ['fins', 'fangs'] },
  'odin':          { archetype: 'humanoid', skin: 0xd8b090, garment: 0x3a4a5e, hair: 0xb8b0a4, bulk: 1.05, accessories: ['spear', 'hat', 'beard', 'eyepatch', 'ravens', 'cloak'] },
  'thor':          { archetype: 'humanoid', skin: 0xe0aa80, garment: 0x5e6a78, hair: 0xa85a30, bulk: 1.25, accessories: ['hammer', 'beard', 'armour', 'redCloak', 'belt', 'gauntlets'] },
  'kumbang-scarab':{ archetype: 'scarab', shell: 0x1e4a4a, accent: 0xd9a83f, wings: 0xd8e4e0 },
  'pendeta-nil':   { archetype: 'humanoid', skin: 0xa8764e, garment: 0xf0ead8, hair: 0x2a2018, bulk: 0.92, bald: true, accessories: ['staff', 'bowl', 'robe'] },
  'sphinx':        { archetype: 'sphinx', stone: 0xc8ae84, accent: 0x2e5a8a, gold: 0xd9a83f },
  'banjir-nil':    { archetype: 'spell-wave', water: 0x3a7a8a, foam: 0xeef4f0 },
  'mata-horus':    { archetype: 'artefact-eye', stone: 0x3a3632, gold: 0xd9a83f },
  'sobek':         { archetype: 'humanoid', skin: 0x8a6a4a, garment: 0xf0ead8, head: 'croc', bulk: 1.15, accessories: ['staff', 'nemes', 'goldCollar', 'kilt'] },
  'ammit':         { archetype: 'quadruped', head: 'croc', fur: 0x7a6a52, belly: 0x9a8a6e, bulk: 1.2, accessories: ['mane', 'hippoRear', 'fangs'] },
  'bastet':        { archetype: 'humanoid', skin: 0x8a6a52, garment: 0xf0e4cc, head: 'cat', female: true, accessories: ['sistrum', 'goldCollar', 'earrings'] },
  'ra':            { archetype: 'humanoid', skin: 0xa8764e, garment: 0xf0ead8, head: 'falcon', bulk: 1.1, accessories: ['staff', 'sunDisc', 'nemes', 'goldCollar', 'kilt'] },
  'anubis':        { archetype: 'humanoid', skin: 0x2e2a30, garment: 0xf0ead8, head: 'jackal', bulk: 1.1, accessories: ['staff', 'goldCollar', 'kilt'] },
  'kappa':         { archetype: 'kappa', skin: 0x6a9a5e, shell: 0x4a6a42, bulk: 0.7 },
  'roh-samurai':   { archetype: 'humanoid', skin: 0x9ab0b8, garment: 0x4a5866, hair: 0x2a2e34, bulk: 1.0, ghost: true, accessories: ['katana', 'armour', 'helmet'] },
  'kitsune':       { archetype: 'quadruped', head: 'fox', fur: 0xf2f0ea, belly: 0xffffff, bulk: 0.9, accessories: ['tails3'] },
  'badai-sakura':  { archetype: 'spell-sakura', petal: 0xf2b8c8, branch: 0x4a3428 },
  'kusanagi':      { archetype: 'artefact-katana', blade: 0xc8d2dc, grip: 0x2a2e3e, stand: 0x4a3220 },
  'raijin':        { archetype: 'humanoid', skin: 0xb86a4e, garment: 0xc8a85e, hair: 0x1e1a18, bulk: 1.25, accessories: ['drumRing', 'tigerCloth', 'fangs'] },
  'tengu':         { archetype: 'humanoid', skin: 0xb85a42, garment: 0x3a4258, hair: 0xd8d2c8, bulk: 1.0, accessories: ['wings', 'staff', 'longNose', 'beard'] },
  'oni':           { archetype: 'humanoid', skin: 0xb84a36, garment: 0xc8a85e, hair: 0x2a2018, bulk: 1.45, accessories: ['club', 'horns', 'fangs', 'tigerCloth'] },
  'amaterasu':     { archetype: 'humanoid', skin: 0xf4ddc8, garment: 0xf6efe2, hair: 0x1e1a22, female: true, accessories: ['sunDiscBig', 'robe', 'sash'] },
  'susanoo':       { archetype: 'humanoid', skin: 0xd8a878, garment: 0x2e3e52, hair: 0x1e1a18, bulk: 1.15, accessories: ['katana', 'beard', 'waveBase'] }
};

// ---- procedural builders (minimal helpers in the models.js pattern:
// ellipsoid bodies, tapered limb segments, lathe robes, tube tails/coils,
// layered feather wings; no boxes anywhere). THREE is passed in.
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) return null;
  var anim = [], parts = {};
  var root = new THREE.Group(); root.name = 'myth-' + id;
  function mat(color, o) {
    o = o || {};
    var p = { color: color, roughness: o.rough != null ? o.rough : 0.65,
              metalness: o.metal || 0 };
    if (o.emissive) { p.emissive = o.emissive; p.emissiveIntensity = o.ei != null ? o.ei : 0.8; }
    if (o.opacity != null && o.opacity < 1) { p.transparent = true; p.opacity = o.opacity; }
    if (o.side) p.side = THREE.DoubleSide;
    return new THREE.MeshStandardMaterial(p);
  }
  function mesh(parent, geo, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.scale.set(sx != null ? sx : 1, sy != null ? sy : 1, sz != null ? sz : 1);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  }
  var SPH = new THREE.SphereGeometry(1, 18, 13);
  var CYL = new THREE.CylinderGeometry(0.62, 1, 1, 12); // tapered, thin +Y
  var CONE = new THREE.ConeGeometry(1, 1, 12);
  var TOR = new THREE.TorusGeometry(1, 0.09, 9, 40);
  function ell(p, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    return mesh(p, SPH, material, x, y, z, sx, sy, sz, rx, ry, rz);
  }
  function grp(p, x, y, z, rx, ry, rz) {
    var g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0);
    g.rotation.set(rx || 0, ry || 0, rz || 0); if (p) p.add(g); return g;
  }
  function seg(p, ax, ay, az, bx, by, bz, r, material) { // tapered limb a->b
    var a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz);
    var d = b.clone().sub(a), len = d.length();
    var m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.68, r, len, 10), material);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = true; p.add(m); return m;
  }
  function tube(p, pts, r, material) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]); }));
    var m = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, r, 9, false), material);
    m.castShadow = true; p.add(m); return m;
  }
  function lathe(p, profile, material, x, y, z, s) {
    var pts = profile.map(function (q) { return new THREE.Vector2(q[0], q[1]); });
    return mesh(p, new THREE.LatheGeometry(pts, 24), material, x, y, z, s || 1, 1, s || 1);
  }
  function bob(obj, amp, speed, phase) {
    var y = obj.position.y;
    anim.push(function (t) { obj.position.y = y + Math.sin(t * speed + (phase || 0)) * amp; });
  }
  function sway(obj, axis, amp, speed, phase) {
    var base = obj.rotation[axis];
    anim.push(function (t) { obj.rotation[axis] = base + Math.sin(t * speed + (phase || 0)) * amp; });
  }
  function particles(p, n, color, size, spread, height, y0) {
    var arr = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var a = i * 2.39996, r = spread * (0.35 + ((i * 37) % 10) / 12);
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = (y0 || 0) + ((i * 53) % 17) / 17 * height;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    var pts = new THREE.Points(g, new THREE.PointsMaterial({ color: color,
      size: size, transparent: true, opacity: 0.75,
      blending: THREE.AdditiveBlending, depthWrite: false }));
    p.add(pts);
    anim.push(function (t) { pts.rotation.y = t * 0.5; pts.position.y = Math.sin(t * 1.6) * 0.06; });
    return pts;
  }
  var GOLD = mat(0xd9a83f, { metal: 0.85, rough: 0.32 });
  var STEEL = mat(0xb8c2cc, { metal: 0.85, rough: 0.3 });
  var DARK = mat(0x241e1a, { rough: 0.8 });

  function wings(p, color, scale) { // layered flattened-ellipsoid feathers
    var out = [];
    [-1, 1].forEach(function (s) {
      var w = grp(p, s * 0.16, 1.28, -0.14);
      var fm = mat(color, { rough: 0.9 });
      for (var i = 0; i < 7; i++) {
        var f = i / 6;
        ell(w, fm, s * (0.22 + f * 0.62), 0.34 - f * 0.30, -0.05 - f * 0.10,
            0.34 - f * 0.10, 0.075, 0.16, 0, s * 0.35, s * (0.75 - f * 0.55));
        ell(w, fm, s * (0.16 + f * 0.48), 0.16 - f * 0.34, -0.10 - f * 0.08,
            0.28 - f * 0.08, 0.065, 0.14, 0, s * 0.3, s * (0.45 - f * 0.5));
      }
      w.scale.setScalar(scale || 1); out.push(w);
      sway(w, 'z', 0.10, 1.7, s > 0 ? 0 : 0.4);
    });
    parts.wingL = out[0]; parts.wingR = out[1]; return out;
  }
  function headHuman(p, spec, y) {
    var skin = mat(spec.skin, { rough: 0.6, opacity: spec.ghost ? 0.82 : 1 });
    var h = grp(p, 0, y, 0);
    ell(h, skin, 0, 0, 0, 0.155, 0.185, 0.165);                    // skull
    ell(h, skin, 0, -0.10, 0.05, 0.115, 0.10, 0.12);               // jaw/cheeks
    ell(h, skin, 0, -0.02, 0.165, 0.032, 0.05, 0.045);             // nose
    [-1, 1].forEach(function (s) {
      ell(h, DARK, s * 0.058, 0.025, 0.145, 0.020, 0.016, 0.014); // eyes
      ell(h, skin, s * 0.155, -0.01, 0, 0.03, 0.055, 0.04);       // ears
    });
    var hairM = mat(spec.hair || 0x2a2018, { rough: 0.95 });
    ell(h, hairM, 0, 0.085, -0.045, 0.165, 0.14, 0.17);            // hair cap
    if (spec.female) { // long hair down the back
      tube(h, [[0, 0.10, -0.13], [0, -0.25, -0.20], [0.03, -0.62, -0.18]], 0.085, hairM);
    }
    parts.head = h; return h;
  }
  function animalHead(p, kind, color, y, z, s) {
    var m = mat(color, { rough: 0.85 }), h = grp(p, 0, y, z || 0);
    s = s || 1;
    if (kind === 'jackal' || kind === 'wolf' || kind === 'fox') {
      ell(h, m, 0, 0, 0, 0.15 * s, 0.16 * s, 0.17 * s);
      ell(h, m, 0, -0.045 * s, 0.20 * s, 0.085 * s, 0.075 * s, 0.17 * s); // muzzle
      ell(h, DARK, 0, -0.02 * s, 0.36 * s, 0.045 * s, 0.04 * s, 0.05 * s); // nose
      [-1, 1].forEach(function (sg) {
        mesh(h, CONE, m, sg * 0.09 * s, 0.22 * s, -0.02 * s,
             0.055 * s, (kind === 'jackal' ? 0.34 : 0.20) * s, 0.04 * s, 0, 0, sg * -0.12);
        ell(h, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.5 }),
            sg * 0.07 * s, 0.04 * s, 0.135 * s, 0.024 * s, 0.02 * s, 0.016 * s);
      });
    } else if (kind === 'cat') {
      ell(h, mat(0x2a2628, { rough: 0.8 }), 0, 0, 0, 0.145 * s, 0.155 * s, 0.155 * s);
      ell(h, mat(0x2a2628, { rough: 0.8 }), 0, -0.06 * s, 0.11 * s, 0.09 * s, 0.07 * s, 0.09 * s);
      [-1, 1].forEach(function (sg) {
        mesh(h, CONE, mat(0x2a2628), sg * 0.085 * s, 0.20 * s, 0,
             0.055 * s, 0.20 * s, 0.035 * s, 0, 0, sg * -0.15);
        ell(h, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.6 }),
            sg * 0.06 * s, 0.03 * s, 0.135 * s, 0.026 * s, 0.02 * s, 0.014 * s);
      });
    } else if (kind === 'falcon') {
      ell(h, mat(0xe8e0d0, { rough: 0.85 }), 0, 0, 0, 0.135 * s, 0.16 * s, 0.15 * s);
      ell(h, mat(0x6a4a30, { rough: 0.85 }), 0, 0.07 * s, -0.04 * s, 0.14 * s, 0.11 * s, 0.15 * s);
      mesh(h, CONE, mat(0x3a3632, { rough: 0.5 }), 0, -0.03 * s, 0.20 * s,
           0.055 * s, 0.20 * s, 0.05 * s, 1.9, 0, 0); // hooked beak
      [-1, 1].forEach(function (sg) {
        ell(h, DARK, sg * 0.075 * s, 0.045 * s, 0.11 * s, 0.026 * s, 0.026 * s, 0.02 * s);
      });
    } else if (kind === 'croc') {
      ell(h, mat(0x5e6a4a, { rough: 0.9 }), 0, 0.02 * s, -0.05 * s, 0.16 * s, 0.15 * s, 0.18 * s);
      ell(h, mat(0x6a7a52, { rough: 0.9 }), 0, -0.02 * s, 0.24 * s, 0.11 * s, 0.075 * s, 0.26 * s); // snout
      ell(h, mat(0x8a9a6e, { rough: 0.9 }), 0, -0.10 * s, 0.22 * s, 0.095 * s, 0.05 * s, 0.24 * s); // jaw
      for (var i = 0; i < 6; i++) [-1, 1].forEach(function (sg) {
        mesh(h, CONE, mat(0xf0ead8), sg * 0.085 * s, -0.085 * s, (0.10 + i * 0.07) * s,
             0.016 * s, 0.05 * s, 0.016 * s, Math.PI, 0, 0); // teeth
      });
      [-1, 1].forEach(function (sg) {
        ell(h, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.5 }),
            sg * 0.09 * s, 0.10 * s, 0.08 * s, 0.03 * s, 0.026 * s, 0.026 * s);
      });
    }
    parts.head = h; return h;
  }
  function weapon(p, kind, x, y, z, tilt) {
    var w = grp(p, x, y, z, tilt || 0, 0, 0); parts.weapon = w;
    if (kind === 'spear' || kind === 'staff') {
      seg(w, 0, -0.85, 0, 0, 0.85, 0, 0.028, mat(0x6a4a2e, { rough: 0.85 }));
      if (kind === 'spear') mesh(w, CONE, STEEL, 0, 1.02, 0, 0.055, 0.34, 0.03);
      else { ell(w, GOLD, 0, 0.92, 0, 0.06, 0.09, 0.06);
             mesh(w, TOR, GOLD, 0, 0.92, 0, 0.11, 0.11, 0.11); }
    } else if (kind === 'sword' || kind === 'katana') {
      seg(w, 0, -0.16, 0, 0, 0.10, 0, 0.032, mat(0x2a2e3e, { rough: 0.8 }));
      mesh(w, new THREE.CylinderGeometry(0.075, 0.075, 0.025, 16), GOLD, 0, 0.12, 0);
      tube(w, [[0, 0.14, 0], [0.03, 0.55, 0], [0.10, 0.92, 0]], 0.026, STEEL); // curved blade
      ell(w, STEEL, 0.05, 0.55, 0, 0.012, 0.42, 0.038, 0, 0, -0.12);
    } else if (kind === 'hammer') {
      seg(w, 0, -0.30, 0, 0, 0.28, 0, 0.04, mat(0x4a3626, { rough: 0.85 }));
      var hm = mat(0x7a828e, { metal: 0.8, rough: 0.38 });
      ell(w, hm, 0, 0.42, 0, 0.30, 0.17, 0.17);
      ell(w, hm, -0.26, 0.42, 0, 0.10, 0.15, 0.15); ell(w, hm, 0.26, 0.42, 0, 0.10, 0.15, 0.15);
      mesh(w, TOR, GOLD, 0, 0.42, 0, 0.20, 0.20, 0.20, 0, Math.PI / 2, 0);
    } else if (kind === 'club') {
      tube(w, [[0, -0.4, 0], [0.02, 0.1, 0], [0.05, 0.55, 0]], 0.075, mat(0x3e3a3e, { metal: 0.6, rough: 0.5 }));
      for (var i = 0; i < 8; i++) {
        var a = i / 8 * Math.PI * 2;
        mesh(w, CONE, STEEL, Math.cos(a) * 0.09, 0.18 + (i % 3) * 0.16, Math.sin(a) * 0.09,
             0.03, 0.11, 0.03, Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2);
      }
    } else if (kind === 'sistrum') {
      seg(w, 0, -0.22, 0, 0, 0.05, 0, 0.03, GOLD);
      mesh(w, TOR, GOLD, 0, 0.28, 0, 0.15, 0.19, 0.15);
      [-0.07, 0, 0.07].forEach(function (yy) {
        seg(w, -0.13, 0.28 + yy, 0, 0.13, 0.28 + yy, 0, 0.014, GOLD);
        ell(w, mat(0x3fa7a0, { rough: 0.35 }), -0.05, 0.28 + yy, 0.02, 0.03, 0.03, 0.02);
        ell(w, mat(0x3fa7a0, { rough: 0.35 }), 0.06, 0.28 + yy, 0.02, 0.03, 0.03, 0.02);
      });
    }
    return w;
  }

  function has(a) { return (spec.accessories || []).indexOf(a) >= 0; }
  function humanoid() {
    var bulk = spec.bulk || 1, female = !!spec.female;
    var skinM = mat(spec.skin, { rough: 0.6, opacity: spec.ghost ? 0.82 : 1 });
    var clothM = mat(spec.garment, { rough: 0.9, opacity: spec.ghost ? 0.85 : 1 });
    var body = grp(root, 0, 0, 0); parts.body = body;
    // legs / robe
    if (has('robe') || female) {
      lathe(body, [[0.34, 0.02], [0.30, 0.30], [0.20, 0.72], [0.17, 0.95]],
            clothM, 0, 0, 0, bulk);
    } else if (has('kilt') || has('tigerCloth')) {
      lathe(body, [[0.27, 0.42], [0.24, 0.66], [0.19, 0.92]], clothM, 0, 0, 0, bulk);
      [-1, 1].forEach(function (s) {
        seg(body, s * 0.13 * bulk, 0.55, 0, s * 0.15 * bulk, 0.06, 0.02, 0.085 * bulk, skinM);
        ell(body, skinM, s * 0.15 * bulk, 0.035, 0.09, 0.07, 0.035, 0.13); // foot
      });
      if (has('tigerCloth')) for (var i = 0; i < 5; i++)
        ell(body, DARK, -0.18 + i * 0.09, 0.62 - (i % 2) * 0.12, 0.20 * bulk,
            0.025, 0.09, 0.03, 0, 0, 0.5);
    } else {
      [-1, 1].forEach(function (s) {
        seg(body, s * 0.13 * bulk, 0.92, 0, s * 0.16 * bulk, 0.08, 0.01, 0.10 * bulk,
            has('armour') ? mat(0x6a7482, { metal: 0.6, rough: 0.45 }) : clothM);
        ell(body, mat(0x3a2e24, { rough: 0.85 }), s * 0.16 * bulk, 0.04, 0.07, 0.075, 0.04, 0.14);
      });
    }
    // torso: lathe cuirass/robe over ellipsoid chest
    lathe(body, [[0.19, 0.88], [0.23, 1.10], [0.25, 1.32], [0.19, 1.48], [0.09, 1.56]],
          has('armour') ? mat(0x8a94a4, { metal: 0.75, rough: 0.38 }) : clothM, 0, 0, 0, bulk);
    ell(body, has('armour') ? mat(0x9aa4b4, { metal: 0.75, rough: 0.35 }) : clothM,
        0, 1.34, 0.03, 0.24 * bulk, 0.20, 0.17 * bulk);
    if (has('sash') || has('goldTrim'))
      mesh(body, TOR, has('sash') ? mat(0xc85e3c, { rough: 0.85 }) : GOLD,
           0, 1.02, 0, 0.21 * bulk, 0.21 * bulk, 0.21 * bulk, Math.PI / 2, 0, 0);
    if (has('belt')) mesh(body, TOR, mat(0x6a4a2e, { rough: 0.8 }),
           0, 0.98, 0, 0.23 * bulk, 0.23 * bulk, 0.23 * bulk, Math.PI / 2, 0, 0);
    if (has('goldCollar') || has('necklace')) {
      mesh(body, TOR, GOLD, 0, 1.50, 0.02, 0.17, 0.13, 0.17, Math.PI / 2.4, 0, 0);
      if (has('necklace')) ell(body, mat(0xe8a83c, { emissive: 0x6a3a08, ei: 0.5 }),
                               0, 1.36, 0.19, 0.045, 0.06, 0.03);
    }
    // cloak / feather cloak behind shoulders
    if (has('cloak') || has('redCloak') || has('tatteredCloak') || has('featherCloak')) {
      var cm = mat(has('redCloak') ? 0x9a2e2e : has('featherCloak') ? 0x9a7a56 : spec.garment,
                   { rough: 0.95, side: true });
      var cloak = lathe(body, [[0.42, 0.25], [0.36, 0.80], [0.28, 1.30], [0.20, 1.52]],
                        cm, 0, 0, -0.13, bulk);
      cloak.scale.z = 0.55; parts.cloak = cloak; sway(cloak, 'x', 0.03, 1.3);
      if (has('featherCloak')) for (var f = 0; f < 9; f++) {
        var fa = (f / 8 - 0.5) * 1.7;
        ell(body, mat(f % 2 ? 0xb89a6e : 0x7a5e40, { rough: 0.95 }),
            Math.sin(fa) * 0.30, 1.28 - Math.abs(fa) * 0.22, -0.20,
            0.07, 0.24, 0.035, 0.25, 0, -fa * 0.7);
      }
    }
    // arms (posed per weapon), hands
    var armPose = { L: [-0.34, 0.95, 0.10], R: [0.36, 1.05, 0.14] };
    if (has('hammer') || has('katana') || has('club')) armPose.R = [0.42, 1.62, 0.10];
    if (has('drumRing')) { armPose.L = [-0.44, 1.66, 0.08]; armPose.R = [0.44, 1.66, 0.08]; }
    if (has('bowl')) armPose.L = [-0.30, 1.08, 0.24];
    ['L', 'R'].forEach(function (side) {
      var s = side === 'L' ? -1 : 1, end = armPose[side];
      var arm = grp(body, s * 0.24 * bulk, 1.42, 0);
      seg(arm, 0, 0, 0, (end[0] - s * 0.24 * bulk) * 0.55, (end[1] - 1.42) * 0.55, end[2] * 0.5,
          0.085 * bulk, has('armour') ? mat(0x8a94a4, { metal: 0.7, rough: 0.4 }) : skinM);
      seg(arm, (end[0] - s * 0.24 * bulk) * 0.55, (end[1] - 1.42) * 0.55, end[2] * 0.5,
          end[0] - s * 0.24 * bulk, end[1] - 1.42, end[2], 0.068 * bulk,
          has('gauntlets') ? mat(0x5e6672, { metal: 0.8, rough: 0.4 }) : skinM);
      ell(arm, skinM, end[0] - s * 0.24 * bulk, end[1] - 1.42, end[2], 0.062, 0.075, 0.062);
      parts['arm' + side] = arm; sway(arm, 'x', 0.05, 1.4, s > 0 ? 0 : 1.2);
    });
    // head
    var head;
    if (spec.head) head = animalHead(body, spec.head, spec.skin, 1.72, 0, 1.05);
    else {
      head = headHuman(body, spec, 1.72);
      if (spec.bald) head.children.forEach(function (ch) { // priest: shaved head
        if (ch.position.y > 0.05 && ch.scale.x > 0.15) ch.visible = false; });
    }
    sway(head, 'y', 0.07, 0.9);
    if (has('beard')) {
      var bm = mat(spec.hair || 0x8a7a68, { rough: 0.95 });
      tube(head, [[0, -0.10, 0.10], [0.01, -0.34, 0.14], [0, -0.58, 0.10]], 0.085, bm);
      ell(head, bm, 0, -0.13, 0.13, 0.11, 0.07, 0.07);
    }
    if (has('braid')) tube(head, [[0.13, 0.02, 0.06], [0.17, -0.30, 0.12], [0.15, -0.58, 0.14]],
                           0.045, mat(spec.hair, { rough: 0.95 }));
    if (has('hat')) {
      mesh(head, new THREE.CylinderGeometry(0.30, 0.34, 0.035, 22),
           mat(0x3a4656, { rough: 0.9 }), 0, 0.14, 0);
      lathe(head, [[0.16, 0.14], [0.15, 0.30], [0.08, 0.44], [0.01, 0.50]],
            mat(0x42506a, { rough: 0.9 }), 0, 0, 0, 1);
    }
    if (has('eyepatch')) {
      ell(head, DARK, 0.062, 0.03, 0.15, 0.045, 0.04, 0.025);
      tube(head, [[0.06, 0.05, 0.15], [-0.05, 0.16, 0.10], [-0.15, 0.10, -0.05]], 0.012, DARK);
    }
    if (has('glowEyes')) [-1, 1].forEach(function (s) {
      ell(head, mat(0x9fe8d8, { emissive: 0x3fae96, ei: 1.4 }),
          s * 0.058, 0.025, 0.15, 0.022, 0.018, 0.014); });
    if (has('helmet')) {
      ell(head, mat(0x4a5866, { metal: 0.6, rough: 0.45 }), 0, 0.09, -0.02, 0.19, 0.15, 0.19);
      [-1, 1].forEach(function (s) {
        tube(head, [[s * 0.05, 0.20, 0.05], [s * 0.16, 0.34, 0.05], [s * 0.22, 0.30, 0.05]],
             0.028, GOLD); // maedate crest horns
        ell(head, mat(0x4a5866, { metal: 0.6, rough: 0.45 }),
            s * 0.19, -0.06, -0.03, 0.05, 0.16, 0.15); // neck guard flaps
      });
    }
    if (has('nemes')) {
      var nm = mat(0x2e5a8a, { rough: 0.7 });
      ell(head, nm, 0, 0.10, -0.06, 0.20, 0.16, 0.19);
      [-1, 1].forEach(function (s) {
        ell(head, nm, s * 0.19, -0.16, -0.02, 0.07, 0.26, 0.15);
        ell(head, GOLD, s * 0.19, -0.16, 0.06, 0.055, 0.24, 0.05);
      });
      ell(head, GOLD, 0, 0.16, 0.14, 0.035, 0.07, 0.035); // uraeus
    }
    if (has('sunDisc') || has('sunDiscBig')) {
      var big = has('sunDiscBig'), dy = big ? 1.78 : 2.08, dr = big ? 0.52 : 0.21;
      var disc = grp(body, 0, dy, big ? -0.22 : 0);
      mesh(disc, new THREE.CylinderGeometry(dr, dr, 0.045, 36),
           mat(0xe8b84a, { metal: 0.7, rough: 0.3, emissive: 0x7a4a08, ei: 0.55 }),
           0, 0, 0, 1, 1, 1, Math.PI / 2, 0, 0);
      mesh(disc, TOR, GOLD, 0, 0, 0.02, dr, dr, dr);
      if (!big) tube(disc, [[0, -dr * 0.7, 0.05], [0.05, -dr * 1.05, 0.07], [0, -dr * 1.3, 0.05]],
                     0.028, GOLD); // uraeus cobra below disc
      if (big) for (var ri = 0; ri < 12; ri++) {
        var ra = ri / 12 * Math.PI * 2;
        mesh(disc, CONE, mat(0xe8a83c, { emissive: 0x7a4a08, ei: 0.5 }),
             Math.cos(ra) * dr * 1.18, Math.sin(ra) * dr * 1.18, 0,
             0.05, 0.20, 0.03, 0, 0, ra - Math.PI / 2);
      }
      parts.aura = disc; bob(disc, 0.03, 1.2);
    }
    if (has('horns')) [-1, 1].forEach(function (s) {
      tube(head, [[s * 0.09, 0.14, 0], [s * 0.15, 0.32, -0.02], [s * 0.13, 0.46, -0.04]],
           0.04, mat(0xe8dcc0, { rough: 0.6 })); });
    if (has('longNose')) tube(head, [[0, 0.0, 0.15], [0, -0.03, 0.34], [0, -0.06, 0.48]],
                              0.045, skinM);
    if (has('fangs')) [-1, 1].forEach(function (s) {
      mesh(head, CONE, mat(0xf0ead8), s * 0.06, -0.16, 0.13, 0.022, 0.09, 0.022, Math.PI, 0, 0); });
    if (has('earrings')) [-1, 1].forEach(function (s) {
      ell(head, mat(0x3fa7a0, { rough: 0.3 }), s * 0.17, -0.16, 0.02, 0.03, 0.06, 0.03); });
    if (has('wings')) wings(body, id === 'tengu' ? 0xe8e2d4 : 0xf2eee4, 1.05);
    if (has('shield')) {
      var sh = grp(body, -0.42, 1.02, 0.20, 0, 0.35, 0);
      mesh(sh, new THREE.CylinderGeometry(0.30, 0.30, 0.045, 28),
           mat(0x8a94a4, { metal: 0.8, rough: 0.35 }), 0, 0, 0, 1, 1, 1, Math.PI / 2, 0, 0);
      ell(sh, GOLD, 0, 0, 0.05, 0.09, 0.09, 0.05);
      mesh(sh, TOR, GOLD, 0, 0, 0.03, 0.29, 0.29, 0.29);
      parts.shield = sh;
    }
    // held items at the posed hand
    var R = armPose.R, L = armPose.L;
    if (has('spear')) weapon(body, 'spear', R[0], R[1] - 0.1, R[2], 0.06);
    if (has('staff')) weapon(body, 'staff', R[0], R[1] - 0.05, R[2], 0.04);
    if (has('sword')) weapon(body, 'sword', R[0], R[1], R[2], -0.5);
    if (has('katana')) weapon(body, 'katana', R[0], R[1], R[2], -0.7);
    if (has('hammer')) weapon(body, 'hammer', R[0], R[1] + 0.05, R[2], 0.5);
    if (has('club')) weapon(body, 'club', R[0], R[1], R[2], 0.35);
    if (has('sistrum')) weapon(body, 'sistrum', R[0], R[1] + 0.05, R[2], 0.15);
    if (has('bowl')) {
      lathe(body, [[0.02, 0], [0.13, 0.03], [0.16, 0.10]], mat(0x3a7a8a, { rough: 0.4 }),
            L[0], L[1] - 0.02, L[2], 1);
      ell(body, mat(0x7ab85e, { rough: 0.8 }), L[0], L[1] + 0.10, L[2], 0.11, 0.05, 0.11);
      ell(body, mat(0x8ab8e8, { rough: 0.7 }), L[0] + 0.04, L[1] + 0.16, L[2], 0.045, 0.06, 0.045);
    }
    if (has('drumRing')) {
      var ring = grp(body, 0, 1.62, -0.30); parts.aura = ring;
      mesh(ring, TOR, mat(0x6a4a2e, { rough: 0.8 }), 0, 0, 0, 0.78, 0.78, 0.78);
      for (var di = 0; di < 8; di++) {
        var da = di / 8 * Math.PI * 2 + 0.39;
        var drum = grp(ring, Math.cos(da) * 0.78, Math.sin(da) * 0.78, 0);
        mesh(drum, new THREE.CylinderGeometry(0.17, 0.17, 0.13, 20),
             mat(0x7a3a2e, { rough: 0.7 }), 0, 0, 0, 1, 1, 1, Math.PI / 2, 0, 0);
        mesh(drum, new THREE.CylinderGeometry(0.155, 0.155, 0.02, 20),
             mat(0xe8dcc0, { rough: 0.85 }), 0, 0, 0.07, 1, 1, 1, Math.PI / 2, 0, 0);
        ell(drum, mat(0x2e3a52, { rough: 0.7 }), 0, 0, 0.085, 0.07, 0.07, 0.015);
      }
      [L, R].forEach(function (hand) { // drumsticks
        seg(body, hand[0], hand[1], hand[2], hand[0] * 1.25, hand[1] + 0.34, hand[2] - 0.05,
            0.024, mat(0xc8a878, { rough: 0.8 })); });
      sway(ring, 'z', 0.05, 2.2);
    }
    if (has('ravens')) [-1, 1].forEach(function (s) {
      var rv = grp(body, s * 0.38, 1.58, -0.02);
      ell(rv, mat(0x1e2026, { rough: 0.9 }), 0, 0.10, 0, 0.085, 0.13, 0.16, 0.35, 0, 0);
      ell(rv, mat(0x24262e, { rough: 0.9 }), 0, 0.26, 0.10, 0.065, 0.07, 0.075);
      mesh(rv, CONE, DARK, 0, 0.24, 0.22, 0.028, 0.12, 0.028, Math.PI / 2.2, 0, 0);
      ell(rv, mat(0x2a2c34, { rough: 0.95 }), 0, -0.02, -0.20, 0.06, 0.03, 0.18, 0.5, 0, 0);
      sway(rv, 'y', 0.16, 1.8, s > 0 ? 0 : 2.1);
    });
    if (has('cats')) [[-0.42, 0x2a2628], [0.44, 0xc88a4e]].forEach(function (cfg) {
      var ct = grp(body, cfg[0], 0, 0.30), cm2 = mat(cfg[1], { rough: 0.9 });
      ell(ct, cm2, 0, 0.20, 0, 0.13, 0.20, 0.15);
      ell(ct, cm2, 0, 0.46, 0.04, 0.105, 0.10, 0.105);
      [-1, 1].forEach(function (s) {
        mesh(ct, CONE, cm2, s * 0.06, 0.60, 0.02, 0.04, 0.11, 0.03, 0, 0, s * -0.15);
        seg(ct, s * 0.07, 0.22, 0.10, s * 0.07, 0.03, 0.13, 0.035, cm2);
      });
      tube(ct, [[0.10, 0.08, -0.10], [0.22, 0.06, -0.02], [0.20, 0.16, 0.12]], 0.032, cm2);
      sway(ct, 'y', 0.08, 1.1, cfg[0]);
    });
    if (has('waveBase')) {
      var wm = mat(0x2e6a8a, { rough: 0.45 });
      for (var wi = 0; wi < 7; wi++) {
        var wa = wi / 7 * Math.PI * 2;
        ell(body, wm, Math.cos(wa) * 0.42, 0.10 + (wi % 3) * 0.05, Math.sin(wa) * 0.42,
            0.24, 0.13, 0.18, 0, -wa, 0.4);
        ell(body, mat(0xeef4f0, { rough: 0.6 }), Math.cos(wa) * 0.52, 0.22 + (wi % 3) * 0.05,
            Math.sin(wa) * 0.52, 0.13, 0.07, 0.11);
      }
    }
    bob(body, 0.025, 1.5);
    return 2.0;
  }

  function quadruped() {
    var bulk = spec.bulk || 1;
    var furM = mat(spec.fur, { rough: 0.95 }), bellyM = mat(spec.belly || spec.fur, { rough: 0.95 });
    var body = grp(root, 0, 0, 0); parts.body = body;
    var hippo = has('hippoRear');
    ell(body, furM, 0, 0.78, -0.05, 0.34 * bulk, 0.36 * bulk, 0.62 * bulk);       // barrel
    ell(body, bellyM, 0, 0.64, 0.02, 0.29 * bulk, 0.28 * bulk, 0.52 * bulk);      // belly
    ell(body, furM, 0, 0.88, 0.42, 0.30 * bulk, 0.32 * bulk, 0.30 * bulk);        // shoulders
    if (hippo) ell(body, mat(0x6a5e52, { rough: 0.9 }), 0, 0.80, -0.52,
                   0.38 * bulk, 0.40 * bulk, 0.34 * bulk);                        // hippo rear
    // legs with paws/claws
    [[-0.20, 0.40], [0.20, 0.40], [-0.22, -0.48], [0.22, -0.48]].forEach(function (lp, i) {
      var legM = hippo && i >= 2 ? mat(0x6a5e52, { rough: 0.9 }) : furM;
      seg(body, lp[0] * bulk, 0.72, lp[1] * bulk, lp[0] * bulk, 0.10, lp[1] * bulk + 0.03,
          0.105 * bulk, legM);
      ell(body, legM, lp[0] * bulk, 0.06, lp[1] * bulk + 0.10, 0.10 * bulk, 0.06, 0.15 * bulk);
      for (var c = -1; c <= 1; c++)
        mesh(body, CONE, mat(0xe8e0cc), lp[0] * bulk + c * 0.055, 0.045,
             lp[1] * bulk + 0.24, 0.018, 0.07, 0.018, Math.PI / 2.3, 0, 0);
    });
    // neck + head (faces +Z)
    seg(body, 0, 0.92, 0.52, 0, 1.14, 0.78, 0.20 * bulk, furM);
    var head = animalHead(body, spec.head, spec.fur, 1.22, 0.88, 1.25 * bulk);
    sway(head, 'y', 0.06, 0.8);
    if (has('fangs') && spec.head !== 'croc') [-1, 1].forEach(function (s) {
      mesh(head, CONE, mat(0xf4eedd), s * 0.09, -0.16, 0.34, 0.028, 0.16, 0.028, Math.PI, 0, 0); });
    if (has('mane')) { // lion mane ring of layered tufts
      var maneM = mat(0x8a6a42, { rough: 1 });
      for (var mi = 0; mi < 14; mi++) {
        var ma = mi / 14 * Math.PI * 2;
        ell(body, maneM, Math.cos(ma) * 0.34, 1.18 + Math.sin(ma) * 0.36, 0.72,
            0.13, 0.20, 0.13, 0, 0, ma + Math.PI / 2);
      }
    }
    if (has('gleipnir') || has('chain')) {
      // Gleipnir is a thin silken ribbon, NOT a chain (research sheet).
      var rib = mesh(body, TOR, mat(0xd8d2c2, { rough: 0.55, emissive: 0x4a4638, ei: 0.4 }),
                     0, 1.08, 0.66, 0.30, 0.30, 0.30, 0.5, 0, 0);
      rib.scale.z = 0.35; parts.aura = rib;
      tube(body, [[0.24, 0.92, 0.60], [0.52, 0.45, 0.30], [0.62, 0.06, -0.05]], 0.028,
           mat(0xd8d2c2, { rough: 0.55 })); // ribbon trailing to the binding rock
      ell(body, mat(0x6a6e72, { rough: 1 }), 0.66, 0.14, -0.10, 0.30, 0.22, 0.28);
    }
    // tails
    var tailCount = has('tails3') ? 3 : 1;
    parts.tails = [];
    for (var ti = 0; ti < tailCount; ti++) {
      var spread = (ti - (tailCount - 1) / 2) * 0.34;
      var tail = tube(body, [[spread * 0.4, 0.88, -0.62],
                             [spread, 1.18, -0.98],
                             [spread * 1.25, 1.52, -0.92]], 0.11 * bulk, furM);
      ell(body, bellyM, spread * 1.25, 1.54, -0.92, 0.13 * bulk, 0.17 * bulk, 0.13 * bulk);
      parts.tails.push(tail);
    }
    anim.push(function (t) { body.rotation.y = Math.sin(t * 0.7) * 0.04; });
    bob(body, 0.02, 1.8);
    return 1.55;
  }
  function serpent() {
    var scaleM = mat(spec.scales, { rough: 0.55 }), bellyM = mat(spec.belly, { rough: 0.7 });
    var body = grp(root, 0, 0, 0); parts.body = body;
    // great coil (tail circling toward the head: world-serpent ring)
    var coilPts = [];
    for (var i = 0; i <= 10; i++) {
      var a = i / 10 * Math.PI * 1.85;
      coilPts.push([Math.cos(a) * 0.62, 0.16 + Math.sin(i * 1.3) * 0.05, Math.sin(a) * 0.62 - 0.05]);
    }
    tube(body, coilPts, 0.17, scaleM);
    tube(body, [[0.55, 0.18, 0.28], [0.30, 0.75, 0.30], [0.02, 1.25, 0.22], [-0.05, 1.62, 0.30]],
         0.155, scaleM); // rising neck
    for (var s2 = 0; s2 < 6; s2++) // belly plates up the neck
      ell(body, bellyM, 0.34 - s2 * 0.07, 0.55 + s2 * 0.19, 0.40 - s2 * 0.02,
          0.11, 0.07, 0.05, 0.3, 0, 0.25);
    var head = grp(body, -0.05, 1.74, 0.34); parts.head = head;
    ell(head, scaleM, 0, 0, 0, 0.17, 0.15, 0.22);
    ell(head, scaleM, 0, -0.03, 0.24, 0.115, 0.09, 0.20);       // snout
    ell(head, bellyM, 0, -0.13, 0.20, 0.10, 0.05, 0.18);        // jaw
    [-1, 1].forEach(function (s) {
      ell(head, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.7 }),
          s * 0.10, 0.07, 0.13, 0.032, 0.032, 0.026);
      mesh(head, CONE, mat(0xf4eedd), s * 0.07, -0.14, 0.36, 0.022, 0.13, 0.022, Math.PI, 0, 0);
      ell(head, mat(0x3e7a6a, { rough: 0.7, side: true }),
          s * 0.20, 0.02, -0.10, 0.04, 0.20, 0.13, 0, s * 0.5, s * 0.45); // fins
    });
    tube(head, [[0, -0.08, 0.40], [0, -0.10, 0.56]], 0.014, mat(0xb84a5e, { rough: 0.6 }));
    sway(head, 'y', 0.10, 0.9); bob(body, 0.03, 1.1);
    particles(body, 26, 0x9fd8e8, 0.05, 0.85, 1.1, 0.05);
    return 1.95;
  }
  function sphinx() {
    var stoneM = mat(spec.stone, { rough: 0.95 });
    var body = grp(root, 0, 0, 0); parts.body = body;
    lathe(body, [[0.72, 0.0], [0.66, 0.10], [0.58, 0.20]], mat(0xb89a72, { rough: 1 }),
          0, 0, 0, 1).scale.z = 1.45; // plinth
    ell(body, stoneM, 0, 0.58, -0.18, 0.36, 0.34, 0.66);        // lion barrel
    ell(body, stoneM, 0, 0.72, 0.34, 0.32, 0.36, 0.30);         // chest
    [-1, 1].forEach(function (s) {
      seg(body, s * 0.20, 0.52, 0.42, s * 0.20, 0.24, 0.78, 0.115, stoneM); // forelegs forward
      ell(body, stoneM, s * 0.20, 0.22, 0.92, 0.12, 0.08, 0.20);            // paws
      ell(body, stoneM, s * 0.34, 0.44, -0.52, 0.16, 0.26, 0.34);           // haunches
      for (var c = -1; c <= 1; c++)
        ell(body, mat(0xa88a62, { rough: 1 }), s * 0.20 + c * 0.07, 0.24, 1.10,
            0.028, 0.05, 0.05);
    });
    tube(body, [[0.30, 0.55, -0.78], [0.48, 0.34, -0.55], [0.44, 0.26, -0.10]], 0.055, stoneM);
    var head = headHuman(body, { skin: spec.stone, hair: spec.accent }, 1.28);
    head.scale.setScalar(1.35);
    var nm = mat(spec.accent, { rough: 0.8 });
    ell(head, nm, 0, 0.10, -0.06, 0.21, 0.17, 0.20);            // nemes crown
    [-1, 1].forEach(function (s) {
      ell(head, nm, s * 0.20, -0.18, -0.02, 0.075, 0.28, 0.16);
      ell(head, GOLD, s * 0.20, -0.18, 0.07, 0.06, 0.26, 0.05);
    });
    ell(head, GOLD, 0, 0.17, 0.15, 0.035, 0.075, 0.035);        // uraeus
    sway(head, 'y', 0.04, 0.6);
    return 1.65;
  }
  function scarab() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    var shellM = mat(spec.shell, { rough: 0.35, metal: 0.25 });
    ell(body, shellM, 0, 0.42, -0.08, 0.34, 0.26, 0.46);        // wing-case shell
    ell(body, mat(0x2e6a62, { rough: 0.3, metal: 0.3 }), 0, 0.50, -0.10, 0.28, 0.20, 0.40);
    tube(body, [[0, 0.66, -0.48], [0, 0.70, -0.05], [0, 0.62, 0.30]], 0.018, GOLD); // shell seam
    ell(body, shellM, 0, 0.40, 0.42, 0.20, 0.17, 0.20);         // thorax/head
    [-1, 1].forEach(function (s) {
      ell(body, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.6 }),
          s * 0.11, 0.48, 0.56, 0.04, 0.04, 0.035);
      for (var li = 0; li < 3; li++) {                          // six jointed legs
        var lz = 0.34 - li * 0.32;
        seg(body, s * 0.26, 0.36, lz, s * 0.52, 0.42, lz + (li - 1) * 0.10, 0.045, shellM);
        seg(body, s * 0.52, 0.42, lz + (li - 1) * 0.10, s * 0.62, 0.04, lz + (li - 1) * 0.18,
            0.034, shellM);
      }
      var wing = ell(body, mat(spec.wings, { rough: 0.4, opacity: 0.55, side: true }),
                     s * 0.44, 0.78, -0.28, 0.42, 0.035, 0.20, -0.25, s * 0.55, s * 0.5);
      sway(wing, 'z', 0.16, 7.5, s > 0 ? 0 : 0.3);             // wing flutter
    });
    var sun = ell(body, mat(0xe8b84a, { metal: 0.7, rough: 0.28, emissive: 0x7a4a08, ei: 0.6 }),
                  0, 0.30, 0.86, 0.24, 0.24, 0.24);             // sun ball it pushes (Khepri)
    parts.aura = sun; bob(body, 0.035, 2.4);
    particles(body, 20, 0xffd98a, 0.045, 0.7, 0.9, 0.1);
    return 1.05;
  }
  function kappa() { // canonical: child-size biped, beak, shell, head dish, webbed limbs
    var skinM = mat(spec.skin, { rough: 0.65 }), shellM = mat(spec.shell, { rough: 0.8 });
    var body = grp(root, 0, 0, 0); parts.body = body;
    ell(body, skinM, 0, 0.62, 0.02, 0.26, 0.34, 0.22);          // belly torso
    ell(body, shellM, 0, 0.66, -0.16, 0.30, 0.38, 0.16);        // turtle shell back
    for (var i = 0; i < 3; i++)
      mesh(body, TOR, mat(0x3a5a38, { rough: 0.85 }), 0, 0.48 + i * 0.20, -0.30,
           0.20 - Math.abs(i - 1) * 0.04, 0.16, 0.20, 0.35, 0, 0);
    [-1, 1].forEach(function (s) {
      seg(body, s * 0.24, 0.84, 0, s * 0.40, 0.48, 0.10, 0.07, skinM);   // arms
      ell(body, skinM, s * 0.42, 0.44, 0.12, 0.09, 0.03, 0.11);          // webbed hand
      seg(body, s * 0.14, 0.36, 0, s * 0.18, 0.06, 0.04, 0.085, skinM);  // legs
      ell(body, skinM, s * 0.19, 0.035, 0.14, 0.10, 0.03, 0.16);         // webbed foot
    });
    var head = grp(body, 0, 1.12, 0.02); parts.head = head;
    ell(head, skinM, 0, 0, 0, 0.19, 0.18, 0.18);
    mesh(head, CONE, mat(0xd8b878, { rough: 0.6 }), 0, -0.04, 0.24,
         0.09, 0.22, 0.06, Math.PI / 2.15, 0, 0);               // beak
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.085, 0.05, 0.15, 0.032, 0.032, 0.026);
      ell(head, mat(0xe8a8a0, { rough: 0.8 }), s * 0.15, -0.05, 0.10, 0.05, 0.035, 0.03);
    });
    var dish = grp(head, 0, 0.20, 0);                            // sara water dish
    lathe(dish, [[0.05, 0], [0.16, 0.03], [0.19, 0.09]], mat(0x8a6a4a, { rough: 0.8 }), 0, 0, 0, 1);
    mesh(dish, new THREE.CylinderGeometry(0.155, 0.155, 0.018, 24),
         mat(0x6fc8d8, { rough: 0.15, emissive: 0x1e5a6a, ei: 0.5 }), 0, 0.075, 0);
    parts.aura = dish;
    sway(head, 'x', 0.05, 1.3); bob(body, 0.03, 2.0);
    particles(body, 18, 0x9fd8e8, 0.04, 0.6, 0.8, 0.05);
    return 1.42;
  }
  function artefact(kind) {
    var body = grp(root, 0, 0, 0); parts.body = body;
    lathe(body, [[0.52, 0.0], [0.44, 0.10], [0.30, 0.22], [0.34, 0.30]],
          mat(0x5c564e, { rough: 0.95 }), 0, 0, 0, 1);          // stone pedestal
    mesh(body, TOR, GOLD, 0, 0.34, 0, 0.46, 0.46, 0.46, Math.PI / 2, 0, 0);
    var item = grp(body, 0, 1.05, 0); parts.weapon = item;
    if (kind === 'artefact-hammer') {
      weapon(item, 'hammer', 0, -0.1, 0, 0.9); item.scale.setScalar(1.5);
    } else if (kind === 'artefact-katana') {
      // Kusanagi: imagined form only (regalia is never displayed); straight
      // double-edged chokuto profile per research sheet, on a wooden stand.
      seg(item, -0.62, -0.28, 0, -0.30, -0.28, 0, 0.045, mat(spec.grip, { rough: 0.8 }));
      mesh(item, new THREE.CylinderGeometry(0.10, 0.10, 0.035, 18), GOLD,
           -0.27, -0.28, 0, 1, 1, 1, 0, 0, Math.PI / 2);
      tube(item, [[-0.24, -0.28, 0], [0.25, -0.26, 0], [0.72, -0.22, 0]], 0.034,
           mat(spec.blade, { metal: 0.9, rough: 0.22 }));
      ell(item, mat(spec.blade, { metal: 0.9, rough: 0.22 }), 0.24, -0.25, 0,
          0.50, 0.055, 0.016, 0, 0, 0.05);
      [-0.45, 0.45].forEach(function (sx) {
        seg(body, sx, 0.30, 0, sx, 0.72, 0, 0.045, mat(spec.stand, { rough: 0.85 }));
        ell(body, mat(spec.stand, { rough: 0.85 }), sx, 0.76, 0, 0.09, 0.045, 0.09);
      });
      item.position.y = 1.05;
    } else if (kind === 'artefact-eye') {
      var slab = lathe(item, [[0.05, -0.62], [0.48, -0.55], [0.54, -0.1], [0.50, 0.42], [0.30, 0.66], [0.05, 0.72]],
                       mat(spec.stone, { rough: 0.95 }), 0, 0, -0.10, 1);
      slab.scale.z = 0.42;
      ell(item, GOLD, 0, 0.08, 0.16, 0.34, 0.17, 0.07);         // wedjat eye outline
      ell(item, mat(0xf4ead2, { rough: 0.5 }), 0, 0.08, 0.20, 0.28, 0.125, 0.06);
      ell(item, GOLD, 0, 0.08, 0.25, 0.105, 0.105, 0.06);       // iris
      tube(item, [[-0.36, 0.34, 0.18], [0, 0.44, 0.20], [0.36, 0.34, 0.18]], 0.045, GOLD); // brow
      tube(item, [[-0.12, -0.06, 0.18], [-0.14, -0.34, 0.18], [-0.02, -0.48, 0.18]], 0.04, GOLD); // teardrop
      tube(item, [[0.16, -0.06, 0.18], [0.30, -0.30, 0.18], [0.16, -0.46, 0.18], [0.02, -0.36, 0.18]],
           0.04, GOLD);                                          // spiral curl
    }
    bob(item, 0.07, 1.4);
    anim.push(function (t) { item.rotation.y = Math.sin(t * 0.8) * 0.35; });
    particles(body, 22, 0xffd98a, 0.045, 0.75, 1.3, 0.3);
    return 1.75;
  }
  function spell(kind) {
    var body = grp(root, 0, 0, 0); parts.body = body;
    if (kind === 'spell-rainbow') {
      spec.colours.forEach(function (col, i) {
        var band = mesh(body, new THREE.TorusGeometry(0.95 - i * 0.085, 0.042, 9, 48, Math.PI),
                        mat(col, { rough: 0.4, emissive: col, ei: 0.35, opacity: 0.92 }),
                        0, 0.28, -0.15);
        band.scale.z = 0.6;
      });
      [-1, 1].forEach(function (s) {
        ell(body, mat(0xeef2f4, { rough: 0.95 }), s * 0.88, 0.30, -0.12, 0.30, 0.18, 0.24);
        ell(body, mat(0xdde6ea, { rough: 0.95 }), s * 0.66, 0.42, -0.10, 0.24, 0.16, 0.20);
        ell(body, mat(0x8a929c, { rough: 1 }), s * 0.98, 0.10, -0.05, 0.26, 0.16, 0.26);
      });
      particles(body, 30, 0xbfe8d8, 0.05, 1.0, 1.5, 0.2);
      bob(body, 0.04, 1.0);
      return 1.55;
    }
    if (kind === 'spell-wave') {
      var waterM = mat(spec.water, { rough: 0.35, opacity: 0.94 });
      tube(body, [[-0.85, 0.12, -0.30], [-0.45, 0.75, -0.22], [0.05, 1.28, -0.10],
                  [0.55, 1.30, 0.08], [0.82, 0.95, 0.22]], 0.30, waterM); // curling crest
      tube(body, [[-0.85, 0.10, 0.25], [-0.30, 0.45, 0.30], [0.35, 0.55, 0.28], [0.85, 0.30, 0.20]],
           0.22, waterM);
      for (var i = 0; i < 9; i++) {
        var t = i / 8;
        ell(body, mat(spec.foam, { rough: 0.6 }),
            -0.45 + t * 1.3, 0.85 + Math.sin(t * 2.6) * 0.48, -0.05 + t * 0.3,
            0.16, 0.11, 0.14);
      }
      [-0.55, -0.2, 0.2, 0.55].forEach(function (px) { // papyrus stems
        seg(body, px, 0, -0.55, px * 1.1, 0.85, -0.58, 0.022, mat(0x5e7a42, { rough: 0.9 }));
        ell(body, mat(0x9ab86a, { rough: 0.9 }), px * 1.1, 0.95, -0.58, 0.13, 0.10, 0.13);
      });
      particles(body, 28, 0xbfe4ee, 0.05, 0.95, 1.3, 0.1);
      bob(body, 0.045, 1.6);
      return 1.65;
    }
    // spell-sakura: branch + petal vortex
    tube(body, [[-0.85, 0.15, -0.35], [-0.55, 0.85, -0.28], [-0.10, 1.42, -0.20], [0.45, 1.68, -0.12]],
         0.075, mat(spec.branch, { rough: 0.95 }));
    tube(body, [[-0.10, 1.42, -0.20], [0.30, 1.30, -0.05], [0.68, 1.38, 0.05]], 0.045,
         mat(spec.branch, { rough: 0.95 }));
    var blossomM = mat(spec.petal, { rough: 0.8 }), deepM = mat(0xe88aa8, { rough: 0.8 });
    for (var bi = 0; bi < 26; bi++) {
      var bt = bi / 25, bx = -0.55 + bt * 1.35, by = 0.95 + Math.sin(bt * 2.2) * 0.62;
      ell(body, bi % 3 ? blossomM : deepM, bx + Math.sin(bi * 7.3) * 0.16,
          by + Math.cos(bi * 5.1) * 0.14, -0.18 + (bi % 5) * 0.07, 0.13, 0.10, 0.12);
    }
    var vortex = grp(body, 0.15, 0.55, 0.25); parts.aura = vortex;
    for (var pi = 0; pi < 22; pi++) {
      var pa = pi / 22 * Math.PI * 4, pr = 0.16 + (pi / 22) * 0.55;
      ell(vortex, pi % 2 ? blossomM : deepM, Math.cos(pa) * pr, (pi / 22) * 1.05,
          Math.sin(pa) * pr, 0.075, 0.028, 0.055, pa, pa * 0.7, 0.6);
    }
    anim.push(function (t) { vortex.rotation.y = t * 1.9; });
    bob(body, 0.03, 1.2);
    return 1.85;
  }

  var height;
  switch (spec.archetype) {
    case 'humanoid': height = humanoid(); break;
    case 'quadruped': height = quadruped(); break;
    case 'serpent': height = serpent(); break;
    case 'sphinx': height = sphinx(); break;
    case 'scarab': height = scarab(); break;
    case 'kappa': height = kappa(); break;
    case 'artefact-hammer': case 'artefact-katana': case 'artefact-eye':
      height = artefact(spec.archetype); break;
    default: height = spell(spec.archetype); break;
  }
  var scale = emergenceFor(card).scale;
  root.scale.setScalar(scale);
  var meshes = 0; root.traverse(function () { meshes++; });
  root.userData = {
    parts: parts,
    meta: { id: id, rarity: card.rarity, scale: scale, height: height * scale, meshes: meshes },
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); }
  };
  return root;
}
function registerModels(registry) {
  CARDS.forEach(function (c) {
    registry[c.id] = function (THREE) { return buildModel(c.id, THREE); };
  });
  return registry;
}

return {
  FACTIONS: FACTIONS, VOICES: VOICES, CARDS: CARDS, byId: byId,
  FUSIONS: FUSIONS, ARENAS: ARENAS, ARENA_LIST: ARENA_LIST,
  MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  registerModels: registerModels,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate
};
});
