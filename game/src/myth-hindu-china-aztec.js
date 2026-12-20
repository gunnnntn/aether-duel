// Aether Duel — expansion module: HINDU + CHINESE + AZTEC/MAYA mythologies.
// Self-contained (coordinator wires it in; nothing here edits data.js/cards.js/
// models.js/audio.js/arenas.js). Plain script + Node compatible, like data.js:
//
//   AD.MYTH_HCA.CARDS            36 cards (10 per mythology + 6 cross fusions)
//   AD.MYTH_HCA.FACTIONS         faction info + hero power per faction
//   AD.MYTH_HCA.VOICES           voice profiles (audio.js {f,t} compatible)
//   AD.MYTH_HCA.ARENAS           arena theme specs (arenas.js palette format)
//   AD.MYTH_HCA.FUSIONS          fusion recipes (ingredients may be Greek ids)
//   AD.MYTH_HCA.buildModel(id, THREE)  procedural living 3D, userData.idle(t)
//   AD.MYTH_HCA.validate()       counts / rarity spread / balance band checks
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio value/budget inside 0.90–1.10 (recomputed by helpers).
// Retune 2026-12-21 (AI sim): Chinese buffed most (ruyi cost 3, persik
// cost 2, +1 stat on nezha/giok/wukong/qinglong, qilin heal 3);
// Hindu/AztecMaya small +1-stat buffs. Hero powers unchanged.
// Rarity spread per mythology: Common 2, Rare 3, Epic 3, Legendary 2,
// including exactly 1 Spell (Rare) + 1 Artefact (Epic).
//
// Research rule (Gun): every character's canonical form was researched before
// art/model work; full research sheets + sources live in
// docs/myth-hindu-china-aztec.md. Each card carries `canonicalForm` and
// `mustNotChange` so 2D art and 3D model stay locked to the researched form.
// Hindu treatment: living religion — dignified epithets, epic heroes /
// creatures / artefacts, no mockery, no sacred symbols as jokes or loot.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_HCA = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Hindu: { name: 'Hindu', color: '#e07a2e', arena: 'kuil-monsun',
    hero: { name: 'Berkat Monsun', cost: 2, fx: 'heroMonsoon',
      desc: 'Sembuhkan kristalmu terlemah 2 dan unit sekutu terlemah 2.' } },
  Chinese: { name: 'Tiongkok', color: '#d64541', arena: 'taman-giok',
    hero: { name: 'Langkah Awan', cost: 2, fx: 'heroCloudStep',
      desc: 'Pindahkan 1 unit sekutu ke jalur sebelah; unit itu mendapat Perisai (-1 damage pertama).' } },
  AztecMaya: { name: 'Aztek-Maya', color: '#2ea88a', arena: 'piramida-kalender',
    hero: { name: 'Siklus Kalender', cost: 2, fx: 'heroCalendar',
      desc: 'Tarik 1 kartu; unit sekutu di satu jalur pilihanmu +1 ATK ronde ini.' } },
  Fusion: { name: 'Fusion', color: '#ff7ad9', arena: null, hero: null }
};

// [slug, name, epithet, faction, origin, rarity, type, cost, atk, hp,
//  effectValue, effect, fx, keywords, model, focusX, focusY, flavour,
//  canonicalForm, mustNotChange[]]
var RAW = [
  // ================= HINDU (10) =================
  ['naga-sungai','Naga Sungai','Penjaga Arus Suci','Hindu','Hindu','Common','Unit',2,2,3,0.4,
    'Gigitan bisa: racun 1','poison1',['poison'],'naga-hooded',0.5,0.42,
    'Sungai mengingat siapa yang menjaganya.',
    'Semi-divine cobra being: hooded cobra form with 1–7+ heads fanned as a canopy, coiled serpent body, tied to waters and treasure-guarding.',
    ['multi-hood cobra canopy','coiled serpent body, no legs','river/lotus setting']],
  ['penjaga-kuil','Penjaga Kuil','Dwarapala Gerbang','Hindu','Hindu (Jawa)','Common','Unit',2,1,4,0.6,
    'Perisai: -1 damage pertama','shield',['shield'],'dwarapala-statue',0.5,0.40,
    'Gerbang ini tidak pernah tidur.',
    'Dvarapala door-guardian statue at a shrine entrance: massive stone figure, club/mace in hand, fierce guardian face, temple steps and pillars.',
    ['stone statue, not living flesh','mace/club in hand','temple gate setting']],
  ['apsara','Apsara','Penari Langit','Hindu','Hindu','Rare','Unit',3,3,4,1.3,
    'Tarian: sembuhkan unit segaris 2','healLane',['heal','buff'],'apsara-dancer',0.55,0.38,
    'Langkahnya membuat awan ikut menari.',
    'Celestial singer-dancer of Indra\'s court: youthful, elegant, graceful dance pose, flowing celestial garments, gold jewellery, lotus petals/clouds.',
    ['elegant dance pose','modest flowing attire','gold jewellery, serene expression']],
  ['rakshasa','Rakshasa','Penjaga Hutan Kuno','Hindu','Hindu','Rare','Unit',4,4,5,1.1,
    'Amuk: +1 ATK saat terluka','enrage',['enrage','buff'],'rakshasa-guardian',0.5,0.36,
    'Hutan tua punya penjaganya sendiri.',
    'Powerful shape-shifting forest being of the epics: large fierce humanoid, dark skin, fangs/claws in fierce form; not all rakshasa are evil (Vibhishana, Ghatotkacha).',
    ['noble fierce humanoid, not caricature demon','dark teal skin + gold ornaments','curved sword lowered, forest setting']],
  ['hujan-monsun','Hujan Monsun','Berkat Musim Hujan','Hindu','Asia Selatan','Rare','Spell',3,0,0,6.9,
    '1 damage jalur musuh + sembuh kristal 2','spellMonsoon',['heal'],'spell-monsoon',0.5,0.42,
    'Hujan datang, sawah bernapas lagi.',
    'Seasonal monsoon rain over rice terraces and a distant temple: dark storm clouds, rain streaks, flooded green terraces.',
    ['rain + terraces + temple silhouette','no people','no deity figure']],
  ['arjuna','Arjuna','Pemanah Gandiva','Hindu','Mahabharata','Epic','Unit',5,5,5,2.3,
    'Gandiva: serangan ganda sekali','doubleOnce',['double','hunt'],'arjuna-archer',0.52,0.36,
    'Satu sasaran. Satu napas. Satu panah.',
    'Pandava archer prince: great golden bow Gandiva (gold-embellished, famed in Virata Parva), quiver of arrows, crown and armour, noble determined expression.',
    ['large golden bow drawn','quiver on back','crown + gold armour']],
  ['bhima','Bhima','Kekuatan Pandawa','Hindu','Mahabharata','Epic','Unit',6,6,7,2.2,
    'Kuat: damage ke kristal +2','crystalBonus',['crystal-damage','enrage'],'bhima-mace',0.46,0.36,
    'Gunung pun minggir kalau ia lewat.',
    'Second Pandava, strongest of the brothers: huge broad-chested heavy-limbed man, long thick arms, great iron gada mace resting on shoulder.',
    ['massive broad build, biggest Pandava','heavy round-headed gada on shoulder','human hero, no animal features']],
  ['vajra','Vajra','Petir Indra','Hindu','Weda','Epic','Artefact',4,0,0,8.6,
    'Unit Hindu +1 ATK','artVajra',['buff'],'artefact-vajra',0.5,0.44,
    'Petir yang tidak pernah patah.',
    'Indra\'s thunderbolt: short double-ended sceptre, central sphere/hub, prongs at each end curving inward to meet the central axis (five-pronged form), metal, symmetrical.',
    ['symmetrical double-ended form','central sphere','inward-curving prongs, no blade']],
  ['hanuman','Hanuman','Utusan Setia Rama','Hindu','Ramayana','Legendary','Unit',7,5,7,4.2,
    'Terbang: lewati unit darat, Perisai','hanumanLeap',['flying','shield'],'hanuman-hero',0.5,0.42,
    'Kesetiaan bisa melompati samudra.',
    'Revered vanara hero: monkey form standing erect like a human, red face in temple iconography, heroic build, gada mace, crown, leaping over the ocean to Lanka. Living deity — dignified only.',
    ['erect heroic vanara, never cartoon monkey','gada mace + crown + orange sash','red-warm face, reverent pose','no mockery, no defeat jokes']],
  ['garuda','Garuda','Raja Burung Langit','Hindu','Hindu','Legendary','Unit',8,6,7,5.0,
    'Angin sayap: 2 damage satu jalur','garudaWind',['flying','multi-attack'],'garuda-sovereign',0.5,0.40,
    'Sayapnya membuka jalan di langit.',
    'Divine eagle, vahana of Vishnu: eagle head and vast wings, humanoid golden body, white head, red wings in classic description, crown and gold ornaments.',
    ['eagle head + vast wings','white head, red-gold wings, golden body','crowned, reverent, no rider']],

  // ================= CHINESE (10) =================
  ['roh-lentera','Roh Lentera','Cahaya Festival','Chinese','Tiongkok','Common','Unit',1,1,2,0.2,
    'Saat mati: tarik 1 kartu','deathDraw',['draw'],'lantern-spirit',0.5,0.40,
    'Cahaya kecil pun bisa menuntun pulang.',
    'Round red paper lantern over a bamboo frame, gold tassels, warm flame inside; red = good fortune and warding off evil, round = wholeness/reunion.',
    ['round red lantern + gold tassels','flame glow inside','no readable characters']],
  ['jiangshi','Jiangshi','Lompatan Malam','Chinese','Tiongkok','Common','Unit',2,3,2,0.2,
    'Hisap qi: sembuh sebesar damage','lifesteal',['lifesteal','heal'],'jiangshi-hopper',0.5,0.38,
    'Dengar lompatannya? Itu tandanya menjauh.',
    'Reanimated corpse that hops with outstretched arms, drains qi (not blood), wears Qing-dynasty burial/official clothes with a paper talisman on the forehead.',
    ['arms stretched forward, hopping pose','Qing robe + hat','blank talisman on forehead']],
  ['huli-jing','Huli Jing','Rubah Sembilan Ekor','Chinese','Tiongkok','Rare','Unit',3,3,4,1.3,
    'Pesona: musuh segaris -1 ATK','sirenAura',['buff'],'huli-jing-fox',0.5,0.42,
    'Sembilan ekor, seribu cerita.',
    'Fox spirit (huli jing / nine-tailed fox): elegant fox with exactly nine flowing tails, moonlight, plum blossoms; morally ambiguous, not purely evil.',
    ['exactly nine tails','fox form, elegant','moon + plum blossom']],
  ['qilin','Qilin','Pembawa Keberuntungan','Chinese','Tiongkok','Rare','Unit',3,2,5,1.5,
    'Aura lembut: sembuhkan kristal 3','healCrystal',['heal','buff'],'qilin-beast',0.5,0.42,
    'Ia melangkah tanpa menginjak yang hidup.',
    'Gentle chimerical beast: deer-like body, single horn, dragon scales, ox tail, horse hooves; benevolent omen that avoids trampling living things.',
    ['single horn','scales + hooves, no claws','gentle expression, mane']],
  ['persik-keabadian','Persik Keabadian','Buah Taman Langit','Chinese','Tiongkok','Rare','Spell',2,0,0,5.0,
    'Sembuhkan unit 3 + Perisai','spellPeach',['heal','shield'],'spell-peach',0.5,0.44,
    'Satu gigitan, seribu tahun.',
    'Peach of Immortality from the Queen Mother of the West\'s garden: large ripe glowing peach on a gnarled branch, blossoms, cranes; grants longevity/immortality.',
    ['one giant ripe peach on branch','blossoms + cranes','no people']],
  ['nezha','Nezha','Pangeran Teratai','Chinese','Tiongkok','Epic','Unit',5,5,5,2.6,
    'Roda api: pindah jalur + serangan ganda','nezhaWheels',['move','double','flying'],'nezha-prince',0.5,0.40,
    'Api kecil yang berani melawan laut.',
    'Youthful lotus-reborn deity: hair in two buns, red Armillary Sash (Huntian Ling), Wind-Fire Wheels under feet, Fire-Tipped Spear, golden Universe Ring (Qiankun Circle).',
    ['two hair buns','red sash flowing','two flaming wheels under feet','spear + golden ring']],
  ['penjaga-giok','Penjaga Giok','Singa Gerbang Kuil','Chinese','Tiongkok','Epic','Unit',6,4,9,2.2,
    'Aura batu: unit segaris -1 damage','jadeGuard',['shield','buff'],'jade-lion',0.5,0.42,
    'Batu giok tidak pernah berkedip.',
    'Guardian lion (shishi): stylised stone lion statue at temple/palace entrance, curled mane, male lion with paw on embroidered ball; protective pair symbolism.',
    ['stone lion statue, curled mane','paw on embroidered ball','seated guardian pose']],
  ['ruyi-jingu-bang','Ruyi Jingu Bang','Tongkat Emas Sakti','Chinese','Journey to the West','Epic','Artefact',3,0,0,7.2,
    'Unit Tiongkok +1 ATK','artRuyi',['buff'],'artefact-ruyi',0.5,0.44,
    'Kecil jadi jarum, besar jadi tiang langit.',
    'Sun Wukong\'s gold-banded staff: iron pillar that changes size at will; novel form is black iron/steel with a golden ring at each end, astronomical charts and inscription (modern art often red-gold).',
    ['long staff, gold bands at both ends','cloud-scroll ends in art','no readable inscription']],
  ['sun-wukong','Sun Wukong','Raja Kera Agung','Chinese','Journey to the West','Legendary','Unit',8,7,7,5.0,
    'Tongkat sakti: serangan ganda + pindah jalur','wukongStaff',['double','move'],'sun-wukong-king',0.5,0.40,
    'Langit pun pernah ia tantang.',
    'Monkey King: monkey hero with golden circlet/fillet, golden chainmail armour (phoenix-feather cap in novel; tiger-skin kilt in pilgrim phase), Ruyi Jingu Bang staff, somersault cloud.',
    ['monkey form, golden circlet','gold armour','long staff, cloud']],
  ['naga-qinglong','Naga Qinglong','Penjaga Timur','Chinese','Tiongkok','Legendary','Unit',7,6,7,4.4,
    'Hujan musim semi: 1 damage semua jalur + sembuh 2','qinglongRain',['heal','multi-attack'],'qinglong-dragon',0.5,0.42,
    'Musim semi datang bersama hujannya.',
    'Azure Dragon of the East, one of Four Symbols: serpentine blue-green scaled body, deer antlers, whiskers, four clawed legs, no wings, spring/wood/rain, pearl.',
    ['serpentine body, no wings','antlers + whiskers','blue-green scales, pearl, rain clouds']],

  // ================= AZTEC / MAYA (10) =================
  ['prajurit-jaguar','Prajurit Jaguar','Ksatria Ocelotl','AztecMaya','Mexica (Aztek)','Common','Unit',2,3,2,0.2,
    'Lacak: serang unit terlemah','huntWeak',['hunt'],'jaguar-warrior',0.5,0.38,
    'Bayangan hutan, langkah tanpa suara.',
    'Mexica jaguar warrior (ocelotl): elite warrior in jaguar-pelt suit with jaguar-head helmet (face through open jaws), round chimalli shield, macuahuitl club.',
    ['jaguar pelt suit + head helmet','round shield','macuahuitl club']],
  ['pendeta-kalender','Pendeta Kalender','Pembaca Bintang','AztecMaya','Maya','Common','Unit',2,1,4,0.6,
    'Saat masuk: tarik 1 kartu','drawOnEnter',['draw','buff'],'calendar-priest',0.5,0.38,
    'Waktu adalah roda, ia membaca putarannya.',
    'Maya priest-astronomer/daykeeper: white cotton attire, jade jewellery, quetzal-feather headdress, calendar/codex knowledge, observatory (El Caracol) alignments for Venus/sun.',
    ['jade + quetzal feather headdress','calendar disc, no fake glyphs','observatory/stars']],
  ['prajurit-elang','Prajurit Elang','Ksatria Cuauhtli','AztecMaya','Mexica (Aztek)','Rare','Unit',3,3,4,1.0,
    'Serangan pertama +1 damage','firstStrike',['buff','flying'],'eagle-warrior',0.5,0.38,
    'Matahari punya prajuritnya sendiri.',
    'Mexica eagle warrior (cuauhtli): eagle-feather suit, eagle-head helmet with open beak, feather-adorned round shield, macuahuitl/spear; eagle = sun symbol.',
    ['eagle-head helmet, open beak','feather suit + feather wings','round shield']],
  ['ular-obsidian','Ular Obsidian','Sisik Kaca Hitam','AztecMaya','Mesoamerika','Rare','Unit',3,3,4,1.0,
    'Gigitan bisa: racun 1, Perisai','poison1',['poison','shield'],'obsidian-serpent',0.5,0.44,
    'Hitam mengkilap seperti malam tanpa bulan.',
    'Invented guardian serpent of black obsidian (volcanic glass) with turquoise inlay bands, coiled on temple stones in jungle; obsidian/turquoise are prized Mesoamerican materials.',
    ['glossy black serpent','turquoise bands','coiled temple-stone pose']],
  ['gerhana-matahari','Gerhana Matahari','Siang Menjadi Malam','AztecMaya','Maya','Rare','Spell',3,0,0,6.9,
    'Musuh segaris -2 ATK 1 ronde','spellFog',['freeze','buff'],'spell-eclipse',0.5,0.42,
    'Bahkan matahari bisa disembunyikan.',
    'Solar eclipse over a stepped pyramid: black moon disc, bright corona, twilight birds; Maya Dresden Codex eclipse tables predicted eclipses centuries ahead.',
    ['black disc + corona ring','pyramid silhouette','no people, no sacrifice imagery']],
  ['cipactli','Cipactli','Monster Laut Purba','AztecMaya','Mexica (Aztek)','Epic','Unit',6,5,7,3.0,
    'Pusaran purba: tarik musuh ke jalurnya','pull',['pull','multi-attack'],'cipactli-monster',0.5,0.44,
    'Dunia dibangun di atas punggungnya.',
    'Primordial sea monster: part crocodilian, part fish, part toad/frog, always hungry, an extra mouth at every joint; earth created from its body.',
    ['crocodile head + fish fins + toad body','extra mouths at joints','primeval ocean']],
  ['ah-puch','Ah Puch','Penguasa Xibalba','AztecMaya','Maya','Epic','Unit',6,5,6,3.8,
    'Sentuhan maut: bunuh unit HP<=2','execute',['execute','revive'],'ah-puch-lord',0.46,0.40,
    'Loncengnya berbunyi sebelum ia tiba.',
    'Maya death lord (God A / Yum Kimil): skeletal or bloated corpse form, black decay spots, bells hung on body, percentage-sign closed eyes, moan owl companion, cenote/Xibalba.',
    ['skeletal form + bells','owl companion','decay spots, no gore']],
  ['macuahuitl','Macuahuitl','Pedang Kayu Obsidian','AztecMaya','Mexica (Aztek)','Epic','Artefact',4,0,0,8.6,
    'Unit Aztek-Maya +1 ATK','artMacuahuitl',['buff'],'artefact-macuahuitl',0.5,0.44,
    'Kayu dan kaca gunung, setajam baja.',
    'Wooden club/sword lined with sharp obsidian volcanic-glass blades set into the edges, about a metre long, used with round chimalli shield.',
    ['flat wooden paddle form','obsidian blades along both edges','round feather shield beside it']],
  ['quetzalcoatl','Quetzalcoatl','Ular Berbulu Fajar','AztecMaya','Mexica (Aztek)','Legendary','Unit',8,6,7,5.0,
    'Angin fajar: 2 damage satu jalur + sembuh kristal 2','quetzalWind',['flying','heal'],'quetzalcoatl-serpent',0.5,0.42,
    'Angin pagi membawa namanya.',
    'Feathered serpent (Nahuatl quetzalli = quetzal feathers + coatl = serpent): great serpent sheathed in iridescent green quetzal plumes, wind/Venus associations; distinct from Maya Kukulkan.',
    ['serpent body covered in green quetzal feathers','feather crest','dawn wind swirls, temples']],
  ['kukulkan','Kukulkan','Ular Berbulu Maya','AztecMaya','Maya','Legendary','Unit',7,5,7,4.2,
    'Turun piramida: bekukan satu jalur','freezeLane',['freeze','flying'],'kukulkan-serpent',0.5,0.42,
    'Bayangannya turun, musim berganti.',
    'Yucatec Maya feathered serpent (k\'uk\' = quetzal feather, kan = serpent): serpent with quetzal feathers, El Castillo equinox shadow-serpent descending the staircase to carved head; not identical to Quetzalcoatl.',
    ['feathered serpent, turquoise-green','descending pyramid staircase','sun shaft + rain clouds']],

  // ================= CROSS-MYTHOLOGY FUSIONS (6) =================
  ['naga-dua-sungai','Naga Dua Sungai','Fusion Hindu–Tiongkok','Fusion','Hindu × Tiongkok','Legendary','Fusion',7,6,7,3.2,
    'Hujan bisa: racun 1 satu jalur','poisonLane',['poison','heal'],'fusion-naga-dragon',0.5,0.42,
    'Dua sungai, satu arus.',
    'Fusion of Naga Sungai (multi-hood cobra canopy) + Naga Qinglong (antlers, whiskers, blue-green dragon body, rain).',
    ['cobra hood canopy','dragon antlers + whiskers','river rain']],
  ['elang-garuda-surya','Elang Garuda Surya','Fusion Hindu–Aztek','Fusion','Hindu × Mexica','Epic','Fusion',6,5,6,2.8,
    'Terbang: lewati unit darat, serangan pertama +1','griffin',['flying','buff'],'fusion-garuda-eagle',0.5,0.40,
    'Dua langit, satu matahari.',
    'Fusion of Garuda (golden wings, crowned eagle head) + Prajurit Elang (feather armour, round shield).',
    ['vast golden wings','crowned eagle head','round shield + feather armour']],
  ['qilin-bersayap','Qilin Bersayap','Fusion Tiongkok–Yunani','Fusion','Tiongkok × Yunani','Epic','Fusion',5,4,5,2.6,
    'Terbang: lewati unit darat, sembuh kristal 2','flyingHeal',['flying','heal'],'fusion-winged-qilin',0.5,0.42,
    'Keberuntungan kini bisa terbang.',
    'Fusion of Qilin (single horn, scales, hooves) + Pegasus (white feathered wings).',
    ['qilin body + single horn','large white wings','clouds + peonies']],
  ['naga-laut-timur','Naga Laut Timur','Fusion Tiongkok–Yunani','Fusion','Tiongkok × Yunani','Legendary','Fusion',8,6,8,4.2,
    'Tentakel badai: kunci 2 unit musuh','root2',['root','multi-attack'],'fusion-sea-dragon',0.5,0.42,
    'Badai timur bangun dari kedalaman.',
    'Fusion of Naga Qinglong (azure dragon, pearl, antlers) + Kraken (great tentacles, storm sea).',
    ['azure dragon head + pearl','octopus tentacles below','storm sea']],
  ['cipactli-kedalaman','Cipactli Kedalaman','Fusion Aztek–Yunani','Fusion','Mexica × Yunani','Legendary','Fusion',7,5,8,3.4,
    'Pusaran: tarik musuh + serang 2 target','pull',['pull','multi-attack'],'fusion-deep-cipactli',0.5,0.42,
    'Pusaran pun takut padanya.',
    'Fusion of Cipactli (crocodile-fish-toad, joint mouths) + Charybdis (whirlpool vortex).',
    ['crocodile-fish body + dorsal fin','whirlpool around body','lightning storm sea']],
  ['jaguar-bertanduk','Jaguar Bertanduk','Fusion Aztek–Yunani','Fusion','Mexica × Yunani','Epic','Fusion',5,5,5,2.0,
    'Amuk: +1 ATK saat terluka, lacak unit terlemah','enrage',['enrage','hunt'],'fusion-horned-jaguar',0.5,0.40,
    'Labirin tidak lagi menahannya.',
    'Fusion of Prajurit Jaguar (jaguar pelt, shield, obsidian club) + Minotaur Muda (bull horns, labyrinth).',
    ['jaguar pelt + bull horns','round shield + obsidian club','labyrinth walls']]
];

