// Aether Duel — expansion mythology: SUMERIAN (8 cards).
// Common 2 / Rare 2 / Epic 2 / Legendary 2, incl. 1 Spell + 1 Artefact.
// Plain script like data.js/myth-celtic-meso-slavic-poly.js: attaches
// window.AD.MYTH_SUMERIAN in the browser, module.exports under Node.
// Coordinator integration (this module modifies nothing else):
//   CARDS    -> append to catalogue (fields match game/src/cards.js).
//   FACTION  -> merge into data.js FACTIONS (hero power included).
//   VOICES   -> merge into audio.js VOICES ({f,t} + character note).
//   ARENA    -> palette fields match arenas.js ARENAS entries exactly.
//   FUSIONS  -> extra recipes into the existing 6-card fusion pool
//               (no new fusion card, so no extra art/rarity slot).
//   buildModel(id, THREE) -> living procedural 3D model matching the 2D
//               spec: THREE.Group base y=0, faces +Z,
//               userData {idle(t), parts, meta}. No BoxGeometry.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validateExpansion recomputes; table + sources
// in docs/myth-sumerian.md).
//
// ANTI-DUPLICATION vs the Mesopotamian set (myth-celtic-meso-slavic-poly.js:
// Gilgamesh + Ishtar legendary, Enkidu, Pazuzu, lamassu, scorpion-men,
// Tablet of Destinies, Utnapishtim flood): this set uses the earlier
// SUMERIAN forms/names and different episodes/mechanics — Inanna of the
// Descent + reed gatepost (not Ishtar's star-arrow lane damage), Bilgames
// of the five Sumerian poems (not the Akkadian epic's multi-attack king),
// Huwawa (Sumerian spelling), Enlil, Enki, abgal, Abzu water, Eanna
// gatepost. UNIQUE_GROUPS below is a hard deck rule: a deck may contain
// only ONE version of Inanna/Ishtar and only ONE of Bilgames/Gilgamesh.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_SUMERIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTION = 'Sumerian';
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// Alternate-era versions of figures already in the Mesopotamian set.
// Engine/deckbuilder MUST enforce: at most one card per group per deck.
var UNIQUE_GROUPS = [
  ['inanna', 'ishtar'],
  ['bilgames', 'gilgamesh']
];

// Hero power (cost 2, benchmarked vs Zeus 3 dmg / Poseidon wave+heal /
// Hades token: lane control with no damage, strictly worse when the
// target lane is already where the enemy wants to be).
var HERO_POWER = { name: 'Titah Enlil', cost: 2, god: 'Enlil', color: '#2f8f83',
  desc: 'Angin Ekur: geser 1 unit musuh ke jalur sebelahnya. Tanpa unit musuh: tarik 1 kartu.' };
var FACTIONS = { Sumerian: { name: 'Sumeria', god: 'Enlil', color: '#2f8f83',
  hero: HERO_POWER } };

// Voice profiles, audio.js VOICES-compatible {f:Hz, t:waveform} + character.
var VOICES = {
  Sumerian: { f: 139, t: 'triangle', character: 'clay-and-reed warmth, measured hymn cadence' },
  inanna:   { f: 247, t: 'triangle', character: 'bright commanding alto, Venus-clear, never shrill' },
  enlil:    { f: 82,  t: 'sawtooth', character: 'storm-wind bass, slow decree, breath under the tone' },
  enki:     { f: 117, t: 'sine',     character: 'calm counsellor tenor, water-soft consonants' },
  bilgames: { f: 110, t: 'square',   character: 'young king baritone, renown-hungry, not yet weary' },
  huwawa:   { f: 73,  t: 'sawtooth', character: 'flood-roar bass with fire edge, pleading when wounded' }
};

