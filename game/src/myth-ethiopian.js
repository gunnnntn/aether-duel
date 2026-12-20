// Aether Duel — expansion mythology: Ethiopian (8 cards).
// Plain script like data.js/arenas.js/models.js and the other myth-*.js
// modules: attaches window.AD.MYTH_ETHIOPIAN in the browser,
// module.exports under Node. Coordinator integration (no other files
// changed by this module):
//   CARDS    -> append to catalogue; fields match game/src/cards.js
//               exactly (id/slug,name,epithet,faction,rarity,type,cost,
//               atk,hp,effect,effectValue,fx,keywords,model,flavour,art,
//               cardArt,artFocus,legendaryArrival). Art paths are
//               assets/art/<slug>.jpg (raw panel) and
//               assets/cards/<slug>.jpg (framed, UI-typeset text);
//               the paintings themselves are NOT in this module —
//               ART_SPECS[id] is the brief each painting must follow.
//   HERO_POWERS / VOICES / ARENAS -> merge into data.js / audio.js /
//               arenas.js (same shapes as myth-celtic-meso-slavic-poly.js;
//               arena palette fields match arenas.js ARENAS entries).
//   FUSIONS  -> 2 extra recipes into the EXISTING 6-card fusion pool
//               (no new fusion cards, so the roster stays exactly 8);
//               same shape as cards.js FUSIONS. Cross-mythology hybrids
//               are game inventions, labelled as such, never canonical.
//   buildModel(id, THREE) -> living procedural 3D model matching the
//               art brief, models.js contract: THREE.Group, base y=0,
//               faces +Z, userData {idle(t), parts, meta}. No
//               BoxGeometry anywhere; ellipsoid/lathe/tube/segment/
//               extruded-shaped forms only.
//
// Roster: 8 = Common 2 / Rare 2 / Epic 2 / Legendary 2, including
// 1 Spell (Rare) + 1 Artefact (Epic); 6 Units. Rarity is deck
// frequency, not lore rank.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio inside 0.90-1.10 (validateExpansion() recomputes; table
// in docs/myth-ethiopian.md).
//
// RESEARCH RULE (Gun): canonical forms were researched before art/model
// specs were fixed. RESEARCH[id] records form/head/body/limbs/clothing/
// weapons/symbols/colours/variants/respectful limits/mustNotChange;
// ART_SPECS and buildModel() follow that sheet. Full citations, scope
// limits and exclusions in docs/myth-ethiopian.md.
//
// RESPECT / SCOPE (read before painting): "Ethiopian mythology" is not
// one pantheon. This set deliberately draws only on (a) pre-Christian
// Aksumite religion attested in royal inscriptions (Mahrem), (b) the
// Arwe/Angabo/Makeda serpent-and-queen legend cycle, (c) Harari hyena
// folklore, and (d) the coffee-goat legend (labelled apocryphal).
// Excluded on purpose: the Ark of the Covenant and its shrine, Jesus/
// Mary/saints and processional crosses (living Ethiopian Orthodox
// faith), Waaqa/Ayyaana of Waaqeffanna (living Oromo religion; Waaqa
// is one and imageless), Zar possession/healing practice, Buda/
// werehyena accusations (historically stigmatising Beta Israel and
// artisan castes), Queen Gudit as villain, and Prester John (a
// European projection, not Ethiopian tradition). No sacred text, no
// Ge'ez/Amharic lettering and no cross motifs are baked into art;
// all card text is typeset by the UI. People are dignified, fully
// clothed, individually faced, with deep-brown skin tones varied per
// figure — never caricature, never a single flat "ethnic" costume.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_ETHIOPIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = ['Ethiopian'];
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying',
  'freeze','lifesteal','execute','heal','draw','root','pull','move',
  'multi-attack','spell-immune','hunt','enrage','crystal-damage'];

// Faction identity: highland endurance — heal/buff auras, root/control,
// one poison-trick hero; no direct-damage race (that stays Olympus).
// Hero power benchmarked vs Celtic/Mesopotamian/Slavic/Polynesian and
// Norse/Egyptian/Japanese hero powers: comparable swing, split heal.
var HERO_POWERS = {
  Ethiopian: { name: 'Upacara Kopi', cost: 2, hero: 'Makeda',
    color: '#3f7d4e',
    desc: 'Sembuhkan kristalmu terlemah 2 dan unitmu terlemah +1 HP. ' +
      'Tanpa unit: sembuhkan kristal terlemah 3.' }
};