var art = function (id) { return 'assets/art/' + id + '.jpg'; };
var cardArt = function (id) { return 'assets/cards/' + id + '.jpg'; };
var CARDS = RAW.map(function (r) {
  return { id: r[0], slug: r[0], name: r[1], epithet: r[2], faction: r[3],
    origin: r[4], rarity: r[5], type: r[6], cost: r[7], atk: r[8], hp: r[9],
    effectValue: r[10], effect: r[11], fx: r[12], keywords: r[13], model: r[14],
    art: art(r[0]), cardArt: cardArt(r[0]), artFocus: { x: r[15], y: r[16] },
    flavour: r[17], canonicalForm: r[18], mustNotChange: r[19],
    legendaryArrival: r[5] === 'Legendary' || r[6] === 'Fusion' };
});
var byId = {};
CARDS.forEach(function (c) { byId[c.id] = c; });

// Fusion recipes: 2 per mythology, each cross-mythology. Greek ingredient ids
// refer to existing data.js/cards.js cards (pegasus, kraken, charybdis,
// minotaur-muda). Engine fallback (coordinator): any 2 friendly units in one
// lane with combined cost >= minCombinedCost may fuse for +1 energy.
var FUSIONS = [
  { id: 'naga-dua-sungai', mythology: 'Hindu', recipe: ['naga-sungai', 'naga-qinglong'], minCombinedCost: 6, energyCost: 1 },
  { id: 'elang-garuda-surya', mythology: 'Hindu', recipe: ['garuda', 'prajurit-elang'], minCombinedCost: 6, energyCost: 1 },
  { id: 'qilin-bersayap', mythology: 'Chinese', recipe: ['qilin', 'pegasus'], minCombinedCost: 5, energyCost: 1 },
  { id: 'naga-laut-timur', mythology: 'Chinese', recipe: ['naga-qinglong', 'kraken'], minCombinedCost: 7, energyCost: 1 },
  { id: 'cipactli-kedalaman', mythology: 'AztecMaya', recipe: ['cipactli', 'charybdis'], minCombinedCost: 7, energyCost: 1 },
  { id: 'jaguar-bertanduk', mythology: 'AztecMaya', recipe: ['prajurit-jaguar', 'minotaur-muda'], minCombinedCost: 5, energyCost: 1 }
].map(function (f) { f.card = byId[f.id]; return f; });

// Voice profiles: audio.js VOICES-compatible {f: base Hz, t: oscillator type}
// plus syllable count + character note. Revered figures get warm/majestic
// profiles, never comic chatter.
var VOICES = {
  Hindu: { f: 165, t: 'triangle', syllables: 3, desc: 'warm resonant' },
  Chinese: { f: 196, t: 'triangle', syllables: 3, desc: 'bright clear' },
  AztecMaya: { f: 131, t: 'sine', syllables: 3, desc: 'deep earthy' },
  Fusion: { f: 175, t: 'sawtooth', syllables: 3, desc: 'layered dual tone' },
  'naga-sungai': { f: 110, t: 'sine', syllables: 2, desc: 'low river hiss-blip' },
  'penjaga-kuil': { f: 87, t: 'square', syllables: 2, desc: 'stone-deep rumble' },
  'apsara': { f: 392, t: 'sine', syllables: 4, desc: 'soft melodic soprano' },
  'rakshasa': { f: 98, t: 'sawtooth', syllables: 3, desc: 'fierce forest growl' },
  'hujan-monsun': { f: 220, t: 'sine', syllables: 3, desc: 'rain-soft wash' },
  'arjuna': { f: 175, t: 'triangle', syllables: 3, desc: 'focused noble tenor' },
  'bhima': { f: 92, t: 'square', syllables: 2, desc: 'booming deep bass' },
  'vajra': { f: 880, t: 'sawtooth', syllables: 2, desc: 'thunder crackle' },
  'hanuman': { f: 147, t: 'triangle', syllables: 3, desc: 'warm heroic, reverent' },
  'garuda': { f: 523, t: 'sawtooth', syllables: 2, desc: 'majestic eagle cry' },
  'roh-lentera': { f: 659, t: 'sine', syllables: 3, desc: 'gentle flame chime' },
  'jiangshi': { f: 82, t: 'square', syllables: 2, desc: 'hollow hopping croak' },
  'huli-jing': { f: 330, t: 'sine', syllables: 4, desc: 'silky sly soprano' },
  'qilin': { f: 262, t: 'triangle', syllables: 3, desc: 'gentle auspicious chime' },
  'persik-keabadian': { f: 440, t: 'sine', syllables: 3, desc: 'sweet heavenly tone' },
  'nezha': { f: 294, t: 'triangle', syllables: 3, desc: 'youthful fiery alto' },
  'penjaga-giok': { f: 98, t: 'square', syllables: 2, desc: 'jade-stone rumble' },
  'ruyi-jingu-bang': { f: 392, t: 'triangle', syllables: 2, desc: 'iron staff ring' },
  'sun-wukong': { f: 220, t: 'triangle', syllables: 4, desc: 'bright playful tenor, dignified' },
  'naga-qinglong': { f: 123, t: 'sine', syllables: 3, desc: 'deep rain-dragon resonance' },
  'prajurit-jaguar': { f: 123, t: 'sawtooth', syllables: 2, desc: 'low jaguar growl' },
  'pendeta-kalender': { f: 165, t: 'sine', syllables: 4, desc: 'calm measured chant' },
  'prajurit-elang': { f: 349, t: 'sawtooth', syllables: 2, desc: 'sharp eagle screech' },
  'ular-obsidian': { f: 104, t: 'sine', syllables: 2, desc: 'glass-dark hiss' },
  'gerhana-matahari': { f: 196, t: 'sine', syllables: 2, desc: 'eclipse hush swell' },
  'cipactli': { f: 65, t: 'sawtooth', syllables: 2, desc: 'primordial deep bellow' },
  'ah-puch': { f: 73, t: 'sine', syllables: 3, desc: 'whisper-low with bell shimmer' },
  'macuahuitl': { f: 311, t: 'square', syllables: 2, desc: 'obsidian edge ring' },
  'quetzalcoatl': { f: 247, t: 'triangle', syllables: 4, desc: 'dawn-wind tenor' },
  'kukulkan': { f: 233, t: 'triangle', syllables: 3, desc: 'rain-wind resonance' },
  'naga-dua-sungai': { f: 117, t: 'sine', syllables: 3, desc: 'dual river tones' },
  'elang-garuda-surya': { f: 466, t: 'sawtooth', syllables: 2, desc: 'solar eagle cry' },
  'qilin-bersayap': { f: 311, t: 'triangle', syllables: 3, desc: 'bright winged chime' },
  'naga-laut-timur': { f: 87, t: 'sawtooth', syllables: 3, desc: 'storm-sea bellow' },
  'cipactli-kedalaman': { f: 58, t: 'sawtooth', syllables: 2, desc: 'abyssal vortex roar' },
  'jaguar-bertanduk': { f: 110, t: 'sawtooth', syllables: 2, desc: 'horned jaguar roar' }
};

// Arena theme specs in arenas.js palette format (same field names), plus an
// integrated-pillar spec: pillars stay on the rim in mirrored pairs on sunk
// two-step plinths with contact-shadow discs, never in a lane / before a
// crystal (arenas.js placement rule). Lane colours unchanged for readability.
var ARENAS = [
  { id: 'kuil-monsun', name: 'Kuil Monsun', unlock: 'Menang melawan kubu Hindu',
    sky: { low: [0.24, 0.30, 0.38], mid: [0.55, 0.55, 0.58], top: [0.98, 0.72, 0.42],
           sunDir: [-0.5, 0.35, -0.79], sunCol: [1.0, 0.78, 0.5] },
    fog: { color: 0x4a5560, near: 40, far: 128 },
    hemi: [0xffe2c0, 0x2e3a34, 1.05],
    sun: [0xffd9a0, 2.9, -22, 22, -26], fill: [0xa8c8d8, 0.55],
    stone: { h: 34, s: 18, l: 42 }, marble: '#4c4a44', rock: { h: 30, s: 14, l: 30 },
    trim: 0xd98a2e, trimEmissive: 0x5a2e04, rune: '255,196,110',
    heart: 0xffb84d, heartEmissive: 0xd97a12, flame: 0xff9a2e, flameLight: 0xffaa4e,
    clouds: 0xd8dde2, cloudOpacity: 0.6, ambient: 'rain', pillarH: 1.12, lintel: true,
    pillars: { style: 'carved sandstone temple pillars, lotus-bud capitals, marigold garlands on plinths',
      material: 'weathered sandstone with moss at base', capital: 'lotus bud + abacus',
      placement: 'mirrored rim pairs on sunk two-step plinths, contact-shadow disc, clear of lanes/crystals',
      props: 'diya oil lamps in braziers, wet stone sheen, rain streak particles (fallback: clouds)' } },
  { id: 'taman-giok', name: 'Taman Giok', unlock: 'Menang melawan kubu Tiongkok',
    sky: { low: [0.36, 0.42, 0.55], mid: [0.72, 0.78, 0.86], top: [1.0, 0.85, 0.68],
           sunDir: [0.45, 0.5, -0.74], sunCol: [1.0, 0.86, 0.62] },
    fog: { color: 0x8aa4b4, near: 48, far: 140 },
    hemi: [0xfff0d8, 0x3a4a44, 1.12],
    sun: [0xffe4b0, 3.0, 20, 26, -24], fill: [0xbcd8e8, 0.6],
    stone: { h: 160, s: 10, l: 44 }, marble: '#46544e', rock: { h: 150, s: 12, l: 32 },
    trim: 0xc8402e, trimEmissive: 0x4a0e06, rune: '255,214,150',
    heart: 0x7fe0c0, heartEmissive: 0x1fa87e, flame: 0xff7a3c, flameLight: 0xff9a4e,
    clouds: 0xffffff, cloudOpacity: 0.55, ambient: 'petals', pillarH: 1.08, lintel: true,
    pillars: { style: 'red lacquered round pillars on pale jade bases, cloud-scroll brackets, hanging red lanterns',
      material: 'lacquered wood + carved jade stone bases', capital: 'cloud-scroll bracket set (dougong-inspired)',
      placement: 'mirrored rim pairs on sunk two-step plinths, contact-shadow disc, clear of lanes/crystals',
      props: 'paper lanterns on pillar arms, drifting plum petals (fallback: clouds)' } },
  { id: 'piramida-kalender', name: 'Piramida Kalender', unlock: 'Menang melawan kubu Aztek-Maya',
    sky: { low: [0.16, 0.22, 0.34], mid: [0.62, 0.42, 0.36], top: [1.0, 0.66, 0.34],
           sunDir: [-0.62, 0.28, -0.73], sunCol: [1.0, 0.7, 0.4] },
    fog: { color: 0x3e3a44, near: 42, far: 130 },
    hemi: [0xffd9b0, 0x24382e, 1.0],
    sun: [0xffb877, 3.0, -26, 18, -28], fill: [0x8ab8a8, 0.5],
    stone: { h: 44, s: 14, l: 46 }, marble: '#4e4a3e', rock: { h: 40, s: 12, l: 30 },
    trim: 0x2ea88a, trimEmissive: 0x063e2e, rune: '150,255,214',
    heart: 0xffcf5e, heartEmissive: 0xd98a12, flame: 0xff8a2e, flameLight: 0xffa04e,
    clouds: 0xe8d8c8, cloudOpacity: 0.45, ambient: 'embers', pillarH: 1.0,
    pillars: { style: 'limestone stepped pillars with feathered-serpent heads at bases, turquoise inlay bands',
      material: 'weathered limestone, obsidian-black trim', capital: 'stepped calendar-ring disc (plain rings/dots, no fake glyphs)',
      placement: 'mirrored rim pairs on sunk two-step plinths, contact-shadow disc, clear of lanes/crystals',
      props: 'copal braziers, jungle silhouette rim, eclipse-glow heart crystal' } }
];

