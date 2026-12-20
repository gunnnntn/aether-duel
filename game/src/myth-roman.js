// Aether Duel — expansion mythology: ROMAN (8 cards).
// Plain script like data.js/arenas.js/models.js and the other myth-*.js
// modules: attaches window.AD.MYTH_ROMAN in the browser, module.exports
// under Node. Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js exactly:
//              id/slug,name,epithet,faction,rarity,type,cost,atk,hp,effect,
//              effectValue,fx,keywords,model,flavour,art,cardArt,artFocus,
//              legendaryArrival). Art: assets/art/<slug>.jpg (raw panel,
//              NO baked text), assets/cards/<slug>.jpg (framed, UI text).
//   FACTION -> merge into data.js FACTIONS (hero power included).
//   VOICES  -> merge into audio.js VOICES map ({f,t} shape; keys are
//              lowercase slug for legendaries + faction name).
//   ARENA   -> palette fields use the exact field names of arenas.js ARENAS
//              entries, plus props/pillars notes for the builder.
//   FUSIONS -> extra cross-myth recipes into the existing 6-card fusion
//              pool (no new fusion cards); same shape as cards.js FUSIONS.
//   ART_SPECS / MODEL_SPECS -> per-card 2D painting spec + 3D spec; the
//              painted panel and the emerged model MUST match each other
//              and the canonical research in docs/myth-roman.md.
//   buildModel(slug, THREE) -> living procedural 3D model matching the art,
//              same contract as models.js: THREE.Group base at y=0, faces
//              +Z, userData.idle(t), userData.parts, userData.meta.
//              registerModels(registryObject) adds slug->builder entries.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in docs).
// Roster: Common 2, Rare 2, Epic 2, Legendary 2; 6 Units + 1 Spell +
// 1 Artefact. Rarity is deck frequency, not lore rank: a legionary and a
// Vestal are Common because Rome had thousands/six-in-office at a time in
// a working institution, while Jupiter and Mars alone are Legendary.
// Deliberately NOT Greek clones: no Minerva (=Athena already in Olympus),
// no Neptune/Venus/Diana re-skins. The Roman-ness is institutional:
// legion, Vestal fire, she-wolf, Janus gate, Fortuna, aquila standard,
// Mars the disciplined/agricultural guardian, Jupiter of oaths and state.
// Sacred limits (see docs): no caricature, no sexualised Vestal/Fortuna,
// no infant twins on the Lupa card (founding emblem, not a nursery scene),
// no SPQR/lettering baked into art, no real ritual text, Vesta herself is
// never given a body (her cult image was the flame) — the Vestal tends it.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_ROMAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTION = {
  Roman: { name: 'Romawi', god: 'Jupiter', color: '#b03a2e',
    hero: { name: 'Sumpah Capitoline', cost: 2,
      desc: 'Unitmu terlemah +1 HP dan perisai (-1 damage pertama). Tanpa unit: sembuhkan kristalmu terlemah 2.' } }
};

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) per legendary
// and faction fallback, plus a timbre note for the coordinator. Jupiter is
// oath/state authority (slow, low, no shouting); Mars is disciplined
// command, not berserk rage — that restraint is the Roman distinction.
var VOICES = {
  jupiter: { f: 82,  t: 'triangle', timbre: 'deep oath-keeper bass, slow, distant thunder under the voice' },
  mars:    { f: 98,  t: 'sawtooth', timbre: 'clipped drill-command baritone, iron and marching feet, never screaming' },
  Roman:   { f: 110, t: 'triangle', timbre: 'formal, civic, measured; bronze-and-marble resonance' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses existing engine keys where behaviour matches (shield,
// healCrystal, firstStrike, enrage, zeusLane). New keys spellJanus,
// fortunaTurn, artAquila are flagged in docs/myth-roman.md with the
// nearest existing fallback for the coordinator until implemented.
var RAW = [
  ['legionarius','Legionarius','Barisan Besi','Roman','Common','Unit',2,2,3,0.6,
    'Perisai: -1 damage pertama','shield',['shield'],'roman-legionary',0.38,
    'Satu orang bukan legiun. Barisannya yang legiun.'],
  ['vestal-api-suci','Vestal Api Suci','Penjaga Perapian Negara','Roman','Common','Unit',2,1,4,0.6,
    'Sembuhkan kristal 2','healCrystal',['heal'],'vestal-priestess',0.36,
    'Selama apinya menyala, Roma masih punya rumah.'],
  ['lupa-capitolina','Lupa Capitolina','Serigala Pendiri','Roman','Rare','Unit',3,3,4,1.0,
    'Serangan pertama +1 damage','firstStrike',['buff','hunt'],'capitoline-wolf',0.46,
    'Ia menyusui pendiri kota, lalu menjaga gerbangnya.'],
  ['gerbang-janus','Gerbang Janus','Dua Arah Sekaligus','Roman','Rare','Spell',3,0,0,6.6,
    'Pindahkan unitmu ke jalur lain, +1 ATK','spellJanus',['move','buff'],'spell-janus-gate',0.44,
    'Pintu yang tertutup berarti damai. Yang ini baru dibuka.'],
  ['fortuna','Fortuna','Roda yang Berputar','Roman','Epic','Unit',5,3,6,2.6,
    'Tarik 1 kartu, unit segaris +1 ATK','fortunaTurn',['draw','buff'],'fortuna-wheel',0.36,
    'Ia tidak memihak siapa pun. Itu justru yang menakutkan.'],
  ['aquila-legiun','Aquila Legiun','Elang Jupiter','Roman','Epic','Artefact',4,0,0,8.5,
    'Unit Romawi +1 ATK','artAquila',['buff'],'artefact-aquila',0.40,
    'Legiun boleh kalah. Elangnya tidak boleh jatuh.'],
  ['mars','Mars','Penjaga Ladang dan Perang','Roman','Legendary','Unit',7,6,6,3.4,
    'Amuk: +1 ATK saat terluka','enrage',['enrage','buff'],'mars-armoured',0.34,
    'Ia menjaga ladang di musim tanam, dan barisan di musim perang.'],
  ['jupiter','Jupiter','Optimus Maximus','Roman','Legendary','Unit',8,6,7,4.4,
    'Petir: 3 damage ke satu jalur','zeusLane',['poison'],'jupiter-eagle',0.32,
    'Sumpah di hadapannya tidak bisa ditarik kembali.']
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

// Cross-mythology fusion recipes into the existing fusion pool (no new
// fusion cards, so no extra art/rarity slots). Ingredients are Roman x
// existing Greek-pool cards; minCombinedCost is the engine fallback.
var FUSIONS = [
  { id: 'griffin-badai', recipe: ['lupa-capitolina', 'pegasus'], minCombinedCost: 6, energyCost: 1,
    note: 'Roman x Olympus: founding she-wolf + winged horse -> storm griffin (beast + wings)' },
  { id: 'ksatria-eclipse', recipe: ['legionarius', 'charon'], minCombinedCost: 5, energyCost: 1,
    note: 'Roman x Underworld: disciplined legionary + ferryman of the dead -> eclipse knight' },
  { id: 'titan-aether', recipe: ['mars', 'hercules'], minCombinedCost: 10, energyCost: 1,
    note: 'Roman x Olympus: armoured war-god + lion-cloak hero -> aether titan (rare, late-game)' }
];

// Arena theme. Palette fields match arenas.js ARENAS entries exactly
// (sky/fog/hemi/sun/fill/stone/marble/rock/trim/trimEmissive/rune/heart/
// heartEmissive/flame/flameLight/clouds/cloudOpacity/ambient/pillarH/
// lintel); props/pillars say what to build on the existing rim/plinth
// system (pillars on the rim following the lanes, plinths sunk into the
// floor, never in a lane or in front of a crystal).
var ARENA = {
  forum: {
    id: 'forum', name: 'Forum Capitolinum', unlock: 'Menang melawan kubu Romawi',
    sky: { low: [0.42, 0.30, 0.26], mid: [0.78, 0.55, 0.40], top: [0.55, 0.62, 0.78],
           sunDir: [-0.55, 0.38, -0.74], sunCol: [1.0, 0.82, 0.58] },
    fog: { color: 0x8a6a58, near: 44, far: 132 },
    hemi: [0xffe6c8, 0x4a382c, 1.05],
    sun: [0xffd9a0, 3.0, -22, 26, -24], fill: [0xb8c4e0, 0.45],
    stone: { h: 32, s: 18, l: 48 }, marble: '#9a8a76', rock: { h: 28, s: 20, l: 34 },
    trim: 0xb03a2e, trimEmissive: 0x4a120c, rune: '255,196,130',
    heart: 0xffc85e, heartEmissive: 0xd88a1e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xf4e2d0, cloudOpacity: 0.4, ambient: 'clouds', pillarH: 1.15, lintel: true,
    props: ['Capitoline temple podium + column row on the far rim (travertine, red-tiled roofline)',
            'round Temple of Vesta tholos with a single steady flame, side rim',
            'two aquila standards (gold eagle on pole, wings up) flanking the lintel, no lettering',
            'Tyrian-purple and madder-red banners WITHOUT any text or SPQR',
            'laurel and oak branches on plinths; worn basalt paving slabs at floor edge'],
    pillars: 'travertine Corinthian-ish shafts, madder-red trim band, bronze brazier flames; lintel frames the temple podium'
  }
};
var ARENA_LIST = [{ id: ARENA.forum.id, name: ARENA.forum.name, unlock: ARENA.forum.unlock }];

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
  if (CARDS.length !== 8) problems.push('roster must be 8, is ' + CARDS.length);
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (r) {
    if (counts.rarity[r] !== 2) problems.push(r + ' must be 2, is ' + counts.rarity[r]);
  });
  if (counts.type.Unit !== 6 || counts.type.Spell !== 1 || counts.type.Artefact !== 1)
    problems.push('type split must be Unit6 Spell1 Artefact1');
  return problems;
}

// ---- 2D art specs (painted panel, tall, no baked text/lettering).
// Every field is a must-match against docs/myth-roman.md research:
// body/head/limbs, clothing, weapons, symbols, colours, variants,
// must-not-change. `negative` is the anti-slop / anti-anachronism list.
var ART_SPECS = {
  'legionarius': {
    subject: 'one adult male Roman legionary, early-imperial kit, three-quarter stance behind his shield',
    body: 'ordinary trained soldier build (not a bodybuilder, not a god), two arms, two legs, correct hands',
    head: 'iron galea helmet with cheek guards and neck guard, NO crest (crests mark officers), face visible, short hair',
    clothing: 'madder-red wool tunic under lorica segmentata (horizontal iron bands + shoulder plates), balteus belt with hanging studded straps, caligae studded sandals',
    weapons: 'large curved rectangular scutum (red, central iron boss, painted wing/thunderbolt motif, NO letters) in left hand; short gladius on right hip; one pilum (long iron shank) held upright',
    symbols: 'scutum wing motif only; no eagle standard (that is the aquila card), no SPQR, no numerals',
    colours: ['madder red #8e2f26', 'iron grey', 'bronze fittings', 'dusty travertine ground'],
    setting: 'forum paving edge, blurred column bases, late-afternoon light',
    mustNotChange: ['segmentata bands horizontal', 'scutum curved + rectangular', 'gladius short, right side', 'no crest, no cape'],
    negative: 'no Greek hoplite round shield, no Corinthian helmet, no plume, no lorica musculata, no text, no extra limbs, no modern boots'
  },
  'vestal-api-suci': {
    subject: 'one adult Vestal priestess tending a small round hearth flame, dignified, fully covered',
    body: 'adult woman, modest upright posture, two arms (one holding a small offering bowl, one shielding the flame), no exposed midriff/legs',
    head: 'white suffibulum veil with narrow purple border pinned under chin; infula headband with red-and-white ribbons over braided hair (seni crines hinted, not fetishised)',
    clothing: 'long white woollen stola to the feet over tunic, linen palla wrap; plain, no jewellery display, no cleavage',
    weapons: 'none — offering bowl (patera) and the hearth flame are her attributes',
    symbols: 'single steady hearth flame in a round brazier; round temple colonnade behind (Temple of Vesta tholos)',
    colours: ['white wool', 'flame amber', 'thin Tyrian purple border', 'warm marble'],
    setting: 'round temple interior edge, dusk, flame is the light source',
    mustNotChange: ['white stola + veil', 'flame, not a goddess statue (Vesta had no cult image)', 'fully covered, adult, serene'],
    negative: 'no sexualised costume, no child, no fire magic from hands, no crown, no text, no Christian nun habit'
  },
  'lupa-capitolina': {
    subject: 'the Capitoline she-wolf alone, alert standing quadruped, head turned watchfully to viewer',
    body: 'lean wild she-wolf, four legs, visible ribs/flank tension like the bronze, teats present but NO infants (founding emblem, not nursery scene)',
    head: 'wolf head, ears pricked, mouth closed, watchful stare; not snarling monster, not dog',
    clothing: 'none; natural grey-brown coat, darker saddle',
    weapons: 'none; presence and stare carry the card',
    symbols: 'Capitoline hill stone plinth, laurel sprig at her feet, Tiber reeds behind',
    colours: ['grey-brown coat', 'bronze-warm rim light', 'travertine plinth', 'reed green'],
    setting: 'Capitoline plinth at dawn, forum rooftops soft behind',
    mustNotChange: ['she-wolf, lean and alert', 'head turned to viewer', 'no twins, no collar, no armour'],
    negative: 'no Romulus/Remus infants, no werewolf, no extra legs, no cartoon dog, no text'
  },
  'gerbang-janus': {
    subject: 'a freestanding Roman double doorway (Janus gate) with two bronze door leaves opening opposite ways, light through the threshold',
    body: 'no figure required; optional small two-faced Janus herm on the keystone: two bearded faces back-to-back on ONE head, dignified, not horror',
    head: 'if shown: two faces opposite directions, one older one younger is a later variant — keep both mature to stay canonical',
    clothing: 'n/a (architecture); herm wears plain drapery only',
    weapons: 'none; a large bronze key and a staff crossed at the threshold (Janus attributes in Ovid Fasti 1)',
    symbols: 'key, staff, double doors; one side dawn light, other side dusk — past/future, war/peace',
    colours: ['bronze doors', 'travertine arch', 'dawn gold vs dusk blue split light'],
    setting: 'forum street, basalt paving, doors mid-swing',
    mustNotChange: ['two faces opposite, never side-by-side on two heads', 'key + staff present', 'doors open both ways'],
    negative: 'no two-headed monster, no portal sci-fi ring, no text, no church doors, no keyhole close-up'
  },
  'fortuna': {
    subject: 'adult goddess Fortuna standing calmly, one hand on a ship rudder, cornucopia in the other arm, wheel beside her',
    body: 'mature adult woman, balanced contrapposto, two arms, fully draped; serene, not seductive, NOT blindfolded (blindfold is medieval)',
    head: 'hair in classical bun with small diadem/kalathos; eyes open, gaze past viewer',
    clothing: 'long chiton + himation drapery to feet, muted gold-green, no sheer fabric',
    weapons: 'none; gubernaculum (ship rudder) resting on a globe at her feet',
    symbols: 'cornucopia overflowing grain/fruit, rudder on globe, rota (wheel) at her side — all three, clearly readable',
    colours: ['muted gold', 'grain ochre', 'sea-green drapery accent', 'marble'],
    setting: 'harbour steps / forum edge, calm sea glint behind',
    mustNotChange: ['rudder + cornucopia + wheel together', 'eyes open, no blindfold', 'adult, draped, calm'],
    negative: 'no blindfold, no scales (that is Justitia), no tarot styling, no casino chips, no text'
  },
  'aquila-legiun': {
    subject: 'the legionary aquila: gilded eagle standard on a plain pole, wings raised, thunderbolt in talons',
    body: 'eagle only (no human bearer — artefact card), wings up-stretched, head turned, talons gripping thunderbolt bundle',
    head: 'eagle head, hooked beak closed, fierce but heraldic, not a live bird of prey attacking',
    clothing: 'n/a; gilded silver/gold metal surface, laurel wreath around the pole below the eagle',
    weapons: 'thunderbolt in talons (Jupiter emblem); pole plain, no discs (discs belong to signa, not the aquila)',
    symbols: 'eagle + thunderbolt + laurel; NO banner, NO letters/numerals (no surviving original — reconstruction, keep generic)',
    colours: ['gilt gold', 'dark bronze pole', 'laurel green', 'madder-red backdrop drape without text'],
    setting: 'camp shrine (aedes) niche, candle/brazier glow, reverent stillness',
    mustNotChange: ['wings raised', 'thunderbolt in talons', 'plain pole, no signum discs', 'no text'],
    negative: 'no double-headed eagle (later heraldry), no flag, no SPQR, no human hands, no modern emblem styling'
  },
  'mars': {
    subject: 'Mars as disciplined armoured war-god and field guardian, standing, spear planted, shield at side',
    body: 'mature muscular adult male, two arms/legs, controlled stance (not charging, not berserk); cuirass covers torso (no nude-hero variant on this card)',
    head: 'plumed neo-Attic/Corinthian-style helmet pushed up or worn with face visible; short beard variant chosen and kept consistent',
    clothing: 'muscle cuirass with gorgoneion, paludamentum military cloak (madder red) over one shoulder, pteruges skirt straps, greaves',
    weapons: 'long hasta spear (laurel-garlanded tip = peace won by victory, Ara Pacis type) in right hand; round/oval shield in left',
    symbols: 'small wolf silhouette and a woodpecker (picus) on a branch at frame edge — his sacred animals, subtle, not mascots; wheat sheaf at feet for the agricultural Mars',
    colours: ['madder red cloak', 'bronze cuirass', 'iron spearhead', 'wheat gold'],
    setting: 'field edge meeting a marching road, dawn, furrows behind',
    mustNotChange: ['helmet + spear + shield together', 'cloak + cuirass, covered torso', 'calm discipline, not rage', 'wolf/woodpecker/wheat as quiet symbols'],
    negative: 'no Ares-style nude frenzy, no blood, no horned helmet, no gladiator kit, no text, no extra limbs'
  },
  'jupiter': {
    subject: 'Jupiter Optimus Maximus enthroned/standing in state, thunderbolt in right hand, sceptre in left, eagle at his side',
    body: 'mature bearded adult male, broad authoritative build, two arms/legs, seated-or-standing state pose (choose standing for lane readability, throne behind)',
    head: 'full wavy beard and mane-like hair, oak-leaf crown, calm severe expression — oath-keeper, not shouting storm tantrum',
    clothing: 'purple-bordered toga / himation over one shoulder, bare chest partly covered by drapery, dignified, no armour (he is state/sky, Mars is war)',
    weapons: 'thunderbolt bundle (zigzag bronze/gold) in right hand; long sceptre in left',
    symbols: 'eagle at his feet/side with wings half-spread, oak branch/crown, Capitoline temple columns behind',
    colours: ['Tyrian purple drapery', 'gold thunderbolt/sceptre', 'marble white', 'storm-grey sky with gold break'],
    setting: 'Capitoline temple podium, storm light breaking, city below small',
    mustNotChange: ['beard + oak crown', 'thunderbolt AND sceptre AND eagle', 'purple state drapery, no armour/helmet', 'calm authority'],
    negative: 'no Zeus-copy bare-chested beach pose, no lightning from eyes, no crown of laurel (oak, not laurel), no text'
  }
};

// ---- 3D model specs: archetype + colours + accessories per card.
// Colours match ART_SPECS so the emerged form matches the painting.
var MODEL_SPECS = {
  'legionarius':    { archetype: 'humanoid', skin: 0xd8a878, garment: 0x8e2f26, hair: 0x3a2a1e, bulk: 1.05,
                      accessories: ['galea', 'segmentata', 'scutum', 'gladius', 'pilum', 'balteus'] },
  'vestal-api-suci':{ archetype: 'humanoid', skin: 0xe8c4a4, garment: 0xf4efe2, hair: 0x4a3424, bulk: 0.9, female: true,
                      accessories: ['suffibulum', 'infula', 'stola', 'patera', 'hearthFlame'] },
  'lupa-capitolina':{ archetype: 'quadruped', head: 'wolf', fur: 0x6e6258, belly: 0x9a8d7c, bulk: 1.0,
                      accessories: ['plinth', 'laurel'] },
  'gerbang-janus':  { archetype: 'spell-janus-gate', stone: 0xb8a488, bronze: 0x8a6a34, dawn: 0xffc878, dusk: 0x5a74a8 },
  'fortuna':        { archetype: 'humanoid', skin: 0xe4bc96, garment: 0x7a8a5e, hair: 0x5a3c22, bulk: 0.98, female: true,
                      accessories: ['cornucopia', 'rudder', 'globe', 'wheel', 'diadem'] },
  'aquila-legiun':  { archetype: 'artefact-aquila', gold: 0xd9a83f, bronze: 0x6e5226, laurel: 0x5e7a42 },
  'mars':           { archetype: 'humanoid', skin: 0xd09a6c, garment: 0x8e2f26, hair: 0x2e2018, bulk: 1.22,
                      accessories: ['plumedHelmet', 'cuirass', 'paludamentum', 'hasta', 'roundShield', 'beard', 'wolfCub', 'woodpecker', 'wheat'] },
  'jupiter':        { archetype: 'humanoid', skin: 0xd8aa7e, garment: 0x5e2a5e, hair: 0x8a8078, bulk: 1.18,
                      accessories: ['oakCrown', 'beard', 'thunderbolt', 'sceptre', 'eagle', 'toga'] }
};

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, lathe robes, tube tails; no boxes anywhere — the scutum
// and gate doors are curved/lathe forms, not slabs). THREE is passed in.
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) return null;
  var anim = [], parts = {};
  var root = new THREE.Group(); root.name = 'myth-' + id;
  function mat(color, o) {
    o = o || {};
    return new THREE.MeshStandardMaterial({ color: color,
      roughness: o.rough != null ? o.rough : 0.75,
      metalness: o.metal != null ? o.metal : 0.05,
      emissive: o.emissive || 0x000000, emissiveIntensity: o.ei || 0,
      transparent: o.opacity != null, opacity: o.opacity != null ? o.opacity : 1,
      side: o.double ? THREE.DoubleSide : THREE.FrontSide });
  }
  function mesh(parent, geo, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.scale.set(sx == null ? 1 : sx, sy == null ? 1 : sy, sz == null ? 1 : sz);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    parent.add(m); return m;
  }
  function ell(p, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    return mesh(p, new THREE.SphereGeometry(0.5, 20, 14), material, x, y, z, sx, sy, sz, rx, ry, rz);
  }
  function grp(p, x, y, z, rx, ry, rz) {
    var g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0);
    g.rotation.set(rx || 0, ry || 0, rz || 0); p.add(g); return g;
  }
  function seg(p, ax, ay, az, bx, by, bz, r, material) { // tapered limb a->b
    var a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz);
    var d = b.clone().sub(a), len = d.length();
    var m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.78, r, len, 10), material);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    p.add(m); return m;
  }
  function tube(p, pts, r, material) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]);
    }));
    var m = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r, 8), material);
    p.add(m); return m;
  }
  function lathe(p, profile, material, x, y, z, s) {
    var pts = profile.map(function (q) { return new THREE.Vector2(q[0], q[1]); });
    return mesh(p, new THREE.LatheGeometry(pts, 24), material, x, y, z, s || 1, s || 1, s || 1);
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
    var geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var a = i * 2.39996, r = spread * (0.35 + 0.65 * ((i * 37) % 10) / 10);
      pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = y0 + ((i * 53) % 10) / 10 * height;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var pts = new THREE.Points(geo, new THREE.PointsMaterial({
      color: color, size: size, transparent: true, opacity: 0.85, depthWrite: false }));
    p.add(pts);
    anim.push(function (t) { pts.rotation.y = t * 0.5; pts.position.y = Math.sin(t * 1.6) * 0.06; });
    return pts;
  }
  function has(a) { return (spec.accessories || []).indexOf(a) >= 0; }
  var skinM = mat(spec.skin || 0xd8a878, { rough: 0.65 });
  var garmM = mat(spec.garment || 0x8e2f26, { rough: 0.9 });
  var hairM = mat(spec.hair || 0x3a2a1e, { rough: 0.95 });
  var ironM = mat(0x8a9098, { rough: 0.45, metal: 0.75 });
  var bronzeM = mat(0xa87c3c, { rough: 0.4, metal: 0.8 });
  var goldM = mat(0xd9a83f, { rough: 0.32, metal: 0.85 });
  var woodM = mat(0x6e4e2e, { rough: 0.9 });

  function featherWing(p, side, color, scale, lift) {
    var w = grp(p, side * 0.16, 0, -0.05);
    var m = mat(color, { rough: 0.8 });
    for (var i = 0; i < 5; i++) {
      var f = ell(w, m, side * (0.22 + i * 0.17) * scale, (lift + i * 0.13) * scale, -0.04 * i,
        0.52 * scale, 0.13 * scale, 0.06, 0, side * -0.25, side * (0.55 + i * 0.14));
      f.castShadow = false;
    }
    sway(w, 'z', 0.07, 1.7, side > 0 ? 0 : 0.6);
    return w;
  }
  function eagle(p, x, y, z, s, material) {
    var e = grp(p, x, y, z); parts.eagle = e;
    ell(e, material, 0, 0.34 * s, 0, 0.42 * s, 0.62 * s, 0.4 * s, 0.25); // body
    ell(e, material, 0, 0.72 * s, 0.10 * s, 0.3 * s, 0.32 * s, 0.3 * s); // head
    mesh(e, new THREE.ConeGeometry(0.07 * s, 0.22 * s, 10), mat(0x3a3630, { rough: 0.5 }),
      0, 0.68 * s, 0.30 * s, 1, 1, 1, 1.9); // hooked beak
    [-1, 1].forEach(function (sd) {
      var w = grp(e, sd * 0.14 * s, 0.48 * s, -0.05 * s);
      for (var i = 0; i < 4; i++)
        ell(w, material, sd * (0.24 + i * 0.2) * s, (0.12 + i * 0.17) * s, -0.03 * i * s,
          0.55 * s, 0.14 * s, 0.05, 0, sd * -0.2, sd * (0.7 + i * 0.16));
      sway(w, 'z', 0.06, 1.5, sd > 0 ? 0 : 0.5);
      seg(e, sd * 0.1 * s, 0.12 * s, 0.06 * s, sd * 0.13 * s, -0.05 * s, 0.1 * s, 0.045 * s, material); // leg
    });
    for (var tI = -2; tI <= 2; tI++) // fanned tail
      ell(e, material, tI * 0.09 * s, 0.02 * s, -0.22 * s, 0.12 * s, 0.42 * s, 0.04, 0.7, 0, tI * 0.16);
    bob(e, 0.02, 1.8);
    return e;
  }
  function thunderbolt(p, x, y, z, s) {
    var g = grp(p, x, y, z); parts.thunderbolt = g;
    var m = mat(0xffc84e, { rough: 0.3, metal: 0.6, emissive: 0xcc7a10, ei: 0.55 });
    tube(g, [[0, 0.34 * s, 0], [0.1 * s, 0.1 * s, 0], [-0.04 * s, 0.02 * s, 0],
             [0.08 * s, -0.2 * s, 0], [-0.02 * s, -0.38 * s, 0]], 0.045 * s, m);
    [-1, 1].forEach(function (sd) {
      tube(g, [[0, 0.16 * s, 0], [sd * 0.16 * s, 0.02 * s, 0], [sd * 0.2 * s, -0.14 * s, 0]], 0.03 * s, m);
    });
    particles(g, 14, 0xffd88a, 0.045, 0.3 * s, 0.6 * s, -0.3 * s);
    return g;
  }

  function humanoid() {
    var bulk = spec.bulk || 1, body = grp(root, 0, 0, 0); parts.body = body;
    var robe = has('stola') || has('toga') || spec.female;
    if (robe) { // lathe drapery to the feet (Vestal/Fortuna/Jupiter)
      lathe(body, [[0.02, 0], [0.42, 0.02], [0.36, 0.5], [0.27, 1.0], [0.30, 1.32], [0.20, 1.52], [0.05, 1.58]],
        garmM, 0, 0, 0, bulk);
      ell(body, garmM, 0, 1.38, 0.02, 0.62 * bulk, 0.5, 0.44 * bulk); // chest drape
      if (has('toga')) { // purple-bordered diagonal sash
        tube(body, [[-0.3, 1.55, 0.2], [-0.05, 1.25, 0.3], [0.28, 0.95, 0.22]], 0.09, mat(0x7a3a7a, { rough: 0.85 }));
        ell(body, skinM, 0.3 * bulk, 1.42, 0.08, 0.3, 0.42, 0.3); // bare shoulder/chest side
      }
    } else { // armoured torso + legs (legionary/Mars)
      [-1, 1].forEach(function (sd) {
        seg(body, sd * 0.16 * bulk, 0.92, 0, sd * 0.19 * bulk, 0.48, 0.02, 0.115 * bulk, skinM);
        seg(body, sd * 0.19 * bulk, 0.48, 0.02, sd * 0.2 * bulk, 0.06, 0.04, 0.095 * bulk, skinM);
        ell(body, mat(0x5e4630, { rough: 0.9 }), sd * 0.2 * bulk, 0.05, 0.13, 0.2, 0.09, 0.42); // caliga
        for (var pI = 0; pI < 4; pI++) // pteruges skirt straps
          ell(body, mat(0x7a5a38, { rough: 0.9 }), sd * (0.08 + pI * 0.09) * bulk, 0.82, 0.2 - pI * 0.05,
            0.1, 0.34, 0.04, 0.12, sd * pI * 0.2);
      });
      ell(body, garmM, 0, 1.02, 0, 0.66 * bulk, 0.42, 0.5 * bulk); // tunic skirt
      ell(body, has('cuirass') ? bronzeM : ironM, 0, 1.34, 0, 0.72 * bulk, 0.72, 0.54 * bulk); // torso armour
      if (has('segmentata')) for (var bI = 0; bI < 4; bI++) // horizontal iron bands
        mesh(body, new THREE.TorusGeometry(0.34 * bulk, 0.035, 8, 24), ironM,
          0, 1.14 + bI * 0.16, 0, 1, 1, 0.78, Math.PI / 2);
      if (has('cuirass')) ell(body, bronzeM, 0, 1.42, 0.27, 0.3, 0.3, 0.1); // gorgoneion boss
      if (has('balteus')) for (var sI = -2; sI <= 2; sI++) // studded apron straps
        ell(body, mat(0x6e4e2e, { rough: 0.9 }), sI * 0.1, 0.86, 0.27, 0.07, 0.4, 0.035, 0.1);
    }
    // arms (posed per accessory below via hand anchors)
    var hands = {};
    [-1, 1].forEach(function (sd) {
      var key = sd < 0 ? 'L' : 'R';
      var raised = (key === 'R' && (has('thunderbolt') || has('hasta') || has('pilum')));
      var ex = sd * 0.52 * bulk, ey = raised ? 1.52 : 1.12, ez = 0.14;
      var hx = sd * 0.58 * bulk, hy = raised ? 1.86 : 0.88, hz = 0.24;
      if (has('scutum') && key === 'L') { ex = -0.44; ey = 1.2; ez = 0.3; hx = -0.4; hy = 1.05; hz = 0.42; }
      if (has('cornucopia') && key === 'L') { ex = -0.48; ey = 1.18; ez = 0.24; hx = -0.42; hy = 1.3; hz = 0.36; }
      seg(body, sd * 0.34 * bulk, 1.52, 0, ex, ey, ez, 0.105 * bulk, robe ? garmM : skinM);
      seg(body, ex, ey, ez, hx, hy, hz, 0.085 * bulk, skinM);
      ell(body, skinM, hx, hy, hz, 0.15, 0.17, 0.15); // hand
      hands[key] = [hx, hy, hz];
    });
    parts.hands = hands;
    // head
    var head = grp(body, 0, 1.82, 0.02); parts.head = head;
    ell(head, skinM, 0, 0, 0, 0.4, 0.48, 0.42);
    ell(head, skinM, 0, -0.06, 0.2, 0.1, 0.16, 0.1); // nose
    [-1, 1].forEach(function (sd) {
      ell(head, mat(0x241c16, { rough: 0.4 }), sd * 0.09, 0.05, 0.19, 0.055, 0.07, 0.04); // eyes
      ell(head, skinM, sd * 0.21, 0, 0, 0.07, 0.13, 0.09); // ears
    });
    if (spec.female && !has('suffibulum')) { // Fortuna bun + fall of hair
      ell(head, hairM, 0, 0.16, -0.1, 0.44, 0.34, 0.4);
      ell(head, hairM, 0, 0.3, -0.2, 0.24, 0.24, 0.24);
      tube(body, [[0.18, 1.95, -0.16], [0.3, 1.55, -0.24], [0.26, 1.15, -0.2]], 0.07, hairM);
    }
    if (has('beard')) {
      ell(head, hairM, 0, -0.24, 0.1, 0.4, 0.42, 0.34);
      ell(head, hairM, 0, 0.14, -0.06, 0.46, 0.36, 0.44); // mane hair
    }
    if (has('oakCrown')) for (var oI = 0; oI < 9; oI++) {
      var oa = (oI / 8 - 0.5) * 2.4;
      ell(head, mat(0x5e7a42, { rough: 0.9 }), Math.sin(oa) * 0.24, 0.24 + Math.cos(oa) * 0.05, Math.cos(oa) * 0.16,
        0.13, 0.07, 0.05, 0, oa, oa * 0.6);
    }
    if (has('diadem')) mesh(head, new THREE.TorusGeometry(0.21, 0.03, 8, 24), goldM, 0, 0.2, 0, 1, 1, 1, Math.PI / 2.3);
    if (has('suffibulum')) { // white veil, purple border, infula ribbons
      ell(head, mat(0xf8f4e8, { rough: 0.95 }), 0, 0.1, -0.07, 0.5, 0.56, 0.48);
      ell(head, skinM, 0, -0.02, 0.12, 0.36, 0.44, 0.3); // face opening
      mesh(head, new THREE.TorusGeometry(0.23, 0.028, 8, 24), mat(0x5e2a5e, { rough: 0.85 }), 0, 0.22, 0, 1, 1, 1, Math.PI / 2.2);
      [-1, 1].forEach(function (sd) {
        tube(body, [[sd * 0.2, 1.98, 0.05], [sd * 0.34, 1.6, 0.12], [sd * 0.3, 1.25, 0.16]], 0.032,
          mat(sd < 0 ? 0xb03a2e : 0xf8f4e8, { rough: 0.9 })); // red/white infula ribbons
      });
    }
    if (has('galea') || has('plumedHelmet')) {
      ell(head, ironM, 0, 0.14, -0.03, 0.5, 0.42, 0.52); // bowl
      ell(head, ironM, 0, 0.02, -0.26, 0.52, 0.3, 0.24, 0.5); // neck guard
      [-1, 1].forEach(function (sd) { // cheek guards
        ell(head, ironM, sd * 0.22, -0.14, 0.1, 0.1, 0.34, 0.3, 0, sd * 0.3);
      });
      if (has('plumedHelmet')) for (var cI = 0; cI < 7; cI++) { // fore-aft crest (Mars only)
        var cz = -0.3 + cI * 0.1;
        ell(head, mat(0x9e2f26, { rough: 0.95 }), 0, 0.42 - Math.abs(cI - 3) * 0.03, cz, 0.07, 0.3, 0.16, (cI - 3) * 0.14);
      }
    }
    // accessories in hands / at feet
    if (has('scutum')) { // curved rectangular shield: cylinder segment, boss, wing motif
      var sh = grp(body, hands.L[0] - 0.05, 0.92, hands.L[2] + 0.1); parts.shield = sh;
      mesh(sh, new THREE.CylinderGeometry(0.85, 0.85, 1.5, 20, 1, true, -0.52, 1.04),
        mat(0x8e2f26, { rough: 0.8, double: true }), 0, 0, -0.62);
      ell(sh, ironM, 0, 0, 0.26, 0.24, 0.24, 0.14); // boss
      [-1, 1].forEach(function (sd) {
        ell(sh, goldM, sd * 0.3, 0.3, 0.18, 0.42, 0.13, 0.05, 0, sd * 0.35, sd * 0.5); // painted wing
        ell(sh, goldM, sd * 0.3, -0.32, 0.18, 0.42, 0.13, 0.05, 0, sd * 0.35, sd * -0.5);
      });
      sway(sh, 'y', 0.04, 1.3);
    }
    if (has('gladius')) {
      seg(body, 0.42 * bulk, 1.0, 0.1, 0.5 * bulk, 0.62, 0.16, 0.05, woodM); // scabbard, right hip
      ell(body, bronzeM, 0.42 * bulk, 1.04, 0.1, 0.14, 0.07, 0.14);
    }
    if (has('pilum')) {
      seg(body, hands.R[0], 0.05, hands.R[2], hands.R[0], 1.7, hands.R[2], 0.035, woodM);
      seg(body, hands.R[0], 1.7, hands.R[2], hands.R[0], 2.35, hands.R[2], 0.018, ironM); // long shank
      mesh(body, new THREE.ConeGeometry(0.04, 0.16, 8), ironM, hands.R[0], 2.42, hands.R[2]);
    }
    if (has('hasta')) {
      seg(body, hands.R[0], 0.02, hands.R[2], hands.R[0], 2.5, hands.R[2], 0.04, woodM);
      mesh(body, new THREE.ConeGeometry(0.06, 0.34, 10), ironM, hands.R[0], 2.66, hands.R[2]);
      for (var lI = 0; lI < 6; lI++) { // laurel garland below spearhead
        var la = lI / 6 * Math.PI * 2;
        ell(body, mat(0x5e7a42, { rough: 0.9 }), hands.R[0] + Math.cos(la) * 0.11, 2.38, hands.R[2] + Math.sin(la) * 0.11,
          0.13, 0.06, 0.05, 0, la, 0.5);
      }
    }
    if (has('roundShield')) {
      var rs = grp(body, hands.L[0] - 0.08, 1.05, hands.L[2] + 0.06); parts.shield = rs;
      ell(rs, bronzeM, 0, 0, 0, 0.95, 1.1, 0.16);
      ell(rs, goldM, 0, 0, 0.09, 0.3, 0.3, 0.12);
      sway(rs, 'y', 0.05, 1.2);
    }
    if (has('paludamentum')) { // red military cloak over left shoulder/back
      tube(body, [[-0.3, 1.62, -0.05], [-0.52, 1.15, -0.3], [-0.44, 0.55, -0.34]], 0.17, garmM);
      ell(body, goldM, -0.3, 1.6, 0.16, 0.14, 0.14, 0.08); // fibula
    }
    if (has('patera')) lathe(body, [[0.02, 0], [0.16, 0.02], [0.2, 0.07], [0.13, 0.1]], bronzeM,
      hands.R[0], hands.R[1], hands.R[2], 1);
    if (has('hearthFlame')) {
      var hg = grp(body, 0.55, 0, 0.55); parts.hearth = hg;
      lathe(hg, [[0.05, 0], [0.3, 0.06], [0.34, 0.3], [0.26, 0.42]], mat(0xb8a488, { rough: 0.9 }), 0, 0, 0, 1);
      var fl = ell(hg, mat(0xffa63c, { emissive: 0xdd6a08, ei: 1.2, rough: 0.4 }), 0, 0.62, 0, 0.3, 0.55, 0.3);
      ell(hg, mat(0xffd88a, { emissive: 0xffaa22, ei: 1.4 }), 0, 0.56, 0, 0.16, 0.34, 0.16);
      anim.push(function (t) { fl.scale.set(0.3 + Math.sin(t * 7) * 0.03, 0.55 + Math.sin(t * 9.3) * 0.07, 0.3); });
      particles(hg, 16, 0xffc878, 0.04, 0.3, 0.8, 0.5);
    }
    if (has('cornucopia')) {
      var co = grp(body, hands.L[0], hands.L[1] - 0.15, hands.L[2]); parts.cornucopia = co;
      tube(co, [[0, -0.5, -0.1], [-0.08, -0.1, 0.02], [-0.04, 0.3, 0.08]], 0.13, mat(0xa87c3c, { rough: 0.8 }));
      [[0xffb84e, -0.16, 0.42], [0xb03a2e, 0.1, 0.46], [0x7a9a4e, -0.02, 0.56], [0xe8d85e, 0.16, 0.34]]
        .forEach(function (f) { ell(co, mat(f[0], { rough: 0.7 }), f[1], f[2], 0.1, 0.2, 0.2, 0.2); });
      sway(co, 'z', 0.05, 1.4);
    }
    if (has('rudder')) {
      seg(body, hands.R[0], hands.R[1], hands.R[2], 0.72, 0.28, 0.42, 0.045, woodM);
      ell(body, woodM, 0.76, 0.3, 0.44, 0.1, 0.55, 0.3, 0, 0, 0.5); // rudder blade
    }
    if (has('globe')) ell(body, mat(0x4a74a8, { rough: 0.5 }), 0.72, 0.2, 0.42, 0.42, 0.42, 0.42);
    if (has('wheel')) {
      var wh = grp(body, -0.78, 0.55, -0.1); parts.wheel = wh;
      mesh(wh, new THREE.TorusGeometry(0.52, 0.055, 10, 32), bronzeM, 0, 0, 0);
      for (var wI = 0; wI < 4; wI++)
        seg(wh, Math.cos(wI * Math.PI / 2) * -0.5, Math.sin(wI * Math.PI / 2) * -0.5, 0,
          Math.cos(wI * Math.PI / 2) * 0.5, Math.sin(wI * Math.PI / 2) * 0.5, 0, 0.035, bronzeM);
      ell(wh, goldM, 0, 0, 0, 0.2, 0.2, 0.2);
      anim.push(function (t) { wh.rotation.z = Math.sin(t * 0.7) * 0.35; }); // turns, never settles
    }
    if (has('thunderbolt')) thunderbolt(body, hands.R[0], hands.R[1] + 0.12, hands.R[2], 1.15);
    if (has('sceptre')) {
      seg(body, hands.L[0], 0.04, hands.L[2], hands.L[0], 2.3, hands.L[2], 0.04, goldM);
      ell(body, goldM, hands.L[0], 2.42, hands.L[2], 0.18, 0.24, 0.18);
    }
    if (has('eagle')) eagle(body, 0.78, 0.12, 0.3, 1.05, mat(0x5e4630, { rough: 0.85 }));
    if (has('wolfCub')) { // small wolf silhouette at Mars' feet (symbol, not pet)
      var wf = grp(body, -0.85, 0, 0.35);
      ell(wf, mat(0x6e6258, { rough: 0.95 }), 0, 0.34, 0, 0.75, 0.42, 0.36);
      ell(wf, mat(0x6e6258, { rough: 0.95 }), 0.42, 0.52, 0, 0.34, 0.32, 0.3);
      mesh(wf, new THREE.ConeGeometry(0.11, 0.3, 8), mat(0x8a7d6c, { rough: 0.95 }), 0.66, 0.46, 0, 1, 1, 1, 0, 0, -1.4);
      [-0.24, 0.24].forEach(function (lx) { [-0.1, 0.1].forEach(function (lz) {
        seg(wf, lx, 0.3, lz, lx, 0.02, lz, 0.055, mat(0x6e6258, { rough: 0.95 })); }); });
      tube(wf, [[-0.38, 0.44, 0], [-0.62, 0.3, 0.05], [-0.7, 0.12, 0.08]], 0.06, mat(0x5e5348, { rough: 0.95 }));
    }
    if (has('woodpecker')) {
      var wp = grp(body, 0.92, 1.5, -0.35); parts.woodpecker = wp;
      seg(body, 0.92, 0, -0.4, 0.9, 1.7, -0.38, 0.07, woodM); // post/branch
      ell(wp, mat(0x3a6e3e, { rough: 0.85 }), 0, 0, 0, 0.2, 0.34, 0.2, 0.4);
      ell(wp, mat(0xb03a2e, { rough: 0.85 }), 0, 0.24, 0.08, 0.18, 0.18, 0.18); // red cap
      mesh(wp, new THREE.ConeGeometry(0.04, 0.2, 8), mat(0x2e2a26, {}), 0, 0.2, 0.24, 1, 1, 1, 1.5);
      anim.push(function (t) { wp.rotation.x = Math.max(0, Math.sin(t * 5)) * 0.22; }); // tapping
    }
    if (has('wheat')) for (var gI = 0; gI < 5; gI++) {
      var gx = 0.55 + gI * 0.11;
      seg(body, gx, 0, -0.42, gx + (gI - 2) * 0.05, 0.62, -0.44, 0.02, mat(0xc8a85e, { rough: 0.9 }));
      ell(body, mat(0xe0bc6e, { rough: 0.9 }), gx + (gI - 2) * 0.05, 0.72, -0.44, 0.09, 0.26, 0.09, 0, 0, (gI - 2) * 0.12);
    }
    sway(body, 'y', 0.05, 0.9);
    bob(body, 0.015, 1.6);
    return 2.25;
  }

  function quadruped() { // Lupa Capitolina
    var body = grp(root, 0, 0, 0); parts.body = body;
    var furM = mat(spec.fur, { rough: 0.95 }), bellyM = mat(spec.belly, { rough: 0.95 });
    if (has('plinth')) lathe(body, [[0.02, 0], [0.95, 0.02], [0.9, 0.16], [0.78, 0.22]],
      mat(0xb8a488, { rough: 0.9 }), 0, 0, 0, 1);
    var wolf = grp(body, 0, 0.22, 0); parts.wolf = wolf;
    ell(wolf, furM, 0, 0.72, 0, 1.45, 0.72, 0.62); // lean torso
    ell(wolf, bellyM, 0, 0.58, 0, 1.2, 0.5, 0.52);
    for (var rI = 0; rI < 3; rI++) // rib hints on flank
      mesh(wolf, new THREE.TorusGeometry(0.34, 0.018, 6, 20), bellyM,
        -0.15 + rI * 0.22, 0.72, 0, 1, 1, 0.92, 0, Math.PI / 2);
    [[-0.52, 0.2], [-0.52, -0.2], [0.55, 0.2], [0.55, -0.2]].forEach(function (lp) {
      seg(wolf, lp[0], 0.62, lp[1], lp[0] * 1.04, 0.28, lp[1], 0.095, furM);
      seg(wolf, lp[0] * 1.04, 0.28, lp[1], lp[0] * 1.06, 0.03, lp[1], 0.07, furM);
      ell(wolf, furM, lp[0] * 1.06 + 0.06, 0.04, lp[1], 0.24, 0.09, 0.16); // paw
    });
    var head = grp(wolf, 0.82, 1.02, 0.08); head.rotation.y = 0.55; parts.head = head; // turned to viewer
    ell(head, furM, 0, 0, 0, 0.46, 0.44, 0.42);
    mesh(head, new THREE.ConeGeometry(0.15, 0.42, 10), bellyM, 0.3, -0.08, 0, 1, 1, 1, 0, 0, -1.45); // muzzle
    ell(head, mat(0x241c16, { rough: 0.5 }), 0.5, -0.05, 0, 0.11, 0.1, 0.12); // nose
    [-1, 1].forEach(function (sd) {
      ell(head, mat(0xd8a83c, { rough: 0.35, emissive: 0x553a08, ei: 0.4 }), 0.16, 0.1, sd * 0.15, 0.07, 0.08, 0.06);
      mesh(head, new THREE.ConeGeometry(0.09, 0.26, 8), furM, -0.08, 0.3, sd * 0.15, 1, 1, 1, sd * 0.25, 0, -0.15); // ears
    });
    tube(wolf, [[-0.72, 0.85, 0], [-1.0, 0.62, 0.06], [-1.08, 0.32, 0.1]], 0.085, furM); // tail
    if (has('laurel')) for (var lI = 0; lI < 7; lI++) {
      var la = lI / 7 * Math.PI;
      ell(body, mat(0x5e7a42, { rough: 0.9 }), 0.75 + Math.cos(la) * 0.3, 0.26, 0.55 + Math.sin(la) * 0.14,
        0.16, 0.06, 0.08, 0, la, 0.4);
    }
    anim.push(function (t) { head.rotation.y = 0.55 + Math.sin(t * 0.8) * 0.14; });
    bob(wolf, 0.012, 2.0);
    return 1.55;
  }

  function spellGate() { // Gerbang Janus
    var body = grp(root, 0, 0, 0); parts.body = body;
    var stoneM = mat(spec.stone, { rough: 0.9 }), bronzeM2 = mat(spec.bronze, { rough: 0.45, metal: 0.7 });
    [-1, 1].forEach(function (sd) { // door posts + capitals
      seg(body, sd * 0.72, 0, 0, sd * 0.72, 1.85, 0, 0.17, stoneM);
      ell(body, stoneM, sd * 0.72, 1.92, 0, 0.5, 0.2, 0.5);
      ell(body, stoneM, sd * 0.72, 0.1, 0, 0.52, 0.24, 0.52);
    });
    tube(body, [[-0.85, 2.0, 0], [-0.4, 2.28, 0], [0, 2.36, 0], [0.4, 2.28, 0], [0.85, 2.0, 0]], 0.14, stoneM); // arch
    // two-faced herm on keystone: ONE head, faces opposite (+Z / -Z)
    var herm = grp(body, 0, 2.42, 0); parts.herm = herm;
    ell(herm, bronzeM2, 0, 0, 0, 0.34, 0.42, 0.4);
    [1, -1].forEach(function (fz) {
      ell(herm, bronzeM2, 0, -0.04, fz * 0.17, 0.26, 0.34, 0.16); // face
      ell(herm, mat(0x4a3a26, { rough: 0.9 }), 0, -0.24, fz * 0.16, 0.28, 0.26, 0.14); // beard
      ell(herm, bronzeM2, 0, -0.02, fz * 0.28, 0.08, 0.14, 0.08); // nose
    });
    anim.push(function (t) { herm.rotation.y = Math.sin(t * 0.6) * 0.3; });
    // bronze door leaves opening opposite ways
    [-1, 1].forEach(function (sd) {
      var hinge = grp(body, sd * 0.62, 0, 0); parts[sd < 0 ? 'doorL' : 'doorR'] = hinge;
      var leaf = ell(hinge, bronzeM2, -sd * 0.3, 0.95, 0, 0.62, 1.85, 0.09);
      leaf.scale.x = 0.62;
      for (var sI = 0; sI < 4; sI++) // door studs
        ell(hinge, goldM, -sd * (0.14 + (sI % 2) * 0.3), 0.45 + Math.floor(sI / 2) * 1.0, 0.07, 0.09, 0.09, 0.06);
      hinge.rotation.y = sd * 0.85;
      anim.push(function (t) { hinge.rotation.y = sd * (0.85 + Math.sin(t * 0.9) * 0.16); });
    });
    // dawn / dusk light split through threshold
    ell(body, mat(spec.dawn, { emissive: 0xcc7a10, ei: 0.7, opacity: 0.5, rough: 0.4 }), -0.3, 1.0, -0.35, 0.7, 1.9, 0.25);
    ell(body, mat(spec.dusk, { emissive: 0x2a4a88, ei: 0.6, opacity: 0.5, rough: 0.4 }), 0.3, 1.0, -0.35, 0.7, 1.9, 0.25);
    // key + staff crossed at threshold
    var key = grp(body, -0.42, 0.42, 0.55); key.rotation.z = 0.7; parts.key = key;
    mesh(key, new THREE.TorusGeometry(0.14, 0.04, 8, 20), goldM, 0, 0.3, 0);
    seg(key, 0, 0.18, 0, 0, -0.34, 0, 0.04, goldM);
    seg(key, 0, -0.2, 0, 0.16, -0.2, 0, 0.035, goldM);
    seg(key, 0, -0.34, 0, 0.13, -0.34, 0, 0.035, goldM);
    seg(body, 0.48, 0.02, 0.5, 0.3, 1.5, 0.42, 0.04, woodM); // staff
    ell(body, bronzeM2, 0.3, 1.56, 0.42, 0.14, 0.18, 0.14);
    particles(body, 26, 0xffd8a0, 0.05, 0.85, 1.9, 0.15);
    bob(body, 0.02, 1.1);
    return 2.7;
  }

  function artefactAquila() {
    var body = grp(root, 0, 0, 0); parts.body = body;
    lathe(body, [[0.02, 0], [0.55, 0.03], [0.48, 0.2], [0.3, 0.34]], mat(0xb8a488, { rough: 0.9 }), 0, 0, 0, 1); // shrine base
    seg(body, 0, 0.25, 0, 0, 1.55, 0, 0.05, mat(spec.bronze, { rough: 0.5, metal: 0.7 })); // plain pole, no discs
    for (var lI = 0; lI < 10; lI++) { // laurel wreath below eagle
      var la = lI / 10 * Math.PI * 2;
      ell(body, mat(spec.laurel, { rough: 0.9 }), Math.cos(la) * 0.3, 1.42 + Math.sin(la) * 0.3, 0.02,
        0.17, 0.07, 0.06, 0, 0, la + 0.6);
    }
    var e = eagle(body, 0, 1.62, 0, 1.25, mat(spec.gold, { rough: 0.3, metal: 0.85 }));
    thunderbolt(e, 0, -0.02, 0.22, 0.8); // in talons
    [-1, 1].forEach(function (sd) { // braziers
      lathe(body, [[0.03, 0], [0.2, 0.05], [0.23, 0.3]], bronzeM, sd * 0.72, 0, 0.35, 1);
      var fl = ell(body, mat(0xffa63c, { emissive: 0xdd6a08, ei: 1.1 }), sd * 0.72, 0.44, 0.35, 0.2, 0.36, 0.2);
      anim.push(function (t) { fl.scale.y = 0.36 + Math.sin(t * 8 + sd) * 0.05; });
    });
    particles(body, 22, 0xffd88a, 0.045, 0.8, 1.8, 0.3);
    sway(body, 'y', 0.06, 0.7);
    return 2.75;
  }

  var height;
  switch (spec.archetype) {
    case 'humanoid': height = humanoid(); break;
    case 'quadruped': height = quadruped(); break;
    case 'spell-janus-gate': height = spellGate(); break;
    case 'artefact-aquila': height = artefactAquila(); break;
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
  FACTION: FACTION, FACTIONS: FACTION, VOICES: VOICES, CARDS: CARDS, byId: byId,
  FUSIONS: FUSIONS, ARENA: ARENA, ARENAS: ARENA, ARENA_LIST: ARENA_LIST,
  ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
  buildModel: buildModel, registerModels: registerModels,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate
};
});
