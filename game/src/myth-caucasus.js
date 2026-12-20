// Aether Duel — expansion mythology: Caucasus (Nart sagas + Georgian Amirani).
// Plain script like data.js/arenas.js/models.js and the other myth-*.js
// expansions: attaches window.AD.MYTH_CAUCASUS in the browser,
// module.exports under Node. Coordinator integration:
//   CARDS    -> append to catalogue (fields match game/src/cards.js exactly:
//               id/slug,name,epithet,faction,rarity,type,cost,atk,hp,effect,
//               effectValue,fx,keywords,model,flavour,art,cardArt,artFocus,
//               legendaryArrival). Art files do NOT exist yet: paint per
//               ART_SPECS to assets/art/<slug>.jpg (raw panel, no baked
//               text) + assets/cards/<slug>.jpg (framed, UI-typeset text).
//   FACTIONS -> merge into data.js FACTIONS (hero power included).
//   VOICES   -> merge into audio.js VOICES map (same {f,t} shape).
//   ARENAS   -> palette fields match arenas.js ARENAS entries exactly;
//               `props`/`pillars` are build notes for the rim/plinth system.
//   FUSIONS  -> extra recipes into the existing 6-card fusion pool (no new
//               fusion cards); same shape as cards.js FUSIONS.
//   buildModel(slug, THREE) -> living procedural 3D model matching the art
//               spec, same contract as models.js: THREE.Group, base y=0,
//               faces +Z, userData.idle(t), userData.parts, userData.meta.
//               Or registerModels(registryObject) for slug->builder entries.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-caucasus.md). Roster: 8 cards = Common 2, Rare 2, Epic 2,
// Legendary 2; 6 Units + 1 Spell + 1 Artefact (spell/artefact sit in the
// Rare slots, as in the Norse/Egyptian/Japanese expansion).
// New engine fx keys needed (all other fx reuse existing keys):
//   spellNartFire, artUatsamonga, satanayaCounsel, amiraniChain,
//   sosrukoFire, batrazSword. Reused: moveOnce, enrage.
// Canon notes (full sourcing in docs/myth-caucasus.md): the Nart sagas are
// an oral corpus with regional variants, not one canon book. Names use the
// widely cited forms (Sosruko/Soslan, Batraz/Batradz, Satanaya/Satana,
// Tlepsh/Kurdalægon); variant-specific details are flagged in the doc and
// never presented as universal. Depictions are dignified: Satanaya is a
// wise matriarch, not a caricature witch; no sacred text baked into art.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_CAUCASUS = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Caucasus: { name: 'Kaukasus', god: 'Tlepsh', color: '#d97b4f',
    hero: { name: 'Tempa Tlepsh', cost: 2,
      desc: 'Pandai besi para Nart menempa unitmu terlemah: +1 HP dan Perisai (-1 damage pertama). Tanpa unit: sembuhkan kristalmu terlemah 2.' } }
};

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) per legendary
// and faction fallback, plus a short timbre note for the coordinator.
var VOICES = {
  sosruko:  { f: 147, t: 'sawtooth', timbre: 'young, quick, cunning; ember crackle under the voice' },
  batraz:   { f: 92,  t: 'sawtooth', timbre: 'deep steel ring, slow and immovable; faint thunder' },
  Caucasus: { f: 110, t: 'triangle', timbre: 'highland, sturdy, forge-warm' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
var RAW = [
  // ---- Common (2) ----
  ['syrdon','Syrdon','Lidah Berduri','Caucasus','Common','Unit',2,2,2,1.0,
    'Tipu daya: pindah jalur sekali','moveOnce',['move'],'syrdon',0.36,
    'Ia tidak pernah datang dari arah yang ia tunjuk.'],
  ['uaig','Uaig','Raksasa Pegunungan','Caucasus','Common','Unit',3,3,4,0.6,
    'Amuk: +1 ATK saat terluka','enrage',['enrage','buff'],'uaig-giant',0.40,
    'Gunung pun menepi kalau ia sedang marah.'],

  // ---- Rare (2): spell + artefact ----
  ['api-sosruko','Api Sosruko','Api Curian dari Raksasa','Caucasus','Rare','Spell',3,0,0,6.6,
    '2 damage ke satu jalur, unitmu segaris +1 ATK','spellNartFire',['buff'],'spell-nart-fire',0.45,
    'Dulu para Nart membeku. Lalu seseorang pulang membawa api.'],
  ['uatsamonga','Uatsamonga','Cawan Penguji Kebenaran','Caucasus','Rare','Artefact',4,0,0,8.4,
    'Unit Kaukasus +1 HP','artUatsamonga',['buff'],'artefact-truth-cup',0.45,
    'Cawan ini naik ke bibir yang berkata jujur. Yang membual, ditinggal diam.'],

  // ---- Epic (2) ----
  ['satanaya','Satanaya','Ibu Para Nart','Caucasus','Epic','Unit',5,3,6,2.6,
    'Nasihat ibu: sembuhkan kristal 3, tarik 1 kartu','satanayaCounsel',['heal','draw'],'satanaya',0.34,
    'Seratus pahlawan mendengarkan satu suara. Suara itu miliknya.'],
  ['amirani','Amirani','Pahlawan Terantai','Caucasus','Epic','Unit',6,5,7,2.2,
    'Rantai gunung: kunci 1 unit musuh, +1 ATK saat terluka','amiraniChain',['root','enrage'],'amirani-chained',0.38,
    'Gunung menahannya bertahun-tahun. Ia tetap menarik rantainya.'],

  // ---- Legendary (2) ----
  ['sosruko','Sosruko','Anak Batu Pembawa Api','Caucasus','Legendary','Unit',7,6,6,3.6,
    'Baja batu: Perisai, bakar 2 damage ke satu jalur','sosrukoFire',['shield','poison'],'sosruko',0.36,
    'Lahir dari batu, ditempa api. Lututnya satu-satunya rahasia.'],
  ['batraz','Batraz','Pedang Baja Para Nart','Caucasus','Legendary','Unit',8,7,7,3.4,
    'Pedang petir: Perisai, 2 damage ke satu jalur','batrazSword',['shield','poison'],'batraz',0.36,
    'Pedangnya hanya diam di dasar laut. Di tangannya, ia adalah petir.']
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

// Cross-mythology fusion recipes into the existing fusion pool (2, as in
// the other expansions). Ingredients may be Greek or another expansion.
var FUSIONS = [
  { id: 'titan-aether', recipe: ['uaig', 'amirani'],    minCombinedCost: 7, energyCost: 1, note: 'Caucasus: mountain giant + chained hero' },
  { id: 'hydra-api',    recipe: ['sosruko', 'phoenix'], minCombinedCost: 8, energyCost: 1, note: 'Caucasus x Olympus: fire-bringer + fire bird' }
];

// Arena theme spec. Palette fields match arenas.js ARENAS entries exactly
// (sky/fog/hemi/sun/fill/stone/marble/rock/trim/trimEmissive/rune/heart/
// heartEmissive/flame/flameLight/clouds/cloudOpacity/ambient/pillarH/
// lintel); `props`/`pillars` say what to build on the existing rim/plinth
// system (pillars on the rim following the lanes, plinths sunk into the
// floor, never in a lane or in front of a crystal — arenas.js seating).
var ARENAS = {
  kazbek: {
    id: 'kazbek', name: 'Balai Nart di Kaki Kazbek', unlock: 'Menang melawan kubu Kaukasus',
    sky: { low: [0.22, 0.26, 0.38], mid: [0.55, 0.55, 0.62], top: [0.92, 0.72, 0.52],
           sunDir: [-0.55, 0.30, -0.78], sunCol: [1.0, 0.74, 0.48] },
    fog: { color: 0x4a5266, near: 44, far: 132 },
    hemi: [0xd8e2f0, 0x33291f, 1.0],
    sun: [0xffc490, 3.0, -24, 20, -28], fill: [0x9db8d8, 0.5],
    stone: { h: 220, s: 9, l: 38 }, marble: '#4c5462', rock: { h: 222, s: 12, l: 27 },
    trim: 0xb87333, trimEmissive: 0x3d1e08, rune: '255,196,140',
    heart: 0xffb45e, heartEmissive: 0xd86a1e, flame: 0xff8a3c, flameLight: 0xff9a4e,
    clouds: 0xe8e4dc, cloudOpacity: 0.5, ambient: 'wisps', pillarH: 1.14, lintel: true,
    props: ['snow-capped Kazbek peak silhouette beyond opponent rim (Khevi variant chains Amirani there)',
            'Caucasus stone defence towers on rim rocks, tapered, small slit windows, no roofs floating',
            'long low Nart feast table silhouette behind opponent crystals, kept below crystal sightline',
            'forge braziers with ember particles; iron stake + slack chain prop at side rim (Amirani), never in a lane',
            'ibex silhouettes on distant crags; drifting snow wisps'],
    pillars: 'dark slate stone, copper trim, forge-orange brazier flames; lintel pair frames the Kazbek peak'
  }
};
var ARENA_LIST = ['kazbek'].map(function (id) {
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
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];
function validate() {
  var problems = [], seen = {}, counts = { rarity: {}, type: {} };
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    c.keywords.forEach(function (k) {
      if (KEYWORDS.indexOf(k) < 0) problems.push(c.id + ' unknown keyword ' + k);
    });
    counts.rarity[c.rarity] = (counts.rarity[c.rarity] || 0) + 1;
    counts.type[c.type] = (counts.type[c.type] || 0) + 1;
  });
  if (CARDS.length !== 8) problems.push('roster not 8');
  ['Common','Rare','Epic','Legendary'].forEach(function (r) {
    if (counts.rarity[r] !== 2) problems.push(r + ' count ' + counts.rarity[r]);
  });
  if (counts.type.Unit !== 6 || counts.type.Spell !== 1 || counts.type.Artefact !== 1)
    problems.push('type split wrong');
  return problems;
}

// ---- 2D art specs: what to paint so the panel matches the research and
// the 3D form. One clear subject/story moment, correct anatomy/hands/
// weapons, one light source, restrained glow, painterly texture, NO baked
// text/letters (UI typesets), no extra limbs/objects. Costume is stylised
// highland wool/felt (burka-like cloak, plain tunic) — evocative, not a
// claim of period-accurate dress; avoid modern military gazyr cartridges.
var ART_SPECS = {
  'syrdon': { subject: 'lean sly Nart trickster mid-step, glancing back with a knowing half-smile, short dagger lowered (not threatening the viewer)',
    pose: 'three-quarter, weight shifting sideways as if about to slip to another lane', palette: 'smoke grey, undyed wool brown, dull copper',
    background: 'dark stone Nart hall doorway, one warm shaft of light', tells: ['small stature vs heroes', 'pointed felt cap', 'no horns, no devil traits — he is a trickster, not a demon'] },
  'uaig': { subject: 'hulking mountain giant (uaig) with shaggy hair/beard, heavy wooden club resting on one shoulder',
    pose: 'hunched, knuckles low, looming over a crag path', palette: 'slate, moss, weathered hide brown',
    background: 'misty Caucasus crags, tiny pine silhouettes for scale', tells: ['two eyes, normal giant anatomy — no invented one-eye', 'stone-grey skin', 'club is plain wood, no spikes'] },
  'api-sosruko': { subject: 'a single burning firebrand carried through snow at night, ember trail, giant silhouette far behind reaching too late',
    pose: 'dynamic diagonal, brand raised high, sparks streaming', palette: 'ember orange against blue snow-shadow',
    background: 'snowfield under dark peaks, distant Nart hall windows lit', tells: ['fire is stolen/carried, not a fireball spell', 'giant stays a background silhouette'] },
  'uatsamonga': { subject: 'great ceremonial ladle-cup with seven notched divisions, rising by itself toward an unseen truthful hero, drink surface glowing faintly',
    pose: 'cup tilted mid-air above a feast table edge, one hand withdrawn', palette: 'dark bronze, copper rim, warm drink amber',
    background: 'dim feast hall, blurred long table', tells: ['seven divisions (Atsamonga variant)', 'cup moves on its own — no hand holding it', 'no engraved letters/runes'] },
  'satanaya': { subject: 'dignified matriarch of the Narts seated/standing at the feast, holding the truth-cup out with calm authority, long braids, rich but plain dress and head covering',
    pose: 'frontal, serene, cup extended at chest height', palette: 'deep madder red, cream wool, copper jewellery',
    background: 'Nart feast hall, soft hearth light, heroes only as out-of-focus silhouettes', tells: ['wise mother/counsellor, not a witch caricature', 'no pointed hat, no cauldron, no exaggerated features'] },
  'amirani': { subject: 'powerful Georgian hero straining against heavy iron chains anchored to a stake in a mountain cave mouth, loyal black dog Q\'ursha beside him gnawing/licking the chain',
    pose: 'torso twisted against the chain, one knee down, dog at his side', palette: 'cold slate, iron grey, one warm skin light',
    background: 'Kazbek cave mouth, snow light behind', tells: ['chain + stake + dog are the canonical trio', 'dog is a normal black dog, no wings in the panel (winged only in some retellings)', 'no eagle eating organs — keep it dignified'] },
  'sosruko': { subject: 'smallest of the Narts, youthful hero with steel-sheened skin, firebrand in one hand, short sword in the other, knees visibly unarmoured',
    pose: 'low crouch about to spring, grinning with cunning confidence', palette: 'steel blue-grey skin sheen, ember orange, dark wool',
    background: 'forge glow and snow at once — tempering steam', tells: ['small stature is canonical', 'steel skin, vulnerable knees (Circassian variant)', 'born-of-stone: cracked granite at his feet'] },
  'batraz': { subject: 'greatest Nart warrior, steel-bodied, raising an oversized sword that catches lightning, sea-quench steam curling off his shoulders',
    pose: 'heroic frontal, sword high, cloak of felt streaming', palette: 'bright steel, storm slate, white lightning accent (restrained)',
    background: 'stormy sea shore under Caucasus peaks', tells: ['body itself is steel, not plate armour', 'sword is huge but held correctly with both hands', 'no crown — he is a hero, not a king'] }
};

// ---- 3D model specs: archetype + colours + accessories per card.
// Colours match ART_SPECS so the emerged form matches the painted panel.
var MODEL_SPECS = {
  'syrdon':     { archetype: 'humanoid', skin: 0xd8a878, garment: 0x5e5244, hair: 0x2a2018, bulk: 0.85, heightScale: 0.92, lean: 0.10, accessories: ['dagger', 'feltCap', 'cloak'] },
  'uaig':       { archetype: 'humanoid', skin: 0x8a8d84, garment: 0x4a4238, hair: 0x3a342c, bulk: 1.55, heightScale: 1.18, lean: 0.16, accessories: ['club', 'shaggy', 'beard'] },
  'api-sosruko':{ archetype: 'spell-firebrand', flame: 0xff8a3c, ember: 0xffc46a, wood: 0x4a3626 },
  'uatsamonga': { archetype: 'artefact-cup', bronze: 0x8a5a34, copper: 0xb87333, drink: 0xe8a83c },
  'satanaya':   { archetype: 'humanoid', skin: 0xe8c09a, garment: 0x7a2e2e, hair: 0x3a2618, bulk: 0.95, female: true, accessories: ['dress', 'braids', 'cup', 'headCover', 'copperTrim'] },
  'amirani':    { archetype: 'humanoid', skin: 0xd89a6a, garment: 0x44505e, hair: 0x1e1a18, bulk: 1.28, lean: -0.08, accessories: ['chain', 'stake', 'dog', 'beard'] },
  'sosruko':    { archetype: 'humanoid', skin: 0xaeb9c2, garment: 0x3e4a56, hair: 0x241c16, bulk: 0.95, heightScale: 0.84, steelSkin: true, accessories: ['sword', 'firebrand', 'cloak', 'bareKnees'] },
  'batraz':     { archetype: 'humanoid', skin: 0xc3ccd4, garment: 0x5e4a38, hair: 0x2a2018, bulk: 1.30, steelSkin: true, accessories: ['greatSword', 'cloak', 'beard', 'steam'] }
};

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, lathe robes/cloaks, tube braids/chains; no boxes).
// THREE is passed in, never imported.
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
  var COPPER = mat(0xb87333, { metal: 0.85, rough: 0.34 });
  var STEEL = mat(0xb8c2cc, { metal: 0.85, rough: 0.30 });
  var IRON = mat(0x4a4e56, { metal: 0.75, rough: 0.45 });
  var DARK = mat(0x241e1a, { rough: 0.8 });
  function has(a) { return (spec.accessories || []).indexOf(a) >= 0; }

  function flame(p, x, y, z, s) {
    var f = grp(p, x, y, z);
    var outer = ell(f, mat(0xff8a3c, { emissive: 0xd85e12, ei: 1.1, opacity: 0.9 }),
                    0, 0.16 * s, 0, 0.11 * s, 0.24 * s, 0.11 * s);
    ell(f, mat(0xffd98a, { emissive: 0xe8a83c, ei: 1.3, opacity: 0.95 }),
        0, 0.10 * s, 0.02, 0.06 * s, 0.14 * s, 0.06 * s);
    anim.push(function (t) {
      var k = 1 + Math.sin(t * 9) * 0.10 + Math.sin(t * 23) * 0.05;
      outer.scale.set(0.11 * s * (2 - k), 0.24 * s * k, 0.11 * s * (2 - k));
      f.rotation.z = Math.sin(t * 5.1) * 0.08;
    });
    parts.flame = f; return f;
  }
  function cup(p, x, y, z, s, bronze, copper, drink) {
    var c = grp(p, x, y, z);
    lathe(c, [[0.02, 0], [0.20, 0.03], [0.30, 0.16], [0.34, 0.34], [0.32, 0.40]],
          mat(bronze, { metal: 0.8, rough: 0.36 }), 0, 0, 0, s);
    mesh(c, TOR, mat(copper, { metal: 0.85, rough: 0.32 }),
         0, 0.40 * s, 0, 0.32 * s, 0.32 * s, 0.32 * s, Math.PI / 2, 0, 0);
    ell(c, mat(drink, { emissive: 0x8a5410, ei: 0.55 }),
        0, 0.38 * s, 0, 0.28 * s, 0.035 * s, 0.28 * s); // drink surface
    for (var i = 0; i < 7; i++) { // seven division notches (Atsamonga)
      var a = i / 7 * Math.PI * 2;
      ell(c, COPPER, Math.cos(a) * 0.335 * s, (0.14 + i * 0.035) * s,
          Math.sin(a) * 0.335 * s, 0.022 * s, 0.045 * s, 0.022 * s);
    }
    tube(c, [[0.30 * s, 0.30 * s, 0], [0.52 * s, 0.42 * s, 0], [0.72 * s, 0.40 * s, 0]],
         0.035 * s, mat(bronze, { metal: 0.8, rough: 0.36 })); // ladle handle
    parts.cup = c; return c;
  }
  function sword(p, x, y, z, s, tilt) {
    var w = grp(p, x, y, z, tilt || 0, 0, 0); parts.weapon = w;
    seg(w, 0, -0.20 * s, 0, 0, 0.10 * s, 0, 0.034 * s, mat(0x3a2a1e, { rough: 0.85 }));
    mesh(w, new THREE.CylinderGeometry(0.11 * s, 0.11 * s, 0.03 * s, 16),
         COPPER, 0, 0.13 * s, 0, 1, 1, 1, 0, 0, Math.PI / 2);
    ell(w, STEEL, 0, 0.62 * s, 0, 0.045 * s, 0.50 * s, 0.016 * s); // flat blade
    mesh(w, CONE, STEEL, 0, 1.20 * s, 0, 0.045 * s, 0.18 * s, 0.016 * s);
    return w;
  }
  function dog(p, x, z) { // Q'ursha, Amirani's loyal black dog
    var d = grp(p, x, 0, z, 0, -0.5, 0); parts.dog = d;
    var fur = mat(0x2a2624, { rough: 0.95 });
    ell(d, fur, 0, 0.34, 0, 0.30, 0.19, 0.17);
    ell(d, fur, 0.34, 0.46, 0, 0.15, 0.14, 0.13);                    // head
    ell(d, fur, 0.50, 0.40, 0, 0.13, 0.08, 0.09);                    // muzzle
    ell(d, DARK, 0.62, 0.42, 0, 0.035, 0.03, 0.035);                 // nose
    [-1, 1].forEach(function (s) {
      mesh(d, CONE, fur, 0.28, 0.62, s * 0.08, 0.05, 0.16, 0.035, s * 0.15, 0, -0.1);
      ell(d, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.5 }),
          0.44, 0.50, s * 0.07, 0.022, 0.02, 0.016);
      seg(d, 0.20, 0.28, s * 0.11, 0.22, 0.03, s * 0.12, 0.045, fur);
      seg(d, -0.20, 0.28, s * 0.11, -0.22, 0.03, s * 0.12, 0.05, fur);
    });
    var tail = tube(d, [[-0.30, 0.42, 0], [-0.48, 0.55, 0.05], [-0.55, 0.72, 0.10]], 0.035, fur);
    parts.tail = tail;
    anim.push(function (t) { tail.rotation.y = Math.sin(t * 6) * 0.25; });
    bob(d, 0.012, 2.2);
    return d;
  }

  function humanoid() {
    var bulk = spec.bulk || 1, female = !!spec.female;
    var skinM = spec.steelSkin
      ? mat(spec.skin, { metal: 0.72, rough: 0.34 })
      : mat(spec.skin, { rough: 0.6 });
    var clothM = mat(spec.garment, { rough: 0.92 });
    var hairM = mat(spec.hair || 0x2a2018, { rough: 0.95 });
    var body = grp(root, 0, 0, 0, spec.lean || 0, 0, 0); parts.body = body;
    // legs / dress
    if (has('dress') || female) {
      lathe(body, [[0.36, 0.02], [0.32, 0.32], [0.21, 0.74], [0.18, 0.96]], clothM, 0, 0, 0, bulk);
      mesh(body, TOR, COPPER, 0, 0.98, 0, 0.20 * bulk, 0.20 * bulk, 0.20 * bulk, Math.PI / 2, 0, 0);
    } else {
      [-1, 1].forEach(function (s) {
        seg(body, s * 0.13 * bulk, 0.92, 0, s * 0.16 * bulk, 0.50, 0.01, 0.10 * bulk, clothM);
        // Sosruko's knees stay bare steel — the canonical weak point.
        seg(body, s * 0.16 * bulk, 0.50, 0.01, s * 0.16 * bulk, 0.08, 0.01,
            0.082 * bulk, has('bareKnees') ? skinM : clothM);
        if (has('bareKnees'))
          ell(body, skinM, s * 0.16 * bulk, 0.50, 0.07, 0.075, 0.075, 0.06);
        ell(body, mat(0x3a2e24, { rough: 0.85 }), s * 0.16 * bulk, 0.04, 0.07, 0.075, 0.04, 0.14);
      });
    }
    // torso
    lathe(body, [[0.19, 0.88], [0.23, 1.10], [0.25, 1.32], [0.19, 1.48], [0.09, 1.56]],
          clothM, 0, 0, 0, bulk);
    ell(body, spec.steelSkin ? skinM : clothM,
        0, 1.34, 0.03, 0.24 * bulk, 0.20, 0.17 * bulk);
    mesh(body, TOR, mat(0x4a3626, { rough: 0.85 }),
         0, 0.98, 0, 0.23 * bulk, 0.23 * bulk, 0.23 * bulk, Math.PI / 2, 0, 0); // belt
    if (has('copperTrim'))
      mesh(body, TOR, COPPER, 0, 1.50, 0.02, 0.16, 0.12, 0.16, Math.PI / 2.4, 0, 0);
    // burka-like felt cloak
    if (has('cloak')) {
      var cloak = lathe(body, [[0.44, 0.22], [0.38, 0.80], [0.29, 1.30], [0.21, 1.52]],
                        mat(spec.garment, { rough: 0.97, side: true }), 0, 0, -0.13, bulk);
      cloak.scale.z = 0.55; parts.cloak = cloak; sway(cloak, 'x', 0.03, 1.3);
    }
    if (has('shaggy')) for (var i = 0; i < 10; i++) {
      var a = i / 10 * Math.PI * 2;
      ell(body, hairM, Math.cos(a) * 0.30 * bulk, 1.30 - (i % 3) * 0.16,
          Math.sin(a) * 0.24 * bulk - 0.04, 0.09, 0.20, 0.07, 0.2, 0, Math.cos(a) * 0.4);
    }
    // arms, posed per accessory
    var armPose = { L: [-0.34, 0.95, 0.10], R: [0.36, 1.05, 0.14] };
    if (has('greatSword') || has('club')) armPose.R = [0.44, 1.66, 0.10];
    if (has('sword')) armPose.R = [0.42, 1.30, 0.16];
    if (has('firebrand')) armPose.L = [-0.42, 1.52, 0.18];
    if (has('cup')) { armPose.R = [0.34, 1.22, 0.34]; armPose.L = [-0.30, 1.02, 0.22]; }
    if (has('chain')) { armPose.L = [-0.52, 1.30, -0.06]; armPose.R = [0.50, 1.18, 0.20]; }
    if (has('dagger')) armPose.R = [0.38, 0.88, 0.22];
    ['L', 'R'].forEach(function (side) {
      var s = side === 'L' ? -1 : 1, end = armPose[side];
      var arm = grp(body, s * 0.24 * bulk, 1.42, 0);
      seg(arm, 0, 0, 0, (end[0] - s * 0.24 * bulk) * 0.55, (end[1] - 1.42) * 0.55, end[2] * 0.5,
          0.088 * bulk, clothM);
      seg(arm, (end[0] - s * 0.24 * bulk) * 0.55, (end[1] - 1.42) * 0.55, end[2] * 0.5,
          end[0] - s * 0.24 * bulk, end[1] - 1.42, end[2], 0.070 * bulk, skinM);
      ell(arm, skinM, end[0] - s * 0.24 * bulk, end[1] - 1.42, end[2], 0.062, 0.075, 0.062);
      parts['arm' + side] = arm; sway(arm, 'x', 0.05, 1.4, s > 0 ? 0 : 1.2);
    });
    // head
    var head = grp(body, 0, 1.72, 0); parts.head = head;
    ell(head, skinM, 0, 0, 0, 0.155, 0.185, 0.165);
    ell(head, skinM, 0, -0.10, 0.05, 0.115, 0.10, 0.12);
    ell(head, skinM, 0, -0.02, 0.165, 0.032, 0.05, 0.045);
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.058, 0.025, 0.145, 0.020, 0.016, 0.014);
      ell(head, skinM, s * 0.155, -0.01, 0, 0.03, 0.055, 0.04);
    });
    ell(head, hairM, 0, 0.085, -0.045, 0.165, 0.14, 0.17);
    if (female) tube(head, [[0, 0.10, -0.13], [0, -0.25, -0.20], [0.03, -0.62, -0.18]], 0.085, hairM);
    if (has('braids')) [-1, 1].forEach(function (s) {
      tube(head, [[s * 0.14, 0.02, 0.05], [s * 0.19, -0.32, 0.12], [s * 0.17, -0.62, 0.15]], 0.042, hairM);
    });
    if (has('headCover')) {
      ell(head, mat(0xf0e4cc, { rough: 0.92 }), 0, 0.10, -0.05, 0.185, 0.16, 0.19);
      mesh(head, TOR, COPPER, 0, 0.16, 0.02, 0.16, 0.16, 0.16, Math.PI / 2.3, 0, 0);
    }
    if (has('feltCap')) {
      mesh(head, CONE, mat(0x6a5a48, { rough: 0.95 }), 0, 0.24, -0.02, 0.17, 0.34, 0.17, -0.12, 0, 0.10);
    }
    if (has('beard')) {
      tube(head, [[0, -0.10, 0.10], [0.01, -0.36, 0.14], [0, -0.62, 0.10]],
           has('shaggy') ? 0.11 : 0.085, hairM);
      ell(head, hairM, 0, -0.13, 0.13, 0.11, 0.07, 0.07);
    }
    sway(head, 'y', id === 'syrdon' ? 0.16 : 0.07, id === 'syrdon' ? 1.6 : 0.9);
    // held / worn accessories
    if (has('dagger')) {
      var dg = grp(body, 0.38, 0.88, 0.22, 0.7, 0, 0); parts.weapon = dg;
      seg(dg, 0, -0.10, 0, 0, 0.04, 0, 0.026, mat(0x3a2a1e, { rough: 0.85 }));
      ell(dg, STEEL, 0, 0.20, 0, 0.030, 0.17, 0.012);
    }
    if (has('club')) {
      var cl = grp(body, 0.44, 1.66, 0.10, 0, 0, -0.5); parts.weapon = cl;
      tube(cl, [[0, -0.45, 0], [0.02, 0.05, 0], [0.06, 0.55, 0]], 0.085,
           mat(0x5a4632, { rough: 0.95 }));
      ell(cl, mat(0x6a543c, { rough: 0.95 }), 0.07, 0.62, 0, 0.13, 0.20, 0.13);
    }
    if (has('sword')) sword(body, 0.42, 1.30, 0.16, 0.85, -0.25);
    if (has('greatSword')) {
      sword(body, 0.44, 1.66, 0.10, 1.25, -0.15);
      particles(body, 26, 0xcfe4ff, 0.035, 0.55, 1.1, 1.5); // lightning motes
    }
    if (has('firebrand')) {
      seg(body, -0.42, 1.30, 0.18, -0.46, 1.66, 0.20, 0.032, mat(0x4a3626, { rough: 0.9 }));
      flame(body, -0.47, 1.66, 0.20, 1.0);
      particles(body, 22, 0xffb45e, 0.03, 0.4, 0.9, 1.6);
    }
    if (has('cup')) {
      var cp = cup(body, 0.34, 1.24, 0.36, 0.62, 0x8a5a34, 0xb87333, 0xe8a83c);
      sway(cp, 'z', 0.05, 1.1);
    }
    if (has('stake')) {
      seg(root, -0.85, 0, -0.35, -0.80, 1.55, -0.32, 0.055, IRON);
      mesh(root, CONE, IRON, -0.80, 1.68, -0.32, 0.07, 0.26, 0.07);
      ell(root, mat(0x565e6a, { rough: 0.9 }), -0.85, 0.08, -0.35, 0.30, 0.14, 0.28);
    }
    if (has('chain')) {
      var ch = grp(body, 0, 0, 0); parts.chain = ch;
      mesh(ch, TOR, IRON, 0, 1.28, 0.02, 0.30 * bulk, 0.34 * bulk, 0.30 * bulk, Math.PI / 2.15, 0, 0.25);
      mesh(ch, TOR, IRON, 0, 1.06, 0.02, 0.29 * bulk, 0.32 * bulk, 0.29 * bulk, Math.PI / 2.15, 0, -0.2);
      for (var li = 0; li < 7; li++) { // links running to the stake
        var f = li / 6;
        mesh(ch, TOR, IRON, -0.28 - f * 0.52, 1.30 + f * 0.16, -0.05 - f * 0.26,
             0.075, 0.075, 0.075, li % 2 ? Math.PI / 2 : 0.3, f * 1.2, 0);
      }
      anim.push(function (t) { ch.rotation.z = Math.sin(t * 1.8) * 0.02; });
    }
    if (has('dog')) dog(root, 0.78, 0.42);
    if (has('steam')) particles(body, 20, 0xd8e4ec, 0.05, 0.5, 0.8, 1.2);
    bob(body, 0.022, 1.25);
    return 1.95;
  }

  function spellFirebrand() {
    var g = grp(root, 0, 0, 0); parts.body = g;
    seg(g, 0, 0.15, 0, 0.10, 1.25, 0, 0.055, mat(spec.wood, { rough: 0.9 }));
    ell(g, mat(0x2e2118, { rough: 0.95 }), 0.11, 1.30, 0, 0.10, 0.16, 0.10);
    flame(g, 0.12, 1.38, 0, 1.9);
    particles(g, 34, spec.ember, 0.04, 0.55, 1.2, 1.2);
    // snow mound the brand is carried over
    ell(g, mat(0xe6ecf2, { rough: 0.95 }), 0, 0.02, 0, 0.55, 0.10, 0.48);
    sway(g, 'z', 0.06, 1.4); bob(g, 0.04, 1.6);
    return 2.0;
  }
  function artefactCup() {
    var g = grp(root, 0, 0.55, 0); parts.body = g;
    var cp = cup(g, -0.18, 0.25, 0, 1.35, spec.bronze, spec.copper, spec.drink);
    cp.rotation.z = -0.10; // rising/tilting toward the truthful
    particles(g, 18, 0xffd98a, 0.03, 0.5, 0.7, 0.5);
    ell(root, mat(0x4c5462, { rough: 0.9 }), 0, 0.10, 0, 0.52, 0.16, 0.46); // feast-table stone
    bob(g, 0.06, 1.1); sway(g, 'z', 0.045, 0.9);
    return 1.7;
  }

  var height;
  switch (spec.archetype) {
    case 'humanoid': height = humanoid(); break;
    case 'spell-firebrand': height = spellFirebrand(); break;
    case 'artefact-cup': height = artefactCup(); break;
    default: height = humanoid(); break;
  }
  var scale = emergenceFor(card).scale * (spec.heightScale || 1);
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
  ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  registerModels: registerModels,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate
};
});
