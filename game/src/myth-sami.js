// Aether Duel — mythology expansion: Sámi (8 cards).
// Plain script like data.js/myth-norse-egypt-japan.js: attaches
// window.AD.MYTH_SAMI in the browser, module.exports under Node.
// Coordinator integration: CARDS append to catalogue (same fields as
// cards.js); FACTIONS merge into data.js FACTIONS; VOICES merge into
// audio.js VOICES; ARENAS palette fields match arenas.js; FUSIONS are
// extra recipes into the existing fusion pool (no new fusion cards);
// buildModel(slug, THREE) returns a living procedural 3D model matching
// the 2D art spec (Group base y=0, faces +Z, userData.idle/parts/meta).
//
// Respect boundary (see docs/myth-sami.md): the Sámi are a living
// Indigenous people of Sápmi, not a vanished "mythology". This set uses
// widely attested historical/folklore figures in dignified form and
// deliberately excludes sacred/identity material as game loot: no noaidi
// drum (goavddis) or drum symbols, no sieidi offering site, no gákti
// costume or copied regional dress patterns, no imitation joik, no
// Sámi-language gibberish, and no eahpáraš (dead-child spirit). Names
// follow North Sámi forms where possible; regional variants are noted
// in the doc because there is no single pan-Sámi pantheon.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes).
// Roster: Common 2, Rare 2, Epic 2, Legendary 2; 6 Units + 1 Spell +
// 1 Artefact. Rarity is deck frequency, not lore rank.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_SAMI = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Sami: { name: 'Sámi', god: 'Beaivi', color: '#5fb8a6',
    hero: { name: 'Langkah Musim', cost: 2,
      desc: 'Pindahkan satu unitmu ke jalur bersebelahan dan sembuhkan 1 HP. Tanpa unit: sembuhkan kristalmu terlemah 2.' } }
};

