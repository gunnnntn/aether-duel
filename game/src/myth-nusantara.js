// Aether Duel — expansion mythology: Nusantara (10 cards).
// Plain script like data.js/arenas.js/models.js and the other myth-*.js
// expansions: attaches window.AD.MYTH_NUSANTARA in the browser,
// module.exports under Node. Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js exactly,
//              plus `tradition`: the specific people/region each figure
//              belongs to — Nusantara is not one mythology, and the card
//              must never present it as one). Art paths follow the house
//              convention assets/art/<slug>.jpg + assets/cards/<slug>.jpg;
//              no art files ship with this module (see docs).
//   FACTIONS-> merge into data.js FACTIONS (hero power included).
//   VOICES  -> merge into audio.js VOICES map ({f,t} shape; legendary slugs
//              + faction fallback, as in audio.js).
//   ARENAS  -> palette fields match arenas.js ARENAS entries exactly, plus
//              props/pillars notes for the builder.
//   FUSIONS -> extra recipes into the existing 6-card fusion pool (no new
//              fusion cards, so no extra art/rarity slots).
//   ART_SPECS -> per-card flat-2D painting brief (composition/palette/must/
//              avoid) matching the canonical forms in docs/myth-nusantara.md.
//   buildModel(slug, THREE) -> living procedural 3D model matching the art
//              brief, same contract as models.js: THREE.Group base at y=0,
//              faces +Z, userData.idle(t), userData.parts, userData.meta.
//              Or registerModels(registryObject).
// Slug: nusantara-garuda is prefixed because bare 'garuda' belongs to
// the earlier Hindu set (myth-hindu-china-aztec.js); name unchanged.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in docs).
// Roster: Common 2, Rare 3, Epic 3, Legendary 2; 8 Units + 1 Spell +
// 1 Artefact. Rarity is deck frequency, not sacred rank.
// Respect rules baked into the specs (see docs for sources): Barong and
// Rangda are a balance pair (rwa bhineda) — neither is "the evil one" and
// neither destroys the other; Rangda is clothed, never nude/caricatured;
// Nyi Roro Kidul is a dignified queen in sea-green, not a pin-up mermaid;
// Garuda is the mythic bird-man, never a copy of the Garuda Pancasila
// state emblem; the rice spell shows the harvest, not the goddess's body;
// no sacred text, mantra or consecrated-mask replica is baked into art.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_NUSANTARA = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Nusantara: { name: 'Nusantara', god: 'Semar', color: '#2e9e7a',
    hero: { name: 'Pituduh Semar', cost: 2,
      desc: 'Sembuhkan kristalmu terlemah 2 dan unitmu terlemah mendapat Perisai (-1 damage pertama). Tanpa unit: tarik 1 kartu.' } }
};
// Faction identity: guardianship and balance — shields, healing, lane
// control (pull/root/move) and one flying finisher; no direct-damage
// spell, so it cannot out-burst Olympus, and no revive, so it cannot
// out-grind Underworld. Hero power is Semar's counsel, not an attack:
// heal 2 + a shield is in line with Poseidon (1 lane damage + heal 2)
// and Odin (draw 1 + 1 damage) at the same 2-energy, once-per-turn cost.

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}). Timbre notes
// are for the coordinator's procedural synthesis: gamelan-like metallophone
// partials and sea/wind noise, never imitation chant or mantra.
var VOICES = {
  'nyi-roro-kidul': { f: 196, t: 'sine',     timbre: 'calm low female alto, slow, ocean-noise breath under the tone; regal, never shrill' },
  'nusantara-garuda': { f: 147, t: 'sawtooth', timbre: 'resonant chest voice with a brief raptor cry formant on summon only' },
  'barong-ket':     { f: 98,  t: 'triangle', timbre: 'deep wooden jaw-clack percussion, no speech (Barong does not speak in performance)' },
  'rangda':         { f: 175, t: 'sawtooth', timbre: 'dry, commanding older female voice; controlled, not cackling' },
  'semar':          { f: 110, t: 'triangle', timbre: 'warm, unhurried, slightly nasal storyteller; humour without mockery' },
  Nusantara:        { f: 165, t: 'triangle', timbre: 'warm archipelago fallback, soft metallophone partial' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: reuses existing engine keys where behaviour matches (flying, shield,
// moveOnce); new keys (spellPohaci, artKujang, barongGuard, rangdaHex,
// semarGuide, roroWave, garudaDive) are flagged in docs with the nearest
// existing fallback for the coordinator until the engine implements them.
var RAW = [
  // ---- Common (2): a Dayak messenger bird, a Batak house guardian ----
  ['enggang-dayak','Enggang Dayak','Utusan Kanopi','Nusantara','Common','Unit',2,2,2,0.9,
    'Terbang: lewati unit darat','flying',['flying'],'hornbill-enggang',0.42,
    'Ia terbang di atas kanopi, membawa kabar antara langit dan hutan.'],
  ['singa-batak','Singa Batak','Penjaga Rumah Bolon','Nusantara','Common','Unit',2,1,4,0.6,
    'Perisai: -1 damage pertama','shield',['shield'],'singa-gorga',0.44,
    'Wajahnya menghadap keluar, supaya yang buruk tidak sempat masuk.'],

  // ---- Rare (3): Bugis hero + Sundanese spell & artefact ----
  ['sawerigading','Sawerigading','Pangeran Luwu','Nusantara','Rare','Unit',4,4,4,1.2,
    'Berlayar: pindah jalur sekali','moveOnce',['move'],'sawerigading',0.36,
    'Kapalnya dibuat dari satu pohon raksasa. Tujuannya selalu di seberang laut.'],
  ['panen-pohaci','Panen Pohaci','Berkah Padi','Nusantara','Rare','Spell',3,0,0,6.6,
    'Sembuhkan kristal 3, unit segaris +1 HP','spellPohaci',['heal','buff'],'spell-rice',0.46,
    'Padi menguning, lumbung terisi, desa bernapas lagi.'],
  ['kujang','Kujang','Pusaka Sunda','Nusantara','Rare','Artefact',4,0,0,8.4,
    'Serangan pertama unitmu +1 damage','artKujang',['buff'],'artefact-kujang',0.44,
    'Bilah petani yang menjadi pusaka: kecil, melengkung, tidak pernah sia-sia.'],

  // ---- Epic (3): the Balinese balance pair + the Javanese guardian ----
  ['barong-ket','Barong Ket','Raja Roh Penjaga','Nusantara','Epic','Unit',6,4,8,2.2,
    'Penjaga: unit segaris -1 damage pertama','barongGuard',['shield','buff'],'barong-ket',0.44,
    'Rahang kayunya berderak, cermin di bulunya menangkap matahari. Desa aman malam ini.'],
  ['rangda','Rangda','Janda Penyeimbang','Nusantara','Epic','Unit',6,5,6,2.6,
    'Tatapan Rangda: bekukan 1 unit','rangdaHex',['freeze'],'rangda',0.38,
    'Ia bukan untuk dikalahkan. Ia untuk diseimbangkan.'],
  ['semar','Semar','Kyai Lurah Penjaga Jawa','Nusantara','Epic','Unit',5,2,7,3.0,
    'Pituduh: sembuhkan kristal 2, unit segaris +1 HP','semarGuide',['heal','buff'],'semar',0.40,
    'Pelayan yang berani menegur dewa, dan selalu benar saat melakukannya.'],

  // ---- Legendary (2): Queen of the Southern Sea + the divine bird ----
  ['nyi-roro-kidul','Nyi Roro Kidul','Ratu Laut Selatan','Nusantara','Legendary','Unit',8,5,8,4.8,
    'Ombak Selatan: tarik & kunci 1 unit, 2 damage ke jalurnya','roroWave',['pull','root'],'nyi-roro-kidul',0.36,
    'Hijau laut adalah warnanya. Pantai selatan tahu kapan harus diam.'],
  ['nusantara-garuda','Garuda','Raja Burung','Nusantara','Legendary','Unit',8,6,7,4.4,
    'Terbang: lewati unit darat, serangan pertama +2','garudaDive',['flying','buff'],'nusantara-garuda',0.34,
    'Ia menyeberangi langit untuk membebaskan ibunya. Tidak ada rantai yang cukup kuat.']
];

// Specific tradition per card — the anti-generic guarantee. Shown in docs;
// coordinator may surface it as a card subtitle/collection tag.
var TRADITIONS = {
  'enggang-dayak':   'Dayak (Kalimantan) — rhinoceros hornbill / tingang',
  'singa-batak':     'Batak Toba (North Sumatra) — singa gorga house guardian',
  'sawerigading':    'Bugis (South Sulawesi) — La Galigo / Sureq Galigo epic',
  'panen-pohaci':    'Sundanese (West Java) — Nyi Pohaci Sanghyang Asri, rice blessing',
  'kujang':          'Sundanese (West Java) — kujang pusaka blade',
  'barong-ket':      'Balinese Hindu — Barong Ket, Banaspati Raja guardian',
  'rangda':          'Balinese Hindu — Rangda / Calonarang, fierce aspect of Durga',
  'semar':           'Javanese wayang — Semar / Sang Hyang Ismaya, punakawan guardian',
  'nyi-roro-kidul':  'Javanese & Sundanese — Queen of the Southern Sea (Samudra Kidul)',
  'nusantara-garuda':          'Hindu-Buddhist archipelago — Garuda, vahana of Vishnu (not the state emblem)'
};

var CARDS = RAW.map(function (r) {
  return { id: r[0], slug: r[0], name: r[1], epithet: r[2], faction: r[3],
    rarity: r[4], type: r[5], cost: r[6], atk: r[7], hp: r[8],
    effectValue: r[9], effect: r[10], fx: r[11], keywords: r[12],
    model: r[13], artFocus: { x: 0.5, y: r[14] }, flavour: r[15],
    tradition: TRADITIONS[r[0]],
    art: 'assets/art/' + r[0] + '.jpg',
    cardArt: 'assets/cards/' + r[0] + '.jpg',
    legendaryArrival: r[4] === 'Legendary' };
});
var byId = {}; CARDS.forEach(function (c) { byId[c.id] = c; });

// Fusion recipes into the existing fusion pool (2 thematic + 1 bonus).
// Barong+Rangda deliberately does NOT fuse into a "winner": their pairing
// is balance, so each fuses outward with another guardian instead.
var FUSIONS = [
  { id: 'griffin-badai',  recipe: ['nusantara-garuda', 'pegasus'],          minCombinedCost: 8, energyCost: 1, note: 'Nusantara x Olympus: divine bird + winged horse' },
  { id: 'leviathan-es',   recipe: ['nyi-roro-kidul', 'kraken'],   minCombinedCost: 9, energyCost: 1, note: 'Nusantara x Sea: Southern Sea queen + deep king' },
  { id: 'ksatria-eclipse',recipe: ['semar', 'charon'],            minCombinedCost: 7, energyCost: 1, note: 'Nusantara x Underworld: two guides who ferry heroes through' }
];

// Arena theme spec. Palette fields match arenas.js ARENAS entries exactly;
// props/pillars say what to build on the existing rim/plinth system
// (pillars on the rim following the lanes, plinths sunk into the floor,
// never in a lane or in front of a crystal). The split gate is a generic
// candi bentar silhouette, not a replica of a named sacred temple.
var ARENAS = {
  nusantara: {
    id: 'nusantara', name: 'Gerbang Candi & Laut Selatan', unlock: 'Menang melawan kubu Nusantara',
    sky: { low: [0.16, 0.34, 0.36], mid: [0.42, 0.66, 0.62], top: [0.92, 0.78, 0.52],
           sunDir: [-0.5, 0.32, -0.8], sunCol: [1.0, 0.82, 0.55] },
    fog: { color: 0x3a5a58, near: 44, far: 136 },
    hemi: [0xd8f0e2, 0x2e4038, 1.05],
    sun: [0xffe2b0, 3.0, -22, 26, -25], fill: [0x7fd4c8, 0.5],
    stone: { h: 150, s: 10, l: 38 }, marble: '#4a5a52', rock: { h: 160, s: 14, l: 28 },
    trim: 0xc8a84a, trimEmissive: 0x4a3608, rune: '140,240,205',
    heart: 0x3fd4a8, heartEmissive: 0x1e8a6a, flame: 0xffb45e, flameLight: 0xffc078,
    clouds: 0xe8f0e4, cloudOpacity: 0.42, ambient: 'wisps', pillarH: 1.1, lintel: true,
    props: ['split candi bentar gate silhouette behind opponent crystals (generic, no named temple)',
            'tiered meru-roof silhouette + distant volcano cone on rim rocks',
            'frangipani trees and falling petals at rim, rice-terrace steps beyond side rims',
            'sea-green wave band with foam crests beyond the far rim (Southern Sea)',
            'carved spiral (sulur) band on pillar shafts, gold trim'],
    pillars: 'dark volcanic stone, gold trim, warm brazier flames; split-gate pair frames the far crystals, pillars stay on rim following lanes'
  }
};
var ARENA_LIST = [{ id: 'nusantara', name: ARENAS.nusantara.name, unlock: ARENAS.nusantara.unlock }];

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
  var problems = [], seen = {}, counts = { rarity: {}, type: {} };
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    if (!TRADITIONS[c.id]) problems.push(c.id + ' missing tradition');
    counts.rarity[c.rarity] = (counts.rarity[c.rarity] || 0) + 1;
    counts.type[c.type] = (counts.type[c.type] || 0) + 1;
  });
  if (CARDS.length !== 10) problems.push('roster is ' + CARDS.length + ', want 10');
  if (counts.rarity.Common !== 2 || counts.rarity.Rare !== 3 ||
      counts.rarity.Epic !== 3 || counts.rarity.Legendary !== 2)
    problems.push('rarity split wrong: ' + JSON.stringify(counts.rarity));
  if (counts.type.Unit !== 8 || counts.type.Spell !== 1 || counts.type.Artefact !== 1)
    problems.push('type split wrong: ' + JSON.stringify(counts.type));
  FUSIONS.forEach(function (f) {
    f.recipe.forEach(function (id) {
      if (!byId[id] && ['pegasus','kraken','charon'].indexOf(id) < 0)
        problems.push('fusion ' + f.id + ' unknown ingredient ' + id);
    });
  });
  return problems;
}