// ---- balance helpers (same formula as cards.js) ----
function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }
function inBand(c) { var r = balanceRatio(c); return r >= 0.9 && r <= 1.1; }
function emergenceFor(card) {
  if (card.type === 'Fusion' || card.rarity === 'Legendary')
    return { scale: 1.6, arrival: 'cinematic', particles: 'large', camera: 'zoom-shake' };
  if (card.rarity === 'Epic')
    return { scale: 1.3, arrival: 'dramatic', particles: 'medium', camera: 'push-in' };
  if (card.rarity === 'Rare')
    return { scale: 1.1, arrival: 'clear', particles: 'small', camera: 'none' };
  return { scale: 0.85, arrival: 'simple', particles: 'tiny', camera: 'none' };
}
var GREEK_IDS = ['pegasus','kraken','charybdis','minotaur-muda','phoenix','zeus','poseidon','hades'];
function validate() {
  var problems = [], ids = {};
  CARDS.forEach(function (c) {
    if (ids[c.id]) problems.push('duplicate ' + c.id); ids[c.id] = 1;
    if (!inBand(c)) problems.push(c.id + ': ratio ' + balanceRatio(c).toFixed(3));
    if (!VOICES[c.id]) problems.push(c.id + ': no voice profile');
    if (!c.canonicalForm || !c.mustNotChange.length) problems.push(c.id + ': no research lock');
  });
  ['Hindu','Chinese','AztecMaya'].forEach(function (f) {
    var pool = CARDS.filter(function (c) { return c.faction === f; });
    var count = function (r) { return pool.filter(function (c) { return c.rarity === r; }).length; };
    if (pool.length !== 10) problems.push(f + ': ' + pool.length + ' cards');
    if (count('Common') !== 2 || count('Rare') !== 3 || count('Epic') !== 3 || count('Legendary') !== 2)
      problems.push(f + ': rarity spread ' + [count('Common'),count('Rare'),count('Epic'),count('Legendary')].join('/'));
    if (pool.filter(function (c) { return c.type === 'Spell'; }).length !== 1) problems.push(f + ': spell count');
    if (pool.filter(function (c) { return c.type === 'Artefact'; }).length !== 1) problems.push(f + ': artefact count');
    if (!FACTIONS[f].hero) problems.push(f + ': no hero power');
    if (FUSIONS.filter(function (x) { return x.mythology === f; }).length !== 2) problems.push(f + ': fusion count');
  });
  FUSIONS.forEach(function (f) {
    f.recipe.forEach(function (r) {
      if (!byId[r] && GREEK_IDS.indexOf(r) < 0) problems.push(f.id + ': unknown ingredient ' + r);
    });
  });
  if (ARENAS.length !== 3) problems.push('arena count ' + ARENAS.length);
  return problems;
}

/* ================= procedural living 3D builders =================
   Sculpted from ellipsoids, lathes, tubes, shaped membranes and tapered
   segments — no crude boxes. Each builder matches the card art + researched
   canonical form (see canonicalForm / mustNotChange per card). Models face
   +Z, base at y=0, userData.idle(t) animates breathing/wings/tails/particles. */
function makeCtx(THREE, seed) {
  var s = seed || 12345, MAT = {};
  var c = { T: THREE, parts: {}, anim: [],
    rng: function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; } };
  c.mat = function (color, o) {
    o = o || {};
    var key = [color, o.rough != null ? o.rough : .62, o.metal || 0, o.emissive || 0,
      o.ei || 0, o.opacity != null ? o.opacity : 1, o.flat ? 1 : 0, o.side ? 1 : 0,
      o.basic ? 1 : 0, o.additive ? 1 : 0].join('|');
    if (!MAT[key]) {
      if (o.basic || o.additive) {
        var bp = { color: color };
        if (o.opacity != null && o.opacity < 1) { bp.transparent = true; bp.opacity = o.opacity; }
        if (o.additive) { bp.transparent = true; bp.opacity = o.opacity != null ? o.opacity : .8;
          bp.blending = THREE.AdditiveBlending; bp.depthWrite = false; }
        if (o.side) bp.side = THREE.DoubleSide;
        MAT[key] = new THREE.MeshBasicMaterial(bp);
      } else {
        var p = { color: color, roughness: o.rough != null ? o.rough : .62, metalness: o.metal || 0 };
        if (o.emissive) { p.emissive = o.emissive; p.emissiveIntensity = o.ei != null ? o.ei : .8; }
        if (o.opacity != null && o.opacity < 1) { p.transparent = true; p.opacity = o.opacity; }
        if (o.flat) p.flatShading = true;
        if (o.side) p.side = THREE.DoubleSide;
        MAT[key] = new THREE.MeshStandardMaterial(p);
      }
    }
    return MAT[key];
  };
  c.m = function (parent, geo, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    var mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x || 0, y || 0, z || 0);
    mesh.scale.set(sx != null ? sx : 1, sy != null ? sy : 1, sz != null ? sz : 1);
    mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    mesh.castShadow = true; mesh.receiveShadow = true;
    if (parent) parent.add(mesh);
    return mesh;
  };
  c.grp = function (p, x, y, z, rx, ry, rz) {
    var g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0);
    g.rotation.set(rx || 0, ry || 0, rz || 0); if (p) p.add(g); return g;
  };
  var SPH = null, CONE = null, CYL = null, TOR = null, TORT = null, OCT = null;
  c.ell = function (p, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    if (!SPH) SPH = new THREE.SphereGeometry(1, 18, 13);
    return c.m(p, SPH, material, x, y, z, sx, sy, sz, rx, ry, rz);
  };
  c.cone = function (p, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    if (!CONE) CONE = new THREE.ConeGeometry(1, 1, 14);
    return c.m(p, CONE, material, x, y, z, sx, sy, sz, rx, ry, rz);
  };
  c.cyl = function (p, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    if (!CYL) CYL = new THREE.CylinderGeometry(1, 1, 1, 16);
    return c.m(p, CYL, material, x, y, z, sx, sy, sz, rx, ry, rz);
  };
  c.tor = function (p, material, x, y, z, s, rx, ry, rz, thin) {
    if (!TOR) TOR = new THREE.TorusGeometry(1, .13, 10, 36);
    if (!TORT) TORT = new THREE.TorusGeometry(1, .045, 8, 44);
    return c.m(p, thin ? TORT : TOR, material, x, y, z, s, s, s, rx, ry, rz);
  };
  c.octa = function (p, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    if (!OCT) OCT = new THREE.OctahedronGeometry(1, 0);
    return c.m(p, OCT, material, x, y, z, sx, sy, sz, rx, ry, rz);
  };
  // tapered segment between two points (limbs, antlers, spokes)
  c.seg = function (p, ax, ay, az, bx, by, bz, r1, r2, material) {
    var a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz);
    var d = b.clone().sub(a), len = d.length();
    var mesh = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, 11), material);
    mesh.position.copy(a).add(b).multiplyScalar(.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    mesh.castShadow = true; p.add(mesh); return mesh;
  };
  // smooth tapered tube along a curve (serpents, tails, ribbons, bow)
  c.tube = function (p, pts, radius, material, closed) {
    var v = pts.map(function (q) { return new THREE.Vector3(q[0], q[1], q[2]); });
    var curve = new THREE.CatmullRomCurve3(v, !!closed);
    var mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 42, radius, 9, !!closed), material);
    mesh.castShadow = true; p.add(mesh); return mesh;
  };
  // lathe profile [[r,y],...] (robes, torsos, vessels, skirts)
  c.lathe = function (p, profile, material, x, y, z, sx, sy, sz) {
    var geo = new THREE.LatheGeometry(
      profile.map(function (q) { return new THREE.Vector2(Math.max(q[0], .001), q[1]); }), 26);
    return c.m(p, geo, material, x, y, z, sx, sy, sz);
  };
  // flat shaped membrane from 2D outline (wings, fins, blades, ribbons)
  c.shape = function (p, pts, material, x, y, z, rx, ry, rz) {
    var sh = new THREE.Shape();
    sh.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) {
      if (pts[i].length === 4) sh.quadraticCurveTo(pts[i][0], pts[i][1], pts[i][2], pts[i][3]);
      else sh.lineTo(pts[i][0], pts[i][1]);
    }
    sh.closePath();
    var mesh = new THREE.Mesh(new THREE.ShapeGeometry(sh, 10), material);
    mesh.position.set(x || 0, y || 0, z || 0); mesh.rotation.set(rx || 0, ry || 0, rz || 0);
    mesh.castShadow = true; p.add(mesh); return mesh;
  };
  c.particles = function (p, n, color, size, spread, height, y0) {
    var arr = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var a = c.rng() * Math.PI * 2, r = spread * (0.35 + c.rng() * 0.85);
      arr[i * 3] = Math.cos(a) * r; arr[i * 3 + 1] = (y0 || 0) + c.rng() * height;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    var pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: color,
      size: size * .36, transparent: true, opacity: .75,
      blending: THREE.AdditiveBlending, depthWrite: false }));
    p.add(pts);
    var ph = c.rng() * 6.28;
    c.anim.push(function (t) { pts.rotation.y = t * .55 + ph;
      pts.position.y = Math.sin(t * 1.7 + ph) * .07; });
    return pts;
  };
  c.bob = function (obj, amp, speed, phase) {
    var y = obj.position.y, ph = phase || 0;
    c.anim.push(function (t) { obj.position.y = y + Math.sin(t * speed + ph) * amp; });
  };
  c.sway = function (obj, axis, amp, speed, phase) {
    var base = obj.rotation[axis], ph = phase || 0;
    c.anim.push(function (t) { obj.rotation[axis] = base + Math.sin(t * speed + ph) * amp; });
  };
  c.eyes = function (p, color, dx, y, z, r) {
    var m = c.mat(color, { rough: .25, emissive: color, ei: .35 });
    [-1, 1].forEach(function (sd) { c.ell(p, m, sd * dx, y, z, r, r * 1.15, r * .7); });
  };
  // layered feather wing; side -1 left / +1 right, returns wing group at shoulder
  c.wing = function (p, side, x, y, z, len, colA, colB, lift) {
    var g = c.grp(p, x, y, z);
    var mA = c.mat(colA, { rough: .8, side: 1 }), mB = c.mat(colB, { rough: .8, side: 1 });
    for (var i = 0; i < 7; i++) {
      var t = i / 6, L = len * (1 - t * .38);
      var ang = side * (0.25 + t * 0.85);
      var fx = Math.sin(ang) * side * .12, fy = Math.cos(ang) * .1;
      var feather = c.shape(g, [[0, 0], [side * L * .55, L * .16, side * L, 0],
        [side * L * .55, -L * .10, 0, -L * .05]],
        i % 2 ? mB : mA, fx, fy + t * .16, -0.03 - i * .012, 0, side * .18, side * (lift || .5) - side * t * .55);
      feather.castShadow = true;
    }
    c.ell(g, mA, side * .1, .05, 0, .2, .13, .1, 0, 0, side * .4);
    c.sway(g, 'z', .09, 2.1, side > 0 ? 0 : .4);
    return g;
  };
  return c;
}

