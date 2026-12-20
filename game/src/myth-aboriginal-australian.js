// Aether Duel — expansion mythology: Aboriginal Australian (8 cards).
// Plain script like data.js/arenas.js/models.js and the other myth-*.js
// modules: attaches window.AD.MYTH_ABORIGINAL_AUSTRALIAN in the browser,
// module.exports under Node. Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js, plus
//              `attribution`: the specific peoples/region each figure is
//              publicly associated with — there is no single "Aboriginal
//              mythology", and the UI/docs must never present one).
//              Art: assets/art/<slug>.jpg, assets/cards/<slug>.jpg.
//   FACTIONS-> merge into data.js FACTIONS (hero power included).
//   VOICES  -> merge into audio.js VOICES map ({f,t} shape). Nature-sound
//              timbres only: no imitated language, accent, song, or
//              ceremonial instrument.
//   ARENAS  -> palette fields match arenas.js ARENAS entries; props/pillars
//              notes for the builder. Generic billabong/escarpment country:
//              NOT a named sacred site, no rock-art reproduction, no
//              Uluru silhouette, no dot-painting motif.
//   FUSIONS -> extra recipes into the existing fusion pool (no new cards).
//   buildModel(slug, THREE) -> living procedural 3D model matching the 2D
//              art spec (ART_SPECS), models.js contract: THREE.Group base
//              at y=0, faces +Z, userData.idle(t), parts, meta.
//
// CULTURAL LIMITS (binding design constraints, see
// docs/myth-aboriginal-australian.md): only widely published public
// material is used. No restricted/secret Dreaming content, no ceremony,
// no sacred objects (e.g. tjurunga), no Wandjina, no Seven Sisters
// songline detail, no Baiame (name historically restricted in some
// accounts), no copied clan designs, rarrk, or dot-painting imitation,
// no sacred-site depiction. Figures are guardians/creators, never evil
// monsters or caricatures. This is a design draft, NOT cultural
// authorisation: consultation with the relevant Traditional Owner groups
// and Indigenous Cultural & Intellectual Property (ICIP) clearance are
// required before any public/commercial release (CONSULTATION_REQUIRED).
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes).
// Roster: 8 = Common 2, Rare 2, Epic 2, Legendary 2; 6 Units + 1 Spell
// + 1 Artefact. Rarity is deck frequency, not lore rank or importance.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_ABORIGINAL_AUSTRALIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var CONSULTATION_REQUIRED_BEFORE_RELEASE = true;
var CULTURAL_LIMITS = [
  'Public, widely published material only; no restricted/secret Dreaming content.',
  'No ceremony, sacred objects, sacred sites, rock-art copies, clan designs, rarrk or dot-painting imitation.',
  'Each figure attributed to its specific peoples/region; never one generic Aboriginal mythology.',
  'Creators/guardians depicted with dignity, never as evil monsters or caricatures.',
  'No imitated language, accent, song or ceremonial instrument in voice/audio.',
  'Consultation + ICIP clearance with relevant Traditional Owner groups required before release.'
];

