// Aether Duel — expansion mythology: FILIPINO (8 cards).
// Plain script like data.js/arenas.js/models.js: attaches
// window.AD.MYTH_FILIPINO in the browser, module.exports under Node.
// Coordinator integration (this module modifies nothing else):
//   CARDS    -> append to catalogue (fields match game/src/cards.js exactly).
//               Art paths are placeholders: assets/art/<slug>.jpg (raw panel),
//               assets/cards/<slug>.jpg (framed, UI-typeset text). No art
//               files are shipped by this module; ART_SPECS is the brief.
//   FACTIONS -> merge into data.js FACTIONS (hero power included).
//   VOICES   -> merge into audio.js VOICES map ({f,t} shape + character note).
//   ARENAS   -> palette fields match arenas.js ARENAS entries exactly;
//               `props`/`pillars` say what to build on the rim/plinth system.
//   FUSIONS  -> recipes into the EXISTING fusion pool (no new fusion cards,
//               so the roster stays exactly 8); same shape as cards.js
//               FUSIONS {id,recipe,minCombinedCost,energyCost}.
//   buildModel(slug, THREE) -> living procedural 3D model matching the 2D
//               spec, models.js contract: THREE.Group, base y=0, faces +Z,
//               userData {idle(t), parts, meta}. No BoxGeometry anywhere.
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-filipino.md). Roster: Common 2 / Rare 2 / Epic 2 / Legendary 2
// = 6 Units + 1 Spell + 1 Artefact. Rarity is deck frequency, not lore
// rank (the aswang is Common because it is an umbrella of many night
// beings; Bathala/Bakunawa are Legendary because they end games).
//
// RESEARCH RULE (Gun): canonical forms researched before art/model.
// RESEARCH[id] + ART_SPECS[id] record form, head/body/limbs, clothing,
// weapons, symbols, colours, variants, respectful limits, must-not-change.
// "Filipino mythology" is NOT one system: Bathala/Mayari are Tagalog (with
// a Kapampangan sun-moon tale), Apolaki is Pangasinan/Kapampangan first,
// Bakunawa is Visayan/Bicolano, aswang/duwende are widespread folklore.
// Variants are labelled, never silently merged. Depictions are dignified:
// no caricature, no gore, no sacred text or fake baybayin baked into art,
// no copied tribal tattoo patterns, no Philippine-flag sun emblem.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_FILIPINO = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Filipino: { name: 'Filipino', god: 'Bathala', color: '#e8b13c',
    hero: { name: 'Berkat Kaluwalhatian', cost: 2,
      desc: 'Sembuhkan kristalmu terlemah 2 dan unitmu terlemah +1 HP. Tanpa unit: sembuhkan kristal 3.' } }
};
var HERO_POWERS = { Filipino: FACTIONS.Filipino.hero };

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) per legendary,
// per epic, and faction fallback. Timbre notes are direction, not accent
// caricature: no mock Filipino accent, ever.
var VOICES = {
  bathala:  { f: 82,  t: 'sine',     character: 'deep, calm creator; slow, warm, distant like sky' },
  bakunawa: { f: 65,  t: 'sawtooth', character: 'vast sea-serpent rumble, wet echo, unhurried' },
  mayari:   { f: 220, t: 'sine',     character: 'soft clear alto, moonlit, gentle bell overtone' },
  apolaki:  { f: 147, t: 'triangle', character: 'bright warrior tenor, noon-sun confidence' },
  aswang:   { f: 98,  t: 'sine',     character: 'quiet neighbour by day, low night whisper; no shrieking' },
  duwende:  { f: 185, t: 'square',   character: 'small gruff elder, polite but easily offended' },
  Filipino: { f: 165, t: 'triangle', character: 'warm archipelago storytelling, unhurried' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses existing engine keys where behaviour matches (healCrystal,
// lifesteal, freezeLane, artHelm, zeusLane). New keys flagged for engine:
// mayariMoon (heal+freeze1), bathalaCreate (heal4+draw1), apolakiSun
// (2-damage lane; zeusLane fallback deals 3 and would overperform); nearest
// fallback noted in docs/myth-filipino.md.
var RAW = [
  ['duwende','Duwende','Penjaga Gundukan','Filipino','Common','Unit',2,1,4,0.6,
    'Tabi-tabi po: sembuhkan kristal 2','healCrystal',['heal'],'duwende-mound',0.48,
    'Ucapkan tabi-tabi po sebelum lewat. Ia mendengar sopan santun.'],
  ['aswang','Aswang','Tetangga Malam','Filipino','Common','Unit',2,2,3,0.7,
    'Berubah wujud: hisap nyawa (lifesteal)','lifesteal',['lifesteal','heal'],'aswang-dog',0.42,
    'Siang ia tetangga biasa. Malam, jangan ikuti bayangannya.'],
  ['gerhana-tujuh-bulan','Gerhana Tujuh Bulan','Bulan yang Ditelan','Filipino','Rare','Spell',4,0,0,8.4,
    'Bekukan satu jalur musuh 1 ronde','freezeLane',['freeze'],'spell-eclipse-moons',0.38,
    'Pukul panci dan gendang. Bulan harus kembali malam ini.'],
  ['anting-anting','Anting-Anting','Jimat Pelindung','Filipino','Rare','Artefact',4,0,0,8.4,
    'Unitmu tak bisa ditarget spell','artHelm',['spell-immune','shield'],'artefact-anting',0.46,
    'Kecil di leher, besar keberaniannya.'],
  ['mayari','Mayari','Penguasa Malam','Filipino','Epic','Unit',6,4,7,3.0,
    'Cahaya bulan: sembuhkan kristal 3, bekukan 1 unit','mayariMoon',['heal','freeze'],'mayari-moon',0.34,
    'Cahayanya lebih lembut, tapi malam tetap miliknya.'],
  ['apolaki','Apolaki','Penguasa Siang','Filipino','Epic','Unit',6,6,5,2.2,
    'Terik siang: 2 damage ke satu jalur','apolakiSun',['buff'],'apolaki-sun',0.34,
    'Siang adalah takhtanya. Berani adalah syarat masuknya.'],
  ['bathala','Bathala','Sang Pencipta','Filipino','Legendary','Unit',8,5,8,5.0,
    'Penciptaan: sembuhkan kristal 4, tarik 1 kartu','bathalaCreate',['heal','draw'],'bathala-creator',0.32,
    'Dari langit tertinggi, ia membentuk dunia dan manusia.'],
  ['bakunawa','Bakunawa','Penelan Bulan','Filipino','Legendary','Unit',8,7,7,3.6,
    'Gerhana: bekukan satu jalur musuh','freezeLane',['freeze'],'bakunawa-serpent',0.40,
    'Enam bulan sudah hilang. Yang terakhir jangan sampai lepas.']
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

// Fusion recipes (invented cross-mythology combinations, labelled as such)
// into the existing 6-card fusion pool. No new fusion cards/art slots.
var FUSIONS = [
  { id: 'ksatria-eclipse', recipe: ['mayari', 'apolaki'], minCombinedCost: 10, energyCost: 1,
    note: 'Filipino sun + moon: the day/night rulers reconciled as Eclipse Knight (invented)' },
  { id: 'leviathan-es', recipe: ['bakunawa', 'kraken'], minCombinedCost: 11, energyCost: 1,
    note: 'Filipino moon-serpent x Sea deep king (invented)' },
  { id: 'naga-aether', recipe: ['bakunawa', 'phoenix'], minCombinedCost: 10, energyCost: 1,
    note: 'Filipino eclipse serpent x Olympus fire bird (invented)' }
];

// Arena: Kaluwalhatian sky over a balete tree and rice-terrace steps.
// Palette fields match arenas.js exactly; pillars stay on the rim following
// the lanes, plinths sunk into the floor, never in a lane or before a
// crystal (arenas.js seating rules). No baybayin glyphs, no flag emblem.
var ARENAS = {
  kaluwalhatian: {
    id: 'kaluwalhatian', name: 'Langit Kaluwalhatian', unlock: 'Menang melawan kubu Filipino',
    sky: { low: [0.14, 0.20, 0.38], mid: [0.42, 0.48, 0.66], top: [0.98, 0.78, 0.48],
           sunDir: [-0.5, 0.32, -0.8], sunCol: [1.0, 0.84, 0.52] },
    fog: { color: 0x35466a, near: 42, far: 130 },
    hemi: [0xffe6bc, 0x24304a, 1.05],
    sun: [0xffd9a0, 3.0, -22, 24, -26], fill: [0x9fc4e8, 0.5],
    stone: { h: 96, s: 12, l: 38 }, marble: '#3e4c42', rock: { h: 110, s: 16, l: 28 },
    trim: 0xd9a83f, trimEmissive: 0x5a3805, rune: '255,220,150',
    heart: 0xffc85e, heartEmissive: 0xd88a1e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xf4e2c8, cloudOpacity: 0.45, ambient: 'wisps', pillarH: 1.06, lintel: true,
    props: ['great balete tree silhouette with hanging roots behind opponent crystals (rim only)',
            'stepped rice-terrace terraces on far rim rocks, water catching dusk light',
            'bamboo grove clusters at floor edge, bahay kubo stilt-house silhouette far left rim',
            'arc of seven small moons in sky band, the seventh partly eclipsed (Buyser tale, labelled)'],
    pillars: 'dark volcanic stone with gold kalumbiga-style banding (abstract rings, no script), ' +
             'bamboo-tube braziers; lintel pair frames the balete canopy'
  }
};
var ARENA_LIST = [{ id: 'kaluwalhatian', name: ARENAS.kaluwalhatian.name,
  unlock: ARENAS.kaluwalhatian.unlock }];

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
    if (!RESEARCH[c.id]) problems.push(c.id + ' missing research');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    counts.rarity[c.rarity] = (counts.rarity[c.rarity] || 0) + 1;
    counts.type[c.type] = (counts.type[c.type] || 0) + 1;
  });
  if (CARDS.length !== 8) problems.push('roster not 8');
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (r) {
    if (counts.rarity[r] !== 2) problems.push(r + ' count ' + counts.rarity[r]);
  });
  if (counts.type.Spell !== 1 || counts.type.Artefact !== 1 || counts.type.Unit !== 6)
    problems.push('type split wrong ' + JSON.stringify(counts.type));
  if (!HERO_POWERS.Filipino || !VOICES.Filipino || !ARENAS.kaluwalhatian)
    problems.push('missing hero/voice/arena');
  if (!FUSIONS.length) problems.push('missing fusions');
  return problems;
}

