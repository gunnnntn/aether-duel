// Aether Duel — expansion mythology: Māori (8 cards).
// Plain script like data.js/arenas.js/models.js: attaches window.AD.MYTH_MAORI
// in the browser, module.exports under Node. Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js exactly).
//              Art paths are placeholders: assets/art/<slug>.jpg (raw panel),
//              assets/cards/<slug>.jpg (framed, UI-typeset text) — no art
//              files are shipped by this module; see ART_SPECS + docs.
//   FACTIONS-> merge into data.js FACTIONS (hero power included). Faction key
//              is ASCII 'Maori'; display name keeps the macron: 'Māori'.
//   VOICES  -> merge into audio.js VOICES map ({f,t} shape).
//   ARENAS  -> palette fields match arenas.js ARENAS entries exactly, plus
//              props/pillars notes for the builder.
//   FUSIONS -> extra recipes into the existing 6-card fusion pool.
//   buildModel(slug, THREE) -> living procedural 3D model matching ART_SPECS,
//              same contract as models.js: THREE.Group base at y=0, faces +Z,
//              userData.idle(t), userData.parts, userData.meta.
// Slugs: maori-taniwha / maori-mere-pounamu / maori-tangaroa / maori-maui
// are prefixed because the bare slugs belong to the earlier Polynesian
// set (myth-celtic-meso-slavic-poly.js); display names unchanged.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validate() recomputes; table in docs/myth-maori.md).
// Roster: 8 = Common 2, Rare 2, Epic 2, Legendary 2; 6 Units + 1 Spell +
// 1 Artefact. Rarity is deck frequency, not lore rank.
//
// Respect / living culture (see docs for sources): Māori traditions are
// living and vary by iwi/hapū; this is one widely recorded telling, not a
// canon. Atua are dignified, never caricatured. NO invented tā moko, NO
// copied iwi-specific whakairo/kōwhaiwhai/tāniko patterns, NO real karakia
// text, NO haka imitation, NO sacred-place replica. Garments/instruments/
// weapons follow documented forms (kākahu cloaks, pūtōrino, mere pounamu,
// taiaha proportions) with original, generic woven bands only. Commercial
// release should involve Māori artists/consultants and correct macrons.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_MAORI = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Maori: { name: 'Māori', god: 'Tāne-mahuta', color: '#2e9e77',
    hero: { name: 'Ngā Kete Wānanga', cost: 2,
      desc: 'Tiga keranjang pengetahuan Tāne: tarik 1 kartu, lalu sembuhkan kristalmu terlemah 1.' } }
};

