// Aether Duel — expansion mythology: Yoruba (8 cards).
// Plain script like data.js/arenas.js/models.js: attaches window.AD.MYTH_YORUBA
// in the browser, module.exports under Node. Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js exactly:
//              id/slug,name,epithet,faction,rarity,type,cost,atk,hp,effect,
//              effectValue,fx,keywords,model,flavour,art,cardArt,artFocus,
//              legendaryArrival). Art: assets/art/<slug>.jpg (raw panel),
//              assets/cards/<slug>.jpg (framed 420x600, UI-typeset text).
//   FACTIONS-> merge into data.js FACTIONS (hero power included).
//   VOICES  -> merge into audio.js VOICES map (same {f,t} shape; keys are
//              lowercase slug for legendaries + faction name, as in audio.js).
//   ARENAS  -> palette fields use the exact field names of arenas.js ARENAS
//              entries, plus props/pillars notes for the builder.
//   FUSIONS -> extra recipes into the existing 6-card fusion pool (no new
//              fusion cards); same shape as cards.js FUSIONS.
//   ART_SPECS -> 2D painting brief per card (canonical attributes, palette,
//              pose, avoid-list). The emerged 3D form must match this brief.
//   buildModel(slug, THREE) -> living procedural 3D model matching the art
//              brief, same contract as models.js: THREE.Group base at y=0,
//              faces +Z, userData.idle(t), userData.parts, userData.meta.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-yoruba.md). Roster: 8 = Common 2, Rare 2, Epic 2, Legendary 2;
// 6 Units + 1 Spell + 1 Artefact. Rarity is deck frequency, not lore rank.
//
// RESPECT (living religion): Yoruba religion (Isese) and its diaspora forms
// (Lucumi, Candomble, etc.) are practised today. Depictions are dignified,
// never caricature: Esu is the messenger/guardian of crossroads and choice,
// NOT a devil (no horns, pitchfork, hellfire); no sacred odu/Ifa text, no
// real ritual procedure or offering scene is reproduced; no animal-sacrifice
// imagery. Names carry Yoruba diacritics (Sango with underdot = "sh");
// slugs are ASCII. Colour/attribute sets follow widely shared practice and
// vary by town, lineage and diaspora tradition — see docs/myth-yoruba.md.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_YORUBA = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Yoruba: { name: 'Yoruba', god: 'Ṣàngó', color: '#c8432b',
    hero: { name: 'Angin Persimpangan', cost: 2,
      desc: 'Pindahkan satu unitmu ke jalur lain (slot kosong), +1 ATK ronde ini. Tanpa unit/slot: 1 damage ke kristal musuh terlemah.' } }
};

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) per legendary
// and faction fallback, plus a timbre note. Bata-drum pulse for Sango,
// rising wind for Oya; never a mocking "tribal" caricature.
var VOICES = {
  shango: { f: 98,  t: 'sawtooth', timbre: 'deep royal baritone over bata drum pulse, thunder crackle tail' },
  oya:    { f: 196, t: 'triangle', timbre: 'strong contralto, wind rush rising under the voice' },
  Yoruba: { f: 147, t: 'triangle', timbre: 'warm, rhythmic, call-and-response cadence' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: reuses existing engine keys where behaviour matches (shield, zeusLane);
// new keys (spellBata, artOse, eshuCrossroads, yemojaWaters, oyaStorm) are
// flagged in docs for engine implementation, with nearest existing fallback.
var RAW = [
  ['egungun','Egúngún','Kehadiran Leluhur','Yoruba','Common','Unit',2,2,3,0.6,
    'Lapisan kain: -1 damage pertama','shield',['shield'],'egungun-cloth',0.42,
    'Yang berputar bukan kainnya. Yang berputar adalah ingatan keluarga.'],
  ['genderang-bata','Genderang Bàtá','Irama Panggilan','Yoruba','Common','Spell',2,0,0,4.6,
    'Unitmu di satu jalur +1 ATK','spellBata',['buff'],'spell-bata',0.48,
    'Tiga genderang bicara. Satu jalur menjawab.'],
  ['ogun','Ògún','Pembuka Jalan Besi','Yoruba','Rare','Unit',4,4,5,1.2,
    'Besi: -1 damage pertama','shield',['shield'],'ogun-iron',0.36,
    'Hutan paling rapat pun punya jalan, kalau besinya cukup sabar.'],
  ['ose-shango','Oṣé Ṣàngó','Tongkat Kapak Ganda','Yoruba','Rare','Artefact',4,0,0,8.2,
    'Unit Yoruba +1 ATK','artOse',['buff'],'artefact-ose',0.40,
    'Dua mata kapak, satu keseimbangan: keadilan tidak miring.'],
  ['eshu','Èṣù','Penjaga Persimpangan','Yoruba','Epic','Unit',5,3,5,3.4,
    'Persimpangan: tukar jalur dua unit musuh','eshuCrossroads',['move'],'eshu-crossroads',0.38,
    'Ia tidak menutup jalanmu. Ia memastikan kamu memilih dengan sadar.'],
  ['yemoja','Yemọja','Ibu yang Anaknya Ikan','Yoruba','Epic','Unit',6,3,8,3.0,
    'Air ibu: sembuhkan kristal 3, unit segaris +1 HP','yemojaWaters',['heal','buff'],'yemoja-waters',0.38,
    'Air yang menenangkan juga air yang tidak bisa dibendung.'],
  ['shango','Ṣàngó','Raja Guntur Ọ̀yọ́','Yoruba','Legendary','Unit',8,7,6,4.2,
    'Petir: 3 damage ke satu jalur','zeusLane',['poison'],'shango-thunder',0.34,
    'Langit Ọ̀yọ́ tidak berunding. Langit memutuskan dengan guntur.'],
  ['oya','Ọya','Ratu Angin Niger','Yoruba','Legendary','Unit',8,6,7,4.4,
    'Badai: 2 damage satu jalur, tarik musuh ke jalurnya','oyaStorm',['pull'],'oya-storm',0.36,
    'Ia menyapu yang lama bukan karena benci, tapi agar yang baru bisa mulai.']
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
  { id: 'griffin-badai', recipe: ['oya', 'pegasus'],        minCombinedCost: 8, energyCost: 1, note: 'Yoruba x Olympus: storm queen + winged horse' },
  { id: 'leviathan-es',  recipe: ['yemoja', 'kraken'],      minCombinedCost: 9, energyCost: 1, note: 'Yoruba x Sea: mother of waters + deep king' },
  { id: 'ksatria-eclipse', recipe: ['egungun', 'charon'],   minCombinedCost: 5, energyCost: 1, note: 'Yoruba x Underworld: ancestral presence + ferryman' },
  { id: 'titan-aether',  recipe: ['shango', 'oya'],         minCombinedCost: 12, energyCost: 1, note: 'Yoruba pair: thunder king + storm queen (two Legendaries)' }
];

// Arena: fictionalised Niger riverbank crossroads + market edge at dusk.
// Inspired by Oya's river/marketplace domains and laterite-earth Yoruba
// towns; NOT a replica of any active sacred grove or shrine interior.
var ARENAS = {
  persimpangan: {
    id: 'persimpangan', name: 'Persimpangan Sungai Niger', unlock: 'Menang melawan kubu Yoruba',
    sky: { low: [0.42, 0.22, 0.16], mid: [0.85, 0.48, 0.30], top: [0.45, 0.42, 0.62],
           sunDir: [-0.55, 0.30, -0.79], sunCol: [1.0, 0.72, 0.45] },
    fog: { color: 0x8a5a44, near: 44, far: 135 },
    hemi: [0xffd9b8, 0x4a3226, 1.05],
    sun: [0xffc490, 3.0, -24, 22, -26], fill: [0x7fb2c8, 0.5],
    stone: { h: 18, s: 38, l: 38 }, marble: '#7a4a34', rock: { h: 16, s: 34, l: 28 },
    trim: 0xc8432b, trimEmissive: 0x4a1408, rune: '255,190,140',
    heart: 0xffb45e, heartEmissive: 0xd86a1e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xf0c8a8, cloudOpacity: 0.4, ambient: 'wisps', pillarH: 1.05, lintel: true,
    props: ['wide river band with slow current shader beyond opponent rim',
            'iroko tree silhouettes on rim rocks (no shrine replica)',
            'market stall awnings in indigo/maroon cloth at floor edge, outside lanes',
            'laterite-red earth floor with pale crossroads paths meeting at centre',
            'distant storm wall + occasional lightning glow on the horizon'],
    pillars: 'laterite-red stone, carved geometric band (generic, no sacred text), warm brazier flames; lintel frames the river'
  }
};
var ARENA_LIST = ['persimpangan'].map(function (id) {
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
  return problems;
}

// ---- 2D art briefs: canonical form first. Tall raw panel, no baked text,
// dignified figures, natural hair/gele, varied deep-brown skin tones.
var ART_SPECS = {
  'egungun': { palette: 'indigo, crimson, gold, ivory applique cloth',
    pose: 'full layered-cloth masquerade figure mid-spin, cloth panels flaring, NO visible face/body/hands',
    canonical: 'Egungun ancestral masquerade: stacked applique/sewn cloth layers honouring ancestors',
    avoid: 'visible person inside, skeleton/ghost horror, Halloween costume' },
  'genderang-bata': { palette: 'warm wood, ivory drumheads, red/white cloth ties',
    pose: 'three hourglass bata drums (iya, itotele, okonkolo sizes) on a woven mat, sound rings rising, no hands mid-ritual',
    canonical: 'bata drum family associated with Sango praise music',
    avoid: 'generic djembe, sacred ceremony scene, baked text' },
  'ogun': { palette: 'dark green, black iron, palm-frond green',
    pose: 'strong blacksmith-warrior clearing a forest path, iron machete raised, palm fronds (mariwo) at waist, anvil and iron tools at feet',
    canonical: 'Ogun: iron, labour, roads, path-clearer; machete + mariwo + iron',
    avoid: 'European knight armour, oversized fantasy sword, caricature' },
  'ose-shango': { palette: 'dark carved wood, camwood red pigment',
    pose: 'carved ose Sango dance wand: kneeling devotee figure serenely balancing the double axe-head above the head, floating artefact presentation',
    canonical: 'ose Sango staff form documented in museum collections (kneeling figure + twin thunderbolts)',
    avoid: 'plain Viking double axe, weapon-only crop losing the figure' },
  'eshu': { palette: 'red and black',
    pose: 'alert messenger at a laterite crossroads, hooked staff (ogo), cowrie strands, one foot on each path, knowing calm expression',
    canonical: 'Esu: messenger, crossroads, choice/consequence, guardian of order; honoured first',
    avoid: 'devil horns/pitchfork/hellfire, evil grin, phallic exaggeration' },
  'yemoja': { palette: 'deep blue, white, silver, cowrie ivory',
    pose: 'majestic mother figure rising from river-to-sea waters, blue/white layered cloth like waves, cowrie strands, small fish circling',
    canonical: 'Yemoja: motherhood and waters; Ogun River in Yorubaland, ocean in diaspora; blue/white, cowries',
    avoid: 'mermaid tail, sexualised pin-up, generic sea nymph' },
  'shango': { palette: 'red and white, lightning white-gold',
    pose: 'royal king of Oyo standing tall, double-headed ose axe raised, red/white cloth, bata drums below, lightning branching behind',
    canonical: 'Sango: thunder, lightning, fire, royal justice; ose double axe, red/white, bata',
    avoid: 'Zeus/Thor copy, ram sacrifice, bare-chested savage caricature' },
  'oya': { palette: 'maroon/burgundy, multicolour skirt panels, copper',
    pose: 'fierce warrior queen in storm wind, multicolour layered skirt whirling, horsetail whisk (iruke) raised, Niger river behind',
    canonical: 'Oya: wind, storms, Niger River, transformation, marketplace guardian; maroon/multicolour, iruke',
    avoid: 'witch costume, sexualised pin-up, generic storm sorceress' }
};

// ---- 3D model specs: archetype + colours + accessories per card.
var MODEL_SPECS = {
  'egungun':        { archetype: 'egungun', cloth: [0x2e3a7a, 0xb83a2e, 0xd9a83f, 0xf0e6d2], bulk: 1.1 },
  'genderang-bata': { archetype: 'spell-bata', wood: 0x7a4a2a, head: 0xf0e6d2, tie: 0xb83a2e },
  'ogun':           { archetype: 'humanoid', skin: 0x5a3620, garment: 0x1e3a2a, hair: 0x14100c, bulk: 1.22, accessories: ['machete', 'mariwo', 'ironCollar'] },
  'ose-shango':     { archetype: 'artefact-ose', wood: 0x4a2c18, pigment: 0xa83a24 },
  'eshu':           { archetype: 'humanoid', skin: 0x6a4026, garment: 0x8a1e1e, hair: 0x14100c, bulk: 0.95, accessories: ['ogoStaff', 'cowries', 'redBlackSash'] },
  'yemoja':         { archetype: 'humanoid', skin: 0x4e2e1a, garment: 0x1e4a7a, hair: 0x14100c, female: true, bulk: 1.05, accessories: ['cowries', 'waveSkirt', 'gele'] },
  'shango':         { archetype: 'humanoid', skin: 0x5a3620, garment: 0xb83a2e, hair: 0x14100c, bulk: 1.2, accessories: ['oseAxe', 'whiteSash', 'beadCrown'] },
  'oya':            { archetype: 'humanoid', skin: 0x63391f, garment: 0x6a1e2e, hair: 0x14100c, female: true, bulk: 1.05, accessories: ['iruke', 'stormSkirt', 'gele'] }
};

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limbs, lathe cloth, tube curves; no boxes). THREE is passed in.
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
  var CONE = new THREE.ConeGeometry(1, 1, 14);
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
    var m = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, r, 8, false), material);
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
  function spin(obj, speed) {
    anim.push(function (t) { obj.rotation.y = t * speed; });
  }
  function particles(p, n, color, size, spread, height) {
    var arr = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var a = i * 2.39996, r = spread * (0.35 + ((i * 37) % 10) / 12);
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = ((i * 53) % 17) / 17 * height;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    var pts = new THREE.Points(g, new THREE.PointsMaterial({ color: color,
      size: size, transparent: true, opacity: 0.75,
      blending: THREE.AdditiveBlending, depthWrite: false }));
    p.add(pts); spin(pts, 0.5); return pts;
  }
  var IRON = mat(0x3a3f46, { metal: 0.85, rough: 0.38 });
  var STEEL = mat(0xb8c2cc, { metal: 0.85, rough: 0.3 });
  var COWRIE = mat(0xf4ecd8, { rough: 0.45 });
  var WOOD = mat(0x5a3a22, { rough: 0.85 });

  function cowrieStrand(p, y, r) {
    var g = grp(p, 0, y, 0.02);
    for (var i = 0; i < 14; i++) {
      var a = (i / 14) * Math.PI * 2;
      ell(g, COWRIE, Math.cos(a) * r, -Math.abs(Math.sin(a)) * 0.05, Math.sin(a) * r * 0.8,
          0.028, 0.04, 0.02, 0, -a, 0);
    }
    return g;
  }
  function oseAxeHead(p, x, y, z, s, material) { // twin crescent blades
    var g = grp(p, x, y, z); g.scale.setScalar(s || 1);
    [-1, 1].forEach(function (sd) {
      ell(g, material, sd * 0.20, 0.02, 0, 0.20, 0.13, 0.035, 0, 0, sd * 0.5);
      ell(g, material, sd * 0.30, -0.10, 0, 0.13, 0.10, 0.03, 0, 0, sd * 1.0);
    });
    ell(g, material, 0, 0, 0, 0.07, 0.09, 0.05);
    return g;
  }

  // Dignified humanoid: lathe cloth robe/skirt, tapered arms, head with
  // natural hair or gele headwrap. Accessories carry the canonical identity.
  function humanoid() {
    var skin = mat(spec.skin, { rough: 0.62 });
    var cloth = mat(spec.garment, { rough: 0.9 });
    var hairM = mat(spec.hair, { rough: 0.95 });
    var bulk = spec.bulk || 1;
    var body = grp(root, 0, 0, 0);
    // layered cloth lower body (wrapper/skirt), never a bare pin-up form
    lathe(body, [[0.46, 0], [0.42, 0.35], [0.30, 0.75], [0.24, 1.02]], cloth, 0, 0, 0, bulk);
    ell(body, cloth, 0, 1.18, 0, 0.27 * bulk, 0.34, 0.20 * bulk);          // torso
    ell(body, skin, 0, 1.62, 0, 0.155, 0.185, 0.165);                        // head
    ell(body, hairM, 0, 1.70, -0.035, 0.165, 0.15, 0.17);                   // hair mass
    var armL = grp(body, -0.28 * bulk, 1.38, 0), armR = grp(body, 0.28 * bulk, 1.38, 0);
    seg(armL, 0, 0, 0, -0.16, -0.42, 0.06, 0.075, skin);
    seg(armR, 0, 0, 0, 0.16, -0.42, 0.06, 0.075, skin);
    ell(armL, skin, -0.17, -0.46, 0.07, 0.06, 0.075, 0.06);
    ell(armR, skin, 0.17, -0.46, 0.07, 0.06, 0.075, 0.06);
    sway(armL, 'x', 0.07, 1.4); sway(armR, 'x', 0.07, 1.4, 0.9);
    bob(body, 0.025, 1.6);
    parts.body = body; parts.armL = armL; parts.armR = armR;
    (spec.accessories || []).forEach(function (acc) {
      if (acc === 'gele') { // headwrap: stacked torus + knot
        mesh(body, TOR, cloth, 0, 1.76, 0, 0.17, 0.17, 0.17, Math.PI / 2.3, 0, 0.15);
        ell(body, cloth, 0.10, 1.86, -0.04, 0.09, 0.07, 0.08);
      } else if (acc === 'beadCrown') {
        mesh(body, TOR, mat(0xb83a2e, { rough: 0.5 }), 0, 1.74, 0, 0.165, 0.165, 0.165, Math.PI / 2, 0, 0);
        for (var i = 0; i < 9; i++) { var a = -0.9 + i * 0.225;
          ell(body, COWRIE, Math.sin(a) * 0.16, 1.68 - Math.abs(i - 4) * 0.008, Math.cos(a) * 0.155, 0.02, 0.05, 0.015); }
      } else if (acc === 'cowries') { cowrieStrand(body, 1.42, 0.20); cowrieStrand(body, 1.30, 0.23);
      } else if (acc === 'whiteSash' || acc === 'redBlackSash') {
        var sash = acc === 'whiteSash' ? mat(0xf4ecd8, { rough: 0.9 }) : mat(0x1c1a1a, { rough: 0.9 });
        tube(body, [[-0.24, 1.42, 0.16], [0, 1.18, 0.22], [0.24, 0.94, 0.16]], 0.055, sash);
      } else if (acc === 'ironCollar') {
        mesh(body, TOR, IRON, 0, 1.44, 0, 0.19, 0.19, 0.19, Math.PI / 2, 0, 0);
      } else if (acc === 'mariwo') { // palm-frond skirt fringe
        var frond = mat(0x3a6a34, { rough: 0.95 });
        for (var j = 0; j < 16; j++) { var b = (j / 16) * Math.PI * 2;
          seg(body, Math.cos(b) * 0.30, 1.0, Math.sin(b) * 0.30,
              Math.cos(b) * 0.44, 0.55, Math.sin(b) * 0.44, 0.022, frond); }
      } else if (acc === 'machete') {
        var mg = grp(armR, 0.17, -0.46, 0.07, 0, 0, -0.5);
        seg(mg, 0, 0, 0, 0, 0.16, 0, 0.03, WOOD);
        ell(mg, STEEL, 0.03, 0.48, 0, 0.055, 0.34, 0.012, 0, 0, -0.12);
        parts.weapon = mg;
      } else if (acc === 'oseAxe') {
        var og = grp(armR, 0.17, -0.46, 0.07, 0, 0, -0.25);
        seg(og, 0, -0.25, 0, 0, 0.55, 0, 0.035, WOOD);
        oseAxeHead(og, 0, 0.62, 0, 0.85, STEEL);
        parts.weapon = og;
        particles(root, 26, 0xffd98a, 0.05, 0.85, 2.1);
      } else if (acc === 'ogoStaff') { // hooked staff
        var sg = grp(armR, 0.17, -0.46, 0.07);
        seg(sg, 0, -0.85, 0, 0, 0.55, 0, 0.032, WOOD);
        tube(sg, [[0, 0.55, 0], [0.10, 0.72, 0], [0.22, 0.66, 0]], 0.028, WOOD);
        parts.weapon = sg;
      } else if (acc === 'iruke') { // horsetail whisk: handle + hair fall
        var ig = grp(armR, 0.17, -0.46, 0.07, 0, 0, 0.4);
        seg(ig, 0, 0, 0, 0, 0.22, 0, 0.03, WOOD);
        for (var k = 0; k < 9; k++) {
          var off = (k - 4) * 0.035;
          tube(ig, [[0, 0.22, 0], [off * 1.6, 0.48, off], [off * 2.6, 0.30, off * 1.4]],
               0.016, mat(0xe8ddc8, { rough: 0.95 }));
        }
        sway(ig, 'z', 0.16, 2.2);
        parts.weapon = ig;
        particles(root, 30, 0xc8d8e8, 0.045, 1.0, 1.9);
      } else if (acc === 'waveSkirt' || acc === 'stormSkirt') {
        var cols = acc === 'waveSkirt'
          ? [0x2e6aa8, 0xf0f4f8, 0x1e4a7a] : [0x8a2e3e, 0xd9a83f, 0x2e5a6a, 0xb83a2e];
        var skirt = grp(body, 0, 0, 0);
        cols.forEach(function (col, idx) {
          lathe(skirt, [[0.50 - idx * 0.05, idx * 0.16], [0.44 - idx * 0.05, 0.22 + idx * 0.16],
                        [0.32 - idx * 0.03, 0.45 + idx * 0.16]],
                mat(col, { rough: 0.9, side: true }), 0, 0, 0, bulk);
        });
        sway(skirt, 'z', 0.05, 1.8); spin(skirt, 0.12);
        if (acc === 'waveSkirt') particles(root, 24, 0x9fd4ff, 0.05, 0.9, 1.4);
      }
    });
    return body;
  }

  if (spec.archetype === 'humanoid') {
    humanoid();
  } else if (spec.archetype === 'egungun') {
    // Layered applique cloth cone, spinning; no face/body ever visible.
    var spinG = grp(root, 0, 0, 0);
    for (var layer = 0; layer < 7; layer++) {
      var y0 = layer * 0.24, r0 = 0.62 - layer * 0.055;
      lathe(spinG, [[r0, y0], [r0 * 0.92, y0 + 0.16], [r0 * 0.78, y0 + 0.30]],
            mat(spec.cloth[layer % spec.cloth.length], { rough: 0.95, side: true }), 0, 0, 0, 1);
      for (var p = 0; p < 10; p++) { // applique panels around each layer
        var pa = (p / 10) * Math.PI * 2 + layer * 0.3;
        ell(spinG, mat(spec.cloth[(layer + p + 1) % spec.cloth.length], { rough: 0.95 }),
            Math.cos(pa) * r0 * 0.97, y0 + 0.13, Math.sin(pa) * r0 * 0.97,
            0.09, 0.11, 0.025, 0, -pa + Math.PI / 2, 0);
      }
    }
    ell(spinG, mat(0xd9a83f, { rough: 0.8 }), 0, 1.82, 0, 0.16, 0.20, 0.16); // cloth crown
    spin(spinG, 0.9); bob(spinG, 0.04, 2.0);
    parts.body = spinG;
    particles(root, 18, 0xffd98a, 0.04, 0.95, 1.8);
  } else if (spec.archetype === 'spell-bata') {
    // Three hourglass drums, largest centre; sound rings pulse upward.
    var drums = [[0, 0.62, 0, 1.0], [-0.55, 0.45, 0.18, 0.72], [0.55, 0.38, 0.18, 0.58]];
    drums.forEach(function (d) {
      var dg = grp(root, d[0], 0, d[2]); dg.scale.setScalar(d[3]);
      lathe(dg, [[0.30, 0], [0.20, 0.30], [0.17, 0.55], [0.24, 0.85], [0.30, 1.05]],
            mat(spec.wood, { rough: 0.8 }), 0, 0, 0, 1);
      ell(dg, mat(spec.head, { rough: 0.6 }), 0, 1.06, 0, 0.30, 0.045, 0.30);
      ell(dg, mat(spec.head, { rough: 0.6 }), 0, 0.02, 0, 0.30, 0.045, 0.30);
      for (var s = 0; s < 8; s++) { var sa = (s / 8) * Math.PI * 2;
        seg(dg, Math.cos(sa) * 0.29, 1.02, Math.sin(sa) * 0.29,
            Math.cos(sa + 0.5) * 0.29, 0.06, Math.sin(sa + 0.5) * 0.29,
            0.014, mat(spec.tie, { rough: 0.9 })); }
      bob(dg, 0.03, 3.2, d[0] * 4);
    });
    [1.35, 1.65, 1.95].forEach(function (ry, i) {
      var ring = mesh(root, TOR, mat(0xffc478, { emissive: 0xd86a1e, ei: 0.9, opacity: 0.75 }),
                      0, ry, 0, 0.4 + i * 0.22, 0.4 + i * 0.22, 0.4 + i * 0.22, Math.PI / 2, 0, 0);
      bob(ring, 0.07, 2.4, i * 0.8);
    });
    particles(root, 22, 0xffc478, 0.045, 0.9, 2.0);
  } else if (spec.archetype === 'artefact-ose') {
    // Carved dance wand: kneeling devotee balancing twin thunderbolts.
    var ag = grp(root, 0, 0.25, 0);
    var carve = mat(spec.wood, { rough: 0.75 });
    var pig = mat(spec.pigment, { rough: 0.8 });
    lathe(ag, [[0.30, 0], [0.26, 0.18], [0.16, 0.42]], pig, 0, 0, 0, 1);   // kneeling base/cloth
    ell(ag, carve, 0, 0.62, 0, 0.17, 0.26, 0.14);                          // torso
    ell(ag, carve, 0, 1.02, 0, 0.11, 0.135, 0.12);                         // head
    seg(ag, -0.16, 0.78, 0, -0.10, 1.18, 0, 0.045, carve);                 // arms raised
    seg(ag, 0.16, 0.78, 0, 0.10, 1.18, 0, 0.045, carve);
    seg(ag, 0, 1.14, 0, 0, 1.52, 0, 0.04, carve);                          // shaft
    oseAxeHead(ag, 0, 1.62, 0, 1.15, carve);
    cowrieStrand(ag, 0.82, 0.15);
    bob(ag, 0.06, 1.5); sway(ag, 'z', 0.05, 1.2);
    parts.body = ag;
    particles(root, 20, 0xffd98a, 0.045, 0.8, 2.0);
  }

  var scale = emergenceFor(card).scale;
  root.scale.setScalar(scale);
  root.userData.parts = parts;
  root.userData.meta = { id: id, rarity: card.rarity, scale: scale, height: 1.9 * scale };
  root.userData.idle = function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); };
  return root;
}
function registerModels(registry) {
  CARDS.forEach(function (c) {
    registry[c.id] = function (THREE) { return buildModel(c.id, THREE); };
  });
  return registry;
}

return { FACTIONS: FACTIONS, VOICES: VOICES, CARDS: CARDS, byId: byId,
         FUSIONS: FUSIONS, ARENAS: ARENAS, ARENA_LIST: ARENA_LIST,
         ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
         cardValue: cardValue, cardBudget: cardBudget,
         balanceRatio: balanceRatio, emergenceFor: emergenceFor,
         validate: validate, buildModel: buildModel,
         registerModels: registerModels };
});