// Voice = abstract procedural tone only. Explicitly NOT a joik: a joik is
// a living, personal vocal tradition; do not imitate its melody, and do
// not add fake Sámi words. Thunder/wind/aurora are nature sounds.
var VOICES = {
  beaivi:       { f: 220, t: 'sine',     timbre: 'warm clear tone, soft dawn chime; no chant' },
  bajanalmmai:  { f: 82,  t: 'sawtooth', timbre: 'deep elder rumble under distant thunder' },
  mattarahkka:  { f: 165, t: 'triangle', timbre: 'calm maternal warmth, hearth-room quiet' },
  Sami:         { f: 147, t: 'triangle', timbre: 'wind over fell and lake; no joik imitation' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses existing engine keys where behaviour matches; new keys
// (haldiGuard, mattarahkkaGuard, beaiviReturn, bajanThunder, artRainbowBow)
// are flagged in docs with nearest existing fallback for the coordinator.
var RAW = [
  ['ulddat','Ulddat','Tetangga yang Tersembunyi','Sami','Common','Unit',2,2,3,0.6,
    'Perisai: -1 damage pertama','shield',['shield'],'ulddat',0.42,
    'Kau mendengar mereka lebih dulu. Melihatnya hanya bila diizinkan.'],
  ['haldi','Háldi','Penjaga Tempat','Sami','Common','Unit',2,1,4,0.6,
    'Unit segaris -1 damage pertama','haldiGuard',['shield','buff'],'haldi',0.40,
    'Setiap danau dan gunung punya penjaganya. Hormati tempatnya.'],
  ['stallu','Stállu','Raksasa yang Bisa Ditipu','Sami','Rare','Unit',4,4,5,0.6,
    'Amuk: +1 ATK saat terluka','enrage',['enrage','buff'],'stallu',0.38,
    'Kuat dan besar, tapi cerita selalu memberi manusia jalan keluar.'],
  ['guovssahasat','Guovssahasat','Cahaya yang Terdengar','Sami','Rare','Spell',3,0,0,6.3,
    'Musuh segaris -2 ATK 1 ronde','spellFog',['buff'],'spell-aurora',0.36,
    'Diamlah sebentar. Langit sedang bergerak di atas fell.'],
  ['mattarahkka','Máttaráhkká','Ibu Asal','Sami','Epic','Unit',5,3,6,2.6,
    'Sembuhkan kristal 3, unit segaris +1 HP','mattarahkkaGuard',['heal','buff'],'mattarahkka',0.40,
    'Di bawah perapian, kehidupan dijaga sebelum ia terlihat.'],
  ['busur-pelangi','Busur Pelangi','Tanda Sesudah Badai','Sami','Epic','Artefact',4,0,0,8.2,
    'Unit Sámi +1 ATK','artRainbowBow',['buff'],'artefact-rainbow-bow',0.42,
    'Bukan rampasan. Hanya tanda bahwa badai sudah lewat.'],
  ['beaivi','Beaivi','Matahari yang Kembali','Sami','Legendary','Unit',8,5,8,4.4,
    'Sembuhkan kristal 2 dan semua unitmu 2 HP','beaiviReturn',['heal'],'beaivi',0.34,
    'Setelah malam panjang, cahaya kembali untuk semua yang bertahan.'],
  ['bajanalmmai','Bajánalmmái','Penjaga Guntur','Sami','Legendary','Unit',8,7,6,4.2,
    'Guntur: 3 damage ke satu jalur','bajanThunder',['poison'],'bajanalmmai',0.36,
    'Guntur bukan amarah. Ia peringatan dari langit yang tinggi.']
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
  { id: 'titan-aether',   recipe: ['stallu', 'hercules'],    minCombinedCost: 8, energyCost: 1, note: 'Sámi x Olympus: folklore giant + hero of strength' },
  { id: 'leviathan-es',   recipe: ['haldi', 'kepiting-karang'], minCombinedCost: 4, energyCost: 1, note: 'Sámi x Sea: place guardian + reef shell' }
];

// Arena: generic fell/lake landscape only. No sieidi replica, no sacred
// site, no gákti pattern trim, no drum motif. Pillars stay on the rim
// following the lanes, plinths sunk into the floor (arenas.js rules).
var ARENAS = {
  sapmi: {
    id: 'sapmi', name: 'Fell & Danau Sápmi', unlock: 'Menang melawan kubu Sámi',
    sky: { low: [0.08, 0.14, 0.24], mid: [0.20, 0.38, 0.48], top: [0.45, 0.68, 0.72],
           sunDir: [-0.5, 0.28, -0.82], sunCol: [0.85, 0.95, 0.9] },
    fog: { color: 0x24384a, near: 44, far: 135 },
    hemi: [0xd8f0e8, 0x22303a, 1.0],
    sun: [0xe8f4e0, 2.7, -22, 22, -26], fill: [0x7fd8c0, 0.55],
    stone: { h: 200, s: 10, l: 40 }, marble: '#43565e', rock: { h: 205, s: 14, l: 28 },
    trim: 0x9fc8b8, trimEmissive: 0x1e3a30, rune: '150,240,210',
    heart: 0x6fe8c0, heartEmissive: 0x1e9a78, flame: 0xffc078, flameLight: 0xffb45e,
    clouds: 0xd8e8e4, cloudOpacity: 0.4, ambient: 'wisps', pillarH: 1.05, lintel: false,
    props: ['aurora ribbons high in sky shader band (no figures in the lights)',
            'birch trunks with pale bark on rim rocks, sparse and asymmetrical',
            'still lake sheen beyond opponent rim, fell silhouettes behind',
            'distant reindeer herd as small natural silhouettes, never mascots'],
    pillars: 'weathered grey stone with moss in seams, plain capitals, warm brazier flames; no copied dress or drum patterns'
  }
};
var ARENA_LIST = [{ id: 'sapmi', name: ARENAS.sapmi.name, unlock: ARENAS.sapmi.unlock }];

// 2D art + 3D model spec per card. 2D: flat painterly panel, one clear
// subject, UI-typeset text (never baked lettering), restrained glow,
// correct anatomy. Clothing is plain weatherproof wool/leather in muted
// natural colours — never a gákti copy, never regional ribbon patterns,
// never a four-winds cap as costume shorthand.
var MODEL_SPECS = {
  ulddat: { archetype: 'pair', scale: 0.82, robe: 0x4a5a52, robe2: 0x5a4a3e, skin: 0xd8b090, rock: 0x6a747c,
    art2d: 'Two small ulddat half-seen behind a mossy boulder at dusk, heard-before-seen mood; distant reindeer silhouettes; plain muted wool clothes, no gákti.',
    model3d: 'Two small figures peeking either side of a boulder, gentle sway, one raises a hand in warning; tiny reindeer silhouette behind.' },
  haldi: { archetype: 'humanoid', scale: 0.9, robe: 0x3e5a4e, skin: 0xc89878, rock: 0x5e6a72,
    art2d: 'A calm place-guardian standing by a lake stone and birch, hand resting on the stone; landscape larger than the figure.',
    model3d: 'Cloaked guardian beside a standing stone and birch trunk, slow breathing, cloak hem moving like shore grass.' },
  stallu: { archetype: 'humanoid', scale: 1.18, robe: 0x4e4238, skin: 0xc09070, sack: 0x8a7a5e,
    art2d: 'Very large human-like Stállu with a sack over one shoulder at a lake shore, looming but clumsy, no gore, no child victims.',
    model3d: 'Oversized broad figure, sack on shoulder, heavy idle shift from foot to foot; head turns slowly.' },
  guovssahasat: { archetype: 'spell-aurora', scale: 1.0, colours: [0x3fe8a8, 0x2fb8d8, 0x8a6fe8],
    art2d: 'Aurora ribbons over a dark fell and still lake; no faces/souls in the lights, no whistling figure, quiet respectful mood.',
    model3d: 'Three translucent aurora ribbons undulating above a low fell ridge; soft particles, no figures.' },
  mattarahkka: { archetype: 'seated', scale: 1.08, robe: 0x6a4638, skin: 0xd0a080, glow: 0xffa050,
    art2d: 'Dignified elder mother seated by a low hearth inside a turf dwelling, hands open over warmth; no baby, no birth scene, no drum icon.',
    model3d: 'Seated elder with hearth stones and warm point glow, hands hovering, slow protective breathing.' },
  'busur-pelangi': { archetype: 'artefact-rainbow-bow', scale: 1.0, colours: [0xe85a4a, 0xf0a83c, 0x3fb87a, 0x3a8ad8],
    art2d: 'A simple wooden bow held in a rainbow arc of light over wet fell grass after rain; explicitly a game invention, not a sacred object.',
    model3d: 'Floating wooden bow with four thin rainbow light bands arcing above it, slow rotation.' },
  beaivi: { archetype: 'humanoid', scale: 1.3, robe: 0xc8842e, skin: 0xe0b088, glow: 0xffd76a,
    art2d: 'Radiant sun figure with a plain sun disc behind the head, gender-ambiguous (sun gender varies by region), rays over returning light on snow/fell.',
    model3d: 'Tall radiant figure, sun disc halo, ray spokes rotating very slowly, warm particles; cinematic arrival.' },
  bajanalmmai: { archetype: 'humanoid', scale: 1.3, robe: 0x34465e, skin: 0xc89878, glow: 0xbfe0ff,
    art2d: 'Tall elder thunder guardian in storm cloak, one hand raised to gathering cloud, small rainbow arc at the horizon; no Thor hammer clone, no horned helmet.',
    model3d: 'Tall storm-cloaked elder, raised arm, lightning bolt prop and small rainbow arc; cloak billows, cinematic arrival.' }
};

function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }
function emergenceFor(card) {
  var s = { Common: 0.8, Rare: 0.95, Epic: 1.12, Legendary: 1.32 }[card.rarity] || 1;
  return { scale: s, cinematic: card.rarity === 'Legendary' };
}
function validate() {
  var problems = [], counts = {}, types = {};
  CARDS.forEach(function (c) {
    counts[c.rarity] = (counts[c.rarity] || 0) + 1;
    types[c.type] = (types[c.type] || 0) + 1;
    var r = balanceRatio(c);
    if (r < 0.90 || r > 1.10) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
  });
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (k) {
    if (counts[k] !== 2) problems.push(k + ' count ' + counts[k]);
  });
  if (CARDS.length !== 8) problems.push('total ' + CARDS.length);
  if (!types.Spell) problems.push('no spell');
  if (!types.Artefact) problems.push('no artefact');
  return problems;
}

