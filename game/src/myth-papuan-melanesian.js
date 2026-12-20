// Aether Duel — expansion: Papuan / Melanesian traditions (8 cards).
// Plain script like data.js/arenas.js/models.js and the other myth-*.js
// modules: attaches window.AD.MYTH_PAPUAN_MELANESIAN in the browser,
// module.exports under Node. Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js exactly,
//              plus `tradition` naming the specific people/place each card
//              comes from). Art: assets/art/<slug>.jpg (raw panel, flat 2D,
//              no baked text), assets/cards/<slug>.jpg (framed, UI text).
//   FACTIONS-> merge into data.js FACTIONS (hero power included).
//   VOICES / VOICE_LINES -> merge into audio.js (VOICES {f,t} shape; lines
//              are original Indonesian game lines, NOT traditional prayers,
//              chants, or imitations of any Indigenous language).
//   ARENAS  -> palette fields match arenas.js ARENAS entries exactly, plus
//              props/pillars notes; pillars stay on the rim following the
//              lanes, plinths sunk into the floor, never in a lane.
//   FUSIONS -> extra recipes into the existing 6-card fusion pool (game
//              invention, not a claim about any tradition).
//   ART_SPECS / MODEL_SPECS -> 2D painting brief + 3D archetype per card;
//              the emerged 3D form must match the painting (same creature,
//              pose language, colours, props), scaled by rarity.
//   buildModel(slug, THREE) -> living procedural 3D model, models.js
//              contract: THREE.Group base at y=0, faces +Z,
//              userData.idle(t), userData.parts, userData.meta.
//              registerModels(registry) adds slug->builder entries.
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-papuan-melanesian.md). Roster: Common 2, Rare 2, Epic 2,
// Legendary 2; 6 Units + 1 Spell + 1 Artefact. Rarity is deck frequency,
// not lore rank.
//
// Respect rules baked into every spec below (see docs for sources/limits):
// there is no single "Papuan/Melanesian mythology" — each card is tagged
// with its specific tradition (Asmat; Banks Islands, Vanuatu; Tolai /
// Gunantuna of East New Britain; iTaukei Fiji; Motu; Massim/Kiriwina).
// No secret-society or funerary-sacred objects are used as game props
// (no bisj poles, korwar, duk-duk, tambaran, rambaramp), no generic
// "tribal" masks/tattoos/patterns, no cargo-cult material, no invented
// ceremonial regalia presented as ethnography. Human figures wear plain
// woven-fibre game costume; production art should be reviewed with
// culture-bearers from the named communities before release.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_PAPUAN_MELANESIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  PapuanMelanesian: { name: 'Papua–Melanesia', god: 'Fumeripits & Qat',
    color: '#3fae8a',
    hero: { name: 'Genderang Fumeripits', cost: 2,
      desc: 'Sembuhkan unitmu terlemah 2 HP. Tanpa unit: tarik 1 kartu.' } }
};
// Identity: making, reciprocity, voyaging — heal/buff/move/draw and
// reef-guardian control, deliberately little direct damage. Hero power
// mirrors Fumeripits drumming carved figures to life (Asmat origin
// tradition); it is a game abstraction, not a rite.

var VOICES = {
  fumeripits: { f: 73,  t: 'sine',     timbre: 'low hourglass-drum membrane under a calm deep voice; no chant imitation' },
  qat:        { f: 98,  t: 'triangle', timbre: 'warm, amused maker; soft wood taps, distant surf' },
  PapuanMelanesian: { f: 131, t: 'triangle', timbre: 'warm, unhurried; drum skin and sea air' }
};
// Original Indonesian lines only. Never voice these in a fake accent and
// never substitute words from Asmat/Mota/Tolai/iTaukei/Motu languages.
var VOICE_LINES = {
  fumeripits: { summon: 'Bangunlah. Kayu pun bisa menari.',
                attack: 'Dengarkan genderangnya.',
                death:  'Ukiran kembali diam. Ceritanya tidak.' },
  qat:        { summon: 'Siang sudah lama. Kubawakan malam juga.',
                attack: 'Benang Marawa, pegang yang ini.',
                death:  'Perahuku menunggu di seberang.' }
};

