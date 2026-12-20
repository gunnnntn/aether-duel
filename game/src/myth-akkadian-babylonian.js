// Aether Duel — expansion mythology: AKKADIAN / BABYLONIAN (8 cards).
// Plain script like data.js/arenas.js/models.js and the other myth-*
// modules: attaches window.AD.MYTH_AKKADIAN_BABYLONIAN in the browser,
// module.exports under Node. Coordinator integration (no other file is
// modified by this module):
//   CARDS    -> append to catalogue (fields match game/src/cards.js:
//               id/slug,name,epithet,faction,rarity,type,cost,atk,hp,
//               effect,effectValue,fx,keywords,model,flavour,art,cardArt,
//               artFocus,legendaryArrival). Art paths are reserved only:
//               assets/art/<slug>.jpg + assets/cards/<slug>.jpg.
//   FACTIONS -> merge (hero power included). VOICES -> merge into
//               audio.js VOICES ({f,t} shape). ARENAS -> palette fields
//               match arenas.js exactly; props/pillars are build notes.
//   FUSIONS  -> extra recipes into the existing fusion pool (no new
//               fusion card, so the roster stays exactly 8).
//   buildModel(id, THREE) -> living procedural 3D model matching the 2D
//               spec: THREE.Group base y=0, faces +Z, userData.idle(t),
//               userData.parts, userData.meta. No BoxGeometry anywhere.
//
// Roster: Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Units + 1 Spell +
// 1 Artefact. Rarity is deck frequency, not lore rank (Shamash is Rare
// so Ishtar can be Epic and both legendaries stay Marduk/Tiamat).
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-akkadian-babylonian.md).
//
// RESEARCH RULE: canonical form was researched before art/model spec.
// RESEARCH[id] + ART_SPECS[id] + MODEL_SPECS[id] are one sheet: the 2D
// panel and the 3D model must show the same creature, symbols, colours
// and weapons. Key limits: Tiamat is the primordial salt sea / mother
// of gods in Enuma Elish, NOT a securely depicted dragon (no ancient
// image is securely identified as her) — so no dragon head, wings or
// horns; Marduk's emblems are the spade (marru) and the mushussu;
// Ishtar's are the eight-pointed Venus star, lion and back-weapons;
// Shamash's are shoulder rays and the saw (shassharu). No readable
// fake cuneiform, no sexualised Ishtar/Tiamat, no Burney-relief copy
// (its identity is disputed). Id 'ishtar-babylon' avoids colliding
// with the Mesopotamian set's 'ishtar'.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_AKKADIAN_BABYLONIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTION = 'Akkadian-Babylonian';
var FACTIONS = {};
FACTIONS[FACTION] = { name: 'Akkadia-Babilonia', god: 'Marduk',
  color: '#2e5aa8',
  hero: { name: 'Jaring Anu', cost: 2,
    desc: '1 damage ke satu unit musuh dan unit itu -1 ATK selama 1 ronde. Tanpa unit musuh: tarik 1 kartu.' } };
var HERO_POWERS = {}; HERO_POWERS[FACTION] = FACTIONS[FACTION].hero;

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) + character.
var VOICES = {
  marduk:          { f: 98,  t: 'triangle', character: 'kingly deep baritone, measured, bronze-resonant; fifty-names gravitas, never shouting' },
  tiamat:          { f: 73,  t: 'sine',     character: 'vast sea-mother contralto, slow tide swell; grieving and immense, not a monster growl' },
  'ishtar-babylon':{ f: 233, t: 'triangle', character: 'bright Venus-star alto, commanding war-and-love edge' },
  shamash:         { f: 147, t: 'triangle', character: 'clear judicial tenor, dawn-bright, even and unbribable' },
  mushussu:        { f: 87,  t: 'sawtooth', character: 'low serpent hiss under a lion rumble' },
  apkallu:         { f: 123, t: 'sine',     character: 'calm sage murmur, water-soft' }
};
VOICES[FACTION] = { f: 131, t: 'triangle', character: 'lapis-and-bronze ceremonial, measured Akkadian cadence' };

// [id,name,epithet,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: existing engine keys where behaviour matches; new keys
// (shamashJudgement, spellSevenWinds, ishtarStar, artIshtarGate,
// mardukNet, tiamatSea) are flagged in docs with nearest existing
// fallback for the coordinator until the engine implements them.
var RAW = [
  ['mushussu','Mushussu','Naga Penjaga Marduk','Common','Unit',2,2,3,0.6,
    'Perisai sisik: -1 damage pertama','shield',['shield'],'mushussu',0.44,
    'Ia berbaris di gerbang biru. Kota pun tidur nyenyak.'],
  ['apkallu','Apkallu','Bijak Berjubah Ikan','Common','Unit',2,1,4,0.6,
    'Sembuhkan kristal 1','healCrystal',['heal'],'apkallu-fish',0.36,
    'Dari air tawar Apsu ia naik membawa pengetahuan.'],
  ['shamash','Shamash','Hakim Matahari','Rare','Unit',4,4,4,1.8,
    'Sinar keadilan: 2 damage ke unit musuh terkuat segaris','shamashJudgement',['hunt'],'shamash-rays',0.34,
    'Tidak ada yang tersembunyi dari matahari yang melihat segalanya.'],
  ['tujuh-angin','Tujuh Angin','Angin Perang Marduk','Rare','Spell',3,0,0,7.0,
    '2 damage satu jalur dan dorong unit musuh ke jalur sebelah','spellSevenWinds',['pull'],'spell-seven-winds',0.46,
    'Tujuh angin dilepas. Laut purba pun tidak bisa menutup mulutnya.'],
  ['ishtar-babylon','Ishtar','Bintang Fajar Babilonia','Epic','Unit',6,5,6,2.6,
    'Panah bintang: 2 damage satu jalur, unitmu segaris +1 ATK','ishtarStar',['buff'],'ishtar-lion-star',0.34,
    'Cinta dan perang memakai busur yang sama.'],
  ['gerbang-ishtar','Gerbang Ishtar','Bata Biru Lapis Lazuli','Epic','Artefact',4,0,0,8.5,
    'Unit Akkadia-Babilonia +1 HP dan -1 damage pertama','artIshtarGate',['buff','shield'],'artefact-ishtar-gate',0.48,
    'Siapa melewati gerbang ini, melewati perlindungan para dewa.'],
  ['marduk','Marduk','Raja Para Dewa Babilonia','Legendary','Unit',8,6,7,4.6,
    'Jaring dan angin: kunci satu jalur musuh 1 ronde, 2 damage segaris','mardukNet',['root'],'marduk-spade-mushussu',0.34,
    'Lima puluh nama diberikan kepadanya. Satu kota menjadi takhtanya.'],
  ['tiamat','Tiamat','Laut Purba, Ibu Para Dewa','Legendary','Unit',8,5,9,4.0,
    'Gelombang purba: tarik musuh ke jalurnya, 2 damage segaris','tiamatSea',['pull'],'tiamat-sea-mother',0.40,
    'Sebelum langit diberi nama, airnya sudah ada.']
];