// ---- Procedural 3D (compact, distinct silhouette per card) ----
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown sami card ' + id);
  var root = new THREE.Group(), parts = {}, anim = [];
  function mat(col, o) {
    o = o || {};
    return new THREE.MeshStandardMaterial({ color: col,
      roughness: o.rough != null ? o.rough : 0.85, metalness: 0.02,
      emissive: o.emissive || 0x000000, emissiveIntensity: o.ei || 0,
      transparent: o.opacity != null, opacity: o.opacity != null ? o.opacity : 1 });
  }
  function ell(parent, m, x, y, z, sx, sy, sz) {
    var q = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), m);
    q.position.set(x, y, z); q.scale.set(sx, sy, sz);
    q.castShadow = true; parent.add(q); return q;
  }
  function seg(parent, x1, y1, z1, x2, y2, z2, r, m) {
    var a = new THREE.Vector3(x1, y1, z1), b = new THREE.Vector3(x2, y2, z2);
    var d = b.clone().sub(a), len = d.length();
    var q = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), m);
    q.position.copy(a).add(b).multiplyScalar(0.5);
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    q.castShadow = true; parent.add(q); return q;
  }
  function cone(parent, m, x, y, z, r, h) {
    var q = new THREE.Mesh(new THREE.ConeGeometry(r, h, 18), m);
    q.position.set(x, y, z); q.castShadow = true; parent.add(q); return q;
  }
  function bob(obj, amp, speed) {
    anim.push(function (t) { obj.position.y = Math.sin(t * speed) * amp; });
  }
  function particles(parent, n, col, r, spread, top) {
    var g = new THREE.Group(); parent.add(g);
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2;
      ell(g, mat(col, { emissive: col, ei: 0.7, opacity: 0.85 }),
          Math.cos(a) * spread, 0.25 + (i % 5) / 5 * top, Math.sin(a) * spread * 0.6, r, r, r);
    }
    anim.push(function (t) { g.rotation.y = t * 0.35; });
    return g;
  }
  // Humanoid: robe cone, torso, head, hair cap, arms (pose via armY).
  function figure(parent, x, z, h, robeCol, skinCol, armLift) {
    var g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
    cone(g, mat(robeCol), 0, h * 0.30, 0, h * 0.30, h * 0.62);
    ell(g, mat(robeCol), 0, h * 0.66, 0, h * 0.20, h * 0.20, h * 0.15);
    ell(g, mat(skinCol, { rough: 0.65 }), 0, h * 0.90, 0, h * 0.115, h * 0.13, h * 0.115);
    ell(g, mat(0x3a2e24), 0, h * 0.965, -h * 0.02, h * 0.12, h * 0.075, h * 0.12);
    [-1, 1].forEach(function (s) {
      var lift = (s > 0 && armLift) ? h * 0.95 : h * 0.48;
      seg(g, s * h * 0.17, h * 0.72, 0, s * h * 0.34, lift, h * 0.06, h * 0.045, mat(robeCol));
      ell(g, mat(skinCol), s * h * 0.34, lift, h * 0.06, h * 0.045, h * 0.045, h * 0.045);
    });
    anim.push(function (t) { g.rotation.z = Math.sin(t * 0.9 + x * 3) * 0.02; });
    return g;
  }
  function reindeer(parent, x, z, s) {
    var m = mat(0x7a6a58), g = new THREE.Group();
    g.position.set(x, 0, z); parent.add(g);
    ell(g, m, 0, 0.62 * s, 0, 0.42 * s, 0.24 * s, 0.20 * s);
    seg(g, 0.34 * s, 0.72 * s, 0, 0.52 * s, 0.95 * s, 0, 0.07 * s, m);
    ell(g, m, 0.58 * s, 0.98 * s, 0, 0.14 * s, 0.10 * s, 0.09 * s);
    [-1, 1].forEach(function (sd) {
      seg(g, 0.52 * s, 1.05 * s, sd * 0.05 * s, 0.40 * s, 1.38 * s, sd * 0.16 * s, 0.018 * s, mat(0xd8cbb2));
      seg(g, 0.46 * s, 1.22 * s, sd * 0.11 * s, 0.58 * s, 1.34 * s, sd * 0.20 * s, 0.014 * s, mat(0xd8cbb2));
      [-0.28, 0.28].forEach(function (lx) {
        seg(g, lx * s, 0.45 * s, sd * 0.11 * s, lx * s, 0, sd * 0.11 * s, 0.035 * s, m);
      });
    });
    return g;
  }

  var body = new THREE.Group(); root.add(body); parts.body = body;
  var height = 1.6;

  if (id === 'ulddat') {
    ell(body, mat(spec.rock, { rough: 1 }), 0, 0.42, -0.05, 0.62, 0.48, 0.45);
    ell(body, mat(0x5a7a52, { rough: 1 }), -0.18, 0.82, 0.05, 0.34, 0.10, 0.26);
    figure(body, -0.72, 0.18, 1.05, spec.robe, spec.skin, true);
    figure(body, 0.72, 0.10, 0.95, spec.robe2, spec.skin, false);
    reindeer(body, 0.15, -0.85, 0.8);
    height = 1.25;
  } else if (id === 'haldi') {
    ell(body, mat(spec.rock, { rough: 1 }), 0.55, 0.55, -0.15, 0.34, 0.58, 0.30);
    seg(body, -0.62, 0, -0.35, -0.58, 1.7, -0.35, 0.05, mat(0xe8e2d4));
    ell(body, mat(0x6a8a5a), -0.58, 1.82, -0.35, 0.42, 0.30, 0.34);
    figure(body, -0.05, 0.12, 1.45, spec.robe, spec.skin, false);
    particles(body, 14, 0x9fe8c8, 0.03, 0.8, 0.9);
    height = 2.0;
  } else if (id === 'stallu') {
    var st = figure(body, 0, 0, 1.85, spec.robe, spec.skin, false);
    st.scale.x = 1.35;
    ell(body, mat(spec.sack), 0.62, 1.28, -0.18, 0.34, 0.42, 0.30);
    seg(body, 0.30, 1.55, 0, 0.58, 1.62, -0.12, 0.035, mat(0x5e4e38));
    anim.push(function (t) { body.rotation.z = Math.sin(t * 0.6) * 0.025; });
    height = 1.95;
  } else if (id === 'guovssahasat') {
    cone(body, mat(0x2e3e4a, { rough: 1 }), -0.55, 0.28, -0.3, 0.85, 0.56);
    cone(body, mat(0x36485a, { rough: 1 }), 0.6, 0.22, -0.35, 0.75, 0.44);
    spec.colours.forEach(function (col, i) {
      var band = new THREE.Mesh(
        new THREE.TorusGeometry(0.95 - i * 0.16, 0.055, 8, 48, Math.PI * 0.92),
        mat(col, { emissive: col, ei: 0.85, opacity: 0.55 }));
      band.position.set(0, 0.55 + i * 0.14, -0.12 - i * 0.06);
      band.rotation.z = Math.PI * 0.04;
      body.add(band);
      anim.push(function (t) { band.rotation.x = Math.sin(t * 0.7 + i) * 0.10; });
    });
    particles(body, 22, 0x9ff0d0, 0.028, 0.95, 1.4);
    bob(body, 0.03, 0.8);
    height = 1.85;
  } else if (id === 'mattarahkka') {
    cone(body, mat(spec.robe), 0, 0.34, -0.08, 0.52, 0.72);
    ell(body, mat(spec.robe), 0, 0.82, -0.05, 0.30, 0.28, 0.22);
    ell(body, mat(spec.skin, { rough: 0.65 }), 0, 1.22, 0, 0.16, 0.18, 0.16);
    ell(body, mat(0xb8b0a4), 0, 1.34, -0.03, 0.17, 0.10, 0.17);
    [-1, 1].forEach(function (s) {
      seg(body, s * 0.26, 0.92, 0, s * 0.34, 0.52, 0.34, 0.06, mat(spec.robe));
      ell(body, mat(spec.skin), s * 0.34, 0.50, 0.36, 0.06, 0.06, 0.06);
    });
    for (var i = 0; i < 7; i++) {
      var a = i / 7 * Math.PI * 2;
      ell(body, mat(0x5e646c, { rough: 1 }), Math.cos(a) * 0.34, 0.10, 0.48 + Math.sin(a) * 0.22, 0.11, 0.09, 0.11);
    }
    ell(body, mat(spec.glow, { emissive: spec.glow, ei: 1.2, opacity: 0.9 }), 0, 0.24, 0.48, 0.20, 0.13, 0.16);
    particles(body, 16, 0xffc890, 0.03, 0.55, 0.8);
    height = 1.5;
  } else if (id === 'busur-pelangi') {
    var bow = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.045, 10, 40, Math.PI * 1.05),
      mat(0x7a5a38, { rough: 0.8 }));
    bow.position.set(0, 0.85, 0); bow.rotation.z = -Math.PI * 0.52;
    bow.castShadow = true; body.add(bow); parts.bow = bow;
    seg(body, -0.10, 1.42, 0, -0.10, 0.30, 0, 0.012, mat(0xe8e0cc));
    spec.colours.forEach(function (col, i) {
      var arc = new THREE.Mesh(new THREE.TorusGeometry(0.92 - i * 0.09, 0.028, 8, 48, Math.PI),
        mat(col, { emissive: col, ei: 0.6, opacity: 0.8 }));
      arc.position.set(0, 0.42, -0.18 - i * 0.03); body.add(arc);
    });
    ell(body, mat(0x5a7a52, { rough: 1 }), 0, 0.06, 0, 0.75, 0.10, 0.45);
    bob(body, 0.05, 1.1);
    anim.push(function (t) { body.rotation.y = Math.sin(t * 0.7) * 0.3; });
    height = 1.7;
  } else if (id === 'beaivi') {
    var disc = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.06, 36),
      mat(spec.glow, { emissive: spec.glow, ei: 0.9, rough: 0.4 }));
    disc.rotation.x = Math.PI / 2; disc.position.set(0, 1.62, -0.28);
    body.add(disc); parts.disc = disc;
    var rays = new THREE.Group(); rays.position.set(0, 1.62, -0.30); body.add(rays);
    for (var ri = 0; ri < 12; ri++) {
      var ra = ri / 12 * Math.PI * 2;
      seg(rays, Math.cos(ra) * 0.58, Math.sin(ra) * 0.58, 0,
          Math.cos(ra) * 0.80, Math.sin(ra) * 0.80, 0, 0.022,
          mat(spec.glow, { emissive: spec.glow, ei: 0.8 }));
    }
    anim.push(function (t) { rays.rotation.z = t * 0.12; });
    figure(body, 0, 0.10, 1.65, spec.robe, spec.skin, true);
    particles(body, 26, 0xffe0a0, 0.035, 0.9, 1.5);
    height = 2.5;
  } else if (id === 'bajanalmmai') {
    figure(body, 0, 0, 1.80, spec.robe, spec.skin, true);
    ell(body, mat(0xd8d2c8), 0, 1.48, 0.13, 0.13, 0.24, 0.08); // elder beard
    // Lightning bolt prop beside raised hand (not a hammer).
    var boltM = mat(spec.glow, { emissive: spec.glow, ei: 1.1 });
    seg(body, 0.72, 2.05, 0.10, 0.56, 1.62, 0.10, 0.045, boltM);
    seg(body, 0.56, 1.62, 0.10, 0.74, 1.60, 0.10, 0.045, boltM);
    seg(body, 0.74, 1.60, 0.10, 0.54, 1.18, 0.10, 0.045, boltM);
    [0xe85a4a, 0xf0a83c, 0x3fb87a].forEach(function (col, i) {
      var arc = new THREE.Mesh(new THREE.TorusGeometry(0.95 - i * 0.08, 0.024, 8, 48, Math.PI),
        mat(col, { emissive: col, ei: 0.5, opacity: 0.75 }));
      arc.position.set(-0.15, 0.30, -0.42 - i * 0.03); body.add(arc);
    });
    ell(body, mat(0x46566a, { rough: 1, opacity: 0.92 }), 0.35, 2.28, -0.25, 0.62, 0.20, 0.34);
    particles(body, 20, 0xbfe0ff, 0.03, 0.9, 1.6);
    height = 2.5;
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
