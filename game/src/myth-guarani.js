// Aether Duel — expansion mythology: Guarani (8 cards).
// Plain script like data.js/arenas.js/models.js and the other myth-*.js
// modules: attaches window.AD.MYTH_GUARANI in the browser, module.exports
// under Node. Coordinator integration (this file modifies nothing else):
//   CARDS    -> append to catalogue (fields match game/src/cards.js:
//               id/slug,name,epithet,faction,rarity,type,cost,atk,hp,
//               effect,effectValue,fx,keywords,model,flavour,art,cardArt,
//               artFocus,legendaryArrival). Art paths are the standard
//               assets/art/<slug>.jpg + assets/cards/<slug>.jpg; the art
//               itself is NOT in this deliverable — ART_SPECS is the brief.
//   FACTIONS -> merge into data.js FACTIONS (hero power included).
//   VOICES   -> merge into audio.js VOICES map ({f,t} shape; lowercase slug
//               for legendaries + faction name, as in audio.js).
//   ARENAS   -> palette fields use the exact field names of arenas.js
//               ARENAS entries, plus props/pillars notes for the builder.
//   FUSIONS  -> extra recipes into the existing fusion pool (no new fusion
//               cards, so no extra art/rarity slots); same shape as
//               cards.js FUSIONS {id,recipe,minCombinedCost,energyCost}.
//   buildModel(slug, THREE) -> living procedural 3D model matching the art
//               brief, models.js contract: THREE.Group base at y=0, faces
//               +Z, userData.idle(t), userData.parts, userData.meta.
//               Or registerModels(registry) to add slug->builder entries.
//
// Roster: Common 2 / Rare 2 / Epic 2 / Legendary 2 = 6 Units + 1 Spell +
// 1 Artefact. Balance: value = atk + hp*0.8 + effectValue;
// budget = cost*2.1 + 0.6; every ratio 0.90-1.10 (validate() recomputes).
//
// RESEARCH FIRST (Gun's rule) — canonical forms, see docs/myth-guarani.md
// for sources and limits. The three traps this module deliberately avoids:
//   1. Tupã is NOT a Guarani Zeus. In Mbyá/Apapocuva tradition he is the
//      thunder/rain power of the west (canoe-shaped bench rolling across
//      the sky, resin lip ornament flashing as lightning); the Paraguayan
//      popular telling makes him creator with the moon goddess Arasy.
//      Jesuit missionaries adopted "Tupã" as the word for the Christian
//      God — that layer is named in the docs, not silently canonised.
//      No toga, no beard, no hand-held lightning bolt.
//   2. Jasy (the moon; Tupi Jaci) is NOT Jasy Jatere ("little piece of
//      the moon", fourth of the seven sons of Tau and Kerana, golden-
//      haired siesta figure with a staff, protector of yerba mate).
//      Both appear, as different cards, and are never merged.
//   3. Kurupi's canonical trait is sexual/fertility lore that is explicit
//      and predatory in the sources. This card depicts the forest-
//      fertility guardian only: small hairy figure, a coiled VINE belt
//      (never anatomy), backwards-facing feet variant, leaf canopy.
//      No sexual content, no abduction flavour, no caricature.
// Guarani tradition is living (Mbyá, Paĩ Tavyterã, Ava Guarani and the
// wider Paraguayan folk tradition); depictions stay dignified, no sacred
// ritual objects/text are used as props, and the mbaraka (prayer rattle)
// is deliberately NOT the artefact.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_GUARANI = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Guarani: { name: 'Guarani', god: 'Tupã', color: '#3f9e5f',
    hero: { name: 'Hujan dari Barat', cost: 2,
      desc: 'Guntur Tupã: 1 damage ke unit musuh terlemah di satu jalur + sembuhkan kristalmu terlemah 1. Tanpa unit musuh: tarik 1 kartu.' } }
};
// Hero-power benchmark: Zeus 3 dmg to one unit / Poseidon 1 dmg densest
// lane + heal 2 / Hades token (data.js). Hujan dari Barat trades Zeus's
// burst for a point of crystal heal — comparable swing, never strictly
// better; the empty-board draw fallback mirrors the other myth modules.

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) + timbre note.
var VOICES = {
  'tupa':        { f: 92,  t: 'sawtooth', timbre: 'low rolling thunder, rain hiss under the voice' },
  'arasy-jasy':  { f: 220, t: 'sine',     timbre: 'calm moon alto, soft night-bird overtone' },
  'kurupi':      { f: 131, t: 'triangle', timbre: 'small forest tenor, leaf-rustle edge' },
  'ao-ao':       { f: 73,  t: 'sawtooth', timbre: 'pack howl, repeated ao-ao call, no words' },
  'pombero':     { f: 587, t: 'sine',     timbre: 'low bird-like whistle that moves side to side' },
  'jasy-jatere': { f: 330, t: 'sine',     timbre: 'bright small voice, midday heat shimmer' },
  Guarani:       { f: 165, t: 'triangle', timbre: 'warm forest, unhurried' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: reuses existing engine keys where behaviour matches (moveOnce,
// freeze1, huntWeak); new keys (artKaa, kurupiVine, spellYvy, tupaStorm,
// arasyMoon) are flagged in docs/myth-guarani.md with the nearest existing
// fx as interim mapping.
var RAW = [
  ['pombero','Pombero','Penjaga Burung & Malam','Guarani','Common','Unit',2,2,3,0.6,
    'Siulan malam: pindah jalur sekali','moveOnce',['move'],'pombero',0.40,
    'Siulannya di kiri. Ia sendiri sudah di kanan.'],
  ['jasy-jatere','Jasy Jatere','Sepotong Kecil Bulan','Guarani','Common','Unit',2,1,3,1.6,
    'Siesta: tidurkan 1 unit musuh 1 ronde','freeze1',['freeze'],'jasy-jatere',0.38,
    'Tengah hari adalah wilayahnya. Tidurlah, atau dengarkan tongkatnya.'],
  ['ao-ao','Ao Ao','Penguasa Bukit','Guarani','Rare','Unit',4,5,4,0.8,
    'Buru tanpa henti: serang unit terlemah','huntWeak',['hunt'],'ao-ao',0.44,
    'Kalau dengar ao, ao dari bukit — cari pohon pindó. Cepat.'],
  ['kaa-yerba-mate',"Ka'a Yerba Mate",'Daun yang Dibagi Bersama','Guarani','Rare','Artefact',3,0,0,6.9,
    'Unit Guarani +1 HP, sembuh 1 tiap giliran','artKaa',['buff','heal'],'artefact-kaa',0.50,
    'Daun ini tidak diminum sendiri. Itu seluruh rahasianya.'],
  ['kurupi','Kurupi','Penjaga Kesuburan Hutan','Guarani','Epic','Unit',5,4,6,1.8,
    'Sulur hutan: kunci 1 unit, sembuhkan kristal 2','kurupiVine',['root','heal'],'kurupi',0.40,
    'Jejaknya terbalik. Hutan memang tidak ingin kau mengikutinya.'],
  ['yvy-mara-ey',"Yvy Marã E'ỹ",'Tanah Tanpa Kejahatan','Guarani','Epic','Spell',5,0,0,10.6,
    'Sembuhkan kristal 4, unitmu perisai 1 ronde','spellYvy',['heal','shield'],'spell-yvy',0.48,
    'Bukan hadiah setelah mati. Jalan yang ditempuh selagi hidup.'],
  ['arasy-jasy','Arasy','Jasy, Ibu Bulan','Guarani','Legendary','Unit',7,4,7,5.0,
    'Cahaya bulan: bekukan satu jalur, sembuhkan kristal 3','arasyMoon',['freeze','heal'],'arasy-moon',0.36,
    'Ia turun bersama Tupã, dan bulan mengingat jalannya.'],
  ['tupa','Tupã','Guntur dari Barat','Guarani','Legendary','Unit',8,6,7,4.4,
    'Guntur: 3 damage ke satu jalur, hujan sembuhkan kristal 2','tupaStorm',['poison','heal'],'tupa-thunder',0.36,
    'Bangkunya bergulir di langit. Kilat adalah perhiasan bibirnya.']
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

// Fusion recipes into the existing fusion pool (invented combinations,
// labelled as such; no new fusion card/art). Ingredients cross mythologies.
var FUSIONS = [
  { id: 'griffin-badai', recipe: ['jasy-jatere', 'pegasus'], minCombinedCost: 4, energyCost: 1,
    note: 'Guarani x Olympus: golden siesta child + winged horse (invented recipe)' },
  { id: 'hydra-api', recipe: ['ao-ao', 'cerberus'], minCombinedCost: 7, energyCost: 1,
    note: 'Guarani x Underworld: hill pack-beast + gate hound (invented recipe)' }
];

// Arena theme spec. Palette fields match arenas.js ARENAS entries exactly
// (sky/fog/hemi/sun/fill/stone/marble/rock/trim/trimEmissive/rune/heart/
// heartEmissive/flame/flameLight/clouds/cloudOpacity/ambient/pillarH/
// lintel); props/pillars say what to build on the existing rim/plinth
// system (pillars on the rim following the lanes, plinths sunk into the
// floor, never in a lane or in front of a crystal — arenas.js seating).
var ARENAS = {
  aregua: {
    id: 'aregua', name: 'Bukit Areguá & Hutan Pindó',
    unlock: 'Menang melawan kubu Guarani',
    sky: { low: [0.20, 0.28, 0.22], mid: [0.55, 0.68, 0.52], top: [0.92, 0.90, 0.70],
           sunDir: [-0.62, 0.30, -0.72], sunCol: [1.0, 0.92, 0.70] },
    fog: { color: 0x51684e, near: 40, far: 128 },
    hemi: [0xe8f0d0, 0x2c3a26, 1.05],
    sun: [0xfff0c0, 3.0, -26, 20, -24], fill: [0xa8d8b8, 0.5],
    stone: { h: 18, s: 32, l: 40 }, marble: '#5e4a3a', rock: { h: 16, s: 28, l: 30 },
    trim: 0x3f9e5f, trimEmissive: 0x0e3a1e, rune: '170,255,190',
    heart: 0x7fe8a8, heartEmissive: 0x2a9e5f, flame: 0xffb45e, flameLight: 0xffc078,
    clouds: 0xf0f4e0, cloudOpacity: 0.5, ambient: 'wisps', pillarH: 1.05, lintel: true,
    props: ['pindó palm silhouettes on rim rocks (feathery fronds, ringed trunks)',
            'red-earth hill + Paraná river mist band beyond opponent crystals',
            'yerba mate shrubs at floor edge (glossy oval leaves, red berries)',
            'dawn light path across the floor toward the far rim (Yvy Marã E\'ỹ motif, cosmetic only)',
            'fireflies / drifting seeds as ambient particles'],
    pillars: 'red sandstone pillars on two-step plinths, palm-frond capital band (abstract leaf shapes, no copied sacred carving), warm brazier flames; lintel pair frames the dawn hill'
  }
};
var ARENA_LIST = [{ id: 'aregua', name: ARENAS.aregua.name, unlock: ARENAS.aregua.unlock }];

// ---- research sheet (Gun's rule): canonical form per card. Full sources,
// variants and respectful limits in docs/myth-guarani.md.
var RESEARCH = {
  'pombero': { form: 'Paraguayan/Guarani folk spirit, guardian of birds and animals, night trickster; post-conquest folk figure, not an ancient god',
    head: 'small stocky man, coarse dark hair; wide-brimmed straw hat in many tellings',
    body: 'short stocky humanoid, hairy hands and feet (silent steps); tall gaunt variant exists',
    limbs: 'human arms/legs, oversized hairy hands and feet',
    clothing: 'ragged plain clothes, shoulder sack; straw hat',
    weapons: 'none; whistle that mimics night birds and seems to move',
    symbols: 'straw hat, sack, honey pot and tobacco left as offerings (shown, never consumed on card)',
    colours: 'earth brown, straw gold, night green',
    variants: 'Karai Pyhare (man of the night), Pyrague (hairy feet); tall-thin Corrientes form with cane',
    limits: 'living folklore; mischievous guardian, never a horror goblin or ethnic caricature',
    mustNotChange: 'small + hairy hands/feet + straw hat + sack; whistle motif' },
  'jasy-jatere': { form: 'Fourth of the seven sons of Tau and Kerana; only one not monstrous; lord of the siesta, protector of yerba mate and hidden treasure; name = little piece of the moon',
    head: 'small fair figure with long golden hair (blue eyes in many tellings)',
    body: 'small human-like child-sized figure — depicted as a small spirit, not a real child',
    limbs: 'human arms/legs; carries a golden staff/cane that brings sleep/trance',
    clothing: 'simple light tunic (artistic; sources stress hair and staff, not costume)',
    weapons: 'golden staff of sleep',
    symbols: 'midday sun, yerba mate leaves, crescent glint (moon-piece name)',
    colours: 'gold, pale cream, mate green, midday blue',
    variants: 'Yasy Yateré spelling; whistle that lures — the child-luring side is NOT depicted or flavoured',
    limits: 'no children in art, no luring scene; siesta/yerba-mate guardian reading only',
    mustNotChange: 'small + golden hair + golden staff + yerba mate; distinct from Arasy/Jasy the moon' },
  'ao-ao': { form: 'Sixth of the seven sons; lord of hills and mountains; relentless pack hunter whose cry gives the name',
    head: 'boar-like head with massive fangs and short ears (wolf-faced sheep variant)',
    body: 'large sheep-like body with thick fleece, or carnivorous peccary body — card blends fleece body + boar head as many retellings do',
    limbs: 'four legs, powerful digging claws, fast hooves',
    clothing: 'none', weapons: 'fangs and claws; digs out tree roots',
    symbols: 'pindó palm (the one tree it cannot uproot — the escape), hills, pack silhouettes',
    colours: 'dirty cream fleece, dark boar grey-brown, hill green',
    variants: 'sheep vs peccary vs boar readings; fertility association via many offspring',
    limits: 'man-eating lore stated in flavour as warning only; no gore, no victim in art',
    mustNotChange: 'fleece body + boar head + fangs/claws + pindó palm in scene' },
  'kaa-yerba-mate': { form: "Ka'a, yerba mate (Ilex paraguariensis), plant protected by Jasy Jatere; communal drink (mate/tereré) central to Paraguayan/Guarani life",
    head: 'none (artefact)',
    body: 'glossy oval serrated leaves on stems with red berries, beside a cuia gourd with bombilla straw',
    limbs: 'none', clothing: 'none', weapons: 'none',
    symbols: 'shared gourd passed hand to hand; steam',
    colours: 'mate green, berry red, gourd tan',
    variants: 'hot mate vs cold tereré; artefact shows the plant + gourd, not a brand',
    limits: 'everyday cultural plant, not a sacred ritual object; no mbaraka, no prayer-house items',
    mustNotChange: 'yerba mate leaves/berries + cuia + bombilla; sharing motif' },
  'kurupi': { form: 'Fifth of the seven sons; fertility/sexuality spirit of the deep forest in the sources',
    head: 'small dark-skinned figure, rough hairy body in tellings',
    body: 'small hairy forest guardian; canonical explicit trait is replaced by a coiled vine belt (see limits)',
    limbs: 'human arms/legs; feet facing backwards in some tellings (kept, as it is the forest-misdirection trait)',
    clothing: 'leaf canopy / woven fibre skirt (artistic modesty, forest materials)',
    weapons: 'none; forest growth and misdirection',
    symbols: 'coiled vine, new shoots, backwards footprints in red earth',
    colours: 'deep forest green, bark brown, red earth',
    variants: 'Curupira (Brazilian Tupi) is a related but distinct figure with red hair — not merged',
    limits: 'STRICT: no anatomy, no sexual content, no abduction/pregnancy lore in art, flavour or effect; fertility = forest growth only',
    mustNotChange: 'small + hairy + vine belt + backwards feet + forest; never explicit' },
  'yvy-mara-ey': { form: "Yvy marã e'ỹ, the Land Without Evil: a real earthly destination sought by living Guarani communities, reached by walking/dancing migration, free of hunger, sickness and death",
    head: 'none (place spell)',
    body: 'dawn path through forest toward a lit hill and river, empty of people',
    limbs: 'none', clothing: 'none', weapons: 'none',
    symbols: 'dawn light, path, pindó palms, river',
    colours: 'dawn gold, forest green, mist cream',
    variants: 'placed across the sea to the east or at the centre of the world (Yvy Mbyté) by telling',
    limits: 'living religious hope; no prophet, no ritual dance, no people depicted; landscape only',
    mustNotChange: 'empty dawn path through forest to lit hill; no figures' },
  'arasy-jasy': { form: 'Arasy, moon goddess and co-creator with Tupã in the Paraguayan telling (descended to the hill at Areguá; cursed the seven sons); Jasy = the moon',
    head: 'dignified woman, long dark hair, crescent moon behind her (halo-like, not a crown)',
    body: 'tall female figure in flowing pale robe',
    limbs: 'human arms, one raised toward the moon',
    clothing: 'pale silver-cream robe with woven band (plain, no copied sacred pattern)',
    weapons: 'none; moonlight and the curse/protection of women',
    symbols: 'full/crescent moon, stars placed in the sky, hill of Areguá below',
    colours: 'moon silver, night blue, pale gold',
    variants: 'Tupi Jaci (moon goddess, different regional lore) and Abaangui (moon-maker) are distinct — not merged; mother of the heavens in some tellings',
    limits: 'dignified co-creator, never pin-up; distinct from Jasy Jatere the siesta child',
    mustNotChange: 'woman + moon + stars + hill; silver/night palette' },
  'tupa': { form: 'Thunder/rain power of the west in Mbyá and Apapocuva tradition; creator with Arasy in the Paraguayan popular telling; name later adopted by Jesuits for the Christian God',
    head: 'adult man, wavy dark hair; yellow tree-resin lip ornament that flashes as lightning (Apapocuva telling via Nimuendajú)',
    body: 'strong adult figure seated/standing on a dugout-canoe-shaped bench that rolls across the sky (thunder = its rumble)',
    limbs: 'human arms; helpers at the bench rim in the telling (shown as storm light, not extra figures)',
    clothing: 'plain woven garment, no toga, no armour, no crown',
    weapons: 'none in hand; thunder, rain and the flashing lip ornament',
    symbols: 'canoe-bench, rain from the west, lightning flash, storm clouds',
    colours: 'storm slate, rain silver, resin amber, deep green below',
    variants: 'Ñamandu is the Mbyá supreme creator above Tupã — Tupã is not labelled supreme/almighty on card; sun-residence in some popular tellings',
    limits: 'living tradition; no Christian iconography, no Zeus likeness, no hand-held bolt',
    mustNotChange: 'canoe-bench + rain/thunder + amber lip ornament flash; never Zeus' }
};

// ---- 2D art briefs (flat hand card, painterly, anti-AI-slop rules of the
// blueprint: one subject, correct anatomy, one light source, restrained
// glow, no baked text — UI typesets name/numbers). artFocus.y in RAW.
var ART_SPECS = {
  'pombero': 'Night forest edge, small stocky hairy figure in wide straw hat with shoulder sack, one oversized hairy hand raised mid-whistle, honey pot on a stump beside him, birds settling in branches above; moonlight from upper left, deep green/brown, subject centre-left, hat brim fully in frame.',
  'jasy-jatere': 'Midday clearing, small golden-haired spirit figure holding a golden staff upright, yerba mate shrub with red berries at his side, heat-bright blue sky, long siesta shadows; no other figures, no children; gold/green palette, staff tip in frame.',
  'ao-ao': 'Hill slope at dusk, fleece-bodied boar-headed beast with fangs and digging claws mid-charge toward viewer-left, pindó palm standing untouched at frame edge, two pack silhouettes far behind; no victim, no gore; cream fleece against dark hill green.',
  'kaa-yerba-mate': 'Still life: yerba mate stems with glossy oval leaves and red berries arranged around a cuia gourd with metal bombilla, gentle steam curl, woven mat beneath, soft window light; no hands, no text, no branding.',
  'kurupi': 'Deep forest, small hairy guardian figure with coiled vine belt and leaf canopy, backwards footprints in red earth leading away, new green shoots sprouting around his feet; modest woven fibre skirt, dignified not comic; emerald/bark palette, feet and footprints readable.',
  'yvy-mara-ey': 'Empty dawn landscape: path through misty forest with pindó palms toward a sunlit hill and river bend, birds rising; no people, no buildings; gold/green/cream, path leading from bottom centre to the hill.',
  'arasy-jasy': 'Night hilltop, dignified woman in pale silver robe with long dark hair, full moon directly behind her head, stars being set in the sky, Areguá hill and forest far below; silver/night-blue palette, moon disc fully in frame.',
  'tupa': 'Storm sky over forest, adult man with wavy dark hair seated on a dugout-canoe-shaped bench rolling across dark clouds, rain falling from the west, small amber lip ornament flashing like lightning, no weapon in hand; slate/silver/amber palette, bench fully in frame.'
};

// ---- 3D model specs: archetype + colours + accessories, matching ART_SPECS
// so the emerged form is the same figure as the painted card.
var MODEL_SPECS = {
  'pombero':       { archetype: 'humanoid', skin: 0x8a6a4e, garment: 0x5e4a34, hair: 0x2e241c, bulk: 0.72, height: 0.78, accessories: ['strawHat', 'sack', 'hairyHandsFeet', 'honeyPot'] },
  'jasy-jatere':   { archetype: 'humanoid', skin: 0xf0d0a8, garment: 0xf2ead2, hair: 0xe8c85e, bulk: 0.62, height: 0.72, accessories: ['goldStaff', 'mateLeaves', 'crescentGlint'] },
  'ao-ao':         { archetype: 'quadruped', head: 'boar', fur: 0xd8cbb2, belly: 0xb8a888, bulk: 1.3, accessories: ['fleece', 'fangs', 'claws', 'pindoPalm'] },
  'kaa-yerba-mate':{ archetype: 'artefact-kaa', leaf: 0x2e7a3e, berry: 0xb83a2e, gourd: 0xc8a878, metal: 0xb8c2cc },
  'kurupi':        { archetype: 'humanoid', skin: 0x6e4e34, garment: 0x3e5e2e, hair: 0x241a12, bulk: 0.78, height: 0.82, accessories: ['vineBelt', 'leafCanopy', 'backwardsFeet', 'shoots'] },
  'yvy-mara-ey':   { archetype: 'spell-yvy', path: 0xe8d8a8, leaf: 0x3e7a4a, sun: 0xffe8a8 },
  'arasy-jasy':    { archetype: 'humanoid', skin: 0xc89878, garment: 0xe8ecf2, hair: 0x1e1a22, female: true, bulk: 0.95, height: 1.12, accessories: ['moonDisc', 'stars', 'robe'] },
  'tupa':          { archetype: 'humanoid', skin: 0xa87852, garment: 0x4a5e52, hair: 0x2a2018, bulk: 1.1, height: 1.05, accessories: ['canoeBench', 'lipOrnament', 'rain', 'stormCloud'] }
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
    if (!RESEARCH[c.id]) problems.push(c.id + ' missing research');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    counts.rarity[c.rarity] = (counts.rarity[c.rarity] || 0) + 1;
    counts.type[c.type] = (counts.type[c.type] || 0) + 1;
  });
  if (CARDS.length !== 8) problems.push('roster not 8');
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (r) {
    if (counts.rarity[r] !== 2) problems.push(r + ' count ' + counts.rarity[r]);
  });
  if (counts.type.Spell !== 1 || counts.type.Artefact !== 1 || counts.type.Unit !== 6)
    problems.push('type split wrong ' + JSON.stringify(counts.type));
  FUSIONS.forEach(function (f) {
    f.recipe.forEach(function (id) {
      if (!byId[id] && ['pegasus', 'cerberus'].indexOf(id) < 0)
        problems.push('fusion ingredient unknown ' + id);
    });
  });
  return problems;
}

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, lathe robes, tube vines/tails; no boxes anywhere).
// THREE is passed in, never imported.
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) return null;
  var anim = [], parts = {};
  var root = new THREE.Group(); root.name = 'myth-guarani-' + id;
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
  var DARK = mat(0x241e1a, { rough: 0.8 });
  var LEAF = mat(0x2e7a3e, { rough: 0.85 });
  var LEAF2 = mat(0x4a9e52, { rough: 0.85 });

  function leafCluster(p, x, y, z, s, material) {
    var g = grp(p, x, y, z);
    for (var i = 0; i < 7; i++) {
      var a = i / 7 * Math.PI * 2;
      ell(g, material || LEAF, Math.cos(a) * 0.16 * s, (i % 3) * 0.05 * s,
          Math.sin(a) * 0.16 * s, 0.20 * s, 0.05 * s, 0.10 * s, 0, -a, 0.5);
    }
    sway(g, 'z', 0.06, 1.4, x * 3);
    return g;
  }
  function palm(p, x, z, h) {
    var g = grp(p, x, 0, z);
    tube(g, [[0, 0, 0], [0.06, h * 0.5, 0], [0.14, h, 0]], 0.055, mat(0x8a7a5e, { rough: 0.9 }));
    for (var i = 0; i < 8; i++) {
      var a = i / 8 * Math.PI * 2;
      tube(g, [[0.14, h, 0],
               [0.14 + Math.cos(a) * 0.42, h + 0.22, Math.sin(a) * 0.42],
               [0.14 + Math.cos(a) * 0.78, h - 0.05, Math.sin(a) * 0.78]],
           0.028, i % 2 ? LEAF : LEAF2);
    }
    sway(g, 'z', 0.03, 1.1, x);
    return g;
  }

  // Generic dignified humanoid; accessories carry the canonical identity.
  function humanoid() {
    var h = spec.height || 1, bulk = spec.bulk || 1;
    var skin = mat(spec.skin, { rough: 0.6 });
    var garment = mat(spec.garment, { rough: 0.85 });
    var hairM = mat(spec.hair, { rough: 0.9 });
    var body = grp(root, 0, 0, 0);
    var seated = id === 'tupa';
    var hipY = seated ? 0.62 : 0.78 * h;
    // robe / torso
    lathe(body, [[0.001, 0], [0.34 * bulk, 0.02], [0.30 * bulk, 0.42 * h],
                 [0.24 * bulk, hipY], [0.27 * bulk, hipY + 0.34 * h],
                 [0.16 * bulk, hipY + 0.52 * h], [0.001, hipY + 0.56 * h]],
          garment, 0, seated ? 0.18 : 0, 0, 1);
    var chestY = hipY + (seated ? 0.18 : 0) + 0.44 * h;
    var headY = chestY + 0.30 * h;
    var head = grp(body, 0, headY, 0);
    ell(head, skin, 0, 0, 0, 0.17 * bulk, 0.20 * h, 0.18 * bulk);
    // hair cap + back fall (long for Arasy / Jasy Jatere)
    var longHair = id === 'arasy-jasy' || id === 'jasy-jatere';
    ell(head, hairM, 0, 0.07 * h, -0.04, 0.185 * bulk, 0.17 * h, 0.19 * bulk);
    ell(head, skin, 0, -0.02 * h, 0.07, 0.14 * bulk, 0.16 * h, 0.13 * bulk);
    if (longHair) ell(body, hairM, 0, headY - 0.34 * h, -0.17, 0.17 * bulk, 0.42 * h, 0.09);
    // eyes (small, calm — never glow-monster)
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.06 * bulk, 0.02 * h, 0.165 * bulk, 0.018, 0.024, 0.012);
    });
    sway(head, 'y', 0.10, 0.8, 0);
    parts.head = head;
    // arms
    var arms = {};
    [-1, 1].forEach(function (s) {
      var raised = (id === 'arasy-jasy' && s > 0) || (id === 'pombero' && s > 0);
      var sh = [s * 0.26 * bulk, chestY + 0.06 * h, 0];
      var el = raised ? [s * 0.44 * bulk, chestY + 0.28 * h, 0.10]
                      : [s * 0.40 * bulk, chestY - 0.26 * h, 0.06];
      var hand = raised ? [s * 0.40 * bulk, chestY + 0.52 * h, 0.18]
                        : [s * 0.34 * bulk, chestY - 0.52 * h, 0.16];
      seg(body, sh[0], sh[1], sh[2], el[0], el[1], el[2], 0.075 * bulk, garment);
      seg(body, el[0], el[1], el[2], hand[0], hand[1], hand[2], 0.058 * bulk, skin);
      var handR = id === 'pombero' ? 0.105 : 0.07;
      ell(body, id === 'pombero' || id === 'kurupi' ? hairM : skin,
          hand[0], hand[1], hand[2], handR, handR * 1.15, handR);
      arms[s < 0 ? 'L' : 'R'] = hand;
    });
    parts.handL = arms.L; parts.handR = arms.R;
    bob(body, 0.018, 1.8, 0); // breathing idle
    return { body: body, head: head, headY: headY, chestY: chestY, hipY: hipY,
             skin: skin, garment: garment, hairM: hairM, h: h, bulk: bulk };
  }

  if (id === 'pombero') {
    var p1 = humanoid();
    // wide straw hat: flattened cone brim + crown
    var straw = mat(0xd8b878, { rough: 0.95 });
    mesh(p1.head, CONE, straw, 0, 0.16, 0, 0.42, 0.10, 0.42);
    ell(p1.head, straw, 0, 0.20, 0, 0.20, 0.12, 0.20);
    // shoulder sack
    ell(p1.body, mat(0x9a7a52, { rough: 0.95 }), -0.38, p1.chestY - 0.42, -0.10, 0.20, 0.26, 0.16);
    seg(p1.body, -0.30, p1.chestY + 0.10, 0.10, -0.38, p1.chestY - 0.20, -0.06, 0.03, mat(0x6e5234));
    // hairy feet (silent steps), honey pot on a stump
    [-1, 1].forEach(function (s) {
      ell(root, p1.hairM, s * 0.16, 0.05, 0.16, 0.11, 0.06, 0.17);
    });
    lathe(root, [[0.001, 0], [0.20, 0], [0.17, 0.26], [0.001, 0.28]],
          mat(0x6e5234, { rough: 0.95 }), 0.52, 0, 0.30, 1);
    lathe(root, [[0.001, 0], [0.11, 0.01], [0.14, 0.12], [0.09, 0.20], [0.001, 0.21]],
          mat(0xb87a2e, { rough: 0.5 }), 0.52, 0.28, 0.30, 1);
    leafCluster(root, -0.55, 0.55, -0.35, 1.4);
    particles(root, 26, 0xffe8a8, 0.035, 0.8, 1.4, 0.3); // fireflies
  } else if (id === 'jasy-jatere') {
    var p2 = humanoid();
    // golden staff in right hand, crescent glint at its tip
    var hand = parts.handR;
    seg(root, hand[0], 0.02, hand[2], hand[0], 1.28, hand[2], 0.028, GOLD);
    mesh(root, TOR, mat(0xffe8a8, { emissive: 0xd9a83f, ei: 0.9 }),
         hand[0], 1.40, hand[2], 0.11, 0.11, 0.11, 0, 0, 0.6);
    // yerba mate shrub with red berries
    leafCluster(root, -0.52, 0.42, 0.18, 1.6);
    for (var i = 0; i < 9; i++) {
      var a = i * 2.4;
      ell(root, mat(0xb83a2e, { rough: 0.45 }),
          -0.52 + Math.cos(a) * 0.24, 0.42 + (i % 3) * 0.10, 0.18 + Math.sin(a) * 0.24,
          0.035, 0.035, 0.035);
    }
    seg(root, -0.52, 0, 0.18, -0.52, 0.40, 0.18, 0.04, mat(0x5e4630, { rough: 0.95 }));
    particles(root, 20, 0xfff0b8, 0.03, 0.7, 1.2, 0.4); // midday motes
  } else if (id === 'ao-ao') {
    var fleece = mat(spec.fur, { rough: 1 });
    var boar = mat(0x5e5248, { rough: 0.85 });
    var beast = grp(root, 0, 0, 0);
    // fleece body: core ellipsoid + wool bumps
    ell(beast, fleece, 0, 0.72, -0.08, 0.52, 0.46, 0.72);
    for (var wi = 0; wi < 26; wi++) {
      var wa = wi * 2.39996, wy = 0.72 + Math.sin(wi * 1.7) * 0.30;
      ell(beast, wi % 2 ? fleece : mat(spec.belly, { rough: 1 }),
          Math.cos(wa) * 0.44, wy, -0.08 + Math.sin(wa) * 0.60, 0.17, 0.15, 0.17);
    }
    // boar head, snout, fangs, short ears
    var bhead = grp(beast, 0, 0.86, 0.72);
    ell(bhead, boar, 0, 0, 0, 0.34, 0.32, 0.38);
    ell(bhead, mat(0x8a7664, { rough: 0.7 }), 0, -0.10, 0.36, 0.20, 0.16, 0.16);
    [-1, 1].forEach(function (s) {
      ell(bhead, DARK, s * 0.07, -0.08, 0.50, 0.035, 0.045, 0.03); // nostrils
      ell(bhead, DARK, s * 0.20, 0.12, 0.28, 0.04, 0.05, 0.03);    // eyes
      mesh(bhead, CONE, mat(0xf2ead2, { rough: 0.4 }), s * 0.17, -0.20, 0.34,
           0.05, 0.26, 0.05, 0.5, 0, s * -0.35);                    // fangs up
      mesh(bhead, CONE, boar, s * 0.26, 0.34, -0.05, 0.10, 0.20, 0.06, 0, 0, s * -0.4); // ears
    });
    sway(bhead, 'y', 0.14, 1.3, 0);
    parts.head = bhead;
    // legs with digging claws
    [[-0.32, 0.42], [0.32, 0.42], [-0.34, -0.52], [0.34, -0.52]].forEach(function (q, li) {
      seg(beast, q[0], 0.62, q[1], q[0], 0.10, q[1], 0.13, boar);
      for (var ci = -1; ci <= 1; ci++) {
        mesh(beast, CONE, mat(0xe8dcc2, { rough: 0.45 }),
             q[0] + ci * 0.09, 0.06, q[1] + 0.16, 0.04, 0.20, 0.04, 1.9, 0, 0);
      }
      anim.push(function (t) { beast.position.y = Math.abs(Math.sin(t * 2.2 + li)) * 0.012; });
    });
    tube(beast, [[0, 0.86, -0.78], [0.10, 0.66, -0.98], [0.02, 0.46, -0.92]], 0.05, boar);
    palm(root, -0.85, -0.55, 1.9); // the pindó it cannot uproot
    particles(root, 16, 0xd8cbb2, 0.03, 0.8, 0.5, 0.05); // kicked dust
  } else if (id === 'kaa-yerba-mate') {
    // woven mat (flattened lathe disc), cuia gourd, bombilla, mate stems
    lathe(root, [[0.001, 0], [0.62, 0], [0.66, 0.05], [0.001, 0.06]],
          mat(0xc8a878, { rough: 0.95 }), 0, 0, 0, 1);
    var gourd = lathe(root, [[0.001, 0], [0.20, 0.01], [0.30, 0.20], [0.27, 0.44],
                             [0.20, 0.56], [0.21, 0.62], [0.001, 0.63]],
                      mat(spec.gourd, { rough: 0.55 }), 0, 0.06, 0.10, 1);
    bob(gourd, 0.01, 1.6, 0);
    ell(root, mat(0x3e6e2e, { rough: 0.9 }), 0, 0.66, 0.10, 0.18, 0.05, 0.18); // mate surface
    seg(root, 0.05, 0.62, 0.12, 0.30, 1.06, 0.20, 0.022,
        mat(spec.metal, { metal: 0.85, rough: 0.3 })); // bombilla
    ell(root, mat(spec.metal, { metal: 0.85, rough: 0.3 }), 0.32, 1.08, 0.21, 0.045, 0.03, 0.045);
    [-0.48, 0.48].forEach(function (x, si) {
      tube(root, [[x, 0.06, -0.18], [x * 1.1, 0.55, -0.24], [x * 0.95, 0.95, -0.20]],
           0.03, mat(0x5e4630, { rough: 0.95 }));
      leafCluster(root, x * 0.95, 1.0, -0.20, 1.15, si ? LEAF2 : LEAF);
      for (var bi = 0; bi < 6; bi++) {
        ell(root, mat(spec.berry, { rough: 0.45 }),
            x * 0.95 + Math.cos(bi * 2.1) * 0.20, 0.92 + (bi % 3) * 0.09,
            -0.20 + Math.sin(bi * 2.1) * 0.20, 0.035, 0.035, 0.035);
      }
    });
    particles(root, 18, 0xe8f4e0, 0.035, 0.35, 0.9, 0.7); // steam
  } else if (id === 'kurupi') {
    var p5 = humanoid();
    // coiled vine belt (three torus loops) — never anatomy
    for (var vi = 0; vi < 3; vi++) {
      mesh(p5.body, TOR, vi % 2 ? LEAF : mat(0x4a6e34, { rough: 0.9 }),
           0, p5.hipY + 0.02 + vi * 0.09, 0, 0.30, 0.30, 0.30, Math.PI / 2, 0, vi * 0.3);
    }
    tube(root, [[0.28, p5.hipY + 0.1, 0.12], [0.55, 0.55, 0.30], [0.42, 0.08, 0.48]],
         0.035, LEAF2); // trailing vine to the ground
    leafCluster(root, 0.42, 0.14, 0.48, 0.9, LEAF2);
    // leaf canopy over head/shoulders
    leafCluster(p5.body, 0, p5.headY + 0.24, -0.05, 1.5);
    leafCluster(p5.body, -0.34, p5.chestY + 0.12, -0.12, 1.0);
    leafCluster(p5.body, 0.34, p5.chestY + 0.12, -0.12, 1.0);
    // backwards-facing feet (toes point -Z) + footprint trail
    [-1, 1].forEach(function (s) {
      ell(root, p5.skin, s * 0.15, 0.05, -0.04, 0.09, 0.05, 0.17);
      for (var fi = 0; fi < 3; fi++) {
        ell(root, mat(0x8a5e3e, { rough: 1 }), s * 0.15 + (fi % 2 ? 0.05 : -0.05),
            0.015, -0.35 - fi * 0.30, 0.07, 0.015, 0.13);
      }
    });
    // new shoots sprouting (forest fertility)
    for (var si2 = 0; si2 < 7; si2++) {
      var sa = si2 * 0.9;
      tube(root, [[Math.cos(sa) * 0.55, 0, Math.sin(sa) * 0.55],
                  [Math.cos(sa) * 0.58, 0.22, Math.sin(sa) * 0.58]],
           0.02, LEAF2);
      ell(root, LEAF2, Math.cos(sa) * 0.58, 0.27, Math.sin(sa) * 0.58, 0.09, 0.03, 0.05, 0, -sa, 0.6);
    }
    particles(root, 22, 0xa8e8a8, 0.03, 0.8, 1.3, 0.2);
  } else if (id === 'yvy-mara-ey') {
    // empty dawn path: light path, palms, lit hill, sun disc, mist
    var path = tube(root, [[0, 0.03, 0.85], [0.05, 0.05, 0.2], [-0.05, 0.10, -0.5], [0, 0.30, -1.0]],
                    0.20, mat(spec.path, { emissive: 0x8a6e2e, ei: 0.35, rough: 0.9 }));
    path.scale.y = 0.25;
    ell(root, mat(0x4a7a4e, { rough: 0.95 }), 0, 0.18, -1.15, 0.85, 0.42, 0.5); // lit hill
    var sun = ell(root, mat(spec.sun, { emissive: 0xffd878, ei: 1.1 }),
                  0, 1.35, -1.25, 0.34, 0.34, 0.10);
    bob(sun, 0.04, 0.9, 0);
    palm(root, -0.75, -0.35, 1.7); palm(root, 0.78, -0.15, 1.45);
    palm(root, -0.95, 0.45, 1.2);  palm(root, 0.98, 0.55, 1.05);
    leafCluster(root, -0.55, 0.35, 0.55, 1.2); leafCluster(root, 0.58, 0.30, 0.35, 1.1, LEAF2);
    // river glint beside the path
    tube(root, [[0.55, 0.02, 0.85], [0.62, 0.02, 0.1], [0.45, 0.06, -0.7]],
         0.09, mat(0x6ec8d8, { emissive: 0x1e5a6e, ei: 0.5, rough: 0.25 }));
    particles(root, 30, 0xffe8a8, 0.035, 0.9, 1.6, 0.2); // dawn motes / birds light
  } else if (id === 'arasy-jasy') {
    var p7 = humanoid();
    // full moon disc behind head + star field being set
    var moon = ell(root, mat(0xf2f4fa, { emissive: 0xb8c8e8, ei: 0.85 }),
                   0, p7.headY + 0.12, -0.42, 0.46, 0.46, 0.08);
    bob(moon, 0.03, 0.8, 0);
    mesh(root, TOR, mat(0xd8e4f8, { emissive: 0x8aa8d8, ei: 0.6, opacity: 0.7 }),
         0, p7.headY + 0.12, -0.40, 0.56, 0.56, 0.56);
    for (var sti = 0; sti < 14; sti++) {
      var sta = sti * 2.39996, str = 0.75 + (sti % 4) * 0.16;
      var star = ell(root, mat(0xffffff, { emissive: 0xffffff, ei: 1 }),
                     Math.cos(sta) * str, p7.headY + 0.35 + Math.sin(sta * 2) * 0.45,
                     -0.55, 0.028, 0.028, 0.028);
      (function (st, ph) {
        anim.push(function (t) { var s = 1 + Math.sin(t * 2.4 + ph) * 0.35; st.scale.set(0.028 * s, 0.028 * s, 0.028 * s); });
      })(star, sti);
    }
    // hill of Areguá below + palm silhouettes
    ell(root, mat(0x3e5e42, { rough: 0.95 }), 0, -0.05, -0.55, 0.95, 0.30, 0.55);
    palm(root, -0.85, -0.45, 1.25); palm(root, 0.88, -0.40, 1.05);
    particles(root, 24, 0xd8e8ff, 0.03, 0.85, 1.8, 0.3);
  } else if (id === 'tupa') {
    // canoe-shaped bench rolling across storm cloud; figure seated on it
    var cloud = grp(root, 0, 0.30, -0.10);
    var cloudM = mat(0x5e6a78, { rough: 1 });
    var cloudM2 = mat(0x78869a, { rough: 1 });
    for (var cli = 0; cli < 9; cli++) {
      ell(cloud, cli % 2 ? cloudM : cloudM2,
          Math.cos(cli * 2.4) * 0.62, Math.sin(cli * 1.9) * 0.14,
          Math.sin(cli * 2.4) * 0.34, 0.42, 0.24, 0.34);
    }
    sway(cloud, 'z', 0.045, 0.9, 0); // bench rolling west -> east
    bob(cloud, 0.035, 1.1, 0);
    // dugout canoe bench: lathe hull stretched, raised bow/stern
    var hull = lathe(root, [[0.001, 0], [0.30, 0.02], [0.38, 0.16], [0.34, 0.30], [0.001, 0.32]],
                     mat(0x6e4e30, { rough: 0.85 }), 0, 0.42, 0, 1);
    hull.scale.set(2.3, 1, 1);
    [-1, 1].forEach(function (s) {
      tube(root, [[s * 0.72, 0.58, 0], [s * 0.95, 0.78, 0], [s * 1.02, 0.98, 0]],
           0.055, mat(0x6e4e30, { rough: 0.85 }));
    });
    var p8 = humanoid();
    p8.body.position.y = 0.30; // seated on the bench
    // amber resin lip ornament, flashing as lightning
    var lip = ell(p8.head, mat(0xffc85e, { emissive: 0xffa62e, ei: 1.2 }),
                  0, -0.13, 0.175, 0.045, 0.06, 0.03);
    anim.push(function (t) {
      var flash = (Math.sin(t * 2.1) > 0.86) ? 2.2 : 0.7;
      lip.material.emissiveIntensity = flash;
    });
    parts.lipOrnament = lip;
    // rain streaks from the west + forest below
    for (var ri = 0; ri < 18; ri++) {
      var rx = -0.9 + (ri % 6) * 0.36, rz = -0.5 + Math.floor(ri / 6) * 0.4;
      var drop = seg(root, rx, 0.55, rz, rx - 0.08, 0.18, rz, 0.012,
                     mat(0xa8d8f0, { opacity: 0.55, emissive: 0x3a6a8a, ei: 0.4 }));
      (function (d, ph) {
        anim.push(function (t) { d.position.y = -((t * 0.9 + ph) % 0.45); });
      })(drop, ri * 0.13);
    }
    leafCluster(root, -0.80, 0.22, 0.45, 1.3);
    leafCluster(root, 0.82, 0.20, 0.40, 1.2, LEAF2);
    palm(root, 0.95, -0.55, 1.15);
    particles(root, 26, 0xb8dcf8, 0.03, 0.95, 1.6, 0.2);
  }

  root.userData = {
    idle: function (t) { anim.forEach(function (f) { f(t); }); },
    parts: parts,
    meta: { id: id, faction: 'Guarani', rarity: card.rarity, type: card.type,
            model: card.model, emergence: emergenceFor(card),
            research: RESEARCH[id] }
  };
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
  RESEARCH: RESEARCH, ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate,
  buildModel: buildModel, registerModels: registerModels };
});