// ---- shared figure builders ----
function humanoid(c, o) {
  o = o || {};
  var root = c.grp(null, 0, 0, 0);
  var skin = c.mat(o.skin || 0xb07a52, { rough: o.stone ? .95 : .58, flat: !!o.stone });
  var cloth = c.mat(o.cloth || 0x8a4a2e, { rough: .92 });
  var cloth2 = c.mat(o.cloth2 || o.cloth || 0x6e3a24, { rough: .92 });
  var armor = o.armor ? c.mat(o.armor, { rough: .32, metal: .85 }) : null;
  var gold = c.mat(0xc9973f, { rough: .3, metal: .88 });
  var bulk = o.bulk || 1, H = o.height || 1;
  var hips = c.grp(root, 0, .92 * H, 0);
  // legs
  var legs = {};
  [-1, 1].forEach(function (sd) {
    var leg = c.grp(hips, sd * .14 * bulk, 0, 0);
    leg.rotation.z = sd * (o.stance != null ? o.stance : .07);
    if (o.leap) { leg.rotation.x = sd < 0 ? .55 : -.35; leg.rotation.z = sd * .18; }
    var thighM = o.pants ? cloth2 : skin;
    c.seg(leg, 0, 0, 0, sd * .03, -.42 * H, o.leap ? .1 : .02, .105 * bulk, .07 * bulk, thighM);
    var shin = c.grp(leg, sd * .03, -.42 * H, o.leap ? .1 : .02);
    shin.rotation.x = o.leap ? (sd < 0 ? -.7 : .5) : .04;
    c.seg(shin, 0, 0, 0, 0, -.42 * H, .01, .068 * bulk, .042 * bulk, o.pants ? cloth2 : skin);
    c.ell(shin, skin, 0, -.46 * H, .07, .055, .035, .11);           // foot
    if (o.anklet) c.tor(shin, gold, 0, -.38 * H, .01, .055, Math.PI / 2, 0, 0, true);
    legs[sd < 0 ? 'L' : 'R'] = leg;
  });
  // pelvis + skirt / robe / dhoti
  c.ell(hips, cloth, 0, .02, 0, .21 * bulk, .15, .15 * bulk);
  if (o.robe) c.lathe(hips, [[.30, -.78], [.27, -.4], [.21, -.05], [.19, .16]], cloth, 0, 0, 0, bulk, H, bulk * .88);
  else if (o.skirt) c.lathe(hips, [[.34, -.42], [.26, -.18], [.205, .02], [.19, .14]], cloth, 0, 0, 0, bulk, 1, bulk * .9);
  else c.lathe(hips, [[.24, -.26], [.215, -.06], [.19, .12]], cloth, 0, 0, 0, bulk, 1, bulk * .9);
  c.tor(hips, o.belt ? c.mat(o.belt, { rough: .5, metal: .4 }) : gold, 0, .13, 0, .20 * bulk, Math.PI / 2, 0, 0);
  if (o.sash) { // diagonal sash ribbon across torso
    var sash = c.shape(hips, [[-.05, 0], [.05, 0], [.05, .62], [-.05, .62]],
      c.mat(o.sash, { rough: .85, side: 1 }), -.12, .18, .17 * bulk, -.12, 0, .62);
    sash.castShadow = false;
  }
  // torso: lathe with chest/waist profile
  var torso = c.grp(hips, 0, .12, 0);
  var torsoM = armor || (o.bareChest ? skin : cloth);
  c.lathe(torso, [[.155, -.02], [.175, .14], [.20, .34], [.215, .48], [.17, .60], [.085, .68]],
    torsoM, 0, 0, 0, bulk, H, bulk * .78);
  if (armor) { // chest plate + trim
    c.ell(torso, armor, 0, .42, .10 * bulk, .19 * bulk, .17, .09);
    c.tor(torso, gold, 0, .58, .02, .15 * bulk, Math.PI / 2.25, 0, 0, true);
  }
  if (o.necklace) {
    c.tor(torso, gold, 0, .56, .05, .13, Math.PI / 2.4, 0, 0, true);
    c.octa(torso, c.mat(o.necklace, { rough: .25, emissive: o.necklace, ei: .5 }), 0, .42, .19 * bulk, .035, .05, .03);
  }
  if (o.garland) for (var gi = 0; gi < 11; gi++) {
    var ga = Math.PI * (0.15 + gi * .07);
    c.ell(torso, c.mat(gi % 2 ? 0xe07a1e : 0xf2a63c, { rough: .8 }),
      Math.cos(ga) * .17 * bulk, .58 - Math.sin(ga) * .30, .13 * bulk + Math.sin(ga) * .05, .032, .032, .032);
  }
  // arms with shoulder/elbow groups; pose via o.armL/armR [rz, rx, elbowRx]
  var arms = {};
  [-1, 1].forEach(function (sd) {
    var pose = (sd < 0 ? o.armL : o.armR) || [.28, -.1, -.35];
    var sh = c.grp(torso, sd * .235 * bulk, .55 * H, 0);
    sh.rotation.z = sd * pose[0]; sh.rotation.x = pose[1];
    if (armor || o.pauldron) c.ell(sh, armor || gold, sd * .03, .03, 0, .115 * bulk, .095, .115);
    c.seg(sh, 0, 0, 0, sd * .02, -.30 * H, .01, .082 * bulk, .058 * bulk, o.sleeves ? cloth : skin);
    var el = c.grp(sh, sd * .02, -.30 * H, .01);
    el.rotation.x = pose[2];
    c.seg(el, 0, 0, 0, 0, -.27 * H, .01, .055 * bulk, .04 * bulk, skin);
    if (o.bracer) c.cyl(el, gold, 0, -.16 * H, .005, .062 * bulk, .13, .062 * bulk);
    var hand = c.grp(el, 0, -.30 * H, .02);
    c.ell(hand, skin, 0, 0, 0, .052, .065, .052);
    for (var fi = 0; fi < 4; fi++) // fingers
      c.seg(hand, -.033 + fi * .022, -.05, .015, -.036 + fi * .024, -.105, .03, .011, .008, skin);
    arms[sd < 0 ? 'L' : 'R'] = { sh: sh, el: el, hand: hand };
    c.sway(sh, 'x', .035, 1.5, sd);
  });
  // head
  var head = c.grp(torso, 0, .74 * H, .01);
  c.seg(head, 0, -.1, 0, 0, .02, 0, .055, .05, skin);                 // neck
  var skullM = o.fur ? c.mat(o.fur, { rough: .95 }) : skin;
  c.ell(head, skullM, 0, .13, 0, .145, .165, .14);
  c.ell(head, o.muzzle ? c.mat(o.muzzle, { rough: .8 }) : skin, 0, .045, .085, .095, .075, .085); // jaw/muzzle
  if (!o.muzzle) c.cone(head, skin, 0, .10, .155, .028, .07, .028, Math.PI / 2.3, 0, 0); // nose
  else { c.ell(head, c.mat(0x8a4a3a, { rough: .6 }), 0, .085, .165, .045, .03, .03); }   // monkey nose
  if (!o.noFace) {
    c.eyes(head, o.eyeColor || 0x2a1c12, .055, .155, .128, .020);
    [-1, 1].forEach(function (sd) {
      c.tor(head, c.mat(0x2a1c12, { rough: .8 }), sd * .055, .185, .13, .032, 0, 0, sd * .2, true);
      c.ell(head, skullM, sd * .145, .13, 0, .035, .055, .045);     // ears
    });
    c.tor(head, c.mat(0x7a4030, { rough: .7 }), 0, .035, .145, .032, 0, 0, Math.PI, true); // mouth arc
  }
  var hairM = c.mat(o.hair || 0x241812, { rough: .95 });
  if (o.hairStyle === 'bun') {
    c.ell(head, hairM, 0, .20, -.045, .15, .13, .14);
    c.ell(head, hairM, 0, .33, -.06, .075, .075, .075);
  } else if (o.hairStyle === 'doubleBun') {
    c.ell(head, hairM, 0, .21, -.04, .148, .125, .138);
    [-1, 1].forEach(function (sd) {
      c.ell(head, hairM, sd * .13, .30, -.02, .07, .07, .07);
      c.tor(head, c.mat(0xd64541, { rough: .8 }), sd * .13, .30, -.02, .072, Math.PI / 2, 0, 0, true);
    });
  } else if (o.hairStyle === 'long') {
    c.ell(head, hairM, 0, .20, -.05, .152, .14, .14);
    c.lathe(head, [[.16, -.55], [.145, -.25], [.13, .05]], hairM, 0, .12, -.075, 1, 1, .72);
  } else if (o.hairStyle !== 'none') {
    c.ell(head, hairM, 0, .205, -.04, .15, .125, .14);
  }
  if (o.crown) {
    c.cyl(head, gold, 0, .265, 0, .125, .07, .125);
    for (var ci = 0; ci < 7; ci++) {
      var ca = ci / 7 * Math.PI * 2;
      c.cone(head, gold, Math.cos(ca) * .105, .345, Math.sin(ca) * .105, .032, .11, .032);
    }
    c.octa(head, c.mat(0xc23b2e, { rough: .25, emissive: 0xc23b2e, ei: .5 }), 0, .27, .125, .03, .045, .025);
  }
  if (o.circlet) {
    c.tor(head, gold, 0, .225, .01, .148, Math.PI / 2.15, 0, 0, true);
    c.octa(head, c.mat(0xf2b33d, { rough: .2, emissive: 0xf2b33d, ei: .7 }), 0, .245, .145, .032, .05, .028);
  }
  if (o.tilak) c.ell(head, c.mat(0xf5eedd, { rough: .7 }), 0, .20, .14, .016, .045, .012);
  c.sway(head, 'y', .10, .7, 0);
  var ph = c.rng() * 6.28;
  c.anim.push(function (t) { torso.rotation.x = Math.sin(t * 1.6 + ph) * .018;
    torso.position.y = .12 + Math.sin(t * 1.6 + ph) * .008; });
  return { root: root, hips: hips, torso: torso, head: head,
    armL: arms.L.sh, armR: arms.R.sh, handL: arms.L.hand, handR: arms.R.hand,
    legL: legs.L, legR: legs.R };
}
function weaponMace(c, hand, len, headCol) {
  var g = c.grp(hand, 0, -.02, .02); g.rotation.x = -.5;
  c.cyl(g, c.mat(0x6e4a26, { rough: .7 }), 0, len * .32, 0, .032, len * .85, .032);
  c.lathe(g, [[.02, 0], [.13, .10], [.155, .24], [.11, .38], [.03, .46]],
    c.mat(headCol || 0x8a6a34, { rough: .38, metal: .8 }), 0, len * .72, 0);
  c.tor(g, c.mat(0xc9973f, { rough: .3, metal: .88 }), 0, len * .72 + .22, 0, .145, Math.PI / 2, 0, 0, true);
  return g;
}
function weaponSword(c, hand, bladeCol) {
  var g = c.grp(hand, 0, -.02, .02); g.rotation.x = -.9;
  c.cyl(g, c.mat(0x4a3220, { rough: .7 }), 0, .02, 0, .028, .16, .028);
  c.cyl(g, c.mat(0xc9973f, { rough: .3, metal: .88 }), 0, .12, 0, .085, .025, .03, 0, 0, Math.PI / 2);
  c.shape(g, [[-.035, .13], [.035, .13], [.028, .62], [0, .74], [-.028, .62]],
    c.mat(bladeCol || 0xd8dee6, { rough: .22, metal: .9, side: 1 }), 0, 0, 0);
  return g;
}
function weaponSpear(c, hand, len, tipCol, flame) {
  var g = c.grp(hand, 0, -.02, .02); g.rotation.x = -.35; g.rotation.z = -.16;
  c.cyl(g, c.mat(0x7a3a26, { rough: .65 }), 0, len * .3, 0, .033, len, .033);
  c.cone(g, c.mat(tipCol || 0xd8dee6, { rough: .25, metal: .85 }), 0, len * .3 + len / 2 + .09, 0, .045, .22, .02);
  if (flame) {
    var f = c.cone(g, c.mat(0xff7a26, { basic: 1, opacity: .85, additive: 1 }),
      0, len * .3 + len / 2 + .16, 0, .075, .34, .075);
    c.anim.push(function (t) { var s = 1 + Math.sin(t * 9) * .18; f.scale.set(.075 * s, .34 * (2 - s), .075 * s); });
  }
  return g;
}
function weaponStaff(c, hand, len, col, bandCol, flameTip) {
  var g = c.grp(hand, 0, -.02, .02); g.rotation.x = -.12; g.rotation.z = .20;
  c.cyl(g, c.mat(col, { rough: .35, metal: .6 }), 0, len * .28, 0, .043, len, .043);
  [-.22, .78].forEach(function (fy) {
    c.cyl(g, c.mat(bandCol, { rough: .28, metal: .9 }), 0, len * fy, 0, .048, .11, .048);
    c.tor(g, c.mat(bandCol, { rough: .28, metal: .9 }), 0, len * fy, 0, .05, Math.PI / 2, 0, 0, true);
  });
  if (flameTip) {
    var f = c.cone(g, c.mat(0xff8a2e, { basic: 1, opacity: .8, additive: 1 }), 0, len * .86, 0, .07, .3, .07);
    c.anim.push(function (t) { var s = 1 + Math.sin(t * 8.3) * .2; f.scale.set(.07 * s, .3 * (2 - s), .07 * s); });
  }
  return g;
}
function shieldRound(c, hand, r, col, emblemCol) {
  var g = c.grp(hand, -.05, -.05, .10); g.rotation.y = .35;
  c.cyl(g, c.mat(col, { rough: .55, metal: .35 }), 0, 0, 0, r, .045, r, Math.PI / 2, 0, 0);
  c.tor(g, c.mat(emblemCol, { rough: .35, metal: .7 }), 0, 0, .035, r * .92, 0, 0, 0, true);
  c.ell(g, c.mat(emblemCol, { rough: .3, metal: .8 }), 0, 0, .05, r * .3, r * .3, r * .16);
  for (var i = 0; i < 8; i++) {
    var a = i / 8 * Math.PI * 2;
    c.ell(g, c.mat(emblemCol, { rough: .5 }), Math.cos(a) * r * .68, Math.sin(a) * r * .68, .04, .028, .028, .02);
  }
  return g;
}
function macuahuitl(c, hand, scale) {
  var g = c.grp(hand, 0, -.02, .02); g.rotation.x = -.7; g.scale.setScalar(scale || 1);
  c.shape(g, [[-.07, -.18], [.07, -.18], [.085, .42], [.05, .58], [-.05, .58], [-.085, .42]],
    c.mat(0x8a5f36, { rough: .8, side: 1 }), 0, 0, 0);
  var obs = c.mat(0x1c1e26, { rough: .18, metal: .3, flat: 1 });
  for (var i = 0; i < 5; i++) {
    var y = -.02 + i * .13;
    c.cone(g, obs, -.115, y, 0, .045, .11, .018, 0, 0, Math.PI / 2);
    c.cone(g, obs, .115, y, 0, .045, .11, .018, 0, 0, -Math.PI / 2);
  }
  return g;
}
function serpent(c, o) {
  // coiled serpent with raised head; o: col, belly, hood, feathers, bands, crestCol
  var root = c.grp(null, 0, 0, 0);
  var body = c.mat(o.col, { rough: o.gloss ? .22 : .55, metal: o.gloss ? .25 : 0 });
  var belly = c.mat(o.belly || 0xe8dcc0, { rough: .7 });
  var coil = [];
  for (var i = 0; i <= 10; i++) {
    var a = i / 10 * Math.PI * 3.4, r = .62 - i * .028;
    coil.push([Math.cos(a) * r, .13 + i * .012, Math.sin(a) * r * .82]);
  }
  c.tube(root, coil, .145, body);
  var neck = c.grp(root, .08, .22, .18);
  c.tube(neck, [[0, 0, 0], [-.06, .38, .05], [.02, .78, .10], [.10, 1.08, .16]], .125, body);
  c.tube(neck, [[.02, .06, .10], [-.03, .42, .15], [.05, .80, .19], [.12, 1.06, .24]], .085, belly);
  if (o.bands) for (var bi = 0; bi < 4; bi++)
    c.tor(neck, c.mat(o.bands, { rough: .35, metal: .3 }), -.02 + bi * .035, .3 + bi * .24, .09 + bi * .035,
      .135, Math.PI / 2.3, 0, .12, true);
  var head = c.grp(neck, .13, 1.16, .20);
  c.ell(head, body, 0, 0, 0, .16, .13, .20);
  c.ell(head, body, 0, -.045, .16, .115, .085, .13);
  c.eyes(head, o.eyeCol || 0xf2b33d, .085, .045, .13, .028);
  [-1, 1].forEach(function (sd) { // forked tongue
    c.seg(head, 0, -.06, .26, sd * .045, -.075, .40, .012, .005, c.mat(0xc23b4e, { rough: .5 }));
  });
  for (var ti = 0; ti < 5; ti++)
    c.cone(head, c.mat(0xf5eedd, { rough: .4 }), -.07 + ti * .035, -.105, .20, .012, .05, .012, Math.PI, 0, 0);
  if (o.hood) { // cobra hood canopy: fan of hooded heads behind main head
    var hoodM = c.mat(o.hoodCol || o.col, { rough: .6, side: 1 });
    for (var hi = -2; hi <= 2; hi++) {
      var hg = c.grp(neck, hi * .20, .92 - Math.abs(hi) * .07, -.06);
      c.shape(hg, [[0, -.42], [.17, -.1, .15, .22], [.06, .42, 0, .46], [-.06, .42, -.15, .22], [-.17, -.1, 0, -.42]],
        hoodM, 0, 0, 0, 0, hi * .22, hi * -.16);
      if (hi !== 0) { // side cobra heads
        c.ell(hg, body, 0, .40, .05, .085, .075, .11);
        c.eyes(hg, o.eyeCol || 0xf2b33d, .045, .43, .13, .016);
      }
    }
  }
  if (o.feathers) { // quetzal feather crest + back fringe
    var fm = c.mat(o.featherCol || 0x1e9e6a, { rough: .8, side: 1 });
    var fm2 = c.mat(o.featherCol2 || 0x37c88a, { rough: .8, side: 1 });
    for (var fi = 0; fi < 9; fi++) {
      var fa = -1.1 + fi * .27;
      c.shape(head, [[0, 0], [.05, .22, .02, .46], [-.03, .22, 0, 0]],
        fi % 2 ? fm2 : fm, Math.sin(fa) * .10, .08, -.06, -.5, 0, fa);
    }
    for (var bi2 = 0; bi2 < 8; bi2++)
      c.shape(neck, [[0, 0], [.045, .18, .015, .36], [-.03, .18, 0, 0]],
        bi2 % 2 ? fm : fm2, -.04 + bi2 * .018, .18 + bi2 * .12, -.10, -.65, 0, (bi2 % 3 - 1) * .3);
  }
  c.sway(neck, 'z', .06, 1.3, 0); c.sway(head, 'y', .16, .9, 1);
  c.bob(root, .02, 1.8, 0);
  return { root: root, head: head, neck: neck };
}
function dragon(c, o) {
  // Chinese dragon: serpentine body, antlers, whiskers, 4 clawed legs, pearl
  var root = c.grp(null, 0, 0, 0);
  var body = c.mat(o.col, { rough: .45 });
  var belly = c.mat(0xe8e2cc, { rough: .7 });
  var pts = [[-.75, .28, -.25], [-.45, .62, .18], [0, .42, -.12], [.38, .78, .14], [.55, 1.22, .05]];
  c.tube(root, pts, .17, body);
  c.tube(root, pts.map(function (p) { return [p[0], p[1] - .07, p[2] + .09]; }), .115, belly);
  // dorsal mane spikes
  for (var i = 0; i < 9; i++) {
    var t = i / 8, x = -.7 + t * 1.22, y = .52 + Math.sin(t * 5.2) * .22 + t * .62;
    c.cone(root, c.mat(o.maneCol || 0x14586e, { rough: .8 }), x, y, -.08, .055, .20, .03, -.4, 0, -.3);
  }
  // legs with claws (or tentacles for fusion)
  var legPos = [[-.48, .55, .22], [-.40, .55, -.28], [.34, .72, .24], [.30, .72, -.26]];
  legPos.forEach(function (lp, li) {
    if (o.tentacles && li >= 2) return;
    var leg = c.grp(root, lp[0], lp[1], lp[2]);
    c.seg(leg, 0, 0, 0, .10, -.34, .06, .085, .055, body);
    for (var ci = 0; ci < 4; ci++)
      c.cone(leg, c.mat(0xf5eedd, { rough: .4 }), .05 + ci * .045, -.42, .10, .016, .09, .016, Math.PI * .8, 0, .3 - ci * .2);
    c.sway(leg, 'x', .08, 1.6, li);
  });
  if (o.tentacles) for (var ti = 0; ti < 5; ti++) {
    var ta = ti / 4 * Math.PI - Math.PI / 2;
    var tent = c.tube(root, [[.15, .55, 0], [.15 + Math.cos(ta) * .55, .22, Math.sin(ta) * .55],
      [.15 + Math.cos(ta) * .85, .38 + (ti % 2) * .18, Math.sin(ta) * .85]], .085 - ti * .006,
      c.mat(o.tentacleCol || 0x2e6ea8, { rough: .5 }));
    c.sway(tent, 'y', .05, 1.4, ti);
  }
  var head = c.grp(root, .62, 1.34, .08);
  c.ell(head, body, 0, 0, 0, .20, .17, .24);
  c.ell(head, body, 0, -.06, .20, .14, .10, .16);
  c.ell(head, belly, 0, -.13, .16, .11, .06, .13);
  c.eyes(head, 0xf2b33d, .105, .06, .16, .034);
  [-1, 1].forEach(function (sd) {
    // antlers with branches
    c.seg(head, sd * .10, .13, -.05, sd * .20, .42, -.16, .032, .016, c.mat(0xe8dcc0, { rough: .6 }));
    c.seg(head, sd * .155, .30, -.11, sd * .28, .40, -.10, .018, .009, c.mat(0xe8dcc0, { rough: .6 }));
    c.seg(head, sd * .13, .22, -.08, sd * .24, .26, -.02, .016, .008, c.mat(0xe8dcc0, { rough: .6 }));
    // whiskers
    c.tube(head, [[sd * .10, -.03, .30], [sd * .34, .02, .38], [sd * .52, -.10, .30]], .011,
      c.mat(0xe8e2cc, { rough: .6 }));
    c.ell(head, body, sd * .19, .02, -.02, .05, .09, .03, 0, 0, sd * .5); // ears
  });
  for (var ti2 = 0; ti2 < 6; ti2++)
    c.cone(head, c.mat(0xf5eedd, { rough: .4 }), -.09 + ti2 * .036, -.15, .26, .014, .06, .014, Math.PI, 0, 0);
  if (o.hood) { // naga hood canopy behind dragon head (fusion)
    var hoodM = c.mat(o.hoodCol || 0x1e7a4e, { rough: .6, side: 1 });
    for (var hi = -2; hi <= 2; hi++) {
      var hg = c.grp(head, hi * .19, -.05 - Math.abs(hi) * .05, -.20);
      c.shape(hg, [[0, -.4], [.16, -.08, .14, .24], [.05, .44, 0, .48], [-.05, .44, -.14, .24], [-.16, -.08, 0, -.4]],
        hoodM, 0, 0, 0, 0, hi * .2, hi * -.15);
      if (hi !== 0) { c.ell(hg, body, 0, .42, .04, .08, .07, .105); c.eyes(hg, 0xf2b33d, .042, .45, .12, .015); }
    }
  }
  if (o.pearl !== false) {
    var pearl = c.ell(root, c.mat(0xf5ead0, { rough: .18, emissive: 0xffe9b8, ei: .9 }),
      .28, .92, .42, .13, .13, .13);
    c.bob(pearl, .05, 2.0, 0);
    c.particles(root, 26, 0x9fe8ff, .05, .8, 1.6, .25);
  }
  c.sway(head, 'y', .14, .8, 0); c.bob(root, .035, 1.5, 0);
  return { root: root, head: head };
}
function quadruped(c, o) {
  // qilin / lion / fox body plan; o: col, belly, mane, horn, wings, tails, stone
  var root = c.grp(null, 0, 0, 0);
  var bodyM = c.mat(o.col, { rough: o.stone ? .92 : .72, flat: !!o.stone });
  var bellyM = c.mat(o.belly || 0xe8e2cc, { rough: .8 });
  var body = c.grp(root, 0, o.bodyY || .78, 0);
  c.ell(body, bodyM, 0, 0, 0, .52, .34, .30);
  c.ell(body, bellyM, .05, -.14, .06, .42, .24, .24);
  if (o.scales) for (var si = 0; si < 16; si++) {
    var sx = -.38 + (si % 4) * .24, sy = .16 - Math.floor(si / 4) * .15;
    c.ell(body, c.mat(o.scaleCol || 0x2e9e7e, { rough: .5 }), sx, sy, .245, .075, .06, .02);
    c.ell(body, c.mat(o.scaleCol || 0x2e9e7e, { rough: .5 }), sx, sy, -.245, .075, .06, .02);
  }
  var legs = [];
  [[.34, .17], [.34, -.17], [-.36, .17], [-.36, -.17]].forEach(function (lp, li) {
    var leg = c.grp(body, lp[0], -.22, lp[1]);
    var lift = o.prance && li === 0 ? -.5 : (o.prance && li === 3 ? .3 : 0);
    leg.rotation.z = lift;
    c.seg(leg, 0, 0, 0, .03, -.34, 0, .095, .06, bodyM);
    c.seg(leg, .03, -.34, 0, .05, -.58, 0, .058, .042, bodyM);
    if (o.hooves) c.cyl(leg, c.mat(0x3a2e24, { rough: .6 }), .06, -.62, 0, .055, .07, .055);
    else { c.ell(leg, bodyM, .08, -.62, 0, .09, .05, .075);
      for (var ci = 0; ci < 3; ci++)
        c.cone(leg, c.mat(0xf5eedd, { rough: .45 }), .15, -.64, -.04 + ci * .04, .013, .06, .013, 0, 0, -Math.PI / 2.3); }
    legs.push(leg);
    if (!o.stone) c.sway(leg, 'z', .05, 1.8, li * 1.7);
  });
  if (o.ball) { // guardian lion embroidered ball under raised paw
    var ball = c.ell(root, c.mat(0x9fc8b8, { rough: .7, flat: !!o.stone }), .62, .17, .30, .17, .17, .17);
    c.tor(ball, c.mat(0x5e8a76, { rough: .7 }), 0, 0, 0, 1.0, Math.PI / 2, 0, 0, true);
    c.tor(ball, c.mat(0x5e8a76, { rough: .7 }), 0, 0, 0, 1.0, 0, Math.PI / 2, 0, true);
    legs[0].rotation.z = -.85;
  }
  var neck = c.grp(body, .48, .18, 0);
  c.seg(neck, 0, 0, 0, .16, .24, 0, .17, .13, bodyM);
  var head = c.grp(neck, .24, .34, 0);
  c.ell(head, bodyM, 0, 0, 0, .20, .18, .17);
  c.ell(head, o.muzzleCol ? c.mat(o.muzzleCol, { rough: .75 }) : bellyM, .14, -.06, 0, .14, .10, .11);
  c.ell(head, c.mat(0x3a2a20, { rough: .5 }), .27, -.02, 0, .045, .035, .05); // nose
  c.eyes(head, o.eyeCol || 0x2a1c12, .10, .05, .13, .028);
  // rotate eyes to sides: add side eyes
  [-1, 1].forEach(function (sd) {
    c.ell(head, c.mat(o.eyeCol || 0x2a1c12, { rough: .3 }), .10, .05, sd * .155, .026, .032, .02);
    c.cone(head, bodyM, -.06, .20, sd * .11, .055, .16, .035, sd * .35, 0, .25); // ears
  });
  if (o.horn) { // single qilin horn, curved back
    c.tube(head, [[.02, .16, 0], [-.04, .40, 0], [-.16, .58, 0]], .038, c.mat(0xc9973f, { rough: .4, metal: .5 }));
    for (var hi = 0; hi < 4; hi++)
      c.tor(head, c.mat(0x8a6a34, { rough: .45, metal: .5 }), .005 - hi * .035, .24 + hi * .10, 0, .042 - hi * .005, Math.PI / 2.2, 0, .3, true);
  }
  if (o.antlers) [-1, 1].forEach(function (sd) {
    c.seg(head, -.02, .16, sd * .07, -.16, .46, sd * .14, .03, .014, c.mat(0xb08a5e, { rough: .65 }));
    c.seg(head, -.09, .32, sd * .105, -.20, .42, sd * .20, .016, .008, c.mat(0xb08a5e, { rough: .65 }));
  });
  if (o.mane) { // flowing mane / curled lion mane
    var maneM = c.mat(o.mane, { rough: .92, flat: !!o.stone });
    if (o.curledMane) for (var mi = 0; mi < 14; mi++) {
      var ma = mi / 14 * Math.PI * 2;
      c.ell(head, maneM, -.08 + Math.cos(ma) * .05, Math.sin(ma) * .21, Math.cos(ma) * .20, .085, .085, .085);
    } else for (var mi2 = 0; mi2 < 7; mi2++)
      c.shape(neck, [[0, 0], [-.30, -.12 - mi2 * .05, -.42, -.34 - mi2 * .07], [-.12, -.16 - mi2 * .05, 0, -.08]],
        c.mat(o.mane, { rough: .9, side: 1 }), .10 - mi2 * .02, .30 - mi2 * .035, (mi2 % 2 ? .07 : -.07), 0, (mi2 % 2 ? .3 : -.3), 0);
    if (o.beard) c.cone(head, maneM, .16, -.26, 0, .07, .30, .05, Math.PI, 0, -.25);
  }
  if (o.collar) {
    c.tor(neck, c.mat(0xc23b2e, { rough: .6 }), .08, .10, 0, .20, 0, 0, Math.PI / 2.4);
    c.ell(neck, c.mat(0xc9973f, { rough: .3, metal: .85 }), .24, -.06, .10, .045, .045, .045);
  }
  // tails
  var tailCount = o.tails || 1;
  for (var ti = 0; ti < tailCount; ti++) {
    var spread = tailCount > 1 ? (ti / (tailCount - 1) - .5) * 1.9 : 0;
    var tl = o.tailLen || 1;
    var tail = c.tube(body, [[-.48, .08, 0],
      [-.48 - .30 * tl, .08 + .22 * tl + Math.abs(spread) * .1, spread * .55],
      [-.48 - .44 * tl, .08 + .64 * tl - Math.abs(spread) * .22, spread * .85]], o.tailR || .075,
      c.mat(o.tailCol || o.col, { rough: .9 }));
    c.ell(body, c.mat(o.tailTip || o.tailCol || o.col, { rough: .9 }),
      -.48 - .44 * tl, .10 + .64 * tl - Math.abs(spread) * .22, spread * .85, .11, .17, .11, 0, 0, .5);
    c.sway(tail, 'y', .06, 1.7, ti * .7);
  }
  var wingL = null, wingR = null;
  if (o.wings) {
    wingL = c.wing(body, -1, -.05, .28, -.16, 1.05, o.wingCol || 0xf5f0e6, o.wingCol2 || 0xd8e2ea, .85);
    wingR = c.wing(body, 1, -.05, .28, .16, 1.05, o.wingCol || 0xf5f0e6, o.wingCol2 || 0xd8e2ea, .85);
    wingL.rotation.y = Math.PI; // mirror to far side
  }
  if (!o.stone) { c.bob(body, .025, 1.9, 0); c.sway(head, 'y', .12, .8, 0); }
  return { root: root, head: head, body: body, wingL: wingL, wingR: wingR, legs: legs };
}