// ---- Research sheet. Sources cited fully in docs/myth-filipino.md. ----
var RESEARCH = {
  duwende: { form: 'Small house/mound spirit of Filipino folklore; name from Spanish duende, layered over older nuno sa punso (old one of the anthill/termite mound)',
    head: 'small elderly human head, beard (nuno form)', body: 'knee-to-waist-high human-like body',
    limbs: 'human arms/legs, bare feet', clothing: 'plain farmer-like clothes, wide hat in many tellings',
    weapons: 'none; offence brings swelling/illness in tales', symbols: 'anthill/termite mound (punso), old tree, house corner',
    colours: 'earth brown, mound tan; white/red/black temperaments by region (colour codes vary, do not treat as fixed)',
    variants: 'white helpful / black mischievous in some regions, reversed in others; diwindi (Cebuano), kaibaan (Ilocos)',
    limits: 'living folk belief; courtesy figure (tabi-tabi po), not a cute garden gnome, no European gnome costume copy',
    mustNotChange: 'tiny elder + mound + wide hat; scale reads small against the mound' },
  aswang: { form: 'Umbrella term for feared night beings (Visayas strongest, esp. Capiz in popular imagination): shapeshifter, ghoul, witch-like being; ordinary person by day',
    head: 'human by day; large black dog/bird/pig forms at night (dog chosen here, labelled one form)',
    body: 'lean human by day, animal at night', limbs: 'human or animal by form; long tongue in some accounts',
    clothing: 'ordinary neighbour clothes by day', weapons: 'none shown; predation is never depicted',
    symbols: 'night, inverted reflection in eyes in folklore, garlic/vinegar as wards',
    colours: 'near-black night form, amber eyes, deep indigo night',
    variants: 'manananggal (separating upper body), mandurugo, sigbin, tiktik/wakwak bird forms — distinct beings, not merged here',
    limits: 'NO gore, NO pregnant victims, NO viscera; manananggal reserved for a later wave with its own brief; do not stigmatise any real province/people',
    mustNotChange: 'ordinary-by-day / black-dog-by-night duality must read in one image (shadow does the work)' },
  'gerhana-tujuh-bulan': { form: 'Spell from Buyser 1913 Cebuano tale: Bathala made seven moons, Bakunawa swallowed six, people beat drums/pots/mortars to frighten it into releasing the last',
    head: 'none (spell)', body: 'seven moons in an arc, one darkening in eclipse', limbs: 'none',
    clothing: 'none', weapons: 'communal noise: drums, gongs, pots, bamboo tubes (tiny silhouettes below)',
    symbols: 'seven moons, bamboo marks on the last moon, eclipse shadow',
    colours: 'indigo night, pale gold moons, eclipse copper-red rim',
    variants: 'older records (1637/1711 dictionaries) know only the eclipse-swallowing serpent; seven moons are early-1900s print, labelled as such',
    limits: 'label the tale date in docs/flavour; do not present as precolonial scripture',
    mustNotChange: 'seven moons, one eclipsed, tiny noise-making crowd below' },
  'anting-anting': { form: 'Filipino amulet (agimat): flat round/triangular/cross pendant, sky-stone, fulgurite fang, mutya, inscribed garment; syncretic folk-Catholic + older Southeast Asian ornament tradition',
    head: 'none (artefact)', body: 'round gold-toned pendant on a cord', limbs: 'none',
    clothing: 'worn at neck or sewn into clothing', weapons: 'none; believed protection (virtud/galing)',
    symbols: 'abstract sun-and-moon engraving INVENTED for the game; real examples often bear Latin words/figures',
    colours: 'aged gold, dark cord, warm glow',
    variants: 'cross form, triangular form, stone/fulgurite/mutya forms — pendant chosen, labelled generic',
    limits: 'living folk-Catholic practice: NO Latin prayer text, NO cross, NO saint image, NO orasyon book; generic pendant only',
    mustNotChange: 'plain round pendant, abstract engraving, no readable text or sacred image' },
  mayari: { form: 'Moon goddess: Kapampangan tale (Fansler 1921) daughter of Bathala, sister of Apolaki the sun, rules the night; Jocano 1968 Tagalog list: daughter of Bathala by a mortal wife, sisters Hana (morning) and Tala (stars)',
    head: 'young woman, long black hair; Kapampangan tale: one eye injured in the siblings fight, hence softer light — depicted as one side in softer shadow, NO wound',
    body: 'dignified female figure', limbs: 'human arms, open welcoming gesture',
    clothing: 'baro (sleeved jacket) + saya/tapis wrap skirt in indigo and silver-white, gold kalumbiga armlets',
    weapons: 'none; crescent moon light', symbols: 'crescent/full moon disc behind her, stars',
    colours: 'indigo, silver-white, pale gold', variants: 'Jocano version has no fight and no injured eye; early Spanish records name no Mayari — both labelled',
    limits: 'dignified, fully clothed, no pin-up fantasy, no copied tribal tattoo',
    mustNotChange: 'moon disc, baro+saya silhouette, long black hair, gold armlets' },
  apolaki: { form: 'Pangasinan war god (Aduarte 1640, called on for war/voyages/trade, mountain Apo Laki) AND Kapampangan sun who shares rule with Mayari (Fansler 1921); Jocano 1968 merges: Tagalog sun god, patron of fighters',
    head: 'young warrior man, putong headcloth', body: 'strong human figure',
    limbs: 'human arms, one raised toward the sun', clothing: 'red kanggan/baro (red = chief/warrior rank), bahag/tapis wrap, gold ornaments',
    weapons: 'short bolo blade at waist (generic; kampilan is Moro/Mindanao and is NOT borrowed here)',
    symbols: 'plain sun disc with generic rays behind him — explicitly NOT the Philippine-flag eight-ray sun',
    colours: 'sun gold, warrior red, bronze', variants: 'son of Bathala (Kapampangan) vs son of Dumakulem+Anagolay (Jocano) — card text claims neither',
    limits: 'no Greek Apollo armour/laurel (name resemblance is coincidence), no flag emblem, dignified warrior',
    mustNotChange: 'sun disc, red warrior clothing, putong, gold' },
  bathala: { form: 'Supreme creator of the ancient Tagalogs (Loarca 1582, Plasencia 1589, Boxer Codex c.1590, Chirino 1604: Bathala Maykapal, the Maker); dwells in Kaluwalhatian, rules through anito intermediaries; name from Sanskrit bhattara, noble lord',
    head: 'dignified elder man, calm, putong headcloth', body: 'tall robed figure above clouds',
    limbs: 'human arms, one open in blessing/creation gesture (generic, not a copied religious pose)',
    clothing: 'white-and-gold baro, long wrap, gold necklaces/armlets (precolonial goldwork)',
    weapons: 'none; thunder/flood/fire/earthquake in later summaries — shown only as distant sky light',
    symbols: 'sky, clouds, bamboo grove below, dawn light; tigmamanukan omen-bird association is confused in chronicles, so no bird is claimed canonical',
    colours: 'white, gold, dawn sky blue', variants: 'Maykapal/Lumikha/Molayri titles; family (Mayari/Tala/Hana, or Apolaki) is later tradition, not in early records',
    limits: 'highest deity, still honoured in folk belief: serene and distant, never mocked, never a Zeus clone with lightning bolt in hand',
    mustNotChange: 'elder creator above clouds, white/gold, open hand, no weapon' },
  bakunawa: { form: 'Visayan/Bicolano giant serpent that swallows the moon causing eclipses (Mentridas dictionary 1637: serpent swallowing the moon); seven-moons tale Buyser 1913; movements used as geomantic calendar in babaylan ritual per summaries',
    head: 'serpent/dragon head, red tongue, vast mouth (scaled down, no gore)', body: 'colossal python-like sea serpent, coiled',
    limbs: 'fins; wings in NCCA/Sagisag Kultura description (giant sawá with wings, red tongue, mouth like a lake) — small wings included, labelled variant',
    clothing: 'none', weapons: 'swallowing the moon (eclipse)', symbols: 'moon held in coils, sea, eclipse shadow, bamboo marks on moon',
    colours: 'deep teal-green scales, pale belly, red tongue, moon-gold',
    variants: 'Tagalog counterpart Laho (from Rahu); Naga syncretisation; sea-turtle sister in one Cebuano account',
    limits: 'majestic not horror-gore; moon in coils, not chewed; no human prey shown',
    mustNotChange: 'giant coiled sea serpent + moon + red tongue; reads eclipse, not generic dragon' }
};

