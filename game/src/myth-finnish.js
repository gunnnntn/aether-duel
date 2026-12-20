// Aether Duel — expansion: Finnish (Kalevala). 8 faction cards
// (Common 2 / Rare 2 / Epic 2 / Legendary 2, incl. 1 Spell + 1 Artefact)
// + 2 invented cross-mythology Fusion cards. Same schema as cards.js;
// coordinator wires this module in (it does not modify data.js/cards.js).
// Väinämöinen is the faction hero + the Spell (his kantele song), not a
// unit, so Ukko and Louhi can hold the two Legendary slots and the Sampo
// the Artefact slot inside an 8-card roster.
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio inside 0.90-1.10 (validateExpansion() recomputes).
//
// RESEARCH RULE (Gun): canonical forms researched before art/model.
// RESEARCH[id] records form/head/body/limbs/clothing/weapons/symbols/
// colours/variants/limits/mustNotChange. Full citations in
// docs/myth-finnish.md. Fusion cards are invented, labelled as such.
// New fx key needing engine support: artSampo (all other fx keys already
// exist in cards.js/data.js: healCrystal, huntWeak, reviveWeak,
// spellFog, laneAura, zeusLane, freezeLane, flying, griffin).
//
// Models: buildModel(id, THREE) -> THREE.Group, base y=0, faces +Z,
// userData {idle(t), parts, meta} matching models.js convention.
// No BoxGeometry anywhere; lathe/ellipsoid/tube/segment forms only.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_FINNISH = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = ['Finnish'];
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
var RAW = [
  ['saunatonttu','Saunatonttu','Penjaga Sauna','Finnish','Common','Unit',1,1,2,0.2,
    'Sembuhkan kristal 1','healCrystal',['heal'],'sauna-tonttu',0.42,
    'Jaga sopan santun di sauna. Ia mendengar semuanya.'],
  ['hiiden-hirvi','Hiiden Hirvi','Rusa Buatan Hiisi','Finnish','Common','Unit',2,3,2,0.4,
    'Lacak: serang unit terlemah','huntWeak',['hunt'],'hiisi-elk',0.40,
    'Dibuat dari dedalu dan ilalang, dikejar dengan ski.'],
  ['lemminkainen','Lemminkäinen','Pahlawan Nekat','Finnish','Rare','Unit',4,4,4,1.6,
    'Bangkit lemah sekali','reviveWeak',['revive'],'lemminkainen-hero',0.32,
    'Ibunya menyisir sungai kematian dan menyanyikannya pulang.'],
  ['nyanyian-kantele','Nyanyian Kantele','Lagu Väinämöinen','Finnish','Rare','Spell',3,0,0,7.0,
    'Musuh segaris -2 ATK 1 ronde','spellFog',['freeze'],'spell-kantele',0.45,
    'Seluruh Pohjola tertidur oleh lima senar tulang rahang pike.'],
  ['ilmarinen','Ilmarinen','Pandai Besi Abadi','Finnish','Epic','Unit',5,4,5,2.8,
    'Tempaan: unit segaris +1 ATK','laneAura',['buff'],'ilmarinen-smith',0.32,
    'Ia menempa kubah langit tanpa bekas palu sedikit pun.'],
  ['sampo','Sampo','Penggiling Kelimpahan','Finnish','Epic','Artefact',4,0,0,8.5,
    'Awal giliran: kristal terlemah sembuh 2','artSampo',['heal'],'artefact-sampo',0.50,
    'Satu sisi tepung, satu sisi garam, satu sisi uang.'],
  ['ukko','Ukko','Bapa Langit','Finnish','Legendary','Unit',8,6,7,4.6,
    'Petir: 3 damage ke satu jalur','zeusLane',['poison'],'ukko-thunder',0.32,
    'Guntur adalah bunyi keretanya melintasi awan.'],
  ['louhi','Louhi','Nyonya Pohjola','Finnish','Legendary','Unit',7,5,6,5.2,
    'Gelap Pohjola: bekukan satu jalur','freezeLane',['freeze','flying'],'louhi-eagle',0.38,
    'Ia menyembunyikan matahari, lalu datang sebagai elang raksasa.'],

  // ---- Fusion (2, invented cross-mythology combinations) ----
  ['hirvi-bersayap','Hirvi Bersayap','Fusion Finlandia × Olympus','Fusion','Epic','Fusion',5,4,5,2.8,
    'Terbang: lewati unit darat','flying',['flying'],'winged-elk',0.40,
    'Rusa Hiisi kini tidak bisa dikejar dengan ski.'],
  ['kokko-api','Kokko Api','Fusion Finlandia × Olympus','Fusion','Legendary','Fusion',7,5,7,4.7,
    'Bekukan satu jalur','freezeLane',['freeze','flying'],'kokko-fire-eagle',0.42,
    'Elang utara menyemburkan api di atas laut beku.']
];

var CARDS = RAW.map(function (r) {
  return { id: r[0], slug: r[0], name: r[1], epithet: r[2], faction: r[3],
    rarity: r[4], type: r[5], cost: r[6], atk: r[7], hp: r[8],
    effectValue: r[9], effect: r[10], fx: r[11], keywords: r[12],
    model: r[13], artFocus: { x: 0.5, y: r[14] }, flavour: r[15],
    art: 'assets/art/' + r[0] + '.jpg',
    cardArt: 'assets/cards/' + r[0] + '.jpg',
    legendaryArrival: r[4] === 'Legendary' || r[5] === 'Fusion' };
});
var byId = {};
CARDS.forEach(function (c) { byId[c.id] = c; });