var FACTIONS = {
  AboriginalAustralian: { name: 'Australia Aboriginal', god: 'Bunjil', color: '#c86a3c',
    hero: { name: 'Jaga Air Hidup', cost: 2,
      desc: 'Sembuhkan kristalmu terlemah 2 dan unitmu terlemah +1 HP. Tanpa unit: sembuhkan kristal 3.' } }
};

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) + timbre note.
// Nature sounds only (eagle cry, water, rain, frog, crow) — deliberately
// no human-language imitation.
var VOICES = {
  'bunjil':          { f: 392, t: 'sine',     timbre: 'distant wedge-tailed eagle cry, airy and high' },
  'rainbow-serpent': { f: 73,  t: 'sine',     timbre: 'deep water resonance, slow swell, no voice' },
  'waa':             { f: 311, t: 'triangle', timbre: 'soft crow caw, short and dry' },
  'bunyip':          { f: 65,  t: 'sine',     timbre: 'low billabong boom through reeds' },
  'tiddalik':        { f: 98,  t: 'triangle', timbre: 'round frog croak, comic but warm' },
  'mimih':           { f: 523, t: 'sine',     timbre: 'thin wind through a rock crack' },
  AboriginalAustralian: { f: 147, t: 'triangle', timbre: 'rain on water, eucalypt wind' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour,attribution]
// fx: reuses existing engine keys where behaviour matches; new keys
// (tiddalikRelease, spellSeasonalRain, artWoomera, waaFire, bunjilWings,
// rainbowSerpent) are flagged in docs with nearest existing fallback.
var RAW = [
  ['mimih','Mimih','Penghuni Celah Batu','AboriginalAustralian','Common','Unit',2,2,3,0.8,
    'Arus: pindah jalur sekali','moveOnce',['move'],'mimih-thin-spirit',0.40,
    'Setipis angin di celah batu, ia lewat tanpa suara.',
    'Bininj/Kuninjku peoples, western Arnhem Land (public accounts)'],
  ['tiddalik','Tiddalik','Katak Penelan Air','AboriginalAustralian','Common','Unit',2,1,4,0.6,
    'Saat mati: sembuhkan kristal 2','tiddalikRelease',['heal'],'tiddalik-frog',0.48,
    'Ia menelan semua air, lalu tawa mengembalikannya ke sungai.',
    'Gunaikurnai people, Gippsland, Victoria (widely published retellings)'],
  ['bunyip','Bunyip','Penjaga Billabong','AboriginalAustralian','Rare','Unit',4,4,5,1.2,
    'Pusaran: tarik musuh ke jalurnya','pull',['pull'],'bunyip-billabong',0.46,
    'Air gelap itu bukan kosong. Ada penjaganya.',
    'South-eastern Australia; name from Wemba-Wemba/Wergaia languages, forms vary by nation'],
  ['hujan-musiman','Hujan Musiman','Datangnya Musim Basah','AboriginalAustralian','Rare','Spell',3,0,0,6.6,
    'Sembuhkan kristal 3, unit segaris +1 HP','spellSeasonalRain',['heal','buff'],'spell-seasonal-rain',0.45,
    'Tanah retak mendengar hujan sebelum mata melihatnya.',
    'Natural seasonal rain (not a rainmaking rite)'],
  ['waa','Waa','Gagak Pelindung','AboriginalAustralian','Epic','Unit',5,5,4,2.2,
    'Terbang: lewati unit darat, bara api 1 damage','waaFire',['flying','poison'],'waa-crow',0.36,
    'Ia menjaga dari atas, dan api pertama adalah hadiahnya.',
    'Kulin nations, Victoria; ancestral crow and protector (Museums Victoria)'],
  ['woomera','Woomera','Tuas Pelempar Tombak','AboriginalAustralian','Epic','Artefact',4,0,0,8.5,
    'Unitmu +1 ATK','artWoomera',['buff'],'artefact-woomera',0.48,
    'Kayu sederhana, tuas cerdas: lengan jadi lebih panjang.',
    'Spear-thrower technology of many Aboriginal nations; names/designs vary — plain generic form only'],
  ['bunjil','Bunjil','Elang Pencipta','AboriginalAustralian','Legendary','Unit',8,6,7,4.4,
    'Sayap pencipta: unit segaris +1 ATK, tarik 1 kartu','bunjilWings',['flying','buff','draw'],'bunjil-eagle',0.34,
    'Dari sayapnya, negeri dan hukum untuk menjaganya bermula.',
    'Kulin nations, Victoria; ancestral wedge-tailed eagle, creator (Museums Victoria/Bunjilaka)'],
  ['rainbow-serpent','Rainbow Serpent','Penjaga Air Hidup','AboriginalAustralian','Legendary','Unit',8,5,8,4.6,
    'Air hidup: sembuhkan kristal 3, kunci unit musuh segaris 1 ronde','rainbowSerpent',['heal','root'],'rainbow-serpent',0.42,
    'Di lubang air terdalam, kehidupan dijaga dengan tenang.',
    'Many Aboriginal nations under many names/languages; generic English name only, no clan design']
];

var CARDS = RAW.map(function (r) {
  return { id: r[0], slug: r[0], name: r[1], epithet: r[2], faction: r[3],
    rarity: r[4], type: r[5], cost: r[6], atk: r[7], hp: r[8],
    effectValue: r[9], effect: r[10], fx: r[11], keywords: r[12],
    model: r[13], artFocus: { x: 0.5, y: r[14] }, flavour: r[15],
    attribution: r[16],
    art: 'assets/art/' + r[0] + '.jpg',
    cardArt: 'assets/cards/' + r[0] + '.jpg',
    legendaryArrival: r[4] === 'Legendary' };
});
var byId = {}; CARDS.forEach(function (c) { byId[c.id] = c; });

// 2D painted-art spec per card. Same anti-AI-slop rules as the base set:
// one clear subject, correct anatomy, one light source, restrained glow,
// no baked text. Cultural must-nots are part of the spec, not decoration.
var ART_SPECS = {
  'mimih': { pose: 'very tall, extremely thin spirit figure slipping sideways from a sandstone crack, holding a plain spear, calm expression',
    palette: 'sandstone ochre, eucalypt green-grey, dusk blue shadow',
    background: 'generic Arnhem-Land-style escarpment crack and spinifex, no rock art on the stone',
    must: 'elongated slender proportions (canonical), feature-light dignified face, plain earth tones',
    mustNot: 'no rarrk cross-hatching, no copied clan design, no caricatured features, no dot painting' },
  'tiddalik': { pose: 'giant round frog sitting heavy beside a dry cracked billabong, swollen water-filled belly, mouth just opening in a laugh, a thin stream escaping',
    palette: 'olive green, mud brown, clear water blue accent',
    background: 'Gippsland-style wetland edge, reeds, cracked mud, distant gum trees',
    must: 'correct frog anatomy (webbed toes, throat sac), comic warmth, water returning to the land',
    mustNot: 'no crown, no human clothes, no mocking grin, no text' },
  'bunyip': { pose: 'large dark seal-like water being half-submerged in a billabong at dusk, round head raised, small tusks, shaggy wet fur, flippers, reeds parting',
    palette: 'deep teal water, near-black brown fur, amber dusk rim light',
    background: 'Murray-Darling-style billabong, river red gums, mist',
    must: 'labelled in docs as a composite of varying published descriptions, guardian mood, mostly hidden by water',
    mustNot: 'no child-eating horror framing, no glowing red demon eyes, no single claimed canonical form' },
  'hujan-musiman': { pose: 'first seasonal rain sweeping over cracked earth toward a filling billabong, ripples, green shoots, eucalypt leaves in foreground',
    palette: 'storm grey-blue, wet ochre earth, fresh green',
    background: 'open generic country, distant escarpment, no people, no ceremony',
    must: 'natural weather event only, renewal mood',
    mustNot: 'no rainmaking ritual, no ritual objects, no sacred site' },
  'waa': { pose: 'large Australian crow/raven in flight, wings spread, blue-black sheen, strong beak, a small contained ember glow far below on the ground',
    palette: 'blue-black feathers, warm ember orange accent, pale sky',
    background: 'Kulin-country-style river plain and gum trees at dawn',
    must: 'correct crow anatomy, protector dignity, fire as gift not weapon',
    mustNot: 'no cartoon crow, no stolen-fire trickster mockery, no clan design on feathers' },
  'woomera': { pose: 'plain wooden spear-thrower lever with end peg and resin grip resting diagonally, a plain spear lying beside it on a stone surface',
    palette: 'warm hardwood, dark resin, soft daylight',
    background: 'neutral stone and dry grass, museum-object presentation',
    must: 'accurate lever form: flat blade, hook/peg at far end, handle with resin knob',
    mustNot: 'no incised sacred design, no copied decoration from a specific nation, no hands holding it' },
  'bunjil': { pose: 'majestic wedge-tailed eagle soaring with broad wings in shallow V, diagnostic wedge-shaped tail, feathered legs, looking over river country below',
    palette: 'dark brown plumage, golden head feathers, dawn gold sky',
    background: 'generic south-eastern river plain and ranges, no named sacred place',
    must: 'correct wedge-tailed eagle anatomy, creator/protector dignity, cinematic scale',
    mustNot: 'no human form, no crown/armour, no rock-art copy, no Bunjilaka sculpture copy' },
  'rainbow-serpent': { pose: 'immense serpent coiled calmly in a deep permanent waterhole, head raised, iridescent teal-green-gold sheen with restrained red-ochre banding, mist and a faint rainbow arc in spray',
    palette: 'deep teal, green, gold sheen, red ochre, clear water',
    background: 'generic waterhole with paperbarks and sandstone, no named sacred pool',
    must: 'guardian/creator calm, water and life association, immense but peaceful',
    mustNot: 'no evil-monster framing, no clan-specific name/design, no rainbow clown stripes, no sacred-site depiction' }
};

// Cross-mythology fusion recipes into the existing fusion pool.
var FUSIONS = [
  { id: 'griffin-badai',  recipe: ['waa', 'pegasus'],        minCombinedCost: 6, energyCost: 1, note: 'Aboriginal Australian x Olympus: protector crow + winged horse' },
  { id: 'leviathan-es',   recipe: ['bunyip', 'hippocampus'], minCombinedCost: 6, energyCost: 1, note: 'Aboriginal Australian x Sea: billabong guardian + sea horse' }
];

// Arena: generic billabong + sandstone escarpment at dusk. Palette fields
// match arenas.js ARENAS entries exactly. Pillars stay on the rim following
// the lanes, plinths sunk into the floor (arenas.js seating rules).
var ARENAS = {
  billabong: {
    id: 'billabong', name: 'Billabong Batu Pasir', unlock: 'Menang melawan kubu Australia Aboriginal',
    sky: { low: [0.42, 0.26, 0.22], mid: [0.85, 0.52, 0.34], top: [0.98, 0.78, 0.55],
           sunDir: [-0.5, 0.32, -0.8], sunCol: [1.0, 0.72, 0.45] },
    fog: { color: 0x8a5a42, near: 44, far: 135 },
    hemi: [0xffe0c0, 0x4a3826, 1.05],
    sun: [0xffc890, 3.0, -22, 24, -26], fill: [0x7fb8a8, 0.45],
    stone: { h: 24, s: 32, l: 44 }, marble: '#7a5a44', rock: { h: 22, s: 30, l: 32 },
    trim: 0xc86a3c, trimEmissive: 0x4a2008, rune: '255,190,140',
    heart: 0x6fd8c8, heartEmissive: 0x1e8a7a, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xf8dcc8, cloudOpacity: 0.4, ambient: 'wisps', pillarH: 1.05, lintel: true,
    props: ['still billabong water disc beyond opponent rim with ripple rings',
            'river red gum silhouettes with pale trunks on rim rocks',
            'plain sandstone escarpment slabs (no rock art, no named site)',
            'reed clusters at floor edge, distant soft rainbow arc in mist'],
    pillars: 'plain sandstone, ochre trim, warm brazier flames; no carved designs, no dot motifs'
  }
};
var ARENA_LIST = ['billabong'].map(function (id) {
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
  var problems = [], seen = {}, counts = { Common: 0, Rare: 0, Epic: 0, Legendary: 0, Unit: 0, Spell: 0, Artefact: 0 };
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    if (!c.attribution) problems.push(c.id + ' missing attribution');
    counts[c.rarity]++; counts[c.type]++;
  });
  if (CARDS.length !== 8) problems.push('roster not 8');
  if (counts.Common !== 2 || counts.Rare !== 2 || counts.Epic !== 2 || counts.Legendary !== 2)
    problems.push('rarity split wrong ' + JSON.stringify(counts));
  if (counts.Spell !== 1 || counts.Artefact !== 1 || counts.Unit !== 6)
    problems.push('type split wrong ' + JSON.stringify(counts));
  return problems;
}

