// Aether Duel — expansion mythology: HAWAIIAN (8 roster cards + 2 fusion).
// Roster: Common 2 / Rare 2 / Epic 2 / Legendary 2 = 6 Units + 1 Spell +
// 1 Artefact. Fusion cards are invented cross-mythology combinations,
// labelled as such, and are NOT part of the 8-card roster count.
// Plain script like myth-celtic-meso-slavic-poly.js: window.AD.MYTH_HAWAIIAN
// in the browser, module.exports under Node. Coordinator integration:
//   CARDS    -> append to catalogue (fields match game/src/cards.js exactly).
//               Art: assets/art/<id>.jpg (raw panel, no baked text),
//               assets/cards/<id>.jpg (framed, UI-typeset text).
//   FACTION  -> merge into data.js FACTIONS (hero power included).
//   VOICES   -> merge into audio.js VOICES ({f,t} shape; keys = card id for
//               named figures + 'Hawaiian' faction fallback).
//   ARENAS   -> palette fields match arenas.js ARENAS entries exactly, plus
//               props/pillars notes; pillars on the rim following the lanes,
//               plinths sunk into the floor, never in a lane / before a crystal.
//   FUSIONS  -> recipes {id,home,recipe,minCombinedCost,energyCost} as in
//               myth-celtic-meso-slavic-poly.js (+1 energy, 2 units one lane).
//   buildModel(id, THREE) -> procedural 3D model matching ART_SPECS[id]:
//               THREE.Group, base y=0, faces +Z, userData {idle(t),parts,meta}.
//               No BoxGeometry; ellipsoid/lathe/tube/segment forms only.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validateExpansion() recomputes; table in
// docs/myth-hawaiian.md). Rarity = deck frequency, not lore rank: a young
// generic mo'o is Common, the great akua Kāne/Pele are Legendary.
//
// RESEARCH FIRST (Gun's rule) + LIVING CULTURE: Native Hawaiian religion
// (ka ho'omana kahiko and its living continuations) is practised today;
// Pele is revered as 'ohana/'aumakua by some families, mo'o and pueo are
// 'aumakua guardians, heiau are sacred places. RESEARCH[id] records the
// canonical form BEFORE art/model; ART_SPECS + buildModel follow it.
// Hard limits for every card: dignified, never caricature; NO tiki-bar
// aesthetic, NO copied ki'i (carved deity image) forms, NO kapa/tattoo
// (kakau) patterns, NO hula/lei/grass-skirt/ukulele tourist shorthand,
// NO heiau altar, offerings (ho'okupu), 'awa ceremony or chant text in
// art, NO Disney Moana likeness for Māui, NO "Pele's curse" rock jokes,
// no sexualised Pele. Human forms of Kāne/Kanaloa have no single canonical
// portrait: Kāne is an artist-interpretation elder defined by his kinolau
// (sunlight, fresh water, kalo, bamboo); Kanaloa uses his canonical
// kinolau, the he'e (octopus), instead of an invented portrait.
// IDs pele-kilauea / maui-hawaii are deliberately distinct from the
// Polynesian set's pele/maui so both modules can load without collision;
// coordinator may alias/replace the Polynesian duplicates at merge time.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_HAWAIIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = ['Hawaiian'];
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// Hero power (cost 2, benchmarked vs data.js hero powers and the other
// expansion sets: comparable swing, no strictly-better effect).
var FACTION = {
  Hawaiian: { name: 'Hawaii', god: 'Kāne', color: '#e0582e',
    hero: { name: 'Cahaya & Mata Air', cost: 2,
      desc: 'Sembuhkan kristalmu terlemah 2 dan unitmu terlemah +1 HP. Tanpa unit: sembuhkan kristal 3.' } }
};
var HERO_POWERS = { Hawaiian: FACTION.Hawaiian.hero };

