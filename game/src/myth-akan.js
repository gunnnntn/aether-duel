// Aether Duel — expansion mythology: Akan, 8 cards.
// Plain script like data.js / myth-norse-egypt-japan.js / myth-zulu.js:
// attaches window.AD.MYTH_AKAN in the browser, module.exports under Node.
// Coordinator integration:
//   CARDS    -> append to catalogue (fields match game/src/cards.js exactly).
//               Art (not yet produced): assets/art/<slug>.jpg raw panel,
//               assets/cards/<slug>.jpg framed, UI-typeset text only.
//   FACTIONS -> merge into data.js FACTIONS (hero power included).
//   VOICES   -> merge into audio.js VOICES map ({f,t} shape + timbre note).
//   ARENAS   -> palette fields match arenas.js ARENAS entries; props/pillars
//               are build notes for the existing rim/plinth system.
//   FUSIONS  -> extra recipes into the existing 6-card fusion pool.
//   ART_SPEC / MODEL_SPEC -> per-card 2D painting brief + living 3D emergence
//               brief (geometry, materials, idle/attack/death motion). Specs,
//               not a procedural builder: human figures must be modelled to
//               the art, never box/sphere placeholders.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validate() recomputes; table in docs/myth-akan.md).
// Roster: Common 2, Rare 2, Epic 2, Legendary 2 = 6 Units + 1 Spell +
// 1 Artefact. Rarity is deck frequency, not lore rank (Anansi the famous
// trickster is Epic; Nyame/Asase Yaa, the sky/earth pair above the abosom,
// are the Legendaries).
//
// Respect / canon notes (full sourcing in docs/myth-akan.md):
// - Akan traditional religion is a LIVING tradition (Ghana, eastern
//   Cote d'Ivoire, diaspora). Nyame is the supreme, distant creator: he has
//   no cult image, no temple priesthood; he is approached through proverbs,
//   the abosom/ancestors, the nyame dua forked altar and the Gye Nyame
//   adinkra symbol. His card therefore shows NO invented bearded sky-king
//   portrait: open sky, sun/rain light and the forked nyame dua below.
// - Asase Yaa (also written Asase Ya; Fante Asase Efua) is Mother Earth,
//   second only to Nyame, invoked right after him in libation; she has no
//   shrines or priests because the earth itself is her body. The elder-
//   mother figure is an artistic manifestation, labelled as such.
// - Adinkra symbols carry proverb meanings: Gye Nyame ("except God",
//   supremacy/omnipotence) and Sankofa ("go back and fetch it") are used
//   only with those meanings, never as random decoration. Kente colours
//   likewise carry meaning (gold royalty/purity, green renewal, red
//   sacrifice/struggle); art uses plain colour bands, not a copied named
//   royal pattern. No Twi sacred text is baked into art; no libation or
//   other rite is staged as a game scene.
// - Deliberately EXCLUDED: the Golden Stool (Sika Dwa, soul of the Asante
//   nation, never sat upon, never touching the ground) as a playable
//   artefact, and Sasabonsam as a horror monster (in living usage the name
//   also designates the devil; a jump-scare card would be a caricature).
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_AKAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Akan: { name: 'Akan', god: 'Nyame', color: '#c9a227',
    hero: { name: 'Kisah Anansi', cost: 2,
      desc: 'Anansi bercerita: tarik 1 kartu dan unitmu terlemah +1 ATK. Tanpa unit: kristalmu terlemah sembuh 2.' } }
};
// Hero power is the storyteller's, not a command to Nyame: the creator is
// distant and not petitioned like the abosom, so the faction's repeatable
// power is Anansi's wit (draw + inspire), benchmarked vs Odin (draw + 1 dmg).

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) per legendary /
// epic plus faction fallback. Lines are Indonesian (game language); do NOT
// fake Twi voice lines. Pronunciation guide lives in docs/myth-akan.md.
var VOICES = {
  nyame:      { f: 73,  t: 'sine',     timbre: 'immense, distant, quiet; open-sky wind and far rain, no thunder-god roar' },
  'asase-yaa':{ f: 174, t: 'triangle', timbre: 'elder mother, warm and grounded; soft earth/drum undertone, unhurried' },
  anansi:     { f: 220, t: 'square',   timbre: 'quick, bright, teasing storyteller tenor; dry chuckle, never squeaky caricature' },
  tano:       { f: 98,  t: 'sawtooth', timbre: 'river-deep baritone with a lightning edge; measured, royal' },
  Akan:       { f: 147, t: 'triangle', timbre: 'warm, proverb-cadenced, ceremonial restraint' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: reuses existing engine keys where behaviour matches (moveOnce). New
// keys (sankofaReturn, spellAnansesem, artAtumpan, anansiSwap, tanoStorm,
// asaseEarth, nyameSky) are flagged in docs/myth-akan.md with the nearest
// existing fx as interim fallback.
var RAW = [
  // ---- Common (2) ----
  ['mmoatia','Mmoatia','Roh Kecil Hutan','Akan','Common','Unit',2,2,3,0.6,
    'Jejak terbalik: pindah jalur sekali','moveOnce',['move'],'mmoatia-spirit',0.44,
    'Ikuti jejaknya, dan kau berjalan menjauh darinya.'],
  ['sankofa','Sankofa','Ambil Kembali yang Terlupa','Akan','Common','Unit',2,1,3,1.4,
    'Terbang; saat gugur tarik 1 kartu','sankofaReturn',['flying','draw'],'sankofa-bird',0.40,
    'Kaki melangkah maju, kepala menoleh pulang.'],
  // ---- Rare (2): 1 Spell + 1 Artefact ----
  ['anansesem','Anansesem','Kisah Laba-laba','Akan','Rare','Spell',3,0,0,6.6,
    'Tarik 2 kartu, unitmu terlemah +1 ATK','spellAnansesem',['draw','buff'],'spell-anansesem',0.46,
    'Dulu kisah ini milik langit. Sekarang milik siapa pun yang bercerita.'],
  ['atumpan','Atumpan','Genderang Berbicara','Akan','Rare','Artefact',4,0,0,8.2,
    'Unit Akan +1 ATK','artAtumpan',['buff'],'artefact-atumpan',0.46,
    'Dua genderang, dua nada, satu peribahasa utuh.'],
  // ---- Epic (2) ----
  ['anansi','Anansi','Pembeli Semua Kisah','Akan','Epic','Unit',5,3,5,3.4,
    'Tukar posisi dua unit musuh, tarik 1 kartu','anansiSwap',['move','draw'],'anansi-spider',0.42,
    'Raja-raja gagal membayar harganya. Laba-laba kecil itu membayar lunas.'],
  ['tano','Tano','Ta Kora, Sungai Perang','Akan','Epic','Unit',6,5,6,2.4,
    'Petir sungai: 2 damage ke satu jalur','tanoStorm',[],'tano-river',0.36,
    'Sungainya tenang. Langit di atasnya tidak selalu begitu.'],
  // ---- Legendary (2) ----
  ['asase-yaa','Asase Yaa','Ibu Bumi, Lahir Kamis','Akan','Legendary','Unit',8,5,8,4.6,
    'Bumi memberi: kristal sembuh 4, unit segaris +1/+1','asaseEarth',['heal','buff'],'asase-yaa-earth',0.38,
    'Namanya disebut sesudah Nyame, sebelum leluhur. Tanah mengingat.'],
  ['nyame','Nyame','Pencipta di Langit Jauh','Akan','Legendary','Unit',8,6,7,4.6,
    'Langit terbuka: semua unitmu Perisai, tarik 1 kartu','nyameSky',['shield','draw'],'nyame-sky',0.32,
    'Tidak ada yang menunjukkan Nyame kepada anak. Anak itu sudah tahu.']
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
// fusion cards). Ingredients may be Greek or another expansion mythology.
var FUSIONS = [
  { id: 'griffin-badai',   recipe: ['sankofa', 'pegasus'], minCombinedCost: 4, energyCost: 1,
    note: 'Akan x Olympus: memory bird + winged horse = storm griffin' },
  { id: 'ksatria-eclipse', recipe: ['tano', 'charon'],     minCombinedCost: 8, energyCost: 1,
    note: 'Akan x Underworld: river war-god + ferryman of the dead' },
  { id: 'hydra-api',       recipe: ['anansi', 'phoenix'],  minCombinedCost: 7, energyCost: 1,
    note: 'Akan x Olympus: story-spider + fire bird, tales that regrow heads' }
];

// Arena theme spec. Palette fields match arenas.js ARENAS entries exactly
// (sky/fog/hemi/sun/fill/stone/marble/rock/trim/trimEmissive/rune/heart/
// heartEmissive/flame/flameLight/clouds/cloudOpacity/ambient/pillarH/lintel).
// Setting: forest clearing on the bank of the Tano river at golden hour,
// odum / silk-cotton trees and yam mounds. NOT a shrine, courtyard altar
// (nyame dua) or ceremony ground; the forked tree is a distant silhouette.
var ARENAS = {
  'tepi-tano': {
    id: 'tepi-tano', name: 'Tepi Sungai Tano', unlock: 'Menang melawan kubu Akan',
    sky: { low: [0.30, 0.36, 0.22], mid: [0.92, 0.72, 0.42], top: [0.55, 0.72, 0.78],
           sunDir: [-0.5, 0.34, -0.79], sunCol: [1.0, 0.84, 0.52] },
    fog: { color: 0x5a6a42, near: 42, far: 132 },
    hemi: [0xffe8bc, 0x2e3a22, 1.05],
    sun: [0xffdfa0, 3.0, -22, 26, -25], fill: [0x8fd0b8, 0.5],
    stone: { h: 42, s: 24, l: 40 }, marble: '#5c4a2e', rock: { h: 90, s: 18, l: 28 },
    trim: 0xd9a83f, trimEmissive: 0x5a3805, rune: '255,214,130',
    heart: 0xffc85e, heartEmissive: 0xd88a1e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xfff0d0, cloudOpacity: 0.38, ambient: 'wisps', pillarH: 1.06, lintel: true,
    props: ['great odum / silk-cotton trees on rim rocks, buttress roots, canopy shade',
            'Tano river bend glinting behind opponent crystals, crocodile silhouette at far bank',
            'yam mounds and plantain leaves at floor edge, never in a lane',
            'plain gold/green/red woven colour bands on pillar shafts (no copied named kente pattern, no random adinkra)',
            'pair of atumpan drums on a rim plinth as court furnishing, unplayed'],
    pillars: 'warm laterite stone, gold trim, amber brazier flames; plinths sunk into floor, pillars on rim following lanes, never blocking crystals'
  }
};

// ---- 2D art briefs (painted panel, flat card, no baked text) ----
// Global: detailed epic-fantasy painting matching the approved sample, ONE
// clear subject + story moment, correct anatomy (spider = 8 legs, bird =
// 2 legs/2 wings), one light source, restrained saturation/glow, painterly
// texture, varied pose per card. Human figures: Ghanaian Akan people with
// specific, dignified features and varied deep-brown skin tones, natural
// hair — never caricature, never generic "tribal" costume mush, never
// sexualised. Cloth: plain gold/green/red woven bands (kente colour
// meanings in docs); do not copy a named royal kente pattern or stamp
// random adinkra. No text, no pseudo-Twi lettering, no libation scene.
var ART_SPEC = {
  'mmoatia': 'Tiny forest spirit, about a foot tall, standing on a mossy root in deep green forest shade: small humanlike figure with long hair, raffia skirt, feet pointing BACKWARDS (the canonical sign; footprints in the soil behind it point the wrong way), head cocked as if whistling to unseen kin. Mischievous, not cute-fairy and not horror; banana leaves and odum trunk behind.',
  'sankofa': 'The sankofa bird as a living bird: body and feet facing/stepping FORWARD, head turned fully BACK over its back, holding a pale egg in its beak (the retrieved past). Gold-and-green plumage, dignified, mid-stride on a branch at dawn. This is the adinkra proverb made flesh, labelled as symbol-bird in docs — not a deity, not a generic phoenix.',
  'anansesem': 'Spell panel: a carved wooden story-chest opening under a silk-cotton tree at dusk, warm light and fine silk threads streaming out and scattering like seeds toward distant village rooftops; a small spider silhouette rides one thread. No people, no text — the moment the bought stories are set loose.',
  'atumpan': 'Artefact panel: a PAIR of atumpan talking drums standing angled on their support, carved goblet-shaped wooden bodies, peg-tensioned skin heads, two curved sticks resting across them, court courtyard bokeh behind. Object study, no hands, no text. The pair (higher/lower tone) must both be visible.',
  'anansi': 'Kwaku Anansi as a spider with an expressive, clever face (canonical variant: spider / spider with human face / man with eight legs — this card uses the spider form): round body, EIGHT long thin legs spread on a great web strung between forest trees, one leg raised mid-gesture as if making an offer, story-chest glinting below. Witty and self-assured, never horror-spider, no fangs dripping, no human body.',
  'tano': 'Ta Kora, river abosom of war and (in Asante tradition) thunder/lightning: strong dignified man rising waist-deep from the Tano river at a rocky source, river water sheeting off him, one hand raised with a small lightning arc, crocodile and fish at the surface, baboon silhouettes on the far bank rocks. Plain gold/green woven cloth; no canonical portrait exists, so this is a labelled artistic manifestation — no shrine regalia copied.',
  'asase-yaa': 'Mother Earth as a dignified elder woman emerging from rich red-brown farm earth between yam mounds, grey-streaked hair, earth-and-green woven wrap, hands open over sprouting yam vines, Thursday-quiet field and forest behind. Warm, immense, maternal — not a pin-up earth goddess, no temple (she has none; the earth is her body). Artistic manifestation, labelled in docs.',
  'nyame': 'NO human portrait: vast open sky at dawn, sun disc and soft rain-light breaking through cloud, a single forked nyame dua branch far below in a courtyard holding its rainwater pot, tiny rooftops beneath. The Gye Nyame swirl may appear once, correctly drawn, as a stamped motif on a cloth edge in the foreground — with its proverb meaning, never as wallpaper. Immense distance and calm; no throne, no beard, no lightning-throwing king.'
};

// ---- 3D emergence briefs (living form out of the card, matching art) ----
// Global: base at y=0 on lane slot, faces +Z, contact shadow, idle alive
// (breath/sway/blink/cloth), rarity scales size/drama (common simple,
// rare clear, epic dramatic, legendary cinematic zoom-shake). Human
// figures need properly modelled bodies/hands/faces matching the painting;
// do not ship boxy/spherical placeholder people. Anansi: exactly 8 legs,
// each articulated; Sankofa: head stays turned back over the body.
var MODEL_SPEC = {
  'mmoatia': { scale: 0.85, arrival: 'simple', build: 'tiny forest figure on a mossy root disc, long hair, raffia skirt, feet modelled pointing backwards, wrong-way footprints decal on disc',
    idle: 'head cocks side to side, soft whistle bob, leaves rustle', attack: 'darts sideways leaving reversed footprints (lane move)', death: 'vanishes between leaves, last whistle note' },
  'sankofa': { scale: 0.85, arrival: 'simple', build: 'gold-green bird on a branch stub, feet forward, head turned fully back, pale egg held in beak, layered feather wings folded',
    idle: 'steps in place forward while head stays turned back, egg glints', attack: 'short forward hop-peck, wings half-open', death: 'egg cracks into light, a card-draw mote flies to hand' },
  'anansesem': { scale: 1.1, arrival: 'clear', build: 'spell manifestation: carved story-chest on a root disc opening, silk threads and warm light motes streaming out in a spiral',
    idle: 'threads sway, motes drift upward', attack: 'n/a (spell: threads burst toward hand + weakest ally)', death: 'lid settles, last thread dissolves' },
  'atumpan': { scale: 1.1, arrival: 'clear', build: 'artefact manifestation: paired goblet drums angled on support, pegged skin heads, curved sticks hovering ready',
    idle: 'sticks tap alternating high/low tones, skin heads vibrate', attack: 'n/a (artefact: proverb rhythm pulses gold rings over Akan units)', death: 'sticks rest, drum tone fades' },
  'anansi': { scale: 1.3, arrival: 'dramatic', build: 'large spider on a web disc strung between two branch stubs, 8 articulated legs, expressive face, small story-chest beneath web',
    idle: 'legs pluck web strands in sequence, body sways, head tilts listening', attack: 'flicks two web lines that swap enemy positions, chuckle bob', death: 'climbs a thread upward and is gone, web sags empty' },
  'tano': { scale: 1.3, arrival: 'dramatic', build: 'strong man rising from a river disc with rocky source stones, water sheeting, crocodile circling the disc edge, lightning arc between raised fingers',
    idle: 'water ripples, crocodile circles, occasional small arc crackle', attack: 'raises hand, lightning strikes down the lane with river spray', death: 'sinks back into the river disc, crocodile submerges' },
  'asase-yaa': { scale: 1.6, arrival: 'cinematic', build: 'immense elder mother rising from a red-earth mound disc, yam vines sprouting around her, woven wrap cloth simulation, sprout particles',
    idle: 'slow breath, vines sway, sprouts open', attack: 'opens hands over lane, green-gold growth bloom heals and buffs', death: 'settles back into the mound, vines close gently over' },
  'nyame': { scale: 1.6, arrival: 'cinematic', build: 'NO body: forked nyame dua branch with rainwater pot on a courtyard disc, vast sun disc and rain-light shaft above, slow cloud ring; Gye Nyame motif once on a cloth banner at the base, correctly drawn',
    idle: 'rain threads fall through light into the pot, cloud ring drifts', attack: 'sky brightens, shield domes settle over all allies, light mote to hand', death: 'light shaft narrows and lifts, pot still, sky calm' }
};

// ---- balance helpers (same formula as cards.js) ----
function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }
function inBand(c) { var r = balanceRatio(c); return r >= 0.9 && r <= 1.1; }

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
  var problems = [], ids = {}, counts = {};
  CARDS.forEach(function (c) {
    if (ids[c.id]) problems.push('duplicate id ' + c.id);
    ids[c.id] = 1;
    counts[c.rarity] = (counts[c.rarity] || 0) + 1;
    if (c.faction !== 'Akan') problems.push(c.id + ': bad faction');
    if (!inBand(c)) problems.push(c.id + ': ratio ' + balanceRatio(c).toFixed(3) + ' out of band');
    if (!ART_SPEC[c.id]) problems.push(c.id + ': missing ART_SPEC');
    if (!MODEL_SPEC[c.id]) problems.push(c.id + ': missing MODEL_SPEC');
    c.keywords.forEach(function (k) {
      if (KEYWORDS.indexOf(k) < 0) problems.push(c.id + ': unknown keyword ' + k);
    });
  });
  ['Common','Rare','Epic','Legendary'].forEach(function (r) {
    if (counts[r] !== 2) problems.push(r + ' count ' + (counts[r] || 0) + ' != 2');
  });
  var spells = CARDS.filter(function (c) { return c.type === 'Spell'; }).length;
  var artefacts = CARDS.filter(function (c) { return c.type === 'Artefact'; }).length;
  if (spells !== 1) problems.push('Spell count ' + spells + ' != 1');
  if (artefacts !== 1) problems.push('Artefact count ' + artefacts + ' != 1');
  FUSIONS.forEach(function (f) {
    f.recipe.forEach(function (r) {
      if (!ids[r] && ['pegasus','charon','phoenix'].indexOf(r) < 0)
        problems.push('fusion ' + f.id + ': unknown ingredient ' + r);
    });
  });
  return problems;
}

return { FACTIONS: FACTIONS, VOICES: VOICES, CARDS: CARDS, byId: byId,
  FUSIONS: FUSIONS, ARENAS: ARENAS, ART_SPEC: ART_SPEC, MODEL_SPEC: MODEL_SPEC,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  inBand: inBand, emergenceFor: emergenceFor, validate: validate };
});