var CARDS = RAW.map(function (r) {
  return { id: r[0], slug: r[0], name: r[1], epithet: r[2], faction: FACTION,
    rarity: r[3], type: r[4], cost: r[5], atk: r[6], hp: r[7],
    effectValue: r[8], effect: r[9], fx: r[10], keywords: r[11],
    model: r[12], artFocus: { x: 0.5, y: r[13] }, flavour: r[14],
    art: 'assets/art/' + r[0] + '.jpg',
    cardArt: 'assets/cards/' + r[0] + '.jpg',
    legendaryArrival: r[3] === 'Legendary' };
});
var byId = {}; CARDS.forEach(function (c) { byId[c.id] = c; });

// Cross-mythology fusion recipes into the existing fusion pool.
// Invented combinations, labelled as such; ingredients are one card
// from this set + one existing card.
var FUSIONS = [
  { id: 'griffin-badai', recipe: ['mushussu', 'pegasus'],
    minCombinedCost: 5, energyCost: 1,
    note: 'INVENTED fusion: Babylonian gate dragon + Olympus winged horse' },
  { id: 'naga-aether', recipe: ['tiamat', 'kraken'],
    minCombinedCost: 10, energyCost: 1,
    note: 'INVENTED fusion: primordial sea mother + Sea deep king' }
];

// Arena: Ishtar Gate / Processional Way with Etemenanki behind.
// Palette fields match arenas.js ARENAS entries exactly; pillars stay
// on the rim following the lanes, plinths sunk into the floor, never
// in a lane or in front of a crystal (arenas.js seating rules).
var ARENAS = {
  'gerbang-babilonia': {
    id: 'gerbang-babilonia', name: 'Gerbang Ishtar Babilonia',
    unlock: 'Menang melawan kubu Akkadia-Babilonia',
    sky: { low: [0.30, 0.24, 0.38], mid: [0.88, 0.58, 0.34], top: [1.0, 0.82, 0.55],
           sunDir: [-0.55, 0.28, -0.79], sunCol: [1.0, 0.76, 0.45] },
    fog: { color: 0x5a4662, near: 44, far: 132 },
    hemi: [0xffe2b8, 0x33283e, 1.05],
    sun: [0xffc888, 3.0, -26, 18, -28], fill: [0x7fa8e0, 0.5],
    stone: { h: 222, s: 38, l: 34 }, marble: '#2e4470', rock: { h: 32, s: 24, l: 34 },
    trim: 0xd9a83f, trimEmissive: 0x5a3805, rune: '255,214,130',
    heart: 0x6fc4ff, heartEmissive: 0x1e6fd8, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xf4dcc0, cloudOpacity: 0.4, ambient: 'embers', pillarH: 1.14, lintel: true,
    props: ['lapis-blue glazed-brick gate towers behind opponent crystals, stepped crenellation, gold/white rosette bands (abstract, no readable cuneiform)',
            'seven-stage Etemenanki ziggurat silhouette far behind the gate, blue-glazed summit shrine',
            'Processional Way lion reliefs in low relief on rim walls (striding lions, ochre on blue)',
            'date palms and Euphrates reed clusters at floor edge, never in lanes'],
    pillars: 'lapis glazed-brick pillars with rosette band and stepped capital; lintel pair frames the gate arch and ziggurat'
  }
};
var ARENA_LIST = Object.keys(ARENAS).map(function (id) {
  var a = ARENAS[id]; return { id: a.id, name: a.name, unlock: a.unlock };
});