// Voice profiles, audio.js VOICES-compatible {f:Hz, t:waveform} + character.
// Abstract synth timbres only — never an imitation of oli (chant) or mele.
var VOICES = {
  Hawaiian:        { f: 165, t: 'triangle', character: 'warm, unhurried, open-air' },
  'pele-kilauea':  { f: 196, t: 'triangle', character: 'dignified warm alto, volcanic weight' },
  kane:            { f: 110, t: 'sine',     character: 'calm deep, spring-clear' },
  kanaloa:         { f: 82,  t: 'sine',     character: 'deep tide bass, slow swell' },
  'maui-hawaii':   { f: 185, t: 'triangle', character: 'cheerful young tenor, quick grin' },
  'moo-muda':      { f: 73,  t: 'sine',     character: 'low pond rumble, patient' },
  pueo:            { f: 330, t: 'sine',     character: 'soft daytime hoot, watchful' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses existing engine keys where behaviour matches. New keys
// (spellKaneSpring, artManaiakalani, kanaloaRoot, kaneLife) are flagged in
// docs/myth-hawaiian.md with the nearest existing fx as interim fallback.
var RAW = [
  // ---- Hawaiian roster (8) ----
  ['pueo','Pueo','Penjaga Berbulu Cokelat','Hawaiian','Common','Unit',2,2,3,0.6,
    'Terbang: lewati unit darat','flying',['flying'],'pueo-owl',0.42,
    'Ia menjaga dari langit siang. Yang dijaganya tidak pernah benar-benar sendirian.'],
  ['moo-muda','Moʻo Muda','Penjaga Kolam Air Tawar','Hawaiian','Common','Unit',2,1,5,0.1,
    'Perisai kolam: -1 damage pertama','shield',['shield'],'moo-lizard',0.48,
    'Kolam ini ada penjaganya. Ambil seperlunya, pulang dengan hormat.'],
  ['mata-air-kane','Mata Air Kāne','Air Pemberi Hidup','Hawaiian','Rare','Spell',3,0,0,6.6,
    'Sembuhkan kristal 3, unit segaris +1 HP','spellKaneSpring',['heal','buff'],'spell-spring',0.50,
    'Di mana Kāne dan Kanaloa berhenti, air jernih mulai mengalir.'],
  ['manaiakalani','Mānaiakalani','Kail Bintang Māui','Hawaiian','Rare','Artefact',4,0,0,8.2,
    'Unit Hawaii +1 ATK','artManaiakalani',['buff'],'artefact-hook',0.45,
    'Kail yang pernah mengangkat pulau kini tergantung di antara bintang.'],
  ['maui-hawaii','Māui','Pengail Pulau, Penjerat Matahari','Hawaiian','Epic','Unit',5,4,5,2.6,
    'Kail Mānaiakalani: tarik musuh ke jalurnya','pull',['pull'],'maui-hook',0.36,
    'Ia mengail pulau dari dasar laut dan mengikat matahari agar hari lebih panjang.'],
  ['kanaloa','Kanaloa','Akua Samudra Dalam','Hawaiian','Epic','Unit',6,4,7,2.6,
    'Lengan heʻe: kunci 1 unit, sembuhkan kristal 2','kanaloaRoot',['root','heal'],'kanaloa-octopus',0.45,
    'Samudra dalam bukan tempat kosong. Ada yang menjaganya, ada yang menyembuhkan.'],
  ['pele-kilauea','Pele','Pelehonuamea, Pencipta Tanah','Hawaiian','Legendary','Unit',7,5,6,4.7,
    'Lava Halemaʻumaʻu: 3 damage ke satu jalur','zeusLane',['poison'],'pele-volcano',0.38,
    'Ia menciptakan tanah dengan api. Hormati tanahnya, hormati penciptanya.'],
  ['kane','Kāne','Akua Air Tawar & Cahaya','Hawaiian','Legendary','Unit',8,5,8,4.6,
    'Cahaya & mata air: sembuhkan kristal 4, unitmu +1 HP','kaneLife',['heal','buff'],'kane-spring',0.36,
    'Ia adalah cahaya matahari, air jernih, dan kalo yang memberi hidup.'],

  // ---- Fusion (2, invented cross-mythology combinations) ----
  ['moo-kraken','Moʻo Kraken','Fusion Hawaii × Laut','Fusion','Epic','Fusion',6,5,6,2.6,
    'Tentakel penjaga: kunci 2 unit musuh','root2',['root'],'moo-kraken',0.44,
    'Penjaga kolam bertemu raja kedalaman. Air tawar dan air asin sepakat.'],
  ['burung-api-kilauea','Burung Api Kīlauea','Fusion Hawaii × Olympus','Fusion','Legendary','Fusion',7,5,6,5.0,
    'Bangkit sekali dengan 3 HP, terbang','revive3',['revive','flying'],'lava-phoenix',0.42,
    'Dua api, satu kebangkitan di atas kaldera.']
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
var byId = {}; CARDS.forEach(function (c) { byId[c.id] = c; });

// Fusion recipes: one Hawaiian ingredient + one existing Greek/Sea card.
var FUSIONS = [
  { id: 'moo-kraken', home: 'Hawaiian', recipe: ['moo-muda', 'kraken'],
    minCombinedCost: 7, energyCost: 1,
    note: 'Hawaiian x Sea: freshwater mo\'o guardian + deep-sea kraken' },
  { id: 'burung-api-kilauea', home: 'Hawaiian', recipe: ['pele-kilauea', 'phoenix'],
    minCombinedCost: 7, energyCost: 1,
    note: 'Hawaiian x Olympus: Pele lava + phoenix rebirth (invented bird, not a Pele form)' }
].map(function (f) { f.card = byId[f.id]; return f; });

// Arena theme spec in arenas.js palette format. Pillars integrated: same rim
// coordinates/footprint rules as arenas.js (lanes x -4.9/0/+4.9, mirrored
// pillar pairs + brazier pair on two-step plinths sunk into the floor, never
// in a lane or before a crystal); only capital/motif/material change so
// readability and lane colours never change. The caldera is a distant
// landscape backdrop, NOT a heiau: no altar platform, no ki'i, no offerings.
var ARENAS = {
  kilauea: { id: 'kilauea', name: 'Tepi Kaldera Kīlauea',
    unlock: 'Menang melawan kubu Hawaii',
    sky: { low: [0.10,0.16,0.24], mid: [0.42,0.42,0.48], top: [0.98,0.72,0.48],
           sunDir: [-0.5,0.32,-0.8], sunCol: [1.0,0.72,0.45] },
    fog: { color: 0x3a3644, near: 40, far: 126 },
    hemi: [0xffe0c0, 0x1e2a30, 1.02],
    sun: [0xffc890, 2.9, -24, 20, -26], fill: [0x7fd4c8, 0.5],
    stone: { h: 20, s: 10, l: 26 }, marble: '#2c2a30', rock: { h: 16, s: 12, l: 18 },
    trim: 0xd8542e, trimEmissive: 0x4a1404, rune: '255,170,110',
    heart: 0xff8a4e, heartEmissive: 0xd84a12, flame: 0xff6a1e, flameLight: 0xff7a2e,
    clouds: 0xf0d8c8, cloudOpacity: 0.42, ambient: 'embers', pillarH: 1.0, lintel: false,
    props: ['distant Kilauea caldera rim + faint lava-lake glow far behind opponent crystals (landscape only, no altar/heiau)',
            'ohi\'a lehua trees with red blossom clusters on rim rocks',
            'black basalt field with thin glowing lava cracks outside the lanes',
            'steam wisps rising from rim vents; ocean horizon beyond the caldera'],
    pillars: 'plain black basalt pillars, smooth uncarved bands (no ki\'i faces, no copied carving), coral-sand plinths, lava-glow braziers' }
};
var ARENA_LIST = [{ id: 'kilauea', name: ARENAS.kilauea.name, unlock: ARENAS.kilauea.unlock }];

// ---- Research sheet (Gun's rule). form/head/body/limbs/clothing/weapons/
// symbols/colours/variants/limits/mustNotChange per card, researched before
// art/model. Full citations in docs/myth-hawaiian.md.
var RESEARCH = {
 pueo:{form:'Pueo, endemic Hawaiian short-eared owl (Asio flammeus sandwichensis); kinolau of \'aumakua ancestral guardians for many families, also a kinolau of Kane in some lists',head:'round facial disk, dark patches around bright yellow eyes, black bill, ear tufts barely visible (short-eared)',body:'stocky mottled brown-and-buff owl, pale streaked chest',limbs:'broad wings, buoyant mothlike flight; hunts by day over open grassland',clothing:'none',weapons:'talons (hunter of rodents/insects/small birds)',symbols:'daylight grassland, fence post perch',colours:'mottled dark brown, buff, yellow eyes',variants:'Pueonuiakea/Pueonuiokona owl-guardian mo\'olelo (named figures, not used)',limits:'living \'aumakua; generic unnamed pueo only, no family guardian claimed; endangered on O\'ahu',mustNotChange:'mottled brown + yellow eyes + round disk; never barn-owl heart face, never horned-owl tufts'},
 'moo-muda':{form:'Mo\'o: reptilian water deities/guardians (akua/\'aumakua) of freshwater ponds, fishponds (loko i\'a), streams; mostly female, shapeshifters; 288 catalogued by Brown (2022). "Muda" (young/small) is a game invention for Common rarity',head:'lizard head, sleek, no horns, no ears',body:'long sleek dark lizard/serpentine body lying in pond water, 12-30 ft in Kamakau via Beckwith (this young one smaller)',limbs:'four short lizard legs with claws, long tail',clothing:'none',weapons:'none; guardianship itself',symbols:'freshwater pool, reeds, fishpond wall stones',colours:'near-black green, wet sheen',variants:'beautiful-woman human form; named mo\'o (Kihawahine, Hauwahine) belong to places/families',limits:'generic UNNAMED mo\'o only; no named guardian, no dragon wings/fire/horns, not a monster to hunt',mustNotChange:'dark sleek lizard in freshwater, no wings, no fire'},
 'mata-air-kane':{form:'Springs opened by Kane and Kanaloa travelling together seeking water for \'awa (Kumukahi mo\'olelo); fresh water is Kane\'s most important kinolau. Spell name is descriptive Indonesian, NOT the mele title "Ka Wai a Kane" (chant text not used)',head:'none (place spell)',body:'clear spring bubbling from dark rock into a pool, kalo leaves, bamboo',limbs:'none',clothing:'none',weapons:'none',symbols:'spring, rainbow in spray, kalo, \'ohe bamboo',colours:'clear teal water, green kalo, dark basalt',variants:'springs at Ka\'u, Hamakua, Kalihi in the mo\'olelo',limits:'no people, no \'awa ceremony, no chant words in art',mustNotChange:'empty spring + kalo + bamboo, no figures'},
 manaiakalani:{form:'Manaiakalani, Maui\'s great fishhook; also the summer-fall star family (Scorpius hook + Summer Triangle line coil) fishing for Pimoe (UH Kaho\'iwai). Hawaiian sources do not make it a grandmother\'s jawbone — that is Maori Murirangawhenua, do not import',head:'none (artefact)',body:'large curved polished hook with coiled braided line',limbs:'none',clothing:'none',weapons:'itself (hook that caught the ocean floor / islands)',symbols:'Scorpius stars, coiled line, ocean below',colours:'pale polished hook (material not claimed), dark line, star white',variants:'Kamakaunuiamaui star name; baited with \'alae wing in some versions (not shown)',limits:'no blood bait, no jawbone claim, no readable star-chart text',mustNotChange:'big curved hook + coiled line + stars'},
 'maui-hawaii':{form:'Maui, kupua culture hero / ancient chief, son of Hina in Kumulipo genealogy; Hawaiian feats: fishing up islands with Manaiakalani tricking brothers to paddle, lassoing the sun\'s rays at Haleakala (house of the sun) so Hina\'s kapa could dry, lifting sky, killing Long Eel Tuna',head:'young adult man, long dark hair, cheerful',body:'strong young hero, human scale (not giant)',limbs:'human arms holding hook and rope',clothing:'plain woven kihei cloak over one shoulder + malo, NO patterns, no tattoos',weapons:'Manaiakalani hook, rope lasso',symbols:'sun with roped rays, Haleakala crater rim, canoe prow',colours:'warm brown skin, sand cloak, sun gold',variants:'rope from sister\'s hair / coconut-husk kaula / wiliwili tree by version; island deeds differ',limits:'NO Disney Moana likeness/body/tattoos, no kakau patterns, dignified hero not comic relief',mustNotChange:'young adult + big hook + rope + sun'},
 kanaloa:{form:'Kanaloa, one of four great akua (Ku, Lono, Kane, Kanaloa); deep ocean, voyaging, fishing/fishponds, healing; paired with Kane in spring-opening travels; Kaho\'olawe also bears his name',head:'he\'e (octopus) head/mantle — his canonical kinolau (also squid, porpoise, banana per UH Kaho\'iwai)',body:'great octopus rising from deep ocean',limbs:'eight arms, suckers, curling tips',clothing:'none (kinolau form, no invented human portrait)',weapons:'none; arms root/hold',symbols:'deep ocean, voyaging canoe sail far behind, fish',colours:'deep teal-purple octopus, dark blue sea',variants:'underworld/dead association in some sources (not emphasised); tall calm human in modern art (not used)',limits:'no ki\'i carving copy, no kraken horror framing — he is a healer/guardian',mustNotChange:'octopus kinolau, eight arms, calm majesty'},
 'pele-kilauea':{form:'Pele / Pelehonuamea, akua of volcanoes and fire, creator and destroyer of land; home Halema\'uma\'u crater, Kilauea; revered as \'ohana/\'aumakua by some Puna/Ka\'u families (NPS); body is lava and steam',head:'woman, long black hair',body:'dignified female figure standing on cooled lava, lava glow at hem',limbs:'human arms, one holding Pa\'oa digging staff',clothing:'flowing red-and-black garment (folklore red dress / Johnsen painting red shades), fully modest',weapons:'Pa\'oa digging staff; lava itself',symbols:'Halema\'uma\'u caldera, lava flow, \'ohi\'a lehua blossoms nearby, small white dog at her side (folklore form/companion)',colours:'red, black, lava orange, black hair',variants:'old woman in white, white dog, lava/steam kinolau; no single authorised portrait',limits:'artist interpretation only; no offerings/ritual, no taking-lava curse joke, never sexualised, never blonde (Hitchcock portrait was criticised and replaced)',mustNotChange:'red/black, long black hair, Pa\'oa staff, volcano; white dog optional but canonical folklore'},
 kane:{form:'Kane, one of four great akua; life, creation, sunlight, fresh water, forest; "god of fresh water and life" (\'olelo no\'eau via Kumukahi); paired with Kanaloa opening springs; kinolau: sunlight, spring water, kalo, \'ohe bamboo, rainbow, pueo',head:'elder man, calm, grey-streaked hair (artist interpretation — no canonical human portrait)',body:'dignified elder standing by a spring',limbs:'human arms, staff resting (spring-opening mo\'olelo uses spears/staff thrust into ground)',clothing:'plain light woven kihei cloak + malo, NO patterns, no tattoos',weapons:'plain staff (not a war weapon)',symbols:'sunrise, spring, kalo leaves, bamboo, faint rainbow, pueo far above',colours:'sun gold, spring teal, kalo green, sand cloak',variants:'specific forms Kanehoalani/Kanehekili (thunder)/Kaneikawaiola; upright stone representation (pohaku o Kane is a prayer stone — not depicted as altar)',limits:'no ki\'i carving copy, no altar/offerings, no chant text',mustNotChange:'elder + spring + sunlight + kalo/bamboo kinolau'},
 'moo-kraken':{form:'INVENTED fusion: generic mo\'o + Greek kraken',head:'mo\'o lizard head',body:'long dark lizard body with octopus tentacles at rear',limbs:'four lizard legs + curling tentacles',clothing:'none',weapons:'tentacles',symbols:'pool meeting open sea',colours:'dark green-black, teal tentacles',variants:'none',limits:'generic mo\'o only, labelled fusion invention',mustNotChange:'lizard front + tentacles, no wings/fire'},
 'burung-api-kilauea':{form:'INVENTED fusion: Kilauea lava + Greek phoenix (not a Pele form, not a Hawaiian bird)',head:'firebird head with crest',body:'radiant bird rising over caldera, lava-orange plumage',limbs:'spread wings, long tail feathers',clothing:'none',weapons:'fire',symbols:'caldera glow, embers',colours:'lava orange, red, black rock',variants:'none',limits:'labelled fusion; never present as Pele\'s kinolau',mustNotChange:'glowing bird over caldera'}
};

// ---- 2D art specs: composition/palette/must/mustNot per card. Raw panel
// tall, subject mid-frame, no baked text/letters anywhere; UI crops with
// artFocus. Painterly, restrained glow, correct anatomy (catalogue QC rule).
var ART_SPECS = {
 pueo:{composition:'pueo in low buoyant flight over sunlit grassland, wings spread, three-quarter front',palette:'mottled brown/buff, yellow eyes, pale gold sky, green-gold grass',must:'round facial disk, dark eye patches, streaked chest',mustNot:'barn-owl heart face, ear-tuft horns, night moon scene, cartoon eyes'},
 'moo-muda':{composition:'young dark mo\'o half-submerged in a clear freshwater pool, head raised, tail curving through reeds',palette:'near-black green body, teal pool, reed green, soft daylight',must:'sleek lizard body, four legs, long tail, wet sheen',mustNot:'wings, horns, fire breath, dragon spikes, sea waves'},
 'mata-air-kane':{composition:'spring bursting from dark basalt into a clear pool, kalo leaves and bamboo framing, rainbow in spray',palette:'teal water, kalo green, black rock, sun gold',must:'empty landscape, bubbling spring',mustNot:'people, ceremony, text, altar stones'},
 manaiakalani:{composition:'great curved hook with coiled line suspended over dark ocean, Scorpius stars above',palette:'pale hook, indigo night, star white, deep teal sea',must:'hook curve readable, line coil, star hook shape',mustNot:'jawbone/skull, blood, letters, metal harpoon'},
 'maui-hawaii':{composition:'young Maui on Haleakala rim lassoing sun rays with rope, Manaiakalani hook in other hand, crater behind',palette:'sun gold, warm brown, sand cloak, crater rust',must:'young adult, plain cloak, hook + rope + sun',mustNot:'Disney likeness, tattoos, giant body, grass skirt'},
 kanaloa:{composition:'great calm octopus rising from deep ocean swell, eight arms curling, distant voyaging sail',palette:'deep teal-purple, dark blue sea, dawn rim light',must:'eight arms, suckers, calm eye',mustNot:'kraken horror, ship-crushing, humanoid tiki body'},
 'pele-kilauea':{composition:'Pele standing on cooled black lava before Halema\'uma\'u glow, Pa\'oa staff, red-black garment flowing, small white dog beside her, lehua blossoms foreground',palette:'red, black, lava orange, steam grey',must:'long black hair, modest red-black dress, staff, caldera',mustNot:'sexualised dress, blonde hair, offerings, lei/hula pose, text'},
 kane:{composition:'elder Kane beside a clear spring at sunrise, staff resting, kalo and bamboo around, faint rainbow, pueo distant',palette:'sun gold, spring teal, kalo green, sand',must:'calm elder, plain cloak, spring + sunlight',mustNot:'ki\'i carving face, altar, patterns, tattoos, text'},
 'moo-kraken':{composition:'dark mo\'o with tentacled rear rising where pool meets sea',palette:'black-green, teal, foam white',must:'lizard head/legs + tentacles',mustNot:'wings, fire, ship wreck horror'},
 'burung-api-kilauea':{composition:'lava-orange firebird rising from caldera embers, wings spread',palette:'lava orange, red, black rock, ember gold',must:'bird form, long tail feathers',mustNot:'woman form, Pele portrait, text'}
};

// ---- 3D model specs: plan + colours + accessories, derived from RESEARCH
// + ART_SPECS so the emerged form matches the painted panel.
var MODEL_SPECS = {
 pueo:{plan:'owl',body:0x7a5a3a,belly:0xd8c098,face:0x9a7a52,eyes:0xffd83c,aura:0xffe8a8},
 'moo-muda':{plan:'lizard',body:0x1e2e26,belly:0x3a5a48,aura:0x7fe0c8,water:true},
 'mata-air-kane':{plan:'spell',kind:'spring',aura:0x8fe8d8},
 manaiakalani:{plan:'artefact',kind:'hook',aura:0xffe8b8},
 'maui-hawaii':{plan:'humanoid',skin:0xa87048,cloth:0xd8c098,hair:0x241a12,weapon:'hook',rope:true,sun:true,aura:0xffd890},
 kanaloa:{plan:'octopus',body:0x2e5a6e,accent:0x5a4a7a,aura:0x5ec8e8,water:true},
 'pele-kilauea':{plan:'humanoid',skin:0xa87048,cloth:0xa82e22,cloak:0x1c1618,hair:0x120e0c,female:true,weapon:'paoa',dog:true,lava:true,aura:0xff6a2e},
 kane:{plan:'humanoid',skin:0x9a6a4a,cloth:0xe8dcc0,hair:0xb8b0a0,beard:true,weapon:'staff',spring:true,sun:true,aura:0xffe8a8},
 'moo-kraken':{plan:'lizard',body:0x1e2e26,belly:0x2e6a72,tentacles:true,aura:0x7fe0e8,water:true},
 'burung-api-kilauea':{plan:'bird',body:0xd85a22,accent:0xffc040,longTail:true,lava:true,aura:0xffa040}
};
var RARITY_SCALE = { Common: 0.78, Rare: 0.95, Epic: 1.18, Legendary: 1.45 };

// ---- procedural 3D builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, lathe robes, tube tails/arms; no boxes). THREE passed in.
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown hawaiian card ' + id);
  var anim = [], parts = {};
  var root = new THREE.Group(); root.name = 'myth-hawaiian-' + id;
  function mat(color, o) {
    o = o || {};
    var p = { color: color, roughness: o.rough != null ? o.rough : 0.65,
              metalness: o.metal || 0 };
    if (o.emissive) { p.emissive = o.emissive; p.emissiveIntensity = o.ei != null ? o.ei : 0.9; }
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
    return mesh(p, SPH, m, x, y, z, sx, sy, sz, rx, ry, rz); }
  function grp(p, x, y, z, rx, ry, rz) {
    var g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0);
    g.rotation.set(rx || 0, ry || 0, rz || 0); if (p) p.add(g); return g; }
  function seg(p, ax, ay, az, bx, by, bz, r, m) {
    var a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz);
    var d = b.clone().sub(a), len = d.length();
    var mm = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.68, r, len, 10), m);
    mm.position.copy(a).add(b).multiplyScalar(0.5);
    mm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    mm.castShadow = true; p.add(mm); return mm; }
  function tube(p, pts, r, m) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]); }));
    var mm = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, r, 9, false), m);
    mm.castShadow = true; p.add(mm); return mm; }
  function lathe(p, profile, m, x, y, z, s) {
    var pts = profile.map(function (q) { return new THREE.Vector2(q[0], q[1]); });
    return mesh(p, new THREE.LatheGeometry(pts, 24), m, x, y, z, s || 1, 1, s || 1); }
  function bob(obj, amp, speed, phase) {
    var y = obj.position.y;
    anim.push(function (t) { obj.position.y = y + Math.sin(t * speed + (phase || 0)) * amp; }); }
  function sway(obj, axis, amp, speed, phase) {
    var base = obj.rotation[axis];
    anim.push(function (t) { obj.rotation[axis] = base + Math.sin(t * speed + (phase || 0)) * amp; }); }
  function particles(p, n, color, size, spread, height, y0) {
    var arr = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var a = i * 2.39996, r = spread * (0.35 + ((i * 37) % 10) / 12);
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = (y0 || 0) + ((i * 53) % 17) / 17 * height;
      arr[i * 3 + 2] = Math.sin(a) * r; }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    var pts = new THREE.Points(g, new THREE.PointsMaterial({ color: color,
      size: size, transparent: true, opacity: 0.75,
      blending: THREE.AdditiveBlending, depthWrite: false }));
    p.add(pts);
    anim.push(function (t) { pts.rotation.y = t * 0.5; pts.position.y = Math.sin(t * 1.6) * 0.06; });
    return pts; }
  var DARK = mat(0x241e1a, { rough: 0.8 });
  var WOOD = mat(0x6a4a2e, { rough: 0.85 });
  var WATER = mat(0x2e8aa8, { rough: 0.25, opacity: 0.82 });
  var LAVA = mat(0xff5a14, { emissive: 0xd83c04, ei: 1.1, rough: 0.5 });
  var ROCK = mat(0x2c2a30, { rough: 0.95 });

  function waterBase(p, r) {
    var w = lathe(p, [[0.01,0],[r,0],[r*1.04,0.10],[r*0.9,0.16],[0.01,0.18]], WATER, 0, 0, 0);
    sway(w, 'y', 0.05, 0.7); return w; }
  function sunDisc(p, x, y, z, r) {
    var s = ell(p, mat(0xffd860, { emissive: 0xffa018, ei: 1.2 }), x, y, z, r, r, r * 0.28);
    for (var i = 0; i < 8; i++) {
      var a = i / 8 * Math.PI * 2;
      seg(p, x + Math.cos(a) * r * 1.15, y + Math.sin(a) * r * 1.15, z,
             x + Math.cos(a) * r * 1.55, y + Math.sin(a) * r * 1.55, z, 0.035,
             mat(0xffc040, { emissive: 0xff9010, ei: 0.9 })); }
    bob(s, 0.04, 1.1); return s; }
  function hookShape(p, x, y, z, s, m) { // big curved hook + barb, tube form
    var g = grp(p, x, y, z);
    tube(g, [[0,0.55,0],[0.05,0.1,0],[0.12,-0.35,0],[0.38,-0.62,0],
             [0.68,-0.55,0],[0.78,-0.22,0],[0.66,0.02,0]], 0.075, m);
    mesh(g, CONE, m, 0.62, 0.10, 0, 0.09, 0.22, 0.09, 0, 0, 0.5);
    g.scale.setScalar(s); sway(g, 'z', 0.06, 1.3); return g; }
  function wings(p, color, scale, y) {
    var out = [];
    [-1, 1].forEach(function (s) {
      var w = grp(p, s * 0.18, y || 1.05, -0.08);
      var fm = mat(color, { rough: 0.9 });
      for (var i = 0; i < 6; i++) {
        var f = i / 5;
        ell(w, fm, s * (0.24 + f * 0.58), 0.26 - f * 0.34, -0.04 - f * 0.08,
            0.34 - f * 0.10, 0.07, 0.17, 0, s * 0.3, s * (0.65 - f * 0.5)); }
      w.scale.setScalar(scale || 1); out.push(w);
      sway(w, 'z', 0.14, 2.2, s > 0 ? 0 : 0.4); });
    parts.wingL = out[0]; parts.wingR = out[1]; return out; }

  function humanoid() {
    var skin = mat(spec.skin, { rough: 0.6 }), cloth = mat(spec.cloth, { rough: 0.9 });
    var hairM = mat(spec.hair, { rough: 0.85 });
    var g = grp(root, 0, 0, 0);
    if (spec.lava) { // cooled lava plinth with glowing cracks (Pele)
      lathe(g, [[0.01,0],[0.85,0],[0.95,0.14],[0.7,0.26],[0.01,0.3]], ROCK, 0, 0, 0);
      tube(g, [[-0.7,0.16,0.3],[-0.2,0.24,0.45],[0.3,0.2,0.35],[0.75,0.14,0.15]], 0.035, LAVA);
      particles(g, 42, 0xff8a3c, 0.045, 0.85, 1.7, 0.15); }
    if (spec.spring) { waterBase(g, 0.9);
      ell(g, ROCK, -0.55, 0.28, -0.25, 0.42, 0.34, 0.36);
      ell(g, ROCK, 0.6, 0.22, -0.3, 0.36, 0.28, 0.3);
      [-0.75, 0.8].forEach(function (x) { // kalo leaves + bamboo
        seg(g, x, 0.1, 0.25, x * 1.1, 0.75, 0.3, 0.035, mat(0x3a7a3a));
        ell(g, mat(0x4a9a4a, { rough: 0.8 }), x * 1.12, 0.88, 0.32, 0.30, 0.10, 0.22, 0.4, 0, x > 0 ? -0.5 : 0.5); });
      particles(g, 30, 0xbfeef0, 0.04, 0.7, 1.1, 0.2); }
    var baseY = spec.lava || spec.spring ? 0.26 : 0.02;
    // long garment / cloak lathe (modest, plain, no patterns)
    lathe(g, [[0.01,0],[0.46,0],[0.40,0.55],[0.27,1.05],[0.30,1.32],[0.01,1.38]],
          cloth, 0, baseY, 0);
    if (spec.cloak) lathe(g, [[0.01,0],[0.52,0],[0.44,0.7],[0.30,1.25],[0.01,1.3]],
          mat(spec.cloak, { rough: 0.95 }), 0, baseY, -0.10);
    ell(g, skin, 0, baseY + 1.58, 0.02, 0.21, 0.25, 0.22); // head
    // hair: cap + long fall for Pele/Maui, short grey for Kane
    ell(g, hairM, 0, baseY + 1.68, -0.05, 0.23, 0.20, 0.23);
    if (spec.female || spec.weapon === 'hook')
      ell(g, hairM, 0, baseY + 1.18, -0.20, 0.24, 0.55, 0.13);
    if (spec.beard) ell(g, hairM, 0, baseY + 1.40, 0.14, 0.15, 0.20, 0.10);
    // arms (tapered segments), pose by weapon
    var armR = spec.weapon === 'hook' ? [0.62, baseY + 1.95, 0.15] : [0.55, baseY + 1.15, 0.18];
    seg(g, -0.26, baseY + 1.30, 0.05, -0.55, baseY + 0.92, 0.16, 0.085, skin);
    seg(g, 0.26, baseY + 1.30, 0.05, armR[0], armR[1], armR[2], 0.085, skin);
    ell(g, skin, -0.57, baseY + 0.90, 0.17, 0.09, 0.09, 0.09);
    ell(g, skin, armR[0], armR[1], armR[2], 0.09, 0.09, 0.09);
    if (spec.weapon === 'hook') {
      parts.hook = hookShape(g, armR[0] - 0.05, armR[1] - 0.15, 0.22, 0.95,
                             mat(0xe8dcc0, { rough: 0.35 }));
      if (spec.rope) tube(g, [[-0.57,baseY+0.9,0.17],[-0.95,baseY+1.5,0.1],
                              [-0.85,baseY+2.15,-0.25]], 0.035, mat(0xc8a878, { rough: 0.95 }));
      if (spec.sun) parts.sun = sunDisc(g, -0.95, baseY + 2.35, -0.45, 0.34); }
    if (spec.weapon === 'paoa' || spec.weapon === 'staff') {
      seg(g, 0.55, baseY + 0.05, 0.20, 0.60, baseY + 1.95, 0.16, 0.045, WOOD);
      if (spec.weapon === 'paoa')
        mesh(g, CONE, WOOD, 0.60, baseY + 2.05, 0.16, 0.07, 0.24, 0.07); }
    if (spec.sun && spec.weapon === 'staff')
      parts.sun = sunDisc(g, -0.85, baseY + 2.25, -0.5, 0.36);
    if (spec.dog) { // small white dog (Pele folklore companion)
      var d = grp(g, -0.72, baseY, 0.38), wm = mat(0xf2eee6, { rough: 0.9 });
      ell(d, wm, 0, 0.24, 0, 0.26, 0.17, 0.15);
      ell(d, wm, 0.28, 0.38, 0, 0.14, 0.13, 0.12);
      mesh(d, CONE, wm, 0.24, 0.54, 0.07, 0.05, 0.13, 0.05);
      mesh(d, CONE, wm, 0.24, 0.54, -0.07, 0.05, 0.13, 0.05);
      [[-0.16,0.09],[0.16,0.09],[-0.16,-0.09],[0.16,-0.09]].forEach(function (q) {
        seg(d, q[0], 0.16, q[1], q[0], 0.01, q[1], 0.04, wm); });
      tube(d, [[-0.26,0.3,0],[-0.42,0.44,0],[-0.5,0.6,0]], 0.035, wm);
      parts.dog = d; bob(d, 0.015, 2.4); }
    bob(g, 0.02, 1.2); parts.body = g; return g;
  }

  function owl() {
    var g = grp(root, 0, 0.55, 0), body = mat(spec.body, { rough: 0.95 });
    ell(g, body, 0, 0.55, 0, 0.34, 0.46, 0.30);
    ell(g, mat(spec.belly, { rough: 0.95 }), 0, 0.48, 0.20, 0.24, 0.36, 0.16);
    ell(g, mat(spec.face, { rough: 0.95 }), 0, 1.02, 0.10, 0.30, 0.27, 0.22); // round disk
    [-1, 1].forEach(function (s) { // dark eye patches + yellow eyes
      ell(g, DARK, s * 0.13, 1.05, 0.27, 0.10, 0.12, 0.05);
      ell(g, mat(spec.eyes, { emissive: 0xcc9900, ei: 0.5 }), s * 0.13, 1.05, 0.31, 0.055, 0.055, 0.04); });
    mesh(g, CONE, DARK, 0, 0.92, 0.32, 0.05, 0.12, 0.05, Math.PI, 0, 0); // black bill
    wings(g, spec.body, 0.95, 0.78);
    ell(g, body, 0, 0.10, -0.28, 0.20, 0.08, 0.34, 0.5, 0, 0); // tail
    bob(g, 0.09, 2.0); parts.body = g; return g;
  }

  function lizard() {
    if (spec.water) waterBase(root, 1.0);
    var g = grp(root, 0, 0.10, 0), body = mat(spec.body, { rough: 0.45 });
    tube(g, [[-0.15,0.22,-0.85],[0.25,0.30,-0.35],[-0.1,0.34,0.15],[0.05,0.42,0.55]],
         0.21, body); // long sleek body in pool
    ell(g, body, 0.08, 0.52, 0.78, 0.20, 0.16, 0.30); // head, no horns
    ell(g, mat(spec.belly, { rough: 0.5 }), 0.08, 0.42, 0.82, 0.15, 0.10, 0.24);
    [-1, 1].forEach(function (s) {
      ell(g, mat(0xffd83c, { emissive: 0x997700, ei: 0.4 }), s * 0.13, 0.60, 0.92, 0.04, 0.04, 0.04);
      seg(g, s * 0.22, 0.30, 0.38, s * 0.48, 0.06, 0.55, 0.07, body);
      seg(g, s * 0.20, 0.28, -0.42, s * 0.46, 0.06, -0.30, 0.08, body); });
    tube(g, [[-0.15,0.22,-0.85],[-0.55,0.16,-1.15],[-0.9,0.12,-0.85]], 0.11, body); // tail
    if (spec.tentacles) for (var i = 0; i < 5; i++) {
      var a = (i / 4 - 0.5) * 1.7;
      tube(g, [[Math.sin(a)*0.3,0.25,-0.7],[Math.sin(a)*0.85,0.18,-1.15],
               [Math.sin(a)*1.05,0.55,-1.3]], 0.075, mat(spec.belly, { rough: 0.5 })); }
    // reeds
    [-0.85, 0.9, -0.7].forEach(function (x, i) {
      seg(root, x, 0.05, -0.5 + i * 0.4, x * 1.05, 0.95, -0.45 + i * 0.4, 0.025, mat(0x3a7a3a)); });
    sway(g, 'y', 0.06, 0.9); bob(g, 0.03, 1.4); parts.body = g; return g;
  }

  function octopus() {
    waterBase(root, 1.05);
    var g = grp(root, 0, 0.12, 0), body = mat(spec.body, { rough: 0.4 });
    ell(g, body, 0, 1.05, -0.1, 0.52, 0.62, 0.48); // mantle
    ell(g, mat(spec.accent, { rough: 0.45 }), 0, 1.38, -0.12, 0.40, 0.34, 0.38);
    [-1, 1].forEach(function (s) {
      ell(g, mat(0xf0e8d8), s * 0.34, 0.92, 0.30, 0.11, 0.11, 0.07);
      ell(g, DARK, s * 0.34, 0.92, 0.37, 0.055, 0.07, 0.04); });
    for (var i = 0; i < 8; i++) { // eight arms, curling tips
      var a = i / 8 * Math.PI * 2, dx = Math.sin(a), dz = Math.cos(a) * 0.8;
      tube(g, [[dx*0.35,0.62,dz*0.35],[dx*0.85,0.28,dz*0.85],
               [dx*1.05,0.14,dz*1.05],[dx*0.92,0.42,dz*0.92]], 0.11, body); }
    bob(g, 0.05, 1.1); sway(g, 'y', 0.05, 0.7); parts.body = g; return g;
  }

  function bird() {
    var g = grp(root, 0, 0.45, 0), body = mat(spec.body,
      { emissive: 0x8a2804, ei: 0.55, rough: 0.6 });
    if (spec.lava) { lathe(root, [[0.01,0],[0.95,0],[1.05,0.16],[0.75,0.3],[0.01,0.34]], ROCK, 0, 0, 0);
      tube(root, [[-0.8,0.18,0.35],[0,0.3,0.5],[0.8,0.16,0.2]], 0.04, LAVA);
      particles(root, 48, 0xff9a3c, 0.05, 0.9, 1.9, 0.2); }
    ell(g, body, 0, 0.72, 0, 0.30, 0.44, 0.34, -0.25, 0, 0);
    ell(g, body, 0, 1.22, 0.16, 0.19, 0.20, 0.20);
    mesh(g, CONE, mat(0xffc040, { emissive: 0xcc7700, ei: 0.6 }), 0, 1.18, 0.42,
         0.07, 0.26, 0.07, Math.PI / 2, 0, 0);
    for (var i = 0; i < 3; i++)
      mesh(g, CONE, mat(spec.accent, { emissive: 0xcc7700, ei: 0.7 }),
           (i - 1) * 0.09, 1.48, 0.05, 0.05, 0.30, 0.05, -0.4, 0, (i - 1) * 0.35);
    wings(g, spec.body, 1.15, 0.95);
    for (var j = 0; j < 5; j++) { var f = (j - 2) * 0.16;
      tube(g, [[f*0.5,0.42,-0.3],[f,0.05,-0.75],[f*1.3,-0.25,-1.05]], 0.045,
           mat(spec.accent, { emissive: 0xcc5500, ei: 0.7 })); }
    bob(g, 0.08, 1.8); parts.body = g; return g;
  }

  function spellSpring() {
    var g = grp(root, 0, 0, 0);
    waterBase(g, 1.0);
    ell(g, ROCK, -0.45, 0.42, -0.35, 0.55, 0.48, 0.42);
    ell(g, ROCK, 0.5, 0.34, -0.4, 0.44, 0.38, 0.36);
    tube(g, [[0,0.75,-0.3],[0.05,1.15,-0.1],[0.15,0.75,0.25],[0.2,0.25,0.45]],
         0.09, mat(0x9fe4e8, { rough: 0.2, opacity: 0.85 })); // spring arc
    [-0.85, 0.9].forEach(function (x) {
      seg(g, x, 0.1, 0.3, x * 1.08, 1.0, 0.32, 0.035, mat(0x3a7a3a));
      ell(g, mat(0x4a9a4a), x * 1.1, 1.12, 0.34, 0.34, 0.11, 0.24, 0.4, 0, x > 0 ? -0.5 : 0.5); });
    var rb = [0xe85e5e,0xe8a83c,0xe8d85e,0x5ec86a,0x4a8fd8];
    rb.forEach(function (c, i) { // faint rainbow in spray
      var t = mesh(g, TOR, mat(c, { opacity: 0.4, emissive: c, ei: 0.35 }),
                   0, 0.35, -0.55, 1.05 - i * 0.07, 1.05 - i * 0.07, 1);
      t.geometry = new THREE.TorusGeometry(1, 0.022, 8, 40, Math.PI); });
    particles(g, 36, 0xbfeef0, 0.04, 0.75, 1.3, 0.2);
    parts.body = g; return g;
  }

  function artefactHook() {
    var g = grp(root, 0, 0, 0);
    lathe(g, [[0.01,0],[0.8,0],[0.88,0.12],[0.62,0.24],[0.01,0.28]], ROCK, 0, 0, 0);
    waterBase(g, 0.95);
    parts.hook = hookShape(g, -0.42, 1.15, 0, 1.35, mat(0xe8dcc0, { rough: 0.3 }));
    for (var i = 0; i < 3; i++) // coiled line
      mesh(g, TOR, mat(0xc8a878, { rough: 0.95 }), 0.55, 0.38 + i * 0.13, 0.25,
           0.30 - i * 0.04, 0.30 - i * 0.04, 1, Math.PI / 2, 0, 0);
    for (var j = 0; j < 9; j++) { // Scorpius-like star arc (abstract dots)
      var a = j / 8 * 2.2 - 0.4;
      ell(g, mat(0xfff2c8, { emissive: 0xffd860, ei: 1.0 }),
          Math.cos(a) * 0.95, 1.55 + Math.sin(a) * 0.55, -0.55, 0.045, 0.045, 0.045); }
    bob(g, 0.03, 1.2); parts.body = g; return g;
  }

  if (spec.plan === 'humanoid') humanoid();
  else if (spec.plan === 'owl') owl();
  else if (spec.plan === 'lizard') lizard();
  else if (spec.plan === 'octopus') octopus();
  else if (spec.plan === 'bird') bird();
  else if (spec.plan === 'spell') spellSpring();
  else if (spec.plan === 'artefact') artefactHook();
  else throw new Error('unknown plan ' + spec.plan);

  var scale = RARITY_SCALE[card.rarity] * (card.type === 'Fusion' ? 1.09 : 1);
  root.scale.set(scale, scale, scale);
  var meshes = 0; root.traverse(function (o) { if (o.isMesh) meshes++; });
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
function validateExpansion(existingIds) {
  var problems = [], seen = {};
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    if (existingIds && existingIds.indexOf(c.id) >= 0)
      problems.push(c.id + ' collides with existing catalogue');
    if (FACTIONS.indexOf(c.faction) < 0 && c.faction !== 'Fusion')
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
  var roster = CARDS.filter(function (c) { return c.faction === 'Hawaiian'; });
  if (roster.length !== 8) problems.push('Hawaiian roster ' + roster.length + ' cards');
  RARITIES.forEach(function (r) {
    var n = roster.filter(function (c) { return c.rarity === r; }).length;
    if (n !== 2) problems.push('Hawaiian ' + r + ' count ' + n); });
  var spells = roster.filter(function (c) { return c.type === 'Spell'; }).length;
  var arts = roster.filter(function (c) { return c.type === 'Artefact'; }).length;
  var units = roster.filter(function (c) { return c.type === 'Unit'; }).length;
  if (spells !== 1 || arts !== 1 || units !== 6)
    problems.push('Hawaiian type split U' + units + ' S' + spells + ' A' + arts);
  if (FUSIONS.length !== 2) problems.push('fusions ' + FUSIONS.length);
  FUSIONS.forEach(function (f) {
    if (!byId[f.id]) problems.push('fusion missing card ' + f.id);
    if (!byId[f.recipe[0]]) problems.push('fusion ' + f.id + ' home ingredient missing');
  });
  if (!HERO_POWERS.Hawaiian) problems.push('Hawaiian no hero power');
  if (!VOICES.Hawaiian) problems.push('Hawaiian no voice');
  if (!ARENAS.kilauea) problems.push('Hawaiian no arena');
  return problems;
}

return { FACTIONS: FACTIONS, FACTION: FACTION, RARITIES: RARITIES, TYPES: TYPES,
  KEYWORDS: KEYWORDS, CARDS: CARDS, byId: byId, FUSIONS: FUSIONS,
  HERO_POWERS: HERO_POWERS, VOICES: VOICES, ARENAS: ARENAS, ARENA_LIST: ARENA_LIST,
  RESEARCH: RESEARCH, ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
  buildModel: buildModel, cardValue: cardValue, cardBudget: cardBudget,
  balanceRatio: balanceRatio, validateExpansion: validateExpansion };
});