// [id,name,epithet,tradition,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses engine keys where behaviour matches (flying, pull). New keys
// (spellHiri, artKula, kabinanaKarvuvu, fumeripitsDrum, qatNight) are
// flagged in docs with nearest existing fallbacks for the coordinator.
var RAW = [
  // ---- Common 2: companion beings, not "minions" ----
  ['marawa','Marawa','Laba-laba Penolong Qat','Banks Islands, Vanuatu (Mota/Vanua Lava)',
    'Common','Unit',2,2,3,0.6,
    'Benang penyelamat: unit segaris -1 damage pertama','shield',['shield','root'],
    'marawa-spider',0.46,
    'Saat semua jalan putus, ia menurunkan benangnya.'],
  ['turukawa','Turukawa','Burung Fajar Nakauvadra','iTaukei Fiji (Nakauvadra, Viti Levu)',
    'Common','Unit',2,2,2,0.8,
    'Terbang: lewati unit darat','flying',['flying'],
    'turukawa-bird',0.36,
    'Suaranya membangunkan gunung sebelum matahari sempat.'],

  // ---- Rare 2: the spell and the artefact ----
  ['pelayaran-hiri','Pelayaran Hiri','Lakatoi ke Teluk Papua','Motu & Teluk Papua (PNG selatan)',
    'Rare','Spell',3,0,0,6.8,
    'Pindahkan unitmu ke jalur lain, tarik 1 kartu','spellHiri',['move','draw'],
    'spell-lakatoi',0.44,
    'Berangkat membawa periuk, pulang membawa sagu dan kabar.'],
  ['mwali-soulava','Mwali & Soulava','Lingkaran Kula','Massim / Kiriwina (PNG)',
    'Rare','Artefact',4,0,0,8.4,
    'Unit Papua–Melanesia +1 HP','artKula',['buff','heal'],
    'artefact-kula-shells',0.46,
    'Yang berputar bukan cangkangnya. Yang berputar adalah janji untuk kembali.'],

  // ---- Epic 2 ----
  ['kabinana-karvuvu','To Kabinana & To Karvuvu','Dua Saudara Pencipta','Tolai / Gunantuna (East New Britain, PNG)',
    'Epic','Unit',6,4,7,2.8,
    'Membuat & mengacaukan: unit segaris +1 ATK, musuh segaris -1 ATK','kabinanaKarvuvu',['buff'],
    'tolai-brothers',0.40,
    'Satu membuat dengan benar. Satu lagi memastikan dunia tidak membosankan.'],
  ['dakuwaqa','Dakuwaqa','Penjaga Karang Kadavu','iTaukei Fiji (Kadavu & Rewa)',
    'Epic','Unit',6,6,6,2.2,
    'Arus karang: tarik musuh ke jalurnya','pull',['pull','shield'],
    'dakuwaqa-shark',0.44,
    'Dulu ia datang untuk menaklukkan. Sekarang ia menjaga yang lewat.'],

  // ---- Legendary 2: two makers, two different worlds ----
  ['fumeripits','Fumeripits','Pengukir & Penabuh Pertama','Asmat (Papua barat daya, New Guinea)',
    'Legendary','Unit',8,5,8,4.6,
    'Genderang kehidupan: bangkitkan unit murah, unit segaris +1 HP','fumeripitsDrum',['revive','buff','heal'],
    'fumeripits-carver',0.38,
    'Ia mengukir teman dari kayu, lalu menabuh sampai mereka menari.'],
  ['qat','Qat','Pembuat dari Batu yang Pecah','Banks Islands, Vanuatu (Mota/Vanua Lava)',
    'Legendary','Unit',8,6,7,4.6,
    'Malam Qat: kunci satu jalur musuh 1 ronde, tarik 1 kartu','qatNight',['root','draw'],
    'qat-maker',0.38,
    'Ia membuat manusia, pulau, dan malam — supaya siang tidak melelahkan.']
];

var CARDS = RAW.map(function (r) {
  return { id: r[0], slug: r[0], name: r[1], epithet: r[2], tradition: r[3],
    faction: 'PapuanMelanesian', rarity: r[4], type: r[5], cost: r[6],
    atk: r[7], hp: r[8], effectValue: r[9], effect: r[10], fx: r[11],
    keywords: r[12], model: r[13], artFocus: { x: 0.5, y: r[14] },
    flavour: r[15], art: 'assets/art/' + r[0] + '.jpg',
    cardArt: 'assets/cards/' + r[0] + '.jpg',
    legendaryArrival: r[4] === 'Legendary' };
});
var byId = {}; CARDS.forEach(function (c) { byId[c.id] = c; });

// Cross-mythology fusion recipes into the existing fusion pool.
var FUSIONS = [
  { id: 'griffin-badai', recipe: ['turukawa', 'pegasus'], minCombinedCost: 4,
    energyCost: 1, note: 'Fiji dawn bird + Olympus winged horse' },
  { id: 'leviathan-es', recipe: ['dakuwaqa', 'kraken'], minCombinedCost: 8,
    energyCost: 1, note: 'Kadavu reef guardian + deep king' }
];