// ---- 2D art briefs: flat painted panel, no baked text, one clear subject,
// correct anatomy, restrained glow (house anti-AI-slop rules). `must` =
// canonical features that make the figure recognisable; `avoid` = the
// generic/wrong version. The 3D model below follows the same brief.
var ART_SPECS = {
  'enggang-dayak': { composition: 'rhinoceros hornbill in flight over rainforest canopy, wings spread, long tail streaming', palette: 'black plumage, white tail band, orange-red casque and beak, deep green canopy', must: ['huge curved beak with upturned red-orange casque','black body, white-banded long tail feathers','visible wing feather layers'], avoid: ['toucan colours','cartoon bird','feather headdress on a human'] },
  'singa-batak': { composition: 'carved wooden singa guardian head on a house beam end, three-quarter view, gorga panels behind', palette: 'red, black and white gorga paint on dark wood', must: ['upward curving buffalo horns','bulging round eyes, rectangular nose','spiral foliate carving, serpent-like beam body'], avoid: ['real lion','African mask','generic dragon'] },
  'sawerigading': { composition: 'young Bugis prince standing on a great wooden ship deck, sail and rigging behind, sea horizon', palette: 'gold-thread woven sarong bands, deep red sash, teak hull, turquoise sea', must: ['woven sarong with banded pattern','badik dagger at waist','two-masted sailing ship silhouette'], avoid: ['pirate costume','Javanese blangkon/keris as main read','European prince armour'] },
  'panen-pohaci': { composition: 'golden rice sheaf and terraced paddy at harvest, water reflecting sky, no human figure', palette: 'ripe gold rice, young green shoots, mirror water, warm sky', must: ['drooping ripe rice panicles','terraced flooded fields','sense of abundance and calm'], avoid: ['goddess body as spell effect','wheat (not rice)','famine/drought mood'] },
  'kujang': { composition: 'single kujang blade floating over dark cloth, profile view so the silhouette reads instantly', palette: 'patterned steel, dark horn hilt, gold inlay in blade holes', must: ['asymmetrical curved blade, pointed tip (papatuk)','bulging base curve and inward belly curve','small holes (mata) in the blade'], avoid: ['keris wavy blade','straight dagger','oversized sword'] },
  'barong-ket': { composition: 'Barong Ket lion-guardian mid-dance, shaggy body arched, jaw open, frangipani in beard', palette: 'white and gold fibre mane, gilded crown, mirror discs, red/black/white cloth', must: ['lion-like mask, bulging eyes, hinged jaw with teeth','long shaggy fibre body, beard with frangipani','gilded headdress, mirror-glass pieces in fur'], avoid: ['Chinese lion dance copy','real lion','cute mascot'] },
  'rangda': { composition: 'Rangda standing tall, white mask face, long hair cloak to the ground, white cloth in one hand, claws raised', palette: 'white mask, gold tongue and flame ornaments, black-white checkered sash, dark hair', must: ['white mask, bulging concentric eyes, flaring nostrils','curving fangs, long gold tongue','long unkempt hair cloak, long claw nails, white magic cloth'], avoid: ['nude body','Halloween witch hat/broom','cackling caricature','"evil queen" crown'] },
  'semar': { composition: 'Semar leaning forward mid-step, one hand palm-up on his back, other reaching forward with forefinger extended', palette: 'warm skin, black-white checkered hipcloth, plain unornamented dress', must: ['short round body, bulging belly/chest/rear','flat nose, protruding lower jaw, tired eye','checkered hipcloth, forward-leaning wayang wong pose'], avoid: ['slim handsome hero','jester costume/bells','mocking clown makeup'] },
  'nyi-roro-kidul': { composition: 'queen standing on Southern Sea waves, sea-green kebaya and long dodot cloth flowing into foam, dark sand shore far behind', palette: 'sea-green (hijau gadung) and aqua, gold jewellery, white foam, deep ocean', must: ['beautiful dignified woman, long black hair','sea-green kebaya/dodot with gold detail','commanding waves, regal posture'], avoid: ['mermaid tail pin-up','bikini/seashell top','snake body as main form','horror ghost face'] },
  'nusantara-garuda': { composition: 'Garuda descending with wings spread wide, eagle head, human torso, talons forward, small amrita jar in one hand', palette: 'golden-yellow wings, emerald/gold body tones, white face, red wing accents', must: ['eagle beak, big open eyes, crown','part-human torso with two arms, bird talon legs','huge layered wings'], avoid: ['Garuda Pancasila emblem copy (shield, scroll, heraldic pose)','plain eagle with no human form','griffin (lion body)'] }
};