// Voice profiles (audio.js VOICES shape). Timbre only — no accent imitation,
// no chant/haka pastiche. Pronounce names with macrons (Māui, Tāne-mahuta,
// Tāwhirimātea) if voice lines are ever recorded, ideally by Māori speakers.
var VOICES = {
  'tane-mahuta':   { f: 98,  t: 'triangle', timbre: 'warm, grounded baritone; soft forest birdsong undertone' },
  'maori-maui':     { f: 147, t: 'triangle', timbre: 'bright, quick, playful young tenor; sea-spray sparkle' },
  'maori-tangaroa': { f: 82,  t: 'sine',     timbre: 'deep slow swell, like tide over stone' },
  'tawhirimatea':  { f: 110, t: 'sawtooth', timbre: 'grieving storm tenor, wind through flax' },
  'patupaiarehe':  { f: 196, t: 'sine',     timbre: 'distant breathy flute-like tone, half in mist' },
  Maori:           { f: 131, t: 'triangle', timbre: 'warm, clear, unhurried' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: reuses existing engine keys where behaviour matches. New keys
// (artMere, tangaroaTide, tawhiriStorm, taneForest, mauiHook) are flagged
// in docs/myth-maori.md with nearest existing fallbacks for the engine.
var RAW = [
  ['patupaiarehe','Patupaiarehe','Seruling Kabut Pegunungan','Maori','Common','Unit',2,2,2,1.4,
    'Seruling kabut: musuh segaris -1 ATK','sirenAura',['buff'],'patupaiarehe-putorino',0.38,
    'Di puncak berkabut, serulingnya terdengar sebelum wujudnya terlihat.'],
  ['maori-taniwha','Taniwha','Kaitiaki Perairan','Maori','Common','Unit',2,1,4,1.0,
    'Kaitiaki: tarik musuh ke jalurnya','pull',['pull'],'maori-taniwha-guardian',0.46,
    'Setiap tikungan sungai punya penjaganya. Hormati, maka ia menjaga.'],
  ['te-ika-a-maui','Te Ika-a-Māui','Ikan yang Menjadi Daratan','Maori','Rare','Spell',4,0,0,8.4,
    '2 damage + dorong mundur','spellWave',['pull'],'spell-land-fish',0.48,
    'Kail terangkat, dan laut menyerahkan sepotong daratan.'],
  ['maori-mere-pounamu','Mere Pounamu','Simbol Wewenang','Maori','Rare','Artefact',4,0,0,8.2,
    'Unit Māori +1 ATK','artMere',['buff'],'maori-artefact-mere',0.46,
    'Batu hijau yang diwariskan bukan sekadar senjata; ia membawa nama.'],
  ['maori-tangaroa','Tangaroa','Atua Laut dan Ikan','Maori','Epic','Unit',6,4,8,2.2,
    'Pasang naik: unit segaris +1 HP, sembuhkan kristal 2','tangaroaTide',['buff','heal'],'maori-tangaroa-tide',0.38,
    'Pasang pertama selalu dikembalikan padanya. Sisanya adalah karunia.'],
  ['tawhirimatea','Tāwhirimātea','Atua Angin dan Badai','Maori','Epic','Unit',6,5,6,2.4,
    'Badai duka: 2 damage ke satu jalur','tawhiriStorm',['poison'],'tawhirimatea-storm',0.36,
    'Ia satu-satunya yang menolak perpisahan langit dan bumi. Badainya belum selesai berduka.'],
  ['tane-mahuta','Tāne-mahuta','Atua Hutan dan Burung','Maori','Legendary','Unit',8,5,8,4.6,
    'Te Ao Mārama: unit segaris +1 ATK/+1 HP, tarik 1 kartu','taneForest',['buff','draw'],'tane-forest',0.34,
    'Ia mendorong langit menjauh agar cahaya bisa masuk, lalu menanami bumi dengan hutan.'],
  ['maori-maui','Māui','Pahlawan Cerdik','Maori','Legendary','Unit',8,6,7,4.4,
    'Kail tulang rahang: tarik musuh terkuat ke jalurnya, 2 damage','mauiHook',['pull'],'maori-maui-hook',0.38,
    'Kakak-kakaknya tidak mengajaknya memancing. Ia pulang membawa daratan.']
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

// Cross-mythology fusion recipes into the existing fusion pool (no new
// fusion cards, so no extra art/rarity slots).
var FUSIONS = [
  { id: 'leviathan-es', recipe: ['maori-taniwha', 'hippocampus'], minCombinedCost: 5, energyCost: 1,
    note: 'Māori x Sea: river guardian + sea horse' },
  { id: 'griffin-badai', recipe: ['patupaiarehe', 'pegasus'], minCombinedCost: 5, energyCost: 1,
    note: 'Māori x Olympus: mist flute-player + winged horse' }
];

// Arena theme spec. Palette fields match arenas.js exactly; props/pillars
// are builder notes (pillars on the rim following the lanes, plinths sunk
// into the floor, never in a lane or in front of a crystal). Deliberately
// NOT a marae/wharenui replica and no copied carving patterns: an original
// coastal ngahere (forest) edge between misty maunga and sea.
var ARENAS = {
  'te-ao-marama': {
    id: 'te-ao-marama', name: 'Te Ao Mārama — Tepi Ngahere dan Laut',
    unlock: 'Menang melawan kubu Māori',
    sky: { low: [0.16, 0.30, 0.28], mid: [0.45, 0.66, 0.58], top: [0.78, 0.88, 0.82],
           sunDir: [-0.5, 0.38, -0.79], sunCol: [1.0, 0.92, 0.74] },
    fog: { color: 0x39544c, near: 40, far: 128 },
    hemi: [0xd8f0e0, 0x24382e, 1.05],
    sun: [0xffeec4, 3.0, -22, 26, -26], fill: [0x9fd8c8, 0.5],
    stone: { h: 150, s: 12, l: 40 }, marble: '#42584c', rock: { h: 160, s: 16, l: 28 },
    trim: 0x3fae82, trimEmissive: 0x0e3a28, rune: '150,240,200',
    heart: 0x5fe8b0, heartEmissive: 0x1e9e6a, flame: 0xffb45e, flameLight: 0xffc078,
    clouds: 0xe4f0e8, cloudOpacity: 0.5, ambient: 'wisps', pillarH: 1.1, lintel: false,
    props: ['ponga tree-fern silhouettes + kauri trunks on rim rocks (no carving copies)',
            'river ribbon running between lanes to a sea horizon behind opponent crystals',
            'distant waka silhouette on the horizon, small and respectful, no crew caricature',
            'mist bands at maunga height, drifting; tūī/kererū-sized bird specks circling'],
    pillars: 'weathered grey-green stone with plain woven-flax banding (original geometric band, ' +
             'not tāniko/kōwhaiwhai copies), pounamu-green trim, warm brazier flames'
  }
};
var ARENA_LIST = Object.keys(ARENAS).map(function (id) {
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
  if (CARDS.length !== 8) problems.push('roster not 8');
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (r) {
    if (counts.rarity[r] !== 2) problems.push(r + ' count ' + counts.rarity[r]);
  });
  if (counts.type.Unit !== 6 || counts.type.Spell !== 1 || counts.type.Artefact !== 1)
    problems.push('type split wrong');
  return problems;
}

// ---- 2D art specs: one clear subject/story moment, painterly, restrained
// glow, correct hands/weapons, no baked text (UI typesets), no invented
// tā moko, no copied iwi patterns, no Disney-Moana look for Māui.
var ART_SPECS = {
  'patupaiarehe': { subject: 'slender pale red/fair-haired being, NO tattoos, red-dyed flax garment, playing a torpedo-shaped pūtōrino flute',
    pose: 'three-quarter, half-emerging from mountain mist, flute to lips, listening tilt',
    palette: 'mist grey-green, dull red flax, pale skin, urukehu red-gold hair',
    background: 'misty maunga ridge + dark ngahere below, twilight',
    mustNot: 'no fairy wings, no pointed ears, no tattoo, no cute chibi proportions' },
  'maori-taniwha': { subject: 'ONE guardian form (forms vary by iwi): long reptilian river taniwha, tuatara-like spined crest, webbed feet, lashing tail, calm watchful eyes',
    pose: 'coiled in a deep river pool, head raised toward viewer, tail curling round a rock',
    palette: 'deep river green, wet stone grey, pounamu highlights',
    background: 'river bend, ponga ferns, a single green twig offering on the bank',
    mustNot: 'no European dragon wings/horns, no fire breath, no shark-maw horror' },
  'te-ika-a-maui': { subject: 'great fish/stingray-shaped landmass rising from the sea on a flax line and bone hook, hills along its back',
    pose: 'diagonal rise, water sheeting off, tiny waka silhouette far below for scale',
    palette: 'sea teal, wet earth green-brown, bone-white hook, dawn gold rim',
    background: 'open ocean at first light, spray and foam ring',
    mustNot: 'no map outlines, no baked text, no cartoon fish face' },
  'maori-mere-pounamu': { subject: 'mere pounamu: short flat spatulate greenstone club, drilled handle hole with flax wrist cord, on woven muka cloth',
    pose: 'diagonal still life, light through translucent green edge',
    palette: 'deep kawakawa green, golden muka, dark stone',
    background: 'plain dark stone, soft single light source',
    mustNot: 'no hei-tiki face carving copy, no runes/text, no metal blade' },
  'maori-tangaroa': { subject: 'dignified atua standing in rising tide, woven kākahu cloak wet at the hem, fish (ika) circling at his feet, pūtātara shell trumpet lowered in one hand',
    pose: 'calm frontal, one palm open over the water, tide swirling round him',
    palette: 'sea teal, foam white, muka gold, deep green cloak band',
    background: 'reef shallows, distant breakers, overcast silver light',
    mustNot: 'no trident (not Poseidon), no fish tail, no invented facial tattoo' },
  'tawhirimatea': { subject: 'dignified atua in wind-whipped kākahu, storm clouds and rain spiralling round him, grief not rage on his face',
    pose: 'turned three-quarter toward the sky, cloak and hair streaming sideways',
    palette: 'storm slate, rain silver, dark flax, bruised gold break in cloud',
    background: 'bent trees below, torn cloud, sea churned white',
    mustNot: 'no lightning bolts in hands, no screaming caricature, no invented facial tattoo' },
  'tane-mahuta': { subject: 'dignified atua beneath a giant kauri, three woven kete (baskets) at his side, birds in the branches, light breaking through canopy',
    pose: 'standing tall, one hand resting on the kauri trunk, looking up into light',
    palette: 'ngahere greens, kauri bark grey-brown, muka gold, dawn shaft',
    background: 'old-growth forest, ponga ferns, god-ray through canopy',
    mustNot: 'no axe, no invented facial tattoo, no copied carving on the tree' },
  'maori-maui': { subject: 'youthful trickster hero hauling a flax line, large curved jawbone hook (Te Matau-a-Māui) in hand, waka prow behind him',
    pose: 'leaning back against the line, grin of effort, spray rising',
    palette: 'sea teal, bone white, harakeke green-gold, warm brown skin',
    background: 'waka on open sea, land-fish shadow surfacing beyond',
    mustNot: 'no Disney Moana likeness/costume, no invented facial tattoo, no superhero musculature' }
};

// ---- 3D model specs: colours/accessories match ART_SPECS so the emerged
// form is the same being as the painting. No boxes anywhere in the builder.
var MODEL_SPECS = {
  'patupaiarehe': { archetype: 'humanoid', skin: 0xe8d8c8, garment: 0x9e4a3a, hair: 0xb86a42, bulk: 0.82, accessories: ['putorino', 'flaxGarment', 'mist'] },
  'maori-taniwha':      { archetype: 'maori-taniwha', scales: 0x2e5a4a, belly: 0x7aa88e, crest: 0x1e4034, bulk: 1.1, accessories: ['spinedCrest', 'webbedFeet', 'lashingTail'] },
  'te-ika-a-maui':{ archetype: 'spell-land-fish', land: 0x4a6a4e, rock: 0x6a6258, water: 0x2e7a8a, bone: 0xe8e0cc },
  'maori-mere-pounamu': { archetype: 'maori-artefact-mere', pounamu: 0x1e6a4e, cord: 0xc8a85e, cloth: 0xd8c8a0 },
  'maori-tangaroa':     { archetype: 'humanoid', skin: 0x8a5a3e, garment: 0x2e5a52, hair: 0x1e1a18, bulk: 1.1, accessories: ['kakahu', 'putatara', 'waveBase', 'fish'] },
  'tawhirimatea': { archetype: 'humanoid', skin: 0x8a5a3e, garment: 0x3e4a56, hair: 0x241e1c, bulk: 1.05, accessories: ['kakahu', 'windSpirals', 'rain'] },
  'tane-mahuta':  { archetype: 'humanoid', skin: 0x7e5238, garment: 0x4a5e3a, hair: 0x1e1a18, bulk: 1.12, accessories: ['kakahu', 'kete3', 'kauri', 'birds'] },
  'maori-maui':         { archetype: 'humanoid', skin: 0x9a6a44, garment: 0x6a7a42, hair: 0x1e1a18, bulk: 0.95, accessories: ['jawboneHook', 'flaxLine', 'wakaProw'] }
};

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, lathe cloaks, tube coils/spirals; THREE passed in).
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) return null;
  var anim = [], parts = {};
  var root = new THREE.Group(); root.name = 'myth-' + id;
  function mat(color, o) {
    o = o || {};
    var p = { color: color, roughness: o.rough != null ? o.rough : 0.7, metalness: o.metal || 0 };
    if (o.emissive) { p.emissive = o.emissive; p.emissiveIntensity = o.ei != null ? o.ei : 0.7; }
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
      size: size, transparent: true, opacity: 0.7,
      blending: THREE.AdditiveBlending, depthWrite: false }));
    p.add(pts);
    anim.push(function (t) { pts.rotation.y = t * 0.4; pts.position.y = Math.sin(t * 1.4) * 0.05; });
    return pts;
  }
  var MUKA = mat(0xc8a85e, { rough: 0.9 });
  var BONE = mat(0xe8e0cc, { rough: 0.55 });
  var DARK = mat(0x241e1a, { rough: 0.85 });
  function has(a) { return (spec.accessories || []).indexOf(a) >= 0; }

  function humanoid() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    var skin = mat(spec.skin, { rough: 0.62 });
    var cloth = mat(spec.garment, { rough: 0.92 });
    var hairM = mat(spec.hair, { rough: 0.95 });
    var bulk = spec.bulk || 1;
    // legs + piupiu-like flax waist strands (free-hanging, swing in idle)
    [-1, 1].forEach(function (s) {
      seg(body, s * 0.11 * bulk, 0.78, 0, s * 0.13 * bulk, 0.08, 0.02, 0.075 * bulk, skin);
      ell(body, skin, s * 0.13 * bulk, 0.05, 0.09, 0.07, 0.045, 0.13); // foot
    });
    var skirt = grp(body, 0, 0.92, 0); parts.skirt = skirt;
    for (var i = 0; i < 14; i++) {
      var a = i / 14 * Math.PI * 2;
      seg(skirt, Math.cos(a) * 0.20 * bulk, 0, Math.sin(a) * 0.16 * bulk,
          Math.cos(a) * 0.26 * bulk, -0.42, Math.sin(a) * 0.21 * bulk, 0.022,
          i % 2 ? MUKA : cloth);
    }
    sway(skirt, 'z', 0.05, 1.6);
    // torso + kākahu cloak (lathe shell over shoulders/back, plain band)
    ell(body, skin, 0, 1.18, 0, 0.24 * bulk, 0.34, 0.17 * bulk);
    if (has('kakahu') || has('flaxGarment')) {
      var cloak = lathe(body, [[0.16, 1.52], [0.34, 1.30], [0.40, 0.95], [0.44, 0.62]],
        mat(spec.garment, { rough: 0.95, side: true }), 0, 0, -0.10, bulk);
      cloak.scale.z = 0.72; parts.cloak = cloak;
      mesh(body, TOR, MUKA, 0, 0.66, -0.10, 0.43 * bulk, 0.43 * bulk, 0.32, Math.PI / 2); // plain hem band
      sway(cloak, 'x', 0.03, 1.3);
    }
    // arms (pose varies by accessory below via shoulder groups)
    var arms = {};
    [-1, 1].forEach(function (s) {
      var sh = grp(body, s * 0.26 * bulk, 1.42, 0);
      seg(sh, 0, 0, 0, s * 0.10, -0.34, 0.05, 0.065 * bulk, skin);
      seg(sh, s * 0.10, -0.34, 0.05, s * 0.13, -0.62, 0.14, 0.055 * bulk, skin);
      ell(sh, skin, s * 0.13, -0.66, 0.16, 0.055, 0.075, 0.06); // hand
      arms[s < 0 ? 'L' : 'R'] = sh; sway(sh, 'z', 0.04, 1.5, s);
    });
    parts.armL = arms.L; parts.armR = arms.R;
    // head: dignified, NO invented tā moko
    var head = grp(body, 0, 1.72, 0); parts.head = head;
    ell(head, skin, 0, 0, 0, 0.155, 0.185, 0.165);
    ell(head, skin, 0, -0.10, 0.05, 0.115, 0.10, 0.12);
    ell(head, skin, 0, -0.02, 0.165, 0.032, 0.05, 0.045);
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.058, 0.025, 0.145, 0.020, 0.016, 0.014);
      ell(head, skin, s * 0.155, -0.01, 0, 0.03, 0.055, 0.04);
    });
    ell(head, hairM, 0, 0.09, -0.05, 0.165, 0.14, 0.17); // hair cap
    tube(head, [[0, 0.12, -0.13], [0, -0.22, -0.20], [0.03, -0.55, -0.17]], 0.08, hairM); // long back hair
    if (id === 'maori-maui') ell(head, hairM, 0, 0.24, -0.03, 0.07, 0.08, 0.07); // topknot
    sway(head, 'y', 0.08, 0.9);

    if (has('putorino')) { // torpedo flute to lips, both hands raised
      arms.L.rotation.set(-0.9, 0, 0.5); arms.R.rotation.set(-0.9, 0, -0.5);
      var fl = grp(body, 0.05, 1.62, 0.30, 0, 0, -0.5); parts.weapon = fl;
      lathe(fl, [[0.012, -0.30], [0.055, -0.12], [0.07, 0.05], [0.04, 0.24], [0.012, 0.34]],
        mat(0x6a4a2e, { rough: 0.8 }), 0, 0, 0, 1);
      ell(fl, DARK, 0, 0.05, 0.065, 0.035, 0.05, 0.02); // central mouth hole
      particles(body, 26, 0xd8e8e0, 0.035, 0.75, 1.5, 0.1); // mist
    }
    if (has('putatara')) { // shell trumpet lowered in right hand
      var sh2 = grp(body, 0.42, 0.78, 0.22, 0.7, 0, -0.4); parts.weapon = sh2;
      lathe(sh2, [[0.02, -0.28], [0.07, -0.05], [0.13, 0.18], [0.17, 0.30]],
        mat(0xe8dcc8, { rough: 0.5 }), 0, 0, 0, 1);
      mesh(sh2, TOR, mat(0xc8a888, { rough: 0.6 }), 0, 0.30, 0, 0.17, 0.17, 0.17, Math.PI / 2);
    }
    if (has('waveBase')) { // tide coils + circling fish
      var wave = grp(root, 0, 0.06, 0); parts.aura = wave;
      [0.55, 0.78, 1.0].forEach(function (r, i) {
        var ring = mesh(wave, TOR, mat(0x2e7a8a, { rough: 0.35, opacity: 0.85 }),
          0, i * 0.05, 0, r, r, r * 0.8, Math.PI / 2);
        ring.scale.y = r * 0.8;
      });
      var fish = grp(wave, 0, 0.22, 0); parts.fish = fish;
      for (var f = 0; f < 5; f++) {
        var fa = f / 5 * Math.PI * 2;
        var fg = grp(fish, Math.cos(fa) * 0.72, Math.sin(f * 2.1) * 0.08, Math.sin(fa) * 0.58, 0, -fa, 0);
        ell(fg, mat(0x9fc8d8, { rough: 0.4 }), 0, 0, 0, 0.16, 0.055, 0.04);
        mesh(fg, CONE, mat(0x6aa8bc, { rough: 0.5 }), -0.19, 0, 0, 0.07, 0.14, 0.02, 0, 0, Math.PI / 2);
      }
      anim.push(function (t) { fish.rotation.y = t * 0.8; wave.position.y = 0.06 + Math.sin(t * 1.7) * 0.03; });
      particles(body, 20, 0xbfe8f0, 0.03, 0.7, 1.4, 0.15);
    }
    if (has('windSpirals')) { // storm spirals + rain streaks, cloak streaming
      var wind = grp(body, 0, 1.05, 0); parts.aura = wind;
      for (var w = 0; w < 3; w++) {
        var pts = [], wy = -0.55 + w * 0.5;
        for (var k = 0; k <= 8; k++) {
          var ka = k / 8 * Math.PI * 1.7 + w * 2.1, kr = 0.85 - k * 0.045;
          pts.push([Math.cos(ka) * kr, wy + k * 0.07, Math.sin(ka) * kr * 0.8]);
        }
        tube(wind, pts, 0.035, mat(0xcfe0e8, { rough: 0.4, opacity: 0.75 }));
      }
      anim.push(function (t) { wind.rotation.y = t * 1.6; });
      for (var rn = 0; rn < 18; rn++) {
        var ra = rn * 2.4;
        seg(body, Math.cos(ra) * 0.8, 1.9, Math.sin(ra) * 0.6,
            Math.cos(ra) * 0.95, 1.55, Math.sin(ra) * 0.6, 0.008,
            mat(0xbcd4e0, { rough: 0.3, opacity: 0.6 }));
      }
      if (parts.cloak) parts.cloak.rotation.z = 0.18;
    }
    if (has('kauri')) { // kauri trunk behind + 3 kete + birds
      var trunk = grp(root, -0.55, 0, -0.45); parts.tree = trunk;
      seg(trunk, 0, 0, 0, 0.05, 2.6, 0, 0.30, mat(0x6a5e52, { rough: 0.95 }));
      seg(trunk, 0.03, 2.1, 0, 0.75, 2.75, 0.1, 0.11, mat(0x6a5e52, { rough: 0.95 }));
      seg(trunk, 0.03, 2.3, 0, -0.65, 2.9, -0.1, 0.10, mat(0x6a5e52, { rough: 0.95 }));
      [[0.8, 2.95, 0.1], [-0.7, 3.05, -0.1], [0.05, 3.25, 0]].forEach(function (c) {
        ell(trunk, mat(0x2e5a3a, { rough: 0.95 }), c[0], c[1], c[2], 0.62, 0.34, 0.55);
      });
      sway(trunk, 'z', 0.012, 0.7);
      for (var b = 0; b < 3; b++) { // three woven kete at his side
        var kete = grp(root, 0.48 + b * 0.26, 0, 0.30 - b * 0.10);
        lathe(kete, [[0.05, 0], [0.15, 0.06], [0.17, 0.22], [0.14, 0.34]],
          mat(b === 1 ? 0xb88a4e : 0xc8a85e, { rough: 0.95 }), 0, 0, 0, 1);
        mesh(kete, TOR, mat(0x8a6a3e, { rough: 0.9 }), 0, 0.34, 0, 0.14, 0.14, 0.14, Math.PI / 2);
      }
      var birds = grp(root, 0, 2.35, 0); parts.birds = birds;
      for (var bd = 0; bd < 4; bd++) {
        var ba = bd / 4 * Math.PI * 2;
        var bg = grp(birds, Math.cos(ba) * 0.95, Math.sin(bd * 1.7) * 0.18, Math.sin(ba) * 0.8, 0, -ba, 0);
        ell(bg, mat(bd % 2 ? 0x2e4a6a : 0x3a6a4e, { rough: 0.8 }), 0, 0, 0, 0.11, 0.06, 0.05);
        ell(bg, mat(0xe8e8e0, { rough: 0.8 }), 0.09, 0.03, 0, 0.045, 0.04, 0.04); // head/throat
        [-1, 1].forEach(function (s) {
          ell(bg, mat(0x24405e, { rough: 0.85 }), -0.02, 0.05, s * 0.13, 0.13, 0.02, 0.09, s * 0.5, 0, 0);
        });
      }
      anim.push(function (t) { birds.rotation.y = t * 0.55; birds.position.y = 2.35 + Math.sin(t * 1.2) * 0.07; });
      particles(body, 22, 0xd8f0c8, 0.03, 0.85, 2.0, 0.2);
    }
    if (has('jawboneHook')) { // curved jawbone hook + flax line + waka prow
      arms.R.rotation.set(-1.15, 0, -0.35); arms.L.rotation.set(-0.7, 0, 0.45);
      body.rotation.x = -0.10; // leaning back against the line
      var hook = grp(body, 0.52, 1.30, 0.38, 0, 0, -0.4); parts.weapon = hook;
      tube(hook, [[0, -0.34, 0], [0.16, -0.18, 0], [0.20, 0.08, 0], [0.08, 0.30, 0], [-0.10, 0.34, 0]],
        0.045, BONE);
      mesh(hook, CONE, BONE, -0.14, 0.30, 0, 0.045, 0.18, 0.045, 0, 0, 1.9); // hook point
      tube(body, [[0.45, 1.55, 0.38], [0.15, 1.95, 0.55], [-0.25, 2.30, 0.75]], 0.016, MUKA); // flax line up/out
      var prow = grp(root, -0.62, 0.10, -0.35, 0, 0.5, 0); parts.waka = prow;
      tube(prow, [[-0.55, 0.05, 0], [-0.15, 0.16, 0], [0.35, 0.30, 0], [0.58, 0.62, 0]], 0.09,
        mat(0x5e4230, { rough: 0.9 }));
      ell(prow, mat(0x5e4230, { rough: 0.9 }), 0.60, 0.72, 0, 0.09, 0.16, 0.07, 0, 0, -0.4);
      bob(prow, 0.04, 1.5);
      particles(body, 20, 0xbfe8f0, 0.03, 0.8, 1.2, 0.05);
    }
    bob(body, 0.025, 1.5);
    return 1.95;
  }

  function maoriTaniwha() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    var scales = mat(spec.scales, { rough: 0.75 });
    var belly = mat(spec.belly, { rough: 0.85 });
    // coiled serpentine body in a pool ring
    mesh(body, TOR, mat(0x2e6a7a, { rough: 0.35, opacity: 0.9 }), 0, 0.07, 0, 0.95, 0.95, 0.8, Math.PI / 2);
    tube(body, [[-0.75, 0.22, -0.35], [-0.35, 0.30, 0.45], [0.35, 0.32, 0.50],
                [0.78, 0.42, -0.05], [0.45, 0.62, -0.45], [0.05, 0.85, -0.25]], 0.21, scales);
    tube(body, [[-0.75, 0.22, -0.35], [-1.05, 0.30, -0.65], [-0.95, 0.55, -0.95]], 0.11, scales); // tail
    var tailTip = ell(body, scales, -0.92, 0.62, -1.0, 0.10, 0.16, 0.06, 0.5, 0, 0.3);
    parts.tail = tailTip; sway(tailTip, 'z', 0.35, 2.2);
    // raised neck + reptilian head, calm guardian gaze
    var neck = grp(body, 0.02, 0.85, -0.22); parts.neck = neck;
    tube(neck, [[0, 0, 0], [0.03, 0.35, 0.08], [0, 0.62, 0.18]], 0.17, scales);
    ell(neck, belly, 0, 0.32, 0.16, 0.12, 0.34, 0.08);
    var head = grp(neck, 0, 0.72, 0.22); parts.head = head;
    ell(head, scales, 0, 0, 0, 0.20, 0.17, 0.24);
    ell(head, scales, 0, -0.05, 0.24, 0.15, 0.10, 0.20); // snout
    ell(head, belly, 0, -0.13, 0.22, 0.13, 0.06, 0.18);  // jaw
    [-1, 1].forEach(function (s) {
      ell(head, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.55 }), s * 0.13, 0.07, 0.14, 0.035, 0.035, 0.03);
      ell(head, DARK, s * 0.05, 0.03, 0.42, 0.022, 0.018, 0.02); // nostrils
    });
    for (var i = 0; i < 7; i++) { // spined crest head->neck
      mesh(neck, CONE, mat(spec.crest, { rough: 0.85 }), 0, 0.78 - i * 0.13, 0.10 - i * 0.045,
           0.05, 0.16 - i * 0.012, 0.025, -0.35, 0, 0);
    }
    sway(head, 'y', 0.14, 0.8); sway(neck, 'z', 0.05, 1.1);
    // webbed feet on the coil
    [[-0.55, 0.18, 0.42], [0.62, 0.22, 0.38]].forEach(function (p) {
      ell(body, scales, p[0], p[1], p[2], 0.20, 0.07, 0.24);
      for (var tI = -1; tI <= 1; tI++)
        ell(body, scales, p[0] + tI * 0.11, p[1] - 0.02, p[2] + 0.26, 0.045, 0.035, 0.10);
    });
    // green twig offering on the bank
    seg(body, 0.95, 0.05, 0.55, 1.05, 0.30, 0.60, 0.02, mat(0x4a6a3a, { rough: 0.9 }));
    ell(body, mat(0x3e7a4a, { rough: 0.9 }), 1.07, 0.36, 0.61, 0.09, 0.13, 0.05, 0, 0, -0.4);
    particles(body, 18, 0xbfe8d8, 0.03, 0.95, 0.9, 0.1);
    bob(body, 0.02, 1.2);
    return 1.75;
  }

  function landFish() {
    var body = grp(root, 0, 0.15, 0); parts.body = body;
    var land = mat(spec.land, { rough: 0.9 });
    var rock = mat(spec.rock, { rough: 0.95 });
    // stingray/fish-shaped landmass, diagonal rise
    var fish = grp(body, 0, 0.85, 0, -0.25, 0, 0.18); parts.fish = fish;
    ell(fish, land, 0, 0, 0, 0.95, 0.22, 0.62);
    ell(fish, rock, 0, -0.14, 0, 0.80, 0.16, 0.50);
    [[-0.45, 0.22, -0.1, 0.34], [0.05, 0.30, 0.08, 0.42], [0.5, 0.20, -0.12, 0.30]].forEach(function (h) {
      ell(fish, land, h[0], h[1], h[2], h[3], h[3] * 0.55, h[3] * 0.8); // hills on its back
    });
    tube(fish, [[-0.9, 0, 0], [-1.35, 0.12, -0.15], [-1.7, 0.35, -0.25]], 0.05, land); // tail
    [-1, 1].forEach(function (s) { // wing-like fins
      ell(fish, land, 0.15, -0.05, s * 0.68, 0.55, 0.08, 0.30, s * 0.35, 0, 0);
    });
    sway(fish, 'z', 0.06, 1.1); bob(fish, 0.06, 1.1);
    // bone hook + flax line from above, foam ring below
    tube(body, [[0.55, 2.45, 0.2], [0.62, 1.85, 0.15], [0.68, 1.35, 0.1]], 0.018, MUKA);
    tube(body, [[0.68, 1.35, 0.1], [0.82, 1.18, 0.1], [0.78, 1.0, 0.1], [0.62, 0.98, 0.1]],
      0.035, mat(spec.bone, { rough: 0.55 }));
    [0.85, 1.1].forEach(function (r, i) {
      mesh(body, TOR, mat(spec.water, { rough: 0.35, opacity: 0.9 - i * 0.25 }),
        0, 0.08 + i * 0.06, 0, r, r, r * 0.8, Math.PI / 2);
    });
    particles(body, 30, 0xd8f0f0, 0.035, 1.0, 1.3, 0.1); // spray
    return 2.1;
  }

  function mere() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    // woven muka cloth mound + stone plinth (lathe, no box)
    lathe(body, [[0.62, 0], [0.58, 0.10], [0.40, 0.22], [0.30, 0.30]],
      mat(spec.cloth, { rough: 0.95 }), 0, 0, 0, 1);
    var club = grp(body, 0, 0.95, 0, 0.15, 0, -0.35); parts.weapon = club;
    var pounamu = mat(spec.pounamu, { rough: 0.28, emissive: 0x0a3a26, ei: 0.45 });
    ell(club, pounamu, 0, 0.28, 0, 0.30, 0.52, 0.075);        // spatulate blade
    ell(club, pounamu, 0, -0.28, 0, 0.11, 0.30, 0.065);       // handle
    ell(club, mat(0x2e9e77, { rough: 0.25, emissive: 0x146a48, ei: 0.6 }),
        -0.10, 0.42, 0.055, 0.10, 0.30, 0.03, 0, 0, 0.25);    // translucent edge light
    mesh(club, TOR, mat(spec.cord, { rough: 0.9 }), 0, -0.52, 0, 0.16, 0.20, 0.16); // wrist cord loop
    tube(club, [[0, -0.55, 0], [0.14, -0.85, 0.08], [0.05, -1.05, 0.15]], 0.02,
      mat(spec.cord, { rough: 0.9 }));
    bob(club, 0.05, 1.3); sway(club, 'y', 0.18, 0.8);
    particles(body, 20, 0x8fe8c0, 0.03, 0.65, 1.7, 0.25);
    return 1.85;
  }

  var height;
  switch (spec.archetype) {
    case 'humanoid': height = humanoid(); break;
    case 'maori-taniwha': height = maoriTaniwha(); break;
    case 'spell-land-fish': height = landFish(); break;
    case 'maori-artefact-mere': height = mere(); break;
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

var SOURCES = [
  'Te Ara — Traditional Māori religion / Ngā atua: https://teara.govt.nz/en/traditional-maori-religion-nga-karakia-a-te-maori/page-1',
  'Te Ara — Taniwha (Basil Keane): https://teara.govt.nz/en/taniwha',
  'Te Ara — Patupaiarehe (Martin Wikaira): https://teara.govt.nz/en/patupaiarehe',
  'Te Ara — Māui / Te Ika-a-Māui: https://teara.govt.nz/en/first-peoples-in-maori-tradition/page-3',
  'Te Ara — Whenua, North and South islands: https://teara.govt.nz/en/whenua-how-the-land-was-shaped/page-2',
  'Te Ara — Tangaroa, god of the sea: https://teara.govt.nz/en/te-hi-ika-maori-fishing/page-1',
  'Te Ara — Rākau Māori weapons (taiaha, mere pounamu, wahaika): https://teara.govt.nz/en/traditional-maori-warfare-riri/page-3',
  'Te Ara — Kākahu woven cloaks: https://teara.govt.nz/en/maori-weaving-and-tukutuku-te-raranga-me-te-whatu/page-2',
  'Te Ara — Taonga puoro (kōauau, pūtōrino): https://teara.govt.nz/en/maori-musical-instruments-taonga-puoro/page-2',
  'IPONZ — Aratohu Mātauranga checklist: https://www.iponz.govt.nz/assets/pdf/Trade-marks/aratohu-matauranga-checklist.pdf'
];

return {
  FACTIONS: FACTIONS, VOICES: VOICES, CARDS: CARDS, byId: byId,
  FUSIONS: FUSIONS, ARENAS: ARENAS, ARENA_LIST: ARENA_LIST,
  ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  registerModels: registerModels, SOURCES: SOURCES,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate
};
});