// ---- 3D model specs: archetype + colours + accessories per card.
// Colours match ART_SPECS palettes so the emerged form matches the art.
var MODEL_SPECS = {
  'mimih':           { archetype: 'mimih', skin: 0x8a6248, garment: 0x6a5238, hair: 0x241a12, bulk: 0.55, accessories: ['spear', 'rockCrack'] },
  'tiddalik':        { archetype: 'frog', skin: 0x6a7a3c, belly: 0xc8c898, water: 0x4aa8c8 },
  'bunyip':          { archetype: 'bunyip', fur: 0x2e2a26, belly: 0x4a443c, water: 0x1e4a52 },
  'hujan-musiman':   { archetype: 'spell-rain', cloud: 0x5a6a7a, rain: 0x9fd4e8, water: 0x3a7a8a },
  'waa':             { archetype: 'bird', feather: 0x1c2230, sheen: 0x2e4a7a, beak: 0x2a2a2e, kind: 'crow' },
  'woomera':         { archetype: 'artefact-woomera', wood: 0x9a6a42, resin: 0x3a2818, spear: 0xb89868 },
  'bunjil':          { archetype: 'bird', feather: 0x4a3420, sheen: 0x8a6a3c, beak: 0xd8c8a8, kind: 'eagle' },
  'rainbow-serpent': { archetype: 'serpent', scales: 0x1e6a62, belly: 0xd8c898, accent: 0xb85a32, water: 0x1e5a6a }
};

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, tube tails/coils, layered feather wings; no boxes).
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) return null;
  var anim = [], parts = {};
  var root = new THREE.Group(); root.name = 'myth-' + id;
  function mat(color, o) {
    o = o || {};
    var p = { color: color, roughness: o.rough != null ? o.rough : 0.7,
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
  var DARK = mat(0x241e1a, { rough: 0.85 });
  function waterDisc(p, color, r) {
    var d = mesh(p, new THREE.CylinderGeometry(r, r * 1.05, 0.07, 28),
      mat(color, { rough: 0.25, opacity: 0.92 }), 0, 0.035, 0);
    [0.45, 0.7, 0.92].forEach(function (f, i) {
      var ring = mesh(p, TOR, mat(0xbfe4ee, { rough: 0.4, opacity: 0.5 }),
        0, 0.08, 0, r * f, r * f, r * f, Math.PI / 2, 0, 0);
      ring.scale.z = 0.25;
      anim.push(function (t) { var s = r * f * (1 + Math.sin(t * 1.8 + i) * 0.04);
        ring.scale.x = s; ring.scale.y = s; });
    });
    return d;
  }
  function wings(p, color, sheen, scale, y) { // layered feather wings
    var out = [];
    [-1, 1].forEach(function (s) {
      var w = grp(p, s * 0.14, y || 0.95, -0.08);
      var fm = mat(color, { rough: 0.9 }), sm = mat(sheen, { rough: 0.75 });
      for (var i = 0; i < 7; i++) {
        var f = i / 6;
        ell(w, i % 2 ? fm : sm, s * (0.20 + f * 0.60), 0.30 - f * 0.26, -0.04 - f * 0.10,
            0.32 - f * 0.09, 0.065, 0.15, 0, s * 0.35, s * (0.70 - f * 0.50));
        ell(w, fm, s * (0.14 + f * 0.46), 0.12 - f * 0.30, -0.09 - f * 0.08,
            0.26 - f * 0.07, 0.055, 0.13, 0, s * 0.3, s * (0.40 - f * 0.45));
      }
      w.scale.setScalar(scale || 1); out.push(w);
      sway(w, 'z', 0.12, 1.9, s > 0 ? 0 : 0.4);
    });
    parts.wingL = out[0]; parts.wingR = out[1]; return out;
  }

  function mimih() { // canonical: extremely thin elongated spirit, rock crack
    var body = grp(root, 0, 0, 0); parts.body = body;
    var stoneM = mat(0x9a6a4a, { rough: 1 });
    [-1, 1].forEach(function (s) { // plain sandstone slabs, no rock art
      ell(body, stoneM, s * 0.52, 0.85, -0.42, 0.34, 0.92, 0.30, 0, 0, s * 0.10);
      ell(body, mat(0x8a5c3e, { rough: 1 }), s * 0.66, 0.35, -0.30, 0.26, 0.42, 0.26);
    });
    var skinM = mat(spec.skin, { rough: 0.8 }), hairM = mat(spec.hair, { rough: 0.95 });
    ell(body, skinM, 0, 1.02, 0, 0.115, 0.42, 0.09);            // thin torso
    ell(body, mat(spec.garment, { rough: 0.95 }), 0, 0.66, 0, 0.13, 0.16, 0.10); // plain wrap
    [-1, 1].forEach(function (s) {
      seg(body, s * 0.09, 1.32, 0, s * 0.30, 0.88, 0.08, 0.032, skinM);  // long thin arms
      seg(body, s * 0.30, 0.88, 0.08, s * 0.36, 0.52, 0.14, 0.026, skinM);
      ell(body, skinM, s * 0.37, 0.48, 0.15, 0.045, 0.07, 0.04);         // hand
      seg(body, s * 0.06, 0.62, 0, s * 0.13, 0.28, 0.03, 0.038, skinM);  // long thin legs
      seg(body, s * 0.13, 0.28, 0.03, s * 0.15, 0.03, 0.06, 0.030, skinM);
      ell(body, skinM, s * 0.15, 0.025, 0.13, 0.045, 0.025, 0.10);       // foot
    });
    var head = grp(body, 0, 1.62, 0.01); parts.head = head;
    ell(head, skinM, 0, 0, 0, 0.105, 0.15, 0.10);               // elongated head
    ell(head, hairM, 0, 0.07, -0.035, 0.11, 0.11, 0.10);        // hair mass
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.042, 0.015, 0.088, 0.016, 0.020, 0.014); // eyes
      ell(head, skinM, s * 0.115, 0.02, 0, 0.025, 0.055, 0.03);      // ears
    });
    ell(head, skinM, 0, -0.045, 0.095, 0.028, 0.045, 0.035);    // nose
    seg(body, 0.38, 0.05, 0.18, 0.34, 1.85, 0.10, 0.020, mat(0x7a5a38, { rough: 0.9 })); // plain spear
    mesh(body, CONE, mat(0xc8b898, { rough: 0.6 }), 0.335, 1.93, 0.095, 0.035, 0.16, 0.035, 0.06, 0, 0.03);
    parts.weapon = body.children[body.children.length - 1];
    sway(head, 'y', 0.10, 0.8); bob(body, 0.02, 1.4);
    particles(body, 16, 0xe8d8b8, 0.035, 0.7, 1.4, 0.1);
    return 1.95;
  }
  function frog() { // Tiddalik: giant frog, swollen water belly
    var body = grp(root, 0, 0, 0); parts.body = body;
    waterDisc(body, 0x8a7a52, 0.85); // cracked-mud disc tone
    var skinM = mat(spec.skin, { rough: 0.55 }), bellyM = mat(spec.belly, { rough: 0.6 });
    ell(body, skinM, 0, 0.52, -0.05, 0.52, 0.46, 0.50);         // round body
    ell(body, bellyM, 0, 0.42, 0.30, 0.40, 0.36, 0.28);         // swollen belly
    var sac = ell(body, mat(spec.water, { rough: 0.3, opacity: 0.75 }),
      0, 0.78, 0.38, 0.26, 0.20, 0.18);                          // throat sac
    parts.aura = sac;
    anim.push(function (t) { var s = 1 + Math.sin(t * 2.2) * 0.10;
      sac.scale.set(0.26 * s, 0.20 * s, 0.18 * s); });
    [-1, 1].forEach(function (s) {
      ell(body, skinM, s * 0.52, 0.30, -0.18, 0.22, 0.30, 0.34, 0, s * 0.4, s * 0.3); // haunch
      seg(body, s * 0.34, 0.48, 0.28, s * 0.46, 0.10, 0.42, 0.085, skinM);            // foreleg
      for (var toe = -1; toe <= 1; toe++) {
        ell(body, skinM, s * 0.48 + toe * 0.09, 0.05, 0.58, 0.04, 0.03, 0.13, 0, toe * 0.35, 0);
        ell(body, skinM, s * 0.62 + toe * 0.10, 0.05, 0.28, 0.045, 0.03, 0.15, 0, s * 0.5 + toe * 0.3, 0);
      }
      ell(body, skinM, s * 0.24, 0.98, 0.22, 0.13, 0.11, 0.13);  // eye mound
      ell(body, mat(0xe8c85e, { emissive: 0x6a4a08, ei: 0.5 }), s * 0.24, 1.02, 0.31, 0.065, 0.065, 0.05);
      ell(body, DARK, s * 0.24, 1.02, 0.355, 0.032, 0.045, 0.02);
    });
    tube(body, [[-0.30, 0.82, 0.40], [0, 0.74, 0.50], [0.30, 0.82, 0.40]], 0.022, DARK); // wide mouth
    tube(body, [[0, 0.72, 0.50], [0.05, 0.45, 0.62], [0.02, 0.12, 0.72]], 0.035,
      mat(spec.water, { rough: 0.25, opacity: 0.8 }));           // escaping stream
    bob(body, 0.025, 1.8);
    particles(body, 18, 0x9fd4e8, 0.04, 0.8, 0.9, 0.1);
    return 1.25;
  }
  function bunyip() { // composite published form: seal-like, shaggy, half-submerged
    var body = grp(root, 0, 0, 0); parts.body = body;
    waterDisc(body, spec.water, 0.95);
    var furM = mat(spec.fur, { rough: 1 }), bellyM = mat(spec.belly, { rough: 0.95 });
    ell(body, furM, 0, 0.42, -0.18, 0.44, 0.36, 0.62);          // bulky body in water
    ell(body, bellyM, 0, 0.34, 0.28, 0.34, 0.28, 0.34);         // chest
    for (var i = 0; i < 14; i++) { // shaggy wet fur clumps on back
      var a = (i / 13 - 0.5) * 1.5;
      ell(body, furM, Math.sin(a) * 0.34, 0.72 - Math.abs(a) * 0.12, -0.55 + (i % 5) * 0.22,
          0.09, 0.16, 0.09, 0.4, 0, Math.sin(a) * 0.5);
    }
    [-1, 1].forEach(function (s) {
      ell(body, furM, s * 0.50, 0.16, 0.30, 0.26, 0.07, 0.16, 0, s * 0.5, s * 0.25); // flipper
      for (var c = -1; c <= 1; c++)
        mesh(body, CONE, mat(0xd8d0c0, { rough: 0.6 }), s * 0.70, 0.10, 0.36 + c * 0.09,
             0.025, 0.11, 0.025, Math.PI / 2.2, 0, s * -0.6);
    });
    tube(body, [[0, 0.35, -0.72], [0.25, 0.18, -0.95], [0.55, 0.12, -0.85]], 0.11, furM); // tail in water
    var head = grp(body, 0, 0.88, 0.38); parts.head = head;
    ell(head, furM, 0, 0, 0, 0.27, 0.24, 0.28);                 // round head
    ell(head, bellyM, 0, -0.10, 0.20, 0.19, 0.13, 0.18);        // muzzle
    ell(head, DARK, 0, -0.03, 0.36, 0.07, 0.05, 0.05);          // nose
    [-1, 1].forEach(function (s) {
      ell(head, mat(0xe8b85e, { emissive: 0x5a3808, ei: 0.55 }), s * 0.13, 0.09, 0.20, 0.045, 0.045, 0.035);
      mesh(head, CONE, mat(0xf0e8d8, { rough: 0.55 }), s * 0.11, -0.24, 0.30,
           0.032, 0.15, 0.032, Math.PI, 0, 0);                  // small tusk
      ell(head, furM, s * 0.24, 0.16, -0.05, 0.07, 0.10, 0.05, 0, 0, s * 0.5); // ear tuft
    });
    [-0.75, -0.55, 0.62, 0.8].forEach(function (px) { // reeds
      seg(body, px, 0, -0.55, px * 1.08, 0.95, -0.60, 0.022, mat(0x5e7a42, { rough: 0.9 }));
      ell(body, mat(0x8a9a5e, { rough: 0.9 }), px * 1.08, 1.02, -0.60, 0.06, 0.14, 0.06);
    });
    sway(head, 'y', 0.08, 0.7); bob(body, 0.03, 1.1);
    particles(body, 20, 0x9fd8e8, 0.04, 0.9, 0.8, 0.05);
    return 1.35;
  }
  function bird() { // Waa (crow) / Bunjil (wedge-tailed eagle)
    var eagle = spec.kind === 'eagle';
    var body = grp(root, 0, 0.55, 0); parts.body = body;
    var fm = mat(spec.feather, { rough: 0.9 }), sm = mat(spec.sheen, { rough: 0.8 });
    ell(body, fm, 0, 0.42, 0, eagle ? 0.30 : 0.24, eagle ? 0.36 : 0.30, eagle ? 0.42 : 0.34);
    ell(body, sm, 0, 0.36, 0.20, eagle ? 0.22 : 0.17, 0.26, 0.22); // chest sheen
    wings(body, spec.feather, spec.sheen, eagle ? 1.35 : 1.05, 0.62);
    // tail: wedge (eagle, diagnostic) vs fan (crow)
    var tail = grp(body, 0, 0.30, -0.38); parts.tail = tail;
    for (var i = -2; i <= 2; i++) {
      var len = eagle ? 0.52 - Math.abs(i) * 0.10 : 0.42;
      ell(tail, fm, i * 0.085, -0.04, -len * 0.5, 0.075, 0.035, len * 0.55, 0.25, i * 0.16, 0);
    }
    sway(tail, 'x', 0.08, 1.6);
    [-1, 1].forEach(function (s) { // legs: feathered to toes (eagle)
      seg(body, s * 0.13, 0.14, 0.05, s * 0.15, -0.22, 0.08, eagle ? 0.075 : 0.04, eagle ? fm : DARK);
      for (var toe = -1; toe <= 1; toe++)
        mesh(body, CONE, mat(0x2a241e, { rough: 0.6 }), s * 0.15 + toe * 0.06, -0.30, 0.16,
             0.028, eagle ? 0.16 : 0.10, 0.028, Math.PI / 1.8, toe * 0.4, 0); // talons
    });
    var head = grp(body, 0, 0.88, 0.22); parts.head = head;
    ell(head, eagle ? sm : fm, 0, 0, 0, eagle ? 0.19 : 0.17, eagle ? 0.18 : 0.16, 0.19);
    if (eagle) ell(head, mat(0xd8b878, { rough: 0.9 }), 0, 0.08, -0.06, 0.17, 0.12, 0.15); // golden nape
    var beak = mesh(head, CONE, mat(spec.beak, { rough: 0.55 }), 0, -0.03, 0.30,
      eagle ? 0.085 : 0.07, eagle ? 0.30 : 0.34, eagle ? 0.07 : 0.055, Math.PI / 2.15, 0, 0);
    parts.weapon = beak;
    if (eagle) mesh(head, CONE, mat(0x3a322a, { rough: 0.55 }), 0, -0.11, 0.40,
      0.045, 0.16, 0.04, Math.PI / 1.35, 0, 0);                  // hooked tip
    [-1, 1].forEach(function (s) {
      ell(head, mat(0xe8c85e, { emissive: 0x6a4a08, ei: 0.6 }), s * 0.10, 0.05, 0.12, 0.035, 0.035, 0.028);
      ell(head, DARK, s * 0.105, 0.05, 0.145, 0.018, 0.018, 0.014);
    });
    if (!eagle) { // Waa: small contained ember glow below (fire as gift)
      var ember = ell(root, mat(0xff9a3c, { emissive: 0xa84a08, ei: 1.0 }), 0, 0.10, 0.55, 0.10, 0.07, 0.10);
      parts.aura = ember;
      anim.push(function (t) { var s = 1 + Math.sin(t * 5) * 0.15;
        ember.scale.set(0.10 * s, 0.07 * s, 0.10 * s); });
      ell(root, mat(0x4a3a2c, { rough: 1 }), 0, 0.03, 0.55, 0.22, 0.05, 0.22);
    }
    sway(head, 'y', 0.12, 0.9); bob(body, 0.06, 1.7);
    particles(body, eagle ? 30 : 20, eagle ? 0xffd98a : 0x9fb8e8, 0.045, 1.0, 1.2, 0);
    return eagle ? 1.85 : 1.55;
  }
  function serpent() { // Rainbow Serpent: calm coil in deep waterhole
    var body = grp(root, 0, 0, 0); parts.body = body;
    waterDisc(body, spec.water, 1.0);
    var scaleM = mat(spec.scales, { rough: 0.35, metal: 0.25 });
    var bellyM = mat(spec.belly, { rough: 0.6 });
    var accentM = mat(spec.accent, { rough: 0.5, emissive: 0x3a1404, ei: 0.4 });
    var coilPts = [];
    for (var i = 0; i <= 12; i++) {
      var a = i / 12 * Math.PI * 1.9;
      coilPts.push([Math.cos(a) * 0.62, 0.20 + Math.sin(i * 1.2) * 0.05, Math.sin(a) * 0.62 - 0.05]);
    }
    tube(body, coilPts, 0.19, scaleM);
    tube(body, [[0.55, 0.22, 0.30], [0.34, 0.80, 0.32], [0.04, 1.30, 0.24], [-0.04, 1.68, 0.32]],
         0.17, scaleM); // rising neck
    for (var s2 = 0; s2 < 6; s2++) {
      ell(body, bellyM, 0.38 - s2 * 0.08, 0.55 + s2 * 0.20, 0.42 - s2 * 0.02, 0.12, 0.075, 0.05, 0.3, 0, 0.25);
      if (s2 % 2 === 0) // restrained ochre banding (generic, no clan design)
        ell(body, accentM, 0.30 - s2 * 0.08, 0.62 + s2 * 0.20, 0.30, 0.16, 0.05, 0.16, 0.2, 0, 0.3);
    }
    var head = grp(body, -0.04, 1.82, 0.36); parts.head = head;
    ell(head, scaleM, 0, 0, 0, 0.19, 0.16, 0.24);
    ell(head, scaleM, 0, -0.03, 0.25, 0.13, 0.10, 0.21);        // snout
    ell(head, bellyM, 0, -0.14, 0.21, 0.11, 0.05, 0.19);        // jaw
    [-1, 1].forEach(function (s) {
      ell(head, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.7 }), s * 0.11, 0.07, 0.14, 0.035, 0.035, 0.028);
      ell(head, accentM, s * 0.17, 0.10, -0.08, 0.05, 0.09, 0.10, 0, s * 0.4, s * 0.4); // brow ridge
    });
    tube(head, [[0, -0.09, 0.42], [0, -0.11, 0.58]], 0.014, mat(0xb84a5e, { rough: 0.6 }));
    // faint rainbow arc in spray behind (restrained, not clown stripes)
    [0xc86a4a, 0xe8c85e, 0x5ea87a, 0x4a8ab8].forEach(function (col, i) {
      mesh(body, new THREE.TorusGeometry(1.05 - i * 0.09, 0.028, 8, 48, Math.PI),
        mat(col, { rough: 0.4, emissive: col, ei: 0.3, opacity: 0.55 }), 0, 0.25, -0.55);
    });
    sway(head, 'y', 0.09, 0.8); bob(body, 0.03, 1.0);
    particles(body, 30, 0x9fd8e8, 0.05, 0.95, 1.3, 0.05);
    return 2.05;
  }
  function artefactWoomera() { // plain lever + peg + resin grip + spear
    var body = grp(root, 0, 0, 0); parts.body = body;
    lathe(body, [[0.52, 0.0], [0.44, 0.10], [0.30, 0.22], [0.34, 0.30]],
          mat(0x7a624e, { rough: 0.95 }), 0, 0, 0, 1);          // stone pedestal
    var item = grp(body, 0, 0.95, 0); parts.weapon = item;
    var woodM = mat(spec.wood, { rough: 0.8 });
    var blade = ell(item, woodM, 0, 0, 0, 0.85, 0.055, 0.13, 0, 0, 0.18); // flat lever blade
    blade.scale.x = 0.85;
    ell(item, mat(spec.resin, { rough: 0.9 }), -0.78, -0.14, 0, 0.13, 0.11, 0.12); // resin grip knob
    seg(item, 0.78, 0.13, 0, 0.92, 0.30, 0, 0.035, mat(0x6a4a2c, { rough: 0.85 })); // end peg/hook
    // plain spear resting parallel above, butt toward the peg
    seg(item, -0.85, 0.34, 0.16, 0.80, 0.52, 0.16, 0.028, mat(spec.spear, { rough: 0.85 }));
    mesh(item, CONE, mat(0xd8c8a8, { rough: 0.55 }), 0.92, 0.54, 0.16, 0.045, 0.24, 0.045, 0, 0, -Math.PI / 2.2);
    bob(item, 0.06, 1.3);
    anim.push(function (t) { item.rotation.y = Math.sin(t * 0.7) * 0.30; });
    particles(body, 20, 0xffd98a, 0.04, 0.8, 1.2, 0.3);
    return 1.55;
  }
  function spellRain() { // seasonal rain over filling billabong
    var body = grp(root, 0, 0, 0); parts.body = body;
    waterDisc(body, spec.water, 0.95);
    var cloudM = mat(spec.cloud, { rough: 1 });
    var cloud = grp(body, 0, 1.55, -0.15); parts.aura = cloud;
    [[0, 0, 0, 0.55, 0.26, 0.36], [-0.45, -0.06, 0.05, 0.38, 0.20, 0.28],
     [0.45, -0.05, -0.02, 0.40, 0.21, 0.30], [0.1, 0.16, -0.08, 0.42, 0.22, 0.30]
    ].forEach(function (c) { ell(cloud, cloudM, c[0], c[1], c[2], c[3], c[4], c[5]); });
    bob(cloud, 0.05, 0.9);
    var rainM = mat(spec.rain, { rough: 0.3, opacity: 0.75, emissive: 0x2a5a7a, ei: 0.5 });
    var drops = grp(body, 0, 0, 0);
    for (var i = 0; i < 26; i++) {
      var px = Math.sin(i * 2.7) * 0.75, pz = Math.cos(i * 1.9) * 0.45;
      seg(drops, px, 1.30, pz, px - 0.06, 0.95, pz, 0.012, rainM);
    }
    anim.push(function (t) { drops.position.y = -((t * 0.9) % 0.45); });
    [-0.7, 0.72].forEach(function (px) { // eucalypt saplings, fresh green
      seg(body, px, 0, -0.5, px * 1.05, 0.75, -0.52, 0.035, mat(0xd8cfc0, { rough: 0.9 }));
      ell(body, mat(0x5e8a52, { rough: 0.9 }), px * 1.05, 0.92, -0.52, 0.24, 0.20, 0.20);
      ell(body, mat(0x6f9a5e, { rough: 0.9 }), px * 1.05 + 0.14, 0.78, -0.48, 0.17, 0.15, 0.15);
    });
    particles(body, 26, 0x9fd4e8, 0.045, 0.95, 1.4, 0.1);
    return 1.95;
  }

  var height;
  switch (spec.archetype) {
    case 'mimih': height = mimih(); break;
    case 'frog': height = frog(); break;
    case 'bunyip': height = bunyip(); break;
    case 'bird': height = bird(); break;
    case 'serpent': height = serpent(); break;
    case 'artefact-woomera': height = artefactWoomera(); break;
    default: height = spellRain(); break;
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
  CULTURAL_LIMITS: CULTURAL_LIMITS,
  CONSULTATION_REQUIRED_BEFORE_RELEASE: CONSULTATION_REQUIRED_BEFORE_RELEASE,
  buildModel: buildModel, registerModels: registerModels,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate
};
});