// ---- 3D model specs: archetype + colours + accessories per card,
// sampled from the art brief so the emerged form matches the painting.
var MODEL_SPECS = {
  'enggang-dayak':  { archetype: 'hornbill', body: 0x1e2226, tail: 0xf2efe6, beak: 0xe8c86a, casque: 0xd84a28 },
  'singa-batak':    { archetype: 'singa', wood: 0x5a3a26, red: 0xa83226, white: 0xf0ead8, black: 0x241e1a },
  'sawerigading':   { archetype: 'humanoid', skin: 0xa8764e, garment: 0x7a2e3a, hair: 0x1e1a18, bulk: 1.0, accessories: ['sarongBands','sash','badik','shipSail'] },
  'panen-pohaci':   { archetype: 'spell-rice', rice: 0xe8c85e, shoot: 0x5e9a4a, water: 0x7fc8c8 },
  'kujang':         { archetype: 'artefact-kujang', blade: 0xb8c2cc, grip: 0x3a2a1e, gold: 0xd9a83f },
  'barong-ket':     { archetype: 'barong', mane: 0xf0ead8, gold: 0xd9a83f, red: 0xa83226, black: 0x2a2422 },
  'rangda':         { archetype: 'humanoid', skin: 0xf2eee4, garment: 0x3a3438, hair: 0x2a2226, female: true, bulk: 0.95, accessories: ['rangdaMask','hairCloak','claws','whiteCloth','checkeredSash'] },
  'semar':          { archetype: 'humanoid', skin: 0xb8845a, garment: 0x4a3a2e, hair: 0x2a2018, bulk: 1.35, accessories: ['semarBody','checkeredHipcloth','topknot'] },
  'nyi-roro-kidul': { archetype: 'humanoid', skin: 0xc89878, garment: 0x1e7a62, hair: 0x14181c, female: true, bulk: 0.92, accessories: ['kebaya','goldCrown','waveBase','longHair'] },
  'nusantara-garuda': { archetype: 'nusantara-garuda', body: 0xc8983a, wing: 0xe8b84a, wingTip: 0xb84a2e, face: 0xf2ead8 }
};


// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, lathe robes, tube tails/coils, layered feather wings;
// no boxes anywhere). THREE is passed in; nothing here loads assets.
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
  var CONE = new THREE.ConeGeometry(1, 1, 12);
  var TOR = new THREE.TorusGeometry(1, 0.09, 9, 40);
  function ell(p, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    return mesh(p, SPH, material, x, y, z, sx, sy, sz, rx, ry, rz);
  }
  function grp(p, x, y, z, rx, ry, rz) {
    var g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0);
    g.rotation.set(rx || 0, ry || 0, rz || 0); if (p) p.add(g); return g;
  }
  function seg(p, ax, ay, az, bx, by, bz, r, material) {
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
  function has(a) { return (spec.accessories || []).indexOf(a) >= 0; }

  function wings(p, color, tipColor, y, scale) {
    var out = [];
    [-1, 1].forEach(function (s) {
      var w = grp(p, s * 0.16, y, -0.14);
      for (var i = 0; i < 7; i++) {
        var f = i / 6;
        ell(w, mat(i > 4 && tipColor ? tipColor : color, { rough: 0.9 }),
            s * (0.22 + f * 0.66), 0.36 - f * 0.32, -0.05 - f * 0.10,
            0.36 - f * 0.10, 0.075, 0.16, 0, s * 0.35, s * (0.78 - f * 0.55));
        ell(w, mat(color, { rough: 0.9 }),
            s * (0.16 + f * 0.50), 0.17 - f * 0.35, -0.10 - f * 0.08,
            0.29 - f * 0.08, 0.065, 0.14, 0, s * 0.3, s * (0.46 - f * 0.5));
      }
      w.scale.setScalar(scale || 1); out.push(w);
      sway(w, 'z', 0.11, 1.8, s > 0 ? 0 : 0.4);
    });
    parts.wingL = out[0]; parts.wingR = out[1]; return out;
  }
  function checkeredBand(p, y, radius, rows) {
    var band = grp(p, 0, y, 0);
    for (var row = 0; row < (rows || 2); row++)
      for (var i = 0; i < 12; i++) {
        var a = i / 12 * Math.PI * 2;
        ell(band, mat((i + row) % 2 ? 0xf0ead8 : 0x241e1a, { rough: 0.9 }),
            Math.cos(a) * radius, row * 0.11 - 0.05, Math.sin(a) * radius,
            0.085, 0.055, 0.03, 0, -a + Math.PI / 2, 0);
      }
    return band;
  }

  function humanoid() {
    var bulk = spec.bulk || 1, female = !!spec.female;
    var skinM = mat(spec.skin, { rough: 0.6 });
    var clothM = mat(spec.garment, { rough: 0.9 });
    var hairM = mat(spec.hair || 0x1e1a18, { rough: 0.95 });
    var body = grp(root, 0, 0, 0); parts.body = body;
    if (has('semarBody')) body.rotation.x = 0.16;
    if (female || has('semarBody')) {
      lathe(body, [[0.36, 0.02], [0.32, 0.32], [0.22, 0.72], [0.18, 0.95]],
            clothM, 0, 0, 0, bulk);
    } else {
      lathe(body, [[0.28, 0.40], [0.25, 0.66], [0.20, 0.94]], clothM, 0, 0, 0, bulk);
      [-1, 1].forEach(function (s) {
        seg(body, s * 0.13, 0.55, 0, s * 0.15, 0.06, 0.02, 0.085, skinM);
        ell(body, skinM, s * 0.15, 0.035, 0.09, 0.07, 0.035, 0.13);
      });
    }
    if (has('sarongBands')) for (var bi = 0; bi < 4; bi++)
      mesh(body, TOR, mat(bi % 2 ? 0xd9a83f : 0x2e5a6a, { rough: 0.8 }),
           0, 0.48 + bi * 0.13, 0, 0.27 - bi * 0.015, 0.27 - bi * 0.015, 0.27 - bi * 0.015,
           Math.PI / 2, 0, 0);
    if (has('checkeredHipcloth')) checkeredBand(body, 0.88, 0.30 * bulk, 3);
    if (has('checkeredSash')) checkeredBand(body, 1.00, 0.22, 2);
    lathe(body, [[0.20, 0.88], [0.24, 1.10], [0.26, 1.32], [0.20, 1.48], [0.10, 1.56]],
          has('semarBody') ? skinM : clothM, 0, 0, 0, bulk);
    ell(body, has('semarBody') ? skinM : clothM, 0, 1.32, 0.04,
        0.25 * bulk, 0.21, 0.18 * bulk);
    if (has('semarBody')) {
      ell(body, skinM, 0, 1.08, 0.13, 0.27, 0.24, 0.22);
      ell(body, skinM, 0, 0.92, -0.16, 0.24, 0.20, 0.18);
      mesh(body, TOR, mat(0x6a4a2e, { rough: 0.85 }), 0, 0.98, 0.02,
           0.30, 0.30, 0.30, Math.PI / 2, 0, 0);
    }
    if (has('kebaya')) {
      mesh(body, TOR, GOLD, 0, 1.02, 0, 0.21, 0.21, 0.21, Math.PI / 2, 0, 0);
      ell(body, GOLD, 0, 1.38, 0.20, 0.045, 0.06, 0.03);
      tube(body, [[-0.18, 1.02, 0.14], [-0.30, 0.62, 0.20], [-0.26, 0.24, 0.10]],
           0.055, mat(0x2e9e7a, { rough: 0.85 }));
      tube(body, [[0.18, 1.02, 0.14], [0.32, 0.58, 0.16], [0.28, 0.20, 0.06]],
           0.055, mat(0x2e9e7a, { rough: 0.85 }));
    }
    if (has('sash')) mesh(body, TOR, mat(0xc85e3c, { rough: 0.85 }),
           0, 1.04, 0, 0.22, 0.22, 0.22, Math.PI / 2, 0, 0);
    var armPose = { L: [-0.36, 0.98, 0.10], R: [0.38, 1.08, 0.14] };
    if (has('semarBody')) armPose = { L: [-0.30, 1.02, -0.22], R: [0.34, 1.22, 0.34] };
    if (has('claws')) armPose = { L: [-0.46, 1.58, 0.16], R: [0.46, 1.66, 0.16] };
    if (has('waveBase')) armPose = { L: [-0.40, 1.02, 0.12], R: [0.48, 1.44, 0.22] };
    ['L', 'R'].forEach(function (side) {
      var s = side === 'L' ? -1 : 1, end = armPose[side];
      var arm = grp(body, s * 0.24 * bulk, 1.42, 0);
      var ex = end[0] - s * 0.24 * bulk, ey = end[1] - 1.42;
      seg(arm, 0, 0, 0, ex * 0.55, ey * 0.55, end[2] * 0.5, 0.082 * bulk,
          has('semarBody') ? skinM : clothM);
      seg(arm, ex * 0.55, ey * 0.55, end[2] * 0.5, ex, ey, end[2], 0.065 * bulk, skinM);
      ell(arm, skinM, ex, ey, end[2], 0.06, 0.075, 0.06);
      if (has('claws')) for (var ci = 0; ci < 4; ci++)
        tube(arm, [[ex, ey, end[2]], [ex + s * 0.05, ey + 0.10, end[2] + 0.08],
                   [ex + (ci - 1.5) * 0.045, ey + 0.20, end[2] + 0.13]],
             0.014, mat(0xe8e0cc, { rough: 0.5 }));
      if (has('semarBody') && side === 'R')
        seg(arm, ex, ey, end[2], ex + 0.03, ey + 0.02, end[2] + 0.16, 0.018, skinM);
      if (has('whiteCloth') && side === 'L')
        tube(arm, [[ex, ey, end[2]], [ex - 0.08, ey - 0.42, end[2] + 0.06],
                   [ex - 0.02, ey - 0.86, end[2] + 0.02]], 0.075,
             mat(0xf4f0e4, { rough: 0.9, side: true }));
      parts['arm' + side] = arm; sway(arm, 'x', 0.05, 1.4, s > 0 ? 0 : 1.2);
    });
    if (has('badik')) {
      var bd = grp(body, 0.20, 1.00, 0.16, 0, 0, -0.5); parts.weapon = bd;
      seg(bd, 0, 0.10, 0, 0, 0.24, 0, 0.032, mat(0x3a2a1e, { rough: 0.8 }));
      tube(bd, [[0, 0.08, 0], [0.02, -0.14, 0], [0.05, -0.32, 0]], 0.026, STEEL);
    }
    var head = grp(body, 0, 1.72, 0); parts.head = head;
    if (has('rangdaMask')) {
      var maskM = mat(0xf2eee4, { rough: 0.55 });
      ell(head, maskM, 0, 0, 0, 0.19, 0.23, 0.17);
      ell(head, maskM, 0, -0.14, 0.06, 0.14, 0.11, 0.13);
      [-1, 1].forEach(function (s) {
        ell(head, mat(0xf8f4e8, { rough: 0.4 }), s * 0.085, 0.06, 0.15, 0.055, 0.055, 0.04);
        ell(head, DARK, s * 0.085, 0.06, 0.19, 0.026, 0.026, 0.02);
        mesh(head, TOR, mat(0xa83226, { rough: 0.6 }), s * 0.085, 0.06, 0.175,
             0.045, 0.045, 0.045);
        ell(head, mat(0xa83226, { rough: 0.6 }), s * 0.045, -0.04, 0.175, 0.028, 0.02, 0.02);
        mesh(head, CONE, mat(0xf4ead2, { rough: 0.45 }), s * 0.10, -0.20, 0.14,
             0.032, 0.20, 0.032, Math.PI, 0, s * 0.18);
        mesh(head, CONE, GOLD, s * 0.11, 0.26, 0.02, 0.045, 0.20, 0.045, 0, 0, s * -0.35);
        ell(head, maskM, s * 0.20, 0.0, 0, 0.04, 0.09, 0.06);
      });
      var tongue = tube(head, [[0, -0.16, 0.16], [0.01, -0.38, 0.20], [0, -0.62, 0.17]],
                        0.045, GOLD);
      tongue.scale.x = 1.5; parts.aura = tongue; sway(tongue, 'x', 0.04, 1.6);
      mesh(head, CONE, GOLD, 0, 0.30, 0.04, 0.05, 0.22, 0.05);
    } else {
      ell(head, skinM, 0, 0, 0, 0.155, 0.185, 0.165);
      ell(head, skinM, 0, -0.10, 0.05, has('semarBody') ? 0.14 : 0.115, 0.10, 0.12);
      if (has('semarBody')) {
        ell(head, skinM, 0, -0.03, 0.16, 0.055, 0.035, 0.04);
        ell(head, skinM, 0, -0.17, 0.10, 0.10, 0.05, 0.08);
      } else ell(head, skinM, 0, -0.02, 0.165, 0.032, 0.05, 0.045);
      [-1, 1].forEach(function (s) {
        ell(head, DARK, s * 0.058, 0.025, 0.145, 0.020, 0.016, 0.014);
        ell(head, skinM, s * 0.155, -0.01, 0, 0.03, 0.055, 0.04);
      });
      if (has('semarBody'))
        ell(head, skinM, -0.058, 0.045, 0.145, 0.032, 0.018, 0.02);
      ell(head, hairM, 0, 0.09, -0.05, 0.165, 0.135, 0.17);
      if (has('topknot')) ell(head, hairM, 0, 0.24, -0.06, 0.06, 0.07, 0.06);
      if (female || has('longHair'))
        tube(head, [[0, 0.10, -0.13], [0.02, -0.35, -0.20], [0, -0.85, -0.16]], 0.09, hairM);
      if (has('goldCrown')) {
        mesh(head, TOR, GOLD, 0, 0.16, 0, 0.14, 0.14, 0.14, Math.PI / 2.15, 0, 0);
        for (var gi = -2; gi <= 2; gi++)
          mesh(head, CONE, GOLD, gi * 0.065, 0.26 - Math.abs(gi) * 0.02, 0.06,
               0.028, 0.13, 0.028);
        ell(head, mat(0x2e9e7a, { emissive: 0x0e5a42, ei: 0.7 }), 0, 0.17, 0.15, 0.035, 0.045, 0.025);
      }
    }
    if (has('hairCloak')) {
      for (var hi = 0; hi < 9; hi++) {
        var ha = (hi / 8 - 0.5) * 2.2;
        tube(body, [[Math.sin(ha) * 0.16, 1.86, -Math.cos(ha) * 0.10],
                    [Math.sin(ha) * 0.34, 1.05, -0.20 - Math.abs(ha) * 0.05],
                    [Math.sin(ha) * 0.40, 0.18, -0.24]], 0.045, hairM);
      }
    }
    sway(head, 'y', 0.07, 0.9);
    if (has('shipSail')) {
      var ship = grp(body, 0, 0, -0.55); parts.aura = ship;
      seg(ship, 0, 0, 0, 0, 2.15, 0, 0.035, mat(0x5a3a26, { rough: 0.85 }));
      seg(ship, -0.62, 1.92, 0, 0.62, 1.92, 0, 0.025, mat(0x5a3a26, { rough: 0.85 }));
      var sail = lathe(ship, [[0.02, 0.55], [0.42, 0.85], [0.50, 1.30], [0.34, 1.85], [0.02, 1.92]],
                       mat(0xf0ead8, { rough: 0.9, side: true }), 0, 0, 0, 1);
      sail.scale.z = 0.18; sway(sail, 'y', 0.05, 1.1);
      tube(ship, [[-0.85, 0.10, 0.10], [-0.40, -0.02, 0.16], [0.40, -0.02, 0.16], [0.85, 0.14, 0.08]],
           0.09, mat(0x6a452c, { rough: 0.85 }));
    }
    if (has('waveBase')) {
      var waveM = mat(0x1e7a72, { rough: 0.35, opacity: 0.95 });
      var foamM = mat(0xeef6f2, { rough: 0.6 });
      lathe(body, [[0.62, 0.0], [0.50, 0.14], [0.34, 0.30]], waveM, 0, 0, 0, 1);
      tube(body, [[-0.72, 0.08, -0.30], [-0.40, 0.55, -0.34], [0.05, 0.78, -0.30], [0.42, 0.55, -0.26]],
           0.13, waveM);
      tube(body, [[0.72, 0.06, 0.22], [0.38, 0.42, 0.30], [-0.05, 0.55, 0.32]],
           0.11, waveM);
      for (var wi = 0; wi < 8; wi++) {
        var wa = wi / 8 * Math.PI * 2;
        ell(body, foamM, Math.cos(wa) * 0.55, 0.10 + (wi % 3) * 0.05, Math.sin(wa) * 0.55,
            0.13, 0.07, 0.11);
      }
      particles(body, 26, 0x9fe8d8, 0.045, 0.85, 1.5, 0.15);
    }
    bob(body, 0.025, 1.6);
    return has('waveBase') ? 2.15 : 1.95;
  }

  function hornbill() {
    var body = grp(root, 0, 0.55, 0); parts.body = body;
    var blackM = mat(spec.body, { rough: 0.85 });
    ell(body, blackM, 0, 0.42, 0, 0.30, 0.28, 0.46, 0.35, 0, 0);
    ell(body, mat(0xf2efe6, { rough: 0.9 }), 0, 0.30, 0.22, 0.20, 0.18, 0.26);
    for (var ti = -2; ti <= 2; ti++) {
      tube(body, [[ti * 0.05, 0.34, -0.38], [ti * 0.07, 0.16, -0.78], [ti * 0.08, 0.02, -1.12]],
           0.045, mat(spec.tail, { rough: 0.9 }));
      ell(body, blackM, ti * 0.08, 0.05, -1.04, 0.05, 0.035, 0.10);
    }
    wings(body, spec.body, 0xf2efe6, 0.62, 0.92);
    var head = grp(body, 0, 0.78, 0.38); parts.head = head;
    ell(head, blackM, 0, 0, 0, 0.17, 0.18, 0.19);
    ell(head, mat(0xf2efe6, { rough: 0.9 }), 0, -0.10, 0.08, 0.12, 0.10, 0.12);
    tube(head, [[0, 0.02, 0.14], [0, -0.04, 0.48], [0, -0.22, 0.72]],
         0.085, mat(spec.beak, { rough: 0.45 }));
    tube(head, [[0, -0.10, 0.14], [0, -0.16, 0.44], [0, -0.28, 0.64]],
         0.055, mat(0xd8b45e, { rough: 0.5 }));
    ell(head, mat(spec.casque, { rough: 0.5 }), 0, 0.16, 0.30, 0.10, 0.11, 0.30, -0.35, 0, 0);
    mesh(head, CONE, mat(spec.casque, { rough: 0.5 }), 0, 0.24, 0.52,
         0.07, 0.24, 0.07, 1.15, 0, 0);
    [-1, 1].forEach(function (s) {
      ell(head, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.5 }), s * 0.13, 0.05, 0.12,
          0.032, 0.032, 0.026);
      seg(body, s * 0.12, 0.22, 0.10, s * 0.14, -0.18, 0.14, 0.035, DARK);
      for (var ci = 0; ci < 3; ci++)
        tube(body, [[s * 0.14, -0.20, 0.14], [s * 0.14 + (ci - 1) * 0.06, -0.30, 0.28]],
             0.018, DARK);
    });
    sway(head, 'y', 0.10, 1.1); bob(body, 0.06, 2.0);
    particles(body, 14, 0xbfe8c8, 0.04, 0.8, 1.0, 0.1);
    return 1.75;
  }

  function singa() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    var woodM = mat(spec.wood, { rough: 0.9 });
    var redM = mat(spec.red, { rough: 0.8 }), whiteM = mat(spec.white, { rough: 0.8 });
    lathe(body, [[0.55, 0.0], [0.46, 0.12], [0.32, 0.24]], mat(0x4a3424, { rough: 0.95 }), 0, 0, 0, 1);
    tube(body, [[0, 0.62, -0.10], [0.10, 0.42, -0.55], [-0.08, 0.30, -0.92], [0.05, 0.52, -1.18]],
         0.17, woodM);
    for (var si = 0; si < 6; si++)
      mesh(body, TOR, si % 2 ? redM : whiteM, Math.sin(si * 1.4) * 0.08,
           0.58 - si * 0.05, -0.28 - si * 0.15, 0.175, 0.175, 0.175, 0.5, 0, 0);
    seg(body, 0, 0.24, -0.05, 0, 0.72, 0.02, 0.16, woodM);
    var head = grp(body, 0, 1.02, 0.10); parts.head = head;
    ell(head, woodM, 0, 0, 0, 0.34, 0.36, 0.26);
    ell(head, redM, 0, -0.20, 0.16, 0.24, 0.14, 0.14);
    ell(head, whiteM, 0, -0.30, 0.20, 0.16, 0.05, 0.08);
    ell(head, woodM, 0, 0.02, 0.24, 0.09, 0.20, 0.07);
    [-1, 1].forEach(function (s) {
      ell(head, whiteM, s * 0.17, 0.12, 0.20, 0.085, 0.085, 0.06);
      ell(head, DARK, s * 0.17, 0.12, 0.26, 0.038, 0.038, 0.03);
      tube(head, [[s * 0.24, 0.24, 0], [s * 0.46, 0.48, -0.02], [s * 0.50, 0.78, 0.02]],
           0.065, whiteM);
      ell(head, redM, s * 0.50, 0.84, 0.02, 0.09, 0.07, 0.07);
      mesh(head, TOR, redM, s * 0.30, -0.08, 0.16, 0.10, 0.10, 0.10);
      mesh(head, TOR, whiteM, s * 0.30, -0.08, 0.20, 0.055, 0.055, 0.055);
      mesh(head, CONE, whiteM, s * 0.14, -0.34, 0.18, 0.035, 0.14, 0.035, Math.PI, 0, 0);
    });
    tube(head, [[0, 0.32, 0.05], [0, 0.62, 0.08], [0, 0.88, 0.12]], 0.055, whiteM);
    ell(head, redM, 0, 0.94, 0.13, 0.07, 0.09, 0.06);
    sway(head, 'y', 0.05, 0.8); bob(body, 0.02, 1.4);
    return 2.05;
  }

  function barong() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    var maneM = mat(spec.mane, { rough: 0.95 });
    var darkM = mat(spec.black, { rough: 0.9 });
    var redM = mat(spec.red, { rough: 0.85 });
    ell(body, maneM, 0, 0.78, -0.25, 0.42, 0.40, 0.72);
    for (var fi = 0; fi < 26; fi++) {
      var fa = fi / 26 * Math.PI * 2, fz = -0.85 + (fi % 5) * 0.28;
      ell(body, fi % 3 ? maneM : mat(0xd8c8a8, { rough: 0.95 }),
          Math.cos(fa) * 0.40, 0.78 + Math.sin(fa) * 0.36, fz,
          0.11, 0.20, 0.11, Math.sin(fa) * 0.6, 0, -Math.cos(fa) * 0.6);
      if (fi % 4 === 0)
        ell(body, mat(0xcfe8f0, { metal: 0.9, rough: 0.15 }),
            Math.cos(fa) * 0.48, 0.82 + Math.sin(fa) * 0.38, fz + 0.05, 0.045, 0.045, 0.02);
    }
    [-1, 1].forEach(function (s) {
      seg(body, s * 0.26, 0.62, 0.28, s * 0.28, 0.06, 0.34, 0.13, maneM);
      seg(body, s * 0.28, 0.66, -0.78, s * 0.30, 0.06, -0.72, 0.15, maneM);
      ell(body, darkM, s * 0.28, 0.05, 0.42, 0.11, 0.05, 0.15);
      ell(body, darkM, s * 0.30, 0.05, -0.64, 0.11, 0.05, 0.15);
    });
    tube(body, [[0, 0.95, -0.92], [0.06, 1.35, -1.10], [0, 1.62, -0.92]], 0.07, maneM);
    ell(body, redM, 0, 1.66, -0.90, 0.09, 0.12, 0.09);
    var head = grp(body, 0, 1.18, 0.55); parts.head = head;
    ell(head, maneM, 0, 0, -0.08, 0.44, 0.46, 0.30);
    for (var mi = 0; mi < 14; mi++) {
      var ma = mi / 14 * Math.PI * 2;
      ell(head, mi % 2 ? maneM : mat(0xe0d0ae, { rough: 0.95 }),
          Math.cos(ma) * 0.42, Math.sin(ma) * 0.44, -0.10, 0.10, 0.18, 0.10,
          Math.sin(ma) * 0.5, 0, -Math.cos(ma) * 0.5);
    }
    ell(head, mat(0xe8dcc0, { rough: 0.7 }), 0, 0.02, 0.10, 0.30, 0.30, 0.22);
    ell(head, redM, 0, -0.06, 0.30, 0.13, 0.10, 0.10);
    [-1, 1].forEach(function (s) {
      ell(head, mat(0xf8f4e8, { rough: 0.4 }), s * 0.14, 0.14, 0.26, 0.075, 0.075, 0.055);
      ell(head, DARK, s * 0.14, 0.14, 0.32, 0.036, 0.036, 0.03);
      mesh(head, TOR, GOLD, s * 0.14, 0.14, 0.30, 0.065, 0.065, 0.065);
      ell(head, GOLD, s * 0.24, 0.34, 0.08, 0.10, 0.13, 0.06, 0, 0, s * -0.3);
      mesh(head, CONE, mat(0xf4ead2, { rough: 0.45 }), s * 0.15, -0.24, 0.26,
           0.04, 0.18, 0.04, Math.PI, 0, s * 0.15);
    });
    var jaw = grp(head, 0, -0.20, 0.12); parts.weapon = jaw;
    ell(jaw, mat(0xdccaa4, { rough: 0.7 }), 0, -0.08, 0.10, 0.22, 0.09, 0.18);
    for (var ti2 = -2; ti2 <= 2; ti2++)
      mesh(jaw, CONE, mat(0xf4ead2), ti2 * 0.07, 0.0, 0.24, 0.022, 0.09, 0.022);
    anim.push(function (t) { jaw.rotation.x = 0.10 + Math.abs(Math.sin(t * 2.6)) * 0.16; });
    tube(head, [[0, -0.30, 0.16], [0.02, -0.62, 0.20], [0, -0.88, 0.14]], 0.085, darkM);
    for (var pi = 0; pi < 5; pi++)
      ell(head, mat(0xf8f2e2, { rough: 0.7 }), Math.sin(pi * 2.4) * 0.09,
          -0.42 - pi * 0.11, 0.24, 0.045, 0.03, 0.03);
    mesh(head, TOR, GOLD, 0, 0.42, 0.02, 0.20, 0.20, 0.20, Math.PI / 2.3, 0, 0);
    mesh(head, CONE, GOLD, 0, 0.58, 0.02, 0.09, 0.26, 0.09);
    sway(head, 'y', 0.06, 1.0); bob(body, 0.03, 1.8);
    particles(body, 18, 0xffe2a8, 0.04, 0.9, 1.4, 0.2);
    return 1.85;
  }

  function nusantaraGaruda() {
    var body = grp(root, 0, 0.25, 0); parts.body = body;
    var bodyM = mat(spec.body, { rough: 0.6 });
    var skinM = mat(0xc89878, { rough: 0.6 });
    wings(body, spec.wing, spec.wingTip, 1.30, 1.25);
    for (var ti = -3; ti <= 3; ti++)
      ell(body, mat(ti % 2 ? spec.wing : spec.wingTip, { rough: 0.9 }),
          ti * 0.09, 0.42, -0.42, 0.07, 0.34, 0.04, 0.55, 0, ti * -0.14);
    lathe(body, [[0.24, 0.55], [0.27, 0.85], [0.29, 1.12], [0.22, 1.38], [0.11, 1.48]],
          bodyM, 0, 0, 0, 1);
    ell(body, bodyM, 0, 1.24, 0.04, 0.28, 0.23, 0.20);
    mesh(body, TOR, GOLD, 0, 0.92, 0, 0.25, 0.25, 0.25, Math.PI / 2, 0, 0);
    mesh(body, TOR, GOLD, 0, 1.42, 0.02, 0.19, 0.14, 0.19, Math.PI / 2.4, 0, 0);
    [-1, 1].forEach(function (s) {
      var arm = grp(body, s * 0.27, 1.34, 0);
      var ex = s * 0.20, ey = s < 0 ? -0.10 : -0.42;
      seg(arm, 0, 0, 0, ex * 0.6, ey * 0.6, 0.06, 0.085, skinM);
      seg(arm, ex * 0.6, ey * 0.6, 0.06, ex, ey, 0.16, 0.068, skinM);
      ell(arm, skinM, ex, ey, 0.17, 0.065, 0.08, 0.04);
      mesh(arm, TOR, GOLD, ex * 0.85, ey * 0.85, 0.13, 0.075, 0.075, 0.075, 1.2, 0, s * 0.4);
      parts[s < 0 ? 'armL' : 'armR'] = arm; sway(arm, 'x', 0.04, 1.5, s);
      if (s > 0) {
        var jar = grp(arm, ex, ey - 0.16, 0.18); parts.weapon = jar;
        lathe(jar, [[0.02, -0.14], [0.11, -0.08], [0.13, 0.04], [0.07, 0.13], [0.09, 0.17]],
              GOLD, 0, 0, 0, 1);
        ell(jar, mat(0x9fe8d8, { emissive: 0x2e8a72, ei: 0.9 }), 0, 0.18, 0, 0.055, 0.03, 0.055);
      }
      seg(body, s * 0.14, 0.68, 0, s * 0.18, 0.22, 0.04, 0.09, bodyM);
      seg(body, s * 0.18, 0.26, 0.04, s * 0.19, 0.02, 0.08, 0.045, mat(0xe8c85e, { rough: 0.6 }));
      for (var ci = 0; ci < 3; ci++)
        tube(body, [[s * 0.19, 0.03, 0.08], [s * 0.19 + (ci - 1) * 0.07, 0.0, 0.24],
                    [s * 0.19 + (ci - 1) * 0.08, -0.04, 0.30]], 0.022, DARK);
    });
    var head = grp(body, 0, 1.68, 0); parts.head = head;
    ell(head, mat(spec.face, { rough: 0.75 }), 0, 0, 0, 0.17, 0.19, 0.18);
    ell(head, mat(spec.wing, { rough: 0.85 }), 0, 0.10, -0.06, 0.17, 0.12, 0.17);
    tube(head, [[0, 0.02, 0.14], [0, -0.03, 0.34], [0, -0.16, 0.42]],
         0.065, mat(0xe8a83c, { rough: 0.45 }));
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.095, 0.05, 0.13, 0.036, 0.036, 0.028);
      ell(head, mat(spec.wingTip, { rough: 0.85 }), s * 0.16, -0.06, -0.04,
          0.05, 0.16, 0.10, 0, 0, s * 0.25);
    });
    mesh(head, TOR, GOLD, 0, 0.17, 0, 0.15, 0.15, 0.15, Math.PI / 2.15, 0, 0);
    for (var gi = -2; gi <= 2; gi++)
      mesh(head, CONE, GOLD, gi * 0.07, 0.30 - Math.abs(gi) * 0.025, 0.03,
           0.03, 0.16, 0.03);
    sway(head, 'y', 0.08, 1.0); bob(body, 0.05, 1.9);
    particles(body, 24, 0xffd98a, 0.045, 0.95, 1.7, 0.2);
    return 2.15;
  }

  function spellRice() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    for (var ti = 0; ti < 3; ti++) {
      var disc = mesh(body, new THREE.CylinderGeometry(0.85 - ti * 0.18, 0.9 - ti * 0.18, 0.09, 28),
                      mat(spec.water, { rough: 0.2, emissive: 0x1e4a4a, ei: 0.4 }),
                      0, 0.05 + ti * 0.13, -ti * 0.16);
      disc.scale.z = 0.72;
      mesh(body, TOR, mat(0x5e7a42, { rough: 0.9 }), 0, 0.10 + ti * 0.13, -ti * 0.16,
           0.86 - ti * 0.18, 0.62 - ti * 0.13, 0.86 - ti * 0.18, Math.PI / 2, 0, 0);
    }
    var sheaf = grp(body, 0, 0.18, 0.12); parts.aura = sheaf;
    for (var si = 0; si < 13; si++) {
      var sa = (si / 12 - 0.5) * 1.5, sx = Math.sin(sa) * 0.34;
      tube(sheaf, [[0, 0, 0], [sx * 0.5, 0.55, Math.cos(sa) * 0.08],
                   [sx, 1.02, Math.cos(sa) * 0.14]], 0.022,
           mat(si % 3 ? spec.rice : spec.shoot, { rough: 0.8 }));
      for (var gi = 0; gi < 5; gi++)
        ell(sheaf, mat(spec.rice, { rough: 0.65, emissive: 0x6a4a08, ei: 0.35 }),
            sx + Math.sin(gi * 2.5) * 0.05, 1.04 - gi * 0.055,
            Math.cos(sa) * 0.14 + Math.cos(gi * 2.5) * 0.04, 0.028, 0.055, 0.028,
            0.4, 0, Math.sin(gi * 2.5) * 0.5);
    }
    mesh(sheaf, TOR, mat(0x8a6a3a, { rough: 0.9 }), 0, 0.16, 0, 0.13, 0.13, 0.13, Math.PI / 2, 0, 0);
    sway(sheaf, 'z', 0.045, 1.3);
    particles(body, 30, 0xffe9a8, 0.045, 0.85, 1.5, 0.25);
    bob(body, 0.03, 1.2);
    return 1.65;
  }

  function artefactKujang() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    lathe(body, [[0.52, 0.0], [0.44, 0.10], [0.30, 0.22], [0.34, 0.30]],
          mat(0x4a4238, { rough: 0.95 }), 0, 0, 0, 1);
    mesh(body, TOR, GOLD, 0, 0.34, 0, 0.46, 0.46, 0.46, Math.PI / 2, 0, 0);
    var item = grp(body, 0, 1.02, 0); parts.weapon = item;
    seg(item, -0.52, -0.30, 0, -0.30, -0.18, 0, 0.05, mat(spec.grip, { rough: 0.8 }));
    ell(item, mat(spec.grip, { rough: 0.8 }), -0.56, -0.33, 0, 0.07, 0.06, 0.06);
    tube(item, [[-0.32, -0.18, 0], [-0.05, -0.02, 0], [0.22, 0.10, 0],
                [0.48, 0.34, 0], [0.62, 0.62, 0]], 0.075, STEEL);
    ell(item, STEEL, 0.16, 0.14, 0, 0.46, 0.20, 0.035, 0, 0, 0.62);
    ell(item, STEEL, -0.14, -0.08, 0, 0.20, 0.16, 0.035, 0, 0, 0.4);
    mesh(item, CONE, STEEL, 0.64, 0.68, 0, 0.055, 0.26, 0.03, 0, 0, -0.5);
    for (var hi = 0; hi < 3; hi++)
      ell(item, GOLD, -0.02 + hi * 0.20, 0.02 + hi * 0.17, 0.045, 0.032, 0.032, 0.02);
    bob(item, 0.06, 1.4);
    anim.push(function (t) { item.rotation.y = Math.sin(t * 0.8) * 0.30; });
    particles(body, 20, 0xffe2a8, 0.04, 0.75, 1.3, 0.3);
    return 1.80;
  }

  var height;
  switch (spec.archetype) {
    case 'humanoid': height = humanoid(); break;
    case 'hornbill': height = hornbill(); break;
    case 'singa': height = singa(); break;
    case 'barong': height = barong(); break;
    case 'nusantara-garuda': height = nusantaraGaruda(); break;
    case 'spell-rice': height = spellRice(); break;
    case 'artefact-kujang': height = artefactKujang(); break;
    default: height = humanoid(); break;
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
  TRADITIONS: TRADITIONS, ART_SPECS: ART_SPECS,
  FUSIONS: FUSIONS, ARENAS: ARENAS, ARENA_LIST: ARENA_LIST,
  MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  registerModels: registerModels,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate
};
});