var BUILDERS = {};
function reg(id, fn) { BUILDERS[id] = fn; }

// ---- Hindu ----
reg('naga-sungai', function (c) {
  var s = serpent(c, { col: 0x1e7a4e, belly: 0xd8e8c8, hood: true, hoodCol: 0x2e9e62, eyeCol: 0xf2b33d });
  c.particles(s.root, 30, 0x9fe8c8, .05, .9, 1.5, .15);
  c.parts.head = s.head; return s.root;
});
reg('penjaga-kuil', function (c) {
  var h = humanoid(c, { skin: 0x7d7a72, cloth: 0x6b6860, cloth2: 0x5c5952, stone: true,
    bulk: 1.28, skirt: true, crown: true, garland: true, eyeColor: 0x2e2a24,
    armL: [.18, -.15, -.25], armR: [.42, -.55, -.15] });
  weaponMace(c, h.handR, 1.05, 0x6b6860);
  // moss patches + temple plinth
  for (var i = 0; i < 8; i++)
    c.ell(h.root, c.mat(0x4e7a3e, { rough: 1, flat: 1 }), (c.rng() - .5) * .7, .4 + c.rng() * 1.2,
      .24 + c.rng() * .08, .07, .05, .03);
  c.cyl(h.root, c.mat(0x5c5952, { rough: .95, flat: 1 }), 0, .05, 0, .58, .10, .58);
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; return h.root;
});
reg('apsara', function (c) {
  var h = humanoid(c, { skin: 0xc08a5e, cloth: 0xc23b5e, cloth2: 0xe07a9e, skirt: true,
    hairStyle: 'bun', necklace: 0x37c8a8, garland: true, tilak: true,
    armL: [1.15, -.3, -.5], armR: [.55, -1.15, -.9], stance: .16 });
  // flowing scarf ribbons + lotus
  [-1, 1].forEach(function (sd) {
    var rib = c.shape(h.torso, [[0, 0], [sd * .42, .02, sd * .58, -.42], [sd * .30, -.5, 0, -.2]],
      c.mat(0xf2e2c8, { rough: .85, side: 1, opacity: .95 }), sd * .18, .42, -.06);
    c.sway(rib, 'z', .12, 2.2, sd);
  });
  var lotus = c.grp(h.root, 0, .06, .3);
  for (var i = 0; i < 6; i++) {
    var a = i / 6 * Math.PI * 2;
    c.ell(lotus, c.mat(0xe87aa8, { rough: .8 }), Math.cos(a) * .13, .03, Math.sin(a) * .13, .09, .035, .055, Math.sin(a) * .5, -a, Math.cos(a) * .5);
  }
  c.particles(h.root, 34, 0xffc8dd, .05, .85, 1.9, .2);
  c.bob(h.root, .045, 1.7, 0);
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; return h.root;
});
reg('rakshasa', function (c) {
  var h = humanoid(c, { skin: 0x2e6e6a, cloth: 0x2e6e6a, cloth2: 0x4a3220, bulk: 1.22,
    skirt: true, crown: true, necklace: 0xc23b2e, bracer: true, eyeColor: 0xe84a2e,
    armL: [.34, -.2, -.4], armR: [.3, .25, -.55] });
  weaponSword(c, h.handR, 0xc8ccd4);
  [-1, 1].forEach(function (sd) { // fangs
    c.cone(h.head, c.mat(0xf5eedd, { rough: .4 }), sd * .05, -.015, .145, .014, .06, .014, Math.PI, 0, 0);
  });
  c.particles(h.root, 22, 0x7fe0a8, .045, .9, 1.7, .15);
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; return h.root;
});
reg('hujan-monsun', function (c) {
  var root = c.grp(null, 0, 0, 0);
  // rice terraces: stacked green lathe steps
  for (var i = 0; i < 4; i++)
    c.cyl(root, c.mat(i % 2 ? 0x3e9e4e : 0x57b85e, { rough: .9 }), 0, .08 + i * .13, 0,
      .95 - i * .19, .13, .95 - i * .19);
  c.cyl(root, c.mat(0x7fc8d8, { rough: .25, opacity: .85 }), 0, .56, 0, .40, .05, .40);
  // temple silhouette (stepped tower)
  var temple = c.grp(root, -.42, .5, -.3);
  for (var ti = 0; ti < 4; ti++)
    c.cyl(temple, c.mat(0x6b5a48, { rough: .95, flat: 1 }), 0, ti * .16, 0, .20 - ti * .04, .16, .20 - ti * .04);
  c.cone(temple, c.mat(0x8a6a44, { rough: .9, flat: 1 }), 0, .72, 0, .07, .2, .07);
  // storm cloud + falling rain streaks
  var cloud = c.grp(root, 0, 1.85, 0);
  [[0, 0, 0, .62], [-.5, -.08, .1, .44], [.5, -.06, -.05, .48], [.15, .16, -.15, .42]].forEach(function (p) {
    c.ell(cloud, c.mat(0x5a6472, { rough: 1, flat: 1 }), p[0], p[1], p[2], p[3], p[3] * .52, p[3] * .8);
  });
  var rain = c.grp(root, 0, 0, 0), drops = [];
  for (var ri = 0; ri < 42; ri++) {
    var drop = c.cyl(rain, c.mat(0xa8d8f0, { basic: 1, opacity: .55, additive: 1 }),
      (c.rng() - .5) * 1.7, .7 + c.rng() * 1.05, (c.rng() - .5) * 1.1, .006, .16, .006, 0, 0, .18);
    drop.castShadow = false; drops.push(drop);
  }
  c.anim.push(function (t) {
    cloud.position.x = Math.sin(t * .6) * .07;
    drops.forEach(function (d, i) { d.position.y = .68 + ((d.position.y - .68 - t * .55 - i * .037) % 1.05 + 1.05) % 1.05; });
  });
  var bolt = c.tube(root, [[.55, 1.72, -.2], [.42, 1.35, -.18], [.58, 1.28, -.16], [.40, .92, -.14]], .018,
    c.mat(0xffe98a, { basic: 1, opacity: .9, additive: 1 }));
  c.anim.push(function (t) { bolt.visible = Math.sin(t * 2.7) > .72; });
  c.parts.body = root; return root;
});
reg('arjuna', function (c) {
  var h = humanoid(c, { skin: 0xa87048, cloth: 0x2e5e8a, cloth2: 0x24486a, armor: 0xc9973f,
    crown: true, necklace: 0x37a8c8, bracer: true, tilak: true, skirt: true,
    armL: [.95, -.95, -.08], armR: [.5, -1.25, -1.15], stance: .2 });
  // Gandiva: great golden bow in left hand + glowing arrow
  var bow = c.grp(h.handL, 0, 0, .04); bow.rotation.z = .12;
  c.tube(bow, [[0, -.78, 0], [.20, -.4, .02], [.24, 0, .03], [.20, .4, .02], [0, .78, 0]], .028,
    c.mat(0xc9973f, { rough: .3, metal: .88 }));
  c.seg(bow, 0, -.78, 0, -.14, 0, .01, .006, .006, c.mat(0xf5eedd, { rough: .6 }));
  c.seg(bow, -.14, 0, .01, 0, .78, 0, .006, .006, c.mat(0xf5eedd, { rough: .6 }));
  var arrow = c.grp(bow, -.14, 0, .03); arrow.rotation.z = -Math.PI / 2;
  c.cyl(arrow, c.mat(0x8a5f36, { rough: .6 }), 0, .18, 0, .012, .62, .012);
  c.cone(arrow, c.mat(0xffe98a, { basic: 1, opacity: .95, additive: 1 }), 0, .55, 0, .032, .13, .032);
  // quiver on back
  var quiver = c.grp(h.torso, -.16, .42, -.20); quiver.rotation.z = .35;
  c.cyl(quiver, c.mat(0x6e3a24, { rough: .85 }), 0, 0, 0, .075, .44, .075);
  for (var i = 0; i < 4; i++) {
    c.cyl(quiver, c.mat(0x8a5f36, { rough: .6 }), -.04 + i * .028, .30, 0, .009, .24, .009);
    c.cone(quiver, c.mat(0xf5eedd, { rough: .8 }), -.04 + i * .028, .44, 0, .022, .07, .01);
  }
  c.particles(h.root, 20, 0xffe98a, .04, .8, 1.8, .3);
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; c.parts.weapon = bow; return h.root;
});
reg('bhima', function (c) {
  var h = humanoid(c, { skin: 0x9a683e, cloth: 0xd8c8a8, cloth2: 0xb8a888, bulk: 1.38,
    bareChest: true, skirt: true, bracer: true, necklace: 0xc9973f, stance: .14,
    armL: [.4, -.25, -.6], armR: [.55, -.85, -1.9] });
  weaponMace(c, h.handR, 1.25, 0x5a5e66);
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; return h.root;
});
reg('vajra', function (c) {
  var root = c.grp(null, 0, 0, 0);
  var gold = c.mat(0xd8a83c, { rough: .26, metal: .92 });
  var vajra = c.grp(root, 0, 1.05, 0);
  c.ell(vajra, gold, 0, 0, 0, .17, .17, .17);                        // central sphere
  [-1, 1].forEach(function (sd) {
    c.lathe(vajra, [[.16, 0], [.20, .10], [.13, .20], [.05, .26]], gold, 0, sd * .14, 0, 1, sd, 1);
    c.seg(vajra, 0, sd * .2, 0, 0, sd * .72, 0, .045, .012, gold);   // central prong
    for (var i = 0; i < 4; i++) {                                     // outer prongs curve inward
      var a = i / 4 * Math.PI * 2 + .4;
      c.tube(vajra, [[Math.cos(a) * .15, sd * .22, Math.sin(a) * .15],
        [Math.cos(a) * .30, sd * .48, Math.sin(a) * .30],
        [Math.cos(a) * .10, sd * .70, Math.sin(a) * .10]], .034, gold);
      c.cone(vajra, gold, Math.cos(a) * .09, sd * .72, Math.sin(a) * .09, .032, .12, .032,
        sd > 0 ? 0 : Math.PI, 0, 0);
    }
  });
  // lotus pedestal + rays
  var lotus = c.grp(root, 0, .16, 0);
  for (var i = 0; i < 8; i++) {
    var a2 = i / 8 * Math.PI * 2;
    c.ell(lotus, c.mat(0xe87aa8, { rough: .8 }), Math.cos(a2) * .34, 0, Math.sin(a2) * .34,
      .20, .06, .11, Math.sin(a2) * .55, -a2, Math.cos(a2) * .55);
  }
  c.cyl(lotus, c.mat(0x8a6a44, { rough: .85 }), 0, -.09, 0, .30, .12, .30);
  c.particles(root, 36, 0xffe98a, .055, .85, 1.9, .25);
  c.bob(vajra, .06, 1.8, 0); c.sway(vajra, 'y', .35, .7, 0);
  c.parts.weapon = vajra; return root;
});
reg('hanuman', function (c) {
  var h = humanoid(c, { skin: 0xb87a4a, fur: 0x9a6a3e, muzzle: 0xd8a878, cloth: 0x9a6a3e,
    cloth2: 0xe07a1e, skirt: true, crown: true, necklace: 0xc9973f, bracer: true,
    anklet: true, sash: 0xf2a63c, bulk: 1.14, leap: true, hairStyle: 'none',
    armL: [.7, -.9, -.4], armR: [.45, -1.5, -.3] });
  weaponMace(c, h.handR, 1.0, 0xc9973f);
  // long tail curling up with tuft
  var tail = c.tube(h.hips, [[0, .05, -.16], [-.35, .25, -.42], [-.42, .75, -.5], [-.15, 1.05, -.42]], .045,
    c.mat(0x9a6a3e, { rough: .95 }));
  c.ell(h.hips, c.mat(0x7a4e2a, { rough: .95 }), -.14, 1.08, -.42, .07, .11, .07);
  c.sway(tail, 'y', .08, 1.6, 0);
  // ocean waves below the leap
  for (var i = 0; i < 5; i++)
    c.tor(h.root, c.mat(0x2e7ab8, { rough: .5 }), -.6 + i * .3, .02, .25 - (i % 2) * .3,
      .17, Math.PI / 2, 0, 0, true);
  c.particles(h.root, 28, 0xffd98a, .05, .9, 2.0, .3);
  c.bob(h.root, .05, 1.9, 0);
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; c.parts.tail = tail; return h.root;
});
function garudaFigure(c, o) {
  o = o || {};
  var h = humanoid(c, { skin: 0xd8a83c, cloth: 0xd8a83c, cloth2: 0xb85e12, skirt: true,
    crown: true, necklace: 0x37c8a8, bracer: true, bulk: 1.1, hairStyle: 'none', noFace: true,
    armL: [.5, -.5, -.5], armR: [.5, -.5, -.5] });
  // eagle head: white head, hooked beak (over humanoid head)
  var eh = c.grp(h.head, 0, .13, .02);
  c.ell(eh, c.mat(0xf5f0e6, { rough: .8 }), 0, 0, 0, .155, .16, .16);
  c.cone(eh, c.mat(0xe8a82c, { rough: .45 }), 0, -.02, .20, .07, .20, .055, Math.PI / 2.2, 0, 0);
  c.cone(eh, c.mat(0xc8861e, { rough: .45 }), 0, -.10, .20, .045, .13, .04, Math.PI * .82, 0, 0);
  c.eyes(eh, 0x2a1c12, .085, .05, .125, .026);
  for (var i = 0; i < 5; i++) // crest feathers
    c.shape(eh, [[0, 0], [.04, .18, .015, .34], [-.03, .18, 0, 0]],
      c.mat(0xe8dcc0, { rough: .85, side: 1 }), (i - 2) * .05, .12, -.08, -.55, 0, (i - 2) * .3);
  var wingL = c.wing(h.torso, -1, -.22, .52, -.14, 1.08, o.wingA || 0xb85e2e, o.wingB || 0xd88a3c, .75);
  var wingR = c.wing(h.torso, 1, .22, .52, -.14, 1.08, o.wingA || 0xb85e2e, o.wingB || 0xd88a3c, .75);
  // tail feathers
  for (var ti = 0; ti < 5; ti++)
    c.shape(h.hips, [[0, 0], [.05, -.3, .02, -.55], [-.04, -.3, 0, 0]],
      c.mat(ti % 2 ? 0xd88a3c : 0xb85e2e, { rough: .85, side: 1 }),
      (ti - 2) * .07, -.05, -.16, .5, 0, (ti - 2) * .16);
  if (o.shield) shieldRound(c, h.handL, .34, 0x2ea88a, 0xf2b33d);
  c.particles(h.root, 30, 0xffd98a, .055, 1.0, 2.1, .3);
  c.bob(h.root, .05, 1.8, 0);
  c.parts.head = h.head; c.parts.wingL = wingL; c.parts.wingR = wingR;
  c.parts.armL = h.armL; c.parts.armR = h.armR;
  return h.root;
}
reg('garuda', function (c) { return garudaFigure(c, {}); });