// [id,name,epithet,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses existing engine keys where behaviour matches (healCrystal,
// sirenAura, crystalBonus, revive3). New keys spellAbzu / artEanna /
// enkiAbzu / enlilWind are flagged in docs/myth-sumerian.md with the
// nearest existing fallback for the coordinator.
var RAW = [
  ['abgal-eridu','Abgal Eridu','Bijak Berjubah Ikan','Common','Unit',2,1,4,0.8,
    'Sembuhkan kristal 1','healCrystal',['heal'],'abgal-fishcloak',0.40,
    'Ia naik dari Abzu membawa ilmu, bukan pedang.'],
  ['air-abzu','Air Abzu','Sumber di Bawah Bumi','Common','Spell',2,0,0,4.6,
    'Sembuhkan kristal 2, tarik 1 kartu','spellAbzu',['heal','draw'],'spell-abzu',0.50,
    'Semua sumur dan sungai berutang pada air yang tak terlihat ini.'],
  ['huwawa','Huwawa','Penjaga Hutan Aras','Rare','Unit',5,5,6,1.4,
    'Tujuh teror: musuh segaris -1 ATK','sirenAura',['buff'],'huwawa-cedar',0.42,
    'Enlil menaruhnya di hutan aras. Kayu itu bukan untukmu.'],
  ['tiang-gelagah-eanna','Tiang Gelagah Eanna','Lambang Tertua Inanna','Rare','Artefact',3,0,0,6.3,
    'Unit Sumeria +1 HP','artEanna',['buff'],'artefact-reedpost',0.42,
    'Sebelum bintang, lambangnya adalah gerbang gelagah.'],
  ['enki','Enki','Penguasa Abzu','Epic','Unit',6,3,7,4.2,
    'Nasihat Abzu: tarik 2 kartu, sembuhkan kristal 2','enkiAbzu',['draw','heal'],'enki-streams',0.36,
    'Dewa lain memutuskan. Enki mencari jalan keluar.'],
  ['bilgames','Bilgames','Raja Uruk Muda','Epic','Unit',6,6,6,2.0,
    'Nama abadi: damage ke kristal +2','crystalBonus',['crystal-damage'],'bilgames-axe',0.34,
    'Ia pergi ke gunung aras agar namanya tidak ikut mati.'],
  ['inanna','Inanna','Ratu Langit Uruk','Legendary','Unit',8,5,7,5.8,
    'Turun ke Kur: bangkit sekali dengan 3 HP','revive3',['revive'],'inanna-lion',0.34,
    'Tujuh gerbang mengambil segalanya. Ia tetap kembali.'],
  ['enlil','Enlil','Tuan Angin Ekur','Legendary','Unit',8,6,8,4.0,
    'Badai Ekur: tarik 2 unit musuh ke jalurnya','enlilWind',['pull'],'enlil-storm',0.34,
    'Angin bukan utusannya. Angin adalah dirinya.']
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
var FUSIONS = [
  { id: 'naga-aether', home: 'Sumerian', recipe: ['inanna', 'phoenix'],
    minCombinedCost: 9, energyCost: 1,
    note: 'Sumerian x Olympus: descent-and-return + rebirth from ash' },
  { id: 'titan-aether', home: 'Sumerian', recipe: ['bilgames', 'hercules'],
    minCombinedCost: 9, energyCost: 1,
    note: 'Sumerian x Olympus: two renown-seeking hero-kings' }
];

// Arena: Eanna precinct, Uruk — reed marsh + canal + cone-mosaic walls,
// NOT the Mesopotamian set's lapis ziggurat gate. Palette fields match
// arenas.js; pillars stay on the rim following the lanes, plinths sunk
// into the floor, never in a lane or before a crystal.
var ARENA = {
  id: 'eanna-uruk', name: 'Eanna Uruk & Rawa Gelagah',
  unlock: 'Menang melawan kubu Sumeria',
  sky: { low: [0.42, 0.34, 0.26], mid: [0.88, 0.66, 0.42], top: [0.62, 0.78, 0.80],
         sunDir: [-0.5, 0.32, -0.8], sunCol: [1.0, 0.8, 0.55] },
  fog: { color: 0x8a7a5e, near: 44, far: 132 },
  hemi: [0xffe6c0, 0x3e4a3a, 1.05],
  sun: [0xffd9a0, 2.9, -24, 20, -26], fill: [0x7fc8b8, 0.5],
  stone: { h: 38, s: 26, l: 46 }, marble: '#5e5240', rock: { h: 36, s: 22, l: 34 },
  trim: 0x2f8f83, trimEmissive: 0x0a2e28, rune: '140,240,215',
  heart: 0x6fe8c8, heartEmissive: 0x1f9a7a, flame: 0xffa03c, flameLight: 0xffb45e,
  clouds: 0xf2e2c4, cloudOpacity: 0.4, ambient: 'wisps', pillarH: 1.05, lintel: true,
  props: ['pair of looped reed gateposts framing the far crystals (Inanna emblem, abstract, no text)',
          'cone-mosaic band (red/black/white clay cones) on rim walls',
          'canal water strip + reed beds beyond the rim, date palms silhouetted',
          'whitewashed terrace temple silhouette far behind, small, never blocking lanes'],
  pillars: 'mudbrick pillars with cone-mosaic capital band and reed-bundle finial, bitumen-dark plinths sunk into floor, reed-green brazier flames'
};

// ---- Research sheet: canonical form per card (sources in docs).
// 2D art AND 3D model must follow `mustNotChange`; `limits` are hard.
var RESEARCH = {
 'abgal-eridu': { form:'Abgal (Akkadian apkallu), one of the Seven Sages created by Enki, fish-like bringers of civilisation from the Abzu; later Assyrian reliefs show the fish-cloak form with bucket and cone',
   head:'human bearded head inside an open fish-head hood', body:'human torso under a fish-skin cloak, scaled tail skirt',
   limbs:'human arms, human legs/feet below the cloak', clothing:'fish cloak (carp-like), plain under-robe',
   weapons:'none; small bucket (banduddu) + pinecone-like purifier (mulilu) in later relief tradition',
   symbols:'Abzu water, reeds, Eridu', colours:'river teal, carp silver-green, clay',
   variants:'bird-headed and fully fish-bodied forms exist; card uses fish-cloak human form',
   limits:'generic unnamed sage; do not name him Uanna/Adapa on the card',
   mustNotChange:'human face visible inside fish hood, fish cloak, bucket+cone, water/reeds',
   art2d:'waist-deep in marsh water at dawn, sprinkling from bucket, Eridu reed shrine behind; one subject, painterly, no baked text' },
 'air-abzu': { form:'The Abzu: subterranean sweet-water ocean under the earth, Enki domain, source of springs/rivers; E-abzu temple at Eridu',
   head:'none (spell)', body:'upwelling spring pool ringed with reeds, fish rising in the current',
   limbs:'none', clothing:'none', weapons:'none',
   symbols:'twin rising streams, fish, reed bed, clay shrine steps', colours:'deep teal, reed green, dawn gold',
   variants:'apsu in Akkadian', limits:'no deity portrait; water itself is the subject',
   mustNotChange:'spring pool + reeds + fish in rising streams, no ocean waves/sea',
   art2d:'low angle over a reed-ringed spring, two luminous streams arching up with fish silhouettes inside' },
 huwawa: { form:'Huwawa (later Humbaba), guardian of the Cedar Forest appointed by Enlil, Sumerian Bilgames and Huwawa; seven terrors/auras',
   head:'lion-like grimacing face; later clay masks render the face as one coiled line like entrails (omen tradition)',
   body:'huge guardian figure, chest like a raging flood in the poem description',
   limbs:'powerful humanoid arms; lion paws / bird feet in some later descriptions (variant, optional)',
   clothing:'none canonical; seven radiance cloaks/auras in Akkadian version',
   weapons:'voice like the Deluge, fiery breath in later versions; no held weapon',
   symbols:'cedar forest, seven faint aura rings, mountain', colours:'cedar green, bark brown, ember',
   variants:'Sumerian: dragon maw, lion face, flood chest; Sulaymaniyah tablet: forest king with birds/monkeys court',
   limits:'guardian appointed by Enlil, pleads for life in Sumerian poem; not a mindless gore monster, no severed head',
   mustNotChange:'lion-grimace/coiled-line face, cedars, seven aura rings, huge scale vs trees',
   art2d:'towering among cedars, mouth open in flood-roar, seven thin radiance rings, felled cedar at edge for story' },
 'tiang-gelagah-eanna': { form:'Looped reed gatepost/bundle: earliest emblem and written sign of Inanna, shown before her shrine on the Uruk Vase; Eanna precinct, Uruk',
   head:'none (artefact)', body:'tall bundle of bound reeds, tops bent into a loop/ring with streamer',
   limbs:'none', clothing:'none', weapons:'none',
   symbols:'looped reed bundle, temple doorway, offering vessels', colours:'reed gold-green, clay, lapis accent',
   variants:'single post or pair flanking a shrine', limits:'abstract emblem only; no fake cuneiform lettering',
   mustNotChange:'bound reed bundle with looped top, standing at a shrine threshold',
   art2d:'pair of reed gateposts flanking a mudbrick shrine door at dusk, offerings below, eight-pointed star small in sky' },
 enki: { form:'Enki of Eridu, god of Abzu sweet water, wisdom, crafts, magic; counsellor who solves crises; giver of the me to Inanna',
   head:'bearded god, horned cap (divinity mark)', body:'robed human figure, long flounced kaunakes garment',
   limbs:'human arms; streams of water with fish flow from shoulders and/or a held vase',
   clothing:'tiered flounced robe', weapons:'none; ram-headed staff is a symbol (optional, held low)',
   symbols:'flowing vase/streams with fish, goat-fish, turtle', colours:'Abzu teal, lapis, clay, gold',
   variants:'seated enthroned or standing; two-faced minister Isimud beside him on Adda seal (not modelled, crowd risk)',
   limits:'dignified counsellor, not a trickster caricature; no Ea/Marduk conflation in text',
   mustNotChange:'horned cap, beard, flounced robe, twin fish-filled water streams',
   art2d:'seated before E-abzu shrine steps, twin streams arching from shoulders into a reed pool, goat-fish small at feet' },
 bilgames: { form:'Bilgames, Sumerian form of Gilgamesh: king of Uruk in five Sumerian poems (Aga, Huwawa, Bull of Heaven, Netherworld, Death); son of Lugalbanda in Sumerian poetry',
   head:'bearded king, curled hair/beard in relief tradition', body:'mighty human, younger renown-seeking king',
   limbs:'human arms, axe in hand', clothing:'royal robe with fringed shawl, diadem (artistic)',
   weapons:'axe', symbols:'cedar log, Uruk wall, lion (relief tradition, shared with Mesopotamian card: keep small/absent here)',
   colours:'cedar green, clay, gold, lapis accent',
   variants:'Master-of-Animals reliefs are later Assyrian; Sumerian poems stress renown, Huwawa expedition, mortality',
   limits:'hero-king, not a god portrait; alternate-era version of gilgamesh (UNIQUE_GROUPS)',
   mustNotChange:'beard, axe, cedar/Uruk wall setting, youthful drive',
   art2d:'striding from Uruk mudbrick wall toward cedar mountains, axe lowered, fifty companions only as distant silhouettes' },
 inanna: { form:'Inanna (Inana) of Uruk/Eanna: Venus morning/evening star, love and war; Sumerian Descent through seven gates and return; takes the me from Enki',
   head:'goddess, horned cap; weapons rising from shoulders in warrior aspect',
   body:'female figure in flounced robe, dignified', limbs:'human arms, bow or measuring rod-and-line (Descent regalia)',
   clothing:'tiered flounced robe, lapis beads; red/carnelian and blue/lapis both her colours',
   weapons:'bow; shoulder weapons in seals', symbols:'eight-pointed star, lion, looped reed gatepost, seven gates',
   colours:'lapis blue, carnelian red, gold',
   variants:'nude love aspect and bearded warrior aspect exist in art; card uses robed warrior-queen only',
   limits:'never sexualised/nude; alternate-era version of ishtar (UNIQUE_GROUPS); descent shown as return, not corpse on hook',
   mustNotChange:'horned cap, flounced robe, eight-pointed star, lion at foot, reed gatepost',
   art2d:'ascending steps from a dark gate arch into dawn, one foot by a lion, star above, reed gateposts flanking; return, not death scene' },
 enlil: { form:'Enlil of Nippur, chief god, lord of wind/air/storm, separator of heaven and earth, decreer of fates; Ekur Mountain House',
   head:'bearded god in horned cap of up to seven superimposed horn pairs; in iconography often represented by the horned cap alone, not anthropomorphically',
   body:'enthroned robed figure on a dais (statuette tradition) with wind streaming from him',
   limbs:'human arms, one raised in decree', clothing:'long tiered flounced robe',
   weapons:'storm wind itself; no lightning bolt (that is later storm-god shorthand, avoid Zeus clone)',
   symbols:'horned cap, Ekur stepped temple, wind ribbons, number fifty (not written)',
   colours:'storm grey, clay, reed green, dawn gold',
   variants:'horned cap on pedestal as pure symbol; card combines enthroned figure + oversized cap silhouette behind',
   limits:'no thunderbolt, no Tablet of Destinies in hand (that artefact belongs to Mesopotamian set)',
   mustNotChange:'multi-tier horned cap, throne/dais, visible wind streams, Ekur steps',
   art2d:'enthroned on white dais before Ekur steps, robe and reed beds bending in wind ribbons, storm light, no lightning' }
};

// ---- 3D specs derived from RESEARCH. plan drives buildModel.
var MODEL_SPECS = {
 'abgal-eridu': { plan:'humanoid', skin:0xc89870, cloth:0x3e7a6e, hair:0x2e2018, beard:true, fishCloak:true, bucket:true, water:true, aura:0x6fe8c8 },
 'air-abzu': { plan:'spell', kind:'abzu-spring', aura:0x6fe8d8 },
 huwawa: { plan:'humanoid', skin:0xa87048, cloth:0x4a5e36, hair:0x3a2a1c, bulky:true, lionFace:true, coiledFace:true, auraRings:7, cedars:true, aura:0xffb060 },
 'tiang-gelagah-eanna': { plan:'artefact', kind:'reedpost', aura:0xffe8a0 },
 enki: { plan:'humanoid', skin:0xc89870, cloth:0x2e6e7a, hair:0x2e2018, beard:true, hornedCap:3, flounced:true, streams:true, goatFish:true, water:true, aura:0x6fc8e8 },
 bilgames: { plan:'humanoid', skin:0xc89870, cloth:0x7a4a2e, cloak:0x3e5e36, hair:0x2e2018, beard:true, diadem:true, weapon:'axe', cedarLog:true, aura:0xffd070 },
 inanna: { plan:'humanoid', skin:0xe0b898, cloth:0x2e5aa8, cloak:0xa83a2e, hair:0x1c1610, hornedCap:2, flounced:true, weapon:'bow', star:true, lion:true, reedPosts:true, aura:0xffe8a0 },
 enlil: { plan:'seated', skin:0xc89870, cloth:0x6a6e72, hair:0x3a342c, beard:true, hornedCap:7, flounced:true, armUp:true, wind:true, throne:true, aura:0xc8d8e8 }
};
var RARITY_SCALE = { Common: 0.78, Rare: 0.95, Epic: 1.18, Legendary: 1.45 };

function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown sumerian card ' + id);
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
      CONE = new THREE.ConeGeometry(1, 1, 14),
      TOR = new THREE.TorusGeometry(1, 0.12, 10, 36);
  function ell(p, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    return add(p, SPH, material, x, y, z, sx, sy, sz, rx, ry, rz); }
  function seg(p, a, b, r1, r2, material) {
    var va = new THREE.Vector3(a[0], a[1], a[2]), vb = new THREE.Vector3(b[0], b[1], b[2]);
    var d = vb.clone().sub(va), len = d.length();
    var m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, 10), material);
    m.position.copy(va).add(vb).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = true; p.add(m); meshes++; return m; }
  function tube(p, pts, r, material) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]); }));
    var m = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, r, 9, false), material);
    m.castShadow = true; p.add(m); meshes++; return m; }
  function lathe(p, profile, material, x, y, z, sx, sy, sz) {
    var geo = new THREE.LatheGeometry(profile.map(function (q) {
      return new THREE.Vector2(q[0], q[1]); }), 26);
    return add(p, geo, material, x, y, z, sx, sy, sz); }
  function grp(p, x, y, z) { var g = new THREE.Group();
    g.position.set(x || 0, y || 0, z || 0); p.add(g); return g; }
  function aura(color, radius, height) {
    var n = 42, pos = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * radius; pos[i * 3 + 1] = (i % 7) / 7 * height;
      pos[i * 3 + 2] = Math.sin(a) * radius; }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    var pts = new THREE.Points(g, new THREE.PointsMaterial({
      color: color, size: 0.055, transparent: true, opacity: 0.85 }));
    pts.position.y = 0.12; root.add(pts); parts.aura = pts;
    anim.push(function (t) { pts.rotation.y = t * 0.55;
      pts.position.y = 0.12 + Math.sin(t * 1.7) * 0.05; }); }
  function waterDisc() {
    var d = lathe(root, [[0.01,0],[0.78,0.01],[0.86,0.07],[0.7,0.12],[0.01,0.13]],
      mat(0x2e7a8a, { rough: 0.3, opacity: 0.88 }), 0, 0, 0);
    anim.push(function (t) { var s = 1 + Math.sin(t * 2.1) * 0.025; d.scale.set(s, 1, s); });
    return d; }
  function reedPost(p, x, z, h) {
    var g = grp(p, x, 0, z), reed = mat(0x9aa04e, { rough: 0.9 }),
        bind = mat(0x6e5230, { rough: 0.9 });
    for (var i = 0; i < 7; i++) { var a = i / 7 * Math.PI * 2;
      seg(g, [Math.cos(a) * 0.07, 0, Math.sin(a) * 0.07],
             [Math.cos(a) * 0.05, h, Math.sin(a) * 0.05], 0.028, 0.022, reed); }
    [0.25, 0.55, 0.85].forEach(function (f) {
      add(g, TOR, bind, 0, h * f, 0, 0.1, 0.1, 0.1, Math.PI / 2); });
    // looped top: the canonical ring of the emblem
    add(g, TOR, reed, 0, h + 0.16, 0, 0.17, 0.2, 0.17);
    tube(g, [[0.14, h + 0.2, 0], [0.3, h + 0.05, 0.05], [0.34, h - 0.25, 0]],
      0.025, mat(0xc8b060, { rough: 0.85 }));
    anim.push(function (t) { g.rotation.z = Math.sin(t * 1.4 + x) * 0.03; });
    return g; }
  function cedar(p, x, z, h) {
    var g = grp(p, x, 0, z), trunk = mat(0x5e4028, { rough: 0.95 }),
        leaf = mat(0x2e5e3a, { rough: 0.9 });
    seg(g, [0, 0, 0], [0.05, h * 0.55, 0], 0.09, 0.06, trunk);
    for (var i = 0; i < 4; i++) { var f = i / 4;
      ell(g, leaf, 0.05, h * (0.55 + f * 0.4), 0,
        0.55 * (1 - f * 0.55), 0.16, 0.55 * (1 - f * 0.55)); }
    anim.push(function (t) { g.rotation.z = Math.sin(t * 1.1 + x * 2) * 0.025; });
    return g; }
  function lion(p, x, z) {
    var g = grp(p, x, 0, z), m = mat(0xc89850, { rough: 0.9 });
    ell(g, m, 0, 0.42, 0, 0.3, 0.34, 0.44);
    ell(g, mat(0x8a5e2e, { rough: 0.95 }), 0, 0.78, 0.34, 0.3, 0.32, 0.2);
    ell(g, m, 0, 0.78, 0.48, 0.2, 0.2, 0.14);
    [[-0.16,0.24],[0.16,0.24],[-0.16,-0.3],[0.16,-0.3]].forEach(function (q) {
      seg(g, [q[0], 0.36, q[1]], [q[0], 0.02, q[1]], 0.07, 0.055, m); });
    tube(g, [[0,0.5,-0.42],[0.24,0.42,-0.62],[0.3,0.72,-0.66]], 0.04, m);
    anim.push(function (t) { g.rotation.y = Math.sin(t * 0.8) * 0.08; });
    return g; }
  function hornedCap(head, tiers) {
    var gold = mat(0xc9973f, { metal: 0.65, rough: 0.4 }),
        hornM = mat(0xe8dcc0, { rough: 0.7 });
    lathe(head, [[0.2,0.05],[0.21,0.22],[0.16,0.4],[0.05,0.48]], gold, 0, 0.08, -0.02);
    var n = Math.min(tiers, 4); // visual tiers; Enlil spec=7, capped for readability
    for (var i = 0; i < n; i++) [-1, 1].forEach(function (sd) {
      tube(head, [[sd*0.15, 0.16+i*0.09, 0],[sd*0.34, 0.24+i*0.09, -0.02],
                  [sd*0.4, 0.36+i*0.09, 0.04]], 0.032, hornM); });
  }
  function flouncedRobe(g, baseY, clothM) {
    // stacked scalloped tiers = kaunakes silhouette, lathe only
    for (var i = 0; i < 5; i++) { var f = i / 5;
      lathe(g, [[0.36-f*0.1,0],[0.38-f*0.1,0.1],[0.3-f*0.08,0.2]],
        clothM, 0, baseY + i * 0.17, 0, 1, 1, 0.82); }
  }

  var body = grp(root, 0, 0, 0); parts.body = body;
  var skinM = mat(spec.skin || 0xc89870, { rough: 0.6 }),
      clothM = mat(spec.cloth || 0x5e6e7a, { rough: 0.85 }),
      hairM = mat(spec.hair || 0x2e2018, { rough: 0.9 });

  function humanoid(seated) {
    var g = grp(body, 0, 0, 0);
    if (spec.water) waterDisc();
    if (spec.throne) { // stepped dais + high back, lathe/ellipsoid only
      lathe(g, [[0.72,0],[0.7,0.14],[0.55,0.2],[0.52,0.34],[0.4,0.4]],
        mat(0xd8cfb8, { rough: 0.8 }), 0, 0, -0.05, 1, 1, 0.9);
      ell(g, mat(0xb8a888, { rough: 0.85 }), 0, 1.15, -0.42, 0.55, 0.85, 0.14); }
    var hipY = seated ? 0.78 : 0.92;
    if (spec.flounced) flouncedRobe(g, seated ? 0.35 : 0.08, clothM);
    lathe(g, [[0.3,0],[0.32,0.3],[0.26,0.55],[0.17,0.72]], clothM,
      0, hipY + 0.05, 0, spec.bulky ? 1.3 : 1, 1, 0.82);
    if (spec.cloak) { var ck = lathe(g, [[0.4,0],[0.38,0.5],[0.26,1.05],[0.2,1.3]],
        mat(spec.cloak, { rough: 0.9, side: true }), 0, hipY - 0.5, -0.17, 1.05, 1, 0.55);
      anim.push(function (t) { ck.rotation.x = Math.sin(t * 1.6) * 0.045; }); }
    if (spec.fishCloak) { // scaled fish body over shoulders/back + tail skirt
      var fishM = mat(0x5e9a8a, { rough: 0.45, metal: 0.25 });
      ell(g, fishM, 0, hipY + 0.62, -0.16, 0.36, 0.62, 0.2, 0.25);
      for (var fi = 0; fi < 4; fi++)
        ell(g, fishM, 0, hipY + 0.25 - fi * 0.22, -0.3 - fi * 0.03,
          0.3 - fi * 0.04, 0.13, 0.1, 0.4);
      ell(g, fishM, 0, 0.32, -0.34, 0.26, 0.34, 0.07, 0.5); // tail fin
      parts.fishCloak = g; }
    if (!seated) [-1, 1].forEach(function (sd) {
      seg(g, [sd*0.15, hipY-0.3, 0], [sd*0.18, 0.06, 0.02], 0.1, 0.07, clothM);
      ell(g, mat(0x4a3422, { rough: 0.85 }), sd*0.18, 0.05, 0.1, 0.09, 0.055, 0.16); });
    if (seated) [-1, 1].forEach(function (sd) {
      tube(g, [[sd*0.14, hipY-0.05, 0.15],[sd*0.42, hipY-0.3, 0.35],[sd*0.16, 0.42, 0.5]],
        0.11, clothM); });
    var chestY = hipY + 0.52;
    [-1, 1].forEach(function (sd) {
      var a = grp(g, sd * 0.32, chestY, 0);
      var up = spec.armUp && sd > 0;
      var hand = up ? [sd*0.28, 0.55, 0.12] : [sd*0.2, -0.52, 0.14];
      seg(a, [0,0,0], [hand[0]*0.55, hand[1]*0.55, 0.05], 0.095, 0.075, clothM);
      seg(a, [hand[0]*0.55, hand[1]*0.55, 0.05], hand, 0.07, 0.055, skinM);
      ell(a, skinM, hand[0], hand[1], hand[2], 0.07, 0.085, 0.07);
      if (spec.lionFace) for (var ci = -1; ci <= 1; ci++)
        add(a, CONE, mat(0xe8e0cc), hand[0]+ci*0.06, hand[1]-0.1, hand[2]+0.05,
          0.025, 0.13, 0.025, 2.6, 0, ci*0.4);
      anim.push(function (t) { a.rotation.z = sd * Math.sin(t*1.8+sd) * 0.06; });
      if (sd < 0) parts.armL = a; else parts.armR = a; });
    var head = grp(g, 0, chestY + 0.36, 0); parts.head = head;
    if (spec.lionFace) {
      ell(head, mat(0x8a5e2e, { rough: 0.95 }), 0, 0, -0.08, 0.36, 0.38, 0.24); // mane
      ell(head, skinM, 0, 0, 0.08, 0.24, 0.24, 0.2);
      ell(head, skinM, 0, -0.12, 0.26, 0.16, 0.11, 0.13); // muzzle
      add(head, CONE, mat(0x5e3e26), -0.2, 0.3, 0, 0.08, 0.16, 0.08);
      add(head, CONE, mat(0x5e3e26), 0.2, 0.3, 0, 0.08, 0.16, 0.08);
      [-1, 1].forEach(function (sd) {
        ell(head, mat(0x1c1610, { rough: 0.3 }), sd*0.09, 0.06, 0.25, 0.035, 0.04, 0.02); });
      if (spec.coiledFace) { // single coiled-line face of the clay masks
        var coil = [];
        for (var k = 0; k <= 40; k++) { var aa = k / 40 * Math.PI * 5;
          coil.push([Math.cos(aa) * 0.2, Math.sin(aa) * 0.2, 0.27]); }
        tube(head, coil, 0.018, mat(0x3a2a1c, { rough: 0.8 })); }
    } else {
      ell(head, skinM, 0, 0, 0, 0.19, 0.23, 0.2);
      ell(head, skinM, 0, -0.04, 0.18, 0.055, 0.09, 0.07);
      [-1, 1].forEach(function (sd) {
        ell(head, mat(0x1c1610, { rough: 0.3 }), sd*0.075, 0.045, 0.175, 0.028, 0.034, 0.02); });
      ell(head, hairM, 0, 0.1, -0.06, 0.21, 0.2, 0.2);
      tube(head, [[-0.17,0.12,-0.08],[-0.24,-0.3,-0.14],[-0.2,-0.62,-0.1]], 0.085, hairM);
      tube(head, [[0.17,0.12,-0.08],[0.24,-0.3,-0.14],[0.2,-0.62,-0.1]], 0.085, hairM);
      if (spec.fishCloak) { // open fish-head hood around the human face
        var hoodM = mat(0x5e9a8a, { rough: 0.45, metal: 0.25 });
        ell(head, hoodM, 0, 0.16, -0.1, 0.27, 0.3, 0.24);
        ell(head, hoodM, 0, 0.34, 0.08, 0.2, 0.12, 0.18, -0.5); // upper jaw
        [-1, 1].forEach(function (sd) {
          ell(head, mat(0x1c2a26, { rough: 0.3 }), sd*0.2, 0.26, 0.1, 0.04, 0.04, 0.04); }); }
      if (spec.beard) { ell(head, hairM, 0, -0.24, 0.1, 0.16, 0.3, 0.13);
        add(head, CONE, hairM, 0, -0.52, 0.08, 0.13, 0.34, 0.1, Math.PI); }
      if (spec.hornedCap) hornedCap(head, spec.hornedCap);
      if (spec.diadem) add(head, TOR, mat(0xd9a83f, { metal: 0.8, rough: 0.3 }),
        0, 0.18, 0, 0.18, 0.18, 0.18, Math.PI / 2);
    }
    anim.push(function (t) { head.rotation.y = Math.sin(t * 0.9) * 0.14;
      g.position.y = Math.sin(t * 2.0) * 0.02; });
    if (spec.bucket) { // banduddu bucket + mulilu cone, purification pair
      lathe(g, [[0.05,0],[0.11,0.02],[0.13,0.2],[0.11,0.24]],
        mat(0xb8842e, { metal: 0.6, rough: 0.45 }), -0.52, chestY - 0.62, 0.16);
      add(g, CONE, mat(0x6e5230, { rough: 0.85 }), 0.52, chestY - 0.5, 0.16,
        0.07, 0.22, 0.07, Math.PI); }
    if (spec.streams) [-1, 1].forEach(function (sd) { // Enki twin streams + fish
      var sm = mat(0x4fb8d8, { rough: 0.25, opacity: 0.8, emissive: 0x1a5a7a, ei: 0.5 });
      var st = tube(g, [[sd*0.3, chestY+0.25, 0.05],[sd*0.75, chestY+0.1, 0.2],
                        [sd*0.95, 0.7, 0.3],[sd*0.9, 0.15, 0.35]], 0.055, sm);
      for (var fi2 = 0; fi2 < 3; fi2++)
        ell(g, mat(0xc8d8d0, { rough: 0.4, metal: 0.3 }),
          sd*(0.72+fi2*0.1), chestY-0.15-fi2*0.35, 0.3, 0.05, 0.035, 0.1, 0.8, 0, sd*0.6);
      anim.push(function (t) { st.position.y = Math.sin(t*2.4+sd) * 0.03; }); });
    if (spec.goatFish) { var gf = grp(root, 0.85, 0.1, 0.35),
          gm = mat(0x8aa88a, { rough: 0.7 });
      ell(gf, gm, 0, 0.22, 0, 0.16, 0.2, 0.3);
      ell(gf, gm, 0, 0.48, 0.22, 0.12, 0.14, 0.14);
      tube(gf, [[-0.08,0.58,0.18],[-0.2,0.78,0.05],[-0.14,0.92,-0.05]], 0.03, mat(0xe8dcc0));
      tube(gf, [[0.08,0.58,0.18],[0.2,0.78,0.05],[0.14,0.92,-0.05]], 0.03, mat(0xe8dcc0));
      ell(gf, gm, 0, 0.2, -0.42, 0.2, 0.26, 0.06, 0.4); // fish tail
      anim.push(function (t) { gf.position.y = 0.1 + Math.sin(t*2.2) * 0.04; }); }
    if (spec.weapon === 'axe') { var w = grp(g, 0.55, chestY - 0.45, 0.12);
      seg(w, [0,-0.45,0], [0,0.5,0], 0.035, 0.03, mat(0x6e4a2c, { rough: 0.85 }));
      ell(w, mat(0xb8842e, { metal: 0.7, rough: 0.4 }), 0.17, 0.42, 0, 0.24, 0.2, 0.045, 0, 0, -0.35);
      parts.weapon = w;
      anim.push(function (t) { w.rotation.z = Math.sin(t*1.9) * 0.07; }); }
    if (spec.weapon === 'bow') { var b = grp(g, 0.55, chestY - 0.3, 0.12);
      tube(b, [[0,0.72,0],[0.2,0.35,0],[0.24,0,0],[0.2,-0.35,0],[0,-0.72,0]],
        0.028, mat(0x6e4a2c, { rough: 0.85 }));
      seg(b, [0,0.72,0], [0,-0.72,0], 0.006, 0.006, mat(0xe8e0cc));
      parts.weapon = b;
      anim.push(function (t) { b.rotation.z = Math.sin(t*1.7) * 0.05; }); }
    if (spec.cedarLog) { var log = seg(root, [-0.9,0.16,0.3], [-0.15,0.16,0.55],
        0.15, 0.13, mat(0x7a5234, { rough: 0.9 }));
      ell(root, mat(0xc8a878, { rough: 0.85 }), -0.13, 0.16, 0.56, 0.05, 0.13, 0.13);
      parts.cedarLog = log; }
    if (spec.cedars) { cedar(root, -0.95, -0.3, 2.3); cedar(root, 1.0, -0.45, 2.7);
      cedar(root, 0.85, 0.45, 1.7); }
    if (spec.auraRings) for (var ri = 0; ri < spec.auraRings; ri++) {
      var ring = add(root, TOR, mat(0xffc860, { emissive: 0xff9a2e, ei: 0.7, opacity: 0.55 }),
        0, 1.35, -0.15, 0.55+ri*0.09, 0.75+ri*0.11, 0.55+ri*0.09);
      (function (r, i) { anim.push(function (t) {
        r.rotation.z = Math.sin(t*0.9+i) * 0.08;
        r.scale.setScalar(1 + Math.sin(t*1.6+i*0.7) * 0.03); }); })(ring, ri); }
    if (spec.star) { var st2 = grp(g, 0, chestY + 1.0, -0.1);
      for (var si = 0; si < 8; si++) { var sa = si / 8 * Math.PI * 2;
        add(st2, CONE, mat(0xffd970, { emissive: 0xffc040, ei: 1.1 }),
          Math.cos(sa)*0.17, Math.sin(sa)*0.17, 0, 0.045, 0.2, 0.045, 0, 0, sa - Math.PI/2); }
      anim.push(function (t) { st2.rotation.z = t * 0.6; }); parts.star = st2; }
    if (spec.lion) lion(root, 0.9, 0.15);
    if (spec.reedPosts) { reedPost(root, -0.95, -0.35, 1.9); reedPost(root, 0.95, -0.35, 1.9); }
    if (spec.wind) for (var wi = 0; wi < 3; wi++) { // wind ribbons, no lightning
      var wm = mat(0xd8e8f0, { rough: 0.4, opacity: 0.5, emissive: 0x8ab8d8, ei: 0.4 });
      var wr = tube(root, [[-1.1, 0.5+wi*0.55, -0.2+wi*0.15],[-0.4, 0.75+wi*0.55, 0.25],
                           [0.45, 0.55+wi*0.55, -0.1],[1.15, 0.85+wi*0.55, 0.2]], 0.035, wm);
      (function (r, i) { anim.push(function (t) {
        r.position.x = Math.sin(t*1.8+i*1.3) * 0.09;
        r.position.y = Math.cos(t*2.2+i) * 0.04; }); })(wr, wi); }
    return g;
  }

  if (spec.plan === 'humanoid') humanoid(false);
  else if (spec.plan === 'seated') humanoid(true);
  else if (spec.plan === 'spell') { // Air Abzu: spring pool, rising streams, fish, reeds
    waterDisc();
    lathe(body, [[0.62,0],[0.6,0.12],[0.45,0.2]], mat(0x8a7358, { rough: 0.9 }), 0, 0, 0);
    [-1, 1].forEach(function (sd) {
      var sm = mat(0x4fb8d8, { rough: 0.25, opacity: 0.82, emissive: 0x1a5a7a, ei: 0.6 });
      var st = tube(body, [[sd*0.15,0.1,0],[sd*0.5,0.7,0.1],[sd*0.42,1.35,0],[sd*0.1,1.75,-0.05]],
        0.07, sm);
      for (var fi = 0; fi < 3; fi++)
        ell(body, mat(0xc8d8d0, { rough: 0.4, metal: 0.3 }),
          sd*(0.42-fi*0.08), 0.55+fi*0.45, 0.12, 0.055, 0.04, 0.11, 0.7, 0, sd*0.5);
      anim.push(function (t) { st.position.y = Math.sin(t*2.6+sd) * 0.05; }); });
    reedPost(body, -0.8, -0.3, 1.3); reedPost(body, 0.8, -0.3, 1.15);
    ell(body, mat(0x9fe8f0, { emissive: 0x4fb8d8, ei: 1.0, opacity: 0.9 }),
      0, 1.85, 0, 0.16, 0.2, 0.16);
  } else if (spec.plan === 'artefact') { // reed gatepost pair + shrine threshold
    lathe(body, [[0.85,0],[0.82,0.1],[0.6,0.18]], mat(0x9a7a52, { rough: 0.9 }), 0, 0, 0);
    reedPost(body, -0.45, 0, 2.0); reedPost(body, 0.45, 0, 2.0);
    seg(body, [-0.45, 1.55, 0], [0.45, 1.55, 0], 0.035, 0.035,
      mat(0x6e5230, { rough: 0.9 })); // cross-pole through the loops
    lathe(body, [[0.16,0],[0.2,0.08],[0.12,0.3],[0.16,0.38]],
      mat(0xb8842e, { metal: 0.6, rough: 0.45 }), 0, 0.12, 0.45); // offering vessel
    ell(body, mat(0xffd970, { emissive: 0xffc040, ei: 0.9 }), 0, 1.15, 0.1, 0.09, 0.11, 0.09);
  }

  aura(spec.aura, 0.85, 1.9);
  var scale = RARITY_SCALE[card.rarity] || 1;
  root.scale.set(scale, scale, scale);
  root.userData = {
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); },
    parts: parts,
    meta: { id: id, rarity: card.rarity, scale: scale, height: 2.1 * scale,
      meshes: meshes, plan: spec.plan, research: RESEARCH[id] }
  };
  return root;
}