// Fusion recipes: one Finnish ingredient + one existing Greek card.
// Engine fallback as in cards.js: combined cost >= minCombinedCost, +1 energy.
var FUSIONS = [
  { id: 'hirvi-bersayap', home: 'Finnish', recipe: ['hiiden-hirvi', 'pegasus'], minCombinedCost: 4, energyCost: 1 },
  { id: 'kokko-api', home: 'Finnish', recipe: ['louhi', 'phoenix'], minCombinedCost: 7, energyCost: 1 }
].map(function (f) { f.card = byId[f.id]; return f; });

// Hero power (cost 2, benchmarked vs Zeus 3 dmg / Poseidon wave+heal /
// Hades token: comparable swing, no strictly-better effect).
var HERO_POWERS = {
  Finnish: { name: 'Nyanyian Väinämöinen', cost: 2, god: 'Väinämöinen', color: '#3e7ea6',
    desc: 'Musuh di satu jalur -1 ATK selama 1 ronde. Jika jalur kosong: sembuhkan kristalmu terlemah 2.' }
};
var FACTION_INFO = { Finnish: { name: 'Finlandia', god: 'Väinämöinen',
  color: '#3e7ea6', hero: HERO_POWERS.Finnish } };

// Voice profiles, audio.js VOICES-compatible {f:Hz, t:waveform} + character.
var VOICES = {
  Finnish: { f: 130, t: 'triangle', character: 'low runo chant, lake-calm' },
  vainamoinen: { f: 98, t: 'sine', character: 'ancient singer bass, kantele resonance' },
  ukko: { f: 82, t: 'sawtooth', character: 'thunder grandfather bass, distant rumble' },
  louhi: { f: 220, t: 'sawtooth', character: 'sharp northern alto, eagle screech edge' },
  lemminkainen: { f: 185, t: 'square', character: 'handsome reckless young tenor' },
  ilmarinen: { f: 110, t: 'triangle', character: 'steady smith baritone, hammer rhythm' },
  saunatonttu: { f: 175, t: 'triangle', character: 'small gruff sauna whisper' }
};

// Arena theme spec in arenas.js palette format. Pillars integrated: same
// rim coordinates/footprint rules as arenas.js (lanes x -4.9/0/+4.9, three
// mirrored pillar pairs + brazier pair on two-step plinths sunk into the
// floor, never in a lane or before a crystal); only capital/motif/material
// change so readability and lane colours never change.
var ARENAS = {
  pohjola: { id: 'pohjola', name: 'Tepi Danau Pohjola', unlock: 'Menang melawan kubu Finlandia',
    sky: { low: [0.08,0.16,0.28], mid: [0.24,0.44,0.58], top: [0.72,0.86,0.92], sunDir: [0.45,0.28,-0.8], sunCol: [0.9,0.96,1.0] },
    fog: { color: 0x2c4256, near: 38, far: 122 }, hemi: [0xdcecf8, 0x1e2c34, 0.98],
    sun: [0xeaf4ff, 2.5, 22, 20, -26], fill: [0x8fc8b8, 0.55],
    stone: { h: 205, s: 12, l: 36 }, marble: '#2c4256', rock: { h: 200, s: 14, l: 26 },
    trim: 0xc8a24a, trimEmissive: 0x33240a, rune: '140,255,205',
    heart: 0x7fe8c8, heartEmissive: 0x1e9e78, flame: 0xff9a3c, flameLight: 0xffa85e,
    clouds: 0xe4eef4, cloudOpacity: 0.5, ambient: 'wisps', pillarH: 1.02,
    props: ['aurora ribbons (green-violet) high behind opponent crystals, slow sway',
            'dark spruce/pine silhouettes + white birch trunks on rim rocks',
            'frozen lake sheen beyond rim, low mist wisps',
            'log sauna braziers (kiuas stones) replacing open braziers'],
    pillars: 'white birch-trunk pillars with dark bark bands and spruce-branch capital, snow-capped two-step plinths, abstract carved wave band (no runic text), kiuas-stone braziers' }
};
var ARENA_LIST = [{ id: 'pohjola', name: ARENAS.pohjola.name, unlock: ARENAS.pohjola.unlock }];