// ---- 2D art briefs (raw panel, tall portrait, subject mid-frame; text is
// typeset by UI, never baked). Palette shared: indigo night / sun gold /
// balete green / volcanic stone, brown skin tones, gold ornaments. ----
var ART_SPECS = {
  duwende: { composition: 'tiny elder standing before a termite mound taller than him, wide hat, hands raised in polite warning, balete roots behind, fireflies',
    palette: ['#6e5234', '#a8895c', '#2e4a34', '#ffd98a'], must: ['mound bigger than figure', 'wide hat', 'beard'],
    mustNot: ['garden gnome', 'pointy European hat', 'cute chibi proportions'] },
  aswang: { composition: 'ordinary neighbour woman in plain baro at dusk doorway, her long shadow on the wall is a large black dog with amber eyes; garlic braid by the door',
    palette: ['#1c2438', '#3a4666', '#e8b13c', '#8a6a52'], must: ['human figure calm', 'dog-shaped shadow', 'dusk'],
    mustNot: ['gore', 'fangs dripping', 'pregnant victim', 'separated body (that is manananggal)'] },
  'gerhana-tujuh-bulan': { composition: 'arc of seven moons over sea and village roofs, sixth dark, seventh half-eclipsed copper, tiny crowd below beating pots and drums, bamboo silhouette',
    palette: ['#141c34', '#f4e2b8', '#c86a3c', '#2e4a34'], must: ['exactly seven moons', 'one eclipsed', 'crowd with pots/drums'],
    mustNot: ['readable text', 'modern city', 'horror face in moon'] },
  'anting-anting': { composition: 'still life: round aged-gold pendant on dark cord over woven mat, abstract sun-moon engraving, warm side light, soft glow',
    palette: ['#d9a83f', '#6e5234', '#2c2118', '#ffe6bc'], must: ['round pendant', 'cord', 'abstract engraving'],
    mustNot: ['Latin text', 'cross', 'saint image', 'fake script'] },
  mayari: { composition: 'Mayari standing on cloud terrace, great pale moon disc behind her, indigo baro and silver saya flowing, gold armlets, stars, one side of face in softer shadow',
    palette: ['#232c52', '#e8ecf4', '#d9a83f', '#8a5e40'], must: ['moon disc', 'baro+saya', 'long black hair', 'gold armlets'],
    mustNot: ['wound/eye gore', 'revealing fantasy outfit', 'tattoo patterns'] },
  apolaki: { composition: 'Apolaki on mountain ridge at noon, plain sun disc with generic rays behind him, red kanggan, putong, bolo at waist, gold ornaments, sea far below',
    palette: ['#f2b33d', '#b83a2a', '#8a5e40', '#3fa7d6'], must: ['sun disc', 'red warrior cloth', 'putong'],
    mustNot: ['flag eight-ray sun', 'Greek armour', 'laurel wreath'] },
  bathala: { composition: 'Bathala serene above dawn clouds, white-and-gold baro, open hand, bamboo grove and archipelago far below, distant soft thunder light, no weapon',
    palette: ['#f6efe2', '#d9a83f', '#7fb2d9', '#2e4a34'], must: ['elder above clouds', 'white/gold', 'open hand'],
    mustNot: ['lightning bolt in hand', 'Zeus beard clone', 'throne of skulls', 'mockery'] },
  bakunawa: { composition: 'colossal teal sea serpent coiled around the full moon above night sea, red tongue, small wings, bamboo marks on moon face, village lights tiny below',
    palette: ['#14424a', '#2e8a92', '#c83a2e', '#f4e2b8'], must: ['serpent coils around moon', 'red tongue', 'sea below'],
    mustNot: ['moon being chewed/gore', 'human prey', 'European dragon horns/wings as main read'] }
};