// ---- Chinese ----
reg('roh-lentera', function (c) {
  var root = c.grp(null, 0, 0, 0);
  var lamp = c.grp(root, 0, 1.15, 0);
  var paper = c.mat(0xd63a2e, { rough: .75, emissive: 0xff6a3c, ei: .38 });
  c.ell(lamp, paper, 0, 0, 0, .52, .46, .52);
  for (var i = 0; i < 10; i++) { // bamboo ribs
    var a = i / 10 * Math.PI * 2;
    c.tor(lamp, c.mat(0xa8281e, { rough: .8 }), 0, 0, 0, .50, 0, a, 0, true)
      .scale.set(.50, .44, .50);
  }
  [-1, 1].forEach(function (sd) {
    c.cyl(lamp, c.mat(0xc9973f, { rough: .35, metal: .8 }), 0, sd * .47, 0, .20, .07, .20);
  });
  var flame = c.cone(lamp, c.mat(0xffc85e, { basic: 1, opacity: .9, additive: 1 }), 0, -.02, 0, .16, .42, .16);
  c.anim.push(function (t) { var s = 1 + Math.sin(t * 7.3) * .13;
    flame.scale.set(.16 * s, .42 * (2 - s), .16 * s); });
  // gold tassels
  for (var ti = 0; ti < 7; ti++)
    c.seg(lamp, -.09 + ti * .03, -.52, 0, -.11 + ti * .037, -.92, .01, .011, .006,
      c.mat(0xf2b33d, { rough: .7 }));
  c.ell(lamp, c.mat(0xc23b2e, { rough: .7 }), 0, -.55, 0, .07, .09, .07);
  c.seg(lamp, 0, .52, 0, 0, .95, 0, .012, .012, c.mat(0x8a6a34, { rough: .7 }));
  c.particles(root, 30, 0xffb84d, .05, .85, 1.9, .25);
  c.bob(lamp, .07, 1.6, 0); c.sway(lamp, 'z', .06, 1.2, 0);
  c.parts.body = lamp; return root;
});
reg('jiangshi', function (c) {
  var h = humanoid(c, { skin: 0xb8c0ae, cloth: 0x2e4a5e, cloth2: 0x22384a, robe: true,
    pants: true, hairStyle: 'none', eyeColor: 0x1c2420,
    armL: [.12, -1.45, -.06], armR: [.12, -1.45, -.06], stance: .05 });
  // Qing official hat + blank talisman
  c.cyl(h.head, c.mat(0x22384a, { rough: .85 }), 0, .27, 0, .17, .05, .17);
  c.cone(h.head, c.mat(0x2e4a5e, { rough: .85 }), 0, .38, 0, .11, .18, .11);
  c.ell(h.head, c.mat(0xc23b2e, { rough: .6 }), 0, .49, 0, .035, .035, .035);
  var tal = c.shape(h.head, [[-.075, 0], [.075, 0], [.075, -.34], [-.075, -.34]],
    c.mat(0xe8c46e, { rough: .85, side: 1 }), 0, .26, .20, .06, 0, 0);
  c.sway(tal, 'x', .1, 2.4, 0);
  // robe rank badge (plain disc, no characters) + belt
  c.cyl(h.torso, c.mat(0xd8c8a8, { rough: .85 }), 0, .38, .185, .11, .02, .11, Math.PI / 2, 0, 0);
  c.particles(h.root, 24, 0x9fd8c8, .05, .9, 1.6, .1);
  // hopping idle: stiff bounce, arms stay forward
  c.anim.push(function (t) { h.root.position.y = Math.abs(Math.sin(t * 3.4)) * .09;
    h.root.rotation.x = Math.sin(t * 3.4) * .03; });
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; return h.root;
});
reg('huli-jing', function (c) {
  var q = quadruped(c, { col: 0xf0e6da, belly: 0xffffff, muzzleCol: 0xe8d8c8, tails: 9,
    tailCol: 0xf0e6da, tailTip: 0xf7efdd, tailR: .085, bodyY: .90, prance: true,
    collar: true, eyeCol: 0x8a4a1e });
  q.root.rotation.y = -.35;
  c.particles(q.root, 34, 0xffc8dd, .05, 1.0, 1.9, .2);
  c.parts.head = q.head; c.parts.body = q.body; return q.root;
});
reg('qilin', function (c) {
  var q = quadruped(c, { col: 0x57a87e, belly: 0xe8e2cc, muzzleCol: 0xd8c8a8, horn: true,
    scales: true, scaleCol: 0x6ab890, mane: 0xe8dcc0, beard: true, hooves: true,
    tailCol: 0xe8dcc0, tailTip: 0xc9973f, prance: true, eyeCol: 0x2a4a3a });
  q.root.rotation.y = -.3;
  c.particles(q.root, 30, 0xa8f0c8, .05, 1.0, 1.9, .2);
  c.parts.head = q.head; c.parts.body = q.body; return q.root;
});
reg('persik-keabadian', function (c) {
  var root = c.grp(null, 0, 0, 0);
  // gnarled branch
  c.tube(root, [[-.95, .25, -.2], [-.5, .75, -.05], [0, 1.05, .05], [.55, 1.35, 0]], .085,
    c.mat(0x5c4030, { rough: .95 }));
  c.tube(root, [[-.2, .92, 0], [.15, 1.3, .18], [.45, 1.62, .22]], .05, c.mat(0x5c4030, { rough: .95 }));
  // giant peach with cleft
  var peach = c.grp(root, .18, 1.02, .18);
  c.ell(peach, c.mat(0xf2a868, { rough: .55, emissive: 0xff9a5e, ei: .22 }), -.07, 0, 0, .34, .38, .34);
  c.ell(peach, c.mat(0xf7b87e, { rough: .55, emissive: 0xff9a5e, ei: .22 }), .13, .02, .02, .32, .37, .33);
  c.ell(peach, c.mat(0xf7c8a8, { rough: .6 }), .02, .30, .10, .20, .14, .20);
  c.seg(peach, .02, .36, 0, .10, .58, -.05, .03, .018, c.mat(0x5c4030, { rough: .95 }));
  [[.3, .5, .12, .6], [-.18, .48, .1, -.7]].forEach(function (lf) {
    c.shape(peach, [[0, 0], [.16, .10, .34, .02], [.16, -.06, 0, 0]],
      c.mat(0x3e9e4e, { rough: .8, side: 1 }), lf[0], lf[1], lf[2], 0, 0, lf[3]);
  });
  // blossoms + two cranes (simple elegant silhouettes)
  for (var i = 0; i < 12; i++)
    c.ell(root, c.mat(0xf7c8dd, { rough: .85 }), -.8 + c.rng() * 1.5, .6 + c.rng() * 1.1,
      (c.rng() - .5) * .7, .055, .035, .055);
  [[-.62, 1.72, -.35], [.72, 1.9, -.45]].forEach(function (cp, ci) {
    var crane = c.grp(root, cp[0], cp[1], cp[2]);
    c.ell(crane, c.mat(0xf5f5f5, { rough: .85 }), 0, 0, 0, .20, .09, .09);
    c.seg(crane, .16, .03, 0, .34, .16, 0, .035, .025, c.mat(0xf5f5f5, { rough: .85 }));
    c.ell(crane, c.mat(0xf5f5f5, { rough: .85 }), .38, .18, 0, .06, .055, .055);
    c.cone(crane, c.mat(0x3a3a3a, { rough: .6 }), .50, .17, 0, .02, .14, .02, 0, 0, -Math.PI / 2.2);
    c.ell(crane, c.mat(0xc23b2e, { rough: .6 }), .38, .235, 0, .035, .02, .035);
    var wl = c.wing(crane, -1, 0, .05, -.05, .55, 0xf5f5f5, 0x3a3a3a, .35);
    var wr = c.wing(crane, 1, 0, .05, .05, .55, 0xf5f5f5, 0x3a3a3a, .35);
    c.bob(crane, .05, 1.7, ci * 2);
  });
  c.particles(root, 30, 0xffd8b8, .05, 1.0, 2.0, .3);
  c.bob(peach, .035, 1.8, 0);
  c.parts.body = peach; return root;
});
reg('nezha', function (c) {
  var h = humanoid(c, { skin: 0xd8a878, cloth: 0xc23b2e, cloth2: 0xe8dcc0, skirt: true,
    hairStyle: 'doubleBun', necklace: 0xc9973f, bracer: true, height: .92, bulk: .92,
    armL: [.65, -.7, -.7], armR: [.45, -1.1, -.5] });
  var spear = weaponSpear(c, h.handR, 1.5, 0xd8dee6, true); spear.rotation.set(2.75, 0, -.35);
  // Universe Ring in left hand
  var ring = c.tor(h.handL, c.mat(0xf2b33d, { rough: .25, metal: .92, emissive: 0xf2b33d, ei: .35 }),
    0, -.06, .06, .17, .4, 0, 0);
  c.sway(ring, 'y', .4, 2.2, 0);
  // red Armillary Sash flowing ribbons
  [-1, 1].forEach(function (sd) {
    var rib = c.shape(h.torso, [[0, 0], [sd * .55, .30, sd * .85, -.05], [sd * .6, -.42, 0, -.18]],
      c.mat(0xd63a2e, { rough: .8, side: 1 }), sd * .16, .42, -.10);
    c.sway(rib, 'z', .14, 2.6, sd);
  });
  // Wind-Fire Wheels under feet
  [-1, 1].forEach(function (sd) {
    var wheel = c.grp(h.root, sd * .17, .16, .02);
    c.tor(wheel, c.mat(0xc8861e, { rough: .35, metal: .8 }), 0, 0, 0, .17, 0, Math.PI / 2, 0);
    for (var i = 0; i < 6; i++) {
      var a = i / 6 * Math.PI * 2;
      c.cone(wheel, c.mat(0xff7a26, { basic: 1, opacity: .85, additive: 1 }),
        0, Math.cos(a) * .20, Math.sin(a) * .20, .045, .17, .045, a + Math.PI / 2, 0, 0);
    }
    c.anim.push(function (t) { wheel.rotation.x = t * 6 * sd; });
  });
  h.root.position.y = .14;
  c.particles(h.root, 30, 0xffa84d, .055, .9, 1.9, .2);
  c.bob(h.root, .05, 2.1, 0);
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; return h.root;
});
reg('penjaga-giok', function (c) {
  var q = quadruped(c, { col: 0x9fc8b8, belly: 0xb8d8c8, muzzleCol: 0x8ab8a4, mane: 0x7fae9c,
    curledMane: true, collar: true, ball: true, stone: true, bodyY: .94, tailLen: .5, tailR: .06, eyeCol: 0x2e4a3e });
  // plinth
  c.cyl(q.root, c.mat(0x6e8a7c, { rough: .92, flat: 1 }), 0, .06, 0, .85, .12, .62);
  c.parts.head = q.head; c.parts.body = q.body; return q.root;
});
reg('ruyi-jingu-bang', function (c) {
  var root = c.grp(null, 0, 0, 0);
  var staffG = c.grp(root, 0, 1.22, 0); staffG.rotation.z = .62;
  c.cyl(staffG, c.mat(0xa83226, { rough: .35, metal: .55 }), 0, 0, 0, .055, 2.1, .055);
  [-.95, .95].forEach(function (fy) {
    c.cyl(staffG, c.mat(0xf2b33d, { rough: .26, metal: .92 }), 0, fy, 0, .085, .24, .085);
    c.tor(staffG, c.mat(0xf2b33d, { rough: .26, metal: .92 }), 0, fy, 0, .09, Math.PI / 2, 0, 0, true);
    // cloud-scroll curls at ends
    c.tor(staffG, c.mat(0xf2b33d, { rough: .3, metal: .9 }), .13, fy + (fy > 0 ? .16 : -.16), 0, .10, 0, 0, 0, true);
    c.tor(staffG, c.mat(0xf2b33d, { rough: .3, metal: .9 }), -.13, fy + (fy > 0 ? .16 : -.16), 0, .10, 0, 0, 0, true);
  });
  // swirling clouds below
  for (var i = 0; i < 6; i++) {
    var a = i / 6 * Math.PI * 2;
    var cl = c.ell(root, c.mat(0xf0ece2, { rough: 1, flat: 1 }),
      Math.cos(a) * .55, .22 + (i % 2) * .1, Math.sin(a) * .4, .34, .15, .26);
    c.bob(cl, .03, 1.6, i);
  }
  c.particles(root, 32, 0xffd98a, .05, .95, 2.0, .3);
  c.bob(staffG, .06, 1.7, 0); c.sway(staffG, 'y', .3, .8, 0);
  c.parts.weapon = staffG; return root;
});
reg('sun-wukong', function (c) {
  var h = humanoid(c, { skin: 0xa87048, fur: 0x8a5e36, muzzle: 0xd8a878, cloth: 0xc8861e,
    cloth2: 0xa83226, armor: 0xd8a83c, circlet: true, skirt: true, bracer: true,
    hairStyle: 'none', bulk: 1.05, leap: true,
    armL: [.6, -.6, -.8], armR: [.5, -1.35, -.25] });
  var staff = weaponStaff(c, h.handR, 2.05, 0xa83226, 0xf2b33d, true); staff.rotation.set(2.8, 0, .4);
  var tail = c.tube(h.hips, [[0, .02, -.16], [.38, .3, -.4], [.45, .8, -.45], [.2, 1.05, -.38]], .042,
    c.mat(0x8a5e36, { rough: .95 }));
  c.sway(tail, 'y', .09, 1.8, 0);
  // somersault cloud
  for (var i = 0; i < 5; i++)
    c.ell(h.root, c.mat(0xf0ece2, { rough: 1, flat: 1 }), -.45 + i * .23, .10 + (i % 2) * .07,
      (i % 3 - 1) * .14, .30, .14, .24);
  c.particles(h.root, 30, 0xffd98a, .055, .95, 2.0, .3);
  c.bob(h.root, .055, 2.0, 0);
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; c.parts.tail = tail; return h.root;
});
reg('naga-qinglong', function (c) {
  var d = dragon(c, { col: 0x1e7a9e, maneCol: 0x14586e });
  c.particles(d.root, 34, 0x9fe8ff, .055, 1.0, 2.0, .2);
  c.parts.head = d.head; return d.root;
});