// ---- Research sheet: canonical form per card. Full citations in docs.
var RESEARCH = {
  mushussu: { form: 'Mušḫuššu, sacred animal/servant dragon of Marduk (and Nabu), rows on the Ishtar Gate (6th c. BCE)',
    head: 'horned snake head, forked tongue, crest', body: 'long scaly serpent body and neck',
    limbs: 'lion forelegs, eagle talons on hind legs, long tail (scorpion sting in some readings)',
    clothing: 'none', weapons: 'claws, talons, teeth', symbols: 'Ishtar Gate blue glazed brick',
    colours: 'ochre/yellow-brown relief on lapis blue', variants: 'earlier attendant of other gods; winged form is Bašmu constellation, not the gate dragon',
    limits: 'guardian in procession, not a generic western dragon', mustNotChange: 'horned snake head + lion forelegs + eagle hind talons + NO wings' },
  apkallu: { form: 'Apkallu, one of seven pre-Flood sages serving Ea in the Apsu; fish-cloak type is the Babylonian form (Berossus Oannes)',
    head: 'bearded human head under the fish head', body: 'human body inside a whole fish cloak, tail at ankles',
    limbs: 'human arms/legs', clothing: 'fish cloak over robe', weapons: 'none; bucket (banduddu) and cone purifier (mullilu)',
    symbols: 'Apsu fresh water, threshold protection', colours: 'carp silver-green, river teal, clay',
    variants: 'winged human and bird-headed types in Assyrian art; fish-cloak type chosen and named',
    limits: 'no single image certainly shows the sages; identification is scholarly, state it', mustNotChange: 'fish head above human head + bucket + cone, no wings on this type' },
  shamash: { form: 'Shamash (Akkadian; Sumerian Utu), sun god and god of justice, Sippar/Larsa Ebabbar',
    head: 'bearded god, horned headdress', body: 'mature robed human, rising/stepping forward',
    limbs: 'human arms; one holds the large saw (shassharu)', clothing: 'long fringed robe',
    weapons: 'saw; rod-and-ring in later seated form (Hammurabi stele / Sun God Tablet)',
    symbols: 'rays from shoulders, four-pointed solar disc, winged sun', colours: 'dawn gold, white, lapis accents',
    variants: 'seated judge with rod-and-ring; solar disc alone', limits: 'rays + saw are the certain identifiers; keep both',
    mustNotChange: 'shoulder rays + saw + beard; never a generic sun-face' },
  'tujuh-angin': { form: 'The seven winds Marduk creates in Enuma Elish Tablet IV, with net, bow, mace, lightning and storm chariot',
    head: 'none (spell)', body: 'seven distinct wind streams converging into a net', limbs: 'none',
    clothing: 'none', weapons: 'winds + net', symbols: 'four cardinal winds + evil/whirlwind winds',
    colours: 'storm teal, dust gold, lapis', variants: 'four winds given by Anu precede the seven',
    limits: 'spell, no deity portrait; do not show Tiamat being dismembered', mustNotChange: 'exactly seven readable wind streams + net' },
  'ishtar-babylon': { form: 'Ishtar (Akkadian/Babylonian; Sumerian Inanna), love and war, Venus; Akkadian cylinder seals c. 2350-2150 BCE',
    head: 'goddess with horned helmet/cap', body: 'dignified female figure in long robe/armour',
    limbs: 'human arms; foot on leashed lion, weapons rising behind shoulders', clothing: 'flounced robe, martial dress',
    weapons: 'sickle axe / bow, maces and axes on back', symbols: 'eight-pointed Venus star, lion, rosette',
    colours: 'lapis blue, gold, lion ochre', variants: 'nude love form and Burney relief exist; neither used (dignity + disputed identity)',
    limits: 'dignified, never sexualised; star has eight points', mustNotChange: 'eight-pointed star + lion + back-weapons + horned cap' },
  'gerbang-ishtar': { form: 'Ishtar Gate of Babylon, Nebuchadnezzar II c. 569/575 BCE, eighth gate, Processional Way',
    head: 'none (artefact)', body: 'twin lapis-blue glazed-brick towers with arch, stepped crenellation',
    limbs: 'none', clothing: 'none', weapons: 'none',
    symbols: 'alternating mushussu (Marduk) and aurochs bull (Adad) rows, rosette borders, lions on the Way (Ishtar)',
    colours: 'lapis blue glaze, ochre/white/yellow relief, gold rosettes', variants: 'three building phases; final glazed phase shown',
    limits: 'abstract wedge marks only, no readable/fake cuneiform inscription', mustNotChange: 'blue glazed brick + mushussu/bull reliefs + rosettes + twin towers' },
  marduk: { form: 'Marduk, patron and chief god of Babylon, king of gods in Enuma Elish, Esagila/Etemenanki, Jupiter',
    head: 'mature bearded god, horned crown/diadem', body: 'royal robed human, striding/enthroned',
    limbs: 'human arms; spade emblem and bow/mace', clothing: 'royal fringed robe',
    weapons: 'bow and arrow, mace, net, lightning, seven winds (Tablet IV)', symbols: 'triangular spade (marru), mushussu at his side, fifty names',
    colours: 'lapis, gold, storm blue', variants: 'pictures of Marduk himself are rare (seals/statue depiction); emblems carry identity',
    limits: 'mushussu beside him is smaller attendant, not a mount he rides like a horse', mustNotChange: 'beard + horned crown + spade + mushussu attendant' },
  tiamat: { form: 'Tiamat, primordial salt sea and mother of the gods in Enuma Elish; body split to form sky/earth after defeat',
    head: 'woman-like head emerging from sea (text gives mouth, eyes, breasts/udder, tail; no whole-body description)',
    body: 'vast salt-water sea body merging into waves, long tail', limbs: 'human-like arms; no legs, lower body is sea/tail',
    clothing: 'none; foam and wave forms only, modest framing', weapons: 'sea, storm, the eleven monsters she creates (not shown as her body)',
    symbols: 'mingled waters with Apsu, rivers from her eyes in creation account', colours: 'deep salt teal, foam white, storm slate',
    variants: 'late Palmyra relief: woman with snake legs; modern dragon form is a later invention',
    limits: 'NO secure ancient image; never a winged dragon, horns, or gore/dismemberment', mustNotChange: 'sea-mother woman + wave body + tail, no dragon head/wings/horns' }
};

// ---- 2D art spec: one panel per card, matching RESEARCH + MODEL_SPECS.
// UI-typeset text only; nothing baked into the painting.
var ART_SPECS = {
  mushussu: { composition: 'profile stride left-to-right before lapis gate bricks, head raised, forked tongue out, full body incl. tail in frame',
    palette: 'ochre scales, cream belly, lapis background, gold rosette band', must: 'lion forelegs, eagle hind talons, two horns, crest', mustNot: 'wings, western dragon, fire breath, text' },
  apkallu: { composition: 'three-quarter standing sage at a doorway threshold, fish cloak head above his own, bucket low, cone raised in sprinkling gesture',
    palette: 'carp silver-green, river teal, warm clay', must: 'beard, fish tail at ankles, bucket + cone', mustNot: 'wings, bird head, mermaid tail, text' },
  shamash: { composition: 'god stepping forward between two dawn mountain peaks, rays fanning from both shoulders, saw in right hand',
    palette: 'dawn gold, white robe, lapis sky band', must: 'shoulder rays, saw, beard, horned headdress', mustNot: 'sun-face, chariot as main subject, text' },
  'tujuh-angin': { composition: 'seven spiral wind streams from upper corners converging into a glowing net over storm sea',
    palette: 'storm teal, dust gold, lapis', must: 'countable seven streams, net', mustNot: 'people, dragon, gore, text' },
  'ishtar-babylon': { composition: 'goddess standing with one foot on a leashed lion, weapons fanning behind shoulders, eight-pointed star above',
    palette: 'lapis robe, gold star/armour, ochre lion', must: 'eight star points, lion, horned cap, back-weapons', mustNot: 'nudity/sexualisation, Burney owls/talons, text' },
  'gerbang-ishtar': { composition: 'frontal twin blue towers and arch, alternating mushussu and bull relief rows, rosette borders, processional lions at base',
    palette: 'lapis glaze, ochre/white relief, gold rosettes', must: 'glazed brick courses, relief animals, stepped crenellation', mustNot: 'readable cuneiform, modern city, text' },
  marduk: { composition: 'bearded king-god striding, spade emblem raised, bow at side, smaller mushussu attendant at his feet, storm light behind',
    palette: 'lapis and gold robe, storm blue', must: 'spade, horned crown, mushussu, beard', mustNot: 'riding the dragon, Zeus lightning-bolt pose copy, text' },
  tiamat: { composition: 'immense dignified sea-mother rising from salt waves, hair and arms merging into foam, long tail curling through the sea, horizon sky above',
    palette: 'deep teal, foam white, storm slate, faint gold dawn', must: 'woman + sea body + tail, scale and grief', mustNot: 'dragon head, wings, horns, nudity focus, gore, text' }
};

