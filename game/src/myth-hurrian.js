// Aether Duel — expansion mythology: Hurrian (8 cards).
// Plain script like data.js/arenas.js/myth-norse-egypt-japan.js: attaches
// window.AD.MYTH_HURRIAN in the browser, module.exports under Node.
// Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js exactly:
//              id/slug,name,epithet,faction,rarity,type,cost,atk,hp,effect,
//              effectValue,fx,keywords,model,flavour,art,cardArt,artFocus,
//              legendaryArrival). Art files do NOT exist yet; ART_SPECS is
//              the generation brief (assets/art/<slug>.jpg raw panel,
//              assets/cards/<slug>.jpg framed, UI-typeset text, no baked
//              lettering).
//   FACTIONS-> merge into data.js FACTIONS (hero power included).
//   VOICES  -> merge into audio.js VOICES map (same {f,t} shape).
//   ARENAS  -> palette fields match arenas.js ARENAS entries exactly, plus
//              props/pillars notes; pillars stay on the rim following the
//              lanes, plinths sunk into the floor, never in a lane.
//   FUSIONS -> extra recipes into the existing 6-card fusion pool (no new
//              fusion card, so no extra art/rarity slot); same shape as
//              cards.js FUSIONS {id,recipe,minCombinedCost,energyCost}.
//   buildModel(slug, THREE) -> living procedural 3D model matching the art
//              spec, same contract as models.js: THREE.Group base at y=0,
//              faces +Z, userData.idle(t), userData.parts, userData.meta.
//              Or registerModels(registryObject).
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-hurrian.md). Roster: Common 2, Rare 2, Epic 2, Legendary 2;
// 6 Units + 1 Spell + 1 Artefact. Rarity is deck frequency, not lore rank
// (Sharruma the god is Common; the bulls Seri & Hurri are a pair-card).
// Canonical forms (research in docs/myth-hurrian.md): Yazilikaya Chamber A
// reliefs for Teshub/Hebat/Sharruma/Kumarbi dress and animals; Kumarbi
// Cycle songs (Kingship in Heaven CTH 344, Hedammu CTH 348, Ullikummi
// CTH 345) for story roles. No invented Hurrian "sacred text" in art.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_HURRIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Hurrian: { name: 'Hurrian', god: 'Teshub', color: '#c98a3d',
    hero: { name: 'Kereta Seri-Hurri', cost: 2,
      desc: 'Badai Kumme: 1 damage ke semua unit musuh di jalur terpadat, unitmu di jalur itu +1 ATK ronde ini. Tanpa unit musuh: sembuhkan kristalmu terlemah 2.' } }
};

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}); keys are
// lowercase slug for legendaries/epics + faction fallback, as in audio.js.
var VOICES = {
  teshub:    { f: 98,  t: 'sawtooth', timbre: 'booming storm baritone, thunder under the vowels' },
  ullikummi: { f: 55,  t: 'square',   timbre: 'deaf-blind stone rumble, slow grinding consonants' },
  hebat:     { f: 196, t: 'triangle', timbre: 'matronly queen, calm solar warmth, unhurried' },
  kumarbi:   { f: 82,  t: 'sine',     timbre: 'old deposed father, dry grain-field whisper, scheming' },
  Hurrian:   { f: 123, t: 'triangle', timbre: 'Anatolian bronze-age, sturdy' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: reuses existing engine keys where behaviour matches (firstStrike,
// shield, zeusLane). New keys flagged for engine implementation, with the
// nearest existing fallback noted in docs/myth-hurrian.md:
//   hebatBless (fallback laneAura+healCrystal), kumarbiScheme (fallback
//   sirenAura), ullikummiGrow (fallback shield), spellKummeStorm
//   (fallback zeusLane scaled), artCopperCutter (fallback artTrisula).
var RAW = [
  ['seri-hurri','Seri & Hurri','Lembu Siang dan Malam','Hurrian','Common','Unit',2,2,3,0.6,
    'Serangan pertama +1 damage','firstStrike',['buff'],'storm-bulls',0.46,
    'Siang dan malam menarik kereta yang sama. Badai tidak pernah libur.'],
  ['sharruma','Sharruma','Pelindung di Atas Leopard','Hurrian','Common','Unit',3,3,3,1.0,
    'Perisai: -1 damage pertama','shield',['shield'],'sharruma-leopard',0.40,
    'Ia berdiri di belakang ibunya, dan di depan siapa pun yang kau sayangi.'],
  ['badai-kumme','Badai Kumme','Hujan Raja Langit','Hurrian','Rare','Spell',3,0,0,6.6,
    '2 damage ke satu jalur musuh','spellKummeStorm',['poison'],'spell-storm-rain',0.44,
    'Kumme tidak mengirim surat peringatan. Kumme mengirim hujan.'],
  ['pemotong-tembaga','Pemotong Tembaga Purba','Pemisah Langit dan Bumi','Hurrian','Rare','Artefact',4,0,0,8.4,
    'Unitmu +2 ATK melawan Epic, Legendary, dan Fusion','artCopperCutter',['buff','execute'],'artefact-copper-cutter',0.48,
    'Alat ini pernah memisahkan langit dari bumi. Kaki raksasa batu bukan apa-apa.'],
  ['hebat','Hebat','Ratu Langit di Atas Singa','Hurrian','Epic','Unit',6,4,7,2.6,
    'Sembuhkan kristal 3, unit segaris +1 HP','hebatBless',['heal','buff'],'hebat-lion',0.38,
    'Dua prosesi dewa bertemu, dan ia yang memimpin barisan para dewi.'],
  ['kumarbi','Kumarbi','Bapak Para Dewa yang Digulingkan','Hurrian','Epic','Unit',6,5,6,2.8,
    'Musuh segaris -1 ATK, tarik 1 kartu','kumarbiScheme',['buff','draw'],'kumarbi-grain',0.38,
    'Takhta boleh hilang. Rencana berikutnya tidak pernah ikut hilang.'],
  ['teshub','Teshub','Raja Badai Kumme','Hurrian','Legendary','Unit',8,7,7,3.8,
    'Petir: 3 damage ke satu jalur','zeusLane',['poison'],'teshub-bulls',0.36,
    'Ia lahir dari tubuh raja lama, lalu mengambil langitnya.'],
  ['ullikummi','Ullikummi','Raksasa Batu Penghancur Kumme','Hurrian','Legendary','Unit',8,6,10,3.0,
    'Kebal spell; tumbuh +1 HP tiap ronde','ullikummiGrow',['spell-immune','buff'],'ullikummi-stone',0.42,
    'Ia tuli, ia buta, ia batu. Dan setiap hari ia lebih tinggi dari kemarin.']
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
  { id: 'griffin-badai', recipe: ['seri-hurri', 'pegasus'], minCombinedCost: 5, energyCost: 1,
    note: 'Hurrian x Olympus: storm bulls + winged horse = winged storm beast' },
  { id: 'titan-aether', recipe: ['kumarbi', 'hercules'], minCombinedCost: 12, energyCost: 1,
    note: 'Hurrian x Olympus: deposed father of gods + hero = primordial titan' }
];

// Arena: Yazilikaya open-air rock sanctuary (Chamber A processions).
// Palette fields match arenas.js ARENAS entries exactly.
var ARENAS = {
  yazilikaya: {
    id: 'yazilikaya', name: 'Sanktuari Batu Yazilikaya', unlock: 'Menang melawan kubu Hurrian',
    sky: { low: [0.34, 0.24, 0.30], mid: [0.78, 0.55, 0.42], top: [0.98, 0.80, 0.58],
           sunDir: [-0.5, 0.32, -0.8], sunCol: [1.0, 0.8, 0.55] },
    fog: { color: 0x6a5048, near: 44, far: 132 },
    hemi: [0xffe2c4, 0x3e322c, 1.05],
    sun: [0xffd9a8, 3.0, -22, 24, -26], fill: [0xa8c4d8, 0.45],
    stone: { h: 28, s: 18, l: 46 }, marble: '#7a6a5c', rock: { h: 26, s: 20, l: 34 },
    trim: 0xc98a3d, trimEmissive: 0x4a2c08, rune: '255,205,140',
    heart: 0xffc46a, heartEmissive: 0xd88a2e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xf4e2d4, cloudOpacity: 0.42, ambient: 'wisps', pillarH: 1.1, lintel: true,
    props: ['two converging relief processions carved on rim rock walls (male left, female right, meeting behind opponent crystals)',
            'limestone crags framing the arena like Chamber A, pine silhouettes on top',
            'paired bull statues flanking the lintel, leopard statue at each lane end (rim only)',
            'storm cloud band with restrained lightning flicker above far rim'],
    pillars: 'weathered limestone with horned-cap capitals and ear-of-grain trim, bronze braziers; lintel pair frames the meeting of Teshub and Hebat relief'
  }
};
var ARENA_LIST = ['yazilikaya'].map(function (id) {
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
  if (CARDS.length !== 8) problems.push('roster size ' + CARDS.length);
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (k) {
    if (counts.rarity[k] !== 2) problems.push(k + ' count ' + counts.rarity[k]);
  });
  if (counts.type.Unit !== 6 || counts.type.Spell !== 1 || counts.type.Artefact !== 1)
    problems.push('type split wrong ' + JSON.stringify(counts.type));
  return problems;
}

// ---- 2D art specs: generation brief per card (anti-AI-slop rules from
// BLUEPRINT: one subject, correct anatomy/hands/weapons, one light source,
// restrained glow, no baked text/lettering, varied composition).
// Canonical anchors are Yazilikaya relief dress/animals + Kumarbi Cycle.
var ART_SPECS = {
  'seri-hurri': { composition: 'two sacred bulls side by side in profile stride, storm cloud band above, empty chariot yoke between them',
    palette: 'warm limestone, bronze, slate storm blue; one pale (Day) one dark (Night) bull',
    must: ['exactly two bulls, four legs each, curved horns', 'pointed upturned shoes absent - animals only', 'yoke bar, no rider'],
    mustNot: ['extra legs/horns', 'wings', 'text or glyphs', 'cartoon faces'] },
  'sharruma': { composition: 'young beardless god standing on a leopard back, three-quarter view, axe shouldered, leash in other hand',
    palette: 'sandstone, leopard gold-black spots, bronze axe, deep red kilt',
    must: ['short kilt, pointed horned cap, upturned shoes', 'leopard with four legs and long tail', 'golden lance OR shouldered axe, one weapon only'],
    mustNot: ['beard (he is the young son)', 'lion mane (leopard, not lion)', 'extra arms'] },
  'badai-kumme': { composition: 'storm over mountain city walls, diagonal rain, three-pronged lightning fork striking a gate tower',
    palette: 'slate blue-grey storm, limestone walls, single warm window light',
    must: ['one clear lightning fork', 'rain direction consistent', 'mountain backdrop'],
    mustNot: ['human figure in sky', 'multiple competing bolts', 'text'] },
  'pemotong-tembaga': { composition: 'ancient toothed copper cutter blade on dark stone plinth, heaven-earth horizon line split behind it',
    palette: 'aged copper green-brown patina, dark basalt, thin gold horizon light',
    must: ['single toothed blade, clearly copper not steel', 'visible teeth along edge', 'plinth contact shadow'],
    mustNot: ['modern saw handle', 'hands holding it', 'runes or lettering'] },
  'hebat': { composition: 'matronly queen goddess standing on a lioness, facing viewer-left toward unseen Teshub, one hand raised in blessing',
    palette: 'warm sandstone, long pleated robe in deep red and gold, lioness tawny',
    must: ['tall cylindrical/battlement crown', 'ankle-length pleated robe', 'lioness (or leopard - pick one, four legs)', 'mature dignified face, not youthful pin-up'],
    mustNot: ['revealing outfit', 'sun disc halo dominating (later syncretism, keep subtle or omit)', 'extra limbs'] },
  'kumarbi': { composition: 'old bearded father god in long pleated robe, ear of grain held up in one hand, sceptre in other, seated/standing before dark underworld gate',
    palette: 'earth brown, grain gold, dark umber gate, muted bronze',
    must: ['ear-of-grain attribute (Yazilikaya identifier)', 'pointed divine cap', 'aged, heavy, scheming expression - dignified not caricature'],
    mustNot: ['sickle as main weapon (secondary/uncertain)', 'young heroic body', 'gore from the succession myth'] },
  'teshub': { composition: 'bearded storm king standing on two bowed mountain gods, club/mace shouldered, three-pronged lightning bundle in other hand, bulls at feet edge',
    palette: 'storm slate, bronze, limestone, restrained electric blue only on lightning',
    must: ['short skirt/kilt, pointed horned cap, upturned shoes', 'beard', 'two mountain-god figures under feet OR bull chariot - not both crowded', 'lightning bundle three-pronged'],
    mustNot: ['Greek himation/Zeus toga', 'trident', 'wings', 'over-glow'] },
  'ullikummi': { composition: 'colossal blind deaf stone giant rising from sea, column-like diorite body, tiny storm clouds at his waist, head reaching cloud layer',
    palette: 'dark diorite grey-black, sea teal, pale sky; scale contrast with small waves',
    must: ['stone texture, no flesh', 'no eyes/mouth detail - blind deaf blank face', 'sea at waist, pillar stance', 'vast scale'],
    mustNot: ['human skin/muscles', 'weapon', 'glowing eyes', 'volcano lava body'] }
};

// ---- 3D model specs: archetype + colours + accessories per card, matching
// ART_SPECS so the emerged form is the same figure as the painting.
var MODEL_SPECS = {
  'seri-hurri':      { archetype: 'bull-pair', furA: 0xd8c8a8, furB: 0x4a4038, horn: 0xe8e0cc, yoke: 0x8a6a3a },
  'sharruma':        { archetype: 'humanoid', skin: 0xd8a878, garment: 0x8a3a2e, hair: 0x2a2018, bulk: 0.95,
                       accessories: ['hornedCap', 'axe', 'leopard'] },
  'badai-kumme':     { archetype: 'spell-storm', cloud: 0x4a5568, bolt: 0xbfe0ff, rain: 0x8ab8d8 },
  'pemotong-tembaga':{ archetype: 'artefact-cutter', copper: 0xb0703a, patina: 0x4a8a7a, stone: 0x3a3632 },
  'hebat':           { archetype: 'humanoid', skin: 0xe0b490, garment: 0x9a3a34, hair: 0x3a2a1e, female: true, bulk: 1.05,
                       accessories: ['tallCrown', 'pleatedRobe', 'lioness'] },
  'kumarbi':         { archetype: 'humanoid', skin: 0xc89870, garment: 0x6a5238, hair: 0xb8b0a0, bulk: 1.15,
                       accessories: ['hornedCap', 'beard', 'grainEar', 'sceptre', 'pleatedRobe'] },
  'teshub':          { archetype: 'humanoid', skin: 0xd8a878, garment: 0x5e4a34, hair: 0x2a2018, bulk: 1.2,
                       accessories: ['hornedCap', 'beard', 'club', 'lightningBundle', 'mountainGods'] },
  'ullikummi':       { archetype: 'stone-giant', stone: 0x3e4248, stoneDark: 0x2c3036, sea: 0x2e6a72 }
};

// ---- procedural 3D builder (compact; primitives only, living idle) ----
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown hurrian card ' + id);
  var root = new THREE.Group(), parts = {}, anim = [];
  function mat(c, rough) {
    return new THREE.MeshStandardMaterial({ color: c, roughness: rough == null ? 0.85 : rough, metalness: 0.08 });
  }
  function ell(parent, m, x, y, z, sx, sy, sz, rx, ry, rz) {
    var o = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), m);
    o.position.set(x, y, z); o.scale.set(sx * 2, sy * 2, sz * 2);
    o.rotation.set(rx || 0, ry || 0, rz || 0); o.castShadow = true;
    parent.add(o); return o;
  }
  function box(parent, m, x, y, z, sx, sy, sz, rx, ry, rz) {
    var o = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m);
    o.position.set(x, y, z); o.rotation.set(rx || 0, ry || 0, rz || 0);
    o.castShadow = true; parent.add(o); return o;
  }
  function cyl(parent, m, x, y, z, r1, r2, h, rx, ry, rz) {
    var o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 14), m);
    o.position.set(x, y, z); o.rotation.set(rx || 0, ry || 0, rz || 0);
    o.castShadow = true; parent.add(o); return o;
  }
  function cone(parent, m, x, y, z, r, h, rx, ry, rz) {
    var o = new THREE.Mesh(new THREE.ConeGeometry(r, h, 14), m);
    o.position.set(x, y, z); o.rotation.set(rx || 0, ry || 0, rz || 0);
    o.castShadow = true; parent.add(o); return o;
  }
  function grp(parent, x, y, z) {
    var g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g;
  }
  function bob(g, amp, speed, phase) {
    var y0 = g.position.y;
    anim.push(function (t) { g.position.y = y0 + Math.sin(t * speed + (phase || 0)) * amp; });
  }
  function sway(g, amp, speed, phase) {
    anim.push(function (t) { g.rotation.z = Math.sin(t * speed + (phase || 0)) * amp; });
  }
  var body = grp(root, 0, 0, 0); parts.body = body;

  function quadruped(parent, fur, belly, headKind, bulk) {
    var g = grp(parent, 0, 0, 0), fm = mat(fur), bm = mat(belly);
    ell(g, fm, 0, 0.62, 0, 0.34 * bulk, 0.30 * bulk, 0.52 * bulk);
    ell(g, bm, 0, 0.52, 0.06, 0.28 * bulk, 0.24 * bulk, 0.44 * bulk);
    var head = grp(g, 0, 0.82, 0.52 * bulk); parts.head = head;
    ell(head, fm, 0, 0, 0, 0.20, 0.19, 0.22);
    ell(head, bm, 0, -0.07, 0.16, 0.13, 0.11, 0.14); // muzzle
    [-1, 1].forEach(function (s) {
      ell(head, mat(0x1a1410, 0.4), s * 0.10, 0.05, 0.16, 0.03, 0.03, 0.03); // eye
      if (headKind === 'bull') {
        cone(head, mat(0xe8e0cc, 0.6), s * 0.26, 0.14, -0.02, 0.045, 0.34, 0, 0, s * -1.15);
        ell(head, fm, s * 0.22, -0.02, -0.04, 0.09, 0.05, 0.05, 0, 0, s * 0.5); // ear
      } else { // lioness / leopard: round ears, no mane
        ell(head, fm, s * 0.13, 0.16, -0.03, 0.06, 0.06, 0.03);
      }
      [-0.30, 0.30].forEach(function (lz) {
        cyl(g, fm, s * 0.20 * bulk, 0.30, lz * bulk, 0.075, 0.06, 0.60);
        box(g, mat(0x3a322a), s * 0.20 * bulk, 0.03, lz * bulk + 0.03, 0.13, 0.06, 0.17);
      });
    });
    var tail = grp(g, 0, 0.78, -0.50 * bulk); parts.tail = tail;
    cyl(tail, fm, 0, -0.22, -0.08, 0.035, 0.025, 0.5, 0.35, 0, 0);
    ell(tail, mat(0x2e2620), 0, -0.46, -0.17, 0.06, 0.09, 0.06);
    sway(tail, 0.25, 1.8);
    anim.push(function (t) { head.rotation.y = Math.sin(t * 0.7) * 0.14; });
    return g;
  }

  function humanoid() {
    var skin = mat(spec.skin, 0.7), cloth = mat(spec.garment), hairM = mat(spec.hair, 0.95);
    var bronze = mat(0xb08a4a, 0.45), bulk = spec.bulk || 1;
    var acc = spec.accessories || [];
    var baseY = 0;
    if (acc.indexOf('leopard') >= 0 || acc.indexOf('lioness') >= 0) {
      var cat = quadruped(body, acc.indexOf('leopard') >= 0 ? 0xc89850 : 0xc8a468,
        0xe8d8b8, 'cat', 1.05);
      cat.rotation.y = Math.PI / 2; // profile stance like the relief
      if (acc.indexOf('leopard') >= 0) { // spots
        for (var i = 0; i < 14; i++)
          ell(cat, mat(0x2e2418), Math.sin(i * 2.7) * 0.26, 0.62 + Math.cos(i * 1.9) * 0.18,
            -0.42 + (i % 7) * 0.14, 0.045, 0.035, 0.045);
      }
      baseY = 0.92; parts.mount = cat;
    }
    if (acc.indexOf('mountainGods') >= 0) {
      [-0.24, 0.24].forEach(function (x) {
        var mg = grp(body, x, 0, 0);
        cone(mg, mat(0x7a6a5c), 0, 0.22, -0.05, 0.30, 0.5); // rock peak
        ell(mg, skin, 0, 0.52, 0.02, 0.13, 0.16, 0.12);     // bowed torso/head mass
        ell(mg, hairM, 0, 0.66, 0.08, 0.10, 0.10, 0.10);
      });
      baseY = 0.72;
    }
    var fig = grp(body, 0, baseY, 0); parts.figure = fig;
    var robe = acc.indexOf('pleatedRobe') >= 0;
    if (robe) {
      cyl(fig, cloth, 0, 0.48, 0, 0.24 * bulk, 0.36 * bulk, 0.96); // long pleated robe
      for (var p = 0; p < 7; p++) {
        var a = (p / 7 - 0.5) * 1.7;
        box(fig, mat(spec.garment), Math.sin(a) * 0.33 * bulk, 0.46, Math.cos(a) * 0.33 * bulk,
          0.035, 0.9, 0.02, 0, a, 0); // pleat ridges
      }
    } else {
      cyl(fig, cloth, 0, 0.78, 0, 0.23 * bulk, 0.27 * bulk, 0.42); // short kilt
      [-1, 1].forEach(function (s) {
        cyl(fig, skin, s * 0.13, 0.30, 0, 0.085, 0.07, 0.58);      // legs
        box(fig, mat(0x8a5a34), s * 0.13, 0.03, 0.07, 0.12, 0.06, 0.26); // upturned shoe
        cone(fig, mat(0x8a5a34), s * 0.13, 0.07, 0.22, 0.05, 0.14, 1.1, 0, 0);
      });
    }
    ell(fig, skin, 0, 1.12, 0, 0.26 * bulk, 0.30, 0.20 * bulk); // torso
    box(fig, cloth, 0, 1.16, 0.10, 0.44 * bulk, 0.44, 0.16, 0.15, 0, 0); // chest garment
    var head = grp(fig, 0, 1.56, 0); parts.head = head;
    ell(head, skin, 0, 0, 0, 0.155, 0.185, 0.16);
    ell(head, hairM, 0, 0.07, -0.07, 0.16, 0.15, 0.13); // hair back
    [-1, 1].forEach(function (s) {
      ell(head, mat(0x1a1410, 0.35), s * 0.055, 0.02, 0.145, 0.022, 0.028, 0.02); // eyes
    });
    if (acc.indexOf('beard') >= 0) ell(head, hairM, 0, -0.14, 0.08, 0.13, 0.17, 0.11);
    if (acc.indexOf('hornedCap') >= 0) {
      cone(head, mat(0xe8dcc0, 0.6), 0, 0.30, -0.01, 0.17, 0.42);
      [-1, 1].forEach(function (s) {
        cone(head, bronze, s * 0.15, 0.22, 0.02, 0.035, 0.20, 0, 0, s * -0.9); // cap horns
        cone(head, bronze, s * 0.16, 0.34, 0.0, 0.03, 0.16, 0, 0, s * -1.1);
      });
    }
    if (acc.indexOf('tallCrown') >= 0) {
      cyl(head, bronze, 0, 0.32, -0.01, 0.17, 0.18, 0.34);
      for (var b = 0; b < 8; b++) {
        var ba = b / 8 * Math.PI * 2;
        box(head, bronze, Math.sin(ba) * 0.17, 0.53, Math.cos(ba) * 0.17, 0.07, 0.09, 0.05, 0, ba, 0);
      }
    }
    var arms = {};
    [-1, 1].forEach(function (s) {
      var arm = grp(fig, s * 0.28 * bulk, 1.34, 0);
      cyl(arm, skin, s * 0.07, -0.20, 0.02, 0.07, 0.06, 0.46, 0.25, 0, s * 0.35);
      ell(arm, skin, s * 0.15, -0.42, 0.08, 0.065, 0.075, 0.065); // hand
      arms[s < 0 ? 'L' : 'R'] = arm;
    });
    parts.armL = arms.L; parts.armR = arms.R;
    // raised blessing / attribute arm for Hebat & Kumarbi grain hand
    if (id === 'hebat' || id === 'kumarbi') arms.R.rotation.z = -2.25;
    if (acc.indexOf('axe') >= 0) {
      var axe = grp(arms.R, 0.15, -0.42, 0.08);
      cyl(axe, mat(0x6a4a2c), 0, 0.22, 0, 0.03, 0.03, 0.62);
      box(axe, bronze, 0.11, 0.46, 0, 0.24, 0.20, 0.035, 0, 0, -0.25);
      arms.R.rotation.z = -0.7; parts.weapon = axe;
    }
    if (acc.indexOf('club') >= 0) {
      var club = grp(arms.R, 0.15, -0.42, 0.08);
      cyl(club, mat(0x5e4630), 0, 0.26, 0, 0.075, 0.04, 0.66);
      arms.R.rotation.z = -2.5; parts.weapon = club; // shouldered/raised mace
    }
    if (acc.indexOf('lightningBundle') >= 0) {
      var bolt = grp(arms.L, -0.15, -0.42, 0.10); parts.aura = bolt;
      var bm2 = new THREE.MeshStandardMaterial({ color: 0xbfe0ff, emissive: 0x5e9fd8, emissiveIntensity: 0.9, roughness: 0.3 });
      [-0.09, 0, 0.09].forEach(function (x, i) {
        cone(bolt, bm2, x, 0.22, 0, 0.035, 0.5, 0, 0, (i - 1) * 0.35);
        cone(bolt, bm2, x * 1.6, -0.16, 0, 0.03, 0.34, Math.PI, 0, (i - 1) * -0.3);
      });
      arms.L.rotation.z = 0.55;
      anim.push(function (t) { bm2.emissiveIntensity = 0.75 + Math.sin(t * 7) * 0.35; });
    }
    if (acc.indexOf('grainEar') >= 0) {
      var grain = grp(arms.R, 0.15, -0.42, 0.08); parts.weapon = grain;
      cyl(grain, mat(0xc8a850, 0.7), 0, 0.18, 0, 0.018, 0.018, 0.4);
      for (var gi = 0; gi < 7; gi++)
        ell(grain, mat(0xd8b85e, 0.65), (gi % 2 ? 0.05 : -0.05), 0.34 + gi * 0.055, 0, 0.04, 0.07, 0.04, 0, 0, gi % 2 ? -0.6 : 0.6);
    }
    if (acc.indexOf('sceptre') >= 0) {
      var sc = grp(arms.L, -0.15, -0.42, 0.08);
      cyl(sc, bronze, 0, 0.1, 0, 0.025, 0.025, 0.85);
      ell(sc, bronze, 0, 0.56, 0, 0.06, 0.08, 0.06);
    }
    bob(fig, 0.018, 1.5);
    anim.push(function (t) { head.rotation.y = Math.sin(t * 0.55) * 0.12; });
    return baseY + 1.95;
  }

  function bullPair() {
    var a = quadruped(body, spec.furA, 0xf0e6d0, 'bull', 1.0);
    a.position.set(-0.42, 0, 0); a.rotation.y = 0.12;
    var b = quadruped(body, spec.furB, 0x6a5e50, 'bull', 1.0);
    b.position.set(0.42, 0, 0); b.rotation.y = -0.12;
    cyl(body, mat(spec.yoke), 0, 0.98, 0.30, 0.035, 0.035, 0.95, 0, 0, Math.PI / 2); // yoke bar
    bob(a, 0.02, 1.6, 0); bob(b, 0.02, 1.6, 1.4);
    return 1.25;
  }

  function stoneGiant() {
    var stone = mat(spec.stone, 0.98), dark = mat(spec.stoneDark, 1.0);
    cyl(body, mat(spec.sea, 0.55), 0, 0.07, 0, 0.85, 0.95, 0.14); // sea disc at feet
    cyl(body, dark, 0, 0.55, 0, 0.42, 0.55, 1.0);                  // submerged column legs
    ell(body, stone, 0, 1.35, 0, 0.52, 0.62, 0.42);                // torso mass
    [-1, 1].forEach(function (s) {
      cyl(body, stone, s * 0.58, 1.15, 0, 0.15, 0.19, 1.05, 0, 0, s * 0.16); // arms
      ell(body, dark, s * 0.68, 0.60, 0.02, 0.17, 0.20, 0.17);              // fists
      ell(body, dark, s * 0.34, 1.78, 0.18, 0.16, 0.14, 0.14);              // shoulder crags
    });
    var head = grp(body, 0, 2.12, 0); parts.head = head;
    ell(head, stone, 0, 0, 0, 0.30, 0.34, 0.28); // blank blind face: no eyes, no mouth
    cone(head, dark, 0.10, 0.38, -0.06, 0.16, 0.34, 0, 0, -0.25); // crag crest
    for (var i = 0; i < 10; i++) // rock facets
      ell(body, i % 2 ? dark : stone, Math.sin(i * 2.4) * 0.46, 0.75 + (i % 5) * 0.30,
        Math.cos(i * 2.4) * 0.36, 0.13, 0.17, 0.11, i, i * 0.7, 0);
    // slow growth pulse: the giant is always taller than yesterday
    anim.push(function (t) {
      var s = 1 + Math.sin(t * 0.45) * 0.012;
      body.scale.set(1, s, 1);
    });
    return 2.55;
  }

  function spellStorm() {
    var cloudM = mat(spec.cloud, 1.0);
    var cloud = grp(body, 0, 1.55, 0); parts.aura = cloud;
    [[0, 0, 0, 0.55], [-0.45, -0.08, 0.05, 0.4], [0.45, -0.06, -0.05, 0.42], [0.1, 0.22, 0, 0.42]]
      .forEach(function (c) { ell(cloud, cloudM, c[0], c[1], c[2], c[3], c[3] * 0.55, c[3] * 0.8); });
    var boltM = new THREE.MeshStandardMaterial({ color: spec.bolt, emissive: 0x6ab0e8, emissiveIntensity: 1.0, roughness: 0.3 });
    var bolt = grp(body, 0, 0.95, 0.08); parts.weapon = bolt;
    cone(bolt, boltM, 0, 0.28, 0, 0.09, 0.62, Math.PI, 0, 0.18);
    cone(bolt, boltM, -0.16, 0.42, 0, 0.055, 0.44, Math.PI, 0, 0.55);
    cone(bolt, boltM, 0.16, 0.42, 0, 0.055, 0.44, Math.PI, 0, -0.55);
    var rainM = mat(spec.rain, 0.4), drops = [];
    for (var i = 0; i < 26; i++) {
      var d = cyl(body, rainM, Math.sin(i * 3.7) * 0.62, 0.4 + (i % 6) * 0.18,
        Math.cos(i * 2.9) * 0.4, 0.008, 0.008, 0.20, 0.22, 0, 0.12);
      drops.push(d);
    }
    anim.push(function (t) {
      boltM.emissiveIntensity = 0.7 + Math.max(0, Math.sin(t * 5.2)) * 0.9;
      drops.forEach(function (d, i) { d.position.y = 0.25 + ((i * 0.17 + t * 0.9) % 1.05); });
      cloud.rotation.y = Math.sin(t * 0.4) * 0.12;
    });
    bob(cloud, 0.04, 0.9);
    return 2.0;
  }

  function artefactCutter() {
    cyl(body, mat(spec.stone, 0.95), 0, 0.14, 0, 0.52, 0.62, 0.28); // basalt plinth
    var blade = grp(body, 0, 0.95, 0); parts.weapon = blade;
    var copper = mat(spec.copper, 0.42), patina = mat(spec.patina, 0.7);
    box(blade, copper, 0, 0, 0, 1.05, 0.30, 0.055, 0, 0, -0.18);   // blade body
    for (var i = 0; i < 11; i++) {                                  // teeth
      var tx = -0.46 + i * 0.092;
      cone(blade, i % 3 ? copper : patina, tx, -0.20 - tx * 0.18, 0, 0.038, 0.13, Math.PI, 0, -0.18);
    }
    ell(blade, patina, -0.30, 0.06, 0.035, 0.14, 0.07, 0.02);      // patina patches
    ell(blade, patina, 0.28, -0.04, 0.035, 0.11, 0.06, 0.02);
    var glow = new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xd88a2e, emissiveIntensity: 0.55, roughness: 0.4 });
    box(body, glow, 0, 1.52, -0.22, 1.5, 0.022, 0.022);            // split horizon line
    parts.aura = blade;
    bob(blade, 0.05, 1.1);
    anim.push(function (t) { blade.rotation.y = Math.sin(t * 0.7) * 0.35; });
    return 1.65;
  }

  var height;
  switch (spec.archetype) {
    case 'humanoid': height = humanoid(); break;
    case 'bull-pair': height = bullPair(); break;
    case 'stone-giant': height = stoneGiant(); break;
    case 'spell-storm': height = spellStorm(); break;
    case 'artefact-cutter': height = artefactCutter(); break;
    default: throw new Error('no builder for ' + spec.archetype);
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