// ---- Aztec / Maya ----
function warriorHelmet(c, h, kind) {
  if (kind === 'jaguar') {
    var g = c.grp(h.head, 0, .16, -.01);
    c.ell(g, c.mat(0xd8a83c, { rough: .85 }), 0, .02, -.02, .19, .17, .19);
    [-1, 1].forEach(function (sd) {
      c.cone(g, c.mat(0xc9973f, { rough: .85 }), sd * .13, .20, -.03, .055, .13, .035, 0, 0, sd * -.3);
      c.ell(g, c.mat(0x2a1c12, { rough: .6 }), sd * .085, .07, .155, .028, .035, .02);
    });
    c.ell(g, c.mat(0xe8c88a, { rough: .85 }), 0, -.06, .13, .11, .08, .09);
    c.ell(g, c.mat(0x8a4a3a, { rough: .6 }), 0, -.02, .21, .04, .028, .03);
    for (var i = 0; i < 12; i++) // rosette spots
      c.ell(g, c.mat(0x4a3220, { rough: .85 }), (c.rng() - .5) * .3, .08 + c.rng() * .14,
        .10 + c.rng() * .07, .028, .022, .014);
    [-1, 1].forEach(function (sd) { // fangs framing face
      c.cone(g, c.mat(0xf5eedd, { rough: .45 }), sd * .085, -.17, .13, .018, .09, .018, Math.PI, 0, 0);
    });
  } else if (kind === 'eagle') {
    var g2 = c.grp(h.head, 0, .16, -.01);
    c.ell(g2, c.mat(0x7a5230, { rough: .9 }), 0, .03, -.03, .19, .18, .19);
    c.ell(g2, c.mat(0xf5f0e6, { rough: .85 }), 0, .08, .06, .145, .13, .13);
    c.cone(g2, c.mat(0xe8a82c, { rough: .45 }), 0, .05, .24, .065, .20, .05, Math.PI / 2.2, 0, 0);
    c.cone(g2, c.mat(0xc8861e, { rough: .45 }), 0, -.04, .23, .042, .12, .038, Math.PI * .82, 0, 0);
    c.eyes(g2, 0x2a1c12, .08, .11, .16, .024);
    for (var i2 = 0; i2 < 7; i2++)
      c.shape(g2, [[0, 0], [.045, .2, .015, .4], [-.035, .2, 0, 0]],
        c.mat(i2 % 2 ? 0xa8763e : 0x7a5230, { rough: .9, side: 1 }),
        (i2 - 3) * .055, .16, -.10, -.6, 0, (i2 - 3) * .28);
  }
}
reg('prajurit-jaguar', function (c) {
  var h = humanoid(c, { skin: 0x9a683e, cloth: 0xd8a83c, cloth2: 0xc9973f, skirt: true,
    hairStyle: 'none', stance: .18, armL: [.55, -.7, -.7], armR: [.45, -1.0, -.4] });
  warriorHelmet(c, h, 'jaguar');
  for (var i = 0; i < 18; i++) // pelt spots on torso/legs
    c.ell(h.torso, c.mat(0x4a3220, { rough: .9 }), (c.rng() - .5) * .34, c.rng() * .55,
      .15 + c.rng() * .05, .032, .026, .016);
  shieldRound(c, h.handL, .36, 0x2ea88a, 0xf2b33d);
  macuahuitl(c, h.handR, 1.0);
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; return h.root;
});
reg('pendeta-kalender', function (c) {
  var h = humanoid(c, { skin: 0xa87048, cloth: 0xe8e0cc, cloth2: 0xd8c8a8, robe: true,
    necklace: 0x2ea88a, hairStyle: 'none', armL: [.5, -.8, -.9], armR: [.35, -.6, -.5] });
  // quetzal feather headdress
  var hd = c.grp(h.head, 0, .24, -.04);
  c.cyl(hd, c.mat(0x2ea88a, { rough: .5 }), 0, 0, 0, .15, .07, .15);
  for (var i = 0; i < 9; i++) {
    var a = (i / 8 - .5) * 1.7;
    c.shape(hd, [[0, 0], [.045, .3, .02, .62], [-.035, .3, 0, 0]],
      c.mat(i % 2 ? 0x37c88a : 0x1e9e6a, { rough: .85, side: 1 }),
      Math.sin(a) * .12, .02, -.05, -.35, 0, -a);
  }
  c.ell(hd, c.mat(0x2ea88a, { rough: .35, emissive: 0x2ea88a, ei: .4 }), 0, .02, .15, .04, .05, .03);
  // calendar disc in left hand: plain concentric rings + dots, no fake glyphs
  var disc = c.grp(h.handL, 0, -.04, .10); disc.rotation.x = -.3;
  c.cyl(disc, c.mat(0xd8c8a8, { rough: .85, flat: 1 }), 0, 0, 0, .30, .045, .30, Math.PI / 2, 0, 0);
  [.26, .19, .12].forEach(function (r) {
    c.tor(disc, c.mat(0x8a6a44, { rough: .85 }), 0, 0, .03, r, 0, 0, 0, true);
  });
  for (var di = 0; di < 20; di++) {
    var da = di / 20 * Math.PI * 2;
    c.ell(disc, c.mat(0x6b4e30, { rough: .85 }), Math.cos(da) * .225, Math.sin(da) * .225, .035, .018, .018, .012);
  }
  c.ell(disc, c.mat(0x2ea88a, { rough: .4, emissive: 0x2ea88a, ei: .5 }), 0, 0, .04, .05, .05, .03);
  c.sway(disc, 'z', .15, 1.1, 0);
  c.particles(h.root, 26, 0xa8f0d8, .045, .9, 2.0, .3);
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; return h.root;
});
reg('prajurit-elang', function (c) {
  var h = humanoid(c, { skin: 0x9a683e, cloth: 0x7a5230, cloth2: 0x5c3e24, skirt: true,
    hairStyle: 'none', stance: .18, armL: [.55, -.7, -.7], armR: [.45, -1.05, -.35] });
  warriorHelmet(c, h, 'eagle');
  var wingL = c.wing(h.torso, -1, -.22, .5, -.14, .88, 0x7a5230, 0xf5f0e6, .7);
  var wingR = c.wing(h.torso, 1, .22, .5, -.14, .88, 0x7a5230, 0xf5f0e6, .7);
  shieldRound(c, h.handL, .34, 0xc23b2e, 0xf2b33d);
  weaponSpear(c, h.handR, 1.5, 0x2a2e38);
  c.parts.head = h.head; c.parts.wingL = wingL; c.parts.wingR = wingR;
  c.parts.armL = h.armL; c.parts.armR = h.armR; return h.root;
});
reg('ular-obsidian', function (c) {
  var s = serpent(c, { col: 0x1c1e26, belly: 0x3a3e4a, gloss: true, bands: 0x2ea8a8, eyeCol: 0xe84a2e });
  c.particles(s.root, 24, 0x7fe0d8, .045, .9, 1.6, .15);
  c.parts.head = s.head; return s.root;
});
reg('gerhana-matahari', function (c) {
  var root = c.grp(null, 0, 0, 0);
  // stepped pyramid
  for (var i = 0; i < 5; i++)
    c.cyl(root, c.mat(0x8a7a62, { rough: .95, flat: 1 }), 0, .09 + i * .17, -.15,
      .95 - i * .16, .17, .95 - i * .16);
  c.cyl(root, c.mat(0x6b5a48, { rough: .95, flat: 1 }), 0, 1.02, -.15, .20, .22, .20);
  // staircase ramp
  c.shape(root, [[-.16, 0], [.16, 0], [.10, .92], [-.10, .92]],
    c.mat(0xa89878, { rough: .95, side: 1 }), 0, .02, .62, -.62, 0, 0);
  // eclipse: black disc + corona
  var ecl = c.grp(root, 0, 1.85, -.35);
  c.cyl(ecl, c.mat(0x14161e, { rough: .9 }), 0, 0, 0, .42, .05, .42, Math.PI / 2, 0, 0);
  c.tor(ecl, c.mat(0xffe9b8, { basic: 1, opacity: .95, additive: 1 }), 0, 0, -.02, .45, 0, 0, 0, true);
  for (var ri = 0; ri < 12; ri++) {
    var ra = ri / 12 * Math.PI * 2;
    var ray = c.cone(ecl, c.mat(0xffd98a, { basic: 1, opacity: .75, additive: 1 }),
      Math.cos(ra) * .58, Math.sin(ra) * .58, -.03, .035, .30, .02, 0, 0, ra - Math.PI / 2);
    ray.castShadow = false;
  }
  c.anim.push(function (t) { ecl.rotation.z = t * .12;
    var s = 1 + Math.sin(t * 2.2) * .04; ecl.scale.set(s, s, 1); });
  // twilight birds
  [[-.8, 1.55, .2], [.85, 1.7, .1], [.55, 1.35, .35]].forEach(function (bp, bi) {
    var bird = c.grp(root, bp[0], bp[1], bp[2]);
    c.ell(bird, c.mat(0x2e2a34, { rough: .9 }), 0, 0, 0, .09, .045, .045);
    var wl = c.wing(bird, -1, 0, .02, -.03, .34, 0x2e2a34, 0x454050, .3);
    var wr = c.wing(bird, 1, 0, .02, .03, .34, 0x2e2a34, 0x454050, .3);
    c.bob(bird, .04, 2.0, bi * 2.1);
  });
  c.particles(root, 26, 0xffd98a, .045, 1.0, 2.1, .3);
  c.parts.body = ecl; return root;
});
function cipactliFigure(c, o) {
  o = o || {};
  var root = c.grp(null, 0, 0, 0);
  var hide = c.mat(o.col || 0x4e7a52, { rough: .75, flat: true });
  var bellyM = c.mat(0xc8b888, { rough: .85 });
  var body = c.grp(root, 0, .88, 0);
  c.ell(body, hide, -.05, 0, 0, .68, .40, .42);
  c.ell(body, bellyM, 0, -.20, .08, .55, .26, .34);
  // dorsal spines / fin
  for (var i = 0; i < 8; i++)
    c.cone(body, hide, -.55 + i * .15, .40 - Math.abs(i - 3.5) * .03, -.05, .07, .24, .035, -.35, 0, -.25);
  if (o.fin) c.shape(body, [[-.3, .3], [.05, .85, .35, .38], [.1, .3, -.3, .3]],
    c.mat(0x2e7ab8, { rough: .7, side: 1, opacity: .92 }), -.05, .25, -.06, 0, 0, -.15);
  // crocodile head with long snout + teeth
  var head = c.grp(body, .68, .10, .05);
  c.ell(head, hide, 0, 0, 0, .30, .20, .24);
  c.ell(head, hide, .34, -.05, 0, .34, .11, .17);
  c.ell(head, bellyM, .32, -.15, 0, .30, .07, .14);
  [-1, 1].forEach(function (sd) {
    c.ell(head, c.mat(0xf2b33d, { rough: .35, emissive: 0xf2b33d, ei: .4 }), .08, .17, sd * .13, .045, .045, .045);
    c.ell(head, hide, .08, .22, sd * .13, .06, .04, .06);
  });
  for (var ti = 0; ti < 7; ti++) {
    c.cone(head, c.mat(0xf5eedd, { rough: .45 }), .12 + ti * .09, -.17, .13, .018, .07, .018, Math.PI, 0, 0);
    c.cone(head, c.mat(0xf5eedd, { rough: .45 }), .12 + ti * .09, -.17, -.13, .018, .07, .018, Math.PI, 0, 0);
    c.cone(head, c.mat(0xf5eedd, { rough: .45 }), .16 + ti * .09, -.20, .10, .015, .055, .015);
  }
  // legs with joint mouths
  [[.42, .30], [.42, -.30], [-.48, .30], [-.48, -.30]].forEach(function (lp, li) {
    var leg = c.grp(body, lp[0], -.28, lp[1]);
    c.seg(leg, 0, 0, 0, .10, -.30, lp[1] > 0 ? .08 : -.08, .13, .085, hide);
    c.seg(leg, .10, -.30, lp[1] > 0 ? .08 : -.08, .18, -.56, lp[1] > 0 ? .10 : -.10, .08, .055, hide);
    // extra mouth at the joint
    var jm = c.grp(leg, .12, -.30, (lp[1] > 0 ? .16 : -.16));
    c.ell(jm, c.mat(0x6e2420, { rough: .7 }), 0, 0, 0, .085, .055, .04);
    for (var mi = 0; mi < 4; mi++) {
      c.cone(jm, c.mat(0xf5eedd, { rough: .45 }), -.045 + mi * .03, .045, .02, .011, .04, .011, Math.PI, 0, 0);
      c.cone(jm, c.mat(0xf5eedd, { rough: .45 }), -.045 + mi * .03, -.045, .02, .011, .04, .011);
    }
    for (var ci = 0; ci < 3; ci++)
      c.cone(leg, c.mat(0xe8dcc0, { rough: .5 }), .26, -.60, (lp[1] > 0 ? .10 : -.10) + (ci - 1) * .06,
        .018, .09, .018, 0, 0, -Math.PI / 2.3);
    c.sway(leg, 'z', .05, 1.5, li * 1.6);
  });
  // tail with fin
  var tail = c.tube(body, [[-.68, .02, 0], [-1.05, .10, -.12], [-1.32, .34, -.05]], .13, hide);
  c.shape(body, [[0, 0], [-.28, .22, -.42, .05], [-.28, -.14, 0, -.05]],
    c.mat(o.finCol || 0x3e8a62, { rough: .75, side: 1 }), -1.28, .32, -.05, 0, .3, .4);
  c.sway(tail, 'y', .07, 1.4, 0);
  // primeval waves
  for (var wi = 0; wi < 6; wi++)
    c.tor(root, c.mat(o.waveCol || 0x2e7ab8, { rough: .45 }), -.85 + wi * .34, .03, .42 - (wi % 2) * .55,
      .19, Math.PI / 2, 0, 0, true);
  if (o.vortex) { // whirlpool rings (fusion)
    for (var vi = 0; vi < 3; vi++) {
      var ring = c.tor(root, c.mat(0x7fd4ff, { basic: 1, opacity: .5 - vi * .12, additive: 1 }),
        0, .06 + vi * .07, 0, .85 + vi * .28, Math.PI / 2, 0, 0, true);
      ring.castShadow = false;
      (function (r, sp) { c.anim.push(function (t) { r.rotation.z = t * sp; }); })(ring, .8 + vi * .5);
    }
  }
  c.bob(body, .03, 1.5, 0); c.sway(head, 'y', .10, .8, 0);
  c.parts.head = head; c.parts.body = body; c.parts.tail = tail;
  return root;
}
reg('cipactli', function (c) {
  var r = cipactliFigure(c, {});
  c.particles(r, 26, 0x9fe8d8, .05, 1.05, 1.7, .15);
  return r;
});
reg('ah-puch', function (c) {
  var root = c.grp(null, 0, 0, 0);
  var bone = c.mat(0xe4dcc8, { rough: .8 });
  var dark = c.mat(0x2e2a26, { rough: .9 });
  var body = c.grp(root, 0, 1.52, 0);
  // spine + ribs + bloated belly (codex form, no gore)
  c.seg(body, 0, -.55, -.06, 0, .42, -.04, .05, .045, bone);
  for (var i = 0; i < 5; i++)
    c.tor(body, bone, 0, .30 - i * .15, .02, .24 - Math.abs(i - 2) * .025, Math.PI / 2.15, 0, 0, true);
  c.ell(body, c.mat(0xc8bca4, { rough: .9 }), 0, -.38, .10, .24, .26, .20); // bloated belly
  c.ell(body, bone, 0, -.62, 0, .20, .12, .15);                              // pelvis
  // decay spots
  for (var si = 0; si < 12; si++)
    c.ell(body, dark, (c.rng() - .5) * .4, -.6 + c.rng() * 1.0, .16 + c.rng() * .06, .028, .028, .016);
  // skull with percentage-sign closed eyes
  var head = c.grp(body, 0, .62, .02);
  c.ell(head, bone, 0, .08, 0, .155, .175, .15);
  c.ell(head, bone, 0, -.10, .06, .105, .09, .10);
  [-1, 1].forEach(function (sd) {
    c.ell(head, dark, sd * .06, .10, .13, .042, .052, .03);
    c.tor(head, dark, sd * .06, .10, .155, .030, 0, 0, sd * .7, true); // % eye motif
    c.ell(head, bone, sd * .15, .06, 0, .03, .05, .04);
  });
  c.cone(head, dark, 0, .01, .15, .028, .06, .025, Math.PI / 2.2, 0, 0);
  for (var ti = 0; ti < 6; ti++)
    c.cyl(head, bone, -.06 + ti * .024, -.17, .13, .011, .055, .011);
  // arms / legs: long bones with joint spheres + bells at wrists/ankles
  var bellM = c.mat(0xd8a83c, { rough: .3, metal: .88 });
  function bell(p, x, y, z) {
    c.ell(p, bellM, x, y, z, .045, .05, .045);
    c.tor(p, c.mat(0x8a6a34, { rough: .4, metal: .8 }), x, y - .025, z, .04, Math.PI / 2, 0, 0, true);
  }
  var arms = {};
  [-1, 1].forEach(function (sd) {
    var sh = c.grp(body, sd * .27, .34, 0); sh.rotation.z = sd * .38; sh.rotation.x = -.25;
    c.seg(sh, 0, 0, 0, sd * .04, -.36, .02, .045, .035, bone);
    c.ell(sh, bone, sd * .04, -.37, .02, .055, .055, .055);
    var el = c.grp(sh, sd * .04, -.37, .02); el.rotation.x = -.45;
    c.seg(el, 0, 0, 0, 0, -.34, .01, .034, .026, bone);
    bell(el, .05, -.30, .03); bell(el, -.05, -.33, .03);
    for (var fi = 0; fi < 4; fi++)
      c.seg(el, -.04 + fi * .027, -.36, .02, -.05 + fi * .033, -.50, .05, .011, .007, bone);
    arms[sd < 0 ? 'L' : 'R'] = sh;
    c.sway(sh, 'x', .05, 1.3, sd);
    var leg = c.grp(body, sd * .13, -.66, 0); leg.rotation.z = sd * .08;
    c.seg(leg, 0, 0, 0, sd * .02, -.42, .01, .055, .04, bone);
    c.ell(leg, bone, sd * .02, -.43, .01, .06, .06, .06);
    c.seg(leg, sd * .02, -.43, .01, sd * .02, -.82, .02, .04, .03, bone);
    bell(leg, sd * .07, -.78, .03);
    c.ell(leg, bone, sd * .02, -.88, .08, .05, .03, .10);
  });
  // collar of bells + moan owl on shoulder
  for (var bi = 0; bi < 7; bi++) {
    var ba = (bi / 6 - .5) * 1.9;
    bell(body, Math.sin(ba) * .20, .40 - Math.cos(ba) * .10, .14);
  }
  var owl = c.grp(body, -.34, .52, .06);
  c.ell(owl, c.mat(0x6b5a48, { rough: .92 }), 0, 0, 0, .11, .15, .10);
  c.ell(owl, c.mat(0xd8c8a8, { rough: .9 }), 0, .10, .05, .095, .085, .07);
  c.eyes(owl, 0xf2b33d, .04, .12, .11, .022);
  c.cone(owl, c.mat(0x3a2e24, { rough: .6 }), 0, .06, .13, .02, .05, .02, Math.PI / 2.2, 0, 0);
  [-1, 1].forEach(function (sd) {
    c.cone(owl, c.mat(0x6b5a48, { rough: .92 }), sd * .07, .20, 0, .03, .09, .025, 0, 0, sd * -.35);
    var ow = c.wing(owl, sd, sd * .08, .04, -.03, .30, 0x6b5a48, 0x8a7a62, .25);
  });
  c.sway(owl, 'y', .3, .9, 0);
  // cenote rim + marigolds
  c.tor(root, c.mat(0x6b6258, { rough: .95, flat: 1 }), 0, .05, 0, .72, Math.PI / 2, 0, 0);
  for (var mi = 0; mi < 9; mi++) {
    var ma = mi / 9 * Math.PI * 2;
    c.ell(root, c.mat(mi % 2 ? 0xe07a1e : 0xf2a63c, { rough: .85 }),
      Math.cos(ma) * .78, .07, Math.sin(ma) * .78, .05, .04, .05);
  }
  c.particles(root, 26, 0xb8e8c8, .045, .95, 1.9, .2);
  c.bob(body, .025, 1.4, 0);
  c.parts.head = head; c.parts.armL = arms.L; c.parts.armR = arms.R; return root;
});
reg('macuahuitl', function (c) {
  var root = c.grp(null, 0, 0, 0);
  var club = c.grp(root, -.18, 1.0, 0); club.rotation.z = .5;
  macuahuitl(c, club, 1.9);
  // round feather shield beside it
  var sh = c.grp(root, .48, .72, .12); sh.rotation.y = -.4;
  shieldRound(c, sh, .44, 0x2ea88a, 0xf2b33d);
  for (var i = 0; i < 10; i++) { // feather fringe
    var a = i / 10 * Math.PI * 2;
    c.shape(sh, [[0, 0], [.05, .16, .02, .30], [-.04, .16, 0, 0]],
      c.mat(i % 2 ? 0x37c88a : 0xc23b2e, { rough: .85, side: 1 }),
      Math.cos(a) * .42, Math.sin(a) * .42, -.02, 0, 0, a - Math.PI / 2);
  }
  // woven mat pedestal
  c.cyl(root, c.mat(0xc8a86a, { rough: .95 }), 0, .07, 0, .78, .09, .58);
  c.tor(root, c.mat(0x8a6a44, { rough: .95 }), 0, .12, 0, .68, Math.PI / 2, 0, 0, true);
  c.particles(root, 28, 0xa8f0d8, .05, .95, 1.9, .25);
  c.bob(club, .05, 1.7, 0); c.sway(club, 'y', .25, .8, 0);
  c.parts.weapon = club; return root;
});
reg('quetzalcoatl', function (c) {
  var s = serpent(c, { col: 0x1e8a5e, belly: 0xe8dcc0, feathers: true,
    featherCol: 0x1e9e6a, featherCol2: 0x57d88a, eyeCol: 0xf2b33d });
  // wind swirls
  for (var i = 0; i < 3; i++) {
    var sw = c.tor(s.root, c.mat(0xa8f0d8, { basic: 1, opacity: .45, additive: 1 }),
      (i - 1) * .55, .8 + i * .35, -.3, .30, .4, .3, 0, true);
    sw.castShadow = false;
    (function (r, sp) { c.anim.push(function (t) { r.rotation.z = t * sp; }); })(sw, 1.2 + i * .4);
  }
  c.particles(s.root, 34, 0xa8f0c8, .055, 1.0, 2.0, .25);
  c.parts.head = s.head; return s.root;
});
reg('kukulkan', function (c) {
  var root = c.grp(null, 0, 0, 0);
  // stepped pyramid behind
  for (var i = 0; i < 4; i++)
    c.cyl(root, c.mat(0x9a8a6e, { rough: .95, flat: 1 }), .18, .08 + i * .16, -.42,
      .88 - i * .17, .16, .88 - i * .17);
  var s = serpent(c, { col: 0x1e9e8a, belly: 0xe8dcc0, feathers: true,
    featherCol: 0x1e9e6a, featherCol2: 0x37c8a8, eyeCol: 0xf2b33d });
  s.root.position.set(-.18, .12, .22);
  root.add(s.root);
  c.particles(root, 30, 0x9fe8d8, .05, 1.0, 2.0, .25);
  c.parts.head = s.head; return root;
});