// Voice profiles, audio.js VOICES-compatible {f:Hz, t:waveform}.
// Keys: lowercase slug for named figures + faction fallback, as audio.js.
var VOICES = {
  Ethiopian: { f: 147, t: 'triangle', character: 'warm highland alto/tenor, unhurried, hospitable' },
  makeda:    { f: 196, t: 'triangle', character: 'dignified warm alto, measured queenly pace' },
  angabo:    { f: 165, t: 'triangle', character: 'young traveller tenor, calm, wry' },
  arwe:      { f: 65,  t: 'sawtooth', character: 'vast serpent bass, slow hiss under the tone' },
  mahrem:    { f: 98,  t: 'triangle', character: 'resonant war-king baritone, bronze overtone' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses existing engine keys where behaviour matches (huntWeak,
// moveOnce, burn, spellWave, artAegis, root2). Two new keys need engine
// implementation, flagged in docs with fallbacks: makedaCaravan
// (lane +1 HP and heal crystal 2; fallback healCrystal) and mahremWar
// (2 damage to one lane + friendly lane +1 ATK; fallback zeusLane is
// stronger, so implement rather than map if balance matters).
var RAW = [
  ['hiena-harar','Hiena Harar','Penjaga Gerbang Malam','Ethiopian','Common','Unit',2,3,2,0.4,
    'Lacak roh: serang unit terlemah','huntWeak',['hunt'],'harar-hyena',0.46,
    'Di Harar, malam dijaga. Bukan oleh dinding, tapi oleh yang melolong di luarnya.'],
  ['kambing-kopi','Kambing Kopi','Penari Ceri Merah','Ethiopian','Common','Unit',2,2,3,0.4,
    'Lompatan ceri: pindah jalur sekali','moveOnce',['move'],'coffee-goat',0.46,
    'Ceri merah, kaki ringan, tidur belakangan. Legenda memang begitu bunyinya.'],
  ['angabo','Angabo','Pemburu Ular Raja','Ethiopian','Rare','Unit',4,4,4,1.2,
    'Jebakan jalan: bakar 1','burn',['poison'],'angabo-traveller',0.36,
    'Ia tidak menantang ular raja. Ia menyiapkan jalan yang akan dilewatinya.'],
  ['arus-abay','Arus Abay','Banjir Nil Biru','Ethiopian','Rare','Spell',4,0,0,8.2,
    '2 damage + dorong mundur','spellWave',['pull'],'spell-abay-wave',0.48,
    'Hujan dataran tinggi tidak pernah datang sendirian. Sungai yang mengantarnya.'],
  ['makeda','Makeda','Ratu Saba','Ethiopian','Epic','Unit',5,3,6,2.6,
    'Karavan ratu: unit segaris +1 HP, sembuhkan kristal 2','makedaCaravan',['heal','buff'],'makeda-queen',0.34,
    'Ia datang membawa pertanyaan yang lebih berat dari emas bawaannya.'],
  ['stela-aksum','Stela Aksum','Menara Batu Berjendela','Ethiopian','Epic','Artefact',4,0,0,8.5,
    'Unitmu -1 damage diterima','artAegis',['shield'],'artefact-stele',0.42,
    'Batu ini sudah berdiri sebelum banyak kerajaan lahir. Ia tidak berniat rebah.'],
  ['arwe','Arwe','Ular Raja Empat Ratus Tahun','Ethiopian','Legendary','Unit',8,5,9,3.8,
    'Lilitan raja ular: kunci 2 unit musuh','root2',['root'],'arwe-serpent',0.42,
    'Empat ratus tahun takhta itu melingkar. Tidak ada yang berani duduk di dekatnya.'],
  ['mahrem','Mahrem','Yang Tak Terkalahkan','Ethiopian','Legendary','Unit',8,7,6,4.0,
    'Perang Mahrem: 2 damage satu jalur, unit segaris +1 ATK','mahremWar',['buff'],'mahrem-wargod',0.34,
    'Raja-raja Aksum menyebut dirinya anaknya. Musuh mereka menyebutnya akhir.']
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

// Fusion recipes into the existing pool (invented cross-mythology
// combinations, labelled as such; no canonical hybrid is claimed).
// Engine fallback as in cards.js: any 2 friendly units in one lane at
// or above minCombinedCost may fuse for +1 energy.
var FUSIONS = [
  { id: 'hydra-api', home: 'Ethiopian', recipe: ['arwe', 'phoenix'],
    minCombinedCost: 8, energyCost: 1,
    note: 'Ethiopian x Olympus: serpent-king + fire bird (invented)' },
  { id: 'titan-aether', home: 'Ethiopian', recipe: ['mahrem', 'hercules'],
    minCombinedCost: 8, energyCost: 1,
    note: 'Ethiopian x Olympus: Aksumite war god + hero (invented)' }
];

// Arena theme spec in arenas.js palette format. Pillars integrated:
// same rim coordinates/footprint rules as arenas.js (lanes x -4.9/0/+4.9,
// mirrored pillar pairs + brazier pair on two-step plinths sunk into
// the floor, never in a lane or before a crystal); only capital/motif/
// material change so readability and lane colours never change.
// Setting is the open stelae field / highland terrace at dawn — NOT a
// church interior, NOT the Ark shrine, no crosses, no sacred objects.
var ARENAS = {
  'aksum-highlands': {
    id: 'aksum-highlands', name: 'Dataran Tinggi Aksum',
    unlock: 'Menang melawan kubu Ethiopian',
    sky: { low: [0.42,0.30,0.22], mid: [0.88,0.62,0.38], top: [0.98,0.84,0.60],
           sunDir: [-0.5,0.32,-0.8], sunCol: [1.0,0.80,0.52] },
    fog: { color: 0xb08a62, near: 44, far: 132 },
    hemi: [0xffe2bc, 0x4a3a28, 1.05],
    sun: [0xffd9a0, 3.0, -22, 24, -26], fill: [0xa8c8a0, 0.45],
    stone: { h: 34, s: 18, l: 46 }, marble: '#6e5a44',
    rock: { h: 28, s: 22, l: 32 },
    trim: 0xc9973f, trimEmissive: 0x4a2e05, rune: '255,214,140',
    heart: 0xffc85e, heartEmissive: 0xd88a1e,
    flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xf8e8d0, cloudOpacity: 0.4, ambient: 'wisps',
    pillarH: 1.14, lintel: true,
    props: ['carved granite stelae silhouettes on rim rocks behind opponent crystals (false windows/doors, semicircular tops)',
            'flat-topped highland mesas and terraced fields in the distance',
            'umbrella acacia silhouettes at the rim, coffee shrubs with red cherries near plinths',
            'low dawn mist in the gorge below the floating arena'],
    pillars: 'grey-brown granite pillars carved with stacked false-window bands and projecting beam-end bosses like Aksumite stelae, gold trim, warm brazier flames; lintel plain, no cross or inscription'
  }
};

// ---- Research sheet (Gun's rule). Sources cited fully in
// docs/myth-ethiopian.md. "Canonical" below means: attested in the
// cited tradition/inscription/folklore — variants are named, and
// anything invented for the game is labelled artistic/invented.
var RESEARCH = {
 'hiena-harar': {
   form: 'Spotted hyena of Harar (waraba): wild city hyenas that enter through hyena holes (waraba nudul) in the 16th-century walls at night; many Harari residents regard them as guardians that clear rubbish and devour jinn, and feeders call them by name after dusk',
   head: 'large heavy head, blunt dark muzzle, ROUNDED ears (never pointed jackal/wolf ears)',
   body: 'powerful forequarters higher than hindquarters, sloping back, short coarse sandy-grey coat with irregular dark round spots, short dark crest mane on neck/shoulders',
   limbs: 'four legs, forelegs longer than hindlegs, four toes, short bushy dark-tipped tail',
   clothing: 'none; no collar, no costume',
   weapons: 'bone-crushing jaws; in game it hunts the weakest, echoing the spirit-clearing guardian role',
   symbols: 'Harar city wall with a small hyena hole, dusk gate, scattered bones kept subtle',
   colours: 'sandy tan-grey, dark brown spots, dusk amber sky, grey-brown wall',
   variants: 'feeding practice in its modern form is documented from the 1950s (Erer/Fallana gates); the jinn-guardian belief and wall holes are older tradition — do not claim the tourist feeding is ancient',
   limits: 'Explicitly NOT a buda/werehyena: no human form, no evil-eye, no blacksmith/Beta Israel association. A real, respected animal, not a horror monster and not a laughing cartoon',
   mustNotChange: 'sloping back, rounded ears, spots, dark muzzle, wall with hyena hole' },
 'kambing-kopi': {
   form: 'The energetic goat of the coffee-origin legend: goats nibble bright red coffee cherries and become lively; the herder story is popularly attached to Ethiopia/Kaffa',
   head: 'goat head, curved ridged horns sweeping back, horizontal pupils, small beard',
   body: 'lean highland goat, short coat (warm brown/cream), upright alert posture, mid-leap energy',
   limbs: 'four slender legs, cloven hooves, short upright tail',
   clothing: 'none; at most a plain rope halter',
   weapons: 'none; energy and leaping (move lane)',
   symbols: 'coffee shrub with glossy leaves and ripe RED cherries, highland forest edge',
   colours: 'warm brown/cream goat, deep green leaves, cherry red accents',
   variants: 'Earliest written version is Nairon (Rome, 1671): an unnamed camel/goat herder in Arabia Felix; the name Kaldi is a 20th-century popularisation (Ukers, 1922). Card therefore names the goat, not Kaldi, and flavour/docs label it legend',
   limits: 'Apocryphal legend, not history; Coffea arabica genuinely originates in southwestern Ethiopian highland forests, which is the true kernel. No monk, no monastery, no devil-work scene',
   mustNotChange: 'goat + red coffee cherries on the shrub; lively but anatomically correct goat' },
 'angabo': {
   form: 'Angabo (variants Agabos/Agazi in some lists), the outsider/stranger who kills the serpent-king Arwe/Wainaba and is made king; in joined tellings he is father of Makeda. He wins by preparation and trickery, not by duelling the serpent',
   head: 'adult man, deep-brown skin, short black hair, short beard, calm determined face',
   body: 'lean traveller-warrior human build',
   limbs: 'human arms/legs; one hand holds a covered bowl, other a short spear',
   clothing: 'plain highland cotton tunic and draped shawl (cream/ochre, simple geometric border), leather sandals; artistic reconstruction, no cross motifs, no modern flag colours as costume',
   weapons: 'short spear and small round shield (artistic); his real weapon in the tales is the prepared road — poisoned offering (white lamb + Euphorbia juice) in one version, buried iron instrument and fire on the road in the Aksum version',
   symbols: 'dirt road to Aksum, white lamb alive beside him, covered bowl, distant stelae',
   colours: 'cream/ochre cloth, warm brown skin, dusty road, dawn sky',
   variants: 'Name, method and his exact relation to Makeda vary by version and generation count; card uses the Aksum road-and-fire strand for the burn effect',
   limits: 'Do NOT depict feeding poison to the lamb/serpent or any sacrifice scene; lamb is alive and unharmed. Hero is clever, not a brute; no gore',
   mustNotChange: 'traveller with bowl + spear, living white lamb, road setting' },
 'arus-abay': {
   form: 'Abay, the Blue Nile: rises at Lake Tana in the northwestern highlands, plunges at Tis Abay (Tis Issat) falls, and carries the strongly seasonal kiremt-rain flood (most annual flow in the wet months) with dark highland silt',
   head: 'none (place spell)',
   body: 'towering silt-dark wave cresting through a basalt gorge, white foam, spray',
   limbs: 'none',
   clothing: 'none',
   weapons: 'floodwater itself: damage + push back',
   symbols: 'gorge walls, falls spray, terraced highlands above, acacia on the rim',
   colours: 'deep blue-green water darkened with brown silt, white foam, basalt grey-brown',
   variants: 'Gilgel Abay (Little Abay) is treated by some as the true headstream; upper Abay is regarded as holy by many — spell shows the river as natural force only',
   limits: 'No dam (GERD) politics, no sacred-spring ritual scene, no people in peril; a landscape spell',
   mustNotChange: 'silt-dark wave + gorge + foam; never a clear tropical-blue wave' },
 'makeda': {
   form: 'Makeda, Queen of Sheba in Ethiopian tradition: the Kebra Nagast (Glory of Kings, preserved in late-13th/14th-century manuscripts, traditions possibly older) tells of her journey to Solomon, her son Menelik I, and the Solomonic descent; Ethiopian panel paintings show her story with the Lion of Judah as her symbol',
   head: 'adult queen, deep-brown skin, black hair in a dignified braided crown/shoulder style, gold earrings and circlet, intelligent composed expression',
   body: 'regal standing woman, full-length dress, upright posture',
   limbs: 'human arms; one hand raised in questioning/command, other holding a small gold spice vessel (caravan gift)',
   clothing: 'long cream-white handwoven cotton dress with woven geometric border (diamond/zigzag tibeb-inspired) and draped shawl, gold jewellery. NOTE: habesha kemis/tibeb in this form is later than the legend setting — labelled artistic inspiration, not claimed ancient dress; NO cross motifs',
   weapons: 'none; authority, wisdom and caravan wealth (aura heal/buff)',
   symbols: 'small lion beside her (painting symbol), caravan camels with spice/gold loads in background, Aksum stelae distant',
   colours: 'cream white cloth, gold, deep red/ochre border accents, warm dawn',
   variants: 'Bilqis in Islamic tradition; Queen of the South in Ge\'ez legend; some serpent-cycle versions make her the one who faces/kills a renewed serpent after the people accept her rule',
   limits: 'Dignified sovereign and seeker of wisdom: never sexualised, no Solomon bed-trick scene, no Ark as loot/prop, no bare-midriff fantasy costume. Sacred-national figure for many Ethiopians — treat with the same care as a founding queen',
   mustNotChange: 'cream dress + geometric border, gold circlet, lion, caravan; fully clothed, composed' },
 'stela-aksum': {
   form: 'Aksumite stele (hawilti): monolithic carved stone tower of the 3rd-4th centuries CE in the Aksum stelae field, representing a multi-storey Aksumite building with false doors, false windows and projecting beam-ends, semicircular top once framed in metal; largest examples 20-33 m, royal tomb markers',
   head: 'none (artefact/monument)',
   body: 'tapered granite-like (nepheline syenite) slab tower, stacked false-window rows, false door at base, rounded top',
   limbs: 'none; small projecting beam-end bosses on the face',
   clothing: 'none',
   weapons: 'none; endurance/passive protection in game (artefact abstraction of a monument, not a portable relic)',
   symbols: 'stelae field, highland dawn, acacia',
   colours: 'grey-brown weathered stone, warm dawn rim light, gold trim only as game glow',
   variants: 'Ezana stele (~21 m, still standing), Obelisk of Aksum (~24 m, taken to Rome 1937, returned 2008), fallen Great Stele (~33 m)',
   limits: 'A real UNESCO-listed heritage monument: depict respectfully in place, never as loot, weapon or crumbling ruin to smash; no inscription text invented on it, no cross carved on it',
   mustNotChange: 'tapered slab, false windows/door, beam-ends, semicircular top' },
 'arwe': {
   form: 'Arwe (Ge\'ez arwe, serpent/wild beast; also Wainaba/Waynaba, Amharic zendo), serpent-king who in king lists rules 400 years before Angabo/the Solomonic line; veneration/tradition predates Christian Aksum in the telling',
   head: 'great serpent head; one chronicle description gives teeth a cubit long, a horn of three cubits, flame-like eyes under black brows, iron-and-lead hide (Salt/Budge summaries) — card uses horn + ember eyes + dark iron-toned scales from that strand',
   body: 'giant coiled serpent, thick muscular coils, raised forebody; described length (170 cubits) is legendary scale, shown by towering over road/stelae, not measured',
   limbs: 'none; no legs, no wings (never a European dragon)',
   clothing: 'none',
   weapons: 'coils (root/control), terror of tribute; fire appears in the road version as Angabo\'s weapon against it, so Arwe itself is not a fire-breather by default',
   symbols: 'road to Aksum, tribute path, stelae in distance, dusk',
   colours: 'dark iron-green/black scales with bronze belly, ember-orange eyes, dusty dusk',
   variants: 'Killer and method vary (Angabo/Agabos/Agazi; poisoned lamb, buried iron + fire, knife enclosures); in one strand a renewed serpent is killed by Makeda herself',
   limits: 'Mythic serpent-king, not a demon and not a sacred animal to mock; no maiden-sacrifice scene, no gore, no western dragon wings/horns pair',
   mustNotChange: 'legless/wingless giant serpent, single horn, ember eyes, dark iron scales, coils' },
 'mahrem': {
   form: 'Mahrem (Mahram/Mahrim), pre-Christian Aksumite god attested in Ezana\'s trilingual inscriptions with Astar, Beher and Medr; Greek versions render him as Ares, epithets call him invincible/unconquered, kings claim to be his son; dynastic war/protector god of Aksum',
   head: 'adult man, deep-brown skin, short black hair and beard, gold circlet, stern calm face. NO surviving canonical portrait is known — anthropomorphic gold/silver/bronze statues are mentioned in inscriptions, but their form is not preserved',
   body: 'powerful standing human figure, taller-than-human presence by scale/radiance',
   limbs: 'human arms; spear in one hand, round shield on the other arm',
   clothing: 'long cream/ochre highland cloth with geometric border and draped mantle, gold arm bands; artistic reconstruction. NO Greek hoplite helmet, NO Roman armour — Ares is the Greek translation in the inscription, not his Ethiopian form. No crescent-disc emblem (that belongs to Astar/South Arabian sphere; not attributed to Mahrem here)',
   weapons: 'spear and round shield (artistic, from war-god role; no specific named weapon is attested)',
   symbols: 'plain radiant disc/halo as game radiance only, stelae and highland dawn behind, cattle kept out of frame (thank-offerings of cattle/prisoners are attested; prisoners/sacrifice are NOT depicted)',
   colours: 'cream/ochre cloth, gold, bronze spearhead, dawn sky',
   variants: 'Triad membership varies (Beher/Medr swap in some formulae); Astar = heaven/Venus sphere, Medr/Beher = earth sphere in scholarly readings, all partly speculative',
   limits: 'Ancient attested god with unknown iconography: every visual detail beyond name/role is labelled artistic. Dignified, not a caricature warlord; no sacrifice, no prisoners, no sacred text',
   mustNotChange: 'spear + round shield, circlet, mantle, radiance; never Greek/Roman kit' }
};

// ---- 2D art briefs (flat painted panel, no baked text; UI typesets
// name/stats). One clear subject/story moment, correct anatomy/hands,
// one light source, restrained glow, painterly texture, varied pose
// per card, inspected at full size and hand size (BLUEPRINT anti-slop).
var ART_SPECS = {
 'hiena-harar': { composition: 'three-quarter view, hyena stepping through the hyena hole at the base of Harar wall at dusk, head turned toward viewer, ears up',
   palette: 'sandy tan-grey coat, dark spots, amber dusk, grey-brown wall', focusY: 0.46,
   must: 'sloping back, rounded ears, blunt dark muzzle, four legs with correct joints, subtle bones',
   mustNot: 'pointed ears, wolf/dog body, laughing cartoon grin, human figure, collar, gore' },
 'kambing-kopi': { composition: 'goat mid-leap beside a coffee shrub, mouth near a cluster of red cherries, highland forest light',
   palette: 'warm brown/cream goat, deep green leaves, cherry red', focusY: 0.46,
   must: 'curved ridged horns, horizontal pupils, cloven hooves, glossy coffee leaves with red cherries',
   mustNot: 'sheep wool, unicorn horn, coffee cup, human herder portrait, text' },
 'angabo': { composition: 'traveller on the dirt road to Aksum at dawn, covered bowl in one hand, spear grounded, white lamb alive beside him, stelae distant',
   palette: 'cream/ochre cloth, dusty road, dawn gold', focusY: 0.36,
   must: 'correct hands gripping bowl and spear, individual face, living lamb, road leading to stelae',
   mustNot: 'feeding poison, dead lamb, serpent corpse, gore, flag-colour costume, cross motif' },
 'arus-abay': { composition: 'silt-dark wave cresting through basalt gorge toward viewer, foam and spray, terraces and acacia above',
   palette: 'blue-green/brown silt water, white foam, basalt grey-brown', focusY: 0.48,
   must: 'dark silt in the water, gorge walls, one believable light source on spray',
   mustNot: 'clear tropical blue, dam, people, boats, text' },
 'makeda': { composition: 'queen standing three-quarter, hand raised in question, spice vessel in other hand, small lion at her side, camel caravan soft in background',
   palette: 'cream dress, gold, deep red/ochre geometric border, dawn', focusY: 0.34,
   must: 'fully clothed dignified queen, correct hands, geometric diamond/zigzag border, lion, camels',
   mustNot: 'sexualised costume, Ark, Solomon, cross motif, garbled lettering, extra limbs' },
 'stela-aksum': { composition: 'single carved stele towering in the stelae field at dawn, smaller stelae and acacia behind, low mist',
   palette: 'grey-brown stone, warm rim light, pale dawn sky', focusY: 0.42,
   must: 'tapered slab, stacked false windows, false door, beam-end bosses, semicircular top',
   mustNot: 'Egyptian obelisk hieroglyphs, cross, invented inscription, people climbing, ruin-smashing' },
 'arwe': { composition: 'giant serpent coiled across the tribute road, forebody raised high, head lowered toward viewer, stelae small in distance',
   palette: 'iron-green/black scales, bronze belly, ember eyes, dusk dust', focusY: 0.42,
   must: 'legless wingless serpent, single horn, forked tongue, coil anatomy with belly scutes',
   mustNot: 'dragon wings, four legs, fire breath, maiden sacrifice, gore' },
 'mahrem': { composition: 'radiant war god standing before stelae at dawn, spear upright, round shield on arm, mantle moving in wind',
   palette: 'cream/ochre cloth, gold, bronze, dawn sky', focusY: 0.34,
   must: 'spear + round shield, gold circlet, correct hands/face, plain radiance disc',
   mustNot: 'Greek helmet, Roman armour, crescent emblem, sacrifice/prisoners, cross, text' }
};

// ---- 3D model specs, derived from RESEARCH + ART_SPECS palette.
// plan: quadruped|humanoid|serpent|spell|artefact
var MODEL_SPECS = {
 'hiena-harar': { plan: 'quadruped', kind: 'hyena', body: 0xb59a72, belly: 0xcbb693,
   spot: 0x4a3826, mane: 0x5e4a32, muzzle: 0x3a2e22, aura: 0xffc890 },
 'kambing-kopi': { plan: 'quadruped', kind: 'goat', body: 0xa87c52, belly: 0xe4d2b2,
   horn: 0x6e5a42, leaf: 0x2e6e3a, cherry: 0xc22e2e, aura: 0xffb060 },
 'angabo': { plan: 'humanoid', skin: 0x7a4a2c, cloth: 0xe8dcc0, trim: 0xb86a2e,
   hair: 0x181008, beard: true, weapon: 'spear', bowl: true, lamb: true, aura: 0xffd090 },
 'arus-abay': { plan: 'spell', kind: 'abay-wave', water: 0x2e5e66, silt: 0x6e5638,
   foam: 0xf2f0e6, rock: 0x5e4e3e, aura: 0x7fd8e8 },
 'makeda': { plan: 'humanoid', skin: 0x6e3f24, cloth: 0xf2ead6, trim: 0xa83a2e,
   hair: 0x120c08, female: true, crown: true, vessel: true, lion: true, aura: 0xffe0a0 },
 'stela-aksum': { plan: 'artefact', kind: 'stele', stone: 0x8a7a66,
   stoneDark: 0x5e5040, aura: 0xffd9a0 },
 'arwe': { plan: 'serpent', body: 0x2e3a32, belly: 0x9a7a4a, horn: 0xd8c8a8,
   eye: 0xff7a2e, aura: 0xff9a50 },
 'mahrem': { plan: 'humanoid', skin: 0x7a4a2c, cloth: 0xece0c4, trim: 0xc9973f,
   hair: 0x181008, beard: true, crown: true, weapon: 'spear', shield: true,
   halo: true, bulky: 1.12, aura: 0xffe8b0 }
};
var RARITY_SCALE = { Common: 0.85, Rare: 1.05, Epic: 1.28, Legendary: 1.55 };

// ---- procedural living models (models.js pattern: ellipsoid bodies,
// tapered limb segments, lathe robes, tube tails/coils; no boxes).
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown Ethiopian card ' + id);
  var anim = [], parts = {}, meshes = 0;
  var root = new THREE.Group(); root.name = 'myth-ethiopian-' + id;
  var scale = RARITY_SCALE[card.rarity] || 1;
  root.scale.setScalar(scale);

  function mat(color, o) {
    o = o || {};
    return new THREE.MeshStandardMaterial({
      color: color, roughness: o.rough != null ? o.rough : 0.68,
      metalness: o.metal || 0,
      emissive: o.emissive || 0x000000, emissiveIntensity: o.ei || 0,
      transparent: o.opacity != null && o.opacity < 1,
      opacity: o.opacity != null ? o.opacity : 1,
      side: o.side ? THREE.DoubleSide : THREE.FrontSide });
  }
  function mesh(parent, geo, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.scale.set(sx != null ? sx : 1, sy != null ? sy : 1, sz != null ? sz : 1);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    m.castShadow = true; m.receiveShadow = true;
    parent.add(m); meshes++; return m;
  }
  var SPH = new THREE.SphereGeometry(1, 18, 13);
  var CONE = new THREE.ConeGeometry(1, 1, 12);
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
    var m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.66, r, len, 10), material);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = true; p.add(m); meshes++; return m;
  }
  function tube(p, pts, r, material) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]); }));
    var m = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, r, 9, false), material);
    m.castShadow = true; p.add(m); meshes++; return m;
  }
  function lathe(p, profile, material, x, y, z, s) {
    var pts = profile.map(function (q) { return new THREE.Vector2(q[0], q[1]); });
    return mesh(p, new THREE.LatheGeometry(pts, 24), material,
      x, y, z, s || 1, 1, s || 1);
  }
  function torus(p, material, x, y, z, R, r, rx, ry, rz, arc) {
    return mesh(p, new THREE.TorusGeometry(R, r, 9, 36, arc || Math.PI * 2),
      material, x, y, z, 1, 1, 1, rx, ry, rz);
  }
  function bob(obj, amp, speed, phase) {
    var y = obj.position.y;
    anim.push(function (t) {
      obj.position.y = y + Math.sin(t * speed + (phase || 0)) * amp; });
  }
  function sway(obj, axis, amp, speed, phase) {
    var base = obj.rotation[axis];
    anim.push(function (t) {
      obj.rotation[axis] = base + Math.sin(t * speed + (phase || 0)) * amp; });
  }
  function breathe(obj, amp, speed) {
    var sx = obj.scale.x, sy = obj.scale.y;
    anim.push(function (t) {
      var k = 1 + Math.sin(t * speed) * amp;
      obj.scale.set(sx * k, sy * (2 - k), obj.scale.z); });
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
    anim.push(function (t) {
      pts.rotation.y = t * 0.45;
      pts.position.y = Math.sin(t * 1.5) * 0.05; });
    return pts;
  }
  var GOLD = mat(0xd9a83f, { metal: 0.85, rough: 0.32 });
  var BRONZE = mat(0xa87c3f, { metal: 0.8, rough: 0.38 });
  var DARK = mat(0x1c1410, { rough: 0.55 });

  // Shared quadruped: hyena / goat / lamb / lion variants.
  function quadruped(parent, s, o) {
    o = o || {};
    var g = grp(parent, o.x || 0, 0, o.z || 0, 0, o.ry || 0, 0);
    g.scale.setScalar(s);
    var bodyM = mat(o.body), bellyM = mat(o.belly || o.body);
    var slope = o.kind === 'hyena' ? 0.16 : 0.02;
    var body = grp(g, 0, 0.78, 0, 0, 0, slope);
    ell(body, bodyM, 0, 0, 0, 0.62, 0.34, 0.30);
    ell(body, bodyM, 0.38, 0.08, 0, 0.34, 0.36, 0.30);        // chest/shoulders
    ell(body, bellyM, 0.02, -0.16, 0, 0.50, 0.24, 0.26);      // belly
    breathe(body, 0.02, 2.2);
    if (o.kind === 'hyena') {                                  // spots + crest
      var spotM = mat(o.spot);
      for (var i = 0; i < 16; i++) {
        var px = -0.48 + (i % 6) * 0.18, py = 0.16 - Math.floor(i / 6) * 0.20;
        ell(body, spotM, px, py, 0.285, 0.055, 0.05, 0.02);
        ell(body, spotM, px + 0.07, py - 0.05, -0.285, 0.05, 0.045, 0.02);
      }
      for (var j = 0; j < 5; j++)
        ell(body, mat(o.mane), 0.52 - j * 0.16, 0.36 - j * 0.03, 0,
          0.10, 0.14, 0.05, 0, 0, -0.35);
    }
    if (o.kind === 'lion')                                     // mane
      ell(body, mat(o.mane), 0.62, 0.22, 0, 0.30, 0.34, 0.30);
    // legs (forelegs longer for hyena)
    var legY = o.kind === 'hyena' ? [0.86, 0.62] : [0.72, 0.72];
    [[0.42, 0.17, legY[0]], [0.42, -0.17, legY[0]],
     [-0.44, 0.17, legY[1]], [-0.44, -0.17, legY[1]]].forEach(function (L) {
      var topY = 0.78 + (L[0] > 0 ? slope * 0.4 : -slope * 0.4);
      seg(g, L[0], topY, L[1], L[0] + 0.03, L[2] * 0.45, L[1], 0.085, bodyM);
      seg(g, L[0] + 0.03, L[2] * 0.45, L[1], L[0] + 0.05, 0.07, L[1], 0.055, bodyM);
      ell(g, bodyM, L[0] + 0.09, 0.05, L[1], 0.10, 0.05, 0.07);
    });
    // head, facing +X locally (group ry turns it toward +Z arena front)
    var head = grp(g, 0.78, 1.02 + slope, 0);
    ell(head, bodyM, 0, 0, 0, 0.24, 0.22, 0.20);
    var muzzleM = mat(o.muzzle || o.body);
    ell(head, muzzleM, 0.22, -0.07, 0, 0.20, 0.13, 0.14);
    ell(head, DARK, 0.40, -0.04, 0, 0.055, 0.045, 0.06);      // nose
    ell(head, DARK, 0.16, 0.07, 0.15, 0.035, 0.04, 0.03);     // eyes
    ell(head, DARK, 0.16, 0.07, -0.15, 0.035, 0.04, 0.03);
    var earL, earR;
    if (o.kind === 'hyena') {                                  // rounded ears
      earL = ell(head, bodyM, -0.06, 0.22, 0.14, 0.10, 0.11, 0.045);
      earR = ell(head, bodyM, -0.06, 0.22, -0.14, 0.10, 0.11, 0.045);
    } else if (o.kind === 'goat' || o.kind === 'lamb') {
      earL = ell(head, bodyM, -0.04, 0.10, 0.22, 0.13, 0.05, 0.06, 0.5, 0, -0.4);
      earR = ell(head, bodyM, -0.04, 0.10, -0.22, 0.13, 0.05, 0.06, -0.5, 0, -0.4);
      if (o.kind === 'goat') {
        var hornM = mat(o.horn);
        torus(head, hornM, -0.08, 0.20, 0.10, 0.17, 0.035, 0, 0.35, 2.2, 2.4);
        torus(head, hornM, -0.08, 0.20, -0.10, 0.17, 0.035, 0, -0.35, 2.2, 2.4);
        mesh(head, CONE, mat(o.belly), 0.18, -0.28, 0, 0.05, 0.16, 0.05, Math.PI, 0, 0);
      }
    } else {                                                   // lion ears
      earL = ell(head, bodyM, -0.02, 0.20, 0.13, 0.07, 0.07, 0.04);
      earR = ell(head, bodyM, -0.02, 0.20, -0.13, 0.07, 0.07, 0.04);
    }
    sway(head, 'z', 0.07, 1.4, o.phase || 0);
    sway(head, 'y', 0.12, 0.9, (o.phase || 0) + 1);
    if (earL) anim.push(function (t) {
      var tw = Math.max(0, Math.sin(t * 5.1 + (o.phase || 0))) > 0.96 ? 0.35 : 0;
      earL.rotation.x = tw; earR.rotation.x = -tw; });
    var tail = tube(g, [[-0.62, 0.88, 0], [-0.82, 0.66, 0.05], [-0.86, 0.42, 0.02]],
      o.kind === 'goat' ? 0.045 : 0.06, bodyM);
    ell(g, mat(o.muzzle || o.body), -0.86, 0.38, 0.02, 0.07, 0.10, 0.07);
    sway(tail, 'y', 0.18, 2.0, o.phase || 0);
    bob(g, 0.015, 2.2, o.phase || 0);
    return g;
  }

  function humanoid(o) {
    var g = grp(root, 0, 0, 0);
    var bulk = o.bulky || 1;
    var skinM = mat(o.skin, { rough: 0.58 });
    var clothM = mat(o.cloth, { rough: 0.82 });
    var trimM = mat(o.trim, { rough: 0.7 });
    var hairM = mat(o.hair, { rough: 0.85 });
    if (o.halo) {
      var halo = torus(g, mat(0xffd98a, { emissive: 0xd88a1e, ei: 0.9, rough: 0.4 }),
        0, 1.78, -0.34, 0.46, 0.035);
      anim.push(function (t) { halo.rotation.z = t * 0.25; });
    }
    // robe/dress: lathe, hem to waist; torso ellipsoid above
    var robe = lathe(g, [[0.001, 0], [0.46, 0.02], [0.40, 0.45], [0.30, 0.95],
      [0.27, 1.18]], clothM, 0, 0, 0, bulk);
    torus(g, trimM, 0, 0.10, 0, 0.445 * bulk, 0.028, Math.PI / 2);   // hem border
    torus(g, trimM, 0, 1.16, 0, 0.275 * bulk, 0.024, Math.PI / 2);   // waist border
    var torso = ell(g, clothM, 0, 1.38, 0, 0.30 * bulk, 0.34, 0.22 * bulk);
    breathe(torso, 0.025, 1.9);
    ell(g, trimM, 0, 1.52, 0.16, 0.20, 0.10, 0.10, 0.5);             // chest border band
    // draped shawl/mantle over one shoulder, swaying cloth tail
    var mantle = ell(g, clothM, -0.30, 1.30, -0.10, 0.16, 0.52, 0.07, 0.15, 0, 0.18);
    sway(mantle, 'z', 0.06, 1.6, 0.7);
    // head + face (subtle, individual; blink via eye scale)
    var head = grp(g, 0, 1.86, 0);
    ell(head, skinM, 0, 0, 0, 0.20, 0.24, 0.19);
    ell(head, skinM, 0, -0.02, 0.185, 0.035, 0.07, 0.035);            // nose
    var eyeL = ell(head, DARK, 0.075, 0.045, 0.165, 0.028, 0.034, 0.02);
    var eyeR = ell(head, DARK, -0.075, 0.045, 0.165, 0.028, 0.034, 0.02);
    anim.push(function (t) {
      var blink = (Math.sin(t * 0.9) > 0.985) ? 0.15 : 1;
      eyeL.scale.y = 0.034 * blink; eyeR.scale.y = 0.034 * blink; });
    ell(head, hairM, 0, 0.10, -0.05, 0.215, 0.20, 0.20);              // hair mass
    if (o.female) {                                                    // braided crown + fall
      torus(head, hairM, 0, 0.16, 0, 0.185, 0.055, Math.PI / 2 - 0.35);
      ell(head, hairM, 0, -0.28, -0.16, 0.19, 0.34, 0.09);
      ell(head, GOLD, 0.20, -0.10, 0.02, 0.03, 0.06, 0.03);           // earrings
      ell(head, GOLD, -0.20, -0.10, 0.02, 0.03, 0.06, 0.03);
    }
    if (o.beard) ell(head, hairM, 0, -0.17, 0.10, 0.15, 0.16, 0.11);
    if (o.crown) {
      torus(head, GOLD, 0, 0.17, 0, 0.20, 0.032, Math.PI / 2 - 0.18); // circlet
      mesh(head, CONE, GOLD, 0, 0.30, 0.10, 0.045, 0.13, 0.045);
    }
    sway(head, 'y', 0.10, 0.8, 0.4);
    parts.head = head;
    // arms: shoulder -> elbow -> hand; pose varies by role
    function arm(side, ex, ey, ez, hx, hy, hz) {
      seg(g, side * 0.28 * bulk, 1.56, 0, ex, ey, ez, 0.085, clothM);
      seg(g, ex, ey, ez, hx, hy, hz, 0.062, skinM);
      ell(g, skinM, hx, hy, hz, 0.065, 0.075, 0.065);
      torus(g, GOLD, hx, hy + 0.09, hz, 0.07, 0.018, Math.PI / 2);    // arm band
      return [hx, hy, hz];
    }
    if (o.weapon === 'spear' && o.shield) {                            // Mahrem
      var hand = arm(1, 0.52, 1.30, 0.10, 0.56, 1.02, 0.22);
      seg(g, hand[0], 0.18, hand[2], hand[0], 2.28, hand[2], 0.032, mat(0x6e4a2a));
      mesh(g, CONE, BRONZE, hand[0], 2.42, hand[2], 0.07, 0.30, 0.07);
      arm(-1, -0.50, 1.32, 0.14, -0.46, 1.10, 0.30);
      var shield = lathe(g, [[0.001, -0.05], [0.30, -0.02], [0.42, 0.05],
        [0.44, 0.10]], mat(0x8a6a42, { rough: 0.6 }), -0.46, 1.12, 0.34);
      shield.rotation.x = Math.PI / 2;
      ell(g, BRONZE, -0.46, 1.12, 0.46, 0.10, 0.10, 0.06);            // boss
      torus(g, GOLD, -0.46, 1.12, 0.42, 0.40, 0.022);
    } else if (o.weapon === 'spear' && o.bowl) {                       // Angabo
      var h2 = arm(1, 0.50, 1.34, 0.08, 0.52, 1.06, 0.20);
      seg(g, h2[0], 0.10, h2[2], h2[0] + 0.06, 2.05, h2[2], 0.03, mat(0x6e4a2a));
      mesh(g, CONE, BRONZE, h2[0] + 0.07, 2.17, h2[2], 0.06, 0.26, 0.06, 0, 0, -0.06);
      var h3 = arm(-1, -0.48, 1.30, 0.16, -0.42, 1.12, 0.38);
      lathe(g, [[0.001, 0], [0.16, 0.02], [0.20, 0.10], [0.21, 0.14]],
        mat(0x7a5230, { rough: 0.75 }), h3[0], h3[1], h3[2]);         // covered bowl
      ell(g, mat(0xe8dcc0), h3[0], h3[1] + 0.15, h3[2], 0.19, 0.05, 0.19);
    } else {                                                           // Makeda
      arm(1, 0.52, 1.62, 0.12, 0.58, 1.86, 0.26);                     // raised questioning hand
      var h4 = arm(-1, -0.50, 1.32, 0.14, -0.44, 1.14, 0.34);
      lathe(g, [[0.001, 0], [0.11, 0.02], [0.14, 0.16], [0.07, 0.26],
        [0.09, 0.32]], GOLD, h4[0], h4[1], h4[2]);                    // spice vessel
    }
    bob(g, 0.012, 1.9, 0);
    return g;
  }

  if (spec.plan === 'quadruped') {
    quadruped(root, 1.15, { kind: spec.kind, body: spec.body, belly: spec.belly,
      spot: spec.spot, mane: spec.mane, muzzle: spec.muzzle, horn: spec.horn,
      ry: -Math.PI / 2 + 0.35 });
    if (spec.kind === 'hyena') {                                       // Harar wall + hyena hole
      var wallM = mat(0x8a7460, { rough: 0.9 });
      var wall = grp(root, -0.15, 0, -0.85);
      for (var i = 0; i < 5; i++)
        ell(wall, wallM, -1.1 + i * 0.55, 0.62, 0, 0.34, 0.66, 0.20);
      ell(wall, mat(0x2a2018), 0.55, 0.30, 0.16, 0.20, 0.30, 0.10);   // dark hyena hole
      torus(wall, wallM, 0.55, 0.34, 0.20, 0.24, 0.05, 0, 0, 0, Math.PI);
    }
    if (spec.kind === 'goat') {                                        // coffee shrub
      var shrub = grp(root, 0.85, 0, -0.35);
      seg(shrub, 0, 0, 0, 0.08, 0.85, 0, 0.045, mat(0x5e4230));
      var leafM = mat(spec.leaf, { rough: 0.8 });
      for (var k = 0; k < 9; k++) {
        var a = k * 2.4;
        ell(shrub, leafM, Math.cos(a) * 0.30, 0.75 + (k % 3) * 0.22,
          Math.sin(a) * 0.26, 0.24, 0.10, 0.16, 0, a, 0.4);
        ell(shrub, mat(spec.cherry, { rough: 0.35 }),
          Math.cos(a) * 0.38, 0.68 + (k % 3) * 0.22, Math.sin(a) * 0.32 + 0.08,
          0.055, 0.055, 0.055);
      }
      sway(shrub, 'z', 0.05, 1.7, 1.2);
    }
  } else if (spec.plan === 'humanoid') {
    humanoid(spec);
    if (spec.lamb)
      quadruped(root, 0.62, { kind: 'lamb', body: 0xf0ead8, belly: 0xe8e0cc,
        x: -0.95, z: 0.35, ry: -Math.PI / 2 - 0.3, phase: 2 });
    if (spec.lion)
      quadruped(root, 0.78, { kind: 'lion', body: 0xc89850, belly: 0xe0c898,
        mane: 0x8a5e2e, muzzle: 0xa87c4a, x: 0.98, z: 0.30,
        ry: -Math.PI / 2 + 0.25, phase: 3 });
  } else if (spec.plan === 'serpent') {
    var bodyM2 = mat(spec.body, { rough: 0.5 });
    var bellyM2 = mat(spec.belly, { rough: 0.6 });
    var coilPts = [];
    for (var i2 = 0; i2 <= 28; i2++) {
      var t2 = i2 / 28, ang = t2 * Math.PI * 4.4, r2 = 0.95 - t2 * 0.42;
      coilPts.push([Math.cos(ang) * r2, 0.20 + t2 * 0.34, Math.sin(ang) * r2]);
    }
    tube(root, coilPts, 0.21, bodyM2);
    var neck = grp(root, 0.18, 0.52, 0.30);
    tube(neck, [[0, 0, 0], [0.05, 0.55, 0.10], [0.02, 1.05, 0.22],
      [-0.05, 1.42, 0.34]], 0.185, bodyM2);
    for (var j2 = 0; j2 < 6; j2++)                                    // belly scute rings
      torus(neck, bellyM2, 0.03 - j2 * 0.012, 0.25 + j2 * 0.20, 0.06 + j2 * 0.045,
        0.185, 0.028, Math.PI / 2 - 0.25);
    var sHead = grp(neck, -0.05, 1.52, 0.40);
    ell(sHead, bodyM2, 0, 0, 0, 0.24, 0.19, 0.34);
    ell(sHead, bodyM2, 0, -0.06, 0.30, 0.17, 0.11, 0.22);             // snout
    mesh(sHead, CONE, mat(spec.horn, { rough: 0.45 }), 0, 0.26, -0.02,
      0.07, 0.42, 0.07, -0.35);                                       // single horn
    var eyeM = mat(spec.eye, { emissive: spec.eye, ei: 1.2, rough: 0.3 });
    ell(sHead, eyeM, 0.15, 0.07, 0.16, 0.045, 0.055, 0.04);
    ell(sHead, eyeM, -0.15, 0.07, 0.16, 0.045, 0.055, 0.04);
    ell(sHead, DARK, 0.15, 0.10, 0.13, 0.09, 0.035, 0.07, 0, 0, 0.4); // black brows
    ell(sHead, DARK, -0.15, 0.10, 0.13, 0.09, 0.035, 0.07, 0, 0, -0.4);
    [-0.09, 0.09].forEach(function (tx) {                              // fangs
      mesh(sHead, CONE, mat(0xf2ead6), tx, -0.17, 0.38, 0.032, 0.16, 0.032, Math.PI);
    });
    var tongueM = mat(0xb83a3a, { rough: 0.4 });
    tube(sHead, [[0, -0.10, 0.48], [0.03, -0.12, 0.68], [0.10, -0.10, 0.82]], 0.018, tongueM);
    tube(sHead, [[0, -0.10, 0.48], [-0.03, -0.12, 0.68], [-0.10, -0.10, 0.82]], 0.018, tongueM);
    sway(neck, 'z', 0.07, 1.1, 0);
    sway(sHead, 'y', 0.16, 0.9, 0.8);
    bob(sHead, 0.03, 1.4, 0.5);
    parts.head = sHead;
    tube(root, [[-0.95, 0.20, -0.2], [-1.35, 0.14, 0.25], [-1.15, 0.10, 0.75]],
      0.10, bodyM2);                                                  // tail tip
  } else if (spec.plan === 'spell') {
    var waterM = mat(spec.water, { rough: 0.35, opacity: 0.92 });
    var siltM = mat(spec.silt, { rough: 0.5, opacity: 0.9 });
    var foamM = mat(spec.foam, { rough: 0.6 });
    var rockM = mat(spec.rock, { rough: 0.95 });
    lathe(root, [[0.001, 0], [1.05, 0.02], [1.12, 0.14], [0.9, 0.24]],
      waterM, 0, 0, 0);                                               // flood base
    var crest = grp(root, 0, 0.15, -0.25);
    tube(crest, [[-0.95, 0.25, 0], [-0.55, 1.05, 0.12], [0.05, 1.55, 0.30],
      [0.62, 1.25, 0.52], [0.85, 0.55, 0.72]], 0.30, waterM);         // cresting wave
    tube(crest, [[-0.80, 0.15, 0.18], [-0.30, 0.80, 0.34], [0.35, 1.05, 0.55],
      [0.72, 0.45, 0.78]], 0.20, siltM);                              // silt band
    for (var i3 = 0; i3 < 14; i3++) {                                 // foam
      var ft = i3 / 13;
      ell(crest, foamM, -0.85 + ft * 1.65, 0.55 + Math.sin(ft * Math.PI) * 1.05,
        0.22 + ft * 0.55, 0.13, 0.10, 0.11);
    }
    sway(crest, 'x', 0.06, 1.8, 0);
    bob(crest, 0.04, 2.0, 0.6);
    [-1.15, 1.15].forEach(function (rx) {                              // gorge rocks
      mesh(root, CONE, rockM, rx, 0.55, -0.45, 0.55, 1.25, 0.55, 0.12, 0, rx > 0 ? -0.18 : 0.18);
      ell(root, rockM, rx * 0.92, 0.16, 0.35, 0.34, 0.22, 0.30);
    });
    particles(root, 42, 0xdff2f2, 0.045, 0.95, 1.7, 0.25);            // spray
  } else if (spec.plan === 'artefact') {
    var stoneM = mat(spec.stone, { rough: 0.92 });
    var stoneD = mat(spec.stoneDark, { rough: 0.95 });
    lathe(root, [[0.001, 0], [0.85, 0.02], [0.92, 0.12], [0.72, 0.20]],
      stoneD, 0, 0, 0);                                               // plinth mound
    var shape = new THREE.Shape();                                    // tapered stele slab
    shape.moveTo(-0.46, 0); shape.lineTo(0.46, 0);
    shape.lineTo(0.36, 1.95);
    shape.absarc(0, 1.95, 0.36, 0, Math.PI, false);
    shape.lineTo(-0.46, 0);
    var stele = mesh(root,
      new THREE.ExtrudeGeometry(shape, { depth: 0.30, bevelEnabled: true,
        bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 }),
      stoneM, 0, 0.14, -0.15);
    parts.stele = stele;
    for (var row = 0; row < 6; row++) {                               // false windows
      var wy = 0.78 + row * 0.24, ww = 0.34 - row * 0.018;
      [-ww * 0.55, ww * 0.55].forEach(function (wx) {
        ell(root, stoneD, wx, wy, 0.175, 0.075, 0.10, 0.025);
      });
      [-0.30, 0, 0.30].forEach(function (bx) {                        // beam-end bosses
        var boss = mesh(root, new THREE.CylinderGeometry(0.035, 0.035, 0.10, 10),
          stoneD, bx * (1 - row * 0.04), wy + 0.13, 0.19);
        boss.rotation.x = Math.PI / 2;
      });
    }
    ell(root, stoneD, 0, 0.42, 0.175, 0.16, 0.30, 0.03);              // false door
    torus(root, stoneD, 0, 0.62, 0.185, 0.16, 0.028, 0, 0, 0, Math.PI);
    ell(root, BRONZE, 0.09, 0.42, 0.21, 0.035, 0.035, 0.03);          // door ring boss
    var glow = torus(root, mat(0xffd98a, { emissive: 0xd88a1e, ei: 0.7, rough: 0.4 }),
      0, 2.28, 0, 0.40, 0.025, Math.PI / 2 - 0.25);
    anim.push(function (t) {
      glow.material.emissiveIntensity = 0.55 + Math.sin(t * 2.0) * 0.25; });
    bob(root, 0.008, 1.2, 0);
  }

  particles(root, card.rarity === 'Legendary' ? 40 : 22, spec.aura,
    0.04, 0.95, 1.9, 0.15);
  root.userData = {
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); },
    parts: parts,
    meta: { id: id, rarity: card.rarity, scale: scale,
      height: 2.1 * scale, meshes: meshes, plan: spec.plan,
      research: RESEARCH[id], artSpec: ART_SPECS[id] }
  };
  return root;
}