// Arena: one specific place, not a pan-Melanesian collage. A Massim
// lagoon at dawn — the sea road of the Kula ring. Palette fields match
// arenas.js exactly; props/pillars are builder notes on the rim system.
var ARENAS = {
  massim: {
    id: 'massim', name: 'Laguna Massim — Jalur Kula',
    unlock: 'Menang melawan kubu Papua–Melanesia',
    sky: { low: [0.16, 0.34, 0.40], mid: [0.45, 0.72, 0.72], top: [0.98, 0.80, 0.55],
           sunDir: [-0.55, 0.28, -0.79], sunCol: [1.0, 0.78, 0.48] },
    fog: { color: 0x3d6a6e, near: 44, far: 138 },
    hemi: [0xd8f0e2, 0x2e4038, 1.08],
    sun: [0xffe2b0, 3.0, -24, 20, -28], fill: [0x8fd8c8, 0.5],
    stone: { h: 168, s: 12, l: 40 }, marble: '#3c5a54', rock: { h: 160, s: 16, l: 30 },
    trim: 0xd8c8a0, trimEmissive: 0x4a3a18, rune: '160,255,215',
    heart: 0x5fe8b8, heartEmissive: 0x1fae7e, flame: 0xffb45e, flameLight: 0xffc078,
    clouds: 0xf2e8d8, cloudOpacity: 0.4, ambient: 'wisps', pillarH: 1.02, lintel: false,
    props: ['calm lagoon plane beyond the rim with a pale reef-sand ring',
            'two distant outrigger sailing canoes (plain pandanus sails, no copied carving motifs) crossing behind opponent crystals',
            'low green island silhouettes + pandanus palms on rim rocks',
            'white mwali ring and red soulava disc strand as paired trim inlays on plinths (plain shell, no sacred pattern)'],
    pillars: 'weathered pale timber-and-stone posts on sunk plinths following the lanes, shell-disc trim, warm brazier flames; no lintel, no mask or ancestor-post replicas'
  }
};
var ARENA_LIST = [{ id: 'massim', name: ARENAS.massim.name, unlock: ARENAS.massim.unlock }];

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
    if (!MODEL_SPECS[c.id] || !ART_SPECS[c.id]) problems.push(c.id + ' missing spec');
    if (!c.tradition) problems.push(c.id + ' missing tradition tag');
    counts.rarity[c.rarity] = (counts.rarity[c.rarity] || 0) + 1;
    counts.type[c.type] = (counts.type[c.type] || 0) + 1;
  });
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (k) {
    if (counts.rarity[k] !== 2) problems.push('rarity ' + k + ' != 2');
  });
  if (counts.type.Unit !== 6 || counts.type.Spell !== 1 || counts.type.Artefact !== 1)
    problems.push('type split != 6 Unit / 1 Spell / 1 Artefact');
  return problems;
}

