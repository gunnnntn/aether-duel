// Aether Duel — expansion mythology: Vietnamese (8 cards).
// Plain script like data.js/arenas.js/models.js: attaches window.AD.MYTH_VIETNAMESE
// in the browser, module.exports under Node. Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js exactly).
//              Art paths are specs to paint: assets/art/<slug>.jpg (raw panel,
//              no baked text), assets/cards/<slug>.jpg (framed, UI-typeset).
//   FACTIONS-> merge into data.js FACTIONS (hero power included).
//   VOICES  -> merge into audio.js VOICES map (same {f,t} shape + timbre note).
//   ARENAS  -> palette fields match arenas.js ARENAS entries; props/pillars
//              notes say what to build on the existing rim/plinth system.
//   FUSIONS -> extra recipes into the existing fusion pool (no new cards).
//   buildModel(slug, THREE) -> procedural 3D model matching ART_SPECS:
//              THREE.Group base at y=0, faces +Z, userData.idle(t)/parts/meta.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-vietnamese.md). Roster: Common 2, Rare 2, Epic 2, Legendary 2;
// 6 Units + 1 Spell + 1 Artefact. Rarity is deck frequency, not lore rank
// (Kim Quy is a revered envoy placed Common as a defensive utility body).
// Respect: Lạc Long Quân/Âu Cơ are ancestral parents (con Rồng cháu Tiên),
// Sơn Tinh is a worshipped mountain saint, Pháp Vũ a Tứ Pháp rain goddess —
// dignified depictions, no caricature, no sacred text baked into art, no
// literal egg-sac comedy, no western winged dragon, no modern áo dài passed
// off as ancient dress. Variants and sources: docs/myth-vietnamese.md.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_VIETNAMESE = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Vietnamese: { name: 'Vietnam', god: 'Lạc Long Quân & Âu Cơ', color: '#2e9e7b',
    hero: { name: 'Con Rồng Cháu Tiên', cost: 2,
      desc: 'Gunung & laut: sembuhkan kristalmu terlemah 2 dan unitmu terlemah +1 HP. Tanpa unit: sembuhkan kristal 3.' } }
};