// ---- 3D model specs, derived from RESEARCH + ART_SPECS palette. ----
var MODEL_SPECS = {
  duwende: { plan: 'small-elder', skin: 0x9a6a4a, cloth: 0x6e5234, hair: 0xb8b0a0, hat: 0xa8895c, mound: 0x8a6e4a, aura: 0xffd98a },
  aswang: { plan: 'shadow-dog', skin: 0x8a6a52, cloth: 0x3a4666, hair: 0x1c1610, shadow: 0x141824, eyes: 0xe8b13c, aura: 0x8a9ac8 },
  'gerhana-tujuh-bulan': { plan: 'spell-moons', moon: 0xf4e2b8, eclipse: 0xc86a3c, aura: 0xffd98a },
  'anting-anting': { plan: 'artefact-pendant', gold: 0xd9a83f, cord: 0x2c2118, aura: 0xffe6bc },
  mayari: { plan: 'moon-goddess', skin: 0x9a6a4a, cloth: 0x2c3566, skirt: 0xd8dce8, hair: 0x14100e, gold: 0xd9a83f, moon: 0xe8ecf4, aura: 0xc8d4f4 },
  apolaki: { plan: 'sun-warrior', skin: 0x8a5e40, cloth: 0xb83a2a, wrap: 0x6e3a2a, hair: 0x1c1610, gold: 0xd9a83f, sun: 0xf2b33d, aura: 0xffc85e },
  bathala: { plan: 'creator', skin: 0x9a6a4a, cloth: 0xf6efe2, trim: 0xd9a83f, hair: 0xd8d2c4, aura: 0xffe6bc },
  bakunawa: { plan: 'moon-serpent', body: 0x1c5a62, belly: 0x9ac8c0, tongue: 0xc83a2e, moon: 0xf4e2b8, aura: 0x7fd4d8 }
};
var RARITY_SCALE = { Common: 0.85, Rare: 1.1, Epic: 1.3, Legendary: 1.6 };