// ---- 2D art briefs. One clear subject/moment, painterly, restrained
// glow, correct anatomy (8 spider legs, shark dentition/fins, hands),
// no baked text, no generic "tribal" pattern/mask/tattoo invention.
var ART_SPECS = {
  'marawa': { subject: 'large dignified spider (vui in spider form) lowering a silk thread toward a canoe below, Banks Islands coast at dawn',
    palette: ['deep brown-black', 'warm amber rim light', 'lagoon teal'],
    pose: 'three-quarter, legs spread on thread web between two pandanus fronds, head toward viewer',
    avoid: 'horror-monster fangs, humanoid body, extra/missing legs (exactly 8)' },
  'turukawa': { subject: 'dawn bird singing from a pandanus crown above Nakauvadra slopes, first light',
    palette: ['soft gold', 'mist green', 'warm brown plumage'],
    pose: 'profile, beak open in song, wings half-raised; species deliberately unspecified (variants differ)',
    avoid: 'phoenix flames, rooster/hawk/pigeon caricature, cage' },
  'pelayaran-hiri': { subject: 'Motu lakatoi under twin crab-claw pandanus sails, lashed multi-hull platform loaded with clay uro pots, sailing west',
    palette: ['pandanus tan', 'terracotta', 'sea green', 'trade-wind sky'],
    pose: 'low three-quarter bow view, sails full, crew small and dignified at steering oars',
    avoid: 'European rigging, single hull, treasure/gold cargo (cargo is pots out, sago home)' },
  'mwali-soulava': { subject: 'pair of Kula valuables on woven mat: white conus mwali armshell ring and long red spondylus-disc soulava necklace, lagoon behind',
    palette: ['shell white', 'spondylus red', 'woven pandanus tan'],
    pose: 'still life, ring left / necklace curving right to imply opposite circulation',
    avoid: 'gold/jewels, price-tag framing, hands grabbing (exchange is partnership, not loot)' },
  'kabinana-karvuvu': { subject: 'two Tolai creator brothers on newly fished-up land: elder setting a coconut palm upright, younger brother beside a second palm planted askew, Gazelle Peninsula coast',
    palette: ['volcanic black sand', 'palm green', 'coconut cream', 'morning blue'],
    pose: 'elder calm and frontal, brother turned mid-gesture; equals in dignity, contrast in expression only',
    avoid: 'good-vs-evil demon/angel coding, skin-tone contrast between brothers, duk-duk figures' },
  'dakuwaqa': { subject: 'great shark guardian circling a Kadavu reef passage, village canoes safe inside the reef behind him',
    palette: ['reef turquoise', 'shark slate grey', 'white sand', 'coral accents restrained'],
    pose: 'full shark form, three-quarter from front-below, mouth closed, calm and massive',
    avoid: 'humanoid shark-man torso, gore, attacking villagers (he is their protector)' },
  'fumeripits': { subject: 'Fumeripits drumming an hourglass drum on a southwest New Guinea riverbank as plain carved wooden figures beside him stir and begin to dance',
    palette: ['river mud brown', 'sago-palm green', 'warm skin tones', 'pale carved wood'],
    pose: 'seated three-quarter with drum, one hand raised mid-beat, figures small and joyful',
    avoid: 'bisj ancestor poles, ceremonial-house interior, headhunting imagery, copied Asmat shield/figure motifs' },
  'qat': { subject: 'Qat on Vanua Lava shore at the edge of first night, carved dracaena-wood figures dancing in a ring, Marawa spider thread glinting above, canoe behind',
    palette: ['dusk indigo', 'firefly gold', 'dracaena green', 'sand'],
    pose: 'standing maker, arms open conducting the dance, eleven brothers implied only as distant silhouettes (optional, small)',
    avoid: 'stone-god statue look, wizard robes/hat, generic magic runes' }
};

// ---- 3D specs: archetype + colours matching ART_SPECS.
var MODEL_SPECS = {
  'marawa':          { archetype: 'spider', body: 0x3a2c22, accent: 0xc88a3c, silk: 0xf2ead8 },
  'turukawa':        { archetype: 'bird', body: 0x8a6a48, belly: 0xf0e2c8, wing: 0x6a4e34, beak: 0x3a3632 },
  'pelayaran-hiri':  { archetype: 'spell-lakatoi', hull: 0x6a4a2e, sail: 0xd8c096, pot: 0xb06a48, sea: 0x2e7a7a },
  'mwali-soulava':   { archetype: 'artefact-kula', shell: 0xf4efe2, disc: 0xc23b2e, mat: 0xc8a868 },
  'kabinana-karvuvu':{ archetype: 'duo', skin: 0x6e4a30, garment: 0xd8c8a0, palm: 0x3e7a44, coconut: 0x7a9a4a },
  'dakuwaqa':        { archetype: 'shark', back: 0x54626e, belly: 0xe8ecec, fin: 0x44525e },
  'fumeripits':      { archetype: 'carver', skin: 0x5e3e28, garment: 0xc8b088, wood: 0xd8bc8c, drum: 0x8a5e38 },
  'qat':             { archetype: 'maker', skin: 0x6e4a30, garment: 0xd8c8a0, wood: 0xd8bc8c, leaf: 0x3e7a44 }
};