// ---- Research sheet (Gun's rule). Sources cited fully in docs/myth-finnish.md.
var RESEARCH = {
 saunatonttu:{form:'Sauna haltija/tonttu, guardian spirit of the sauna, lives behind kiuas stove/under benches',head:'small old bearded man (older tradition grey-clad; red cap is later Christmas tonttu)',body:'small human, grey belted clothes',limbs:'human arms, one holding birch whisk (vihta) / ladle',clothing:'grey tunic, muted red-brown pointed cap (not bright Santa red)',weapons:'none; enforces sauna manners',symbols:'kiuas stones, steam, wooden benches, birch whisk',colours:'sauna wood brown, grey, steam white',variants:'female sauna spirits also recorded; invisible presence; one-eyed in some tellings',limits:'living sauna custom; respectful, not cute Christmas gnome, no horror',mustNotChange:'small, beard, grey clothes, sauna stove + steam'},
 'hiiden-hirvi':{form:'Elk of Hiisi, first task Louhi sets Lemminkäinen; built by Hiisi folk from willow/rushes in Kalevala telling',head:'elk head, broad palmate antlers',body:'great elk body, willow/rush texture hinted in coat',limbs:'four long elk legs, mid-leap over snow',clothing:'none',weapons:'antlers, speed',symbols:'snow forest, ski tracks behind',colours:'dark brown-grey, snow white, pine',variants:'Hiisi originally sacred grove, later giant/demon; elk is a made creature, not a god',limits:'animal, no gore',mustNotChange:'elk (not deer/stag), palmate antlers, snow chase'},
 lemminkainen:{form:'Reckless handsome hero, composite of Kaukomieli/Ahti Saarelainen; killed at Tuonela river, revived by mother',head:'young good-looking man, wavy RED hair (usual depiction)',body:'young warrior, light build',limbs:'human arms, sword at hip, crossbow/bow for swan task',clothing:'belted tunic, cloak, boots; no plate armour',weapons:'sword, crossbow',symbols:'bleeding hairbrush omen (small, background), black Tuonela river, white swan distant',colours:'red hair, forest green, river black',variants:'shaman-singer in some songs; boastful wooer in Kalevala',limits:'hero not god; death/revival told without gore, no dismemberment shown',mustNotChange:'young, red wavy hair, sword + crossbow, reckless grin'},
 'nyanyian-kantele':{form:'Spell: Väinämöinen plays first kantele, made from giant pike jawbone, teeth pegs, horsehair strings; lulls Pohjola to sleep (runo 40-42)',head:'none (spell; hands/old singer silhouette optional, no portrait needed)',body:'curved pike-jaw kantele, five strings, sound waves over sleeping northern hall',limbs:'none',clothing:'none',weapons:'song itself',symbols:'pike jawbone frame, five strings, sleeping hall, moon',colours:'bone white, night blue, warm window gold',variants:'second kantele later made of birch wood; this card is the pike-jaw first kantele',limits:'no baked text/notation',mustNotChange:'jawbone-shaped kantele, five strings, sleep waves'},
 ilmarinen:{form:'Eternal smith (seppä), forged sky vault seamlessly and the Sampo; originally sky/weather god figure, hero-smith in Kalevala',head:'mature bearded smith, hair tied back',body:'powerful human torso, forge apron',limbs:'human arms, hammer raised over anvil, tongs in other hand',clothing:'leather apron over tunic, rolled sleeves',weapons:'forge hammer + tongs (tools, not war weapons)',symbols:'anvil, forge fire, sparks, starry sky dome above',colours:'forge orange, iron grey, night blue',variants:'Ilmari; wins Maiden of Pohjola by tasks, later forges golden bride',limits:'craftsman dignity, no dwarf caricature',mustNotChange:'hammer + tongs + anvil + apron, sparks'},
 sampo:{form:'Magic mill of plenty forged by Ilmarinen for Louhi from swan feather tip, barren cow milk, barley grain, ewe wool; kirjokansi many-coloured lid; grinds flour/salt/money',head:'none (artefact)',body:'three-sided mill body, turning many-coloured/bright lid (kirjokansi), three chutes',limbs:'three short roots/feet hinting nine-fathom roots',clothing:'none',weapons:'none',symbols:'flour, salt, coins from three sides; nine locks in background hill',colours:'bronze, gold, lid in muted rainbow bands',variants:'folk poems barely describe it; scholars read world-pillar/sky vault/treasure chest — Kalevala mill form used, mystery noted in docs',limits:'no readable text on lid, no modern machine parts',mustNotChange:'mill + many-coloured turning lid + three outputs'},
 ukko:{form:'Sky/weather/thunder god, name means old man/grandfather, ylijumala overgod in Kalevala; appears through natural effects, invoked in crisis',head:'elder bearded man, grey/white beard, never young',body:'broad old man seated/standing on clouds',limbs:'human arms, raised hammer Ukonvasara (axe/sword variants exist)',clothing:'plain cloak/tunic; rainbow bow is a variant, not shown to avoid clutter',weapons:'hammer Ukonvasara striking lightning (boat-shaped stone axe origin)',symbols:'thunderclouds, lightning, rain over crops, rowan',colours:'storm grey-blue, lightning white-gold',variants:'chariot over clouds; wife Akka; Perkele name later demonised by Christianity — not used',limits:'dignified elder, not Thor copy (no winged helmet, no red beard)',mustNotChange:'old, grey beard, hammer + lightning + clouds'},
 louhi:{form:'Mistress of Pohjola (Pohjolan emäntä), formidable sage/ruler, sets bride tasks, hoards Sampo, hides sun/moon, pursues as giant kokko eagle with warriors on wings/back',head:'CARD FORM: giant eagle with pale crone-like human face (Gallen-Kallela Defence of the Sampo, 1896); human form is old gap-toothed woman in songs',body:'huge eagle body, wings spread carrying tiny warrior silhouettes',limbs:'wings, scythe/sickle talons (transformation built from wrecked ship in runo 43)',clothing:'feathers, dark northern cloak tones',weapons:'talons, storm/fog, enchantment',symbols:'Pohjola stone hill, dark sea, stolen sun/moon glow behind',colours:'black-brown feathers, slate sea, cold gold',variants:'raven-like vaaka/lievo bird in some tradition; small bird form when releasing sun/moon',limits:'powerful ruler/sage, not hag caricature or pin-up witch; no gore',mustNotChange:'giant eagle form, human-crane face hint, talons, warriors on back'},
 'hirvi-bersayap':{form:'INVENTED fusion: Hiiden Hirvi + Pegasus',head:'elk head, palmate antlers',body:'elk with feathered wings',limbs:'four legs, two wings',clothing:'none',weapons:'antlers',symbols:'snow forest below, dawn sky',colours:'brown-grey, white wings',variants:'none',limits:'labelled fusion invention',mustNotChange:'winged elk, palmate antlers'},
 'kokko-api':{form:'INVENTED fusion: Louhi kokko eagle + Phoenix; kokko in folklore spews fire / thunderbird link',head:'eagle head, ember crest (no human face — distinct from Louhi card)',body:'great fire eagle',limbs:'spread wings, talons',clothing:'ember feathers',weapons:'fire breath hint, talons',symbols:'frozen sea, embers',colours:'black, ember orange, ice blue',variants:'none',limits:'labelled fusion invention',mustNotChange:'fire eagle over ice'}
};

