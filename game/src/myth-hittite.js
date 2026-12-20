// Aether Duel — expansion mythology: HITTITE (8 cards).
// Plain script like data.js/arenas.js/myth-norse-egypt-japan.js: attaches
// window.AD.MYTH_HITTITE in the browser, module.exports under Node.
// Coordinator integration (no existing file is modified by this module):
//   CARDS    -> append to catalogue (fields match game/src/cards.js exactly).
//               Art paths assets/art/<slug>.jpg + assets/cards/<slug>.jpg are
//               PLANNED paths — no art files ship with this module; generate
//               from ART_SPECS (2D) and QC per docs/myth-hittite.md.
//   FACTION  -> merge into data.js FACTIONS (hero power included).
//   VOICES   -> merge into audio.js VOICES ({f,t} shape; lowercase slug keys
//               for legendaries + faction name, as in audio.js).
//   ARENA    -> palette fields match arenas.js ARENAS entries exactly, plus
//               props/pillars notes; pillars stay on the rim following the
//               lanes, plinths sunk into the floor, never in a lane.
//   FUSIONS  -> extra recipes into the existing 6-card fusion pool (no new
//               fusion cards); same shape as cards.js FUSIONS.
//   buildModel(slug, THREE) -> living procedural 3D model matching ART_SPECS,
//               same contract as models.js: THREE.Group base at y=0, faces +Z,
//               userData.idle(t), userData.parts, userData.meta. Or call
//               registerModels(registryObject) to add slug->builder entries.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in docs).
// Roster: Common 2, Rare 2 (Spell + Artefact), Epic 2, Legendary 2 = 8;
// 6 Units + 1 Spell + 1 Artefact. Rarity is deck frequency, not lore rank:
// the mortal Hupasiya and Hannahannah's bee are Common, the state pair
// Tarhunna + Sun Goddess of Arinna are Legendary.
// RESEARCH RULE (Gun): canonical forms researched first — RESEARCH[id] is the
// binding sheet for both the 2D art and the 3D model. Hittite religion is a
// layered Hattian/Hurrian/Luwian/Hittite syncretism with NO canonical
// scripture; names below give the Hittite form first and flag Hurrian
// identifications (Teshub/Hepat) instead of silently conflating them.
// Depictions are dignified: no caricature, no fake cuneiform/hieroglyph
// lettering baked into art (text is UI-typeset), no sexualised Inara/Hupasiya
// scene, no gore in the Illuyanka killing.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_HITTITE = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTION = {
  Hittite: { name: 'Hitti', god: 'Tarhunna', color: '#c98a3c',
    hero: { name: 'Sumpah Seribu Dewa', cost: 2,
      desc: '1 damage ke unit musuh terkuat (tanpa unit: 1 damage ke kristal terlemah), lalu sembuhkan kristalmu terlemah 1.' } }
};
// Hero-power note: "thousand gods of Hatti" is the Hittites' own phrase for
// the pantheon; Tarhunna as treaty-oath guarantor is why the power punishes
// one oath-breaker and restores the land (rain) at the same time.