// ---- procedural builders (ellipsoid bodies, tapered segments, tubes;
// no boxes). THREE is passed in. Living idle: breath/bob, limb/wing/fin
// sway, thread/drum/dance motion per archetype.
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) return null;
  var anim = [], parts = {};
  var root = new THREE.Group(); root.name = 'myth-' + id;
  function mat(color, o) {
    o = o || {};
    var p = { color: color, roughness: o.rough != null ? o.rough : 0.7, metalness: 0 };
    if (o.emissive) { p.emissive = o.emissive; p.emissiveIntensity = 0.7; }
    if (o.opacity != null && o.opacity < 1) { p.transparent = true; p.opacity = o.opacity; }
    if (o.side) p.side = THREE.DoubleSide;
    return new THREE.MeshStandardMaterial(p);
  }
  var SPH = new THREE.SphereGeometry(1, 18, 13);
  var CONE = new THREE.ConeGeometry(1, 1, 12);
  var TOR = new THREE.TorusGeometry(1, 0.09, 9, 40);
  function mesh(p, geo, m, x, y, z, sx, sy, sz, rx, ry, rz) {
    var q = new THREE.Mesh(geo, m);
    q.position.set(x || 0, y || 0, z || 0);
    q.scale.set(sx != null ? sx : 1, sy != null ? sy : 1, sz != null ? sz : 1);
    q.rotation.set(rx || 0, ry || 0, rz || 0);
    q.castShadow = true; q.receiveShadow = true; p.add(q); return q;
  }
  function ell(p, m, x, y, z, sx, sy, sz, rx, ry, rz) {
    return mesh(p, SPH, m, x, y, z, sx, sy, sz, rx, ry, rz);
  }
  function grp(p, x, y, z, rx, ry, rz) {
    var g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0);
    g.rotation.set(rx || 0, ry || 0, rz || 0); if (p) p.add(g); return g;
  }
  function seg(p, ax, ay, az, bx, by, bz, r, m) {
    var a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz);
    var d = b.clone().sub(a), len = d.length();
    var q = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.68, r, len, 10), m);
    q.position.copy(a).add(b).multiplyScalar(0.5);
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    q.castShadow = true; p.add(q); return q;
  }
  function tube(p, pts, r, m) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]); }));
    var q = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, r, 9, false), m);
    q.castShadow = true; p.add(q); return q;
  }
  function bob(o, amp, speed, phase) {
    var y = o.position.y;
    anim.push(function (t) { o.position.y = y + Math.sin(t * speed + (phase || 0)) * amp; });
  }
  function sway(o, axis, amp, speed, phase) {
    var base = o.rotation[axis];
    anim.push(function (t) { o.rotation[axis] = base + Math.sin(t * speed + (phase || 0)) * amp; });
  }
  function baseDisc(color, r) {
    var d = mesh(root, new THREE.CylinderGeometry(r, r * 1.08, 0.09, 28),
      mat(color, { rough: 0.95 }), 0, 0.045, 0);
    parts.base = d; return d;
  }
  // Simple dignified human figure in plain woven-fibre game costume.
  function human(x, z, skinC, garmentC, pose) {
    var g = grp(root, x, 0, z);
    var skin = mat(skinC, { rough: 0.6 }), cloth = mat(garmentC, { rough: 0.95 });
    var hair = mat(0x1c1611, { rough: 0.95 });
    ell(g, cloth, 0, 0.62, 0, 0.30, 0.42, 0.24);              // torso wrap
    ell(g, skin, 0, 1.12, 0, 0.30, 0.16, 0.20);               // shoulders
    var head = grp(g, 0, 1.42, 0); parts.head = head;
    ell(head, skin, 0, 0, 0, 0.16, 0.19, 0.17);
    ell(head, skin, 0, -0.10, 0.05, 0.12, 0.10, 0.12);
    ell(head, skin, 0, -0.02, 0.17, 0.035, 0.05, 0.045);      // nose
    ell(head, hair, 0, 0.09, -0.04, 0.17, 0.14, 0.175);       // hair cap
    [-1, 1].forEach(function (s) {
      ell(head, mat(0x241e1a), s * 0.06, 0.025, 0.15, 0.02, 0.016, 0.014);
      ell(head, skin, s * 0.16, -0.01, 0, 0.03, 0.055, 0.04);
    });
    sway(head, 'y', 0.08, 0.7, x);
    var arms = [];
    [-1, 1].forEach(function (s) {
      var a = grp(g, s * 0.32, 1.10, 0);
      var up = pose === 'open' ? 0.55 : pose === 'drum' ? -0.5 : 0.15;
      seg(a, 0, 0, 0, s * 0.16, -0.34 + up * 0.3, 0.10, 0.075, skin);
      seg(a, s * 0.16, -0.34 + up * 0.3, 0.10, s * 0.22, -0.62 + up, 0.24, 0.06, skin);
      ell(a, skin, s * 0.22, -0.64 + up, 0.25, 0.06, 0.075, 0.06); // hand
      sway(a, 'x', pose === 'drum' ? 0.28 : 0.07, pose === 'drum' ? 3.2 : 1.1, s > 0 ? 0 : Math.PI);
      arms.push(a);
    });
    [-1, 1].forEach(function (s) {                            // legs + feet
      seg(g, s * 0.13, 0.42, 0, s * 0.16, 0.08, 0.02, 0.085, skin);
      ell(g, skin, s * 0.16, 0.045, 0.09, 0.07, 0.04, 0.13);
    });
    bob(g, 0.02, 1.4, x * 2);                                 // breathing
    parts['figure' + x] = g;
    return g;
  }
  function palm(x, z, lean, s) {
    var g = grp(root, x, 0, z, 0, 0, lean);
    tube(g, [[0, 0, 0], [lean * 2, 0.8 * s, 0], [lean * 4, 1.6 * s, 0]], 0.07 * s,
      mat(0x7a6248, { rough: 0.95 }));
    var crown = grp(g, lean * 4, 1.62 * s, 0);
    for (var i = 0; i < 7; i++) {
      var a = i / 7 * Math.PI * 2;
      tube(crown, [[0, 0, 0], [Math.cos(a) * 0.45 * s, 0.22 * s, Math.sin(a) * 0.45 * s],
        [Math.cos(a) * 0.8 * s, -0.05 * s, Math.sin(a) * 0.8 * s]], 0.035 * s,
        mat(spec.palm || spec.leaf || 0x3e7a44, { rough: 0.9 }));
    }
    ell(crown, mat(spec.coconut || 0x7a9a4a), 0.12, -0.12, 0.05, 0.11, 0.11, 0.11);
    ell(crown, mat(spec.coconut || 0x7a9a4a), -0.10, -0.14, -0.04, 0.10, 0.10, 0.10);
    sway(crown, 'z', 0.05, 0.9, x);
    return g;
  }
  function woodFigure(x, z, s, phase) { // plain carved figure, no copied motifs
    var g = grp(root, x, 0, z);
    var wood = mat(spec.wood || 0xd8bc8c, { rough: 0.85 });
    ell(g, wood, 0, 0.42 * s, 0, 0.16 * s, 0.30 * s, 0.13 * s);
    ell(g, wood, 0, 0.86 * s, 0, 0.13 * s, 0.15 * s, 0.13 * s);
    [-1, 1].forEach(function (sg) {
      seg(g, sg * 0.14 * s, 0.62 * s, 0, sg * 0.34 * s, 0.86 * s, 0.05, 0.045 * s, wood);
      seg(g, sg * 0.08 * s, 0.20 * s, 0, sg * 0.14 * s, 0.02, 0.03, 0.05 * s, wood);
    });
    bob(g, 0.05, 3.0, phase); sway(g, 'z', 0.10, 3.0, phase); // dancing awake
    return g;
  }

  var A = spec.archetype;
  if (A === 'spider') {
    baseDisc(0x4a5a4a, 0.85);
    var bodyM = mat(spec.body, { rough: 0.75 }), accM = mat(spec.accent, { rough: 0.6 });
    var sp = grp(root, 0, 0.78, 0); parts.body = sp;
    ell(sp, bodyM, 0, 0, -0.28, 0.42, 0.36, 0.52);            // abdomen
    ell(sp, accM, 0, 0.16, -0.42, 0.20, 0.14, 0.26);          // amber marking
    ell(sp, bodyM, 0, 0.02, 0.30, 0.30, 0.26, 0.30);          // cephalothorax
    [-1, 1].forEach(function (s) {
      ell(sp, mat(0x1c1611, { emissive: 0x442200 }), s * 0.10, 0.10, 0.56, 0.045, 0.045, 0.03);
    });
    for (var i = 0; i < 4; i++) [-1, 1].forEach(function (s) { // exactly 8 legs
      var zz = 0.34 - i * 0.22, lift = 0.34 - Math.abs(i - 1.5) * 0.08;
      var leg = grp(sp, s * 0.24, 0, zz);
      seg(leg, 0, 0, 0, s * 0.42, lift, (i - 1.5) * 0.10, 0.045, bodyM);
      seg(leg, s * 0.42, lift, (i - 1.5) * 0.10, s * 0.78, -0.72, (i - 1.5) * 0.22, 0.032, bodyM);
      sway(leg, 'z', 0.04, 1.6, i + (s > 0 ? 0 : 2));
    });
    tube(root, [[0, 2.2, -0.5], [0.05, 1.4, -0.55], [0, 0.95, -0.62]], 0.012,
      mat(spec.silk, { rough: 0.4 }));                        // rescue thread
    bob(sp, 0.05, 1.3, 0);
  } else if (A === 'bird') {
    baseDisc(0x5a6a52, 0.8);
    palm(0, -0.25, 0.04, 0.85);
    var bd = grp(root, 0, 1.62, 0.18); parts.body = bd;
    ell(bd, mat(spec.body, { rough: 0.9 }), 0, 0, 0, 0.30, 0.27, 0.44, -0.35);
    ell(bd, mat(spec.belly, { rough: 0.9 }), 0, -0.10, 0.16, 0.22, 0.20, 0.30, -0.35);
    var bh = grp(bd, 0, 0.30, 0.34); parts.head = bh;
    ell(bh, mat(spec.body, { rough: 0.9 }), 0, 0, 0, 0.17, 0.17, 0.18);
    mesh(bh, CONE, mat(spec.beak, { rough: 0.5 }), 0, -0.02, 0.28, 0.06, 0.24, 0.05, 1.75);
    [-1, 1].forEach(function (s) {
      ell(bh, mat(0x241e1a), s * 0.10, 0.05, 0.12, 0.03, 0.03, 0.02);
      var w = grp(bd, s * 0.24, 0.10, -0.02);
      for (var i = 0; i < 5; i++)
        ell(w, mat(spec.wing, { rough: 0.9 }), s * (0.16 + i * 0.11), 0.10 - i * 0.05,
          -0.04 - i * 0.03, 0.20, 0.045, 0.11, 0, s * 0.3, s * (0.55 - i * 0.1));
      sway(w, 'z', 0.16, 2.0, s > 0 ? 0 : 0.5);
      if (s < 0) parts.wingL = w; else parts.wingR = w;
    });
    for (var j = 0; j < 4; j++)
      ell(bd, mat(spec.wing, { rough: 0.9 }), (j - 1.5) * 0.09, -0.16, -0.55,
        0.07, 0.03, 0.30, 0.5, (j - 1.5) * 0.12, 0);          // tail fan
    sway(bh, 'x', 0.12, 1.8, 0); bob(bd, 0.04, 1.8, 0);       // singing
  } else if (A === 'spell-lakatoi') {
    baseDisc(spec.sea, 1.15);
    var lk = grp(root, 0, 0.22, 0, 0, 0.5, 0); parts.body = lk;
    [-0.42, 0, 0.42].forEach(function (x) {                    // lashed hulls
      ell(lk, mat(spec.hull, { rough: 0.9 }), x, 0, 0, 0.17, 0.16, 1.05);
      mesh(lk, CONE, mat(spec.hull, { rough: 0.9 }), x, 0.06, 1.12, 0.15, 0.4, 0.15, 1.9);
    });
    ell(lk, mat(0x9a7a52, { rough: 0.95 }), 0, 0.20, 0, 0.62, 0.07, 0.85); // platform
    for (var pi = 0; pi < 7; pi++)                             // uro pots
      ell(lk, mat(spec.pot, { rough: 0.85 }), (pi % 3 - 1) * 0.34, 0.36,
        -0.55 + Math.floor(pi / 3) * 0.45, 0.15, 0.17, 0.15);
    [-0.45, 0.45].forEach(function (z) {                       // crab-claw sails
      var sail = grp(lk, 0, 0.25, z);
      seg(sail, 0, 0, 0, 0, 1.55, 0.12, 0.035, mat(spec.hull));
      tube(sail, [[0, 0.1, 0], [0.75, 0.75, 0.05], [0.12, 1.55, 0.12]], 0.03, mat(spec.hull));
      var cloth = ell(sail, mat(spec.sail, { rough: 0.95, side: true, opacity: 0.96 }),
        0.30, 0.82, 0.05, 0.42, 0.66, 0.035, 0, 0, -0.28);
      sway(sail, 'z', 0.03, 1.2, z);
      parts.sail = cloth;
    });
    bob(lk, 0.05, 1.1, 0); sway(lk, 'z', 0.035, 0.9, 0);      // riding swell
  } else if (A === 'artefact-kula') {
    baseDisc(spec.mat, 0.95);
    var ring = mesh(root, TOR, mat(spec.shell, { rough: 0.35 }), -0.42, 0.62, 0,
      0.42, 0.42, 0.42, 0.25, 0.3, 0); parts.mwali = ring;    // white armshell
    bob(ring, 0.04, 1.2, 0);
    var neck = grp(root, 0.48, 0.95, 0); parts.soulava = neck;
    for (var ni = 0; ni < 22; ni++) {                          // red disc strand
      var a = ni / 22 * Math.PI * 2;
      ell(neck, mat(spec.disc, { rough: 0.45 }), Math.cos(a) * 0.34,
        Math.sin(a) * 0.48 - 0.1, Math.sin(a * 2) * 0.03, 0.055, 0.07, 0.03);
    }
    sway(neck, 'y', 0.14, 0.8, 0); bob(neck, 0.035, 1.2, 1.5); // opposite circulation
  } else if (A === 'duo') {
    baseDisc(0x3e3a34, 1.1);                                   // volcanic sand
    human(-0.48, 0.15, spec.skin, spec.garment, 'open');
    human(0.52, 0.05, spec.skin, spec.garment, 'stand');
    palm(-1.05, -0.45, 0.02, 1.0);                             // planted true
    palm(1.08, -0.45, 0.30, 0.92);                             // planted askew
  } else if (A === 'shark') {
    baseDisc(0xd8cfb2, 1.15);                                  // reef sand
    var sh = grp(root, 0, 0.72, 0, 0, 0.35, 0); parts.body = sh;
    ell(sh, mat(spec.back, { rough: 0.55 }), 0, 0, 0, 0.42, 0.40, 1.05);
    ell(sh, mat(spec.belly, { rough: 0.6 }), 0, -0.16, 0.12, 0.34, 0.26, 0.88);
    mesh(sh, CONE, mat(spec.back, { rough: 0.55 }), 0, 0.02, 1.22, 0.30, 0.55, 0.28, 1.85);
    [-1, 1].forEach(function (s) {
      ell(sh, mat(0x1c2226), s * 0.30, 0.10, 0.92, 0.045, 0.045, 0.03);
      var fin = ell(sh, mat(spec.fin, { rough: 0.6 }), s * 0.58, -0.22, 0.35,
        0.42, 0.05, 0.20, 0, s * -0.5, s * -0.35);             // pectoral fins
      sway(fin, 'z', 0.10, 1.7, s > 0 ? 0 : 1);
    });
    mesh(sh, CONE, mat(spec.fin, { rough: 0.6 }), 0, 0.52, -0.15, 0.05, 0.55, 0.30, -0.35); // dorsal
    var tail = grp(sh, 0, 0, -1.0); parts.tail = tail;
    ell(tail, mat(spec.fin, { rough: 0.6 }), 0, 0.24, -0.30, 0.05, 0.42, 0.24, 0.5);
    ell(tail, mat(spec.fin, { rough: 0.6 }), 0, -0.18, -0.24, 0.05, 0.28, 0.20, -0.5);
    sway(tail, 'y', 0.30, 1.9, 0); bob(sh, 0.05, 1.4, 0);      // circling guardian
  } else if (A === 'carver') {
    baseDisc(0x5a4c38, 1.1);                                   // riverbank
    human(-0.35, 0.1, spec.skin, spec.garment, 'drum');
    var drum = grp(root, 0.28, 0.42, 0.42, 0.5, 0, 0.2); parts.drum = drum;
    mesh(drum, new THREE.CylinderGeometry(0.30, 0.17, 0.42, 18),
      mat(spec.drum, { rough: 0.8 }), 0, 0.16, 0);             // hourglass drum
    mesh(drum, new THREE.CylinderGeometry(0.17, 0.27, 0.36, 18),
      mat(spec.drum, { rough: 0.8 }), 0, -0.22, 0);
    ell(drum, mat(0xe8dcc0, { rough: 0.7 }), 0, 0.38, 0, 0.29, 0.035, 0.29); // skin head
    sway(drum, 'x', 0.05, 3.2, 0);
    woodFigure(0.85, -0.25, 0.95, 0);
    woodFigure(-0.95, -0.35, 0.8, 1.6);
    woodFigure(0.55, -0.75, 0.7, 3.1);
  } else if (A === 'maker') {
    baseDisc(0x8a7a5c, 1.1);                                   // shore at dusk
    human(0, 0.15, spec.skin, spec.garment, 'open');
    woodFigure(-0.85, -0.2, 0.85, 0.4);
    woodFigure(0.85, -0.2, 0.85, 2.0);
    woodFigure(0, -0.85, 0.72, 3.6);
    tube(root, [[0.7, 2.3, -0.6], [0.55, 1.5, -0.4], [0.8, 0.95, -0.25]], 0.01,
      mat(0xf2ead8, { rough: 0.4 }));                          // Marawa's thread
    palm(-1.15, -0.7, -0.05, 0.9);
  }

  root.userData = {
    idle: function (t) { anim.forEach(function (f) { f(t); }); },
    parts: parts,
    meta: { id: id, model: card.model, archetype: spec.archetype,
            tradition: card.tradition, emergence: emergenceFor(card) }
  };
  return root;
}
function registerModels(registry) {
  CARDS.forEach(function (c) {
    registry[c.id] = function (THREE) { return buildModel(c.id, THREE); };
  });
  return registry;
}

return { FACTIONS: FACTIONS, VOICES: VOICES, VOICE_LINES: VOICE_LINES,
  CARDS: CARDS, byId: byId, FUSIONS: FUSIONS, ARENAS: ARENAS,
  ARENA_LIST: ARENA_LIST, ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate,
  buildModel: buildModel, registerModels: registerModels };
});