// ---- balance + validation ----
function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }
function validateExpansion(existingIds) {
  var problems = [], seen = {};
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    if (existingIds && existingIds.indexOf(c.id) >= 0)
      problems.push(c.id + ' collides with existing catalogue');
    if (c.faction !== FACTION) problems.push(c.id + ' bad faction');
    if (RARITIES.indexOf(c.rarity) < 0) problems.push(c.id + ' bad rarity');
    if (TYPES.indexOf(c.type) < 0) problems.push(c.id + ' bad type');
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    c.keywords.forEach(function (k) {
      if (KEYWORDS.indexOf(k) < 0) problems.push(c.id + ' keyword ' + k); });
    if (!RESEARCH[c.id]) problems.push(c.id + ' missing research');
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
  });
  if (CARDS.length !== 8) problems.push('roster has ' + CARDS.length + ' cards');
  RARITIES.forEach(function (r) {
    var n = CARDS.filter(function (c) { return c.rarity === r; }).length;
    if (n !== 2) problems.push(r + ' count ' + n); });
  if (!CARDS.some(function (c) { return c.type === 'Spell'; }))
    problems.push('no spell');
  if (!CARDS.some(function (c) { return c.type === 'Artefact'; }))
    problems.push('no artefact');
  if (FUSIONS.length !== 2) problems.push('fusions ' + FUSIONS.length);
  FUSIONS.forEach(function (f) {
    if (!byId[f.recipe[0]]) problems.push('fusion ' + f.id + ' home ingredient missing'); });
  if (!HERO_POWER) problems.push('no hero power');
  if (!VOICES[FACTION]) problems.push('no faction voice');
  if (!ARENA) problems.push('no arena');
  return problems;
}

return { FACTION: FACTION, FACTIONS: FACTIONS, RARITIES: RARITIES, TYPES: TYPES,
  KEYWORDS: KEYWORDS, CARDS: CARDS, byId: byId, FUSIONS: FUSIONS,
  UNIQUE_GROUPS: UNIQUE_GROUPS, HERO_POWER: HERO_POWER, VOICES: VOICES,
  ARENA: ARENA, RESEARCH: RESEARCH, MODEL_SPECS: MODEL_SPECS,
  buildModel: buildModel, cardValue: cardValue, cardBudget: cardBudget,
  balanceRatio: balanceRatio, validateExpansion: validateExpansion };
});