// 2D art spec per card (prompt-ready, follows RESEARCH; no baked text).
var ART_SPEC = {
 'saunatonttu':'Tall painted panel, no text: small grey-clad bearded sauna guardian beside glowing kiuas stones, steam curls, birch whisk, warm wood benches, muted red-brown cap.',
 'hiiden-hirvi':'Tall painted panel, no text: great elk with palmate antlers leaping through snowy spruce forest, ski tracks behind, willow-rush texture in coat, cold dawn light.',
 'lemminkainen':'Tall painted panel, no text: handsome young hero with wavy red hair, sword at hip, crossbow on shoulder, black Tuonela river and distant white swan behind, reckless grin.',
 'nyanyian-kantele':'Tall painted panel, no text: bone-white pike-jaw kantele with five strings in foreground, golden sound waves drifting over a sleeping northern hall under moon.',
 'ilmarinen':'Tall painted panel, no text: bearded smith in leather apron raising hammer over anvil, tongs in other hand, sparks rising into starry sky dome.',
 'sampo':'Tall painted panel, no text: three-sided bronze mill with turning many-coloured lid, flour salt and coins pouring from three chutes, stone hill with nine locks behind.',
 'ukko':'Tall painted panel, no text: broad grey-bearded old sky god on thunderclouds raising stone hammer, lightning striking down to rain over fields, rowan branch.',
 'louhi':'Tall painted panel, no text: giant dark eagle with pale crone-like face and scythe talons, tiny warriors on wings and back, diving over dark sea toward a boat, cold northern light.',
 'hirvi-bersayap':'Tall painted panel, no text: winged elk with palmate antlers soaring over snowy spruce forest at dawn.',
 'kokko-api':'Tall painted panel, no text: great black fire eagle with ember crest over frozen sea, embers trailing from wings.'
};

// ---- balance helpers (same formula as cards.js) ----
function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }
function emergenceFor(card) {
  if (card.rarity === 'Legendary' || card.type === 'Fusion')
    return { scale: 1.6, arrival: 'cinematic', particles: 'large', camera: 'zoom-shake' };
  if (card.rarity === 'Epic')
    return { scale: 1.3, arrival: 'dramatic', particles: 'medium', camera: 'push-in' };
  if (card.rarity === 'Rare')
    return { scale: 1.1, arrival: 'clear', particles: 'small', camera: 'none' };
  return { scale: 0.85, arrival: 'simple', particles: 'tiny', camera: 'none' };
}
function validateExpansion() {
  var problems = [], seen = {}, counts = { Common: 0, Rare: 0, Epic: 0, Legendary: 0 };
  var types = { Unit: 0, Spell: 0, Artefact: 0, Fusion: 0 };
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!RESEARCH[c.id]) problems.push(c.id + ' missing research');
    if (!ART_SPEC[c.id]) problems.push(c.id + ' missing art spec');
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    c.keywords.forEach(function (k) {
      if (KEYWORDS.indexOf(k) < 0) problems.push(c.id + ' bad keyword ' + k);
    });
    if (c.faction === 'Finnish') { counts[c.rarity]++; types[c.type]++; }
  });
  ['Common','Rare','Epic','Legendary'].forEach(function (r) {
    if (counts[r] !== 2) problems.push('Finnish ' + r + ' count ' + counts[r]);
  });
  if (types.Spell !== 1 || types.Artefact !== 1 || types.Unit !== 6)
    problems.push('Finnish type split ' + JSON.stringify(types));
  if (FUSIONS.length !== 2) problems.push('fusions ' + FUSIONS.length);
  FUSIONS.forEach(function (f) {
    if (!byId[f.id]) problems.push('fusion missing card ' + f.id);
    if (!byId[f.recipe[0]]) problems.push('fusion ' + f.id + ' home ingredient missing');
  });
  if (!HERO_POWERS.Finnish) problems.push('no hero power');
  if (!VOICES.Finnish) problems.push('no voice');
  if (!ARENAS.pohjola) problems.push('no arena');
  return problems;
}

