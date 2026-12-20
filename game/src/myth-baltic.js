// Aether Duel — expansion mythology: BALTIC (8 cards).
// Plain script like data.js/arenas.js/models.js and myth-norse-egypt-japan.js:
// attaches window.AD.MYTH_BALTIC in browser, module.exports under Node.
// Coordinator integration (no engine/catalogue edits made here):
//   CARDS    -> append to catalogue; fields match game/src/cards.js exactly.
//               Art paths are placeholders: assets/art/<slug>.jpg (raw panel,
//               no baked text) + assets/cards/<slug>.jpg (framed, UI text).
//               ART_SPECS is the 2D painting brief; apply artFocus as
//               object-position when cropping into the hand card.
//   FACTIONS -> merge into data.js FACTIONS (hero power included; engine
//               heroPower() needs a Baltic branch, see docs/myth-baltic.md).
//   VOICES   -> merge into audio.js VOICES map ({f,t} shape; lowercase slug
//               for named figures + faction name, as in audio.js).
//   ARENAS   -> palette fields match arenas.js ARENAS entries exactly;
//               props/pillars are builder notes on the rim/plinth system.
//   FUSIONS  -> extra recipes into the existing 6-card fusion pool (no new
//               fusion cards/art); shape {id,recipe,minCombinedCost,energyCost}.
//   buildModel(slug, THREE) -> living procedural 3D model matching ART_SPECS,
//               same contract as models.js: THREE.Group base at y=0, faces +Z,
//               userData.idle(t), userData.parts, userData.meta.
//               registerModels(registry) adds slug->builder entries.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validate() recomputes; table in docs/myth-baltic.md).
// Roster: 8 = Common 2, Rare 2, Epic 2, Legendary 2; 6 Units + 1 Spell +
// 1 Artefact. Rarity is deck frequency, not lore rank.
// Canonical forms (research in docs): Perkūnas = red-bearded thunderer, axe/
// hammer, goat chariot, sacred oak, pursues Velnias; Saulė = feminine sun,
// copper/golden horse chariot, amber, white/gold dress, protector of orphans;
// Laima = fate at birth, spinning/weaving thread, linden, cuckoo; Velnias =
// chthonic keeper of dead/cattle, shapeshifter (black goat/dog, hoof flaw),
// NOT a red Christian devil caricature. No ugunskrusts/thunder-cross motif:
// its swastika form is banned from art/3D here (hate-symbol association);
// use oak leaf, plain sun disc, wavy žaltys line, linden instead.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_BALTIC = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Baltic: { name: 'Baltik', god: 'Perkūnas', color: '#c98a2e',
    hero: { name: 'Kapak Perkūnas', cost: 2,
      desc: '1 damage ke unit musuh di jalur terpadat; unit Baltikmu di jalur itu +1 ATK giliran ini. Tanpa unit musuh: 2 damage ke kristal terlemah.' } }
};