// ---- 3D model specs: same sheet as 2D. plan drives buildModel().
var MODEL_SPECS = {
  mushussu: { plan: 'mushussu', body: 0xc89850, belly: 0xe8d8b0, crest: 0x8a5a2e, aura: 0x7fb2ff },
  apkallu: { plan: 'apkallu', skin: 0xc89870, cloth: 0x3e6e7a, fish: 0x7a9a8a, hair: 0x2e2018, aura: 0x7fe0d8 },
  shamash: { plan: 'humanoid', skin: 0xd8a878, cloth: 0xe8e0cc, trim: 0xd9a83f, hair: 0x3a2a1c,
    beard: true, hornedCap: true, weapon: 'saw', shoulderRays: true, aura: 0xffd070 },
  'tujuh-angin': { plan: 'spell-winds', aura: 0x8fe0e8 },
  'ishtar-babylon': { plan: 'humanoid', skin: 0xe0b898, cloth: 0x2e5aa8, trim: 0xd9a83f, hair: 0x1c1610,
    hornedCap: true, weapon: 'axe', backWeapons: true, star: true, lion: true, aura: 0xffe8a0 },
  'gerbang-ishtar': { plan: 'artefact-gate', aura: 0x6fc4ff },
  marduk: { plan: 'humanoid', skin: 0xc89870, cloth: 0x24457e, trim: 0xd9a83f, hair: 0x241a12,
    beard: true, hornedCap: true, weapon: 'spade', bow: true, mushussuPet: true, aura: 0xffd98a },
  tiamat: { plan: 'tiamat', skin: 0xd8b8a0, hair: 0x1e3a4a, sea: 0x1e5a72, foam: 0xeaf4f2, aura: 0x5ec8e8 }
};
var RARITY_SCALE = { Common: 0.78, Rare: 0.95, Epic: 1.18, Legendary: 1.45 };

function emergenceFor(card) {
  if (!card) return { scale: 1, arrival: 'simple', particles: 'tiny', camera: 'none' };
  if (card.rarity === 'Legendary')
    return { scale: 1.6, arrival: 'cinematic', particles: 'large', camera: 'zoom-shake' };
  if (card.rarity === 'Epic')
    return { scale: 1.3, arrival: 'dramatic', particles: 'medium', camera: 'push-in' };
  if (card.rarity === 'Rare')
    return { scale: 1.1, arrival: 'clear', particles: 'small', camera: 'none' };
  return { scale: 0.85, arrival: 'simple', particles: 'tiny', camera: 'none' };
}

function balanceOf(card) {
  var value = card.atk + card.hp * 0.8 + card.effectValue;
  var budget = card.cost * 2.1 + 0.6;
  return { value: value, budget: budget, ratio: value / budget };
}

function validate(existingIds) {
  var problems = [], seen = {};
  (existingIds || []).forEach(function (id) { seen[id] = 'existing'; });
  var counts = { Common: 0, Rare: 0, Epic: 0, Legendary: 0 };
  var types = { Unit: 0, Spell: 0, Artefact: 0 };
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push(c.id + ' duplicate id');
    seen[c.id] = true;
    if (counts[c.rarity] == null) problems.push(c.id + ' bad rarity');
    else counts[c.rarity]++;
    if (types[c.type] == null) problems.push(c.id + ' bad type');
    else types[c.type]++;
    var b = balanceOf(c);
    if (b.ratio < 0.90 || b.ratio > 1.10)
      problems.push(c.id + ' ratio ' + b.ratio.toFixed(3) + ' out of 0.90-1.10');
    if (!RESEARCH[c.id]) problems.push(c.id + ' missing research');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing 2D art spec');
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing 3D model spec');
    if (c.faction !== FACTION) problems.push(c.id + ' wrong faction');
  });
  if (CARDS.length !== 8) problems.push('roster must be 8, got ' + CARDS.length);
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (r) {
    if (counts[r] !== 2) problems.push(r + ' must be 2, got ' + counts[r]);
  });
  if (types.Spell < 1) problems.push('needs a Spell');
  if (types.Artefact < 1) problems.push('needs an Artefact');
  if (!FACTIONS[FACTION] || !FACTIONS[FACTION].hero) problems.push('missing hero power');
  if (!VOICES[FACTION] || !VOICES.marduk || !VOICES.tiamat) problems.push('missing voices');
  if (!ARENAS['gerbang-babilonia']) problems.push('missing arena');
  FUSIONS.forEach(function (f) {
    if (!f.recipe || f.recipe.length !== 2) problems.push(f.id + ' fusion recipe must be 2');
    else if (!byId[f.recipe[0]] && !byId[f.recipe[1]])
      problems.push(f.id + ' fusion needs one ingredient from this set');
  });
  return problems;
}

