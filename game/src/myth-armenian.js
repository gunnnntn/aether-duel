// Aether Duel — expansion mythology: Armenian (8 cards).
// Plain script like data.js / myth-norse-egypt-japan.js: attaches
// window.AD.MYTH_ARMENIAN in the browser, module.exports under Node.
// Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js exactly:
//              id/slug,name,epithet,faction,rarity,type,cost,atk,hp,effect,
//              effectValue,fx,keywords,model,flavour,art,cardArt,artFocus,
//              legendaryArrival). Art: assets/art/<slug>.jpg (raw panel),
//              assets/cards/<slug>.jpg (framed, UI-typeset text). No art
//              files are shipped by this module — ART_SPECS is the brief.
//   FACTIONS-> merge into data.js FACTIONS (hero power included).
//   VOICES  -> merge into audio.js VOICES map (same {f,t} shape; lowercase
//              slug for legendaries + faction name, as in audio.js).
//   ARENAS  -> palette fields use the exact field names of arenas.js ARENAS
//              entries, plus props/pillars notes for the builder.
//   FUSIONS -> extra recipes into the existing 6-card fusion pool (no new
//              fusion cards); same shape as cards.js FUSIONS
//              {id,recipe,minCombinedCost,energyCost}.
//   buildModel(slug, THREE) -> living procedural 3D model matching the 2D
//              spec, same contract as models.js: THREE.Group base at y=0,
//              faces +Z, userData.idle(t), userData.parts, userData.meta.
//              Or registerModels(registryObject) for slug->builder entries.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-armenian.md). Roster: Common 2, Rare 2, Epic 2, Legendary 2;
// 6 Units + 1 Spell (Rare) + 1 Artefact (Epic).
// Rarity is deck frequency, not lore rank: a young vishap and one aralez
// are Common while the lead triad Aramazd/Anahit/Vahagn sits Epic/Legendary.
// Canonical forms (see docs for sources + limits): Vahagn = red-haired
// youth born from a reed in the purple sea, hair of fire, beard of flame,
// eyes as suns, Vishapakagh "dragon-reaper"; Anahit = golden mother,
// fertility/water/healing, solid-gold cult statue at Erez/Eriza; Aramazd =
// creator of heaven and earth, father of the gods, chief temple at Ani;
// Astghik = "little star", Venus, love/beauty, rose + dove, Vardavar water
// festival, consort of Vahagn at Ashtishat; vishap = winged water serpent
// of storms/lakes, vishapakar dragon-stones are fish/hide-shaped stelae by
// mountain springs; aralez = winged dog-spirits that lick fallen heroes'
// wounds to revive them (Ara the Beautiful). No sacred text baked into
// art; deities dignified, no caricature.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_ARMENIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Armenian: { name: 'Armenia', god: 'Aramazd', color: '#a63d40',
    hero: { name: 'Titah Aramazd', cost: 2,
      desc: '1 damage ke unit musuh di jalur terpadat + unitmu terlemah +1 ATK. Tanpa unit musuh: sembuhkan kristalmu terlemah 2.' } }
};

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) per legendary
// and faction fallback, plus a short timbre note for the coordinator.
var VOICES = {
  vahagn:   { f: 147, t: 'sawtooth', timbre: 'young heroic tenor, reed-fire crackle, fast attack' },
  aramazd:  { f: 87,  t: 'triangle', timbre: 'deep creator bass, slow, white-glory resonance' },
  Armenian: { f: 139, t: 'triangle', timbre: 'warm highland, apricot-dusk ceremonial' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: reuses existing engine keys where behaviour matches (flying,
// spellFog); new keys (aralezLick, astghikRose, anahitGolden, artAnahit,
// vahagnReap, aramazdCreate) are flagged in docs/myth-armenian.md with the
// nearest existing fx as interim fallback.
var RAW = [
  ['aralez','Aralez','Penjilat Luka Pahlawan','Armenian','Common','Unit',2,2,2,1.0,
    'Terbang. Saat mati: sembuhkan unit segaris 2','aralezLick',['flying','heal','revive'],'winged-dog-spirit',0.42,
    'Ia turun bukan untuk berperang. Ia turun agar yang gugur bisa bangun lagi.'],
  ['vishap-muda','Vishap Muda','Naga Air Ararat','Armenian','Common','Unit',3,3,3,1.2,
    'Terbang: lewati unit darat','flying',['flying'],'winged-water-serpent',0.44,
    'Badai di danau tinggi bukan cuaca. Itu ia sedang berangkat.'],
  ['astghik','Astghik','Bintang Kecil','Armenian','Rare','Unit',4,3,5,1.6,
    'Mawar Vardavar: musuh segaris -1 ATK, sembuhkan kristal 1','astghikRose',['buff','heal'],'astghik-rose-dove',0.34,
    'Namanya berarti bintang kecil. Cahayanya tidak pernah kecil.'],
  ['vardavar','Vardavar','Percik Air Musim Panas','Armenian','Rare','Spell',3,0,0,6.8,
    'Musuh segaris -2 ATK 1 ronde','spellFog',['buff'],'spell-vardavar-water',0.46,
    'Di hari Vardavar semua orang basah. Yang marah pun ikut tertawa.'],
  ['anahit','Anahit','Ibu Emas','Armenian','Epic','Unit',6,4,7,3.2,
    'Air kehidupan: unit segaris +1 HP, sembuhkan kristal 2','anahitGolden',['heal','buff'],'anahit-golden-mother',0.34,
    'Raja-raja datang padanya sebelum perang. Yang sakit datang sesudahnya.'],
  ['arca-emas-anahit','Arca Emas Anahit','Emas Erez','Armenian','Epic','Artefact',4,0,0,8.5,
    'Awal giliranmu: sembuhkan kristal terlemah 1','artAnahit',['heal','buff'],'artefact-golden-statue',0.40,
    'Emasnya pernah dijarah prajurit Roma. Kemuliaannya tidak ikut terbawa.'],
  ['vahagn','Vahagn','Penuai Naga','Armenian','Legendary','Unit',8,7,6,4.2,
    'Vishapakagh: 3 damage ke satu jalur','vahagnReap',['poison'],'vahagn-fire-reed',0.36,
    'Rambutnya api, matanya matahari. Naga-naga tahu namanya: Vishapakagh.'],
  ['aramazd','Aramazd','Pencipta Langit dan Bumi','Armenian','Legendary','Unit',8,6,8,4.4,
    'Titah pencipta: semua unitmu +1 ATK','aramazdCreate',['buff'],'aramazd-creator',0.34,
    'Bapak segala dewa. Langit dan bumi adalah kalimat pertamanya.']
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

// 2D art briefs matching the researched canonical forms. Raw panel only:
// no baked text/letters, no frame, subject mid-frame at artFocus.y.
var ART_SPECS = {
  'aralez': { subject: 'one winged dog-spirit, big shaggy gampr-like highland sheepdog, pale gold-white coat, feathered wings raised, head lowered as if to lick a fallen hero\'s wound (hero only a cloaked silhouette at frame edge)',
    setting: 'dawn slope of Mount Ararat, snow cone behind, apricot sky', palette: ['#f2e4c8', '#d9a05b', '#7a8aa0'],
    doNot: 'no demon horns, no three heads (not Cerberus), no gore' },
  'vishap-muda': { subject: 'young winged water serpent, long sinuous body, fish fins + gill slits echoing vishapakar fish-stelae, two membranous wings, catfish-like whiskers, coiled above a crater lake',
    setting: 'highland crater lake, basalt shore, storm light, whirlwind column of spray', palette: ['#2e5a66', '#7fc4c8', '#3a3f4a'],
    doNot: 'no European dragon legs/horns, no fire breath (it is water/storm), not a stone statue' },
  'astghik': { subject: 'radiant young goddess, dark hair with a single small bright star (Venus) above her brow, rose garland, white dove on her wrist, rose-red and cream robes, water droplets in the air',
    setting: 'Ashtishat temple terrace at dusk, first star visible', palette: ['#c86a7a', '#f2e0d0', '#5a4a7a'],
    doNot: 'no Aphrodite seashell cliché, no sexualised pose, star stays small ("little star")' },
  'vardavar': { subject: 'festival water arc thrown from clay jugs, rose petals and a dove inside the spray, laughing silhouettes at frame edges, summer sun',
    setting: 'village square, stone fountain, Mount Ararat far behind', palette: ['#7fc4e8', '#e88aa0', '#f2d8a0'],
    doNot: 'no modern clothes/buckets, no text banners; joy, not a destructive wave' },
  'anahit': { subject: 'dignified mother goddess, golden hair, gold circlet and armlets, deep teal-and-gold robes, one hand pouring water from a jug, wheat/fertility sheaf in the other, calm frontal gaze',
    setting: 'Erez temple steps, river light, pilgrims small below', palette: ['#d9a83f', '#1e5a5e', '#f2e4c8'],
    doNot: 'not Artemis with bow as main read (that is Greek identification only), no sexualisation' },
  'arca-emas-anahit': { subject: 'solid-gold cult statue of a seated goddess on a basalt plinth, gold surface catching torchlight, offering bowls and wheat at its base, temple columns behind',
    setting: 'dark temple interior, single shaft of light on the gold', palette: ['#e8b84a', '#4a3a26', '#2e2a30'],
    doNot: 'statue must read as an object/artefact, not a living woman; no melted/broken gold' },
  'vahagn': { subject: 'red-haired young warrior youth bursting from flame atop a tall red reed in a purple sea, hair of fire, beard of flame, eyes like small suns, bronze spear, vishap serpent recoiling below',
    setting: 'purple sea at dawn, smoke + flame spiralling up the reed stalk', palette: ['#e85e2e', '#7a3a6a', '#f2b33d'],
    doNot: 'youth, not an old bearded Zeus; beard is flame, not grey hair; no Hercules lion skin' },
  'aramazd': { subject: 'majestic elder creator god, white-gold beard, radiant white glory, one hand raised in decree, other holding a small sphere of heaven-and-earth, deep crimson and gold robes',
    setting: 'Ani temple height above royal tombs, dawn breaking over highlands', palette: ['#f2ead8', '#a63d40', '#d9a83f'],
    doNot: 'no lightning bolt in hand (that is Zeus), no Ahura Mazda winged-disc copy as sole read' }
};

// Cross-mythology fusion recipes into the existing fusion pool.
var FUSIONS = [
  { id: 'griffin-badai', recipe: ['aralez', 'pegasus'], minCombinedCost: 5, energyCost: 1,
    note: 'Armenian x Olympus: winged dog-spirit + winged horse' },
  { id: 'naga-aether', recipe: ['vishap-muda', 'scylla'], minCombinedCost: 7, energyCost: 1,
    note: 'Armenian x Sea: winged water serpent + terror of the strait' }
];

// Arena theme spec. Palette fields match arenas.js ARENAS entries exactly
// (sky/fog/hemi/sun/fill/stone/marble/rock/trim/trimEmissive/rune/heart/
// heartEmissive/flame/flameLight/clouds/cloudOpacity/ambient/pillarH/lintel)
// so the coordinator can drop them into that table; props/pillars say what
// to build on the existing rim/plinth system (pillars on the rim following
// the lanes, plinths sunk into the floor, never in a lane or in front of a
// crystal — same seating rules as arenas.js header).
var ARENAS = {
  garni: {
    id: 'garni', name: 'Kuil Garni di Atas Jurang Azat', unlock: 'Menang melawan kubu Armenia',
    sky: { low: [0.62, 0.38, 0.30], mid: [0.94, 0.62, 0.42], top: [0.55, 0.62, 0.82],
           sunDir: [-0.5, 0.32, -0.8], sunCol: [1.0, 0.78, 0.52] },
    fog: { color: 0x9a7a68, near: 44, far: 135 },
    hemi: [0xffe4c8, 0x4a3a34, 1.05],
    sun: [0xffd9a8, 3.0, -22, 24, -25], fill: [0xa8c4e8, 0.45],
    stone: { h: 24, s: 10, l: 38 }, marble: '#5c5450', rock: { h: 20, s: 12, l: 28 },
    trim: 0xd9a83f, trimEmissive: 0x5a3805, rune: '255,196,130',
    heart: 0xffb45e, heartEmissive: 0xd87a1e, flame: 0xff9a3c, flameLight: 0xffb45e,
    clouds: 0xf8e0d0, cloudOpacity: 0.4, ambient: 'wisps', pillarH: 1.1, lintel: true,
    props: ['grey-basalt Ionic colonnade (24-column Garni silhouette) on podium behind opponent crystals',
            'snow-capped Mount Ararat cone far beyond the rim, apricot dusk sky',
            'two vishapakar dragon-stones (fish-shaped + hide-shaped basalt stelae) flanking the rim by a spring channel',
            'red reed cluster with flame braziers at plinths (Vahagn birth reed), rose garlands on lintel'],
    pillars: 'dark grey basalt, gold trim, reed-flame braziers; lintel frames Ararat, never a lane'
  }
};
var ARENA_LIST = ['garni'].map(function (id) {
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
  if (CARDS.length !== 8) problems.push('roster must be 8, got ' + CARDS.length);
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (k) {
    if (counts.rarity[k] !== 2) problems.push(k + ' must be 2, got ' + counts.rarity[k]);
  });
  if (counts.type.Unit !== 6 || counts.type.Spell !== 1 || counts.type.Artefact !== 1)
    problems.push('type split must be Unit 6 / Spell 1 / Artefact 1');
  return problems;
}

// ---- 3D model specs: archetype + colours + accessories per card,
// matching ART_SPECS so the emerged form matches the painted panel.
var MODEL_SPECS = {
  'aralez':          { archetype: 'winged-dog', fur: 0xe8d8b8, belly: 0xf6eedd, wing: 0xf2e4c8, bulk: 0.95, accessories: ['wings', 'floppyEars', 'tailWag'] },
  'vishap-muda':     { archetype: 'winged-serpent', scales: 0x2e5a66, belly: 0x9fd4d4, wing: 0x4a8a96, bulk: 0.95, accessories: ['fins', 'whiskers', 'spray'] },
  'astghik':         { archetype: 'humanoid', skin: 0xf0d0b0, garment: 0xc86a7a, hair: 0x2a1e22, female: true, accessories: ['starBrow', 'roseGarland', 'dove', 'droplets'] },
  'vardavar':        { archetype: 'spell-vardavar', water: 0x7fc4e8, petal: 0xe88aa0, clay: 0xa8764e },
  'anahit':          { archetype: 'humanoid', skin: 0xe8c09a, garment: 0x1e5a5e, hair: 0xd9a83f, female: true, accessories: ['goldCirclet', 'waterJug', 'wheatSheaf', 'goldArmlets'] },
  'arca-emas-anahit':{ archetype: 'artefact-golden-statue', gold: 0xe8b84a, basalt: 0x3a3632 },
  'vahagn':          { archetype: 'humanoid', skin: 0xe8aa78, garment: 0x8a3a2e, hair: 0xe85e2e, bulk: 1.05, accessories: ['fireHair', 'flameBeard', 'sunEyes', 'spear', 'reedBase'] },
  'aramazd':         { archetype: 'humanoid', skin: 0xd8b090, garment: 0xa63d40, hair: 0xf2ead8, bulk: 1.15, accessories: ['whiteBeard', 'gloryHalo', 'worldSphere', 'goldTrim'] }
};

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, lathe robes, tube coils, layered feather wings; no boxes
// anywhere). THREE is passed in.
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
  var DARK = mat(0x241e1a, { rough: 0.8 });

  function wings(p, color, scale, y) { // layered flattened-ellipsoid feathers
    var out = [];
    [-1, 1].forEach(function (s) {
      var w = grp(p, s * 0.16, y != null ? y : 1.28, -0.14);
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

  function humanoid() {
    var skin = mat(spec.skin, { rough: 0.55 });
    var cloth = mat(spec.garment, { rough: 0.8 });
    var hairM = mat(spec.hair, { rough: 0.85 });
    var bulk = spec.bulk || 1, g = grp(root, 0, 0, 0);
    // lathe robe / tunic skirt, torso, head — no boxes
    lathe(g, [[0.42, 0], [0.38, 0.35], [0.26, 0.8], [0.24, 1.05]],
          cloth, 0, 0.02, 0, bulk);
    ell(g, cloth, 0, 1.22, 0, 0.30 * bulk, 0.34, 0.24 * bulk);
    ell(g, GOLD, 0, 1.02, 0.02, 0.27 * bulk, 0.07, 0.22 * bulk); // belt
    var head = grp(g, 0, 1.72, 0); parts.head = head;
    ell(head, skin, 0, 0, 0, 0.21, 0.25, 0.22);
    ell(head, skin, 0, -0.06, 0.19, 0.07, 0.09, 0.07); // nose
    [-1, 1].forEach(function (s) {
      var eyeM = id === 'vahagn'
        ? mat(0xffc83c, { emissive: 0xff9a1e, ei: 1.6 }) : DARK;
      ell(head, eyeM, s * 0.08, 0.03, 0.20, 0.032, 0.032, 0.02);
    });
    if (spec.female) { // long hair mass + fall
      ell(head, hairM, 0, 0.10, -0.08, 0.24, 0.27, 0.20);
      ell(g, hairM, 0, 1.28, -0.22, 0.20, 0.42, 0.10);
    } else if (id !== 'vahagn') {
      ell(head, hairM, 0, 0.14, -0.05, 0.22, 0.16, 0.20);
    }
    // arms: shoulder->elbow->hand, raised decree pose for Aramazd
    var raise = id === 'aramazd';
    [-1, 1].forEach(function (s) {
      var handY = raise && s > 0 ? 1.95 : 0.92;
      var handX = s * (raise && s > 0 ? 0.52 : 0.46);
      seg(g, s * 0.28 * bulk, 1.42, 0, s * 0.44 * bulk, 1.14, 0.06, 0.085, cloth);
      seg(g, s * 0.44 * bulk, 1.14, 0.06, handX, handY, 0.14, 0.07, skin);
      ell(g, skin, handX, handY, 0.14, 0.075, 0.09, 0.075);
    });
    bob(g, 0.03, 1.4, 0); sway(g, 'y', 0.06, 0.7, 0);

    if (id === 'astghik') {
      var star = ell(head, mat(0xfff2c8, { emissive: 0xffd98a, ei: 1.8 }),
                     0, 0.42, 0.10, 0.055, 0.055, 0.055);
      parts.star = star; bob(star, 0.03, 2.2, 1);
      for (var i = 0; i < 9; i++) { // rose garland across chest
        var a = (i / 8 - 0.5) * 1.5;
        ell(g, mat(i % 2 ? 0xe88aa0 : 0xc84a62, { rough: 0.7 }),
            Math.sin(a) * 0.30, 1.38 - Math.cos(a) * 0.16, 0.24, 0.05, 0.05, 0.05);
      }
      var dove = grp(g, -0.46, 1.02, 0.16); parts.dove = dove; // on left wrist
      var white = mat(0xf6f2ea, { rough: 0.9 });
      ell(dove, white, 0, 0, 0, 0.11, 0.09, 0.15);
      ell(dove, white, 0, 0.09, 0.12, 0.06, 0.06, 0.06);
      mesh(dove, CONE, mat(0xe8a83c), 0, 0.08, 0.20, 0.025, 0.07, 0.025, Math.PI / 2);
      ell(dove, white, 0, 0.03, -0.17, 0.09, 0.03, 0.10, -0.4);
      sway(dove, 'z', 0.12, 2.4, 0);
      particles(g, 36, 0xbfe4f8, 0.035, 0.55, 1.6, 0.3); // Vardavar droplets
    }
    if (id === 'anahit') {
      mesh(head, TOR, GOLD, 0, 0.17, 0, 0.21, 0.21, 0.21, Math.PI / 2.4);
      [-1, 1].forEach(function (s) { // gold armlets
        mesh(g, TOR, GOLD, s * 0.44 * bulk, 1.16, 0.06, 0.095, 0.095, 0.095, 0.5, 0, s * 0.5);
      });
      var jug = grp(g, 0.50, 0.86, 0.18); parts.jug = jug; // pouring jug, right hand
      lathe(jug, [[0.02, -0.16], [0.13, -0.08], [0.15, 0.06], [0.06, 0.16], [0.09, 0.20]],
            mat(0x8a6a4a, { rough: 0.5, metal: 0.3 }), 0, 0, 0, 1);
      tube(g, [[0.56, 0.80, 0.20], [0.62, 0.52, 0.24], [0.58, 0.18, 0.20]],
           0.028, mat(0x7fc4e8, { opacity: 0.75, emissive: 0x2a6a9a, ei: 0.5 }));
      var sheaf = grp(g, -0.48, 1.0, 0.14); // wheat sheaf, left hand
      for (var j = 0; j < 7; j++) {
        var t = (j / 6 - 0.5);
        seg(sheaf, 0, -0.18, 0, t * 0.22, 0.30, 0, 0.016, mat(0xd9b45e));
        ell(sheaf, mat(0xe8c86a), t * 0.24, 0.36, 0, 0.045, 0.10, 0.045, 0, 0, -t * 0.6);
      }
      particles(g, 30, 0xffd98a, 0.04, 0.6, 1.8, 0.2);
    }
    if (id === 'vahagn') {
      // hair of fire + beard of flame: layered emissive cones, animated
      var flames = grp(head, 0, 0.10, -0.04); parts.fireHair = flames;
      for (var k = 0; k < 11; k++) {
        var fa = (k / 10 - 0.5) * 2.2;
        var fm = mat(k % 2 ? 0xe85e2e : 0xf2a83c,
                     { emissive: k % 2 ? 0xc83a12 : 0xe87a1e, ei: 1.1, opacity: 0.92 });
        mesh(flames, CONE, fm, Math.sin(fa) * 0.20, 0.26 - Math.abs(fa) * 0.05,
             -Math.cos(fa) * 0.08, 0.09, 0.42, 0.09, -0.25, 0, -fa * 0.55);
      }
      for (var b = 0; b < 5; b++) {
        var ba = (b / 4 - 0.5) * 1.1;
        mesh(head, CONE, mat(0xf2782e, { emissive: 0xd85a12, ei: 1.0, opacity: 0.92 }),
             Math.sin(ba) * 0.13, -0.30, 0.13, 0.06, 0.30, 0.06, Math.PI, 0, ba * 0.4);
      }
      sway(flames, 'z', 0.08, 3.1, 0);
      seg(g, 0.52, 0.25, 0.16, 0.58, 2.05, 0.16, 0.028, mat(0x6a4a2e)); // spear shaft
      mesh(g, CONE, mat(0xb8c2cc, { metal: 0.85, rough: 0.3 }),
           0.585, 2.18, 0.16, 0.055, 0.26, 0.055);
      // red reed base in purple sea disc
      ell(root, mat(0x5a3466, { rough: 0.35 }), 0, 0.03, 0, 0.62, 0.06, 0.62);
      [-0.34, 0.36].forEach(function (x, idx) {
        seg(root, x, 0, -0.18, x * 1.1, 0.95, -0.22, 0.035, mat(0x7a8a4a));
        ell(root, mat(0xa63d40), x * 1.1, 1.05, -0.22, 0.06, 0.16, 0.06);
        if (idx === 0) particles(root, 26, 0xff9a4a, 0.045, 0.4, 1.4, 0.5);
      });
    }
    if (id === 'aramazd') {
      var beard = grp(head, 0, -0.10, 0.10); parts.beard = beard;
      for (var w = 0; w < 7; w++) {
        var wa = (w / 6 - 0.5) * 1.2;
        ell(beard, hairM, Math.sin(wa) * 0.15, -0.22 - (1 - Math.abs(wa)) * 0.10,
            0.06, 0.07, 0.24, 0.07, 0.15, 0, -wa * 0.35);
      }
      var halo = mesh(head, TOR, mat(0xfff2d8, { emissive: 0xffd98a, ei: 1.2, opacity: 0.9 }),
                      0, 0.16, -0.16, 0.34, 0.34, 0.34);
      parts.halo = halo; sway(halo, 'y', 0.15, 0.9, 0);
      var sphere = grp(g, -0.50, 1.02, 0.18); parts.worldSphere = sphere;
      ell(sphere, mat(0x3a6a9a, { rough: 0.35 }), 0, 0, 0, 0.16, 0.16, 0.16);
      ell(sphere, mat(0x6aa86a, { rough: 0.7 }), 0.05, 0.07, 0.12, 0.09, 0.06, 0.05);
      mesh(sphere, TOR, GOLD, 0, 0, 0, 0.19, 0.19, 0.19, Math.PI / 2.6, 0.4);
      bob(sphere, 0.035, 1.6, 0.5);
      particles(g, 34, 0xffe4b0, 0.04, 0.7, 2.0, 0.3);
    }
    return 2.05;
  }

  function wingedDog() {
    var fur = mat(spec.fur, { rough: 0.95 }), belly = mat(spec.belly, { rough: 0.95 });
    var g = grp(root, 0, 0.62, 0); parts.body = g;
    ell(g, fur, 0, 0, 0, 0.34, 0.32, 0.52);               // shaggy torso
    ell(g, belly, 0, -0.12, 0.08, 0.28, 0.24, 0.42);
    var head = grp(g, 0, 0.30, 0.52); parts.head = head;
    ell(head, fur, 0, 0, 0, 0.24, 0.23, 0.24);
    ell(head, belly, 0, -0.08, 0.20, 0.13, 0.11, 0.16);   // muzzle, lowered to lick
    ell(head, DARK, 0, -0.04, 0.35, 0.05, 0.04, 0.04);    // nose
    ell(head, mat(0xe88a9a), 0, -0.17, 0.30, 0.05, 0.025, 0.11, 0.5); // tongue
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.10, 0.07, 0.19, 0.035, 0.04, 0.025);
      ell(head, fur, s * 0.20, -0.06, -0.02, 0.09, 0.20, 0.05, 0, 0, s * 0.35); // floppy ear
      seg(g, s * 0.20, -0.22, 0.32, s * 0.22, -0.62, 0.36, 0.09, fur);  // front legs
      seg(g, s * 0.22, -0.22, -0.34, s * 0.24, -0.62, -0.38, 0.10, fur); // hind legs
      ell(g, belly, s * 0.22, -0.64, 0.40, 0.10, 0.06, 0.14);
      ell(g, belly, s * 0.24, -0.64, -0.34, 0.10, 0.06, 0.14);
    });
    var tail = tube(g, [[0, 0.14, -0.50], [0.08, 0.38, -0.72], [0.02, 0.58, -0.66]], 0.07, fur);
    parts.tail = tail; sway(tail, 'y', 0.18, 3.4, 0);
    wings(g, spec.wing, 0.85, 0.28);
    bob(g, 0.05, 1.8, 0);
    particles(root, 24, 0xffe4b0, 0.035, 0.55, 1.2, 0.25); // healing motes
    return 1.55;
  }

  function wingedSerpent() {
    var scales = mat(spec.scales, { rough: 0.45 }), belly = mat(spec.belly, { rough: 0.6 });
    var g = grp(root, 0, 0.10, 0); parts.body = g;
    // coiled tube body rising to a raised head (water serpent, not legged dragon)
    tube(g, [[-0.45, 0.12, -0.30], [0.42, 0.10, -0.42], [0.48, 0.16, 0.28],
             [-0.30, 0.22, 0.42], [-0.38, 0.55, -0.05], [0.05, 0.95, 0.05],
             [0.02, 1.35, 0.22]], 0.17, scales);
    tube(g, [[-0.30, 0.30, 0.40], [-0.30, 0.62, 0.02], [0.10, 1.0, 0.14], [0.06, 1.32, 0.30]],
         0.11, belly);
    var head = grp(g, 0.02, 1.48, 0.28); parts.head = head;
    ell(head, scales, 0, 0, 0, 0.20, 0.18, 0.30);
    ell(head, belly, 0, -0.10, 0.16, 0.15, 0.09, 0.22);   // jaw
    [-1, 1].forEach(function (s) {
      ell(head, mat(0xffc83c, { emissive: 0xcc8a1e, ei: 0.9 }), s * 0.12, 0.07, 0.16, 0.04, 0.045, 0.03);
      // catfish whiskers echoing vishapakar fish stelae
      tube(head, [[s * 0.14, -0.06, 0.26], [s * 0.34, -0.12, 0.34], [s * 0.44, -0.02, 0.22]], 0.018, belly);
      // gill fin
      ell(head, mat(spec.wing, { opacity: 0.85, side: true }), s * 0.24, -0.02, -0.08,
          0.16, 0.22, 0.03, 0, s * 0.5, s * 0.4);
      mesh(head, CONE, mat(0xf2ead8), s * 0.08, -0.16, 0.30, 0.03, 0.11, 0.03, Math.PI); // fang
    });
    wings(g, spec.wing, 0.95, 1.05);
    ell(root, mat(0x2e6a7a, { rough: 0.3, opacity: 0.9 }), 0, 0.04, 0, 0.66, 0.07, 0.66); // lake disc
    sway(g, 'y', 0.10, 1.1, 0); bob(head, 0.05, 1.7, 0);
    particles(root, 30, 0x9fd4e8, 0.04, 0.6, 1.5, 0.2); // spray
    return 1.75;
  }

  function spellVardavar() {
    var g = grp(root, 0, 0, 0);
    var water = mat(spec.water, { opacity: 0.72, rough: 0.2, emissive: 0x2a6a9a, ei: 0.45 });
    // thrown water arcs from two clay jugs
    [-1, 1].forEach(function (s) {
      var jug = grp(g, s * 0.52, 0.28, 0);
      lathe(jug, [[0.03, -0.24], [0.19, -0.10], [0.21, 0.10], [0.09, 0.24], [0.13, 0.30]],
            mat(spec.clay, { rough: 0.75 }), 0, 0, 0, 1);
      jug.rotation.z = -s * 0.7;
      tube(g, [[s * 0.42, 0.52, 0], [s * 0.22, 1.15, 0.05], [0, 1.42, 0.08]], 0.055, water);
      tube(g, [[s * 0.42, 0.48, 0.10], [s * 0.16, 1.02, 0.16], [-s * 0.06, 1.28, 0.14]], 0.035, water);
    });
    ell(g, water, 0, 1.46, 0.08, 0.30, 0.20, 0.26); // splash crown
    for (var i = 0; i < 10; i++) { // rose petals in the spray
      var a = i * 2.39996;
      ell(g, mat(i % 2 ? spec.petal : 0xc84a62, { rough: 0.7 }),
          Math.cos(a) * 0.34, 1.05 + (i % 4) * 0.16, Math.sin(a) * 0.26,
          0.055, 0.025, 0.075, a, a * 0.7, 0);
    }
    var dove = grp(g, 0, 1.78, 0.10); parts.dove = dove;
    var white = mat(0xf6f2ea, { rough: 0.9 });
    ell(dove, white, 0, 0, 0, 0.12, 0.09, 0.16);
    ell(dove, white, 0, 0.09, 0.13, 0.06, 0.06, 0.06);
    [-1, 1].forEach(function (s) {
      ell(dove, white, s * 0.22, 0.10, -0.02, 0.22, 0.035, 0.11, 0, s * 0.3, s * 0.55);
    });
    bob(dove, 0.06, 2.0, 0); sway(g, 'y', 0.08, 0.9, 0);
    particles(g, 44, 0xbfe4f8, 0.04, 0.65, 1.7, 0.3);
    return 1.95;
  }

  function goldenStatue() {
    var gold = mat(spec.gold, { metal: 0.9, rough: 0.28 });
    var basalt = mat(spec.basalt, { rough: 0.85 });
    var g = grp(root, 0, 0, 0);
    lathe(g, [[0.55, 0], [0.50, 0.14], [0.38, 0.30], [0.40, 0.42]], basalt, 0, 0, 0, 1); // plinth
    var s = grp(g, 0, 0.42, 0); parts.statue = s; // seated goddess, all gold
    lathe(s, [[0.40, 0], [0.36, 0.30], [0.24, 0.62], [0.22, 0.82]], gold, 0, 0, 0, 1);
    ell(s, gold, 0, 0.95, 0, 0.27, 0.30, 0.22);
    ell(s, gold, 0, 1.42, 0, 0.20, 0.24, 0.21);           // head
    ell(s, gold, 0, 1.50, -0.07, 0.23, 0.26, 0.19);       // hair mass
    mesh(s, TOR, gold, 0, 1.58, 0, 0.20, 0.20, 0.20, Math.PI / 2.4); // circlet
    [-1, 1].forEach(function (sgn) {
      seg(s, sgn * 0.25, 1.14, 0, sgn * 0.40, 0.86, 0.08, 0.075, gold);
      seg(s, sgn * 0.40, 0.86, 0.08, sgn * 0.34, 0.62, 0.20, 0.065, gold);
      ell(s, gold, sgn * 0.34, 0.60, 0.20, 0.07, 0.08, 0.07);
    });
    // offering bowls + wheat at the base
    [-0.42, 0.42].forEach(function (x) {
      lathe(g, [[0.03, 0], [0.16, 0.05], [0.19, 0.13]], gold, x, 0.30, 0.34, 1);
      ell(g, mat(0xe8c86a), x, 0.45, 0.34, 0.13, 0.06, 0.13);
    });
    particles(g, 28, 0xffd98a, 0.04, 0.6, 1.9, 0.4);
    sway(s, 'y', 0.05, 0.6, 0);
    return 2.0;
  }

  var height;
  switch (spec.archetype) {
    case 'winged-dog': height = wingedDog(); break;
    case 'winged-serpent': height = wingedSerpent(); break;
    case 'spell-vardavar': height = spellVardavar(); break;
    case 'artefact-golden-statue': height = goldenStatue(); break;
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
  ART_SPECS: ART_SPECS,
  FUSIONS: FUSIONS, ARENAS: ARENAS, ARENA_LIST: ARENA_LIST,
  MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  registerModels: registerModels,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate
};
});
