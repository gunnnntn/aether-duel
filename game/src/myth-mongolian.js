// Aether Duel — expansion mythology: Mongolian (8 cards).
// Plain script like data.js/arenas.js/models.js: attaches window.AD.MYTH_MONGOLIAN
// in the browser, module.exports under Node. Coordinator integration:
//   CARDS    -> append to catalogue (fields match game/src/cards.js exactly).
//               Art: assets/art/<slug>.jpg (raw panel), assets/cards/<slug>.jpg
//               (framed 420x600, UI-typeset text). No art files ship with this
//               module; ART_SPECS is the brief the painter/generator must follow.
//   FACTIONS -> merge into data.js FACTIONS (hero power included).
//   VOICES   -> merge into audio.js VOICES map ({f,t} shape; lowercase slug
//               for legendaries + faction name, as in audio.js).
//   ARENAS   -> palette fields match arenas.js ARENAS entries exactly, plus
//               props/pillars notes; pillars stay on the rim following lanes.
//   FUSIONS  -> extra recipes into the existing 6-card fusion pool (no new
//               fusion cards, so no extra art/rarity slots).
//   buildModel(slug, THREE) -> living procedural 3D model matching ART_SPECS,
//               same contract as models.js: THREE.Group base at y=0, faces +Z,
//               userData.idle(t), userData.parts, userData.meta.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-mongolian.md). Roster: Common 2, Rare 2, Epic 2, Legendary 2;
// 6 Units + 1 Spell (Rare) + 1 Artefact (Epic).
// Respectful depiction (see docs): Tengri is the Eternal Blue Sky itself, NOT
// an anthropomorphic sky-father with a face/body — the card/model is a sky
// vault with sun, moon and stars. Etugen Eke has no fixed canonical icon; her
// dignified earth-mother form is a labelled game interpretation. The white
// tug is a generic horsehair standard, NOT a replica of Mongolia's state
// Nine White Banners or Chinggis Khan's sulde. No sacred text, soyombo, or
// ritual chant is baked into art/audio; ovoo/khadag are shown, never climbed
// on or mocked. Rarity is deck frequency, not lore rank (Geser Khan, hero of
// a vast epic, sits Epic so the sky/earth pair can be the two Legendaries).
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_MONGOLIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Mongolian: { name: 'Mongolia', god: 'Tengri', color: '#3a7bd5',
    hero: { name: 'Hiimori Angin Kuda', cost: 2,
      desc: 'Unitmu terkuat +1 ATK giliran ini dan boleh pindah jalur. Tanpa unit: sembuhkan kristalmu terlemah 2.' } }
};
// hiimori = wind-horse vitality/luck in Mongolian tradition; hero power is
// mobility + momentum (steppe identity), deliberately not direct damage.

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}). Tengri has no
// human voice in tradition: a low sky-resonance tone, no spoken line.
// Timbre notes evoke morin khuur (horsehead fiddle) bowing, never imitate
// khöömei throat singing or shamanic invocation.
var VOICES = {
  tengri:      { f: 65,  t: 'sine',     timbre: 'sub-bass sky resonance, wind over grass, no words' },
  'etugen-eke':{ f: 196, t: 'triangle', timbre: 'warm mature contralto, calm and nourishing' },
  'geser-khan':{ f: 147, t: 'triangle', timbre: 'heroic young tenor, epic-singer declamation' },
  Mongolian:   { f: 131, t: 'triangle', timbre: 'open-steppe, morin-khuur-like bowed warmth' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: reuses existing engine keys where behaviour matches exactly (pull,
// doubleOnce, spellWave, execute). New keys flagged for engine work:
// poisonBite (keyword poison already ticks via engine keyword handling if
// catalogue keywords are preserved), artTug, tengriSky, etugenEarth —
// fallbacks noted in docs/myth-mongolian.md.
var RAW = [
  ['lus','Lus','Penguasa Mata Air','Mongolian','Common','Unit',2,2,3,0.6,
    'Arus: tarik musuh ke jalurnya','pull',['pull'],'lus-serpent',0.44,
    'Air ini ada pemiliknya. Minta izin, baru menyeberang.'],
  ['olgoi-khorkhoi','Olgoi-Khorkhoi','Cacing Gurun Gobi','Mongolian','Common','Unit',2,3,2,0.4,
    'Racun gurun: gigitan beracun','poisonBite',['poison'],'olgoi-worm',0.48,
    'Tidak ada mata, tidak ada mulut. Pasirnya saja yang bergerak.'],
  ['erkhii-mergen','Erkhii Mergen','Pemanah Tujuh Matahari','Mongolian','Rare','Unit',4,4,4,1.4,
    'Dua panah matahari: serangan ganda sekali','doubleOnce',['double'],'erkhii-archer',0.36,
    'Enam matahari jatuh. Yang ketujuh diselamatkan burung layang-layang.'],
  ['badai-steppe','Badai Steppe','Angin Padang Rumput','Mongolian','Rare','Spell',4,0,0,8.4,
    '2 damage + akar 1 ronde satu jalur','spellWave',['root'],'spell-steppe-storm',0.46,
    'Rumput tunduk, debu bangkit, jalur pun berhenti.'],
  ['geser-khan','Geser Khan','Pahlawan dari Langit','Mongolian','Epic','Unit',6,5,6,2.6,
    'Pembasmi mangus: bunuh unit HP<=2','execute',['execute','hunt'],'geser-rider',0.38,
    'Anak yang diremehkan itu ternyata utusan langit.'],
  ['tug-putih','Tug Putih','Standar Ekor Kuda','Mongolian','Epic','Artefact',4,0,0,8.4,
    'Unit Mongolia +1 ATK','artTug',['buff'],'artefact-tug',0.40,
    'Ekor kudanya menangkap angin. Pasukannya menangkap keberanian.'],
  ['tengri','Tengri','Langit Biru Abadi','Mongolian','Legendary','Unit',8,6,7,4.6,
    'Kubah langit: 1 damage semua musuh, tarik 1 kartu','tengriSky',['draw'],'tengri-vault',0.34,
    'Ia bukan sosok di langit. Ia langitnya sendiri.'],
  ['etugen-eke','Etugen Eke','Ibu Bumi','Mongolian','Legendary','Unit',8,5,9,4.0,
    'Rahim bumi: sembuhkan kristal 4, unitmu +1 HP','etugenEarth',['heal','buff'],'etugen-mother',0.38,
    'Langit memberi nasib. Bumi memberi rumput, air, dan hidup.']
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
  { id: 'griffin-badai', recipe: ['erkhii-mergen', 'pegasus'], minCombinedCost: 6, energyCost: 1,
    note: 'Mongolian x Olympus: sun-archer + winged horse' },
  { id: 'leviathan-es', recipe: ['lus', 'kraken'], minCombinedCost: 8, energyCost: 1,
    note: 'Mongolian x Sea: spring-owner serpent + deep king' },
  { id: 'titan-aether', recipe: ['geser-khan', 'hercules'], minCombinedCost: 9, energyCost: 1,
    note: 'Mongolian x Olympus: heaven-sent hero + hero of strength' }
];

// Arena: open steppe at dawn. Palette fields match arenas.js exactly.
var ARENAS = {
  steppe: {
    id: 'steppe', name: 'Steppe & Ovoo Fajar', unlock: 'Menang melawan kubu Mongolia',
    sky: { low: [0.42, 0.55, 0.72], mid: [0.62, 0.78, 0.92], top: [0.30, 0.52, 0.85],
           sunDir: [0.55, 0.28, -0.79], sunCol: [1.0, 0.85, 0.60] },
    fog: { color: 0x9ab8d4, near: 48, far: 150 },
    hemi: [0xd8ecff, 0x5a6a4a, 1.1],
    sun: [0xffe0b0, 3.0, 24, 22, -26], fill: [0xa8c8e8, 0.5],
    stone: { h: 80, s: 12, l: 46 }, marble: '#6a7a5e', rock: { h: 90, s: 10, l: 34 },
    trim: 0x3a7bd5, trimEmissive: 0x16365e, rune: '150,200,255',
    heart: 0x6ab0ff, heartEmissive: 0x2a6ad8, flame: 0xffc85e, flameLight: 0xffd88a,
    clouds: 0xffffff, cloudOpacity: 0.4, ambient: 'wisps', pillarH: 0.95, lintel: false,
    props: ['rolling grass steppe to the horizon, distant Khangai/Altai ridge silhouettes',
            'white ger cluster with orange door + toono crown, far left rim (never in a lane)',
            'ovoo stone cairn with blue khadag scarves on far rim, treated with respect: no unit stands on it, no climbing animation',
            'distant horse herd silhouettes grazing, slow drift',
            'two white horsehair tug standards flanking opponent crystals on plinths',
            'river ribbon (lus water) curving along floor edge, animated sheen'],
    pillars: 'weathered grey stone with blue khadag cloth bands (not carved sacred text), warm brazier flames; low pillars so the sky stays the monument'
  }
};
var ARENA_LIST = ['steppe'].map(function (id) {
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
  if (CARDS.length !== 8) problems.push('roster ' + CARDS.length + ' != 8');
  return problems;
}

// ---- 2D art briefs + canonical-form research per card ----
// form/head/body/limbs/clothing/weapons/symbols/colours are the painter's
// contract; variants/limits/mustNotChange keep depictions honest. Global
// anti-slop rules from BLUEPRINT.md apply: one subject, correct anatomy and
// hands, one light source, restrained glow, no baked text/numbers.
var ART_SPECS = {
  'lus': { form: 'serpentine water spirit rising from a spring pool, S-curve body',
    head: 'elongated serpent head, calm intelligent eyes, small fin crest, no antlers, no Chinese-dragon whiskers',
    body: 'long smooth serpent body, teal-blue scales fading to pale belly', limbs: 'none; two translucent fin frills',
    clothing: 'none', weapons: 'none; coiling current around base',
    symbols: 'spring pool, reeds, blue khadag tied to a willow branch at pool edge',
    colours: 'deep teal, spring blue, reed green, dawn gold rim light',
    variants: 'lus form is unfixed in sources (serpent/dragon/fish/unseen); serpent chosen and labelled',
    limits: 'water/earth owner spirit (lus-savdag family), not a monster to slay; expression dignified, not snarling',
    mustNotChange: 'serpentine water form, spring pool, no legs, no antlers' },
  'olgoi-khorkhoi': { form: 'thick blood-red worm half-buried in Gobi sand, sand wave trailing behind',
    head: 'NONE — no eyes, no mouth, no distinct head; both ends look alike (canonical folklore description)',
    body: 'sausage-thick segmented red body, about an arm to two feet long in tales, scaled up slightly for card readability',
    limbs: 'none', clothing: 'none', weapons: 'none visible; faint corrosive sheen on sand, no cartoon venom spray',
    symbols: 'Gobi dunes, saxaul shrub, distant camel silhouette, heat haze',
    colours: 'blood red body, ochre sand, pale desert sky',
    variants: 'folklore/cryptid, not established mythology; card text must not claim it is real',
    limits: 'no face, no fangs, no eyes — inventing them breaks the one canonical trait',
    mustNotChange: 'headless red worm, sand burial, desert setting' },
  'erkhii-mergen': { form: 'young master archer at full draw on a steppe hill, aiming up at seven suns',
    head: 'young Mongolian man, focused, hair tied back, both thumbs intact (before the vow is paid)',
    body: 'athletic archer stance, weight grounded', limbs: 'correct hands: bow hand gripping, draw hand at cheek, five fingers each',
    clothing: 'teal deel robe with orange sash (bus), leather boots, fur-trimmed hat pushed back',
    weapons: 'recurved composite bow, quiver of arrows on back',
    symbols: 'seven suns in arc (six dimming/falling, one bright), small swallow with forked tail crossing the aim',
    colours: 'teal deel, orange sash, scorched gold sky, dry grass',
    variants: 'versions differ (swallow/martin/marmot); swallow + seven suns is the widely told Mongolian form',
    limits: 'do not show thumb-cutting or marmot transformation on card; the moment is the shot, not the mutilation',
    mustNotChange: 'archer, recurved bow, seven suns, forked-tail swallow, deel + sash' },
  'badai-steppe': { form: 'steppe windstorm manifesting: bending grass sea, dust vortex, wind streaks',
    head: 'none', body: 'spiral of dust and grass seed over bent grassland', limbs: 'none',
    clothing: 'none', weapons: 'none; a lone tug banner and ger in far distance bending in wind',
    symbols: 'grass waves, dust devil, scudding clouds, distant mountains',
    colours: 'grass green-gold, dust ochre, storm blue-grey sky',
    variants: 'game spell, not a named deity or ritual; do not label it a shamanic rite',
    limits: 'no tornado monster face, no destruction of the ger (wind passes, home stands)',
    mustNotChange: 'grass sea, dust vortex, open horizon' },
  'geser-khan': { form: 'heaven-sent hero on horseback, bow raised, riding out of dawn light',
    head: 'young Mongolian hero, resolute, hair in topknot/braid under a pointed hat with upturned brim',
    body: 'rider upright in saddle, cloak streaming', limbs: 'correct hands on reins + bow; horse four legs in gallop, correct anatomy',
    clothing: 'deep blue deel with red trim and gold sash, leather armour vest, boots in stirrups',
    weapons: 'recurved bow in hand; sheathed sword at hip (eight-sided sword appears in some Mongolian tellings)',
    symbols: 'dawn sky, distant many-headed mangus silhouette retreating (small, not gore), steppe + river',
    colours: 'deep blue, red, gold, dawn rose sky, dark bay horse',
    variants: 'Geser/Gesar shared across Mongolian, Buryat, Tibetan and wider Inner Asian epics; Mongolian telling used, not claimed exclusive',
    limits: 'heroic not caricatured; no Buddhist iconography copied from thangka, no sacred text',
    mustNotChange: 'mounted hero, bow, blue deel red trim, dawn, horse anatomy' },
  'tug-putih': { form: 'single white horsehair standard (tug) planted on steppe, hair streaming in wind',
    head: 'metal disc/spearhead finial', body: 'tall wooden pole, skirt of nine white horsehair tufts hanging from disc rim',
    limbs: 'none', clothing: 'blue khadag scarf tied at pole (offering, respectful)',
    weapons: 'none; it is a standard, not a spear to throw',
    symbols: 'steppe horizon, distant ger and herd, morning sky',
    colours: 'white horsehair, dark wood, steel finial, khadag blue',
    variants: 'white = peace/state, black = war in tradition; white chosen. Nine tufts evoke, but do not replicate, the Nine White Banners',
    limits: 'NOT Chinggis Khan\'s sulde and NOT the state banners; no soyombo, no flag of Mongolia, nobody touches/climbs it',
    mustNotChange: 'pole + disc + nine white horsehair tufts streaming, khadag, steppe' },
  'tengri': { form: 'the Eternal Blue Sky itself: vast blue vault dome over tiny steppe, sun and moon together, ring of stars',
    head: 'NONE — no face, no beard, no body; Tengri is sky/principle, not a person',
    body: 'curved vault of deep-to-pale blue, cloud wisps at rim', limbs: 'none',
    clothing: 'none', weapons: 'none; light and weather only',
    symbols: 'sun disc, crescent moon, star ring (99 tengri evoked, not counted), ovoo cairn with blue khadag far below, ger smoke rising',
    colours: 'eternal blue gradient, gold sun, silver moon, white cloud',
    variants: 'Möngke Köke Tengri = Eternal Blue Sky; lesser tengri (99) are sky powers beneath it',
    limits: 'never a Zeus-like old man, never muscular sky-father, no throne, no lightning bolt in hand',
    mustNotChange: 'faceless blue vault, sun + moon + stars, tiny earth below' },
  'etugen-eke': { form: 'dignified mature earth mother standing in flowering steppe, arms open over grass, river and herd',
    head: 'mature Mongolian woman, calm, hair in two braids with silver ornaments, kind expression',
    body: 'grounded, robe merging into grass at hem', limbs: 'open hands, correct anatomy, holding a bowl of milk (nourishment)',
    clothing: 'green and earth-brown deel with gold trim, wide sash, headdress',
    weapons: 'none',
    symbols: 'grass, wildflowers, river ribbon, grazing horses/sheep small in distance, ger, ovoo at hill edge',
    colours: 'grass green, earth brown, gold trim, river blue',
    variants: 'Etugen/Itügen/Gazar Eej = Mother Earth, partner of sky; Marco Polo\'s Natigay felt images are a traveller report, not an icon to copy',
    limits: 'no fixed canonical icon exists: this form is a labelled game interpretation; not a fertility caricature, fully clothed, dignified',
    mustNotChange: 'mature mother, green deel, milk bowl, grass + river + herd, grounded hem' }
};

// ---- 3D model specs: archetype + colours matching ART_SPECS ----
var MODEL_SPECS = {
  'lus':           { archetype: 'lus-serpent', scales: 0x2e7a8a, belly: 0xbfe0d8, fin: 0x7fd4c8, water: 0x3a9ad8 },
  'olgoi-khorkhoi':{ archetype: 'olgoi-worm', body: 0xa83232, sand: 0xd8b878 },
  'erkhii-mergen': { archetype: 'humanoid-archer', skin: 0xd8a878, garment: 0x2e7a7a, trim: 0xe08a3c, hair: 0x2a2018, suns: 0xffd85e },
  'badai-steppe':  { archetype: 'spell-steppe', grass: 0x8aa84a, dust: 0xd8c098, wind: 0xe8f0f8 },
  'geser-khan':    { archetype: 'rider', skin: 0xd8a878, garment: 0x2a4a8a, trim: 0xc83c3c, hair: 0x1e1a18, horse: 0x4a3428, mane: 0x2a1e16 },
  'tug-putih':     { archetype: 'artefact-tug', pole: 0x5a4230, hair: 0xf4f0e6, metal: 0xb8c0c8, khadag: 0x3a7bd5 },
  'tengri':        { archetype: 'sky-vault', vault: 0x3a7bd5, vaultDeep: 0x1e4a8a, sun: 0xffd85e, moon: 0xe8ecf4, star: 0xffffff },
  'etugen-eke':    { archetype: 'earth-mother', skin: 0xd8a878, garment: 0x4a7a3c, trim: 0xd9a83f, hair: 0x3a2a1e, grass: 0x7aa84a, river: 0x4a9ad8 }
};

// ---- procedural living 3D models (primitives only, no external assets) ----
function buildModel(id, THREE) {
  if (!THREE) throw new Error('buildModel(id, THREE): THREE is required');
  var card = byId[id];
  if (!card) throw new Error('unknown Mongolian card: ' + id);
  var spec = MODEL_SPECS[id];
  var root = new THREE.Group(); root.name = id;
  var body = new THREE.Group(); root.add(body);
  var parts = {}, anim = [];

  function mat(hex, o) {
    o = o || {};
    return new THREE.MeshStandardMaterial({ color: hex,
      roughness: o.rough == null ? 0.8 : o.rough, metalness: o.metal || 0,
      transparent: !!o.opacity, opacity: o.opacity == null ? 1 : o.opacity,
      emissive: o.emissive || 0x000000, emissiveIntensity: o.ei || 0,
      side: o.double ? THREE.DoubleSide : THREE.FrontSide });
  }
  function add(parent, geo, m, x, y, z, rx, ry, rz) {
    var mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x || 0, y || 0, z || 0);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    mesh.castShadow = true; mesh.receiveShadow = true;
    parent.add(mesh); return mesh;
  }
  function ell(parent, m, x, y, z, sx, sy, sz, rx, ry, rz) {
    var mesh = add(parent, new THREE.SphereGeometry(1, 20, 14), m, x, y, z, rx, ry, rz);
    mesh.scale.set(sx, sy, sz); return mesh;
  }
  function box(parent, m, x, y, z, w, h, d, rx, ry, rz) {
    return add(parent, new THREE.BoxGeometry(w, h, d), m, x, y, z, rx, ry, rz);
  }
  function cyl(parent, m, x, y, z, r1, r2, h, rx, ry, rz) {
    return add(parent, new THREE.CylinderGeometry(r1, r2, h, 14), m, x, y, z, rx, ry, rz);
  }
  function cone(parent, m, x, y, z, r, h, rx, ry, rz) {
    return add(parent, new THREE.ConeGeometry(r, h, 14), m, x, y, z, rx, ry, rz);
  }
  function seg(parent, m, x1, y1, z1, x2, y2, z2, r) {
    var a = new THREE.Vector3(x1, y1, z1), b = new THREE.Vector3(x2, y2, z2);
    var d = b.clone().sub(a), len = d.length();
    var mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), m);
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    mesh.castShadow = true; parent.add(mesh); return mesh;
  }
  function grp(parent, x, y, z) {
    var g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0);
    parent.add(g); return g;
  }
  function disc(parent, m, x, y, z, r, rx) {
    return cyl(parent, m, x, y, z, r, r, 0.05, rx == null ? Math.PI / 2 : rx, 0, 0);
  }
  function baseDisc(m, r) { return disc(body, m, 0, 0.03, 0, r || 0.85, 0); }
  function bob(amp, speed, phase) {
    anim.push(function (t) { body.position.y = Math.sin(t * speed + (phase || 0)) * amp; });
  }
  function sway(obj, amp, speed, axis) {
    anim.push(function (t) { obj.rotation[axis || 'z'] = Math.sin(t * speed) * amp; });
  }
  function particles(n, hex, r, spread, height, y0) {
    var g = grp(body, 0, y0 || 0.2, 0), m = mat(hex, { emissive: hex, ei: 0.55, rough: 0.4 });
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, rad = spread * (0.45 + 0.55 * ((i * 37) % 10) / 10);
      ell(g, m, Math.cos(a) * rad, (i % 7) / 7 * height, Math.sin(a) * rad, r, r, r);
    }
    anim.push(function (t) { g.rotation.y = t * 0.55; g.position.y = (y0 || 0.2) + Math.sin(t * 1.4) * 0.05; });
    parts.aura = g; return g;
  }
  // Shared humanoid in a deel: robe cone, sash, head, arms as segments.
  function humanoid(o) {
    var g = grp(body, o.x || 0, o.y || 0, o.z || 0);
    var skin = mat(o.skin, { rough: 0.65 }), cloth = mat(o.garment, { rough: 0.9 }),
        trim = mat(o.trim, { rough: 0.7 }), hairM = mat(o.hair, { rough: 0.95 });
    cyl(g, cloth, 0, 0.52, 0, 0.21, 0.34, 1.04);                    // deel robe
    cyl(g, trim, 0, 0.78, 0, 0.235, 0.25, 0.13);                    // sash (bus)
    box(g, trim, 0.10, 0.62, 0.20, 0.07, 0.30, 0.03, 0.15, 0, 0.1); // sash tails
    ell(g, skin, 0, 1.28, 0, 0.155, 0.175, 0.16);                   // head
    ell(g, hairM, 0, 1.40, -0.035, 0.16, 0.11, 0.16);               // hair cap
    if (o.braids) [-1, 1].forEach(function (s) {
      seg(g, hairM, s * 0.15, 1.34, 0.02, s * 0.24, 0.92, 0.10, 0.045);
      ell(g, mat(0xc8ccd4, { metal: 0.7, rough: 0.35 }), s * 0.24, 0.90, 0.10, 0.05, 0.07, 0.05);
    });
    if (o.hat) { cone(g, mat(o.hat, { rough: 0.9 }), 0, 1.52, 0, 0.20, 0.26);
                 cyl(g, trim, 0, 1.42, 0, 0.21, 0.21, 0.05); }
    var armL = grp(g, -0.22, 1.02, 0), armR = grp(g, 0.22, 1.02, 0);
    seg(armL, cloth, 0, 0, 0, o.armL[0], o.armL[1], o.armL[2], 0.075);
    ell(armL, skin, o.armL[0], o.armL[1], o.armL[2], 0.06, 0.07, 0.06);
    seg(armR, cloth, 0, 0, 0, o.armR[0], o.armR[1], o.armR[2], 0.075);
    ell(armR, skin, o.armR[0], o.armR[1], o.armR[2], 0.06, 0.07, 0.06);
    parts.head = g; parts.armL = armL; parts.armR = armR;
    return g;
  }
  function bow(parent, x, y, z, rz) {
    var g = grp(parent, x, y, z); g.rotation.z = rz || 0;
    var wood = mat(0x6a4a2e, { rough: 0.8 });
    var pts = [[0.10, -0.52], [0.02, -0.30], [-0.03, 0], [0.02, 0.30], [0.10, 0.52]];
    for (var i = 0; i < pts.length - 1; i++)
      seg(g, wood, pts[i][0], pts[i][1], 0, pts[i + 1][0], pts[i + 1][1], 0, 0.028);
    seg(g, mat(0xe8e0cc, { rough: 0.6 }), 0.10, -0.52, 0, 0.10, 0.52, 0, 0.008); // string
    parts.weapon = g; return g;
  }

  var height = 1.8;
  switch (spec.archetype) {
    case 'lus-serpent': {
      baseDisc(mat(spec.water, { rough: 0.25, opacity: 0.9 }), 0.9);
      var scales = mat(spec.scales, { rough: 0.45 }), belly = mat(spec.belly, { rough: 0.6 }),
          fin = mat(spec.fin, { rough: 0.5, opacity: 0.85, double: true });
      var curve = [[-0.55, 0.16, 0.25], [-0.30, 0.30, -0.15], [0.05, 0.55, 0.18],
                   [0.30, 0.95, -0.05], [0.22, 1.30, 0.12]];
      for (var i = 0; i < curve.length - 1; i++)
        seg(body, scales, curve[i][0], curve[i][1], curve[i][2],
            curve[i + 1][0], curve[i + 1][1], curve[i + 1][2], 0.17 - i * 0.02);
      curve.forEach(function (p, j) { ell(body, j % 2 ? belly : scales, p[0], p[1], p[2], 0.17, 0.16, 0.17); });
      var head = grp(body, 0.22, 1.48, 0.16); parts.head = head;
      ell(head, scales, 0, 0, 0.05, 0.16, 0.15, 0.24);
      ell(head, belly, 0, -0.07, 0.14, 0.11, 0.08, 0.16);
      [-1, 1].forEach(function (s) {
        ell(head, mat(0x14202a, { rough: 0.3 }), s * 0.09, 0.05, 0.20, 0.035, 0.045, 0.035);
        cone(head, fin, s * 0.16, 0.10, -0.05, 0.09, 0.26, 0, 0, s * -0.9);
      });
      cone(head, fin, 0, 0.20, -0.02, 0.08, 0.24, -0.4, 0, 0);
      [-0.7, -0.45, 0.55, 0.75].forEach(function (px) {           // reeds
        seg(body, mat(0x5e7a42, { rough: 0.9 }), px, 0, -0.55, px * 1.05, 0.75, -0.58, 0.02);
        ell(body, mat(0x9ab86a, { rough: 0.9 }), px * 1.05, 0.82, -0.58, 0.07, 0.12, 0.07);
      });
      seg(body, mat(0x8a6a4a, { rough: 0.95 }), -0.78, 0, -0.3, -0.85, 0.95, -0.35, 0.035); // willow
      box(body, mat(0x3a7bd5, { rough: 0.7, double: true }), -0.84, 0.78, -0.33, 0.05, 0.34, 0.16, 0.2, 0.3, 0.25); // khadag
      particles(16, 0x9adcf8, 0.035, 0.75, 0.9, 0.15);
      sway(body, 0.04, 1.1); bob(0.03, 1.3); height = 1.75; break;
    }
    case 'olgoi-worm': {
      var sand = mat(spec.sand, { rough: 1 });
      ell(body, sand, 0, -0.28, 0, 1.0, 0.42, 0.85);               // dune mound
      ell(body, sand, -0.55, -0.34, 0.35, 0.55, 0.34, 0.5);
      var worm = grp(body, 0, 0.18, 0.05); parts.body = worm;
      var red = mat(spec.body, { rough: 0.55 });
      for (var w = 0; w < 7; w++) {                                // segments, both ends alike, NO head/eyes
        var wx = -0.55 + w * 0.18, wy = Math.sin(w / 6 * Math.PI) * 0.30;
        ell(worm, red, wx, wy, Math.sin(w * 1.2) * 0.06, 0.15, 0.14, 0.14);
      }
      ell(worm, red, -0.68, 0.02, 0, 0.11, 0.10, 0.10);            // tail end
      ell(worm, red, 0.68, 0.05, 0.02, 0.11, 0.10, 0.10);          // front end — identical, headless
      seg(body, mat(0x6a7a4a, { rough: 1 }), 0.72, 0.05, -0.45, 0.80, 0.55, -0.5, 0.03); // saxaul
      seg(body, mat(0x6a7a4a, { rough: 1 }), 0.80, 0.55, -0.5, 0.62, 0.78, -0.55, 0.02);
      seg(body, mat(0x6a7a4a, { rough: 1 }), 0.80, 0.55, -0.5, 0.95, 0.80, -0.45, 0.02);
      particles(14, 0xe8d0a0, 0.03, 0.85, 0.55, 0.1);
      anim.push(function (t) { worm.position.x = Math.sin(t * 0.9) * 0.07;
                               worm.rotation.z = Math.sin(t * 1.7) * 0.05; });
      height = 1.0; break;
    }
    case 'humanoid-archer': {
      ell(body, mat(0x9aa84a, { rough: 1 }), 0, -0.30, 0, 0.95, 0.42, 0.8); // grass hill
      var archer = humanoid({ skin: spec.skin, garment: spec.garment, trim: spec.trim,
        hair: spec.hair, hat: 0x7a5a3a, y: 0.08,
        armL: [-0.34, 0.28, 0.30], armR: [0.16, 0.22, 0.28] });   // bow arm up, draw hand to cheek
      bow(archer, -0.58, 1.32, 0.34, 0.5);
      seg(archer, mat(0x8a6a4a), -0.58, 1.32, 0.34, -0.05, 1.24, 0.30, 0.014); // arrow
      cone(archer, mat(0xb8c0c8, { metal: 0.7, rough: 0.35 }), -0.66, 1.34, 0.35, 0.035, 0.11, 0, 0, 1.85);
      cyl(archer, mat(0x7a4a2e, { rough: 0.9 }), 0.26, 0.95, -0.24, 0.09, 0.11, 0.5, 0.3, 0, -0.2); // quiver
      var suns = grp(body, 0, 0, -0.55); parts.aura = suns;
      for (var s2 = 0; s2 < 7; s2++) {
        var sa = (s2 / 6 - 0.5) * 1.9, sx = Math.sin(sa) * 1.25, sy = 1.55 + Math.cos(sa) * 0.75;
        var last = s2 === 6;
        disc(suns, mat(spec.suns, { emissive: 0xffb83c, ei: last ? 0.9 : 0.35, rough: 0.4,
          opacity: last ? 1 : 0.55 }), sx, sy, 0, last ? 0.20 : 0.16);
      }
      var swallow = grp(body, 0.55, 1.95, 0.25); parts.tail = swallow; // forked-tail swallow
      ell(swallow, mat(0x2a3a5e, { rough: 0.7 }), 0, 0, 0, 0.16, 0.07, 0.07);
      ell(swallow, mat(0xf0ead8, { rough: 0.8 }), 0.03, -0.04, 0, 0.11, 0.05, 0.06);
      [-1, 1].forEach(function (sd) {
        box(swallow, mat(0x2a3a5e), -0.02, 0.03, sd * 0.20, 0.20, 0.02, 0.30, sd * 0.5, 0, 0.25);
        seg(swallow, mat(0x2a3a5e), -0.14, 0, 0, -0.34, 0.02, sd * 0.09, 0.025); // forked tail
      });
      anim.push(function (t) { swallow.position.y = 1.95 + Math.sin(t * 3.2) * 0.07;
                               swallow.rotation.z = Math.sin(t * 3.2) * 0.18; });
      bob(0.015, 1.6); height = 2.45; break;
    }
    case 'spell-steppe': {
      baseDisc(mat(spec.grass, { rough: 1 }), 0.95);
      var grassM = mat(spec.grass, { rough: 0.95 }), pale = mat(0xb8c86a, { rough: 0.95 });
      for (var gi = 0; gi < 42; gi++) {                            // bent grass sea
        var ga = gi / 42 * Math.PI * 2, gr = 0.25 + (gi % 5) * 0.15;
        var gx = Math.cos(ga) * gr, gz = Math.sin(ga) * gr;
        seg(body, gi % 2 ? grassM : pale, gx, 0.02, gz, gx + 0.22, 0.34 + (gi % 3) * 0.08, gz, 0.016);
      }
      var vortex = grp(body, 0, 0.15, 0); parts.aura = vortex;
      var dust = mat(spec.dust, { rough: 0.9, opacity: 0.75 });
      for (var vi = 0; vi < 26; vi++) {
        var vt = vi / 25, va = vt * Math.PI * 5, vr = 0.55 - vt * 0.32;
        ell(vortex, dust, Math.cos(va) * vr, vt * 1.55, Math.sin(va) * vr,
            0.13 - vt * 0.05, 0.09, 0.13 - vt * 0.05);
      }
      anim.push(function (t) { vortex.rotation.y = t * 2.6; });
      [-0.5, 0, 0.5].forEach(function (wy, wi) {                   // wind streaks
        seg(body, mat(spec.wind, { opacity: 0.55, rough: 0.4 }),
            -0.95, 0.85 + wy, -0.3 + wi * 0.3, 0.75, 0.95 + wy, -0.25 + wi * 0.3, 0.02);
      });
      cyl(body, mat(0xf4f0e6, { rough: 0.9 }), -0.78, 0.22, -0.62, 0.02, 0.30, 0.44); // distant ger
      cone(body, mat(0xe8e0cc, { rough: 0.9 }), -0.78, 0.52, -0.62, 0.32, 0.20);
      box(body, mat(0xe08a3c), -0.78, 0.18, -0.34, 0.14, 0.26, 0.03);
      particles(20, 0xe8d8a8, 0.028, 0.9, 1.3, 0.1);
      height = 1.85; break;
    }
    case 'rider': {
      baseDisc(mat(0x8aa84a, { rough: 1 }), 0.95);
      var horse = grp(body, 0, 0.62, 0); parts.body = horse;
      var coat = mat(spec.horse, { rough: 0.75 }), mane = mat(spec.mane, { rough: 0.95 });
      ell(horse, coat, 0, 0, 0, 0.62, 0.34, 0.30);                 // barrel
      seg(horse, coat, 0.48, 0.12, 0, 0.82, 0.52, 0, 0.17);        // neck
      var hhead = grp(horse, 0.95, 0.58, 0); parts.head = hhead;
      ell(hhead, coat, 0.08, -0.05, 0, 0.26, 0.15, 0.14, 0, 0, -0.5);
      [-1, 1].forEach(function (sd) {
        cone(hhead, coat, -0.10, 0.16, sd * 0.09, 0.045, 0.16, sd * 0.25, 0, -0.2);
        ell(hhead, mat(0x14100c), 0.10, 0.03, sd * 0.13, 0.03, 0.04, 0.03);
      });
      for (var mi = 0; mi < 6; mi++)                               // mane
        ell(horse, mane, 0.42 + mi * 0.09, 0.34 + mi * 0.07, 0, 0.10, 0.16, 0.06, 0, 0, -0.7);
      var tail = grp(horse, -0.60, 0.14, 0); parts.tail = tail;
      seg(tail, mane, 0, 0, 0, -0.28, -0.48, 0, 0.07);
      [[0.42, 0.16, 0.5], [0.42, -0.16, -0.35], [-0.42, 0.16, -0.45], [-0.42, -0.16, 0.4]]
        .forEach(function (leg) {                                  // gallop legs
          seg(horse, coat, leg[0], -0.22, leg[1], leg[0] + leg[2], -0.62, leg[1], 0.075);
          ell(horse, mane, leg[0] + leg[2], -0.64, leg[1], 0.09, 0.06, 0.08);
        });
      box(horse, mat(0xc83c3c, { rough: 0.85 }), -0.02, 0.34, 0, 0.52, 0.08, 0.52); // saddle cloth
      box(horse, mat(0x7a4a2e, { rough: 0.8 }), -0.02, 0.42, 0, 0.40, 0.10, 0.36);  // saddle
      var rider = humanoid({ skin: spec.skin, garment: spec.garment, trim: spec.trim,
        hair: spec.hair, hat: 0x2a4a8a, x: -0.02, y: 0.98,
        armL: [-0.10, 0.30, 0.34], armR: [0.34, 0.34, 0.30] });   // bow raised
      rider.scale.setScalar(0.92);
      bow(rider, 0.60, 1.38, 0.34, -0.35);
      seg(rider, mat(0x8a6a4a), 0.60, 1.38, 0.34, 0.05, 1.26, 0.30, 0.013);
      seg(body, mat(0x5a4230), 0.55, 1.45, 0.30, 1.02, 1.12, 0.10, 0.015); // reins
      box(rider, mat(0x3a3a42, { metal: 0.6, rough: 0.4 }), -0.30, 0.55, 0.18, 0.06, 0.55, 0.10, 0, 0, 0.5); // sheathed sword
      var cloak = box(rider, mat(0xc83c3c, { rough: 0.9, double: true }),
                      -0.34, 0.85, -0.05, 0.55, 0.85, 0.04, 0, 0, 0.55);
      parts.cloak = cloak;
      anim.push(function (t) { horse.position.y = 0.62 + Math.abs(Math.sin(t * 4.4)) * 0.07;
                               horse.rotation.z = Math.sin(t * 4.4) * 0.045;
                               cloak.rotation.z = 0.55 + Math.sin(t * 5.2) * 0.10;
                               tail.rotation.z = Math.sin(t * 4.4) * 0.16; });
      particles(14, 0xffd8a0, 0.03, 0.9, 0.7, 0.1);
      height = 2.55; break;
    }
    case 'artefact-tug': {
      ell(body, mat(0x8aa84a, { rough: 1 }), 0, -0.32, 0, 0.85, 0.40, 0.75);
      cyl(body, mat(0x8a8a82, { rough: 1 }), 0, 0.10, 0, 0.20, 0.30, 0.22); // stone socket
      var pole = grp(body, 0, 0.18, 0); parts.body = pole;
      cyl(pole, mat(spec.pole, { rough: 0.85 }), 0, 0.85, 0, 0.045, 0.055, 1.7);
      disc(pole, mat(spec.metal, { metal: 0.75, rough: 0.32 }), 0, 1.72, 0, 0.30, 0); // disc rim
      cone(pole, mat(spec.metal, { metal: 0.75, rough: 0.32 }), 0, 1.95, 0, 0.07, 0.34); // finial
      var hairM = mat(spec.hair, { rough: 0.95 });
      var tufts = grp(pole, 0, 1.70, 0); parts.tail = tufts;
      for (var ti = 0; ti < 9; ti++) {                             // nine white horsehair tufts
        var ta = ti / 9 * Math.PI * 2;
        var tuft = grp(tufts, Math.cos(ta) * 0.27, 0, Math.sin(ta) * 0.27);
        for (var hi = 0; hi < 5; hi++)
          seg(tuft, hairM, (hi - 2) * 0.022, 0, (hi % 2) * 0.02,
              (hi - 2) * 0.05 + 0.16, -0.78 - (hi % 3) * 0.07, (hi - 2) * 0.03, 0.013);
      }
      box(pole, mat(spec.khadag, { rough: 0.65, double: true }), 0.10, 1.28, 0.06,
          0.05, 0.52, 0.20, 0.15, 0.2, 0.3);                      // blue khadag offering
      anim.push(function (t) { tufts.rotation.y = Math.sin(t * 0.8) * 0.14;
                               tufts.rotation.z = Math.sin(t * 1.3) * 0.05;
                               pole.rotation.z = Math.sin(t * 0.9) * 0.012; });
      particles(12, 0xcfe4ff, 0.028, 0.7, 1.5, 0.3);
      height = 2.35; break;
    }
    case 'sky-vault': {
      // No face, no body: a blue vault dome over a tiny steppe + ovoo.
      ell(body, mat(0x8aa84a, { rough: 1 }), 0, -0.30, 0, 0.95, 0.40, 0.85);
      var ovoo = grp(body, 0, 0.08, 0.18);
      for (var oi = 0; oi < 9; oi++)
        ell(ovoo, mat(0x8a8a82, { rough: 1 }), Math.cos(oi * 2.4) * 0.16 * (1 - oi * 0.07),
            oi * 0.045, Math.sin(oi * 2.4) * 0.14 * (1 - oi * 0.07), 0.13, 0.07, 0.11);
      seg(ovoo, mat(0x6a4a2e), 0, 0.1, 0, 0, 0.62, 0, 0.025);
      box(ovoo, mat(0x3a7bd5, { double: true, rough: 0.65 }), 0.07, 0.48, 0.03, 0.04, 0.30, 0.14, 0.2, 0.3, 0.3);
      cyl(body, mat(0xf4f0e6, { rough: 0.9 }), -0.62, 0.16, -0.30, 0.02, 0.22, 0.32); // tiny ger
      cone(body, mat(0xe8e0cc, { rough: 0.9 }), -0.62, 0.40, -0.30, 0.24, 0.16);
      var vault = grp(body, 0, 0.55, 0); parts.body = vault;
      var dome = add(vault, new THREE.SphereGeometry(1.05, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.52),
                     mat(spec.vault, { opacity: 0.42, rough: 0.25, double: true,
                       emissive: spec.vaultDeep, ei: 0.35 }), 0, 0, 0);
      dome.castShadow = false;
      var ring = add(vault, new THREE.TorusGeometry(1.02, 0.035, 10, 48),
                     mat(0xbfe0ff, { emissive: 0x6ab0ff, ei: 0.6, rough: 0.4 }), 0, 0.06, 0, Math.PI / 2, 0, 0);
      ring.castShadow = false;
      disc(vault, mat(spec.sun, { emissive: 0xffb83c, ei: 0.95, rough: 0.4 }), -0.55, 0.78, 0.45, 0.21);
      var moon = grp(vault, 0.58, 0.72, 0.42); parts.head = moon;
      disc(moon, mat(spec.moon, { emissive: 0xaac4e8, ei: 0.5, rough: 0.4 }), 0, 0, 0, 0.17);
      disc(moon, mat(spec.vaultDeep, { rough: 0.6 }), 0.09, 0.04, 0.035, 0.145); // crescent shadow
      var stars = grp(vault, 0, 0, 0); parts.aura = stars;
      var starM = mat(spec.star, { emissive: 0xffffff, ei: 0.8, rough: 0.3 });
      for (var si = 0; si < 33; si++) {                            // 99 tengri evoked (33 shown x3 layers in art)
        var st = si / 33 * Math.PI * 2, sr = 0.55 + (si % 4) * 0.13;
        ell(stars, starM, Math.cos(st) * sr, 0.35 + (si % 5) * 0.16, Math.sin(st) * sr * 0.7,
            0.028, 0.028, 0.028);
      }
      [-0.8, -0.3, 0.35, 0.85].forEach(function (cx) {             // cloud wisps at rim
        ell(vault, mat(0xffffff, { opacity: 0.8, rough: 1 }), cx, 0.10, 0.55 - Math.abs(cx) * 0.4,
            0.30, 0.10, 0.16);
      });
      cyl(body, mat(0xbfe0ff, { opacity: 0.20, emissive: 0x6ab0ff, ei: 0.4, rough: 0.3 }),
          0, 0.75, 0.1, 0.30, 0.55, 1.1).castShadow = false;       // light pillar to ovoo
      anim.push(function (t) { stars.rotation.y = t * 0.18;
                               vault.position.y = 0.55 + Math.sin(t * 0.7) * 0.045; });
      height = 2.35; break;
    }
    case 'earth-mother': {
      ell(body, mat(spec.grass, { rough: 1 }), 0, -0.28, 0, 1.0, 0.42, 0.85); // grass mound
      var river = grp(body, 0, 0.02, 0.55); parts.aura = river;
      [-0.7, -0.35, 0, 0.35, 0.7].forEach(function (rx2, ri) {
        ell(river, mat(spec.river, { rough: 0.25, opacity: 0.9 }), rx2, 0, Math.sin(ri * 1.4) * 0.10,
            0.24, 0.035, 0.13);
      });
      var mother = humanoid({ skin: spec.skin, garment: spec.garment, trim: spec.trim,
        hair: spec.hair, braids: true, y: 0.10,
        armL: [-0.42, -0.05, 0.22], armR: [0.42, -0.05, 0.22] }); // open arms
      cyl(mother, mat(spec.trim, { rough: 0.7 }), 0, 1.50, 0, 0.17, 0.19, 0.09); // headdress band
      disc(mother, mat(0xf4f0e6, { rough: 0.5 }), 0, 0.92, 0.34, 0.17, 0);      // milk bowl
      disc(mother, mat(0xffffff, { rough: 0.35 }), 0, 0.96, 0.34, 0.14, 0);
      for (var fi = 0; fi < 18; fi++) {                            // wildflowers
        var fa = fi / 18 * Math.PI * 2, fr = 0.45 + (fi % 4) * 0.14;
        ell(body, mat([0xe88aa5, 0xffd85e, 0xffffff][fi % 3], { rough: 0.7 }),
            Math.cos(fa) * fr, 0.10 + (fi % 3) * 0.03, Math.sin(fa) * fr * 0.8, 0.045, 0.04, 0.045);
        seg(body, mat(0x5e8a42), Math.cos(fa) * fr, 0, Math.sin(fa) * fr * 0.8,
            Math.cos(fa) * fr, 0.09, Math.sin(fa) * fr * 0.8, 0.012);
      }
      cyl(body, mat(0xf4f0e6, { rough: 0.9 }), -0.80, 0.20, -0.55, 0.02, 0.28, 0.40); // ger
      cone(body, mat(0xe8e0cc, { rough: 0.9 }), -0.80, 0.50, -0.55, 0.30, 0.18);
      box(body, mat(0xe08a3c), -0.80, 0.16, -0.28, 0.13, 0.24, 0.03);
      var sheep = grp(body, 0.78, 0.14, -0.45); parts.tail = sheep; // grazing sheep
      ell(sheep, mat(0xf0ead8, { rough: 1 }), 0, 0.08, 0, 0.20, 0.15, 0.14);
      ell(sheep, mat(0x4a4238, { rough: 0.9 }), 0.20, 0.02, 0, 0.08, 0.08, 0.07);
      [[-0.1, 0.07], [0.1, 0.07], [-0.1, -0.07], [0.1, -0.07]].forEach(function (lg) {
        seg(sheep, mat(0x4a4238), lg[0], 0, lg[1], lg[0], -0.14, lg[1], 0.025);
      });
      anim.push(function (t) { sheep.rotation.z = Math.sin(t * 1.1) * 0.05;
                               river.position.x = Math.sin(t * 0.9) * 0.04; });
      bob(0.02, 1.1); particles(14, 0xc8e8a8, 0.03, 0.85, 0.8, 0.2);
      height = 1.95; break;
    }
    default:
      throw new Error('no builder for archetype ' + spec.archetype);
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