// ---- Procedural 3D builder (models.js contract). Shaped forms only:
// lathe robes, ellipsoid bodies, tube necks/tails/winds, cone rays.
// Living idle: bob/breath, accessory sway, aura particles, plan motion.
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown Akkadian-Babylonian card ' + id);
  var anim = [], parts = {}, meshes = 0;
  var root = new THREE.Group(); root.name = 'model-' + id;
  function mat(c, o) { o = o || {};
    return new THREE.MeshStandardMaterial({ color: c,
      roughness: o.rough != null ? o.rough : 0.65, metalness: o.metal || 0,
      emissive: o.emissive || 0x000000, emissiveIntensity: o.ei || 0,
      transparent: !!o.opacity, opacity: o.opacity || 1,
      side: o.side ? THREE.DoubleSide : THREE.FrontSide }); }
  function add(parent, geo, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.scale.set(sx != null ? sx : 1, sy != null ? sy : 1, sz != null ? sz : 1);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    m.castShadow = true; m.receiveShadow = true; parent.add(m); meshes++;
    return m; }
  var SPH = new THREE.SphereGeometry(1, 18, 13),
      CYL = new THREE.CylinderGeometry(1, 1, 1, 14),
      CYLT = new THREE.CylinderGeometry(0.55, 1, 1, 14),
      CONE = new THREE.ConeGeometry(1, 1, 14),
      TOR = new THREE.TorusGeometry(1, 0.12, 10, 36);
  function ell(p, m, x, y, z, sx, sy, sz, rx, ry, rz) {
    return add(p, SPH, m, x, y, z, sx, sy, sz, rx, ry, rz); }
  function seg(p, a, b, r1, r2, m) {
    var va = new THREE.Vector3(a[0], a[1], a[2]),
        vb = new THREE.Vector3(b[0], b[1], b[2]);
    var d = vb.clone().sub(va), len = d.length();
    var mesh = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, 10), m);
    mesh.position.copy(va).add(vb).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    mesh.castShadow = true; p.add(mesh); meshes++; return mesh; }
  function tube(p, pts, r, m) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]); }));
    var mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, r, 9, false), m);
    mesh.castShadow = true; p.add(mesh); meshes++; return mesh; }
  function lathe(p, profile, m, x, y, z, sx, sy, sz) {
    var geo = new THREE.LatheGeometry(profile.map(function (q) {
      return new THREE.Vector2(q[0], q[1]); }), 26);
    return add(p, geo, m, x, y, z, sx, sy, sz); }
  function grp(p, x, y, z) { var g = new THREE.Group();
    g.position.set(x || 0, y || 0, z || 0); p.add(g); return g; }
  function star8(p, x, y, z, s, color) {
    var g = grp(p, x, y, z), m = mat(color, { metal: 0.55, rough: 0.3,
      emissive: color, ei: 0.35 });
    ell(g, m, 0, 0, 0, 0.16 * s, 0.16 * s, 0.05 * s);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      add(g, CONE, m, Math.cos(a) * 0.30 * s, Math.sin(a) * 0.30 * s, 0,
        0.09 * s, 0.34 * s, 0.05 * s, 0, 0, a - Math.PI / 2); }
    anim.push(function (t) { g.rotation.z = Math.sin(t * 0.9) * 0.10; });
    return g; }
  function hornedCap(p, y, color) {
    var m = mat(color, { metal: 0.4, rough: 0.4 });
    add(p, CYLT, m, 0, y, 0, 0.24, 0.30, 0.24);
    [-1, 1].forEach(function (side) {
      tube(p, [[side * 0.18, y + 0.02, 0], [side * 0.34, y + 0.16, -0.02],
        [side * 0.36, y + 0.34, 0.02]], 0.035, m);
      tube(p, [[side * 0.16, y - 0.08, 0], [side * 0.30, y + 0.02, 0.02],
        [side * 0.31, y + 0.18, 0.04]], 0.028, m); }); }
  function lion(p, x, z, s, lying) {
    var g = grp(p, x, 0, z), body = mat(0xc89850), mane = mat(0x8a5a2e);
    ell(g, body, 0, 0.34 * s, 0, 0.52 * s, 0.30 * s, 0.30 * s);
    ell(g, mane, 0.48 * s, 0.52 * s, 0, 0.30 * s, 0.32 * s, 0.30 * s);
    ell(g, body, 0.62 * s, 0.50 * s, 0, 0.20 * s, 0.20 * s, 0.20 * s);
    [[0.34, 0.16], [0.34, -0.16], [-0.34, 0.16], [-0.34, -0.16]].forEach(function (q) {
      seg(g, [q[0] * s, 0.30 * s, q[1] * s],
        [(q[0] + (lying ? 0.22 : 0)) * s, 0.03, q[1] * s], 0.07 * s, 0.055 * s, body); });
    tube(g, [[-0.50 * s, 0.42 * s, 0], [-0.78 * s, 0.55 * s, 0.10 * s],
      [-0.84 * s, 0.86 * s, 0.16 * s]], 0.035 * s, body);
    ell(g, mane, -0.84 * s, 0.90 * s, 0.16 * s, 0.09 * s, 0.11 * s, 0.09 * s);
    anim.push(function (t) { g.position.y = Math.sin(t * 1.7) * 0.015; });
    return g; }
  function mushussuBody(p, s, palette) {
    var g = grp(p, 0, 0, 0), body = mat(palette.body, { rough: 0.55 }),
        belly = mat(palette.belly), crest = mat(palette.crest);
    ell(g, body, 0, 0.52 * s, 0, 0.72 * s, 0.34 * s, 0.32 * s);
    ell(g, belly, 0.05 * s, 0.40 * s, 0.10 * s, 0.62 * s, 0.26 * s, 0.28 * s);
    // scaly ridge
    for (var i = 0; i < 7; i++)
      add(g, CONE, crest, (-0.55 + i * 0.18) * s, 0.86 * s, 0,
        0.07 * s, 0.16 * s, 0.05 * s, 0, 0, -0.25);
    // long neck + horned snake head + forked tongue (NO wings)
    tube(g, [[0.55 * s, 0.62 * s, 0], [0.86 * s, 0.95 * s, 0],
      [0.98 * s, 1.28 * s, 0]], 0.16 * s, body);
    var head = grp(g, 1.02 * s, 1.36 * s, 0);
    ell(head, body, 0, 0, 0, 0.26 * s, 0.17 * s, 0.17 * s);
    ell(head, body, 0.22 * s, -0.04 * s, 0, 0.20 * s, 0.11 * s, 0.13 * s);
    [-1, 1].forEach(function (side) {
      tube(head, [[-0.05 * s, 0.12 * s, side * 0.10 * s],
        [-0.16 * s, 0.34 * s, side * 0.16 * s],
        [-0.08 * s, 0.50 * s, side * 0.18 * s]], 0.035 * s, crest);
      ell(head, mat(0x181410), 0.12 * s, 0.07 * s, side * 0.14 * s,
        0.035 * s, 0.035 * s, 0.035 * s);
      tube(head, [[0.38 * s, -0.06 * s, 0], [0.56 * s, -0.08 * s, side * 0.05 * s],
        [0.68 * s, -0.04 * s, side * 0.12 * s]], 0.016 * s, mat(0xb84a5a)); });
    anim.push(function (t) { head.rotation.y = Math.sin(t * 1.3) * 0.16;
      head.position.y = 1.36 * s + Math.sin(t * 1.9) * 0.03 * s; });
    // lion forelegs
    [-1, 1].forEach(function (side) {
      seg(g, [0.42 * s, 0.48 * s, side * 0.22 * s],
        [0.46 * s, 0.06, side * 0.24 * s], 0.11 * s, 0.085 * s, body);
      ell(g, body, 0.52 * s, 0.06, side * 0.24 * s, 0.14 * s, 0.07 * s, 0.11 * s);
      for (var c = -1; c <= 1; c++)
        add(g, CONE, crest, 0.66 * s, 0.05, (side * 0.24 + c * 0.07) * s,
          0.03 * s, 0.12 * s, 0.03 * s, 0, 0, -Math.PI / 2.3); });
    // eagle hind legs + talons
    [-1, 1].forEach(function (side) {
      seg(g, [-0.42 * s, 0.46 * s, side * 0.22 * s],
        [-0.38 * s, 0.10, side * 0.26 * s], 0.07 * s, 0.05 * s, crest);
      for (var c = -1; c <= 1; c++)
        tube(g, [[-0.38 * s, 0.08, side * 0.26 * s],
          [(-0.24 + Math.abs(c) * -0.04) * s, 0.03, (side * 0.26 + c * 0.11) * s],
          [-0.12 * s, 0.02, (side * 0.26 + c * 0.15) * s]], 0.028 * s, crest); });
    // long tail with sting tip
    tube(g, [[-0.66 * s, 0.52 * s, 0], [-1.05 * s, 0.42 * s, -0.12 * s],
      [-1.30 * s, 0.62 * s, -0.22 * s]], 0.10 * s, body);
    add(g, CONE, crest, -1.36 * s, 0.74 * s, -0.24 * s,
      0.07 * s, 0.26 * s, 0.07 * s, 0, 0, 0.7);
    parts.head = head;
    return g; }
  function humanoid() {
    var g = grp(root, 0, 0, 0), skin = mat(spec.skin),
        cloth = mat(spec.cloth, { rough: 0.8 }), trim = mat(spec.trim || 0xd9a83f,
        { metal: 0.45, rough: 0.35 }), hairM = mat(spec.hair, { rough: 0.9 });
    lathe(g, [[0.02, 0], [0.46, 0.02], [0.40, 0.55], [0.30, 1.05],
      [0.34, 1.38], [0.20, 1.58], [0.02, 1.62]], cloth, 0, 0, 0);
    add(g, TOR, trim, 0, 1.06, 0, 0.32, 0.32, 0.32, Math.PI / 2);
    add(g, TOR, trim, 0, 0.30, 0, 0.43, 0.43, 0.43, Math.PI / 2);
    var head = grp(g, 0, 1.82, 0);
    ell(head, skin, 0, 0, 0, 0.21, 0.25, 0.21);
    ell(head, hairM, 0, 0.10, -0.05, 0.22, 0.20, 0.22);
    ell(head, skin, 0, -0.03, 0.10, 0.17, 0.20, 0.15);
    if (spec.beard) {
      ell(head, hairM, 0, -0.24, 0.10, 0.16, 0.26, 0.13);
      for (var i = -2; i <= 2; i++)
        ell(head, hairM, i * 0.06, -0.38 - Math.abs(i) * -0.02, 0.16,
          0.035, 0.10, 0.035); }
    if (spec.hornedCap) hornedCap(head, 0.22, spec.trim || 0xd9a83f);
    parts.head = head;
    // arms: right raised holding weapon, left open
    seg(g, [0.30, 1.48, 0], [0.62, 1.78, 0.12], 0.09, 0.07, cloth);
    seg(g, [0.62, 1.78, 0.12], [0.74, 2.02, 0.18], 0.065, 0.055, skin);
    seg(g, [-0.30, 1.48, 0], [-0.58, 1.20, 0.14], 0.09, 0.07, cloth);
    seg(g, [-0.58, 1.20, 0.14], [-0.66, 0.96, 0.24], 0.065, 0.055, skin);
    ell(g, skin, -0.66, 0.94, 0.25, 0.07, 0.09, 0.07);
    var hand = grp(g, 0.74, 2.02, 0.18); parts.weaponHand = hand;
    if (spec.weapon === 'saw') {
      // large serrated saw (shassharu): flattened blade + teeth
      ell(hand, trim, 0.10, 0.34, 0, 0.07, 0.42, 0.20);
      for (var tI = 0; tI < 7; tI++)
        add(hand, CONE, trim, 0.10, 0.02 + tI * 0.11, 0.22,
          0.045, 0.12, 0.045, Math.PI / 2.4);
      seg(hand, [0, -0.16, 0], [0.06, 0.02, 0], 0.045, 0.04, mat(0x6e4a2e)); }
    if (spec.weapon === 'spade') {
      seg(hand, [0, -0.42, 0], [0, 0.30, 0], 0.04, 0.035, mat(0x6e4a2e));
      add(hand, CONE, trim, 0, 0.58, 0, 0.20, 0.52, 0.06);
      ell(hand, trim, 0, 0.30, 0, 0.10, 0.08, 0.05); }
    if (spec.weapon === 'axe') {
      seg(hand, [0, -0.30, 0], [0, 0.42, 0], 0.04, 0.035, mat(0x6e4a2e));
      ell(hand, trim, 0.16, 0.38, 0, 0.20, 0.26, 0.05);
      ell(hand, trim, -0.10, 0.38, 0, 0.10, 0.18, 0.05); }
    if (spec.bow) {
      var bow = grp(g, -0.66, 1.25, 0.30);
      tube(bow, [[0, 0.62, 0], [0.20, 0.30, 0], [0.24, 0, 0],
        [0.20, -0.30, 0], [0, -0.62, 0]], 0.03, mat(0x6e4a2e));
      seg(bow, [0, 0.62, 0], [0, -0.62, 0], 0.008, 0.008, mat(0xe8e0cc)); }
    if (spec.backWeapons) {
      [-0.28, -0.10, 0.10, 0.28].forEach(function (x, i) {
        seg(g, [x, 1.55, -0.24], [x * 1.5, 2.18 + (i % 2) * 0.14, -0.34],
          0.035, 0.028, mat(0x6e4a2e));
        ell(g, trim, x * 1.5, 2.28 + (i % 2) * 0.14, -0.34,
          0.09, 0.16, 0.04); }); }
    if (spec.shoulderRays) {
      var rayM = mat(0xffc860, { emissive: 0xff9a2e, ei: 0.65, metal: 0.2 });
      [-1, 1].forEach(function (side) {
        for (var i = 0; i < 4; i++) {
          var a = side * (0.35 + i * 0.30);
          add(g, CONE, rayM, side * 0.34 + Math.sin(a) * 0.30,
            1.62 + Math.cos(a) * 0.30, -0.06,
            0.055, 0.52, 0.055, 0, 0, -a); } });
      anim.push(function (t) { g.rotation.y = Math.sin(t * 0.7) * 0.06; }); }
    if (spec.star) parts.star = star8(g, 0, 2.72, -0.10, 1.15, 0xffd98a);
    if (spec.lion) parts.lion = lion(g, -0.15, 0.62, 0.85, true);
    if (spec.mushussuPet) {
      var pet = mushussuBody(g, 0.52,
        { body: 0xc89850, belly: 0xe8d8b0, crest: 0x8a5a2e });
      pet.position.set(0.55, 0, 0.55); pet.rotation.y = -0.5;
      parts.mushussu = pet; }
    anim.push(function (t) {
      head.rotation.y = Math.sin(t * 0.8) * 0.10;
      hand.rotation.z = Math.sin(t * 1.4) * 0.08; });
    return g; }

  var body = null;
  if (spec.plan === 'mushussu') {
    body = mushussuBody(root, 1.05, spec);
    anim.push(function (t) { body.position.y = Math.abs(Math.sin(t * 2.2)) * 0.04;
      body.rotation.y = Math.sin(t * 0.9) * 0.08; });
  } else if (spec.plan === 'apkallu') {
    body = grp(root, 0, 0, 0);
    var skin = mat(spec.skin), cloth = mat(spec.cloth), fish = mat(spec.fish,
      { rough: 0.45 }), hairM = mat(spec.hair);
    lathe(body, [[0.02, 0], [0.44, 0.02], [0.38, 0.55], [0.29, 1.05],
      [0.32, 1.36], [0.19, 1.56], [0.02, 1.60]], cloth, 0, 0, 0);
    var aHead = grp(body, 0, 1.80, 0.04);
    ell(aHead, skin, 0, 0, 0, 0.20, 0.24, 0.20);
    ell(aHead, hairM, 0, -0.22, 0.09, 0.15, 0.24, 0.12);
    parts.head = aHead;
    // fish cloak: fish head above human head, body down the back, tail fin
    var cloak = grp(body, 0, 0, -0.10);
    ell(cloak, fish, 0, 2.18, -0.02, 0.30, 0.26, 0.34);
    ell(cloak, fish, 0, 2.10, 0.30, 0.20, 0.14, 0.16);
    lathe(cloak, [[0.02, 0], [0.40, 0.10], [0.44, 0.80], [0.38, 1.45],
      [0.30, 1.95], [0.02, 2.10]], fish, 0, 0.05, -0.16, 1, 1, 0.72);
    ell(cloak, fish, -0.18, 0.10, -0.22, 0.20, 0.30, 0.05, 0, 0, 0.5);
    ell(cloak, fish, 0.18, 0.10, -0.22, 0.20, 0.30, 0.05, 0, 0, -0.5);
    [-1, 1].forEach(function (side) {
      ell(cloak, mat(0x181410), side * 0.24, 2.26, 0.16, 0.045, 0.045, 0.045); });
    for (var fi = 0; fi < 5; fi++)
      add(cloak, CONE, fish, 0, 1.85 - fi * 0.34, -0.52,
        0.05, 0.22, 0.14, -0.5);
    parts.cloak = cloak;
    // arms: cone purifier raised, bucket low
    seg(body, [0.29, 1.44, 0], [0.58, 1.72, 0.16], 0.085, 0.065, cloth);
    seg(body, [0.58, 1.72, 0.16], [0.68, 1.94, 0.24], 0.06, 0.05, skin);
    add(body, CONE, mat(0xc8a060), 0.70, 2.10, 0.26, 0.10, 0.34, 0.10, Math.PI);
    seg(body, [-0.29, 1.44, 0], [-0.56, 1.16, 0.16], 0.085, 0.065, cloth);
    seg(body, [-0.56, 1.16, 0.16], [-0.62, 0.92, 0.26], 0.06, 0.05, skin);
    lathe(body, [[0.02, 0], [0.17, 0.02], [0.20, 0.26], [0.23, 0.34]],
      mat(0x8a6a42, { metal: 0.35 }), -0.62, 0.52, 0.28);
    add(body, TOR, mat(0x8a6a42, { metal: 0.35 }), -0.62, 0.92, 0.28,
      0.20, 0.20, 0.20, 0, 0, 0);
    anim.push(function (t) { cloak.rotation.x = Math.sin(t * 1.6) * 0.03;
      aHead.rotation.y = Math.sin(t * 0.7) * 0.08; });
  } else if (spec.plan === 'humanoid') {
    body = humanoid();
  } else if (spec.plan === 'tiamat') {
    body = grp(root, 0, 0, 0);
    var sea = mat(spec.sea, { rough: 0.35, opacity: 0.96 }),
        foam = mat(spec.foam, { rough: 0.5 }), tSkin = mat(spec.skin),
        tHair = mat(spec.hair, { rough: 0.7 });
    // vast wave body (sea, not dragon): layered lathe + curling tubes
    lathe(body, [[0.02, 0], [1.05, 0.04], [0.92, 0.42], [0.62, 0.85],
      [0.40, 1.18], [0.02, 1.30]], sea, 0, 0, 0, 1, 1, 0.88);
    for (var wI = 0; wI < 6; wI++) {
      var wa = wI * Math.PI / 3;
      tube(body, [[Math.cos(wa) * 0.55, 0.55, Math.sin(wa) * 0.48],
        [Math.cos(wa) * 0.95, 0.30, Math.sin(wa) * 0.82],
        [Math.cos(wa + 0.5) * 1.10, 0.10, Math.sin(wa + 0.5) * 0.95]],
        0.13, wI % 2 ? foam : sea); }
    // long tail curling through the sea
    var tail = tube(body, [[-0.45, 0.35, -0.30], [-1.05, 0.22, -0.55],
      [-1.42, 0.42, -0.20], [-1.30, 0.78, 0.18]], 0.17, sea);
    ell(body, foam, -1.28, 0.84, 0.22, 0.20, 0.14, 0.20);
    parts.tail = tail;
    // dignified woman torso emerging, hair merging into foam/water
    var torso = grp(body, 0, 1.05, 0);
    lathe(torso, [[0.02, 0], [0.34, 0.06], [0.30, 0.42], [0.34, 0.72],
      [0.22, 0.95], [0.02, 1.0]], sea, 0, 0, 0);
    ell(torso, tSkin, 0, 0.72, 0.06, 0.27, 0.34, 0.22);
    var tHead = grp(torso, 0, 1.22, 0);
    ell(tHead, tSkin, 0, 0, 0, 0.20, 0.25, 0.20);
    ell(tHead, tHair, 0, 0.10, -0.08, 0.24, 0.30, 0.22);
    ell(tHead, tSkin, 0, -0.03, 0.10, 0.16, 0.20, 0.14);
    [-1, 1].forEach(function (side) {
      tube(torso, [[side * 0.16, 1.34, -0.10], [side * 0.42, 0.95, -0.22],
        [side * 0.48, 0.45, -0.10]], 0.09, tHair);
      seg(torso, [side * 0.28, 0.82, 0], [side * 0.66, 0.55, 0.22],
        0.08, 0.06, tSkin);
      seg(torso, [side * 0.66, 0.55, 0.22], [side * 0.82, 0.28, 0.36],
        0.055, 0.045, tSkin);
      ell(torso, foam, side * 0.84, 0.24, 0.38, 0.13, 0.09, 0.13); });
    parts.head = tHead; parts.torso = torso;
    anim.push(function (t) {
      torso.position.y = 1.05 + Math.sin(t * 1.1) * 0.05;
      torso.rotation.y = Math.sin(t * 0.55) * 0.10;
      tHead.rotation.x = 0.08 + Math.sin(t * 0.8) * 0.04; });
  } else if (spec.plan === 'spell-winds') {
    body = grp(root, 0, 0, 0);
    var windM = mat(0x9fe0e8, { opacity: 0.75, emissive: 0x2e8aa8, ei: 0.4 }),
        dustM = mat(0xe8c888, { opacity: 0.8, emissive: 0x8a5a1e, ei: 0.3 });
    var winds = grp(body, 0, 1.05, 0); parts.winds = winds;
    for (var sI = 0; sI < 7; sI++) {
      var sa = sI * Math.PI * 2 / 7, pts = [];
      for (var pI = 0; pI <= 4; pI++) {
        var pr = 0.95 - pI * 0.17, pa = sa + pI * 0.55;
        pts.push([Math.cos(pa) * pr, (pI - 2) * 0.20, Math.sin(pa) * pr]); }
      tube(winds, pts, 0.055, sI % 2 ? dustM : windM);
      add(winds, CONE, sI % 2 ? dustM : windM,
        Math.cos(sa + 2.2) * 0.28, 0.42, Math.sin(sa + 2.2) * 0.28,
        0.09, 0.30, 0.09, 0, 0, sa); }
    // net at the centre
    var netM = mat(0xffd98a, { emissive: 0xd99a2e, ei: 0.5, metal: 0.3 });
    [0, Math.PI / 3, 2 * Math.PI / 3].forEach(function (a) {
      add(winds, TOR, netM, 0, 0, 0, 0.42, 0.42, 0.42, 0, a, 0); });
    ell(winds, netM, 0, 0, 0, 0.10, 0.10, 0.10);
    lathe(body, [[0.02, 0], [0.85, 0.03], [0.70, 0.22], [0.02, 0.34]],
      mat(0x1e5a72, { rough: 0.35 }), 0, 0, 0);
    anim.push(function (t) { winds.rotation.y = t * 1.5;
      winds.position.y = 1.05 + Math.sin(t * 2.0) * 0.07; });
  } else if (spec.plan === 'artefact-gate') {
    body = grp(root, 0, 0, 0);
    var lapis = mat(0x24457e, { rough: 0.35 }), lapis2 = mat(0x2e5aa8, { rough: 0.35 }),
        ochre = mat(0xd8a85a), cream = mat(0xf0e4c8),
        gold = mat(0xd9a83f, { metal: 0.5, rough: 0.3 });
    [-1, 1].forEach(function (side) {
      // tapered tower (lathe, never a box) with stepped crenellation
      lathe(body, [[0.02, 0], [0.52, 0.03], [0.48, 0.9], [0.44, 1.8],
        [0.48, 2.05], [0.02, 2.12]], lapis, side * 0.78, 0, 0, 1, 1, 0.82);
      for (var ci = 0; ci < 5; ci++) {
        var ca = ci * Math.PI * 2 / 5;
        add(body, CONE, lapis2, side * 0.78 + Math.cos(ca) * 0.40, 2.22,
          Math.sin(ca) * 0.33, 0.11, 0.26, 0.11); }
      // relief rows: mushussu silhouette + bull silhouette + rosettes
      [0.55, 1.15, 1.70].forEach(function (ry, ri) {
        if (ri % 2 === 0) {
          ell(body, ochre, side * 0.78, ry, 0.42, 0.30, 0.15, 0.05);
          ell(body, ochre, side * 0.78 + 0.34, ry + 0.20, 0.42, 0.11, 0.11, 0.05);
          tube(body, [[side * 0.78 - 0.28, ry, 0.42],
            [side * 0.78 - 0.44, ry + 0.14, 0.42]], 0.035, ochre);
        } else {
          ell(body, cream, side * 0.78, ry, 0.42, 0.30, 0.17, 0.05);
          ell(body, cream, side * 0.78 + 0.34, ry + 0.08, 0.42, 0.12, 0.12, 0.05);
          tube(body, [[side * 0.78 + 0.30, ry + 0.18, 0.42],
            [side * 0.78 + 0.46, ry + 0.32, 0.42]], 0.03, cream); }
        star8(body, side * 0.78, ry + 0.34, 0.44, 0.42, 0xf0e4c8); });
      parts[side < 0 ? 'towerL' : 'towerR'] = body; });
    // arch + lintel band with rosettes
    add(body, TOR, lapis2, 0, 1.62, 0, 0.78, 0.78, 0.78, 0, 0, 0);
    lathe(body, [[0.02, 0], [1.05, 0.03], [1.02, 0.22], [0.02, 0.28]],
      lapis, 0, 2.18, 0, 1, 1, 0.55);
    [-0.6, -0.3, 0, 0.3, 0.6].forEach(function (x) {
      star8(body, x, 2.34, 0.30, 0.5, 0xd9a83f); });
    parts.star = star8(body, 0, 2.78, 0, 0.9, 0xffd98a);
    // processional lions at the base
    lion(body, -0.85, 0.72, 0.55, false);
    lion(body, 0.85, 0.72, 0.55, false);
    anim.push(function (t) { body.rotation.y = Math.sin(t * 0.6) * 0.05; });
  }

  // aura particles + ground ring, rarity-scaled
  var scale = RARITY_SCALE[card.rarity] || 1;
  root.scale.setScalar(scale);
  var ring = add(root, TOR, mat(spec.aura, { emissive: spec.aura, ei: 0.55,
    opacity: 0.85 }), 0, 0.04, 0, 0.95, 0.95, 0.95, Math.PI / 2);
  parts.ring = ring; parts.body = body;
  var n = 42, pos = new Float32Array(n * 3), seeds = [];
  for (var i = 0; i < n; i++) {
    seeds.push([Math.random() * Math.PI * 2, 0.55 + Math.random() * 0.65,
      Math.random() * 2.4]); }
  var geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  var points = new THREE.Points(geo, new THREE.PointsMaterial({
    color: spec.aura, size: 0.055, transparent: true, opacity: 0.85 }));
  root.add(points); parts.aura = points;
  var baseY = 0;
  root.userData = {
    id: id, parts: parts,
    meta: { card: card, spec: spec, research: RESEARCH[id],
      artSpec: ART_SPECS[id], emergence: emergenceFor(card), meshes: meshes },
    idle: function (t) {
      root.position.y = baseY + Math.sin(t * 1.8) * 0.035;
      anim.forEach(function (fn) { fn(t); });
      var arr = geo.attributes.position.array;
      for (var j = 0; j < n; j++) {
        var s = seeds[j], a = s[0] + t * 0.7;
        arr[j * 3] = Math.cos(a) * s[1];
        arr[j * 3 + 1] = 0.15 + ((s[2] + t * 0.35) % 2.4);
        arr[j * 3 + 2] = Math.sin(a) * s[1]; }
      geo.attributes.position.needsUpdate = true;
      ring.rotation.z = t * 0.4;
    }
  };
  root.userData.idle(0);
  return root;
}

return { FACTION: FACTION, FACTIONS: FACTIONS, HERO_POWERS: HERO_POWERS,
  VOICES: VOICES, CARDS: CARDS, byId: byId, FUSIONS: FUSIONS,
  ARENAS: ARENAS, ARENA_LIST: ARENA_LIST, RESEARCH: RESEARCH,
  ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  emergenceFor: emergenceFor, balanceOf: balanceOf, validate: validate };
});