// Voice profiles (audio.js VOICES shape {f:Hz,t:waveform}) + timbre note.
var VOICES = {
  perkunas: { f: 92,  t: 'sawtooth', timbre: 'deep red-bearded boom, distant thunder roll under each syllable' },
  saule:    { f: 247, t: 'sine',     timbre: 'warm clear soprano, dawn bell, motherly not shrill' },
  laima:    { f: 196, t: 'triangle', timbre: 'calm alto, unhurried, faint cuckoo two-note cadence' },
  velnias:  { f: 73,  t: 'sine',     timbre: 'low dry whisper with a smile; never demonic growl' },
  Baltic:   { f: 139, t: 'triangle', timbre: 'forest-farmstead, sturdy, song-like (daina) phrasing' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses engine keys where behaviour matches (shield, artAegis, zeusLane).
// New keys spellDaina / aitvarasBurn / laimaFate / velniasShift / sauleDawn
// need engine branches; docs give the nearest existing fallback for each.
var RAW = [
  ['zaltys','Žaltys','Penjaga Perapian','Baltic','Common','Unit',2,1,4,0.6,
    'Perisai: -1 damage pertama','shield',['shield'],'grass-snake',0.52,
    'Semangkuk susu di dekat tungku, dan rumah ini tidak tersambar petir.'],
  ['daina-fajar','Daina Fajar','Nyanyian Saulė','Baltic','Common','Spell',3,0,0,6.6,
    'Sembuhkan kristal 2, unitmu segaris +1 HP','spellDaina',['heal','buff'],'spell-daina',0.45,
    'Empat baris lagu cukup untuk memanggil pagi pulang.'],
  ['aitvaras','Aitvaras','Pembawa Api Rumah','Baltic','Rare','Unit',3,3,3,1.4,
    'Terbang; bakar 1 saat menyerang','aitvarasBurn',['flying','poison'],'fiery-aitvaras',0.40,
    'Ia membawa pulang gandum orang. Jangan tanya dari lumbung siapa.'],
  ['api-gabija','Api Suci Gabija','Perapian yang Dijaga','Baltic','Rare','Artefact',4,0,0,8.2,
    'Unitmu -1 damage diterima','artAegis',['shield'],'artefact-hearth',0.48,
    'Api ini diberi roti dan garam. Ia membalas dengan menjaga rumah.'],
  ['laima','Laima','Pemintal Nasib','Baltic','Epic','Unit',5,3,6,2.6,
    'Nasib: tarik 1 kartu, bekukan 1 unit musuh','laimaFate',['draw','freeze'],'laima-spinner',0.36,
    'Benangmu sudah dipintal sebelum kau sempat memilih warna.'],
  ['velnias','Velnias','Penggembala Dunia Bawah','Baltic','Epic','Unit',6,5,6,2.2,
    'Berubah wujud: pindah jalur sekali, lacak unit terlemah','velniasShift',['move','hunt'],'velnias-shepherd',0.38,
    'Kambing hitam itu tersenyum. Kaki satunya bukan kaki manusia.'],
  ['perkunas','Perkūnas','Pemburu Velnias','Baltic','Legendary','Unit',8,7,6,4.2,
    'Petir: 3 damage ke satu jalur','zeusLane',['poison'],'perkunas-axe',0.34,
    'Guntur adalah bunyi kapaknya yang sudah menemukan pohon persembunyian.'],
  ['saule','Saulė','Ibu Matahari','Baltic','Legendary','Unit',8,5,8,4.4,
    'Fajar: unitmu +1 HP, musuh segaris 2 damage','sauleDawn',['heal','buff'],'saule-chariot',0.34,
    'Ia menyeberangi langit, lalu berlayar pulang lewat laut. Besok ia kembali.']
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

// Cross-mythology fusion recipes into the existing fusion pool.
var FUSIONS = [
  { id: 'griffin-badai', recipe: ['zaltys', 'aitvaras'], minCombinedCost: 5, energyCost: 1,
    note: 'Baltic: sacred grass snake + fiery flying aitvaras = winged storm beast' },
  { id: 'naga-aether', recipe: ['aitvaras', 'velnias'], minCombinedCost: 8, energyCost: 1,
    note: 'Baltic: fire-drake wealth thief + chthonic shapeshifter' },
  { id: 'ksatria-eclipse', recipe: ['laima', 'saule'], minCombinedCost: 8, energyCost: 1,
    note: 'Baltic: fate thread + sun mother; eclipse = thread crossing the sun' }
];

// Arena: alkas sacred grove. Palette fields match arenas.js ARENAS exactly.
var ARENAS = {
  alkas: {
    id: 'alkas', name: 'Alkas Ek Suci', unlock: 'Menang melawan kubu Baltik',
    sky: { low: [0.16, 0.22, 0.16], mid: [0.55, 0.62, 0.42], top: [1.0, 0.82, 0.52],
           sunDir: [-0.55, 0.32, -0.77], sunCol: [1.0, 0.78, 0.42] },
    fog: { color: 0x44543a, near: 40, far: 128 },
    hemi: [0xffe4b8, 0x2c3a26, 1.05],
    sun: [0xffd9a0, 3.0, -24, 22, -26], fill: [0x9fc8a8, 0.5],
    stone: { h: 95, s: 12, l: 38 }, marble: '#5a6250', rock: { h: 100, s: 16, l: 26 },
    trim: 0xc98a2e, trimEmissive: 0x5a3805, rune: '255,196,110',
    heart: 0xffc45e, heartEmissive: 0xd88a1e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xf2e8d0, cloudOpacity: 0.42, ambient: 'wisps', pillarH: 1.05, lintel: false,
    props: ['one vast sacred oak behind opponent crystals, lightning-split scar glowing amber',
            'linden trees on rim rocks (Laima), woven sash bands on pillar shafts',
            'eternal hearth fire (Gabija) in a stone ring at floor edge, never in a lane',
            'amber sun disc + wavy zalktis line carved on plinths; NO thunder-cross/ugunskrusts',
            'grass-snake silhouettes coiled at pillar bases, milk bowl by the hearth'],
    pillars: 'mossy grey stone, amber trim, woven red-white sash band, hearth-orange brazier flames; no lintel, oak canopy frames far crystals'
  }
};
var ARENA_LIST = ['alkas'].map(function (id) {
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
  var problems = [], seen = {}, counts = { rarity: {}, type: {} };
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    counts.rarity[c.rarity] = (counts.rarity[c.rarity] || 0) + 1;
    counts.type[c.type] = (counts.type[c.type] || 0) + 1;
  });
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (k) {
    if (counts.rarity[k] !== 2) problems.push(k + ' count ' + counts.rarity[k] + ' != 2');
  });
  if (counts.type.Unit !== 6 || counts.type.Spell !== 1 || counts.type.Artefact !== 1)
    problems.push('type split wrong ' + JSON.stringify(counts.type));
  FUSIONS.forEach(function (f) {
    f.recipe.forEach(function (id) { if (!byId[id]) problems.push(f.id + ' bad ingredient ' + id); });
  });
  return problems;
}

// ---- 2D art briefs: painted panel, tall, no baked text, subject at artFocus.
// mustNot is binding for painter + 3D builder alike.
var ART_SPECS = {
  'zaltys': { palette: ['grass green', 'pale yellow collar', 'hearth amber', 'milk white'],
    pose: 'harmless grass snake coiled by a farmhouse stove, head raised toward a milk bowl, yellow neck collar markings clearly visible',
    must: ['non-venomous grass snake (not cobra/viper)', 'milk bowl', 'stove/hearth edge', 'gentle guardian mood'],
    mustNot: ['fangs', 'hood', 'devil horns', 'thunder-cross motif'] },
  'daina-fajar': { palette: ['dawn gold', 'linden green', 'linen white', 'amber'],
    pose: 'spell manifestation: rising sun disc over a linden grove, four ribbons of song-light curling like woven sash stripes',
    must: ['plain sun disc', 'linden leaves', 'woven sash stripes', 'dawn over fields'],
    mustNot: ['baked lyrics/text', 'musical notation glyphs', 'thunder-cross motif'] },
  'aitvaras': { palette: ['ember orange', 'soot black', 'grain gold', 'night blue'],
    pose: 'fiery flying serpent with rooster crest trailing sparks over a barn roof, clutching a small sack of grain',
    must: ['serpent body + rooster crest (attested variants)', 'spark trail', 'stolen grain/milk wealth'],
    mustNot: ['western dragon wings/horns', 'cute pet look', 'thunder-cross motif'] },
  'api-gabija': { palette: ['hearth orange', 'ash grey', 'bread brown', 'salt white'],
    pose: 'artefact manifestation: banked sacred hearth fire in a stone ring, small offerings of bread and salt beside it, warm protective glow',
    must: ['stone hearth ring', 'bread + salt offerings', 'banked embers under ash'],
    mustNot: ['temple altar', 'human figure (Gabija is the fire itself here)', 'thunder-cross motif'] },
  'laima': { palette: ['linden green', 'linen white', 'thread red', 'cuckoo grey'],
    pose: 'dignified woman under a linden tree spinning a long red fate-thread from a distaff, a cuckoo perched on the branch above',
    must: ['distaff/spindle + thread', 'linden tree', 'cuckoo', 'birth/fate calm, not grim reaper'],
    mustNot: ['scissors of death emphasis', 'witch caricature', 'nude pin-up', 'thunder-cross motif'] },
  'velnias': { palette: ['peat brown', 'black goat', 'bog green', 'bone white'],
    pose: 'dark shepherd-like man at a bog pasture edge with a black goat, one foot subtly a hoof, cattle and mist behind him, sly calm expression',
    must: ['black goat companion / shapeshift hint', 'one hoof flaw', 'cattle + underworld pasture mist'],
    mustNot: ['red skin', 'pitchfork', 'bat wings', 'Christian devil caricature', 'thunder-cross motif'] },
  'perkunas': { palette: ['storm slate', 'lightning white', 'oak brown', 'copper red beard'],
    pose: 'red-bearded thunderer mid-swing with a stone/iron axe from a chariot drawn by two he-goats, lightning splitting a sacred oak below',
    must: ['red beard', 'axe (hammer variant acceptable, pick axe)', 'goat chariot', 'split oak'],
    mustNot: ['Zeus toga/laurel copy', 'Mjolnir copy', 'thunder-cross motif'] },
  'saule': { palette: ['sun gold', 'copper', 'amber', 'linen white', 'sea dawn blue'],
    pose: 'radiant motherly sun goddess in white dress and golden shawl driving a copper chariot with two horses across dawn sky above the sea, amber sun disc behind her',
    must: ['feminine sun', 'copper/golden horse chariot', 'amber', 'white + gold dress/shawl', 'sea at horizon'],
    mustNot: ['male sun god', 'Greek Apollo copy', 'pin-up', 'thunder-cross motif'] }
};

// ---- 3D model specs: archetype + colours + accessories, matching ART_SPECS.
var MODEL_SPECS = {
  'zaltys':      { archetype: 'serpent', scales: 0x4a7a3a, belly: 0xd8d8a8, collar: 0xe8d85e, bulk: 0.8, accessories: ['milkBowl', 'collarMark'] },
  'daina-fajar': { archetype: 'spell-daina', sun: 0xffc45e, leaf: 0x5e8a42, ribbon: 0xc84a3a },
  'aitvaras':    { archetype: 'serpent', scales: 0x3a2a22, belly: 0xc86a2e, collar: 0xe85e2e, bulk: 0.95, accessories: ['wings', 'roosterCrest', 'grainSack', 'sparks'] },
  'api-gabija':  { archetype: 'artefact-hearth', stone: 0x6a6258, flame: 0xffa63c, ember: 0xe85e2e },
  'laima':       { archetype: 'humanoid', skin: 0xf0d0b0, garment: 0xf2ead8, hair: 0x8a6a42, female: true, accessories: ['distaff', 'fateThread', 'cuckoo', 'lindenBranch', 'sash'] },
  'velnias':     { archetype: 'humanoid', skin: 0xc8a078, garment: 0x3a3226, hair: 0x1e1a16, bulk: 1.05, accessories: ['staff', 'blackGoat', 'hoofFoot', 'beard'] },
  'perkunas':    { archetype: 'humanoid', skin: 0xe0aa80, garment: 0x4a4238, hair: 0xa84a26, bulk: 1.3, accessories: ['axe', 'beard', 'goatChariot', 'oakBranch', 'stormCloud'] },
  'saule':       { archetype: 'humanoid', skin: 0xf4ddc8, garment: 0xf6efe2, hair: 0xd8a85e, female: true, accessories: ['sunDiscBig', 'amberNecklace', 'horseChariot', 'goldShawl'] }
};

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limbs, lathe robes, tube tails/threads; no boxes). THREE passed in.
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) return null;
  var anim = [], parts = {};
  var root = new THREE.Group(); root.name = 'myth-baltic-' + id;
  function mat(color, o) {
    o = o || {};
    var p = { color: color, roughness: o.rough != null ? o.rough : 0.65, metalness: o.metal || 0 };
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
    var pts = new THREE.Points(g, new THREE.PointsMaterial({ color: color, size: size,
      transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }));
    p.add(pts);
    anim.push(function (t) { pts.rotation.y = t * 0.5; pts.position.y = Math.sin(t * 1.6) * 0.06; });
    return pts;
  }
  var GOLD = mat(0xd9a83f, { metal: 0.85, rough: 0.32 });
  var COPPER = mat(0xb87333, { metal: 0.85, rough: 0.35 });
  var STEEL = mat(0xb8c2cc, { metal: 0.85, rough: 0.3 });
  var DARK = mat(0x241e1a, { rough: 0.8 });
  var WOOD = mat(0x5a4230, { rough: 0.9 });
  var AMBER = mat(0xd88a1e, { emissive: 0x8a4a05, ei: 0.55, rough: 0.35 });

  function wings(p, color, scale) {
    var out = [];
    [-1, 1].forEach(function (s) {
      var w = grp(p, s * 0.16, 1.05, -0.14);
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
  function quadruped(p, x, z, bodyColor, headKind, s) {
    var q = grp(p, x, 0, z); q.scale.setScalar(s || 1);
    var bm = mat(bodyColor, { rough: 0.9 });
    ell(q, bm, 0, 0.62, 0, 0.30, 0.32, 0.52);                       // body
    ell(q, bm, 0, 0.92, 0.52, 0.17, 0.20, 0.24);                   // head
    ell(q, bm, 0, 0.84, 0.74, 0.10, 0.11, 0.18);                   // muzzle
    [-1, 1].forEach(function (sg) {
      ell(q, DARK, sg * 0.09, 0.98, 0.68, 0.025, 0.025, 0.02);     // eyes
      if (headKind === 'goat') tube(q, [[sg * 0.10, 1.08, 0.44], [sg * 0.16, 1.28, 0.30],
        [sg * 0.13, 1.34, 0.08]], 0.035, mat(0xd8cdb8, { rough: 0.8 })); // curved horns
      if (headKind === 'horse') mesh(q, CONE, bm, sg * 0.08, 1.16, 0.44, 0.045, 0.16, 0.035, 0, 0, sg * -0.15);
      seg(q, sg * 0.18, 0.45, 0.34, sg * 0.19, 0.02, 0.36, 0.055, bm);
      seg(q, sg * 0.18, 0.45, -0.34, sg * 0.19, 0.02, -0.36, 0.055, bm);
    });
    if (headKind === 'horse') tube(q, [[0, 1.10, 0.40], [0, 0.95, 0.10], [0, 0.80, -0.20]],
      0.07, mat(0x4a3428, { rough: 0.95 }));                        // mane
    if (headKind === 'goat') ell(q, mat(0xe8e2d4, { rough: 0.95 }), 0, 0.68, 0.66, 0.06, 0.14, 0.06); // beard
    tube(q, [[0, 0.78, -0.50], [0.05, 0.55, -0.68], [0, 0.30, -0.72]], 0.04, bm); // tail
    bob(q, 0.02, 2.2, x);
    return q;
  }
  function chariot(p, kind) {
    var c = grp(p, 0, 0, 0.15);
    lathe(c, [[0.05, 0.28], [0.52, 0.30], [0.58, 0.62], [0.50, 0.66]], COPPER, 0, 0, -0.15, 1);
    [-1, 1].forEach(function (s) {
      mesh(c, TOR, WOOD, s * 0.58, 0.34, -0.15, 0.34, 0.34, 0.34, 0, Math.PI / 2, 0); // wheel
      seg(c, s * 0.22, 0.55, 0.30, s * 0.34, 0.72, 0.95, 0.035, WOOD);                // shaft
      quadruped(c, s * 0.36, 1.05, kind === 'goat' ? 0x8a8074 : 0x9a6a42, kind, kind === 'goat' ? 0.78 : 0.92);
    });
    parts.chariot = c; return c;
  }
  function humanoid() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    var bulk = spec.bulk || 1;
    var skin = mat(spec.skin, { rough: 0.6 });
    var cloth = mat(spec.garment, { rough: 0.85 });
    var hairM = mat(spec.hair || 0x2a2018, { rough: 0.95 });
    var acc = spec.accessories || [];
    var lift = (acc.indexOf('goatChariot') >= 0 || acc.indexOf('horseChariot') >= 0) ? 0.62 : 0;
    if (spec.female) lathe(body, [[0.42, 0], [0.34, 0.45], [0.20, 0.95], [0.24, 1.18]], cloth, 0, lift, 0, bulk);
    else {
      ell(body, cloth, 0, lift + 0.62, 0, 0.26 * bulk, 0.34, 0.20);  // hips/tunic skirt
      [-1, 1].forEach(function (s) {
        seg(body, s * 0.13, lift + 0.55, 0, s * 0.15, 0.06, 0.02, 0.075 * bulk, mat(0x4a3e32, { rough: 0.9 }));
        if (acc.indexOf('hoofFoot') >= 0 && s > 0)
          ell(body, DARK, s * 0.15, 0.05, 0.10, 0.07, 0.05, 0.12);   // the one hoof flaw
        else ell(body, mat(0x3a2c20, { rough: 0.9 }), s * 0.15, 0.04, 0.08, 0.08, 0.04, 0.14);
      });
    }
    ell(body, cloth, 0, lift + 1.22, 0, 0.30 * bulk, 0.36, 0.22);     // torso
    if (acc.indexOf('sash') >= 0) mesh(body, TOR, mat(0xc84a3a, { rough: 0.8 }), 0, lift + 1.02, 0, 0.27, 0.27, 0.27, Math.PI / 2, 0, 0);
    if (acc.indexOf('goldShawl') >= 0) ell(body, GOLD, 0, lift + 1.38, -0.10, 0.34, 0.22, 0.16);
    if (acc.indexOf('amberNecklace') >= 0) for (var ai = 0; ai < 7; ai++) {
      var aa = -0.9 + ai * 0.3;
      ell(body, AMBER, Math.sin(aa) * 0.20, lift + 1.38 - Math.cos(aa) * 0.10, 0.20, 0.035, 0.045, 0.03);
    }
    var armL = grp(body, -0.30 * bulk, lift + 1.42, 0), armR = grp(body, 0.30 * bulk, lift + 1.42, 0);
    seg(armL, 0, 0, 0, -0.16, -0.42, 0.10, 0.065 * bulk, skin);
    seg(armR, 0, 0, 0, 0.16, -0.42, 0.10, 0.065 * bulk, skin);
    ell(armL, skin, -0.17, -0.46, 0.11, 0.06, 0.07, 0.06);
    ell(armR, skin, 0.17, -0.46, 0.11, 0.06, 0.07, 0.06);
    sway(armL, 'x', 0.06, 1.4); sway(armR, 'x', 0.06, 1.4, 0.6);
    parts.armL = armL; parts.armR = armR;
    var head = grp(body, 0, lift + 1.78, 0); parts.head = head;
    ell(head, skin, 0, 0, 0, 0.155, 0.185, 0.165);
    ell(head, skin, 0, -0.10, 0.05, 0.115, 0.10, 0.12);
    ell(head, skin, 0, -0.02, 0.165, 0.032, 0.05, 0.045);
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.058, 0.025, 0.145, 0.020, 0.016, 0.014);
      ell(head, skin, s * 0.155, -0.01, 0, 0.03, 0.055, 0.04);
    });
    ell(head, hairM, 0, 0.085, -0.045, 0.165, 0.14, 0.17);
    if (spec.female) tube(head, [[0, 0.10, -0.13], [0, -0.25, -0.20], [0.03, -0.62, -0.18]], 0.085, hairM);
    if (acc.indexOf('beard') >= 0) ell(head, hairM, 0, -0.20, 0.10, 0.13, 0.20, 0.10);
    if (acc.indexOf('sunDiscBig') >= 0) {
      var disc = grp(body, 0, lift + 1.95, -0.30);
      ell(disc, mat(0xffc45e, { emissive: 0xd88a1e, ei: 0.9, rough: 0.3 }), 0, 0, 0, 0.62, 0.62, 0.07);
      mesh(disc, TOR, GOLD, 0, 0, 0.02, 0.66, 0.66, 0.66);
      parts.aura = disc; sway(disc, 'z', 0.04, 0.9);
      particles(body, 30, 0xffd98a, 0.05, 0.95, 2.2, 0.2);
    }
    if (acc.indexOf('axe') >= 0) {
      var axe = grp(armR, 0.17, -0.46, 0.11, 0, 0, -0.7);
      seg(axe, 0, -0.30, 0, 0, 0.42, 0, 0.035, WOOD);
      ell(axe, STEEL, 0.14, 0.38, 0, 0.20, 0.16, 0.035);            // axe blade
      parts.weapon = axe; sway(armR, 'z', 0.10, 1.1);
      particles(body, 22, 0xcfe4ff, 0.045, 0.9, 2.4, 0.4);          // storm sparks
    }
    if (acc.indexOf('staff') >= 0) seg(armR, 0.17, -1.30, 0.11, 0.22, 0.25, 0.11, 0.03, WOOD);
    if (acc.indexOf('distaff') >= 0) {
      seg(armL, -0.17, -0.95, 0.11, -0.30, 0.35, 0.11, 0.028, WOOD);
      ell(armL, mat(0xf2ead8, { rough: 0.95 }), -0.28, 0.22, 0.11, 0.10, 0.16, 0.10); // flax bundle
    }
    if (acc.indexOf('fateThread') >= 0) {
      var thread = tube(body, [[-0.47, lift + 1.62, 0.11], [-0.10, lift + 1.05, 0.38],
        [0.38, lift + 1.30, 0.30], [0.72, lift + 0.75, 0.05]], 0.016,
        mat(0xc84a3a, { emissive: 0x6a1408, ei: 0.5, rough: 0.6 }));
      parts.aura = thread;
    }
    if (acc.indexOf('cuckoo') >= 0 || acc.indexOf('lindenBranch') >= 0) {
      tube(body, [[-0.95, lift + 2.05, -0.30], [-0.45, lift + 2.25, -0.22], [0.05, lift + 2.18, -0.28]],
        0.045, WOOD);
      for (var li = 0; li < 9; li++)
        ell(body, mat(0x5e8a42, { rough: 0.9 }), -0.85 + li * 0.11, lift + 2.22 + Math.sin(li * 2.1) * 0.09,
            -0.26, 0.10, 0.07, 0.05, 0, li * 0.6, 0.4);              // linden leaves
      var cuckoo = grp(body, -0.42, lift + 2.34, -0.20); parts.companion = cuckoo;
      ell(cuckoo, mat(0x8a929c, { rough: 0.9 }), 0, 0, 0, 0.09, 0.08, 0.15);
      ell(cuckoo, mat(0xa8b0b8, { rough: 0.9 }), 0, 0.07, 0.13, 0.06, 0.06, 0.07);
      mesh(cuckoo, CONE, DARK, 0, 0.05, 0.24, 0.025, 0.10, 0.025, Math.PI / 2, 0, 0);
      tube(cuckoo, [[0, 0.01, -0.14], [0, -0.04, -0.34]], 0.03, mat(0x6a727c, { rough: 0.9 }));
      bob(cuckoo, 0.025, 2.6);
    }
    if (acc.indexOf('blackGoat') >= 0) parts.companion = quadruped(body, -0.72, 0.42, 0x24201e, 'goat', 0.72);
    if (acc.indexOf('goatChariot') >= 0) chariot(body, 'goat');
    if (acc.indexOf('horseChariot') >= 0) chariot(body, 'horse');
    if (acc.indexOf('oakBranch') >= 0) {
      tube(body, [[-0.95, lift + 1.55, -0.42], [-0.55, lift + 2.05, -0.36], [-0.10, lift + 2.28, -0.40]], 0.06, WOOD);
      for (var oi = 0; oi < 8; oi++)
        ell(body, mat(0x4a6a34, { rough: 0.9 }), -0.80 + oi * 0.11, lift + 2.12 + Math.cos(oi * 1.7) * 0.10,
            -0.38, 0.11, 0.07, 0.05, 0, oi * 0.7, -0.4);             // oak leaves
    }
    if (acc.indexOf('stormCloud') >= 0) {
      var cloud = grp(body, 0, lift + 2.42, -0.25); parts.aura = cloud;
      var cm = mat(0x4a5462, { rough: 0.95, opacity: 0.92 });
      ell(cloud, cm, 0, 0, 0, 0.62, 0.20, 0.34);
      ell(cloud, cm, -0.42, -0.06, 0.05, 0.40, 0.16, 0.28);
      ell(cloud, cm, 0.44, -0.05, -0.02, 0.42, 0.17, 0.30);
      bob(cloud, 0.04, 1.2);
    }
    bob(body, 0.025, 1.5);
    return lift + 2.05;
  }
  function serpent() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    var acc = spec.accessories || [];
    var sm = mat(spec.scales, { rough: 0.75 });
    var bm = mat(spec.belly, { rough: 0.8 });
    var flying = acc.indexOf('wings') >= 0;
    var baseY = flying ? 0.55 : 0.16;
    tube(body, [[-0.62, baseY, -0.30], [-0.30, baseY + 0.05, 0.28], [0.22, baseY, 0.34],
      [0.48, baseY + 0.28, -0.05], [0.30, baseY + 0.72, 0.22]], 0.13 * (spec.bulk || 1), sm); // coil + raised neck
    tube(body, [[-0.55, baseY - 0.06, -0.22], [-0.25, baseY - 0.02, 0.30], [0.20, baseY - 0.06, 0.36]],
      0.09, bm);                                                      // pale belly line
    var head = grp(body, 0.30, baseY + 0.88, 0.28); parts.head = head;
    ell(head, sm, 0, 0, 0, 0.14, 0.11, 0.19);
    ell(head, bm, 0, -0.05, 0.10, 0.10, 0.06, 0.13);
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.075, 0.045, 0.10, 0.026, 0.026, 0.02);  // eyes, no fangs: zaltys is harmless
      if (acc.indexOf('collarMark') >= 0)
        ell(head, mat(spec.collar, { rough: 0.7 }), s * 0.11, -0.10, -0.10, 0.07, 0.05, 0.09); // yellow collar
    });
    tube(head, [[0, -0.03, 0.18], [0, -0.05, 0.34]], 0.014, mat(0xc84a5e, { rough: 0.6 })); // tongue
    if (acc.indexOf('roosterCrest') >= 0) for (var ci = 0; ci < 4; ci++)
      ell(head, mat(0xc83a2e, { emissive: 0x6a1408, ei: 0.4, rough: 0.7 }),
          0, 0.14 + Math.sin(ci * 1.2) * 0.03, -0.08 + ci * 0.07, 0.035, 0.09, 0.05);
    if (flying) wings(body, 0x6a3a26, 0.95);
    if (acc.indexOf('grainSack') >= 0) {
      ell(body, mat(0xc8a86a, { rough: 0.95 }), 0.55, baseY + 0.35, 0.42, 0.16, 0.20, 0.16);
      mesh(body, TOR, WOOD, 0.55, baseY + 0.52, 0.42, 0.09, 0.09, 0.09, Math.PI / 2, 0, 0);
    }
    if (acc.indexOf('milkBowl') >= 0) {
      lathe(body, [[0.04, 0], [0.20, 0.02], [0.24, 0.12], [0.20, 0.14]], mat(0x8a6a4e, { rough: 0.8 }), 0.62, 0, 0.55, 1);
      ell(body, mat(0xf6f2e6, { rough: 0.35 }), 0.62, 0.13, 0.55, 0.18, 0.03, 0.18); // milk
    }
    if (acc.indexOf('sparks') >= 0) particles(body, 34, 0xffa63c, 0.055, 0.85, 1.7, 0.25);
    sway(head, 'y', 0.14, 1.6);
    bob(body, flying ? 0.07 : 0.02, flying ? 2.0 : 1.3);
    return baseY + 1.05;
  }
  function spellDaina() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    var disc = grp(body, 0, 1.55, -0.25); parts.aura = disc;
    ell(disc, mat(spec.sun, { emissive: 0xd88a1e, ei: 0.9, rough: 0.3 }), 0, 0, 0, 0.55, 0.55, 0.07);
    mesh(disc, TOR, GOLD, 0, 0, 0.02, 0.59, 0.59, 0.59);
    for (var ri = 0; ri < 4; ri++) {                                  // four song ribbons = daina quatrain
      var y0 = 0.35 + ri * 0.28;
      tube(body, [[-0.85, y0, 0.15], [-0.30, y0 + 0.22, 0.35], [0.30, y0 - 0.05, 0.30], [0.85, y0 + 0.18, 0.05]],
        0.035, mat(ri % 2 ? 0xf2ead8 : spec.ribbon, { emissive: ri % 2 ? 0x554a38 : 0x6a1408, ei: 0.35, rough: 0.7 }));
    }
    for (var li = 0; li < 10; li++)
      ell(body, mat(spec.leaf, { rough: 0.9 }), -0.75 + li * 0.16, 0.22 + Math.sin(li * 1.9) * 0.10,
          -0.30, 0.11, 0.07, 0.05, 0, li * 0.6, 0.4);                // linden leaves
    particles(body, 30, 0xffd98a, 0.05, 0.95, 1.9, 0.15);
    bob(body, 0.04, 1.4);
    return 2.15;
  }
  function artefactHearth() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    var stoneM = mat(spec.stone, { rough: 0.95 });
    for (var si = 0; si < 9; si++) {
      var sa = si / 9 * Math.PI * 2;
      ell(body, stoneM, Math.cos(sa) * 0.52, 0.14, Math.sin(sa) * 0.52, 0.20, 0.16, 0.17, 0, sa, 0);
    }
    ell(body, mat(0x9a9288, { rough: 1 }), 0, 0.16, 0, 0.44, 0.14, 0.44); // ash bed
    [-0.35, 0.1, 0.5].forEach(function (rz) {
      var log = grp(body, 0, 0.30, 0, 0, rz * 2, Math.PI / 2);
      mesh(log, new THREE.CylinderGeometry(0.07, 0.08, 0.72, 10), WOOD, 0, 0, 0);
    });
    var flame = grp(body, 0, 0.38, 0); parts.aura = flame;
    ell(flame, mat(spec.flame, { emissive: 0xd86a1e, ei: 1.0, rough: 0.4, opacity: 0.92 }), 0, 0.34, 0, 0.26, 0.46, 0.26);
    ell(flame, mat(0xffd98a, { emissive: 0xd88a1e, ei: 1.0, rough: 0.4, opacity: 0.95 }), 0, 0.26, 0.05, 0.15, 0.30, 0.15);
    ell(flame, mat(spec.ember, { emissive: 0xa83a08, ei: 0.9, rough: 0.5 }), 0.12, 0.10, 0.10, 0.10, 0.08, 0.10);
    anim.push(function (t) { flame.scale.set(1 + Math.sin(t * 7) * 0.06, 1 + Math.sin(t * 9.3) * 0.10, 1); });
    ell(body, mat(0xc8a86a, { rough: 0.9 }), 0.78, 0.10, 0.42, 0.20, 0.11, 0.14);   // bread offering
    ell(body, mat(0xf6f2e6, { rough: 0.6 }), -0.78, 0.07, 0.42, 0.13, 0.06, 0.13); // salt offering
    particles(body, 26, 0xffb45e, 0.05, 0.55, 1.6, 0.45);
    return 1.35;
  }

  var height;
  switch (spec.archetype) {
    case 'humanoid': height = humanoid(); break;
    case 'serpent': height = serpent(); break;
    case 'spell-daina': height = spellDaina(); break;
    case 'artefact-hearth': height = artefactHearth(); break;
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
  FUSIONS: FUSIONS, ARENAS: ARENAS, ARENA_LIST: ARENA_LIST,
  ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
  buildModel: buildModel, registerModels: registerModels,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate
};
});