// ---- 3D model specs: archetype + colours + accessories per card,
// matching RESEARCH/ART_SPEC so the emerged form matches the 2D panel.
var MODEL_SPECS = {
  'saunatonttu':    { archetype: 'humanoid', skin: 0xe0b898, garment: 0x6a6a62, hair: 0xd8d2c4, bulk: 0.62, height: 0.62, accessories: ['beard','pointedCap','birchWhisk','kiuas'] },
  'hiiden-hirvi':   { archetype: 'elk', fur: 0x5e4a38, belly: 0x8a7460, antler: 0xcbb894, bulk: 1.15, accessories: ['palmateAntlers','snowBase'] },
  'lemminkainen':   { archetype: 'humanoid', skin: 0xf0c8a4, garment: 0x3e5a42, hair: 0xb84a28, bulk: 0.92, accessories: ['sword','crossbow','cloak','boots'] },
  'nyanyian-kantele':{ archetype: 'spell-kantele', bone: 0xece2cc, string: 0xd9a83f, glow: 0xffd98a },
  'ilmarinen':      { archetype: 'humanoid', skin: 0xd8a878, garment: 0x6a4a30, hair: 0x4a3626, bulk: 1.18, accessories: ['beard','apron','hammer','tongs','anvil','sparks'] },
  'sampo':          { archetype: 'artefact-sampo', bronze: 0x9a7438, gold: 0xd9a83f, lid: [0xb84a3a,0xd98a2e,0xe8d85e,0x4a9e6a,0x3e7ea6,0x7a5ea8] },
  'ukko':           { archetype: 'humanoid', skin: 0xd8b090, garment: 0x3e5468, hair: 0xd8d8dc, bulk: 1.22, accessories: ['longBeard','stoneHammer','cloudBase','lightning'] },
  'louhi':          { archetype: 'eagle', feather: 0x2e2a30, belly: 0x4a4250, face: 0xe8d8c4, talon: 0xc8ccd2, bulk: 1.35, accessories: ['croneFace','scytheTalons','warriorsOnBack'] },
  'hirvi-bersayap': { archetype: 'elk', fur: 0x6a5540, belly: 0x9a8468, antler: 0xd8c8a4, bulk: 1.1, accessories: ['palmateAntlers','wings'] },
  'kokko-api':      { archetype: 'eagle', feather: 0x33241e, belly: 0x8a4a28, face: 0xe8a83c, talon: 0xd8b878, bulk: 1.3, accessories: ['emberCrest','embers'] }
};

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, lathe robes/mill, tube antlers/strings; no boxes).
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
    var mm = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.68, r, len, 10), m);
    mm.position.copy(a).add(b).multiplyScalar(0.5);
    mm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    mm.castShadow = true; p.add(mm); return mm;
  }
  function tube(p, pts, r, m) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]); }));
    var mm = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, r, 9, false), m);
    mm.castShadow = true; p.add(mm); return mm;
  }
  function lathe(p, profile, m, x, y, z, s) {
    var pts = profile.map(function (q) { return new THREE.Vector2(q[0], q[1]); });
    return mesh(p, new THREE.LatheGeometry(pts, 24), m, x, y, z, s || 1, 1, s || 1);
  }
  function bob(o, amp, speed, phase) {
    var y = o.position.y;
    anim.push(function (t) { o.position.y = y + Math.sin(t * speed + (phase || 0)) * amp; });
  }
  function sway(o, axis, amp, speed, phase) {
    var base = o.rotation[axis];
    anim.push(function (t) { o.rotation[axis] = base + Math.sin(t * speed + (phase || 0)) * amp; });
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
  var STEEL = mat(0xb8c2cc, { metal: 0.85, rough: 0.3 });
  var DARK = mat(0x241e1a, { rough: 0.8 });
  var WOOD = mat(0x6a4a30, { rough: 0.85 });

  function wings(p, color, scale, y) {
    var out = [];
    [-1, 1].forEach(function (s) {
      var w = grp(p, s * 0.16, y || 1.28, -0.14);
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
    var hgt = spec.height || 1, bulk = spec.bulk || 1;
    var skin = mat(spec.skin, { rough: 0.6 });
    var cloth = mat(spec.garment, { rough: 0.85 });
    var hairM = mat(spec.hair, { rough: 0.9 });
    var body = grp(root, 0, 0, 0); body.scale.set(bulk, hgt, bulk);
    lathe(body, [[0.34,0],[0.36,0.18],[0.27,0.62],[0.30,0.95],[0.22,1.18],[0.10,1.30]], cloth, 0, 0, 0, 1);
    ell(body, cloth, 0, 1.02, 0.02, 0.30, 0.34, 0.24);              // torso
    var head = grp(body, 0, 1.52, 0); parts.head = head;
    ell(head, skin, 0, 0, 0, 0.155, 0.185, 0.165);
    ell(head, skin, 0, -0.10, 0.05, 0.115, 0.10, 0.12);
    ell(head, skin, 0, -0.02, 0.165, 0.032, 0.05, 0.045);
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.058, 0.025, 0.145, 0.020, 0.016, 0.014);
      ell(head, skin, s * 0.155, -0.01, 0, 0.03, 0.055, 0.04);
    });
    ell(head, hairM, 0, 0.10, -0.04, 0.165, 0.13, 0.17);            // hair cap
    var acc = spec.accessories || [];
    if (acc.indexOf('beard') >= 0 || acc.indexOf('longBeard') >= 0) {
      var bl = acc.indexOf('longBeard') >= 0 ? 0.52 : 0.34;
      ell(head, hairM, 0, -0.16 - bl / 2, 0.10, 0.13, bl / 2 + 0.10, 0.10);
      ell(head, hairM, 0, -0.13, 0.15, 0.11, 0.05, 0.05);           // moustache
    }
    if (acc.indexOf('pointedCap') >= 0)
      mesh(head, CONE, mat(0x8a4a3a, { rough: 0.9 }), 0, 0.34, -0.02, 0.17, 0.42, 0.17, -0.18, 0, 0);
    // arms: raised right when hammering / holding hammer, else relaxed
    var raised = acc.indexOf('hammer') >= 0 || acc.indexOf('stoneHammer') >= 0;
    var armR = grp(body, 0.30, 1.18, 0), armL = grp(body, -0.30, 1.18, 0);
    seg(armR, 0, 0, 0, raised ? 0.22 : 0.14, raised ? 0.34 : -0.42, 0.06, 0.085, cloth);
    ell(armR, skin, raised ? 0.24 : 0.15, raised ? 0.38 : -0.46, 0.07, 0.06, 0.07, 0.06);
    seg(armL, 0, 0, 0, -0.14, -0.42, 0.06, 0.085, cloth);
    ell(armL, skin, -0.15, -0.46, 0.07, 0.06, 0.07, 0.06);
    parts.armR = armR; parts.armL = armL;
    sway(armR, 'z', raised ? 0.16 : 0.05, raised ? 2.2 : 1.4);
    sway(armL, 'z', 0.05, 1.4, 0.6);
    if (acc.indexOf('cloak') >= 0)
      ell(body, mat(0x2e4634, { rough: 0.95 }), 0, 0.82, -0.20, 0.34, 0.62, 0.10);
    if (acc.indexOf('apron') >= 0)
      ell(body, mat(0x4a3420, { rough: 0.9 }), 0, 0.78, 0.20, 0.24, 0.42, 0.07);
    if (acc.indexOf('sword') >= 0) {                                 // at hip
      seg(body, 0.30, 0.86, 0.05, 0.48, 0.40, 0.10, 0.028, STEEL);
      seg(body, 0.26, 0.90, 0.04, 0.34, 0.82, 0.06, 0.035, GOLD);
    }
    if (acc.indexOf('crossbow') >= 0) {                              // on back
      seg(body, -0.28, 1.42, -0.24, 0.28, 1.42, -0.24, 0.030, WOOD);
      seg(body, 0, 1.42, -0.24, 0, 1.02, -0.24, 0.035, WOOD);
    }
    if (acc.indexOf('birchWhisk') >= 0) {
      seg(armL, -0.15, -0.46, 0.07, -0.34, -0.72, 0.16, 0.025, WOOD);
      ell(armL, mat(0x4a7a42, { rough: 0.95 }), -0.38, -0.80, 0.18, 0.10, 0.16, 0.08);
    }
    if (acc.indexOf('hammer') >= 0 || acc.indexOf('stoneHammer') >= 0) {
      var stone = acc.indexOf('stoneHammer') >= 0;
      seg(armR, 0.24, 0.38, 0.07, 0.44, 0.78, 0.07, 0.032, WOOD);
      ell(armR, stone ? mat(0x7a828e, { rough: 0.55 }) : STEEL,
          0.48, 0.84, 0.07, 0.20, 0.11, 0.11);
    }
    if (acc.indexOf('tongs') >= 0) {
      seg(armL, -0.15, -0.46, 0.07, -0.34, -0.66, 0.22, 0.020, STEEL);
      seg(armL, -0.15, -0.46, 0.07, -0.26, -0.70, 0.22, 0.020, STEEL);
      ell(armL, mat(0xff9a3c, { emissive: 0xff7a1e, ei: 1.2 }), -0.32, -0.70, 0.23, 0.05, 0.04, 0.04);
    }
    if (acc.indexOf('anvil') >= 0) {
      var an = grp(root, -0.52, 0, 0.34);
      lathe(an, [[0.20,0],[0.13,0.22],[0.20,0.34],[0.24,0.42]], STEEL, 0, 0, 0, 1);
      ell(an, STEEL, 0.16, 0.44, 0, 0.20, 0.07, 0.10);
      particles(root, 26, 0xffb45e, 0.035, 0.45, 0.9, 0.45);
    }
    if (acc.indexOf('kiuas') >= 0) {
      var k = grp(root, 0.52, 0, 0.10);
      lathe(k, [[0.30,0],[0.34,0.30],[0.28,0.52]], mat(0x4a4038, { rough: 0.95 }), 0, 0, 0, 1);
      for (var i = 0; i < 7; i++)
        ell(k, mat(0x6a625a, { rough: 0.9 }), Math.cos(i * 2.4) * 0.16, 0.54, Math.sin(i * 2.4) * 0.16, 0.11, 0.08, 0.11);
      ell(k, mat(0xff8a3c, { emissive: 0xff6a1e, ei: 1.1 }), 0, 0.50, 0, 0.13, 0.06, 0.13);
      particles(root, 20, 0xe8f0f4, 0.06, 0.5, 1.1, 0.6);           // steam
    }
    if (acc.indexOf('cloudBase') >= 0) {
      var cl = grp(root, 0, 0.10, 0), cm = mat(0xdce6ee, { rough: 1, opacity: 0.92 });
      [[0,0,0,0.62],[0.45,0.05,0.1,0.42],[-0.45,0.04,-0.05,0.44],[0.1,0.10,-0.3,0.40]]
        .forEach(function (q) { ell(cl, cm, q[0], q[1], q[2], q[3], q[3] * 0.42, q[3] * 0.8); });
      bob(cl, 0.04, 1.1);
      // lightning bolt: jagged tube from hammer side down to cloud
      tube(root, [[0.62,2.05,0.1],[0.48,1.65,0.12],[0.66,1.30,0.1],[0.50,0.85,0.12],[0.62,0.45,0.1]],
           0.028, mat(0xfff2b8, { emissive: 0xffd94a, ei: 1.6 }));
      particles(root, 22, 0xbfd8ee, 0.04, 0.8, 1.6, 0.2);           // rain
    }
    bob(body, 0.025, 1.5);
    sway(head, 'y', 0.08, 0.9);
    return body;
  }

  function elk() {
    var fur = mat(spec.fur, { rough: 0.95 }), belly = mat(spec.belly, { rough: 0.95 });
    var ant = mat(spec.antler, { rough: 0.8 });
    var b = grp(root, 0, 0, 0); b.scale.setScalar(spec.bulk || 1);
    ell(b, fur, 0, 0.92, -0.05, 0.36, 0.38, 0.62);                  // body
    ell(b, belly, 0, 0.78, 0.02, 0.30, 0.30, 0.52);
    ell(b, fur, 0, 1.18, 0.42, 0.26, 0.34, 0.30);                   // shoulders/neck
    var head = grp(b, 0, 1.52, 0.62); parts.head = head;
    ell(head, fur, 0, 0, 0, 0.17, 0.20, 0.26);
    ell(head, belly, 0, -0.08, 0.24, 0.12, 0.12, 0.18);             // muzzle
    ell(head, DARK, 0, -0.04, 0.40, 0.055, 0.045, 0.04);
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.11, 0.06, 0.16, 0.028, 0.028, 0.028);
      ell(head, fur, s * 0.20, 0.10, -0.02, 0.10, 0.05, 0.06, 0, 0, s * 0.5); // ear
      // palmate antler: stem tube + flattened palm + tines
      tube(head, [[s*0.10,0.16,-0.05],[s*0.30,0.38,-0.12],[s*0.44,0.58,-0.10]], 0.035, ant);
      ell(head, ant, s * 0.48, 0.66, -0.10, 0.20, 0.26, 0.045, 0, s * 0.3, s * -0.25);
      for (var i = 0; i < 4; i++)
        seg(head, s * (0.36 + i * 0.09), 0.86, -0.10, s * (0.34 + i * 0.10), 1.02, -0.08, 0.020, ant);
    });
    [[-0.20,0.38],[0.20,0.38],[-0.20,-0.48],[0.20,-0.48]].forEach(function (q, i) {
      var lift = i === 0 ? 0.22 : 0;                               // one foreleg raised
      seg(b, q[0], 0.78, q[1], q[0], 0.40 + lift, q[1] + (i < 2 ? 0.10 : -0.06), 0.075, fur);
      seg(b, q[0], 0.40 + lift, q[1] + (i < 2 ? 0.10 : -0.06), q[0], lift, q[1] + (i < 2 ? 0.16 : -0.10), 0.055, fur);
      ell(b, DARK, q[0], 0.03 + lift, q[1] + (i < 2 ? 0.20 : -0.08), 0.06, 0.04, 0.09);
    });
    ell(b, fur, 0, 1.02, -0.68, 0.09, 0.16, 0.09);                  // short tail
    var acc = spec.accessories || [];
    if (acc.indexOf('wings') >= 0) wings(b, 0xf0ead8, 1.15, 1.25);
    if (acc.indexOf('snowBase') >= 0) {
      var sn = mat(0xeef4f8, { rough: 1 });
      ell(root, sn, 0, 0.02, 0, 0.85, 0.07, 0.95);
      particles(root, 24, 0xffffff, 0.045, 0.9, 1.8, 0.1);
    }
    bob(b, 0.035, 1.8);
    sway(head, 'y', 0.10, 0.8);
    return b;
  }

  function eagle() {
    var fe = mat(spec.feather, { rough: 0.92 }), be = mat(spec.belly, { rough: 0.92 });
    var b = grp(root, 0, 0.55, 0); b.scale.setScalar(spec.bulk || 1);
    ell(b, fe, 0, 0.55, 0, 0.34, 0.46, 0.40);                       // body
    ell(b, be, 0, 0.48, 0.16, 0.26, 0.36, 0.24);                    // breast
    for (var i = 0; i < 5; i++)                                     // tail fan
      ell(b, fe, (i - 2) * 0.13, 0.02, -0.42, 0.09, 0.30, 0.05, 0.5, 0, (i - 2) * 0.18);
    var head = grp(b, 0, 1.12, 0.14); parts.head = head;
    var acc = spec.accessories || [];
    if (acc.indexOf('croneFace') >= 0) {
      ell(head, mat(spec.face, { rough: 0.6 }), 0, 0, 0.05, 0.16, 0.20, 0.15); // pale human face
      ell(head, mat(0xb8b0a4, { rough: 0.95 }), 0, 0.10, -0.06, 0.18, 0.16, 0.16); // grey hair
      [-1, 1].forEach(function (s) {
        ell(head, DARK, s * 0.06, 0.03, 0.19, 0.022, 0.018, 0.015);
      });
      ell(head, mat(spec.face, { rough: 0.6 }), 0, -0.05, 0.20, 0.035, 0.06, 0.05); // nose
    } else {
      ell(head, fe, 0, 0, 0, 0.17, 0.19, 0.20);
      mesh(head, CONE, GOLD, 0, -0.06, 0.26, 0.07, 0.22, 0.07, 1.9, 0, 0); // hooked beak
      [-1, 1].forEach(function (s) {
        ell(head, mat(0xffd94a, { emissive: 0xd9a83f, ei: 0.7 }), s * 0.10, 0.05, 0.13, 0.030, 0.030, 0.030);
      });
      if (acc.indexOf('emberCrest') >= 0)
        for (var j = 0; j < 5; j++)
          mesh(head, CONE, mat(0xff8a3c, { emissive: 0xff6a1e, ei: 1.0 }),
               (j - 2) * 0.07, 0.24, -0.05, 0.045, 0.24, 0.045, -0.4, 0, (j - 2) * 0.25);
    }
    wings(b, spec.feather, 1.45, 0.82);
    [-1, 1].forEach(function (s) {                                  // legs + talons
      seg(b, s * 0.16, 0.22, 0.10, s * 0.22, -0.12, 0.18, 0.065, be);
      for (var tI = 0; tI < 3; tI++)
        tube(b, [[s*0.22,-0.12,0.18],[s*(0.22+(tI-1)*0.09),-0.30,0.30],[s*(0.22+(tI-1)*0.11),-0.38,0.20]],
             0.026, mat(spec.talon, { metal: 0.6, rough: 0.4 }));
    });
    if (acc.indexOf('warriorsOnBack') >= 0) {                       // tiny silhouettes
      [[-0.55,1.02,-0.18],[-0.25,1.12,-0.22],[0.30,1.10,-0.20],[0.58,1.00,-0.16],[0,1.16,-0.26]]
        .forEach(function (q) {
          ell(b, DARK, q[0], q[1], q[2], 0.045, 0.09, 0.045);
          ell(b, DARK, q[0], q[1] + 0.13, q[2], 0.040, 0.045, 0.040);
          seg(b, q[0] + 0.05, q[1] - 0.05, q[2], q[0] + 0.09, q[1] + 0.22, q[2], 0.012, DARK);
        });
    }
    if (acc.indexOf('embers') >= 0) particles(root, 30, 0xff9a3c, 0.04, 0.85, 1.9, 0.3);
    bob(b, 0.07, 1.6);
    sway(head, 'y', 0.12, 0.9);
    return b;
  }

  function kantele() {
    var bone = mat(spec.bone, { rough: 0.55 });
    var g = grp(root, 0, 0.55, 0); g.rotation.z = -0.12;
    // pike-jaw frame: curved tube jaw + soundboard ellipsoid
    tube(g, [[-0.55,-0.30,0],[-0.30,0.28,0],[0.25,0.42,0],[0.62,0.05,0],[0.55,-0.34,0]], 0.075, bone);
    ell(g, mat(0xc8a878, { rough: 0.8 }), 0.02, -0.02, -0.03, 0.52, 0.34, 0.07);
    for (var i = 0; i < 5; i++) {                                   // five strings + teeth pegs
      var x = -0.36 + i * 0.19;
      seg(g, x, -0.30, 0.06, x + 0.10, 0.34 - Math.abs(i - 2) * 0.05, 0.06, 0.010,
          mat(spec.string, { metal: 0.8, rough: 0.3, emissive: 0x8a5e14, ei: 0.5 }));
      mesh(g, CONE, bone, x + 0.10, 0.42 - Math.abs(i - 2) * 0.05, 0.06, 0.035, 0.11, 0.035, 0.4, 0, 0);
    }
    [-0.4, 0, 0.4].forEach(function (x, i) {                         // sound-wave rings
      var ring = mesh(g, TOR, mat(spec.glow, { emissive: 0xd9a83f, ei: 0.9, opacity: 0.55 }),
                      x, 0.75 + i * 0.28, 0, 0.30 + i * 0.16, 0.30 + i * 0.16, 0.30 + i * 0.16, 1.35, 0, 0);
      sway(ring, 'x', 0.12, 1.8, i * 0.7);
    });
    particles(root, 24, 0xffd98a, 0.04, 0.75, 1.7, 0.4);
    bob(g, 0.05, 1.3);
    parts.kantele = g;
    return g;
  }

  function sampo() {
    var bronze = mat(spec.bronze, { metal: 0.75, rough: 0.38 });
    var g = grp(root, 0, 0, 0);
    lathe(g, [[0.52,0],[0.56,0.16],[0.46,0.62],[0.50,0.88],[0.40,1.02]], bronze, 0, 0, 0, 1);
    mesh(g, TOR, GOLD, 0, 0.90, 0, 0.47, 0.47, 0.47, Math.PI / 2, 0, 0);
    var lid = grp(g, 0, 1.10, 0); parts.lid = lid;                  // kirjokansi
    ell(lid, GOLD, 0, 0, 0, 0.54, 0.13, 0.54);
    spec.lid.forEach(function (c, i) {
      var a = i / spec.lid.length * Math.PI * 2;
      ell(lid, mat(c, { rough: 0.45, emissive: c, ei: 0.25 }),
          Math.cos(a) * 0.34, 0.07, Math.sin(a) * 0.34, 0.17, 0.07, 0.17);
    });
    ell(lid, mat(0xfff2b8, { emissive: 0xffd94a, ei: 1.0 }), 0, 0.12, 0, 0.12, 0.09, 0.12);
    anim.push(function (t) { lid.rotation.y = t * 0.9; });          // lid turning
    // three chutes: flour / salt / money
    var outs = [0xf4ead2, 0xffffff, 0xd9a83f];
    outs.forEach(function (c, i) {
      var a = i / 3 * Math.PI * 2 + 0.5, x = Math.cos(a), z = Math.sin(a);
      tube(g, [[x*0.42,0.72,z*0.42],[x*0.68,0.52,z*0.68],[x*0.74,0.30,z*0.74]], 0.055, bronze);
      ell(g, mat(c, { rough: 0.6, emissive: i === 2 ? 0x8a5e14 : 0x000000, ei: 0.5 }),
          x * 0.76, 0.10, z * 0.76, 0.20, 0.11, 0.20);
      if (i === 2) for (var j = 0; j < 5; j++)
        ell(g, GOLD, x * 0.76 + Math.cos(j * 2.4) * 0.11, 0.20, z * 0.76 + Math.sin(j * 2.4) * 0.11,
            0.055, 0.018, 0.055);
    });
    [-0.4, 0, 0.4].forEach(function (x) {                            // root feet
      tube(g, [[x,0.06,-0.30],[x * 1.3,-0.02,-0.55]], 0.045, mat(0x4a3a28, { rough: 0.95 }));
    });
    particles(root, 24, 0xffd98a, 0.04, 0.8, 1.8, 0.3);
    bob(g, 0.03, 1.2);
    return g;
  }

  var arch = spec.archetype;
  if (arch === 'humanoid') humanoid();
  else if (arch === 'elk') elk();
  else if (arch === 'eagle') eagle();
  else if (arch === 'spell-kantele') kantele();
  else if (arch === 'artefact-sampo') sampo();
  else humanoid();

  root.userData = {
    idle: function (t) { anim.forEach(function (f) { f(t); }); },
    parts: parts,
    meta: { id: id, model: card.model, archetype: arch,
            emergence: emergenceFor(card) }
  };
  return root;
}

function registerModels(registry) {
  CARDS.forEach(function (c) {
    registry[c.id] = function (THREE) { return buildModel(c.id, THREE); };
  });
  return registry;
}

return { FACTIONS: FACTIONS, FACTION_INFO: FACTION_INFO, RARITIES: RARITIES,
  TYPES: TYPES, KEYWORDS: KEYWORDS, CARDS: CARDS, byId: byId,
  FUSIONS: FUSIONS, HERO_POWERS: HERO_POWERS, VOICES: VOICES,
  ARENAS: ARENAS, ARENA_LIST: ARENA_LIST, RESEARCH: RESEARCH,
  ART_SPEC: ART_SPEC, MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  registerModels: registerModels, emergenceFor: emergenceFor,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  validateExpansion: validateExpansion };
});
