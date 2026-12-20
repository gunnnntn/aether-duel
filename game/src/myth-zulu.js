// Aether Duel — expansion mythology: Zulu (amaZulu), 8 cards.
// Plain script like data.js / myth-norse-egypt-japan.js: attaches
// window.AD.MYTH_ZULU in the browser, module.exports under Node.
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
//               brief (geometry, materials, idle/attack/death motion). This
//               file intentionally ships specs, not a procedural builder:
//               human figures must be modelled to the art, not box-built.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validate() recomputes; table in docs/myth-zulu.md).
// Roster: Common 2, Rare 2, Epic 2, Legendary 2 = 6 Units + 1 Spell +
// 1 Artefact. Rarity is deck frequency, not lore rank.
//
// Respect / canon notes (full sourcing in docs/myth-zulu.md):
// - Zulu traditional religion is a LIVING tradition centred on the amadlozi
//   (ancestors); uNkulunkulu/uMvelinqangi is a remote creator/first ancestor,
//   not a thunder-throwing sky king. Depictions are dignified, never
//   caricature; no sacred rite, shrine (umsamo/isibaya), or ritual object is
//   turned into a game prop, and no isiZulu sacred text is baked into art.
// - Deliberately EXCLUDED: Tikoloshe and the human/seducer form of Impundulu
//   and Mamlambo-as-familiar. In living belief these belong to witchcraft-
//   accusation contexts (abathakathi familiars); using them as cute monsters
//   would be both inaccurate and harmful. Impundulu appears only in its
//   inyoni yezulu "bird of heaven" storm-bird form.
// - Names keep isiZulu orthography (uNkulunkulu, Nomkhubulwane, Inkanyamba);
//   card display names drop the initial vowel prefix only where the peer
//   catalogue style requires a short name, glossed in the doc.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_ZULU = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Zulu: { name: 'Zulu', god: 'Unkulunkulu', color: '#c96f2e',
    hero: { name: 'Suara Amadlozi', cost: 2,
      desc: 'Leluhur menjaga: unitmu terlemah dapat Perisai (-1 damage pertama) dan kristalmu terlemah sembuh 1. Tanpa unit: kristal terlemah sembuh 2.' } }
};

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) per legendary
// plus faction fallback. Lines are Indonesian (game language); do NOT fake
// isiZulu voice lines. Pronunciation guide lives in docs/myth-zulu.md.
var VOICES = {
  unkulunkulu:   { f: 82,  t: 'sine',     timbre: 'very old, quiet, unhurried elder; reed-bed wind under the voice, no thunder' },
  nomkhubulwane: { f: 220, t: 'sine',     timbre: 'young, clear, warm; soft rain and distant thunder, never shrill' },
  inkanyamba:    { f: 65,  t: 'sawtooth', timbre: 'sub-bass storm rumble through water; no roar, no hiss caricature' },
  impundulu:     { f: 392, t: 'triangle', timbre: 'sharp single bird cry + lightning crackle, brief' },
  Zulu:          { f: 147, t: 'triangle', timbre: 'grounded, warm, ceremonial restraint' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: reuses existing engine keys where behaviour matches; new keys
// (impunduluStrike, spellUthingo, artIsihlangu, inkanyambaPull,
// nomkhubulwaneRain, unkulunkuluOrigin) are flagged in docs/myth-zulu.md
// with the nearest existing fx as interim fallback.
var RAW = [
  // ---- Common (2) ----
  ['idlozi','Idlozi','Penjaga Keturunan','Zulu','Common','Unit',2,2,3,0.6,
    'Perisai leluhur: -1 damage pertama','shield',['shield'],'idlozi-ancestor',0.36,
    'Ia sudah pulang lebih dulu. Ia tetap menjaga pintu.'],
  ['ibutho-muda','Ibutho Muda','Perisai dan Iklwa','Zulu','Common','Unit',2,3,2,0.4,
    'Serangan pertama +1 damage','firstStrike',['buff'],'ibutho-warrior',0.36,
    'Perisainya maju selangkah. Iklwa-nya menyusul.'],
  // ---- Rare (2): 1 Unit + 1 Spell ----
  ['impundulu','Impundulu','Burung Langit','Zulu','Rare','Unit',4,4,4,1.6,
    'Terbang; tiba: petir 1 ke musuh segaris','impunduluStrike',['flying'],'impundulu-bird',0.40,
    'Sayapnya membuka, guntur menjawab.'],
  ['uthingo-lwenkosazana','Uthingo Lwenkosazana','Pelangi Putri Langit','Zulu','Rare','Spell',3,0,0,6.8,
    'Hujan berkat: kristal sembuh 3, unit segaris +1 HP','spellUthingo',['heal','buff'],'spell-rainbow-rain',0.46,
    'Pelangi bukan hiasan. Itu tanda hujan sudah berjanji.'],
  // ---- Epic (2): 1 Unit + 1 Artefact ----
  ['inkanyamba','Inkanyamba','Ular Awan Tornado','Zulu','Epic','Unit',6,5,7,2.2,
    'Pusaran air: tarik musuh ke jalurnya, 1 damage','inkanyambaPull',['pull'],'inkanyamba-serpent',0.44,
    'Kolam di bawah air terjun itu dalam. Jangan bangunkan isinya.'],
  ['isihlangu','Isihlangu','Perisai Kulit Sapi Agung','Zulu','Epic','Artefact',4,0,0,8.5,
    'Unit Zulu masuk dengan Perisai (-1 damage pertama)','artIsihlangu',['shield','buff'],'artefact-isihlangu',0.44,
    'Corak kulitnya menyebut resimennya sebelum ia bicara.'],
  // ---- Legendary (2) ----
  ['nomkhubulwane','Nomkhubulwane','Putri Langit, Ibu Hujan','Zulu','Legendary','Unit',7,4,7,4.8,
    'Hujan panen: kristal sembuh 3, unit segaris +1 ATK','nomkhubulwaneRain',['heal','buff'],'nomkhubulwane-rain',0.34,
    'Di mana pelanginya berhenti, ladang mulai bernapas.'],
  ['unkulunkulu','Unkulunkulu','Yang Tertua, dari Rumpun Alang','Zulu','Legendary','Unit',8,6,8,4.0,
    'Asal mula: bangkitkan unit Epic-mu yang gugur','unkulunkuluOrigin',['revive'],'unkulunkulu-reeds',0.34,
    'Semua yang hidup pernah patah dari alang yang sama.']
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
  { id: 'naga-aether',   recipe: ['inkanyamba', 'impundulu'],   minCombinedCost: 8, energyCost: 1,
    note: 'Zulu storm pair: tornado serpent + lightning bird = sky dragon' },
  { id: 'ksatria-eclipse', recipe: ['idlozi', 'charon'],        minCombinedCost: 5, energyCost: 1,
    note: 'Zulu x Underworld: ancestor guardian + ferryman of the dead' },
  { id: 'griffin-badai', recipe: ['impundulu', 'pegasus'],      minCombinedCost: 6, energyCost: 1,
    note: 'Zulu x Olympus: lightning bird + winged horse' }
];

// Arena theme spec. Palette fields match arenas.js ARENAS entries exactly
// (sky/fog/hemi/sun/fill/stone/marble/rock/trim/trimEmissive/rune/heart/
// heartEmissive/flame/flameLight/clouds/cloudOpacity/ambient/pillarH/lintel).
// Setting: uhlanga reed-bed at dawn below Drakensberg-like escarpment hills,
// a waterfall pool (KwaNogqaza/Howick allusion) far behind the opponent
// crystals. NOT a homestead, shrine, or ceremony ground.
var ARENAS = {
  uhlanga: {
    id: 'uhlanga', name: 'Rumpun Alang Uhlanga', unlock: 'Menang melawan kubu Zulu',
    sky: { low: [0.42, 0.30, 0.20], mid: [0.85, 0.58, 0.34], top: [0.45, 0.62, 0.72],
           sunDir: [0.55, 0.30, -0.78], sunCol: [1.0, 0.78, 0.50] },
    fog: { color: 0xc9a06a, near: 44, far: 135 },
    hemi: [0xffe2bc, 0x4a3a26, 1.05],
    sun: [0xffd9a0, 2.7, 24, 22, -26], fill: [0x7fb8a8, 0.5],
    stone: { h: 32, s: 22, l: 38 }, marble: '#6a5138', rock: { h: 28, s: 26, l: 28 },
    trim: 0xd8b078, trimEmissive: 0x3a2812, rune: '255,196,110',
    heart: 0xffb84d, heartEmissive: 0xc96f2e, flame: 0xffa040, flameLight: 0xffa040,
    clouds: 0xf0d8b8, cloudOpacity: 0.40, ambient: 'rain-mist', pillarH: 1.05, lintel: false,
    props: ['tall reed beds (uhlanga) massed on rim rocks, swaying, never in a lane',
            'waterfall + dark plunge pool far behind opponent crystals, mist sprites',
            'flat-topped escarpment hills silhouette ring, dawn rainbow arc very faint',
            'Nguni cattle-hide pattern band (brown/white/black) carved on pillar shafts',
            'clay pots and woven reed screens on rim plinths, no shrine/ritual objects'],
    pillars: 'warm sandstone, hide-pattern trim band, amber brazier flames; plinths sunk into floor, pillars on rim following lanes, never blocking crystals'
  }
};

// ---- 2D art briefs (painted panel, flat card, no baked text) ----
// Global: detailed epic-fantasy painting matching the approved sample,
// ONE clear subject + story moment, correct anatomy/hands, one light
// source, restrained saturation/glow, painterly texture, varied pose per
// card. Human figures: Black South African people drawn with specific,
// dignified features and varied skin tones — never caricature, never
// generic "tribal" costume mush. Regalia/beadwork must be checked against
// museum/photo reference before production; where unsure, simplify rather
// than invent sacred detail. No text, no pseudo-isiZulu lettering.
var ART_SPEC = {
  'idlozi': 'Elder ancestor shade, translucent warm amber-grey, standing protectively at a homestead doorway at dusk, one hand raised in blessing/guard, small green snake resting unharmed nearby (ancestors visiting as snakes in some accounts). Serene, not ghost-horror, no chains/shrouds.',
  'ibutho-muda': 'Young amabutho warrior mid-advance, tall oval isihlangu oxhide shield (brown/white Nguni pattern) covering his left side, short iklwa stabbing spear in right hand, beadwork neck ring, determined expression. Dynamic three-quarter pose, dust at feet.',
  'impundulu': 'Man-sized storm bird in flight over dark summer thunderheads: near-black iridescent plumage, long beak, long thin legs, sharp talons trailing small lightning arcs. Bird form ONLY — no human form. Wings raised, rain slanting below.',
  'uthingo-lwenkosazana': 'Spell panel: rainbow arc (uthingo lwenkosazana, "rainbow of the princess") over green reed-bed and sorghum/millet fields after rain, sun breaking through, wet earth steaming. No figure, no text.',
  'inkanyamba': 'Huge serpent rising from the dark plunge pool below a tall waterfall (KwaNogqaza/Howick allusion), body coiling up into a tornado funnel of cloud, horse-like head with crest/mane, hail and spray. One head in the painting; six fainter head-shadows in the storm cloud nod to the seven-headed Howick variant without copying Hydra.',
  'isihlangu': 'Artefact panel: single tall oval isihlangu shield standing upright on a wooden rest, brown/white/black Nguni oxhide pattern, central wooden stick, soft dawn light, reed-bed bokeh behind. Object study, no hands, no text.',
  'nomkhubulwane': 'Young woman standing in gentle rain above green fields, rainbow arcing behind her like a sash, rain beading on skin and beadwork, sorghum heads at her feet, calm benevolent expression, dignified full dress (no sexualisation). Tradition gives her no fixed iconography and calls her a shapeshifter — this is an artistic interpretation, labelled as such in docs.',
  'unkulunkulu': 'Very old first ancestor emerging waist-deep from a vast primordial reed-bed (uhlanga) at first dawn, reeds parting around him, first people and cattle as small distant silhouettes breaking from reeds behind. Quiet, immense, gentle — NOT a lightning sky-king, no throne, no weapon.'
};

// ---- 3D emergence briefs (living form out of the card, matching art) ----
// Global: base at y=0 on lane slot, faces +Z, contact shadow, idle alive
// (breath/sway/blink/cloth), rarity scales size/drama (common simple,
// rare clear, epic dramatic, legendary cinematic zoom-shake). Human
// figures need properly modelled bodies/hands/faces matching the painting;
// do not ship boxy/spherical placeholder people.
var MODEL_SPEC = {
  'idlozi': { scale: 0.85, arrival: 'simple', build: 'translucent elder figure, soft amber rim light, green snake coiled at base',
    idle: 'slow breath, slight sway, snake tongue flicks', attack: 'raised-hand ward pulse, amber ring', death: 'dissolves upward into warm motes' },
  'ibutho-muda': { scale: 0.85, arrival: 'simple', build: 'young warrior, isihlangu shield left arm, iklwa right hand, bead neck ring',
    idle: 'shield bounce on beat, weight shift', attack: 'shield shove then short iklwa thrust', death: 'kneels, shield planted, fades' },
  'impundulu': { scale: 1.1, arrival: 'clear', build: 'large black iridescent bird, long beak/legs, talons with lightning arcs, feather cards on wings',
    idle: 'hover flap, head turns, talon crackle', attack: 'dive with lightning strike to lane', death: 'bursts into feathers + dying thunder rumble' },
  'uthingo-lwenkosazana': { scale: 1.1, arrival: 'clear', build: 'spell manifestation: rainbow arc + rain curtain over target lane, green sprout particles',
    idle: 'rain shimmer, arc pulse', attack: 'n/a (spell: heal bloom on crystal + lane)', death: 'arc fades, last rain drops' },
  'inkanyamba': { scale: 1.3, arrival: 'dramatic', build: 'serpent body coiling from a water disc, horse-like crested head, tornado funnel of cloud/spray around upper body',
    idle: 'coil undulation, funnel rotation, spray particles', attack: 'funnel lurches, pulls enemy unit, hail burst', death: 'collapses back into pool disc, funnel unravels' },
  'isihlangu': { scale: 1.3, arrival: 'dramatic', build: 'artefact manifestation: tall oval oxhide shield on wooden rest, hide pattern texture, amber edge glow',
    idle: 'slow rotate, pattern sheen', attack: 'n/a (artefact: shield ring pulses over Zulu units on summon)', death: 'settles, glow dies' },
  'nomkhubulwane': { scale: 1.6, arrival: 'cinematic', build: 'young woman, beadwork, rainbow sash arc behind shoulders, rain particle veil, sorghum at base',
    idle: 'gentle sway, rain falls around her only, sash shimmer', attack: 'raises hands, rain intensifies, green-gold bloom heals/buffs lane', death: 'steps back into rainbow, rain stops' },
  'unkulunkulu': { scale: 1.6, arrival: 'cinematic', build: 'immense elder rising from a reed-bed disc, reeds parting and swaying, dawn backlight, small cattle/people silhouettes in reeds',
    idle: 'near-still, reeds sway, slow breath', attack: 'opens hands, reeds part, fallen epic ally rises from reed disc', death: 'sinks slowly back into reeds, dawn light dims' }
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
    if (c.faction !== 'Zulu') problems.push(c.id + ': bad faction');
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
      if (!ids[r] && ['charon','pegasus'].indexOf(r) < 0)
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