var VOICES = {
  'lac-long-quan': { f: 98,  t: 'triangle', timbre: 'deep calm sea-lord baritone, slow tide swell' },
  'au-co':         { f: 220, t: 'sine',     timbre: 'warm maternal soprano, mountain-wind softness' },
  Vietnamese:      { f: 165, t: 'triangle', timbre: 'warm, riverine, unhurried' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses engine keys where behaviour matches (shield, spellWave,
// nagaBlast); new keys phapVuRain/artKimQuyCrossbow/sonTinhWall/
// lacLongTide/auCoBless need engine cases — fallbacks in the doc.
var RAW = [
  ['kim-quy','Kim Quy','Utusan Thanh Giang','Vietnamese','Common','Unit',2,1,4,0.8,
    'Perisai: -1 damage pertama','shield',['shield'],'golden-turtle',0.46,
    'Ia datang dari sungai membawa kabar yang tidak ingin didengar raja.'],
  ['phap-vu','Pháp Vũ','Dewi Hujan Tứ Pháp','Vietnamese','Common','Unit',2,2,2,1.0,
    'Hujan berkah: unit segaris +1 HP','phapVuRain',['heal','buff'],'rain-goddess',0.36,
    'Sawah tidak meminta banyak. Cukup hujan yang datang tepat waktu.'],
  ['banjir-tahunan','Banjir Tahunan','Amarah Thủy Tinh','Vietnamese','Rare','Spell',3,0,0,6.4,
    '2 damage + dorong mundur satu jalur','spellWave',['pull'],'spell-annual-flood',0.48,
    'Setiap tahun air itu kembali, menagih janji lama.'],
  ['no-than-kim-quy','Nỏ Thần Kim Quy','Linh Quang Kim Trảo Thần Nỏ','Vietnamese','Rare','Artefact',4,0,0,8.2,
    'Unit Vietnam +1 ATK','artKimQuyCrossbow',['buff'],'artefact-golden-claw-crossbow',0.44,
    'Satu cakar emas jadi pemicu. Satu tembakan jadi legenda.'],
  ['son-tinh','Sơn Tinh','Tản Viên Sơn Thánh','Vietnamese','Epic','Unit',6,4,8,2.2,
    'Naikkan gunung: unit segaris perisai','sonTinhWall',['shield','buff'],'mountain-lord',0.38,
    'Air boleh naik setinggi apa pun. Gunungnya naik lebih dulu.'],
  ['thuy-tinh','Thủy Tinh','Penguasa Air','Vietnamese','Epic','Unit',6,6,5,2.4,
    'Gelombang: 2 damage satu jalur','nagaBlast',['pull'],'water-lord',0.38,
    'Ia kalah sekali. Ia tidak pernah benar-benar pergi.'],
  ['lac-long-quan','Lạc Long Quân','Bapak Naga Laut','Vietnamese','Legendary','Unit',8,6,7,4.4,
    'Pasang naga: 2 damage satu jalur, tarik 1 kartu','lacLongTide',['draw','pull'],'dragon-lord',0.36,
    'Lima puluh anak ikut ke laut. Laut pun jadi rumah.'],
  ['au-co','Âu Cơ','Ibu Tiên Gunung','Vietnamese','Legendary','Unit',8,5,8,4.6,
    'Berkat seratus anak: sembuh kristal 3, unitmu +1 HP','auCoBless',['heal','buff'],'fairy-mother',0.36,
    'Lima puluh anak ikut ke gunung. Gunung pun jadi asal-usul.']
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

// 2D art direction per card: composition/palette/motifs + hard don'ts.
// Painted panel, tall crop, subject at artFocus, no baked text/letters.
var ART_SPECS = {
  'kim-quy': { composition: 'Great golden turtle rising calmly from a Red River surface at dawn, head raised as a speaking envoy, Cổ Loa spiral rampart far behind', palette: ['antique gold', 'river jade', 'dawn rose'], motifs: ['Đông Sơn bronze spiral on shell rim', 'lotus leaves'], avoid: ['cute pet turtle', 'cartoon smile', 'sword in mouth'] },
  'phap-vu': { composition: 'Rain goddess standing above flooded rice terraces, hands open releasing fine rain, cloud bank behind', palette: ['jade', 'rain silver', 'rice green'], motifs: ['Tứ Pháp cloud scrollwork', 'young rice shoots'], avoid: ['modern áo dài as ancient dress', 'sexualised pose', 'Buddha statue copy'] },
  'banjir-tahunan': { composition: 'Monsoon flood wave cresting toward three rounded mountain peaks, rain streaks, dikes holding below; no people in peril', palette: ['deep teal', 'storm grey', 'foam white'], motifs: ['Tản Viên three peaks', 'earthen dike'], avoid: ['drowning victims', 'destroyed village gore'] },
  'no-than-kim-quy': { composition: 'Great bronze-and-wood crossbow on a citadel stand, golden claw trigger glowing at centre, volley of bronze bolts arcing skyward', palette: ['bronze', 'dark wood', 'gold accent'], motifs: ['Đông Sơn drum ring pattern on stock', 'Cổ Loa rampart'], avoid: ['modern rifle parts', 'Chinese repeating-crossbow copy'] },
  'son-tinh': { composition: 'Mountain lord on Tản Viên summit raising one hand as peaks and dike walls rise against floodwater below', palette: ['forest green', 'earth brown', 'bronze'], motifs: ['three parasol-rounded peaks', 'bamboo barrier'], avoid: ['generic wizard hat', 'muscle-barbarian caricature'] },
  'thuy-tinh': { composition: 'Water lord standing on a cresting wave, rain and wind spiralling, gaze toward distant mountain — proud and grieving, not monstrous', palette: ['dark teal', 'sea foam', 'storm violet'], motifs: ['river creatures in wave curls', 'monsoon rain'], avoid: ['demon horns', 'villain grin', 'trident (not his attribute)'] },
  'lac-long-quan': { composition: 'Dignified dragon lord in human form at the shore, long wingless sea-dragon coil rising from waves behind him, fifty distant lights on the water', palette: ['sea jade', 'bronze gold', 'deep blue'], motifs: ['whiskered East-Asian dragon, no wings', 'Đông Sơn boat pattern'], avoid: ['western winged dragon', 'imperial Chinese emperor costume copy'] },
  'au-co': { composition: 'Immortal mountain mother in flowing layered robes above misted peaks, white crane circling, fifty small warm lights on the slopes below', palette: ['pearl white', 'soft gold', 'mountain mist blue'], motifs: ['crane (variant retelling)', 'hundred-children lights, symbolic'], avoid: ['literal egg sac', 'pin-up fairy', 'modern áo dài as ancient dress'] }
};

// Cross-mythology fusion recipes into the existing fusion pool.
var FUSIONS = [
  { id: 'leviathan-es', recipe: ['thuy-tinh', 'kraken'], minCombinedCost: 8, energyCost: 1, note: 'Vietnamese x Sea: water lord + deep king' },
  { id: 'griffin-badai', recipe: ['au-co', 'pegasus'], minCombinedCost: 8, energyCost: 1, note: 'Vietnamese x Olympus: crane-mother + winged horse' }
];

var ARENAS = {
  'tan-vien': {
    id: 'tan-vien', name: 'Tản Viên & Sungai Merah', unlock: 'Menang melawan kubu Vietnam',
    sky: { low: [0.42, 0.52, 0.44], mid: [0.78, 0.84, 0.66], top: [0.98, 0.90, 0.70],
           sunDir: [-0.5, 0.38, -0.79], sunCol: [1.0, 0.86, 0.58] },
    fog: { color: 0x7a9a7e, near: 44, far: 132 },
    hemi: [0xe8f2d8, 0x3e4a38, 1.08],
    sun: [0xffe4ae, 3.0, -22, 26, -26], fill: [0x9fd8c8, 0.5],
    stone: { h: 110, s: 12, l: 40 }, marble: '#4e5e4a', rock: { h: 120, s: 14, l: 30 },
    trim: 0xb08a3e, trimEmissive: 0x4a3205, rune: '190,240,200',
    heart: 0x5ed8a8, heartEmissive: 0x1e9e6e, flame: 0xffb45e, flameLight: 0xffc078,
    clouds: 0xeef2e2, cloudOpacity: 0.5, ambient: 'wisps', pillarH: 1.05, lintel: true,
    props: ['three parasol-rounded Tản Viên peaks beyond opponent rim',
            'terraced rice steps + flooded mirror paddies at floor edge',
            'Đông Sơn bronze drum disc on lintel (geometric ring motif only, no text)',
            'bamboo clusters and dike walls on rim rocks, river band behind player crystals'],
    pillars: 'mossy grey-green stone, bronze trim, warm brazier flames; lintel carries the bronze drum disc'
  }
};
var ARENA_LIST = [{ id: 'tan-vien', name: ARENAS['tan-vien'].name, unlock: ARENAS['tan-vien'].unlock }];

function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }
function emergenceFor(card) {
  if (card.rarity === 'Legendary') return { scale: 1.45, arrival: 'cinematic', particles: 'large', camera: 'zoom-shake' };
  if (card.rarity === 'Epic') return { scale: 1.18, arrival: 'dramatic', particles: 'medium', camera: 'push-in' };
  if (card.rarity === 'Rare') return { scale: 0.95, arrival: 'clear', particles: 'small', camera: 'none' };
  return { scale: 0.78, arrival: 'simple', particles: 'tiny', camera: 'none' };
}
function validate() {
  var problems = [], seen = {}, counts = { Common: 0, Rare: 0, Epic: 0, Legendary: 0, Unit: 0, Spell: 0, Artefact: 0 };
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    counts[c.rarity]++; counts[c.type]++;
  });
  if (CARDS.length !== 8 || counts.Common !== 2 || counts.Rare !== 2 || counts.Epic !== 2 || counts.Legendary !== 2)
    problems.push('rarity split wrong');
  if (counts.Unit !== 6 || counts.Spell !== 1 || counts.Artefact !== 1)
    problems.push('type split wrong');
  return problems;
}

// ---- 3D model specs (colours match ART_SPECS palettes) ----
var MODEL_SPECS = {
  'kim-quy':        { archetype: 'turtle', shell: 0xb08a3e, skin: 0x8a9a5e, accent: 0xe8c86a },
  'phap-vu':        { archetype: 'humanoid', skin: 0xe8c0a0, garment: 0x3e8a6e, hair: 0x241a14, female: true, accessories: ['rainAura', 'cloudSash'] },
  'banjir-tahunan': { archetype: 'spell-flood', water: 0x1e5a6e, foam: 0xeef4f0 },
  'no-than-kim-quy':{ archetype: 'artefact-crossbow', bronze: 0x9a7434, wood: 0x4a3626, accent: 0xe8c86a },
  'son-tinh':       { archetype: 'humanoid', skin: 0xc89878, garment: 0x3e5e34, hair: 0x1e1812, bulk: 1.12, accessories: ['peakAura', 'staff'] },
  'thuy-tinh':      { archetype: 'humanoid', skin: 0xb8c8c0, garment: 0x1e4a5e, hair: 0x14202a, bulk: 1.05, accessories: ['waveBase', 'rainAura'] },
  'lac-long-quan':  { archetype: 'dragon-lord', skin: 0xd8a880, garment: 0x1e5e52, hair: 0x181210, bulk: 1.1, scales: 0x2e8a72, accent: 0xe8c86a },
  'au-co':          { archetype: 'humanoid', skin: 0xf0d0b0, garment: 0xf2ead8, hair: 0x241a14, female: true, accessories: ['crane', 'lightOrbs', 'cloudSash'] }
};

// ---- procedural 3D builder (THREE passed in, never imported) ----
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown Vietnamese card: ' + id);
  var root = new THREE.Group(), parts = {}, anim = [];
  function mat(c, rough, metal) {
    return new THREE.MeshStandardMaterial({ color: c, roughness: rough == null ? 0.75 : rough, metalness: metal || 0 });
  }
  function add(parent, geo, material, x, y, z, rx, ry, rz) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    parent.add(m); return m;
  }
  function ell(parent, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    var m = add(parent, new THREE.SphereGeometry(1, 20, 14), material, x, y, z, rx, ry, rz);
    m.scale.set(sx, sy, sz); return m;
  }
  function grp(parent, x, y, z) { var g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0); parent.add(g); return g; }
  function bob(obj, amp, speed, phase) {
    var y0 = obj.position.y;
    anim.push(function (t) { obj.position.y = y0 + Math.sin(t * speed + (phase || 0)) * amp; });
  }
  function rainAura(parent, colour, n, radius, height) {
    var g = grp(parent, 0, 0, 0), drops = [], m = mat(colour, 0.3);
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, d = ell(g, m, Math.cos(a) * radius, (i % 7) / 7 * height + 0.3, Math.sin(a) * radius, 0.022, 0.09, 0.022);
      drops.push({ m: d, off: (i % 7) / 7 });
    }
    anim.push(function (t) { drops.forEach(function (d) { d.m.position.y = 0.3 + ((d.off + t * 0.35) % 1) * height; }); });
    return g;
  }
  function humanoid() {
    var body = grp(root, 0, 0, 0), bulk = spec.bulk || 0.95;
    var skin = mat(spec.skin, 0.65), cloth = mat(spec.garment, 0.85), hairM = mat(spec.hair, 0.9);
    // layered robe: flared skirt cone + torso, sash band (no modern áo dài cut)
    add(body, new THREE.CylinderGeometry(0.30 * bulk, 0.52 * bulk, 1.05, 18), cloth, 0, 0.53, 0);
    ell(body, cloth, 0, 1.22, 0, 0.34 * bulk, 0.42, 0.26 * bulk);
    add(body, new THREE.TorusGeometry(0.32 * bulk, 0.045, 10, 24), mat(0xb08a3e, 0.5, 0.5), 0, 1.02, 0, Math.PI / 2);
    var head = grp(body, 0, 1.78, 0); parts.head = head;
    ell(head, skin, 0, 0, 0, 0.21, 0.25, 0.22);
    ell(head, hairM, 0, 0.10, -0.05, 0.23, 0.20, 0.23);           // hair cap
    ell(head, hairM, 0, 0.30, -0.10, 0.11, 0.11, 0.11);           // topknot/bun
    if (spec.female) ell(body, hairM, 0, 1.30, -0.26, 0.20, 0.52, 0.09); // long back hair
    [-1, 1].forEach(function (s) {
      var arm = grp(body, s * 0.36 * bulk, 1.42, 0);
      add(arm, new THREE.CylinderGeometry(0.09, 0.13, 0.62, 12), cloth, s * 0.10, -0.26, 0.04, 0.25, 0, s * 0.35);
      ell(arm, skin, s * 0.24, -0.55, 0.14, 0.075, 0.09, 0.075);
      if (s < 0) parts.armL = arm; else parts.armR = arm;
      anim.push(function (t) { arm.rotation.x = Math.sin(t * 1.4 + (s > 0 ? Math.PI : 0)) * 0.10; });
    });
    var acc = spec.accessories || [];
    if (acc.indexOf('staff') >= 0) {
      var staff = grp(body, 0.62, 0, 0.18); parts.weapon = staff;
      add(staff, new THREE.CylinderGeometry(0.035, 0.045, 1.9, 10), mat(0x4a3626, 0.8), 0, 0.95, 0);
      add(staff, new THREE.ConeGeometry(0.13, 0.34, 8), mat(0x5e7a4a, 0.9), 0, 2.02, 0); // peak finial
    }
    if (acc.indexOf('peakAura') >= 0) {
      var peaks = grp(root, 0, 0, -0.55); parts.aura = peaks;
      [[-0.75, 0.75], [0, 1.05], [0.75, 0.75]].forEach(function (p) {
        add(peaks, new THREE.ConeGeometry(0.52, p[1] * 1.7, 10), mat(0x4a6a42, 0.95), p[0], p[1] * 0.85, 0);
      });
    }
    if (acc.indexOf('waveBase') >= 0) {
      var wave = grp(root, 0, 0.10, 0); parts.aura = wave;
      for (var i = 0; i < 9; i++) {
        var a = i / 9 * Math.PI * 2;
        ell(wave, mat(0x2e7a8e, 0.35), Math.cos(a) * 0.62, 0.10 + (i % 3) * 0.07, Math.sin(a) * 0.62, 0.24, 0.13, 0.18, 0, -a, 0.4);
      }
      anim.push(function (t) { wave.rotation.y = t * 0.7; });
    }
    if (acc.indexOf('rainAura') >= 0) parts.rain = rainAura(body, 0x9fd8e8, 26, 0.72, 1.9);
    if (acc.indexOf('cloudSash') >= 0) {
      var sash = grp(body, 0, 1.15, -0.30); parts.sash = sash;
      [-0.45, 0, 0.45].forEach(function (x) { ell(sash, mat(0xeef2f0, 0.9), x, Math.abs(x) * -0.2, 0, 0.30, 0.13, 0.16); });
      bob(sash, 0.05, 1.1);
    }
    if (acc.indexOf('crane') >= 0) {
      var crane = grp(body, -0.85, 2.05, -0.15); parts.crane = crane;
      var white = mat(0xf4f1ea, 0.8);
      ell(crane, white, 0, 0, 0, 0.30, 0.13, 0.14);
      add(crane, new THREE.CylinderGeometry(0.035, 0.05, 0.42, 8), white, 0.34, 0.14, 0, 0, 0, -0.9);
      ell(crane, white, 0.52, 0.28, 0, 0.09, 0.08, 0.08);
      add(crane, new THREE.ConeGeometry(0.035, 0.24, 8), mat(0x2a2a2a, 0.6), 0.68, 0.26, 0, 0, 0, -Math.PI / 2);
      var wings = [-1, 1].map(function (s) {
        var w = grp(crane, 0, 0.06, s * 0.08);
        ell(w, white, -0.05, 0.10, s * 0.42, 0.34, 0.035, 0.46, s * 0.25, 0, 0);
        return w;
      });
      anim.push(function (t) { wings.forEach(function (w, i) { w.rotation.x = Math.sin(t * 3.2) * 0.45 * (i ? 1 : -1); }); });
      bob(crane, 0.09, 1.6);
    }
    if (acc.indexOf('lightOrbs') >= 0) {
      var orbs = grp(body, 0, 0.4, 0); parts.aura = orbs;
      for (var j = 0; j < 14; j++) {
        var b = j / 14 * Math.PI * 2;
        ell(orbs, mat(0xffd98a, 0.25), Math.cos(b) * 0.95, (j % 4) * 0.32, Math.sin(b) * 0.95, 0.045, 0.045, 0.045);
      }
      anim.push(function (t) { orbs.rotation.y = t * 0.45; });
    }
    bob(body, 0.035, 1.25);
    return 2.1;
  }
  function turtle() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    var shell = mat(spec.shell, 0.45, 0.55), skin = mat(spec.skin, 0.7), gold = mat(spec.accent, 0.35, 0.7);
    ell(body, shell, 0, 0.52, -0.08, 0.78, 0.46, 0.95);                       // domed shell
    add(body, new THREE.TorusGeometry(0.80, 0.07, 10, 32), gold, 0, 0.38, -0.08, Math.PI / 2); // bronze rim
    for (var i = 0; i < 7; i++) {                                              // shell plates
      var a = (i / 6 - 0.5) * 1.7;
      ell(body, gold, Math.sin(a) * 0.55, 0.92 - Math.abs(a) * 0.18, -0.08 + Math.cos(a) * 0.28 - 0.28, 0.20, 0.07, 0.26);
    }
    var head = grp(body, 0, 0.72, 0.92); parts.head = head;                    // raised envoy head
    add(head, new THREE.CylinderGeometry(0.13, 0.18, 0.5, 12), skin, 0, -0.12, -0.12, 0.7);
    ell(head, skin, 0, 0.08, 0.08, 0.20, 0.17, 0.26);
    [-1, 1].forEach(function (s) {
      ell(head, mat(0x1a1410, 0.4), s * 0.11, 0.15, 0.26, 0.035, 0.035, 0.035); // eyes
      ell(body, skin, s * 0.72, 0.22, 0.55, 0.20, 0.13, 0.30, 0, s * 0.4, 0);  // front flippers/legs
      ell(body, skin, s * 0.72, 0.22, -0.68, 0.20, 0.13, 0.30, 0, -s * 0.4, 0);
    });
    var water = grp(root, 0, 0.06, 0); parts.aura = water;
    add(water, new THREE.TorusGeometry(1.05, 0.06, 10, 36), mat(0x3a9a8e, 0.3), 0, 0, 0, Math.PI / 2);
    anim.push(function (t) { water.scale.setScalar(1 + Math.sin(t * 1.8) * 0.05); head.rotation.y = Math.sin(t * 0.8) * 0.14; });
    bob(body, 0.04, 1.1);
    return 0.95;
  }
  function dragonLord() {
    var h = humanoid();
    var coil = grp(root, 0, 0, -0.85); parts.tail = coil;
    var scales = mat(spec.scales, 0.5), gold = mat(spec.accent, 0.4, 0.6);
    for (var i = 0; i < 11; i++) {                                             // wingless serpent coil
      var a = i / 10 * Math.PI * 1.55, r = 0.95 - i * 0.045;
      ell(coil, scales, Math.cos(a) * r, 0.35 + i * 0.17, Math.sin(a) * r * 0.55, 0.21 - i * 0.008, 0.19 - i * 0.007, 0.21 - i * 0.008);
      add(coil, new THREE.ConeGeometry(0.07, 0.20, 6), gold, Math.cos(a) * r, 0.58 + i * 0.17, Math.sin(a) * r * 0.55 - 0.10, -0.5);
    }
    var dHead = grp(coil, Math.cos(Math.PI * 1.55) * 0.5, 2.25, Math.sin(Math.PI * 1.55) * 0.28);
    parts.dragonHead = dHead;
    ell(dHead, scales, 0, 0, 0.10, 0.24, 0.22, 0.38);                          // long snout
    [-1, 1].forEach(function (s) {
      add(dHead, new THREE.ConeGeometry(0.05, 0.34, 6), gold, s * 0.14, 0.28, -0.08, -0.6, 0, s * 0.35); // horns
      add(dHead, new THREE.CylinderGeometry(0.012, 0.012, 0.55, 6), gold, s * 0.22, -0.02, 0.38, 1.2, 0, s * 0.7); // whiskers
      ell(dHead, mat(0xffe9a8, 0.3), s * 0.15, 0.10, 0.30, 0.045, 0.045, 0.045);
    });
    anim.push(function (t) { coil.rotation.y = Math.sin(t * 0.9) * 0.10; dHead.rotation.y = Math.sin(t * 0.7) * 0.18; });
    return h + 0.35;
  }
  function crossbow() {
    var body = grp(root, 0, 0.75, 0); parts.weapon = body;
    var bronze = mat(spec.bronze, 0.4, 0.7), wood = mat(spec.wood, 0.8), gold = mat(spec.accent, 0.3, 0.8);
    add(body, new THREE.BoxGeometry(0.20, 0.22, 1.55), wood, 0, 0, 0);                    // stock
    add(body, new THREE.BoxGeometry(1.85, 0.13, 0.16), bronze, 0, 0.10, 0.62, 0, 0, 0);    // bow limbs
    [-1, 1].forEach(function (s) {
      add(body, new THREE.BoxGeometry(0.55, 0.10, 0.13), bronze, s * 1.05, 0.16, 0.48, 0, s * 0.5, s * 0.18);
      add(body, new THREE.CylinderGeometry(0.012, 0.012, 1.05, 6), mat(0xd8cfb8, 0.7), s * 0.62, 0.14, 0.30, Math.PI / 2.6, 0, s * 1.05); // string
    });
    add(body, new THREE.CylinderGeometry(0.025, 0.025, 1.05, 8), wood, 0, 0.20, 0.25, Math.PI / 2); // bolt
    add(body, new THREE.ConeGeometry(0.06, 0.20, 8), bronze, 0, 0.20, 0.85, Math.PI / 2);
    var claw = grp(body, 0, 0.22, -0.28); parts.claw = claw;                                // golden claw trigger
    add(claw, new THREE.TorusGeometry(0.14, 0.045, 10, 20, Math.PI * 1.35), gold, 0, 0, 0, 0, Math.PI / 2, 2.2);
    add(root, new THREE.CylinderGeometry(0.42, 0.58, 0.62, 14), mat(0x5e6a58, 0.9), 0, 0.31, -0.15); // citadel stand
    anim.push(function (t) { body.rotation.y = Math.sin(t * 0.8) * 0.16; claw.scale.setScalar(1 + Math.sin(t * 2.4) * 0.10); });
    bob(body, 0.05, 1.3);
    return 1.15;
  }
  function flood() {
    var body = grp(root, 0, 0, 0); parts.aura = body;
    var water = mat(spec.water, 0.3), foam = mat(spec.foam, 0.6);
    for (var i = 0; i < 8; i++) {                                              // cresting wave wall
      var x = (i / 7 - 0.5) * 1.9, hgt = 1.15 + Math.sin(i / 7 * Math.PI) * 0.75;
      ell(body, water, x, hgt * 0.5, -0.15, 0.34, hgt * 0.55, 0.42);
      ell(body, foam, x, hgt + 0.06, 0.10, 0.30, 0.14, 0.30, 0.5);
    }
    add(body, new THREE.CylinderGeometry(1.15, 1.30, 0.22, 24), water, 0, 0.11, 0.25);
    parts.rain = rainAura(body, 0x9fd8e8, 30, 1.05, 2.2);
    anim.push(function (t) { body.rotation.y = Math.sin(t * 1.1) * 0.08; body.position.y = Math.sin(t * 1.7) * 0.05; });
    return 2.1;
  }
  var height;
  switch (spec.archetype) {
    case 'turtle': height = turtle(); break;
    case 'dragon-lord': height = dragonLord(); break;
    case 'artefact-crossbow': height = crossbow(); break;
    case 'spell-flood': height = flood(); break;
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
  ART_SPECS: ART_SPECS, FUSIONS: FUSIONS, ARENAS: ARENAS, ARENA_LIST: ARENA_LIST,
  MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  registerModels: registerModels,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate
};
});