// ---- Fusions ----
reg('naga-dua-sungai', function (c) {
  var d = dragon(c, { col: 0x1e8a7a, maneCol: 0x14584e, hood: true, hoodCol: 0x2e9e62 });
  c.particles(d.root, 36, 0x9fe8c8, .055, 1.05, 2.0, .2);
  c.parts.head = d.head; return d.root;
});
reg('elang-garuda-surya', function (c) { return garudaFigure(c, { shield: true }); });
reg('qilin-bersayap', function (c) {
  var q = quadruped(c, { col: 0x57b87e, belly: 0xe8e2cc, muzzleCol: 0xd8c8a8, horn: true,
    scales: true, scaleCol: 0x7fd88a, mane: 0xf0e6da, beard: true, hooves: true,
    tailCol: 0xf0e6da, tailTip: 0xf2b33d, wings: true, wingCol: 0xf5f0e6, wingCol2: 0xd8e2ea,
    prance: true, bodyY: .92 });
  q.root.rotation.y = -.3;
  for (var i = 0; i < 5; i++)
    c.ell(q.root, c.mat(0xf0ece2, { rough: 1, flat: 1 }), -.5 + i * .26, .10 + (i % 2) * .06,
      (i % 3 - 1) * .16, .32, .14, .25);
  c.particles(q.root, 34, 0xffc8dd, .055, 1.05, 2.0, .3);
  c.parts.head = q.head; c.parts.wingL = q.wingL; c.parts.wingR = q.wingR; return q.root;
});
reg('naga-laut-timur', function (c) {
  var d = dragon(c, { col: 0x1e6ea8, maneCol: 0x14486e, tentacles: true, tentacleCol: 0x2e5e8a });
  for (var i = 0; i < 6; i++)
    c.tor(d.root, c.mat(0x2e7ab8, { rough: .45 }), -.85 + i * .34, .03, .45 - (i % 2) * .6,
      .20, Math.PI / 2, 0, 0, true);
  c.particles(d.root, 36, 0x9fd8ff, .055, 1.1, 2.0, .2);
  c.parts.head = d.head; return d.root;
});
reg('cipactli-kedalaman', function (c) {
  var r = cipactliFigure(c, { col: 0x2e6e7a, fin: true, finCol: 0x2e7ab8, waveCol: 0x1e5e8a, vortex: true });
  c.particles(r, 34, 0x9fd8ff, .055, 1.15, 1.9, .2);
  return r;
});
reg('jaguar-bertanduk', function (c) {
  var h = humanoid(c, { skin: 0x9a683e, cloth: 0xd8a83c, cloth2: 0xc9973f, skirt: true,
    bulk: 1.18, hairStyle: 'none', stance: .2, armL: [.55, -.7, -.7], armR: [.45, -1.05, -.35] });
  warriorHelmet(c, h, 'jaguar');
  [-1, 1].forEach(function (sd) { // bull horns
    c.tube(h.head, [[sd * .14, .34, -.02], [sd * .34, .48, -.04], [sd * .44, .68, -.02]], .038,
      c.mat(0xe8dcc0, { rough: .6 }));
  });
  for (var i = 0; i < 18; i++)
    c.ell(h.torso, c.mat(0x4a3220, { rough: .9 }), (c.rng() - .5) * .38, c.rng() * .55,
      .16 + c.rng() * .05, .034, .028, .016);
  shieldRound(c, h.handL, .37, 0x8a6a44, 0xf2b33d);
  macuahuitl(c, h.handR, 1.05);
  // labyrinth wall blocks behind (stone slabs, rounded via cylinders)
  [[-.75, .45, -.55], [.75, .6, -.6], [0, .3, -.75]].forEach(function (bp) {
    c.cyl(h.root, c.mat(0x8a7a62, { rough: .95, flat: 1 }), bp[0], bp[1], bp[2], .34, bp[1] * 2, .18);
  });
  c.particles(h.root, 24, 0xffd98a, .05, .95, 1.9, .2);
  c.parts.head = h.head; c.parts.armL = h.armL; c.parts.armR = h.armR; return h.root;
});

// Model builder spec per card (archetype + palette + idle), derived from the
// researched canonical form; builders above implement these specs.
var MODEL_SPECS = {};
CARDS.forEach(function (card) {
  MODEL_SPECS[card.id] = { archetype: card.model, faction: card.faction,
    rarity: card.rarity, canonicalForm: card.canonicalForm,
    mustNotChange: card.mustNotChange,
    idle: card.type === 'Spell' || card.type === 'Artefact'
      ? 'float + spin + particles' : 'breathing, head turn, wings/tail sway, particles',
    matchArt: 'same creature, pose language, colours and weapon/artefact as assets/art/' + card.id + '.jpg' };
});

var RARITY_SCALE = { Common: .78, Rare: .95, Epic: 1.18, Legendary: 1.45 };
var RARITY_COLOR = { Common: 0xb8bcc4, Rare: 0x4aa8e8, Epic: 0xb478ff, Legendary: 0xffc83c };
var FACTION_COLOR = { Hindu: 0xe07a2e, Chinese: 0xd64541, AztecMaya: 0x2ea88a, Fusion: 0xff7ad9 };

function buildModel(cardId, THREE) {
  if (!THREE && typeof globalThis !== 'undefined') THREE = globalThis.THREE;
  if (!THREE) throw new Error('buildModel(cardId, THREE): THREE is required');
  var id = String(cardId || '').toLowerCase().trim();
  var card = byId[id];
  if (!card || !BUILDERS[id]) throw new Error('myth-hca: unknown card id "' + id + '"');
  var seed = 7;
  for (var i = 0; i < id.length; i++) seed = (seed * 31 + id.charCodeAt(i)) % 2147483646;
  var c = makeCtx(THREE, seed + 11);
  var inner = BUILDERS[id](c);
  var root = new THREE.Group();
  root.name = 'model:' + id;
  root.add(inner);
  // rarity + faction aura rings at base (models.js convention)
  var aura = new THREE.Group();
  var ring = new THREE.Mesh(new THREE.TorusGeometry(1, .045, 8, 44),
    c.mat(RARITY_COLOR[card.rarity], { basic: 1, opacity: .75 }));
  ring.rotation.x = Math.PI / 2; ring.scale.set(.62, .62, .62); ring.position.y = .035;
  ring.castShadow = false;
  var ring2 = new THREE.Mesh(new THREE.TorusGeometry(1, .045, 8, 44),
    c.mat(FACTION_COLOR[card.faction], { basic: 1, opacity: .5 }));
  ring2.rotation.x = Math.PI / 2; ring2.scale.set(.5, .5, .5); ring2.position.y = .05;
  ring2.castShadow = false;
  aura.add(ring); aura.add(ring2); root.add(aura);
  c.parts.aura = aura; c.parts.inner = inner;
  c.parts.arms = [c.parts.armL, c.parts.armR].filter(Boolean);
  c.parts.wings = [c.parts.wingL, c.parts.wingR].filter(Boolean);
  c.parts.tails = c.parts.tail ? [c.parts.tail] : [];
  c.parts.body = c.parts.body || inner;
  var scale = RARITY_SCALE[card.rarity] || 1;
  if (card.faction === 'Fusion') scale *= 1.09;
  root.scale.setScalar(scale);
  var meshes = 0, triangles = 0;
  root.traverse(function (o) {
    if (o.isMesh || o.isPoints) meshes++;
    if (o.isMesh && o.geometry) {
      var g = o.geometry;
      triangles += Math.round((g.index ? g.index.count : g.attributes.position.count) / 3);
    }
  });
  var anim = c.anim;
  root.userData = {
    cardId: id, slug: id, rarity: card.rarity, faction: card.faction,
    parts: c.parts, spec: MODEL_SPECS[id],
    idle: function (t) {
      for (var k = 0; k < anim.length; k++) anim[k](t);
      ring.rotation.z = t * .8; ring2.rotation.z = -t * 1.15;
      var pulse = .62 * (1 + Math.sin(t * 2.4) * .03);
      ring.scale.set(pulse, pulse, pulse);
    },
    meta: { id: id, rarity: card.rarity, faction: card.faction, scale: scale,
      height: 2.0 * scale, meshes: meshes, drawCalls: meshes, triangles: triangles },
    stats: { meshes: meshes, triangles: triangles }
  };
  return root;
}
function animateModel(root, t, attackT, mode) {
  if (!root || !root.userData) return;
  if (root.userData.idle) root.userData.idle(t);
  var inner = root.userData.parts && root.userData.parts.inner;
  if (inner && mode === 'attack' && attackT != null) {
    var k = Math.sin(Math.min(1, Math.max(0, attackT)) * Math.PI);
    inner.position.z = k * .38; inner.rotation.x = k * .16;
  } else if (inner) { inner.position.z = 0; inner.rotation.x = 0; }
}

return {
  CARDS: CARDS, byId: byId, bySlug: byId, FACTIONS: FACTIONS,
  HERO_POWERS: { Hindu: FACTIONS.Hindu.hero, Chinese: FACTIONS.Chinese.hero,
    AztecMaya: FACTIONS.AztecMaya.hero },
  VOICES: VOICES, ARENAS: ARENAS, FUSIONS: FUSIONS,
  MODEL_SPECS: MODEL_SPECS, MODEL_IDS: CARDS.map(function (c) { return c.id; }),
  RARITY_SCALE: RARITY_SCALE, RARITY_COLOR: RARITY_COLOR, FACTION_COLOR: FACTION_COLOR,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  inBand: inBand, emergenceFor: emergenceFor, validate: validate,
  buildModel: buildModel, animateModel: animateModel
};
});