// ---- balance + validation ----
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
function validateExpansion(existingIds) {
  var problems = [], seen = {};
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    if (existingIds && existingIds.indexOf(c.id) >= 0)
      problems.push(c.id + ' collides with existing catalogue');
    if (FACTIONS.indexOf(c.faction) < 0)
      problems.push(c.id + ' bad faction');
    if (RARITIES.indexOf(c.rarity) < 0) problems.push(c.id + ' bad rarity');
    if (TYPES.indexOf(c.type) < 0) problems.push(c.id + ' bad type');
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    c.keywords.forEach(function (k) {
      if (KEYWORDS.indexOf(k) < 0) problems.push(c.id + ' keyword ' + k); });
    if (!RESEARCH[c.id]) problems.push(c.id + ' missing research');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
  });
  if (CARDS.length !== 8) problems.push('roster has ' + CARDS.length + ' cards, want 8');
  RARITIES.forEach(function (r) {
    var n = CARDS.filter(function (c) { return c.rarity === r; }).length;
    if (n !== 2) problems.push(r + ' count ' + n + ', want 2'); });
  if (CARDS.filter(function (c) { return c.type === 'Spell'; }).length !== 1)
    problems.push('want exactly 1 Spell');
  if (CARDS.filter(function (c) { return c.type === 'Artefact'; }).length !== 1)
    problems.push('want exactly 1 Artefact');
  if (FUSIONS.length !== 2) problems.push('want 2 fusion recipes');
  FUSIONS.forEach(function (f) {
    if (!byId[f.recipe[0]]) problems.push('fusion ' + f.id + ' home ingredient missing'); });
  if (!HERO_POWERS.Ethiopian) problems.push('no hero power');
  if (!VOICES.Ethiopian) problems.push('no faction voice');
  if (!ARENAS['aksum-highlands']) problems.push('no arena');
  return problems;
}

return { FACTIONS: FACTIONS, RARITIES: RARITIES, TYPES: TYPES,
  KEYWORDS: KEYWORDS, CARDS: CARDS, byId: byId, FUSIONS: FUSIONS,
  HERO_POWERS: HERO_POWERS, VOICES: VOICES, ARENAS: ARENAS,
  RESEARCH: RESEARCH, ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
  buildModel: buildModel, cardValue: cardValue, cardBudget: cardBudget,
  balanceRatio: balanceRatio, emergenceFor: emergenceFor,
  validateExpansion: validateExpansion };
});