// Procedural builder: shaped ellipsoid/lathe/tube/segment forms only.
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec || !THREE) return null;
  var anim = [], parts = {}, meshes = 0;
  var root = new THREE.Group(); root.name = 'myth-filipino-' + id;
  function mat(c, o) { o = o || {};
    return new THREE.MeshStandardMaterial({ color: c,
      roughness: o.rough != null ? o.rough : 0.65, metalness: o.metal || 0,
      emissive: o.emissive || 0x000000, emissiveIntensity: o.ei || 0,
      transparent: !!o.opacity, opacity: o.opacity || 1,
      side: o.side ? THREE.DoubleSide : THREE.FrontSide }); }
  function add(parent, geo, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.scale.set(sx != null ? sx : 1, sy != null ? sy : 1, sz != null ? sz : 1);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    m.castShadow = true; m.receiveShadow = true; parent.add(m); meshes++;
    return m; }
  var SPH = new THREE.SphereGeometry(1, 18, 13),
      CONE = new THREE.ConeGeometry(1, 1, 14),
      TOR = new THREE.TorusGeometry(1, 0.1, 10, 40);
  function ell(p, m, x, y, z, sx, sy, sz, rx, ry, rz) {
    return add(p, SPH, m, x, y, z, sx, sy, sz, rx, ry, rz); }
  function seg(p, a, b, r1, r2, m) {
    var va = new THREE.Vector3(a[0], a[1], a[2]), vb = new THREE.Vector3(b[0], b[1], b[2]);
    var d = vb.clone().sub(va), len = d.length();
    var mesh = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, 10), m);
    mesh.position.copy(va).add(vb).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    mesh.castShadow = true; p.add(mesh); meshes++; return mesh; }
  function tube(p, pts, r, m) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]); }));
    var mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, r, 9, false), m);
    mesh.castShadow = true; p.add(mesh); meshes++; return mesh; }
  function lathe(p, profile, m, x, y, z, sx, sy, sz) {
    var geo = new THREE.LatheGeometry(profile.map(function (q) {
      return new THREE.Vector2(q[0], q[1]); }), 26);
    return add(p, geo, m, x, y, z, sx, sy, sz); }
  function grp(p, x, y, z) { var g = new THREE.Group();
    g.position.set(x || 0, y || 0, z || 0); if (p) p.add(g); return g; }
  function aura(color, radius, height) {
    var n = 40, pos = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * radius; pos[i * 3 + 1] = (i % 7) / 7 * height;
      pos[i * 3 + 2] = Math.sin(a) * radius; }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    var pts = new THREE.Points(g, new THREE.PointsMaterial({
      color: color, size: 0.055, transparent: true, opacity: 0.85 }));
    pts.position.y = 0.12; root.add(pts); parts.aura = pts;
    anim.push(function (t) { pts.rotation.y = t * 0.5;
      pts.position.y = 0.12 + Math.sin(t * 1.7) * 0.05; }); }
  function disc(p, color, x, y, z, r, emissive) { // sun/moon disc + soft rim
    var d = ell(p, mat(color, { emissive: emissive || color, ei: 0.55, rough: 0.4 }),
      x, y, z, r, r, r * 0.16);
    add(p, TOR, mat(color, { emissive: color, ei: 0.35, opacity: 0.7 }),
      x, y, z, r * 1.04, r * 1.04, 1);
    return d; }
  function humanoid(o) { // o: skin, cloth, skirt, hair, female, beard, hat, putong, gold, armUp, small, float
    var s = o.small ? 0.62 : 1, g = grp(root, 0, o.float ? 0.35 : 0, 0);
    g.scale.set(s, s, s); parts.body = g;
    var skinM = mat(o.skin, { rough: 0.6 }), clothM = mat(o.cloth, { rough: 0.85 }),
        skirtM = mat(o.skirt || o.cloth, { rough: 0.85 }), hairM = mat(o.hair, { rough: 0.9 }),
        goldM = mat(o.gold || 0xd9a83f, { metal: 0.75, rough: 0.35 });
    // saya/tapis skirt or wrap: lathe flare, never a box
    lathe(g, [[0.42, 0.02], [0.4, 0.3], [0.27, 0.72], [0.26, 0.95]], skirtM, 0, 0, 0, 1, 1, 0.82);
    // baro torso
    lathe(g, [[0.27, 0], [0.3, 0.3], [0.32, 0.52], [0.17, 0.66]], clothM, 0, 0.88, 0, 1, 1, 0.8);
    if (o.trim) add(g, TOR, goldM, 0, 1.18, 0, 0.3, 0.3, 1, Math.PI / 2); // gold sash band
    [-1, 1].forEach(function (sd) { // arms; sleeves = cloth upper, skin forearm
      var up = o.armUp && sd > 0;
      var hand = up ? [sd * 0.52, 1.95, 0.08] : [sd * 0.55, 0.95, 0.12];
      seg(g, [sd * 0.3, 1.42, 0], [sd * 0.48, up ? 1.68 : 1.18, 0.05], 0.1, 0.075, clothM);
      seg(g, [sd * 0.48, up ? 1.68 : 1.18, 0.05], hand, 0.065, 0.05, skinM);
      ell(g, skinM, hand[0], hand[1], hand[2], 0.07, 0.09, 0.07);
      if (o.gold) add(g, TOR, goldM, sd * 0.47, up ? 1.62 : 1.22, 0.05, 0.09, 0.09, 1, 0.4, 0, sd * 0.5); // kalumbiga
    });
    var head = grp(g, 0, 1.78, 0); parts.head = head;
    ell(head, skinM, 0, 0, 0, 0.21, 0.25, 0.22);
    if (o.female) { // long black hair falling behind shoulders
      ell(head, hairM, 0, 0.1, -0.1, 0.23, 0.24, 0.2);
      lathe(g, [[0.24, 0], [0.27, 0.4], [0.2, 0.8]], hairM, 0, 0.95, -0.2, 1, 1, 0.55);
    } else {
      ell(head, hairM, 0, 0.14, -0.04, 0.22, 0.16, 0.22);
    }
    if (o.beard) ell(head, hairM, 0, -0.2, 0.1, 0.17, 0.24, 0.14);
    if (o.putong) { add(head, TOR, mat(o.putong, { rough: 0.85 }), 0, 0.16, 0, 0.23, 0.23, 1, Math.PI / 2.3);
      ell(head, mat(o.putong, { rough: 0.85 }), 0.2, 0.3, 0, 0.09, 0.16, 0.06, 0, 0, -0.5); }
    if (o.hat) { lathe(head, [[0.02, 0.3], [0.2, 0.16], [0.46, 0.02], [0.48, -0.02]],
      mat(o.hat, { rough: 0.9 }), 0, 0.12, 0); }
    if (o.gold) add(g, TOR, goldM, 0, 1.5, 0.04, 0.17, 0.2, 1, 0.35); // necklace
    anim.push(function (t) { g.position.y = (o.float ? 0.35 : 0) + Math.sin(t * 1.6) * 0.035;
      head.rotation.y = Math.sin(t * 0.7) * 0.1; });
    return g;
  }

  if (spec.plan === 'small-elder') {
    lathe(root, [[0.75, 0], [0.68, 0.35], [0.42, 0.85], [0.14, 1.25], [0.02, 1.35]],
      mat(spec.mound, { rough: 0.95 }), -0.55, 0, -0.35); // punso mound, taller than him
    var d = humanoid({ skin: spec.skin, cloth: spec.cloth, hair: spec.hair,
      beard: true, hat: spec.hat, small: true });
    d.position.x = 0.45;
  } else if (spec.plan === 'shadow-dog') {
    humanoid({ skin: spec.skin, cloth: spec.cloth, skirt: 0x2c3450, hair: spec.hair, female: true });
    var dog = grp(root, 0.85, 0, -0.55); parts.shadowDog = dog; // night form as shadow
    var shM = mat(spec.shadow, { rough: 0.9, opacity: 0.92 });
    ell(dog, shM, 0, 0.52, 0, 0.3, 0.32, 0.52);
    ell(dog, shM, 0, 0.82, 0.52, 0.22, 0.24, 0.26);
    ell(dog, shM, 0, 0.72, 0.78, 0.13, 0.12, 0.2); // muzzle
    [-1, 1].forEach(function (sd) {
      add(dog, CONE, shM, sd * 0.13, 1.12, 0.45, 0.07, 0.22, 0.07); // ears
      ell(dog, mat(spec.eyes, { emissive: spec.eyes, ei: 1.2 }), sd * 0.1, 0.88, 0.74, 0.035, 0.035, 0.035);
      seg(dog, [sd * 0.17, 0.42, 0.34], [sd * 0.17, 0.03, 0.36], 0.07, 0.05, shM);
      seg(dog, [sd * 0.17, 0.42, -0.36], [sd * 0.17, 0.03, -0.38], 0.07, 0.05, shM);
    });
    tube(dog, [[0, 0.62, -0.5], [0.2, 0.85, -0.78], [0.34, 1.05, -0.7]], 0.05, shM); // tail
    anim.push(function (t) { dog.position.y = Math.abs(Math.sin(t * 2.2)) * 0.04;
      dog.rotation.y = Math.sin(t * 0.9) * 0.14; });
  } else if (spec.plan === 'spell-moons') {
    for (var i = 0; i < 7; i++) { // seven moons, sixth dark, seventh eclipsed
      var a = (i / 6 - 0.5) * 2.0, mx = Math.sin(a) * 1.55, my = 1.15 + Math.cos(a) * 0.75;
      var col = i === 5 ? 0x2c3248 : spec.moon;
      disc(root, col, mx, my, -0.3, i === 6 ? 0.34 : 0.26, i === 6 ? spec.eclipse : col);
      if (i === 6) ell(root, mat(0x1c2438, { rough: 0.9 }), mx + 0.16, my + 0.05, -0.22, 0.3, 0.3, 0.1);
    }
    lathe(root, [[0.9, 0], [0.85, 0.12], [0.5, 0.3], [0.02, 0.38]],
      mat(0x1c3a4a, { rough: 0.35, opacity: 0.9 }), 0, 0, 0); // night sea
    anim.push(function (t) { root.rotation.y = Math.sin(t * 0.4) * 0.06; });
  } else if (spec.plan === 'artefact-pendant') {
    tube(root, [[-0.55, 2.1, 0], [-0.3, 1.45, 0.05], [0, 1.22, 0.08], [0.3, 1.45, 0.05], [0.55, 2.1, 0]],
      0.028, mat(spec.cord, { rough: 0.9 })); // cord
    var pend = grp(root, 0, 0.92, 0); parts.pendant = pend;
    ell(pend, mat(spec.gold, { metal: 0.8, rough: 0.32 }), 0, 0, 0, 0.42, 0.42, 0.1);
    add(pend, TOR, mat(0xa87a24, { metal: 0.8, rough: 0.35 }), 0, 0, 0.09, 0.34, 0.34, 1);
    disc(pend, 0xffe6bc, -0.1, 0.08, 0.12, 0.11); // abstract sun (invented engraving)
    ell(pend, mat(0xe8ecf4, { emissive: 0xe8ecf4, ei: 0.4 }), 0.14, -0.1, 0.12, 0.1, 0.1, 0.04);
    ell(pend, mat(0xa87a24, { metal: 0.8, rough: 0.35 }), 0.18, -0.08, 0.14, 0.085, 0.085, 0.04); // crescent bite
    lathe(root, [[0.8, 0], [0.75, 0.08], [0.4, 0.16], [0.02, 0.2]],
      mat(0x6e5234, { rough: 0.95 }), 0, 0, 0); // woven mat mound
    anim.push(function (t) { pend.rotation.y = Math.sin(t * 1.1) * 0.35;
      pend.position.y = 0.92 + Math.sin(t * 1.8) * 0.04; });
  } else if (spec.plan === 'moon-goddess') {
    disc(root, spec.moon, 0, 1.85, -0.55, 0.85);
    humanoid({ skin: spec.skin, cloth: spec.cloth, skirt: spec.skirt, hair: spec.hair,
      female: true, gold: spec.gold, float: true });
  } else if (spec.plan === 'sun-warrior') {
    var sun = disc(root, spec.sun, 0, 1.95, -0.6, 0.8);
    for (var ri = 0; ri < 12; ri++) { // generic rays, NOT the flag's eight
      var ra = ri / 12 * Math.PI * 2;
      seg(root, [Math.cos(ra) * 0.92, 1.95 + Math.sin(ra) * 0.92, -0.6],
        [Math.cos(ra) * 1.18, 1.95 + Math.sin(ra) * 1.18, -0.6], 0.035, 0.012,
        mat(spec.sun, { emissive: spec.sun, ei: 0.7 }));
    }
    anim.push(function (t) { sun.rotation.z = t * 0.08; });
    var ap = humanoid({ skin: spec.skin, cloth: spec.cloth, skirt: spec.wrap, hair: spec.hair,
      putong: 0xb83a2a, gold: spec.gold, armUp: true });
    seg(ap, [0.34, 0.98, 0.16], [0.52, 0.62, 0.2], 0.045, 0.03, mat(0x4a3422, { rough: 0.85 })); // bolo sheath
    ell(ap, mat(0xb8bcc2, { metal: 0.75, rough: 0.35 }), 0.55, 0.58, 0.2, 0.05, 0.14, 0.03, 0, 0, -0.5);
  } else if (spec.plan === 'creator') {
    lathe(root, [[1.0, 0], [0.95, 0.18], [0.6, 0.42], [0.02, 0.55]],
      mat(0xe8ecf4, { rough: 0.9, opacity: 0.92 }), 0, 0, 0); // cloud terrace
    [-0.8, 0.8].forEach(function (bx) { // bamboo stalks below
      seg(root, [bx, 0, -0.4], [bx * 1.1, 1.1, -0.45], 0.045, 0.035, mat(0x4a7a4a, { rough: 0.8 }));
      ell(root, mat(0x5e9a5e, { rough: 0.85 }), bx * 1.1, 1.25, -0.45, 0.22, 0.1, 0.08, 0, 0, bx);
    });
    humanoid({ skin: spec.skin, cloth: spec.cloth, skirt: 0xe8dcc0, hair: spec.hair,
      beard: true, putong: 0xf6efe2, gold: spec.trim, trim: true, armUp: true, float: true });
  } else if (spec.plan === 'moon-serpent') {
    lathe(root, [[1.05, 0], [1.0, 0.14], [0.6, 0.34], [0.02, 0.44]],
      mat(0x14424a, { rough: 0.3, opacity: 0.92 }), 0, 0, 0); // night sea
    var moon = disc(root, spec.moon, 0, 1.9, -0.35, 0.62); parts.moon = moon;
    var bodyM = mat(spec.body, { rough: 0.45 }), bellyM = mat(spec.belly, { rough: 0.55 });
    var coil = tube(root, [[-0.95, 0.35, 0.25], [-0.7, 1.0, 0.1], [-0.15, 1.55, -0.05],
      [0.55, 1.75, -0.1], [0.85, 1.25, 0.05], [0.55, 0.7, 0.25], [-0.1, 0.45, 0.4]],
      0.21, bodyM); parts.coil = coil; // coils around the moon
    tube(root, [[-0.7, 0.95, 0.28], [-0.15, 1.48, 0.14], [0.5, 1.66, 0.08]], 0.13, bellyM);
    var head = grp(root, -0.95, 0.42, 0.35); parts.head = head;
    ell(head, bodyM, 0, 0, 0, 0.3, 0.26, 0.42, 0.35);
    ell(head, bodyM, 0, -0.1, 0.34, 0.22, 0.14, 0.26, 0.2); // jaw
    tube(head, [[0, -0.08, 0.5], [0, -0.16, 0.78], [0.08, -0.2, 0.98]],
      0.035, mat(spec.tongue, { rough: 0.5 })); // red tongue
    [-1, 1].forEach(function (sd) {
      ell(head, mat(0xffd98a, { emissive: 0xffc85e, ei: 1.1 }), sd * 0.17, 0.12, 0.3, 0.05, 0.05, 0.05);
      add(head, CONE, mat(0xece2c8, { rough: 0.5 }), sd * 0.14, -0.16, 0.42, 0.035, 0.16, 0.035, Math.PI);
      // small wings (NCCA variant), feather ellipsoids
      var w = grp(root, sd * 0.55, 1.55, -0.3);
      for (var wi = 0; wi < 5; wi++) {
        var wt = wi / 4;
        ell(w, mat(0x2e7a82, { rough: 0.7 }), sd * (0.15 + wt * 0.5), 0.22 - wt * wt * 0.4, -0.04 - wt * 0.06,
          0.26, 0.07, 0.15, 0, sd * -0.25, sd * (0.6 - wt * 0.7));
      }
      anim.push(function (t) { w.rotation.z = sd * (0.08 + Math.sin(t * 2.0) * 0.12); });
      ell(root, mat(0x2e7a82, { rough: 0.6 }), sd * 0.8, 0.55, 0.3, 0.3, 0.06, 0.16, 0, sd * 0.4, sd * -0.4); // fin
    });
    anim.push(function (t) { head.position.y = 0.42 + Math.sin(t * 1.4) * 0.07;
      head.rotation.y = Math.sin(t * 0.8) * 0.16;
      coil.position.y = Math.sin(t * 1.1) * 0.03; });
  }
  aura(spec.aura, card.rarity === 'Legendary' ? 1.05 : 0.85, 2.0);
  var scale = RARITY_SCALE[card.rarity] || 1;
  root.scale.set(scale, scale, scale);
  root.userData = { parts: parts, meshes: meshes,
    meta: { id: id, plan: spec.plan, rarity: card.rarity, research: RESEARCH[id],
      artSpec: ART_SPECS[id], legendaryArrival: card.legendaryArrival },
    idle: function (t) { anim.forEach(function (f) { f(t); }); } };
  return root;
}

return { FACTIONS: FACTIONS, HERO_POWERS: HERO_POWERS, VOICES: VOICES,
  CARDS: CARDS, byId: byId, FUSIONS: FUSIONS, ARENAS: ARENAS,
  ARENA_LIST: ARENA_LIST, RESEARCH: RESEARCH, ART_SPECS: ART_SPECS,
  MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate };
});