var VOICES = {
  tarhunna: { f: 92,  t: 'sawtooth', timbre: 'deep storm baritone, distant thunder roll under each syllable' },
  'dewi-matahari-arinna': { f: 196, t: 'triangle', timbre: 'warm queenly alto, clear dawn bell overtone' },
  Hittite:  { f: 131, t: 'triangle', timbre: 'bronze-age Anatolian, sturdy and ceremonial' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses existing engine keys where behaviour matches (freeze1, pull,
// healCrystal, multi2, zeusLane). Two NEW keys need engine work and are
// flagged in docs with nearest-existing fallbacks:
//   artSunDisc  -> fallback artTrisula (faction +1 ATK aura)
//   arinnaDawn  -> fallback poseidonWave (loses the crystal heal)
var RAW = [
  ['hupasiya','Hupasiya','Pengikat Tali','Hittite','Common','Unit',2,2,3,0.6,
    'Tali: bekukan 1 unit','freeze1',['root'],'hupasiya-rope',0.38,
    'Dewa kalah oleh ular. Manusia menang dengan tali.'],
  ['lebah-hannahannah','Lebah Hannahannah','Utusan Ibu Dewa','Hittite','Common','Unit',1,1,2,0.2,
    'Sengat pertama +1 damage','firstStrike',['buff','flying'],'hannahannah-bee',0.48,
    'Dewa-dewa mencari ke mana-mana. Lebah kecil yang menemukan.'],
  ['jamuan-purulli','Jamuan Purulli','Pesta Inara','Hittite','Rare','Spell',3,0,0,7.0,
    'Umpan pesta: tarik musuh ke jalur ini','pull',['pull'],'spell-purulli-feast',0.50,
    'Ular sebesar gunung pun datang kalau pestanya cukup besar.'],
  ['cakram-matahari-arinna','Cakram Matahari Arinna','Sayap Sang Ratu Langit','Hittite','Rare','Artefact',4,0,0,8.5,
    'Unit Hitti +1 ATK','artSunDisc',['buff'],'artefact-sun-disc',0.45,
    'Di bawah sayap matahari ini, kerajaan tidak pernah yatim.'],
  ['telipinu','Telipinu','Dewa yang Menghilang','Hittite','Epic','Unit',5,3,6,2.4,
    'Pulang: sembuhkan kristal 2','healCrystal',['heal'],'telipinu-grain',0.36,
    'Saat ia pergi, ladang ikut pergi. Saat ia pulang, musim ikut pulang.'],
  ['illuyanka','Illuyanka','Ular Purulli','Hittite','Epic','Unit',6,5,7,2.2,
    'Ular dan anaknya: serang 2 target','multi2',['multi-attack'],'illuyanka-serpent',0.44,
    'Ia pernah mengalahkan dewa badai. Ia tidak lupa rasanya.'],
  ['tarhunna','Tarhunna','Dewa Badai Hatti','Hittite','Legendary','Unit',8,6,7,4.6,
    'Petir: 3 damage ke satu jalur','zeusLane',['poison'],'tarhunna-bull',0.34,
    'Namanya berarti yang menaklukkan. Langit tidak membantahnya.'],
  ['dewi-matahari-arinna','Dewi Matahari Arinna','Ratu Langit dan Bumi','Hittite','Legendary','Unit',8,5,8,4.6,
    'Fajar Arinna: sembuhkan kristal 4, 1 damage semua musuh','arinnaDawn',['heal'],'arinna-lioness',0.34,
    'Ratu semua negeri. Fajar pun minta izin padanya.']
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

// Cross-mythology fusion recipes into the existing fusion pool (2 recipes,
// no new fusion cards/art). Ingredients: one Hittite + one existing card.
var FUSIONS = [
  { id: 'naga-aether',  recipe: ['illuyanka', 'pegasus'],   minCombinedCost: 7, energyCost: 1,
    note: 'Hittite x Olympus: Purulli serpent + winged horse = aether dragon' },
  { id: 'titan-aether', recipe: ['tarhunna', 'hercules'],   minCombinedCost: 9, energyCost: 1,
    note: 'Hittite x Olympus: storm sovereign on his bull + lion-cloak hero' }
];

// Arena: Yazilikaya, the open-air rock sanctuary NE of Hattusa (UNESCO,
// with Hattusa). Palette fields match arenas.js exactly.
var ARENA = {
  yazilikaya: {
    id: 'yazilikaya', name: 'Sanktuari Batu Yazilikaya', unlock: 'Menang melawan kubu Hitti',
    sky: { low: [0.42, 0.30, 0.24], mid: [0.86, 0.58, 0.36], top: [0.98, 0.80, 0.55],
           sunDir: [-0.55, 0.38, -0.74], sunCol: [1.0, 0.78, 0.48] },
    fog: { color: 0xb08a62, near: 44, far: 132 },
    hemi: [0xffe2bc, 0x5a4632, 1.08],
    sun: [0xffd9a0, 3.1, -22, 26, -26], fill: [0x9fc4d8, 0.45],
    stone: { h: 34, s: 20, l: 48 }, marble: '#8a7355', rock: { h: 30, s: 18, l: 36 },
    trim: 0xc98a3c, trimEmissive: 0x4a2a05, rune: '255,205,140',
    heart: 0xffb84e, heartEmissive: 0xd87e1e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xf6e2c8, cloudOpacity: 0.38, ambient: 'wisps', pillarH: 1.06, lintel: true,
    props: ['two converging limestone relief processions carved on rim rock walls (gods left, goddesses right; shallow relief, NO readable fake hieroglyphs)',
            'winged sun disc above the lintel pair, centred behind opponent crystals',
            'paired sacred-bull statues (Hurri & Sheri) flanking the far rim, on plinths',
            'lioness statue opposite the bulls, same plinth height',
            'dry Anatolian steppe grass tufts + scattered limestone crags beyond the rim'],
    pillars: 'weathered limestone, horned-cap capitals, bronze trim, brazier flames; lintel carries the winged sun disc'
  }
};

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
    if (!RESEARCH[c.id]) problems.push(c.id + ' missing research sheet');
    counts.rarity[c.rarity] = (counts.rarity[c.rarity] || 0) + 1;
    counts.type[c.type] = (counts.type[c.type] || 0) + 1;
  });
  ['Common','Rare','Epic','Legendary'].forEach(function (k) {
    if (counts.rarity[k] !== 2) problems.push('rarity ' + k + ' != 2');
  });
  if (counts.type.Unit !== 6 || counts.type.Spell !== 1 || counts.type.Artefact !== 1)
    problems.push('type split != 6 Unit / 1 Spell / 1 Artefact');
  return problems;
}

// ---- RESEARCH: binding canonical-form sheet (2D art + 3D must match) ----
var RESEARCH = {
  'hupasiya': 'Mortal man of Ziggaratta in CTH 321 (Illuyanka myth, KBo 3.7): Inara recruits him; hidden while she invites the serpent to the feast, he emerges and binds the gorged Illuyanka with a rope so the Storm God can kill it. Ordinary human, NOT a god/hero in armour: plain belted tunic, upturned-toe shoes, coiled rope as his only "weapon". No sexualised Inara scene.',
  'lebah-hannahannah': 'In the Telipinu myth the mother goddess Hannahannah sends a bee to find the vanished Telipinu; it stings his hands/feet and wipes him with wax to wake him. A real Anatolian honeybee (striped abdomen, two translucent wing pairs, six legs, stinger) — not a wasp, not a cartoon bee, no face.',
  'jamuan-purulli': 'Inara\'s feast in CTH 321, told for the purulli (spring/New Year) festival: great vessels of wine, marnuwant-drink and walhi-beer; Illuyanka and his children gorge until they cannot return to their hole. Spell art = laden feast vessels on a rock ledge above a dark burrow mouth, serpent silhouette approaching. No readable text on vessels.',
  'cakram-matahari-arinna': 'Sun discs are the emblem in the Sun Goddess of Arinna\'s cult; the winged sun disc is the Hittite royal emblem. Artefact = gold disc with feathered outstretched wings and short tail feathers, on a bronze stand. It is an emblem, not a shield/weapon; no face in the disc (that is later/other traditions), no fake hieroglyphs.',
  'telipinu': 'Son of Tarhunna and the Sun Goddess of Arinna; agriculture/fertility god whose angry disappearance (boots on wrong feet) stops all fertility until Hannahannah\'s bee wakes him and Kamrusepa heals/calms him. Young bearded god in belted kilt + pointed horned cap (divine marker in Hittite relief), grain ears in hand, bee at his shoulder, withered-to-green field split behind him.',
  'illuyanka': 'Serpent adversary of the Storm God in CTH 321, told in two versions on one tablet: v1 he beats the Storm God, is lured by Inara\'s feast, bound by Hupasiya, killed; v2 he takes the Storm God\'s heart and eyes. A great earth serpent with children, emerging from a burrow/pothole — NO wings, NO legs, NO fire breath, NO dragon horns (those are later/other dragons).',
  'tarhunna': 'Tarhunna/Tarhunt (Hittite; Hattian Taru, Hurrian Teshub, Luwian Tarhunz), from tarh- "to conquer": weather god of Hatti, chief of the state pantheon, rain/fertility, kingship, treaty-oath guarantor. Iconography: bearded man, pointed horned cap, short belted kilt, upturned-toe shoes, three-pronged thunderbolt in one hand, club/mace in the other, standing on the backs of two mountain gods (Namni & Hazzi) or on/beside his sacred bull(s) Hurri & Sheri. NOT a Zeus clone: no Greek himation, no eagle, no laurel.',
  'dewi-matahari-arinna': 'Sun Goddess of Arinna (Arinnitti; Hattian Wurusemu), queen of heaven and earth, patroness of the Hittite state and monarchy, consort of Tarhunna, mother of Telipinu and Inara. Later (13th c. BCE) identified with Hurrian Hepat; at Yazilikaya the syncretic Hepat form stands on a lioness/panther in long pleated robe and high cap, facing Tarhunna/Teshub on the mountain gods. Art uses that labelled syncretic form: long pleated robe, high cylindrical cap, sun disc above, standing on a lioness. NOT a Greek/Roman sun goddess, no bow (that is Istanu/Artemis territory), no solar chariot.'
};

// ---- ART_SPECS: 2D painted panel direction (flat 2D hand card, painterly,
// one subject/story moment, correct anatomy/hands, one light source,
// restrained glow, NO baked text/lettering, varied composition per card) ----
var ART_SPECS = {
  'hupasiya': 'Low-angle: mortal in plain ochre belted tunic hauling a thick rope looped around a vast serpent coil filling the background; strain in forearms/hands correct, feast vessels toppled at his feet, dusk steppe light.',
  'lebah-hannahannah': 'Macro hero shot: single honeybee in flight over cracked dry earth turning green at frame edge, wax droplet on forelegs, translucent wings catching dawn light; shallow depth, no cartoon face.',
  'jamuan-purulli': 'Still-life with menace: three great storage vessels (wine, marnuwant, walhi) brimming on a limestone ledge, dark burrow mouth below, serpent head silhouette rising toward the feast out of focus; spring festival banners, no text.',
  'cakram-matahari-arinna': 'Centred emblem study: gold winged sun disc on bronze stand against deep lapis dusk, feather layers individually painted, restrained halo; symmetrical but hand-painted, no lettering, no face in disc.',
  'telipinu': 'Young god in horned cap and belted kilt stepping from withered brown field (left) into green grain (right), grain ears raised, tiny bee at his shoulder, boots visibly on wrong feet as the myth detail.',
  'illuyanka': 'Massive wingless earth serpent rearing from a burrow mouth in limestone, two smaller serpent children coiling at its base, feast vessels crushed nearby, storm clouds gathering above; scales wet-earth green-brown, no wings/horns/fire.',
  'tarhunna': 'Bearded storm god striding atop two bowed mountain-god figures, three-pronged thunderbolt raised, club in other hand, sacred bull at his feet, rain shafts breaking over Anatolian plateau; horned cap, belted kilt, upturned shoes.',
  'dewi-matahari-arinna': 'Queenly goddess in long pleated robe and high cap standing calmly on a lioness, sun disc radiant above her, dawn breaking over Hattusa rooftops behind; dignified frontal procession pose echoing Yazilikaya relief.'
};

// ---- MODEL_SPECS: 3D archetype + colours matching ART_SPECS ----
var MODEL_SPECS = {
  'hupasiya':   { archetype: 'humanoid', skin: 0xb8845a, garment: 0xa87a3c, hair: 0x2e2118, bulk: 0.95, accessories: ['ropeCoil','belt','upturnedShoes'] },
  'lebah-hannahannah': { archetype: 'bee', body: 0xd8a83c, stripe: 0x2e2118, wing: 0xe8f0f0 },
  'jamuan-purulli':    { archetype: 'spell-feast', vessel: 0x9a5a34, wine: 0x6e2434, rock: 0x8a7355 },
  'cakram-matahari-arinna': { archetype: 'artefact-sun-disc', gold: 0xd9a83f, bronze: 0x8a6238, lapis: 0x2e4a7a },
  'telipinu':   { archetype: 'humanoid', skin: 0xc09060, garment: 0x6a7a3a, hair: 0x3a2a1c, bulk: 1.0, accessories: ['hornedCap','grainEars','beeCompanion','belt','upturnedShoes'] },
  'illuyanka':  { archetype: 'serpent', scales: 0x4a5e3a, belly: 0x9aa87a, bulk: 1.35, accessories: ['serpentChildren','burrowMound'] },
  'tarhunna':   { archetype: 'humanoid', skin: 0xb8845a, garment: 0x7a3a2e, hair: 0x2e2118, bulk: 1.2, accessories: ['hornedCap','thunderbolt','club','mountainGods','bull','beard','belt','upturnedShoes'] },
  'dewi-matahari-arinna': { archetype: 'humanoid', skin: 0xc89868, garment: 0xe8dcc0, hair: 0x2e2118, female: true, bulk: 1.0, accessories: ['pleatedRobe','highCap','sunDisc','lioness'] }
};

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, lathe robes/vessels, tube coils; NO BoxGeometry anywhere).
// THREE is passed in, never imported. ----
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
  var BRONZE = mat(0x8a6238, { metal: 0.8, rough: 0.4 });
  var DARK = mat(0x241e1a, { rough: 0.8 });
  function has(a) { return (spec.accessories || []).indexOf(a) >= 0; }

  function headHuman(p, y, female) {
    var skin = mat(spec.skin, { rough: 0.6 });
    var h = grp(p, 0, y, 0);
    ell(h, skin, 0, 0, 0, 0.155, 0.185, 0.165);
    ell(h, skin, 0, -0.10, 0.05, 0.115, 0.10, 0.12);
    ell(h, skin, 0, -0.02, 0.165, 0.032, 0.05, 0.045);
    [-1, 1].forEach(function (s) {
      ell(h, DARK, s * 0.058, 0.025, 0.145, 0.020, 0.016, 0.014);
      ell(h, skin, s * 0.155, -0.01, 0, 0.03, 0.055, 0.04);
    });
    var hairM = mat(spec.hair || 0x2e2118, { rough: 0.95 });
    if (has('beard')) ell(h, hairM, 0, -0.16, 0.07, 0.13, 0.16, 0.11); // full beard
    if (female) tube(h, [[0, 0.08, -0.13], [0, -0.3, -0.2], [0.03, -0.7, -0.18]], 0.085, hairM);
    else ell(h, hairM, 0, 0.09, -0.05, 0.16, 0.13, 0.16);
    if (has('hornedCap')) { // pointed divine cap with horn rows (relief marker)
      mesh(h, CONE, mat(0xe8dcc0, { rough: 0.7 }), 0, 0.30, -0.01, 0.15, 0.42, 0.15);
      [-1, 1].forEach(function (s) {
        mesh(h, CONE, GOLD, s * 0.13, 0.20, 0.02, 0.035, 0.16, 0.035, 0, 0, s * -0.9);
        mesh(h, CONE, GOLD, s * 0.12, 0.32, 0.0, 0.03, 0.13, 0.03, 0, 0, s * -0.9);
      });
    }
    if (has('highCap')) { // tall cylindrical queenly cap
      mesh(h, new THREE.CylinderGeometry(0.13, 0.15, 0.34, 16),
           mat(0xe8dcc0, { rough: 0.7 }), 0, 0.32, -0.01);
      mesh(h, TOR, GOLD, 0, 0.48, -0.01, 0.135, 0.135, 0.135, Math.PI / 2, 0, 0);
    }
    parts.head = h; sway(h, 'y', 0.06, 0.7); return h;
  }

  function quadruped(p, fur, opts) { // bull / lioness mount, faces +Z
    opts = opts || {};
    var m = mat(fur, { rough: 0.9 }), belly = mat(opts.belly || fur, { rough: 0.9 });
    var g = grp(p, 0, 0, 0);
    ell(g, m, 0, 0.52, 0, 0.34, 0.30, 0.52);                 // barrel body
    ell(g, belly, 0, 0.40, 0.02, 0.28, 0.22, 0.44);
    var head = grp(g, 0, 0.68, 0.52);
    ell(head, m, 0, 0, 0, 0.20, 0.20, 0.22);
    ell(head, belly, 0, -0.08, 0.16, 0.13, 0.11, 0.14);      // muzzle
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.09, 0.05, 0.17, 0.028, 0.024, 0.02);
      ell(head, m, s * 0.19, 0.10, -0.02, 0.06, 0.09, 0.04); // ears
      if (opts.horns) tube(head, [[s * 0.14, 0.14, 0], [s * 0.30, 0.24, 0.02],
                                  [s * 0.34, 0.42, 0.04]], 0.035, mat(0xe8dcc0, { rough: 0.6 }));
    });
    if (opts.mane) ell(head, mat(opts.mane, { rough: 0.95 }), 0, 0.02, -0.10, 0.27, 0.28, 0.18);
    [[-0.2, 0.34], [0.2, 0.34], [-0.2, -0.34], [0.2, -0.34]].forEach(function (q) {
      seg(g, q[0], 0.42, q[1], q[0], 0.05, q[1], 0.085, m);
      ell(g, DARK, q[0], 0.035, q[1] + 0.04, 0.075, 0.04, 0.10); // hoof/paw
    });
    var tail = tube(g, [[0, 0.62, -0.5], [0.08, 0.35, -0.66], [0.02, 0.12, -0.6]],
                    0.035, m);
    sway(tail, 'z', 0.12, 1.4); sway(head, 'y', 0.08, 0.6);
    parts.mount = g; parts.mountHead = head; return g;
  }

  function humanoid(baseY) {
    var bulk = spec.bulk || 1, female = !!spec.female;
    var skinM = mat(spec.skin, { rough: 0.6 });
    var clothM = mat(spec.garment, { rough: 0.9 });
    var body = grp(root, 0, baseY || 0, 0); parts.body = body;
    if (female || has('pleatedRobe')) {
      lathe(body, [[0.36, 0.02], [0.31, 0.32], [0.21, 0.74], [0.18, 0.96]], clothM, 0, 0, 0, bulk);
      for (var i = 0; i < 9; i++) { // pleats
        var a = (i / 9 - 0.5) * 2.2;
        tube(body, [[Math.sin(a) * 0.20, 0.92, Math.cos(a) * 0.20],
                    [Math.sin(a) * 0.34, 0.06, Math.cos(a) * 0.34]],
             0.016, mat(0xcbb894, { rough: 0.9 }));
      }
    } else { // belted kilt + bare legs + upturned-toe shoes
      lathe(body, [[0.28, 0.44], [0.25, 0.68], [0.20, 0.94]], clothM, 0, 0, 0, bulk);
      [-1, 1].forEach(function (s) {
        seg(body, s * 0.13 * bulk, 0.56, 0, s * 0.15 * bulk, 0.07, 0.02, 0.085 * bulk, skinM);
        ell(body, mat(0x6a4a2e, { rough: 0.85 }), s * 0.15 * bulk, 0.04, 0.09, 0.07, 0.035, 0.13);
        mesh(body, CONE, mat(0x6a4a2e, { rough: 0.85 }), s * 0.15 * bulk, 0.07, 0.22,
             0.045, 0.12, 0.045, 0.9, 0, 0); // upturned toe
      });
    }
    lathe(body, [[0.20, 0.90], [0.24, 1.12], [0.26, 1.34], [0.20, 1.50], [0.10, 1.58]],
          clothM, 0, 0, 0, bulk);
    ell(body, clothM, 0, 1.36, 0.03, 0.25 * bulk, 0.20, 0.18 * bulk);
    if (has('belt')) mesh(body, TOR, mat(0x5a3c22, { rough: 0.8 }), 0, 1.0, 0,
                          0.24 * bulk, 0.24 * bulk, 0.24 * bulk, Math.PI / 2, 0, 0);
    // arms: right raised if weapon, left forward
    var armR = grp(body, 0.26 * bulk, 1.44, 0), armL = grp(body, -0.26 * bulk, 1.44, 0);
    seg(armR, 0, 0, 0, 0.22, has('thunderbolt') ? 0.34 : -0.34, 0.06, 0.075 * bulk, skinM);
    seg(armL, 0, 0, 0, -0.20, -0.30, 0.14, 0.075 * bulk, skinM);
    ell(armR, skinM, 0.24, has('thunderbolt') ? 0.38 : -0.38, 0.07, 0.06, 0.07, 0.06);
    ell(armL, skinM, -0.22, -0.34, 0.16, 0.06, 0.07, 0.06);
    sway(armR, 'z', 0.05, 1.1); sway(armL, 'z', 0.05, 1.1, 0.6);
    parts.armR = armR; parts.armL = armL;
    headHuman(body, 1.78, female);
    bob(body, 0.015, 1.6); // breathing
    return body;
  }

  if (id === 'hupasiya') {
    var b1 = humanoid(0);
    var ropeM = mat(0xb89868, { rough: 0.95 });
    var coil = grp(b1, -0.48, 1.06, 0.18); // rope coil in left hand
    for (var i = 0; i < 3; i++)
      mesh(coil, TOR, ropeM, 0, i * 0.07, 0, 0.17 - i * 0.02, 0.17 - i * 0.02, 0.17 - i * 0.02,
           Math.PI / 2.3, 0, 0);
    tube(root, [[-0.48, 1.02, 0.2], [-0.7, 0.4, 0.5], [-0.35, 0.06, 0.85], [0.25, 0.05, 0.95]],
         0.03, ropeM); // loose rope end on the ground
    parts.weapon = coil; sway(coil, 'x', 0.08, 1.3);
  } else if (id === 'lebah-hannahannah') {
    var bee = grp(root, 0, 0.85, 0); parts.body = bee;
    var bodyM = mat(spec.body, { rough: 0.55 }), stripeM = mat(spec.stripe, { rough: 0.7 });
    ell(bee, bodyM, 0, 0, -0.16, 0.20, 0.19, 0.30);                    // abdomen
    [-0.30, -0.16, -0.02].forEach(function (z) {
      mesh(bee, TOR, stripeM, 0, 0, z, 0.185, 0.175, 0.185);
    });
    mesh(bee, CONE, stripeM, 0, 0, -0.52, 0.05, 0.16, 0.05, -Math.PI / 2, 0, 0); // stinger
    ell(bee, stripeM, 0, 0.03, 0.20, 0.17, 0.17, 0.17);                // thorax
    ell(bee, stripeM, 0, 0.05, 0.42, 0.13, 0.13, 0.12);                // head
    [-1, 1].forEach(function (s) {
      ell(bee, DARK, s * 0.08, 0.09, 0.50, 0.045, 0.06, 0.03);         // compound eyes
      tube(bee, [[s * 0.05, 0.16, 0.48], [s * 0.12, 0.30, 0.58]], 0.012, stripeM); // antenna
      for (var l = 0; l < 3; l++)                                      // six legs
        seg(bee, s * 0.12, -0.08, 0.28 - l * 0.14, s * 0.30, -0.34, 0.34 - l * 0.18,
            0.02, stripeM);
    });
    var wingM = mat(spec.wing, { rough: 0.25, opacity: 0.45, side: true });
    var wings = [];
    [-1, 1].forEach(function (s) {
      var w = grp(bee, s * 0.08, 0.16, 0.16);
      ell(w, wingM, s * 0.30, 0.05, -0.10, 0.34, 0.015, 0.15, 0, s * 0.4, s * 0.25);
      ell(w, wingM, s * 0.22, 0.02, -0.26, 0.24, 0.012, 0.11, 0, s * 0.55, s * 0.2);
      wings.push(w);
    });
    parts.wingL = wings[0]; parts.wingR = wings[1];
    anim.push(function (t) { // fast wingbeat + hover
      var f = Math.sin(t * 42) * 0.55;
      wings[0].rotation.z = f; wings[1].rotation.z = -f;
      bee.position.y = 0.85 + Math.sin(t * 2.4) * 0.07;
      bee.rotation.y = Math.sin(t * 0.9) * 0.25;
    });
    particles(root, 26, 0xffd98a, 0.035, 0.7, 1.1, 0.25); // pollen motes
  } else if (id === 'jamuan-purulli') {
    var rockM = mat(spec.rock, { rough: 0.95 });
    ell(root, rockM, 0, 0.10, 0, 0.85, 0.22, 0.62);                    // limestone ledge
    ell(root, mat(0x1c1610, { rough: 1 }), 0, 0.16, 0.52, 0.34, 0.20, 0.16); // burrow mouth
    var vesselM = mat(spec.vessel, { rough: 0.75 });
    [[-0.42, 0.95, spec.wine], [0, 1.25, 0xd8a83c], [0.42, 0.95, 0xe8dcc0]].forEach(function (v, i) {
      var g = grp(root, v[0], 0.24, -0.08 + (i % 2) * 0.1);
      lathe(g, [[0.10, 0], [0.24, 0.18], [0.28, 0.45], [0.16, 0.72], [0.20, 0.82]],
            vesselM, 0, 0, 0, v[1]);
      ell(g, mat(v[2], { rough: 0.3, emissive: v[2], ei: 0.18 }), 0, 0.80 * v[1], 0,
          0.17 * v[1], 0.035, 0.17 * v[1]);                            // brimming surface
      [-1, 1].forEach(function (s) {                                 // handles
        tube(g, [[s * 0.16, 0.72, 0], [s * 0.34, 0.55, 0], [s * 0.26, 0.34, 0]],
             0.03, vesselM);
      });
      sway(g, 'z', 0.012, 0.9, i * 0.8);
    });
    particles(root, 34, 0xffc87a, 0.04, 0.85, 1.5, 0.5);               // festival motes
    parts.body = root;
  } else if (id === 'cakram-matahari-arinna') {
    var stand = grp(root, 0, 0, 0);
    lathe(stand, [[0.34, 0.02], [0.26, 0.12], [0.10, 0.30], [0.08, 0.62]], BRONZE, 0, 0, 0);
    var disc = grp(root, 0, 1.18, 0); parts.body = disc; parts.weapon = disc;
    mesh(disc, new THREE.CylinderGeometry(0.42, 0.42, 0.07, 36), GOLD, 0, 0, 0,
         1, 1, 1, Math.PI / 2, 0, 0);
    ell(disc, mat(0xffe2a0, { metal: 0.7, rough: 0.25, emissive: 0x8a5a10, ei: 0.55 }),
        0, 0, 0.045, 0.30, 0.30, 0.03);
    mesh(disc, TOR, mat(spec.lapis, { rough: 0.4 }), 0, 0, 0.05, 0.36, 0.36, 0.36);
    [-1, 1].forEach(function (s) { // layered feather wings
      var w = grp(disc, s * 0.38, 0.05, -0.02);
      for (var i = 0; i < 7; i++) {
        var f = i / 6;
        ell(w, GOLD, s * (0.18 + f * 0.62), 0.16 - f * 0.30, 0,
            0.34 - f * 0.10, 0.07, 0.035, 0, 0, s * (0.35 - f * 0.55));
        ell(w, BRONZE, s * (0.14 + f * 0.48), -0.02 - f * 0.26, -0.01,
            0.28 - f * 0.08, 0.06, 0.03, 0, 0, s * (0.15 - f * 0.45));
      }
      sway(w, 'z', 0.04, 1.2, s > 0 ? 0 : 0.5);
      if (s < 0) parts.wingL = w; else parts.wingR = w;
    });
    for (var tI = -2; tI <= 2; tI++) // tail feathers
      ell(disc, GOLD, tI * 0.11, -0.55, -0.02, 0.055, 0.22, 0.03, 0, 0, tI * 0.18);
    bob(disc, 0.04, 1.4);
    particles(root, 30, 0xffd98a, 0.04, 0.9, 1.7, 0.4);
  } else if (id === 'telipinu') {
    var b2 = humanoid(0);
    var grainM = mat(0xd8b85e, { rough: 0.8 });
    var sheaf = grp(b2, 0.52, 1.06, 0.10); // grain ears in right hand
    for (var gi = 0; gi < 7; gi++) {
      var ga = (gi / 6 - 0.5) * 0.9;
      tube(sheaf, [[0, -0.25, 0], [Math.sin(ga) * 0.16, 0.22, 0]], 0.014,
           mat(0x9aa85e, { rough: 0.9 }));
      ell(sheaf, grainM, Math.sin(ga) * 0.18, 0.34, 0, 0.045, 0.13, 0.045, 0, 0, -ga);
    }
    parts.weapon = sheaf; sway(sheaf, 'z', 0.07, 1.5);
    // companion bee orbiting his shoulder (Hannahannah's messenger)
    var mini = grp(root, 0, 0, 0);
    ell(mini, mat(0xd8a83c, { rough: 0.55 }), 0, 0, 0, 0.055, 0.05, 0.085);
    mesh(mini, TOR, DARK, 0, 0, -0.02, 0.05, 0.048, 0.05);
    var mw = ell(mini, mat(0xe8f0f0, { opacity: 0.5, side: true }), 0, 0.06, 0,
                 0.11, 0.01, 0.05);
    anim.push(function (t) {
      var a = t * 1.7;
      mini.position.set(Math.cos(a) * 0.55, 1.95 + Math.sin(t * 3.1) * 0.08,
                        Math.sin(a) * 0.55);
      mini.rotation.y = -a; mw.rotation.z = Math.sin(t * 40) * 0.5;
    });
    particles(root, 24, 0xb8d88a, 0.035, 0.8, 1.4, 0.2); // returning fertility
  } else if (id === 'illuyanka') {
    var scaleM = mat(spec.scales, { rough: 0.55 }), bellyM = mat(spec.belly, { rough: 0.7 });
    ell(root, mat(0x7a6448, { rough: 1 }), 0, 0.08, -0.25, 0.95, 0.24, 0.8); // burrow mound
    ell(root, mat(0x171208, { rough: 1 }), 0, 0.18, 0.28, 0.42, 0.26, 0.2);   // burrow mouth
    var coilPts = [];
    for (var ci = 0; ci <= 10; ci++) {
      var ca = ci / 10 * Math.PI * 3.4;
      coilPts.push([Math.cos(ca) * (0.72 - ci * 0.035), 0.16 + ci * 0.035,
                    Math.sin(ca) * (0.55 - ci * 0.025) - 0.1]);
    }
    tube(root, coilPts, 0.17, scaleM);                                  // great coil
    var neck = grp(root, 0.1, 0.45, 0.15); parts.body = neck;
    tube(neck, [[0, 0, 0], [0.08, 0.45, 0.08], [0.02, 0.85, 0.16]], 0.155, scaleM);
    tube(neck, [[0.02, 0.05, 0.13], [0.10, 0.45, 0.20], [0.04, 0.82, 0.27]], 0.10, bellyM);
    var shead = grp(neck, 0.02, 1.0, 0.22); parts.head = shead;
    ell(shead, scaleM, 0, 0, 0, 0.21, 0.18, 0.30);
    ell(shead, bellyM, 0, -0.11, 0.10, 0.16, 0.08, 0.24);               // jaw
    [-1, 1].forEach(function (s) {
      ell(shead, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.7 }),
          s * 0.13, 0.07, 0.14, 0.035, 0.045, 0.03);                    // eyes
      for (var ti = 0; ti < 4; ti++)
        mesh(shead, CONE, mat(0xf0ead8), s * 0.11, -0.09, 0.02 + ti * 0.09,
             0.018, 0.07, 0.018, Math.PI, 0, 0);                        // teeth
    });
    tube(shead, [[0, -0.06, 0.30], [0, -0.08, 0.48]], 0.018,
         mat(0xa83a3a, { rough: 0.5 }));                                // tongue
    sway(neck, 'z', 0.07, 0.9); sway(shead, 'y', 0.14, 0.7);
    [-0.62, 0.66].forEach(function (x, i) { // serpent children
      var kid = grp(root, x, 0.10, 0.42);
      tube(kid, [[0, 0, -0.2], [0.12, 0.05, 0.05], [0, 0.28, 0.18]], 0.07, scaleM);
      ell(kid, scaleM, 0, 0.36, 0.22, 0.09, 0.08, 0.13);
      [-1, 1].forEach(function (s) {
        ell(kid, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.6 }),
            s * 0.055, 0.40, 0.28, 0.016, 0.02, 0.014);
      });
      sway(kid, 'z', 0.10, 1.3, i * 1.2);
    });
  } else if (id === 'tarhunna') {
    // two bowed mountain gods as his footing (Yazilikaya central relief)
    [-0.34, 0.34].forEach(function (x) {
      var mg = grp(root, x, 0, -0.05);
      lathe(mg, [[0.30, 0.02], [0.24, 0.28], [0.16, 0.52]], mat(0x6a5a48, { rough: 0.95 }), 0, 0, 0);
      ell(mg, mat(0xa87a52, { rough: 0.7 }), 0, 0.62, 0.05, 0.13, 0.15, 0.13);
      mesh(mg, CONE, mat(0xe8dcc0, { rough: 0.7 }), 0, 0.86, 0.03, 0.12, 0.32, 0.12);
      mg.rotation.x = 0.18; // bowed under the storm god
    });
    var bull = quadruped(root, 0x5a4030, { belly: 0x8a6a4e, horns: true });
    bull.position.set(0, 0, 0.62); bull.scale.setScalar(0.82);          // sacred bull before him
    var b3 = humanoid(0.78);                                            // strides on mountains
    var bolt = grp(b3, 0.56, 2.02, 0.08); parts.weapon = bolt;
    var boltM = mat(0xffd98a, { metal: 0.4, rough: 0.3, emissive: 0xa87a10, ei: 0.9 });
    seg(bolt, 0, -0.3, 0, 0, 0.28, 0, 0.035, boltM);
    [-0.16, 0, 0.16].forEach(function (x) {                             // three prongs
      mesh(bolt, CONE, boltM, x, 0.46, 0, 0.05, 0.34, 0.05, 0, 0, x * -1.4);
    });
    var club = grp(b3, -0.52, 1.02, 0.18);
    tube(club, [[0, -0.3, 0], [0.03, 0.1, 0], [0, 0.42, 0]], 0.055, BRONZE);
    ell(club, BRONZE, 0, 0.48, 0, 0.11, 0.14, 0.11);
    sway(club, 'z', 0.06, 1.0);
    particles(root, 40, 0xaed4ff, 0.04, 1.0, 2.2, 0.6);                 // rain/lightning motes
  } else if (id === 'dewi-matahari-arinna') {
    var lioness = quadruped(root, 0xb08a52, { belly: 0xd8bc8a });
    lioness.scale.setScalar(1.05);
    var b4 = humanoid(0.80);                                            // stands on lioness
    var disc2 = grp(b4, 0, 2.42, -0.10);                                // sun disc above cap
    mesh(disc2, new THREE.CylinderGeometry(0.30, 0.30, 0.05, 32), GOLD, 0, 0, 0,
         1, 1, 1, Math.PI / 2, 0, 0);
    ell(disc2, mat(0xffe2a0, { emissive: 0x8a5a10, ei: 0.7 }), 0, 0, 0.035, 0.21, 0.21, 0.025);
    parts.aura = disc2; bob(disc2, 0.03, 1.2);
    var sceptre = grp(b4, -0.52, 1.04, 0.18); parts.weapon = sceptre;
    seg(sceptre, 0, -0.5, 0, 0, 0.55, 0, 0.028, GOLD);
    ell(sceptre, GOLD, 0, 0.66, 0, 0.07, 0.10, 0.07);
    particles(root, 36, 0xffd98a, 0.04, 0.95, 2.0, 0.5);                // dawn motes
  }

  var em = emergenceFor(card);
  root.scale.setScalar(em.scale);
  var meshes = 0; root.traverse(function (o) { if (o.isMesh) meshes++; });
  root.userData = {
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); },
    parts: parts,
    meta: { id: id, rarity: card.rarity, scale: em.scale, arrival: em.arrival,
            height: 2.0 * em.scale, meshes: meshes }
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
  FACTION: FACTION, VOICES: VOICES, CARDS: CARDS, byId: byId,
  FUSIONS: FUSIONS, ARENA: ARENA, RESEARCH: RESEARCH, ART_SPECS: ART_SPECS,
  MODEL_SPECS: MODEL_SPECS, cardValue: cardValue, cardBudget: cardBudget,
  balanceRatio: balanceRatio, emergenceFor: emergenceFor, validate: validate,
  buildModel: buildModel, registerModels: registerModels
};
});
