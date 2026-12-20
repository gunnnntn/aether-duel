// Aether Duel — expansion: Celtic, Mesopotamian, Slavic, Polynesian.
// 32 faction cards (8 per mythology: Common 2 / Rare 2 / Epic 2 /
// Legendary 2, each set includes a Spell and/or Artefact) + 8 cross-
// mythology Fusion cards (2 per mythology). Same schema as cards.js;
// coordinator wires this module in (it does not modify data.js/cards.js).
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio inside 0.90-1.10 (validateExpansion() recomputes).
// Retuned 2026-12-21 vs power creep (docs/mythology-balance-plan.md S9):
// set mean 0.993 -> 0.958 (non-fusion 0.994 -> 0.964, Greek 0.961);
// legendaries -1 HP, fusions into 0.90-0.95, epic/rare effect trims;
// commons untouched (already below Greek common mean).
// Retune 2026-12-21 (AI sim): Celtic buffed (cernunnos/morrigan cost 6,
// kuali cost 3, kabut-avalon cost 2, banshee 3/4, kelpie 2/4, druid heal 3),
// Mesopotamian buffed (tablet cost 3, +1 stat enkidu/pazuzu/gilgamesh),
// Polynesian/Slavic trimmed (mere/bulu cost 5, letusan cost 6) to offset
// ally-deck spillover. Hero powers unchanged.
//
// RESEARCH RULE (Gun): every figure was researched before finalising art
// and model. RESEARCH[id] records canonical form, head/body/limbs,
// clothing, weapons, symbols, colours, variants, respectful limits and
// what must not change. Art panels and buildModel() follow that sheet;
// full citations and QA notes in docs/myth-celtic-meso-slavic-poly.md.
// Fusion cards are invented cross-mythology combinations, labelled as such.
//
// Models: buildModel(id, THREE) -> THREE.Group, base y=0, faces +Z,
// userData {idle(t), parts, meta} matching models.js convention.
// No BoxGeometry anywhere; shaped lathe/ellipsoid/tube/segment forms only.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_CMSP = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = ['Celtic', 'Mesopotamian', 'Slavic', 'Polynesian'];
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
var RAW = [
  // ---- Celtic (8) ----
  ['kelpie','Kelpie','Kuda Air Gelap','Celtic','Common','Unit',2,2,4,0.0,
    'Arus gelap: pindah jalur sekali','moveOnce',['move'],'kelpie-horse',0.45,
    'Ia menawarkan tumpangan. Danau yang menentukan tujuannya.'],
  ['druid-penjaga','Druid Penjaga','Penjaga Hutan Ek','Celtic','Common','Unit',2,1,4,0.6,
    'Sembuhkan kristal 3','healCrystal',['heal'],'druid-elder',0.32,
    'Hutan tidak butuh dinding. Hutan butuh penjaga yang ingat.'],
  ['banshee','Banshee','Ratapan Kematian','Celtic','Rare','Unit',3,3,4,1.3,
    'Ratapan: musuh segaris -1 ATK','sirenAura',['buff'],'banshee-wail',0.38,
    'Tangisnya bukan ancaman. Tangisnya pengumuman.'],
  ['kabut-avalon','Kabut Avalon','Pulau Apel Berkabut','Celtic','Rare','Spell',2,0,0,5.0,
    'Musuh segaris -2 ATK 1 ronde','spellFog',['buff'],'spell-mist-isle',0.45,
    'Di dalam kabut ini, arah pulang ikut hilang.'],
  ['cu-chulainn','Cú Chulainn','Anjing Culann','Celtic','Epic','Unit',5,5,5,2.2,
    'Gáe Bolg: serangan ganda sekali','doubleOnce',['double'],'cu-spearman',0.32,
    'Umur pendek, nama panjang. Ia sudah memilih.'],
  ['kuali-dagda','Kuali Dagda','Kuali Kelimpahan','Celtic','Epic','Artefact',3,0,0,7.0,
    'Unitmu sembuh 1 tiap giliran','artCauldron',['heal','buff'],'artefact-cauldron',0.55,
    'Tidak ada yang pulang lapar dari kuali ini.'],
  ['cernunnos','Cernunnos','Yang Bertanduk Rusa','Celtic','Legendary','Unit',6,5,6,3.8,
    'Akar hutan: kunci 2 unit musuh','root2',['root'],'cernunnos-seated',0.35,
    'Hutan mengenalnya. Hutan menurutinya.'],
  ['morrigan','Morrigan','Ratu Gagak Perang','Celtic','Legendary','Unit',6,5,5,4.6,
    'Ramalan perang: bekukan satu jalur','freezeLane',['freeze'],'morrigan-crow',0.32,
    'Gagak sudah memilih medan ini sebelum perang dimulai.'],

  // ---- Mesopotamian (8) ----
  ['manusia-kalajengking','Manusia Kalajengking','Penjaga Gunung Mashu','Mesopotamian','Common','Unit',2,3,2,0.4,
    'Lacak: serang unit terlemah','huntWeak',['hunt'],'scorpion-man',0.40,
    'Matahari lewat gerbangnya. Yang lain harus minta izin.'],
  ['lamassu-muda','Lamassu Muda','Penjaga Gerbang Istana','Mesopotamian','Common','Unit',2,1,5,0.1,
    'Sayap batu: -1 damage pertama','shield',['shield'],'lamassu-bull',0.38,
    'Masih muda, tapi gerbang ini sudah miliknya.'],
  ['enkidu','Enkidu','Manusia Liar dari Tanah Liat','Mesopotamian','Rare','Unit',4,4,5,1.0,
    'Amuk liar: +1 ATK saat terluka','enrage',['enrage','buff'],'enkidu-wild',0.30,
    'Ia lahir dari tanah liat dan dibesarkan hutan cedar.'],
  ['banjir-utnapishtim','Banjir Utnapishtim','Air Bah Kuno','Mesopotamian','Rare','Spell',4,0,0,8.2,
    '2 damage + dorong mundur','spellWave',['pull'],'spell-flood',0.42,
    'Dunia pernah dimulai ulang oleh air.'],
  ['pazuzu','Pazuzu','Roh Angin Barat','Mesopotamian','Epic','Unit',5,5,5,2.4,
    'Angin barat: musuh segaris -1 ATK','sirenAura',['buff','flying'],'pazuzu-wind',0.35,
    'Angin buruk diusir oleh angin yang lebih buruk.'],
  ['tablet-takdir','Tablet Takdir','Lempeng Penentu Nasib','Mesopotamian','Epic','Artefact',3,0,0,7.2,
    'Unitmu +1 HP','artTablet',['buff'],'artefact-tablet',0.48,
    'Siapa memegangnya, memegang arah dunia.'],
  ['gilgamesh','Gilgamesh','Raja Uruk','Mesopotamian','Legendary','Unit',8,6,7,5.2,
    'Kekuatan raja: serang 2 target','multi2',['multi-attack','crystal-damage'],'gilgamesh-king',0.32,
    'Dua pertiga dewa, sepertiga manusia, seluruhnya legenda.'],
  ['ishtar','Ishtar','Bintang Fajar','Mesopotamian','Legendary','Unit',7,5,5,5.5,
    'Panah bintang: 3 damage ke satu jalur','zeusLane',['poison'],'ishtar-star',0.35,
    'Cinta dan perang memakai busur yang sama.'],

  // ---- Slavic (8) ----
  ['domovoi','Domovoi','Penjaga Perapian','Slavic','Common','Unit',1,1,2,0.2,
    'Sembuhkan kristal 1','healCrystal',['heal'],'domovoi-hearth',0.42,
    'Rumah yang dihormati akan dijaga. Yang dilupakan, diganggu.'],
  ['rusalka','Rusalka','Gadis Sungai','Slavic','Common','Unit',2,2,3,0.6,
    '+1 ATK di jalur Es','esBonus',['buff'],'rusalka-river',0.35,
    'Sungai menyimpan namanya, dan ia menyimpan sungai itu.'],
  ['leshy','Leshy','Tuan Hutan Pinus','Slavic','Rare','Unit',3,3,4,0.5,
    'Jalan hutan: pindah jalur sekali','moveOnce',['move'],'leshy-forest',0.32,
    'Kalau jalan pulang berubah, itu bukan salahmu.'],
  ['badai-musim-dingin','Badai Musim Dingin','Pusaran Salju','Slavic','Rare','Spell',3,0,0,6.6,
    'Bekukan 1 unit musuh','freeze1',['freeze'],'spell-winter',0.45,
    'Musim dingin tidak mengetuk pintu.'],
  ['baba-yaga','Baba Yaga','Nenek Hutan Birch','Slavic','Epic','Unit',5,4,4,3.0,
    'Mortir terbang: bangkitkan unit murah','reviveCheap',['revive','flying'],'baba-yaga-mortar',0.35,
    'Ia bisa menolongmu. Ia juga bisa tidak. Tergantung sopanmu.'],
  ['bulu-burung-api','Bulu Burung Api','Cahaya Zhar-Ptitsa','Slavic','Epic','Artefact',5,0,0,10.2,
    'Unitmu bangkit lemah sekali','artFirebird',['revive'],'artefact-feather',0.50,
    'Satu bulu cukup menerangi ruangan, dan memulai pencarian.'],
  ['perun','Perun','Petir di Pohon Ek','Slavic','Legendary','Unit',8,6,6,5.2,
    'Petir: 3 damage ke satu jalur','zeusLane',['poison'],'perun-thunder',0.35,
    'Kapaknya jatuh, hujan pun turun.'],
  ['veles','Veles','Ular Dunia Bawah','Slavic','Legendary','Unit',7,4,5,5.8,
    'Pusaran akar: tarik musuh ke jalurnya','pull',['pull'],'veles-serpent',0.40,
    'Di bawah akar pohon dunia, ia menunggu gilirannya.'],

  // ---- Polynesian (8) — living traditions, dignified generic forms,
  // no sacred symbols, no tā moko / tattoo patterns, no iwi-specific design.
  ['penjaga-arus','Penjaga Arus','Penjaga Roh Samudra','Polynesian','Common','Unit',2,2,3,0.6,
    'Perisai ombak: -1 damage pertama','shield',['shield'],'ocean-guardian',0.38,
    'Arus yang dijaga akan mengantar pulang.'],
  ['navigator-bintang','Navigator Bintang','Pembaca Langit','Polynesian','Common','Unit',2,1,4,0.6,
    'Saat dimainkan: tarik 1 kartu','drawOnPlay',['draw'],'star-navigator',0.38,
    'Ia tidak membawa peta. Langit adalah petanya.'],
  ['taniwha','Taniwha','Penjaga Sungai','Polynesian','Rare','Unit',4,3,5,1.6,
    'Arus penjaga: tarik musuh ke jalurnya','pull',['pull'],'taniwha-serpent',0.40,
    'Sungai ini ada yang menjaga. Hormati, maka kau aman.'],
  ['mere-pounamu','Mere Pounamu','Batu Hijau Pusaka','Polynesian','Rare','Artefact',4,0,0,8.4,
    'Unitmu +1 ATK','artMere',['buff'],'artefact-mere',0.50,
    'Batu hijau yang diwariskan, bukan sekadar senjata.'],
  ['letusan-vulkanik','Letusan Vulkanik','Lava Bertemu Laut','Polynesian','Epic','Spell',6,0,0,12.3,
    '2 damage ke semua jalur','poseidonWave',[],'spell-eruption',0.45,
    'Tanah baru lahir dari api dan air.'],
  ['tangaroa','Tangaroa','Atua Samudra','Polynesian','Epic','Unit',6,4,5,3.9,
    'Arus dalam: kunci 2 unit musuh','root2',['root'],'tangaroa-ocean',0.38,
    'Ikan-ikan adalah keturunannya. Laut adalah rumahnya.'],
  ['maui','Māui','Pengail Pulau','Polynesian','Legendary','Unit',6,5,4,4.2,
    'Kail tulang: serangan ganda sekali','doubleOnce',['double','pull'],'maui-hook',0.35,
    'Ia mengail pulau dari dasar laut dan mengikat matahari.'],
  ['pele','Pele','Api Kīlauea','Polynesian','Legendary','Unit',7,5,4,5.6,
    'Lava: 3 damage ke satu jalur','zeusLane',['poison'],'pele-volcano',0.38,
    'Ia menciptakan tanah dengan api. Hormati tanahnya.'],

  // ---- Fusion (8, invented cross-mythology combinations) ----
  ['rusa-badai','Rusa Badai','Fusion Celtic × Olympus','Fusion','Epic','Fusion',5,4,5,2.3,
    'Terbang + petir 1','griffin',['flying'],'storm-stag',0.40,
    'Tanduknya menyimpan badai.'],
  ['ratu-gagak-eclipse','Ratu Gagak Eclipse','Fusion Celtic × Dunia Bawah','Fusion','Legendary','Fusion',7,5,6,4.7,
    'Gerhana gagak: bekukan satu jalur','freezeLane',['freeze','flying'],'eclipse-crow-queen',0.45,
    'Matahari padam, gagak yang berkuasa.'],
  ['singa-bersayap-aether','Singa Bersayap Aether','Fusion Mesopotamia × Olympus','Fusion','Epic','Fusion',6,5,5,3.2,
    'Perisai gerbang: -1 damage pertama, terbang','shield',['shield','flying'],'winged-lion',0.40,
    'Gerbang langit kini punya penjaga.'],
  ['raja-sungai-bintang','Raja Sungai Bintang','Fusion Mesopotamia × Laut','Fusion','Legendary','Fusion',8,6,7,4.8,
    'Arus bintang: serang 2 target','multi2',['multi-attack'],'river-star-king',0.40,
    'Sungai di bumi, sungai di langit, satu raja.'],
  ['beruang-badai','Beruang Badai','Fusion Slavic × Olympus','Fusion','Epic','Fusion',6,5,6,2.6,
    'Amuk badai: +1 ATK saat terluka','enrage',['enrage','buff'],'storm-bear',0.40,
    'Petir membangunkan beruang yang salah.'],
  ['phoenix-burung-api','Phoenix Burung Api','Fusion Slavic × Olympus','Fusion','Legendary','Fusion',7,5,5,5.5,
    'Bangkit sekali dengan 3 HP','revive3',['revive','flying'],'firebird-phoenix',0.42,
    'Dua api, satu kebangkitan.'],
  ['taniwha-kraken','Taniwha Kraken','Fusion Polinesia × Laut','Fusion','Legendary','Fusion',8,5,7,5.8,
    'Tentakel penjaga: kunci 2 unit musuh','root2',['root'],'taniwha-kraken',0.40,
    'Penjaga sungai bertemu raja kedalaman.'],
  ['pelayar-lava','Pelayar Lava','Fusion Polinesia × Olympus','Fusion','Epic','Fusion',5,4,5,2.3,
    'Terbang di atas ombak api: lewati unit darat','flying',['flying'],'lava-voyager',0.42,
    'Kano kecil, ombak menyala, nyali besar.']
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

// Fusion recipes: one ingredient from the home mythology + one existing
// Greek/fusion card (cross-mythology by construction). Engine fallback as
// in cards.js: combined cost >= minCombinedCost, +1 energy.
var FUSIONS = [
  { id: 'rusa-badai', home: 'Celtic', recipe: ['kelpie', 'pegasus'], minCombinedCost: 4, energyCost: 1 },
  { id: 'ratu-gagak-eclipse', home: 'Celtic', recipe: ['morrigan', 'hades'], minCombinedCost: 7, energyCost: 1 },
  { id: 'singa-bersayap-aether', home: 'Mesopotamian', recipe: ['lamassu-muda', 'griffin-badai'], minCombinedCost: 5, energyCost: 1 },
  { id: 'raja-sungai-bintang', home: 'Mesopotamian', recipe: ['gilgamesh', 'poseidon'], minCombinedCost: 8, energyCost: 1 },
  { id: 'beruang-badai', home: 'Slavic', recipe: ['veles', 'zeus'], minCombinedCost: 7, energyCost: 1 },
  { id: 'phoenix-burung-api', home: 'Slavic', recipe: ['baba-yaga', 'phoenix'], minCombinedCost: 6, energyCost: 1 },
  { id: 'taniwha-kraken', home: 'Polynesian', recipe: ['taniwha', 'kraken'], minCombinedCost: 7, energyCost: 1 },
  { id: 'pelayar-lava', home: 'Polynesian', recipe: ['navigator-bintang', 'phoenix'], minCombinedCost: 4, energyCost: 1 }
].map(function (f) { f.card = byId[f.id]; return f; });

// Hero powers (cost 2, benchmarked against Zeus 3 dmg / Poseidon wave+heal
// / Hades token in data.js: comparable swing, no strictly-better effect).
var HERO_POWERS = {
  Celtic: { name: 'Kabut Morrigan', cost: 2, god: 'Morrigan', color: '#4d8f5a',
    desc: 'Musuh di satu jalur -1 ATK selama 1 ronde. Jika jalur kosong: tarik 1 kartu.' },
  Mesopotamian: { name: 'Tablet Takdir', cost: 2, god: 'Ishtar', color: '#c9973f',
    desc: 'Tarik 1 kartu dan sembuhkan kristalmu terlemah 1.' },
  Slavic: { name: 'Kapak Perun', cost: 2, god: 'Perun', color: '#7fa8c9',
    desc: '2 damage ke satu unit musuh; jika selamat, unit itu membeku 1 ronde.' },
  Polynesian: { name: 'Arus Tangaroa', cost: 2, god: 'Tangaroa', color: '#2e9db4',
    desc: 'Geser satu unit musuh ke jalur sebelahnya, atau sembuhkan kristalmu terlemah 3.' }
};

// Voice profiles, audio.js VOICES-compatible {f:Hz, t:waveform} + character.
var VOICES = {
  Celtic: { f: 147, t: 'triangle', character: 'warm low chant, mist-soft' },
  cernunnos: { f: 98, t: 'sine', character: 'deep forest calm' },
  morrigan: { f: 196, t: 'sawtooth', character: 'crow-edged alto, prophetic' },
  banshee: { f: 392, t: 'sine', character: 'wailing soprano glissando' },
  'cu-chulainn': { f: 175, t: 'square', character: 'young fierce tenor' },
  Mesopotamian: { f: 131, t: 'triangle', character: 'bronze-resonant, measured' },
  gilgamesh: { f: 110, t: 'sawtooth', character: 'kingly baritone' },
  ishtar: { f: 233, t: 'triangle', character: 'bright star alto, commanding' },
  pazuzu: { f: 87, t: 'sawtooth', character: 'wind-growl bass' },
  enkidu: { f: 123, t: 'square', character: 'wild rough baritone' },
  Slavic: { f: 139, t: 'triangle', character: 'hearth-warm, pine-dark' },
  perun: { f: 104, t: 'sawtooth', character: 'thunder baritone' },
  veles: { f: 82, t: 'sine', character: 'under-root whisper bass' },
  'baba-yaga': { f: 262, t: 'square', character: 'cackling elder alto' },
  domovoi: { f: 165, t: 'triangle', character: 'small gruff hearth voice' },
  Polynesian: { f: 155, t: 'sine', character: 'open ocean warmth, unhurried' },
  maui: { f: 185, t: 'triangle', character: 'cheerful young tenor' },
  pele: { f: 208, t: 'triangle', character: 'dignified warm alto, volcanic weight' },
  tangaroa: { f: 92, t: 'sine', character: 'deep tide bass' },
  taniwha: { f: 73, t: 'sine', character: 'river-deep rumble' }
};

// Arena theme specs in arenas.js palette format. Pillars integrated: same
// rim coordinates/footprint rules as arenas.js (lanes x -4.9/0/+4.9, three
// mirrored pillar pairs + brazier pair on two-step plinths sunk into the
// floor, never in a lane or before a crystal); only capital/motif/material
// change per mythology so readability and lane colours never change.
var ARENAS = {
  celtic: { id: 'celtic', name: 'Lingkaran Batu Berkabut', unlock: 'Menang melawan kubu Celtic',
    sky: { low: [0.16,0.24,0.20], mid: [0.42,0.55,0.48], top: [0.85,0.88,0.72], sunDir: [-0.5,0.3,-0.8], sunCol: [0.9,0.95,0.8] },
    fog: { color: 0x33473c, near: 36, far: 118 }, hemi: [0xd8e8d0, 0x1c2c22, 1.0],
    sun: [0xe8f0c8, 2.6, -22, 20, -26], fill: [0x9fc8a8, 0.5],
    stone: { h: 130, s: 10, l: 36 }, marble: '#33473c', rock: { h: 120, s: 14, l: 26 },
    trim: 0x9a7a3f, trimEmissive: 0x2e2005, rune: '170,255,190',
    heart: 0x6fe8a8, heartEmissive: 0x1fa85e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xd8e8dc, cloudOpacity: 0.6, ambient: 'wisps', pillarH: 1.05,
    pillars: 'rough standing-stone monoliths with carved spiral (abstract, no ogham text), mossy plinths, oak-leaf capital band, mist braziers' },
  mesopotamian: { id: 'mesopotamian', name: 'Gerbang Ziggurat Lapis', unlock: 'Menang melawan kubu Mesopotamia',
    sky: { low: [0.30,0.22,0.34], mid: [0.85,0.55,0.32], top: [1.0,0.80,0.52], sunDir: [-0.55,0.25,-0.8], sunCol: [1.0,0.72,0.4] },
    fog: { color: 0x6a4a3a, near: 44, far: 130 }, hemi: [0xffe0b8, 0x3a2a3e, 1.05],
    sun: [0xffc078, 3.0, -26, 16, -28], fill: [0x8aa8d8, 0.5],
    stone: { h: 32, s: 22, l: 44 }, marble: '#4a3a52', rock: { h: 28, s: 20, l: 32 },
    trim: 0x2e5aa8, trimEmissive: 0x0a1e4a, rune: '255,210,130',
    heart: 0xffd98a, heartEmissive: 0xd99a2e, flame: 0xff8a2e, flameLight: 0xff9a3c,
    clouds: 0xf0d0b0, cloudOpacity: 0.45, ambient: 'embers', pillarH: 1.12, lintel: true,
    pillars: 'glazed lapis-brick pillars with stepped ziggurat capital, abstract wedge-impression band (no readable cuneiform), lamassu-relief plinths' },
  slavic: { id: 'slavic', name: 'Hutan Pinus Bersalju', unlock: 'Menang melawan kubu Slavic',
    sky: { low: [0.10,0.16,0.26], mid: [0.38,0.50,0.66], top: [0.88,0.92,1.0], sunDir: [0.4,0.35,-0.8], sunCol: [0.9,0.95,1.0] },
    fog: { color: 0x3a4a5e, near: 38, far: 120 }, hemi: [0xdceaf8, 0x22303e, 0.95],
    sun: [0xeaf2ff, 2.4, 20, 22, -26], fill: [0xa8c4e0, 0.55],
    stone: { h: 210, s: 10, l: 38 }, marble: '#2c3a46', rock: { h: 200, s: 12, l: 28 },
    trim: 0xb84a3a, trimEmissive: 0x3a0e08, rune: '190,225,255',
    heart: 0x9fd8ff, heartEmissive: 0x2e8fd8, flame: 0xff7a2e, flameLight: 0xff8a3c,
    clouds: 0xe8f0f8, cloudOpacity: 0.55, ambient: 'wisps', pillarH: 1.0,
    pillars: 'carved pine-log pillars with snow caps, oak-and-axe capital motif, izba-style notched plinths, hearth braziers' },
  polynesian: { id: 'polynesian', name: 'Laguna Vulkanik', unlock: 'Menang melawan kubu Polinesia',
    sky: { low: [0.06,0.30,0.42], mid: [0.30,0.70,0.78], top: [1.0,0.82,0.58], sunDir: [-0.5,0.3,-0.8], sunCol: [1.0,0.8,0.55] },
    fog: { color: 0x1e5a6e, near: 42, far: 128 }, hemi: [0xc8f0e8, 0x14303e, 1.05],
    sun: [0xffe8b8, 2.9, -24, 20, -26], fill: [0x7fd4c8, 0.55],
    stone: { h: 190, s: 14, l: 34 }, marble: '#1e3e46', rock: { h: 16, s: 12, l: 22 },
    trim: 0x2e9d6e, trimEmissive: 0x083a22, rune: '150,255,220',
    heart: 0xff8a5e, heartEmissive: 0xd84a1e, flame: 0xff6a1e, flameLight: 0xff7a2e,
    clouds: 0xffffff, cloudOpacity: 0.5, ambient: 'bubbles', pillarH: 0.96,
    pillars: 'plain basalt pillars with woven-pattern-free smooth bands (no sacred carving copied), coral-sand plinths, voyaging-canoe prow capital silhouette, lava braziers' }
};

// ---- Research sheet (Gun's rule). form/head/body/limbs/clothing/weapons/
// symbols/colours/variants/limits/mustNotChange per character. Sources are
// cited fully in docs/myth-celtic-meso-slavic-poly.md.
var RESEARCH = {
 kelpie:{form:'Scottish water horse (each-uisce Irish cousin) that drowns riders',head:'horse head, wet kelp-like mane',body:'dark horse body emerging from loch water',limbs:'four horse legs, partly submerged',clothing:'none',weapons:'none; lure is its beauty',symbols:'misty loch, reeds',colours:'near-black green-brown, grey mist',variants:'sometimes human form; not used',limits:'folklore creature, no sacred limit',mustNotChange:'must read as horse in water, never unicorn/pegasus'},
 'druid-penjaga':{form:'Celtic priestly learned class; elder guardian invented as generic',head:'elder bearded human, hooded',body:'robed human',limbs:'human arms holding oak staff',clothing:'long hooded robe (green here; white is a classical variant)',weapons:'oak staff, not a weapon',symbols:'oak, standing stones',colours:'deep green, bark brown',variants:'white robe in Roman accounts',limits:'modern Druidry is a living religion; keep generic, no ritual depiction',mustNotChange:'elder + robe + oak staff'},
 banshee:{form:'bean sidhe, woman of the mound, death-omen wailer',head:'pale woman, long flowing hair',body:'shrouded female figure',limbs:'raised human hands',clothing:'grey shawl/robe',weapons:'voice (keening)',symbols:'full moon, mist',colours:'grey, pale white, night blue',variants:'young woman or old crone; washing bloody clothes (Badb)',limits:'funerary omen; sorrowful not horror-gore',mustNotChange:'wailing pose, shroud, pallor'},
 'kabut-avalon':{form:'Avalon, isle of apples in Arthurian tradition',head:'none (place spell)',body:'misty lake island',limbs:'none',clothing:'none',weapons:'none',symbols:'apple trees, standing stones, mist',colours:'mist grey-green',variants:'Ynys Afallach; otherworld island',limits:'no people, no Arthur depiction needed',mustNotChange:'empty misty island, apple trees'},
 'cu-chulainn':{form:'Ulster hero, son of Lugh, small beautiful beardless youth of 17',head:'young beardless; hair dark roots, red middle, gold tips in texts',body:'slim young warrior (warp-spasm riastrad is battle distortion, not base form)',limbs:'human; texts give seven fingers/toes/pupils (not modelled literally)',clothing:'red cloak, tunic, light armour (artistic)',weapons:'Gae Bolg barbed spear from Scathach, round shield',symbols:'hound of Culann',colours:'red cloak, bronze, green',variants:'riastrad monster form exists; base card uses calm form',limits:'hero not god; no gore barbs shown',mustNotChange:'young, beardless, spear + shield, red cloak'},
 'kuali-dagda':{form:'Dagda cauldron of plenty, inexhaustible food',head:'none (artefact)',body:'large ornate bronze cauldron on legs',limbs:'three short legs, ring handles',clothing:'none',weapons:'none; Dagda also has club/harp, not shown',symbols:'golden steam, knotwork band (decorative)',colours:'bronze, gold, forest green',variants:'Undry, cauldron of the Dagda',limits:'artefact only, no ritual scene',mustNotChange:'bronze cauldron, steam, abundance glow'},
 cernunnos:{form:'Gaulish antlered god; Gundestrup Cauldron plate A + Pillar of the Boatmen name',head:'HUMAN beardless male head with stag antlers (never deer head)',body:'seated cross-legged human',limbs:'right hand holds torc, left grips ram-horned serpent',clothing:'simple tunic/robe, torc at neck',weapons:'none',symbols:'antlers, torc, ram-horned serpent, stag beside him',colours:'forest green, bronze',variants:'animal legs/hooves in some art; modern horned-god reading is modern',limits:'no Wiccan ritual framing',mustNotChange:'human head + antlers, cross-legged, torc, serpent, stag'},
 morrigan:{form:'Irish war/fate goddess, often trio (Badb, Macha, Nemain), shapeshifts to crow/raven',head:'dark-haired queen; crow form is canonical shapeshift',body:'cloaked female figure, NO wings on woman',limbs:'human arms, spear in hand',clothing:'deep green/black cloak',weapons:'spear',symbols:'crow on shoulder, circling crows, standing stones',colours:'black, deep green',variants:'eel/wolf/heifer forms vs Cu Chulainn; old crone',limits:'sovereignty/fate, not pin-up fantasy',mustNotChange:'crow present, no winged-woman form'},
 'manusia-kalajengking':{form:'Scorpion-men guard Mount Mashu in Epic of Gilgamesh Tablet IX',head:'human head',body:'human torso merging to scorpion body',limbs:'human arms, scorpion legs and claws, raised segmented tail with sting',clothing:'arm bands',weapons:'sting and claws',symbols:'desert gate, dawn',colours:'terracotta, sand',variants:'girtablullu in Tiamat army; wife also guards',limits:'guardian, not horror monster',mustNotChange:'human head/torso + scorpion lower body and tail'},
 'lamassu-muda':{form:'Assyrian palace gate guardian, winged bull/lion with bearded human head',head:'human head, curled beard, horned cap',body:'bull body',limbs:'four legs in art (colossi often five: standing front, striding side)',clothing:'none; feathered wings folded',weapons:'none',symbols:'brick palace wall, gate',colours:'sand stone, lapis accents',variants:'lion body; five-legged colossus',limits:'young/small reading is game invention, labelled Muda',mustNotChange:'human head + bull body + wings'},
 enkidu:{form:'Wild man made from clay by Aruru, raised with animals, friend of Gilgamesh',head:'long unkempt hair, beard',body:'powerful hairy human torso',limbs:'human arms/legs',clothing:'animal skins',weapons:'none (strength)',symbols:'cedar forest',colours:'earth brown, cedar green',variants:'civilised by Shamhat later; card uses wild form',limits:'none',mustNotChange:'wild hair, skins, cedar setting'},
 'banjir-utnapishtim':{form:'Flood survivor Utnapishtim, Epic of Gilgamesh Tablet XI',head:'none (spell)',body:'towering wave, wooden boat, ziggurat',limbs:'none',clothing:'none',weapons:'none',symbols:'boat, stepped ziggurat, storm',colours:'deep blue, sand',variants:'Atrahasis/Ziusudra versions',limits:'no Noah conflation in text',mustNotChange:'wave + boat + ziggurat'},
 pazuzu:{form:'Wind demon, protector against Lamashtu; bronze amulets (British Museum 1899,0418.5)',head:'leonine snout, open toothed mouth, goat horns from brows',body:'HUMAN torso',limbs:'lion forepaws, vulture talon feet, four feathered wings, snake/rattlesnake tail',clothing:'none',weapons:'wind',symbols:'desert wind swirls',colours:'bronze, sand',variants:'head-only amulets common',limits:'protective figure, not generic devil; no horns-and-pitchfork',mustNotChange:'four wings, human torso, lion head/paws, talon feet, snake tail'},
 'tablet-takdir':{form:'Tablet of Destinies, held by Kingu in Enuma Elish, stolen by Anzu',head:'none (artefact)',body:'clay tablet, rounded top',limbs:'none',clothing:'none',weapons:'none',symbols:'abstract wedge impressions only, gold glow',colours:'clay tan, gold, dark temple',variants:'worn on chest',limits:'no readable fake cuneiform text',mustNotChange:'clay tablet, abstract wedges, no letters'},
 gilgamesh:{form:'King of Uruk, two-thirds god, Epic of Gilgamesh',head:'bearded king, curled hair/beard in relief tradition',body:'mighty human',limbs:'human arms, axe in hand',clothing:'royal robe, crown/diadem (artistic)',weapons:'axe',symbols:'lion beside him, cedar',colours:'gold, lapis, cedar green',variants:'holding lion in reliefs',limits:'hero-king, not god portrait',mustNotChange:'beard, axe, lion'},
 ishtar:{form:'Inanna/Ishtar, love and war, Venus; Akkadian seals',head:'goddess, horned helmet in seals (veil/diadem variant in art)',body:'female figure in lapis dress',limbs:'human arms with bow, quiver at back',clothing:'lapis blue dress',weapons:'bow and arrows, weapons on back in seals',symbols:'eight-pointed star, lion',colours:'lapis, gold',variants:'standing on lion, foot on lion with leash',limits:'dignified, no sexualised depiction',mustNotChange:'eight-pointed star, lion, bow'},
 domovoi:{form:'East Slavic house spirit behind the stove',head:'small old bearded man',body:'small human in belted shirt',limbs:'human arms/legs, seated',clothing:'plain belted shirt',weapons:'none',symbols:'stove/hearth, cat',colours:'hearth brown, ember orange',variants:'takes family elder form',limits:'household guardian, kind if respected',mustNotChange:'small, beard, stove, cat'},
 rusalka:{form:'Water/field/wood spirit, drowned or unbaptised girl in folklore',head:'young woman, long green-tinged hair',body:'female figure in water',limbs:'human arms',clothing:'modest long white dress',weapons:'song/lure',symbols:'reeds, water lilies, moon',colours:'white, reed green, night blue',variants:'South Slavic vila is distinct; do not merge',limits:'modest dress, sorrowful not sexualised',mustNotChange:'white dress, reeds, water'},
 leshy:{form:'Forest master, tall green-bearded, changes size',head:'bearded man, branch antlers (artistic variant)',body:'tall bark-cloaked humanoid',limbs:'long human arms',clothing:'bark/moss cloak',weapons:'none; leads travellers astray',symbols:'pine forest',colours:'pine green, moss, bark',variants:'size from grass-low to tree-tall',limits:'none',mustNotChange:'green beard, forest cloak, pines'},
 'badai-musim-dingin':{form:'Winter storm (invented spell, Slavic winter setting)',head:'none',body:'snow vortex over pines and izba cabin',limbs:'none',clothing:'none',weapons:'none',symbols:'spiral snow, cabin',colours:'snow white, pine, slate',variants:'Morozko is a personification; not depicted',limits:'labelled spell, no deity claim',mustNotChange:'snow vortex, pines, cabin'},
 'baba-yaga':{form:'Folklore elder of the forest, tests/helps heroes',head:'old woman, grey hair in bun',body:'elder female in mortar',limbs:'arms holding pestle, legs inside mortar',clothing:'shawl and dress',weapons:'pestle (sweeps tracks)',symbols:'mortar flight, hut on chicken legs',colours:'forest green, bark, night blue',variants:'iron teeth in some tales; donor or villain',limits:'wise elder, not horror hag caricature',mustNotChange:'mortar + pestle + chicken-leg hut'},
 'bulu-burung-api':{form:'Zhar-Ptitsa firebird feather, glowing like coal, starts quest',head:'none (artefact)',body:'single glowing feather on branch',limbs:'none',clothing:'none',weapons:'none',symbols:'ember sparks, night forest',colours:'gold-red glow, dark pine',variants:'whole firebird is fusion card',limits:'artefact only',mustNotChange:'one glowing feather'},
 perun:{form:'East Slavic thunder god, Kyiv idol: silver head, golden moustache (Primary Chronicle)',head:'bearded thunder god (grey/silver hair)',body:'mighty human',limbs:'raised arm with axe',clothing:'plain tunic, belt',weapons:'sacred axe, lightning',symbols:'oak tree, bull association',colours:'oak green, storm grey, lightning white',variants:'club/stones as weapons in some regions',limits:'reconstructed myth labelled as such in docs',mustNotChange:'axe raised, oak, lightning'},
 veles:{form:'God of cattle, underworld, magic; serpent at world-tree roots in reconstructed myth',head:'serpent/dragon head with cattle horns (cattle link, artistic)',body:'great serpentine body in river',limbs:'none/fins',clothing:'none',weapons:'none',symbols:'dark river, reeds, roots',colours:'dark green, slate',variants:'bear, old man, merchant shapeshifts',limits:'Perun-Veles battle is scholarly reconstruction, note in docs',mustNotChange:'serpent in water below, opposed to Perun above'},
 'penjaga-arus':{form:'Generic ocean guardian spirit (invented, task example Moana spirit guardian)',head:'calm human, hooded plain cloak',body:'robed figure standing in waves',limbs:'human arm holding smooth staff',clothing:'plain woven cloak, no patterns',weapons:'staff',symbols:'dawn waves',colours:'sand, teal',variants:'none claimed',limits:'invented generic; no sacred design, no named atua',mustNotChange:'plain cloak, waves, staff'},
 'navigator-bintang':{form:'Polynesian wayfinder, star paths/swells/birds, voyaging canoe',head:'human looking up at stars',body:'standing figure on canoe',limbs:'human arms',clothing:'plain cloak',weapons:'none',symbols:'triangular sail, stars, canoe',colours:'night blue, sail cream',variants:'double-hulled waka/vaka forms by island',limits:'living navigation tradition; generic, no named navigator',mustNotChange:'canoe, sail, stars, upward gaze'},
 taniwha:{form:'Maori supernatural water being, guardian or dangerous, river/cave/sea',head:'serpentine head with fins',body:'long coiled serpent body in river',limbs:'fins',clothing:'none',weapons:'none',symbols:'river, mist, ferns',colours:'teal',variants:'many named taniwha belong to iwi; this is generic unnamed',limits:'no iwi-specific taniwha name/design copied',mustNotChange:'serpentine guardian in water, friendly-majestic'},
 'mere-pounamu':{form:'Mere pounamu, greenstone short club, taonga/heirloom weapon (Te Ara)',head:'none (artefact)',body:'polished greenstone mere: broad flat blade, knob handle',limbs:'none',clothing:'plain woven mat beneath',weapons:'itself',symbols:'greenstone sheen',colours:'deep green pounamu, sand mat',variants:'mere also in other materials',limits:'taonga; respectful still life, no fake carving pattern',mustNotChange:'green stone club shape, plain presentation'},
 'letusan-vulkanik':{form:'Volcanic eruption, lava meeting ocean (place spell)',head:'none',body:'island volcano, lava flow to sea, steam',limbs:'none',clothing:'none',weapons:'none',symbols:'lava, steam, ocean',colours:'volcanic black, lava red, teal',variants:'none',limits:'natural phenomenon; not a Pele portrait',mustNotChange:'volcano + lava + sea'},
 tangaroa:{form:'Atua of sea and fish, son of Ranginui/Papatuanuku in Maori tradition (Te Ara); Kanaloa in Hawaii',head:'dignified elder human (generic artistic form, no canonical portrait)',body:'figure rising from waves',limbs:'human arms',clothing:'plain dark cloak, no patterns',weapons:'none',symbols:'fish, rays, deep waves',colours:'deep teal, black cloak',variants:'sometimes whale association',limits:'living tradition; generic dignified, no sacred symbols/tattoo',mustNotChange:'ocean elder, fish, plain cloak'},
 maui:{form:'Pan-Polynesian hero; Maori: fishes up Te Ika-a-Maui with grandmother Murirangawhenua jawbone hook, snares sun',head:'cheerful young adult, long dark hair',body:'young hero',limbs:'human arms holding hook, rope to sun',clothing:'plain woven cloak',weapons:'large curved BONE fishhook (pale ivory, not metal)',symbols:'sun, rope, shore',colours:'sand, teal, bone white',variants:'island-specific deeds differ; no single costume',limits:'living traditions; no tattoo patterns, no Disney likeness',mustNotChange:'young adult, bone hook, rope/sun'},
 pele:{form:'Hawaiian akua of volcanoes, home Halemaumau, Kilauea; living reverence',head:'woman, long black hair',body:'dignified female figure',limbs:'human arms',clothing:'flowing red and black dress',weapons:'lava/fire',symbols:'volcano, lava flows',colours:'red, black, lava orange',variants:'young woman in crimson, old woman in white, white dog companion, lava itself; no single authorised portrait',limits:'artist interpretation only; no offerings/ritual, no taking-lava joke, no sexualised form',mustNotChange:'red/black, long black hair, volcano'},
 'rusa-badai':{form:'INVENTED fusion: Celtic stag + Olympus storm',head:'stag head, lightning antlers',body:'stag with feathered wings',limbs:'four legs, two wings',clothing:'none',weapons:'lightning',symbols:'storm hill',colours:'brown, storm grey',variants:'none',limits:'labelled fusion invention',mustNotChange:'winged stag, lit antlers'},
 'ratu-gagak-eclipse':{form:'INVENTED fusion: Morrigan crow + eclipse/underworld',head:'crow head with silver crown',body:'great crow with spread wings',limbs:'wings, talons',clothing:'feather cloak',weapons:'none',symbols:'total eclipse',colours:'black, eclipse orange',variants:'none',limits:'labelled fusion invention',mustNotChange:'crow before eclipse'},
 'singa-bersayap-aether':{form:'INVENTED fusion: lamassu/winged lion + aether',head:'lion head, curled mane',body:'lion body, great feathered wings',limbs:'four legs, two wings',clothing:'none',weapons:'none',symbols:'stars',colours:'gold, lapis',variants:'none',limits:'labelled fusion invention',mustNotChange:'winged lion, stars'},
 'raja-sungai-bintang':{form:'INVENTED fusion: Mesopotamian king + sea/river',head:'bearded crowned king',body:'robed king on river barge',limbs:'arm holding staff',clothing:'royal robe',weapons:'staff',symbols:'stars, palms, reeds, barge',colours:'night blue, gold',variants:'none',limits:'labelled fusion invention',mustNotChange:'king, barge, stars'},
 'beruang-badai':{form:'INVENTED fusion: Slavic bear (Veles form) + storm',head:'bear head roaring',body:'huge rearing brown bear',limbs:'four legs, forepaws raised',clothing:'none',weapons:'claws, lightning ambience',symbols:'pines, lightning',colours:'brown, storm slate',variants:'none',limits:'labelled fusion invention',mustNotChange:'rearing bear, lightning, pines'},
 'phoenix-burung-api':{form:'INVENTED fusion: Slavic firebird + Greek phoenix',head:'firebird head, crest',body:'radiant bird, long glowing tail feathers',limbs:'spread wings',clothing:'none',weapons:'fire',symbols:'embers, night sky',colours:'gold-red',variants:'none',limits:'labelled fusion invention',mustNotChange:'glowing bird rising from embers'},
 'taniwha-kraken':{form:'INVENTED fusion: taniwha + kraken',head:'serpentine guardian head',body:'serpent body with octopus tentacles',limbs:'tentacles, fins',clothing:'none',weapons:'none',symbols:'ocean waves',colours:'teal',variants:'none',limits:'generic taniwha only, labelled fusion',mustNotChange:'serpent + tentacles in sea'},
 'pelayar-lava':{form:'INVENTED fusion: Polynesian voyager + lava wave',head:'small sailor figure',body:'canoe with triangular sail on lava-lit wave',limbs:'arm on sail rope',clothing:'plain cloak',weapons:'none',symbols:'lava wave, sunset',colours:'lava orange, teal, sunset',variants:'none',limits:'generic voyager, labelled fusion',mustNotChange:'canoe, sail, glowing wave'}
};

// ---- 3D model specs: one per card, derived from RESEARCH + art palette.
// plan: humanoid|seated|quadruped|serpent|bird|scorpion|artefact|spell|boat
var MODEL_SPECS = {
 kelpie:{plan:'quadruped',body:0x2e3a34,mane:0x4d6e4a,head:'horse',aura:0x9fd8c8,water:true},
 'druid-penjaga':{plan:'humanoid',skin:0xd8b498,cloth:0x2e5e3a,hair:0x9a9a92,beard:true,hood:true,weapon:'staff',aura:0x8fd8a8},
 banshee:{plan:'humanoid',skin:0xe8e4da,cloth:0x6a6e72,hair:0xb8bcc0,armsUp:true,float:true,aura:0xc8d8e8},
 'kabut-avalon':{plan:'spell',kind:'mist-isle',aura:0xb8d8c0},
 'cu-chulainn':{plan:'humanoid',skin:0xe0b898,cloth:0x3a6e46,cloak:0xb84a2e,hair:0x6e3a22,weapon:'spear',shield:true,aura:0xffb060},
 'kuali-dagda':{plan:'artefact',kind:'cauldron',aura:0xffc860},
 cernunnos:{plan:'seated',skin:0xd8a878,cloth:0x3e5e36,hair:0x4a3422,antlers:true,torc:true,serpent:true,stag:true,aura:0xa8e8a0},
 morrigan:{plan:'humanoid',skin:0xe0c0a8,cloth:0x22382a,cloak:0x14181c,hair:0x181410,weapon:'spear',crow:true,aura:0x8a9ab8},
 'manusia-kalajengking':{plan:'scorpion',skin:0xc89870,body:0xa85a38,aura:0xffc890},
 'lamassu-muda':{plan:'quadruped',body:0xc8a878,mane:0x8a6a42,head:'human',beard:true,wings:0x8aa8c8,aura:0xffe0a8},
 enkidu:{plan:'humanoid',skin:0xc89870,cloth:0x7a5a3a,hair:0x3a2a1c,beard:true,bulky:true,aura:0xa8c888},
 'banjir-utnapishtim':{plan:'spell',kind:'flood',aura:0x6fc8e8},
 pazuzu:{plan:'humanoid',skin:0xb8845a,cloth:0x8a5a34,head:'lion',horns:true,wings:0xc8a060,wingPairs:2,talons:true,tail:'snake',aura:0xffd890},
 'tablet-takdir':{plan:'artefact',kind:'tablet',aura:0xffd070},
 gilgamesh:{plan:'humanoid',skin:0xc89870,cloth:0x2e4a7a,cloak:0xc9973f,hair:0x2e2018,beard:true,crown:true,weapon:'axe',lion:true,aura:0xffd070},
 ishtar:{plan:'humanoid',skin:0xe0b898,cloth:0x2e5aa8,hair:0x1c1610,weapon:'bow',star:true,lion:true,aura:0xffe8a0},
 domovoi:{plan:'humanoid',skin:0xd8b498,cloth:0x8a7358,hair:0xb8b0a0,beard:true,small:true,cat:true,aura:0xffb060},
 rusalka:{plan:'humanoid',skin:0xe8d8c8,cloth:0xe8ece4,hair:0x7a9a62,float:true,water:true,aura:0xa8e0d8},
 leshy:{plan:'humanoid',skin:0xb8a888,cloth:0x4a5e3a,hair:0x5e7a46,beard:true,antlers:'branch',tall:true,aura:0x8fd8a0},
 'badai-musim-dingin':{plan:'spell',kind:'winter',aura:0xc8e4ff},
 'baba-yaga':{plan:'humanoid',skin:0xd8b498,cloth:0x5e6e42,hair:0xb8b8b0,mortar:true,weapon:'pestle',float:true,aura:0xa8d888},
 'bulu-burung-api':{plan:'artefact',kind:'feather',aura:0xffa040},
 perun:{plan:'humanoid',skin:0xd8a878,cloth:0x8a7358,hair:0x9aa0a4,beard:true,weapon:'axe',armUp:true,aura:0xc8e4ff},
 veles:{plan:'serpent',body:0x3e5e4a,horns:'cattle',water:true,aura:0x7fd8b8},
 'penjaga-arus':{plan:'humanoid',skin:0x9a6a4a,cloth:0xd8cfb8,hair:0x241a12,hood:true,weapon:'staff',water:true,aura:0x8fe0d8},
 'navigator-bintang':{plan:'boat',skin:0x9a6a4a,cloth:0x2c2c34,hair:0x181410,sail:true,aura:0xffe8a8},
 taniwha:{plan:'serpent',body:0x2e8aa8,fins:true,water:true,aura:0x7fe0e8},
 'mere-pounamu':{plan:'artefact',kind:'mere',aura:0x6fe8a8},
 'letusan-vulkanik':{plan:'spell',kind:'eruption',aura:0xff7a3c},
 tangaroa:{plan:'humanoid',skin:0x8a5e40,cloth:0x1e2e34,hair:0xc8c8c0,beard:true,water:true,aura:0x5ec8e8},
 maui:{plan:'humanoid',skin:0xa87048,cloth:0xc8b088,hair:0x241a12,weapon:'hook',aura:0xffd890},
 pele:{plan:'humanoid',skin:0xa87048,cloth:0xa82e22,cloak:0x1c1618,hair:0x120e0c,aura:0xff6a2e},
 'rusa-badai':{plan:'quadruped',body:0x7a5234,mane:0x5e3e26,head:'stag',antlers:true,wings:0xb8a898,aura:0xc8b8ff},
 'ratu-gagak-eclipse':{plan:'bird',body:0x16181e,accent:0xc8ccd4,crown:true,eclipse:true,aura:0xffa050},
 'singa-bersayap-aether':{plan:'quadruped',body:0xc89850,mane:0x9a6e34,head:'lion',wings:0xe0d0a8,aura:0xffe8a8},
 'raja-sungai-bintang':{plan:'boat',skin:0xc89870,cloth:0xa85a34,hair:0x2e2018,beard:true,crown:true,weapon:'staff',aura:0xffe8a8},
 'beruang-badai':{plan:'quadruped',body:0x6e4a2e,mane:0x523620,head:'bear',rearing:true,aura:0xc8d8ff},
 'phoenix-burung-api':{plan:'bird',body:0xd85a22,accent:0xffc040,longTail:true,aura:0xffa040},
 'taniwha-kraken':{plan:'serpent',body:0x247a92,fins:true,tentacles:true,water:true,aura:0x7fe0e8},
 'pelayar-lava':{plan:'boat',skin:0x9a6a4a,cloth:0x2c2c34,hair:0x181410,sail:true,lavaWave:true,aura:0xffa050}
};
var RARITY_SCALE = { Common: 0.78, Rare: 0.95, Epic: 1.18, Legendary: 1.45 };

function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown expansion card ' + id);
  var anim = [], parts = {}, meshes = 0;
  var root = new THREE.Group(); root.name = 'model-' + id;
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
      CYL = new THREE.CylinderGeometry(1, 1, 1, 14),
      CYLT = new THREE.CylinderGeometry(0.55, 1, 1, 14),
      CONE = new THREE.ConeGeometry(1, 1, 14),
      TOR = new THREE.TorusGeometry(1, 0.12, 10, 36);
  function ell(p, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    return add(p, SPH, material, x, y, z, sx, sy, sz, rx, ry, rz); }
  function seg(p, a, b, r1, r2, material) {
    var va = new THREE.Vector3(a[0], a[1], a[2]), vb = new THREE.Vector3(b[0], b[1], b[2]);
    var d = vb.clone().sub(va), len = d.length();
    var m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, 10), material);
    m.position.copy(va).add(vb).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.castShadow = true; p.add(m); meshes++; return m; }
  function tube(p, pts, r, material) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]); }));
    var m = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, r, 9, false), material);
    m.castShadow = true; p.add(m); meshes++; return m; }
  function lathe(p, profile, material, x, y, z, sx, sy, sz) {
    var geo = new THREE.LatheGeometry(profile.map(function (q) {
      return new THREE.Vector2(q[0], q[1]); }), 26);
    return add(p, geo, material, x, y, z, sx, sy, sz); }
  function grp(p, x, y, z) { var g = new THREE.Group();
    g.position.set(x || 0, y || 0, z || 0); p.add(g); return g; }
  function wing(p, side, color, scale, y) {
    var w = grp(p, side * 0.22, y || 1.35, -0.14), m = mat(color, { rough: 0.8 });
    for (var i = 0; i < 6; i++) {
      var t = i / 5;
      ell(w, m, side * (0.22 + t * 0.62) * scale, (0.34 - t * t * 0.55) * scale,
        -0.05 - t * 0.08, 0.34 * scale, 0.09 * scale, 0.20 * scale,
        0, side * -0.25, side * (0.65 - t * 0.75)); }
    anim.push(function (t) { w.rotation.z = side * (0.10 + Math.sin(t * 2.6) * 0.16); });
    return w; }
  function antler(p, side, color, branch) {
    var m = mat(color, { rough: 0.85 }), base = [side * 0.13, 0.16, 0];
    seg(p, base, [side * 0.34, 0.52, -0.04], 0.035, 0.022, m);
    seg(p, [side * 0.24, 0.36, -0.02], [side * 0.44, 0.52, 0.05], 0.024, 0.012, m);
    seg(p, [side * 0.30, 0.45, -0.03], [side * 0.36, 0.68, -0.06], 0.02, 0.01, m);
    if (branch) seg(p, [side * 0.18, 0.26, 0], [side * 0.38, 0.34, 0.1], 0.02, 0.01, m); }
  function hornCurve(p, side, color) {
    tube(p, [[side * 0.14, 0.14, 0], [side * 0.34, 0.30, -0.02],
      [side * 0.42, 0.12, 0.04], [side * 0.34, -0.02, 0.1]], 0.04, mat(color, { rough: 0.8 })); }
  function aura(color, radius, height) {
    var n = 42, pos = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * radius; pos[i * 3 + 1] = (i % 7) / 7 * height;
      pos[i * 3 + 2] = Math.sin(a) * radius; }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    var pts = new THREE.Points(g, new THREE.PointsMaterial({
      color: color, size: 0.055, transparent: true, opacity: 0.85 }));
    pts.position.y = 0.12; root.add(pts); parts.aura = pts;
    anim.push(function (t) { pts.rotation.y = t * 0.55;
      pts.position.y = 0.12 + Math.sin(t * 1.7) * 0.05; }); }
  function waterDisc(color) {
    var d = lathe(root, [[0.01, 0], [0.78, 0.01], [0.86, 0.07], [0.7, 0.12], [0.01, 0.13]],
      mat(color || 0x2e7a92, { rough: 0.3, opacity: 0.88 }), 0, 0, 0);
    anim.push(function (t) { var s = 1 + Math.sin(t * 2.1) * 0.025; d.scale.set(s, 1, s); });
    return d; }
  function weapon(p, kind, x, y) {
    var wood = mat(0x6e4a2c, { rough: 0.85 }), steel = mat(0xb8bcc2, { metal: 0.75, rough: 0.35 }),
        bronze = mat(0xb8842e, { metal: 0.7, rough: 0.4 }), bone = mat(0xece2c8, { rough: 0.55 });
    var w = grp(p, x, y, 0.1); parts.weapon = w;
    if (kind === 'spear') { seg(w, [0, -0.75, 0], [0, 0.72, 0], 0.03, 0.026, wood);
      add(w, CONE, steel, 0, 0.9, 0, 0.07, 0.38, 0.07); }
    else if (kind === 'staff') { seg(w, [0, -0.8, 0], [0, 0.78, 0], 0.032, 0.026, wood);
      ell(w, mat(spec.aura, { emissive: spec.aura, ei: 0.9 }), 0, 0.86, 0, 0.09, 0.11, 0.09); }
    else if (kind === 'axe') { seg(w, [0, -0.45, 0], [0, 0.5, 0], 0.035, 0.03, wood);
      ell(w, steel, 0.17, 0.42, 0, 0.24, 0.2, 0.045, 0, 0, -0.35); }
    else if (kind === 'bow') { tube(w, [[0, 0.72, 0], [0.2, 0.35, 0], [0.24, 0, 0],
        [0.2, -0.35, 0], [0, -0.72, 0]], 0.028, wood);
      seg(w, [0, 0.72, 0], [0, -0.72, 0], 0.006, 0.006, mat(0xe8e0cc));
      seg(w, [-0.3, 0, 0], [0.34, 0, 0], 0.012, 0.012, wood);
      add(w, CONE, bronze, 0.42, 0, 0, 0.04, 0.16, 0.04, 0, 0, -Math.PI / 2); }
    else if (kind === 'hook') { tube(w, [[0, -0.55, 0], [0, 0.25, 0], [0.08, 0.62, 0],
        [0.38, 0.78, 0], [0.55, 0.5, 0], [0.42, 0.22, 0]], 0.055, bone);
      add(w, CONE, bone, 0.4, 0.1, 0, 0.07, 0.26, 0.07, 0, 0, 2.7); }
    else if (kind === 'pestle') { seg(w, [0, -0.4, 0], [0, 0.45, 0], 0.05, 0.038, wood);
      ell(w, wood, 0, -0.46, 0, 0.09, 0.12, 0.09); }
    anim.push(function (t) { w.rotation.z = Math.sin(t * 1.9) * 0.07; });
    return w; }
  function smallAnimal(p, kind, x, z, color) {
    var g = grp(p, x, 0, z), m = mat(color, { rough: 0.9 });
    if (kind === 'cat') { ell(g, m, 0, 0.24, 0, 0.17, 0.24, 0.15);
      ell(g, m, 0, 0.52, 0.03, 0.14, 0.13, 0.13);
      add(g, CONE, m, -0.09, 0.68, 0, 0.05, 0.12, 0.05);
      add(g, CONE, m, 0.09, 0.68, 0, 0.05, 0.12, 0.05);
      tube(g, [[0.14, 0.12, -0.08], [0.3, 0.3, -0.14], [0.26, 0.55, -0.1]], 0.035, m); }
    else if (kind === 'crow') { g.position.y = 1.62;
      ell(g, m, 0, 0, 0, 0.13, 0.16, 0.2, 0.5);
      ell(g, m, 0, 0.16, 0.14, 0.1, 0.1, 0.11);
      add(g, CONE, mat(0x2c2c30), 0, 0.14, 0.3, 0.04, 0.16, 0.04, Math.PI / 2);
      ell(g, m, 0, -0.08, -0.26, 0.09, 0.04, 0.24, 0.45);
      anim.push(function (t) { g.rotation.y = Math.sin(t * 1.3) * 0.35; }); }
    else if (kind === 'lion') { ell(g, m, 0, 0.42, 0, 0.3, 0.34, 0.44);
      ell(g, mat(0x8a5e2e, { rough: 0.95 }), 0, 0.78, 0.34, 0.3, 0.32, 0.2);
      ell(g, m, 0, 0.78, 0.48, 0.2, 0.2, 0.14);
      [[-0.16, 0.24], [0.16, 0.24], [-0.16, -0.3], [0.16, -0.3]].forEach(function (q) {
        seg(g, [q[0], 0.36, q[1]], [q[0], 0.02, q[1]], 0.07, 0.055, m); });
      tube(g, [[0, 0.5, -0.42], [0.24, 0.42, -0.62], [0.3, 0.72, -0.66]], 0.04, m); }
    else if (kind === 'stag') { ell(g, m, 0, 0.62, 0, 0.26, 0.3, 0.46);
      seg(g, [0, 0.78, 0.36], [0, 1.14, 0.5], 0.11, 0.08, m);
      var hd = grp(g, 0, 1.22, 0.54);
      ell(hd, m, 0, 0, 0, 0.13, 0.15, 0.2); ell(hd, m, 0, -0.05, 0.18, 0.09, 0.09, 0.13);
      antler(hd, -1, 0xc8b498); antler(hd, 1, 0xc8b498);
      [[-0.14, 0.3], [0.14, 0.3], [-0.14, -0.32], [0.14, -0.32]].forEach(function (q) {
        seg(g, [q[0], 0.5, q[1]], [q[0], 0.02, q[1]], 0.055, 0.04, m); }); }
    return g; }

  var body = grp(root, 0, 0, 0); parts.body = body;
  var skinM = mat(spec.skin || 0xd8b498, { rough: 0.6 }),
      clothM = mat(spec.cloth || spec.body || 0x5e6e7a, { rough: 0.85 }),
      hairM = mat(spec.hair || spec.mane || 0x3a2a1c, { rough: 0.9 });

  function humanoid(seated) {
    var s = spec.small ? 0.72 : spec.tall ? 1.18 : 1;
    var g = grp(body, 0, 0, 0); g.scale.set(s, s, s);
    if (spec.water) waterDisc();
    if (spec.mortar) { lathe(g, [[0.08, 0], [0.42, 0.06], [0.52, 0.34], [0.46, 0.52], [0.38, 0.5]],
        mat(0x7a5a38, { rough: 0.9 }), 0, 0.28, 0); }
    var hipY = seated ? 0.42 : spec.mortar ? 0.86 : 0.92;
    // robe / torso: lathe profile, never a box
    lathe(g, seated ? [[0.52, 0.02], [0.5, 0.2], [0.34, 0.42], [0.27, 0.78], [0.3, 1.05], [0.16, 1.22]]
      : [[0.34, 0], [0.36, 0.3], [0.27, 0.62], [0.3, 0.95], [0.32, 1.12], [0.17, 1.28]],
      clothM, 0, seated ? 0.05 : hipY - 0.55, 0, spec.bulky ? 1.25 : 1, 1, 0.82);
    if (spec.cloak) { var ck = lathe(g, [[0.4, 0], [0.38, 0.5], [0.26, 1.05], [0.2, 1.3]],
        mat(spec.cloak, { rough: 0.9, side: true }), 0, hipY - 0.5, -0.17, 1.05, 1, 0.55);
      anim.push(function (t) { ck.rotation.x = Math.sin(t * 1.6) * 0.045; }); }
    if (!seated && !spec.mortar) [-1, 1].forEach(function (sd) {
      seg(g, [sd * 0.15, hipY - 0.35, 0], [sd * 0.18, 0.06, 0.02], 0.1, 0.07, clothM);
      ell(g, mat(0x4a3422, { rough: 0.85 }), sd * 0.18, 0.05, 0.1, 0.09, 0.055, 0.16); });
    if (seated) [-1, 1].forEach(function (sd) { // crossed legs
      tube(g, [[sd * 0.12, 0.34, 0.1], [sd * 0.52, 0.14, 0.3], [sd * 0.1, 0.08, 0.52]], 0.11, clothM); });
    var chestY = hipY + 0.52;
    var armL = grp(g, -0.32, chestY, 0), armR = grp(g, 0.32, chestY, 0);
    parts.armL = armL; parts.armR = armR;
    [[armL, -1], [armR, 1]].forEach(function (pair) {
      var a = pair[0], sd = pair[1];
      var up = spec.armsUp || (spec.armUp && sd > 0);
      var hand = up ? [sd * 0.3, 0.52, 0.12] : [sd * 0.2, -0.52, 0.14];
      seg(a, [0, 0, 0], [hand[0] * 0.55, hand[1] * 0.55, 0.05], 0.095, 0.075, clothM);
      seg(a, [hand[0] * 0.55, hand[1] * 0.55, 0.05], hand, 0.07, 0.055, skinM);
      ell(a, skinM, hand[0], hand[1], hand[2], 0.07, 0.085, 0.07);
      if (spec.talons) for (var i = -1; i <= 1; i++)
        add(a, CONE, mat(0xe8e0cc), hand[0] + i * 0.06, hand[1] - 0.1, hand[2] + 0.05,
          0.025, 0.13, 0.025, 2.6, 0, i * 0.4);
      anim.push(function (t) { a.rotation.z = sd * Math.sin(t * 1.8 + sd) * 0.06; }); });
    var head = grp(g, 0, chestY + 0.34, 0); parts.head = head;
    if (spec.head === 'lion') {
      ell(head, mat(0x9a6e34, { rough: 0.95 }), 0, 0, -0.06, 0.3, 0.32, 0.22);
      ell(head, skinM, 0, 0, 0.08, 0.2, 0.2, 0.18);
      ell(head, skinM, 0, -0.09, 0.24, 0.13, 0.1, 0.12);
      add(head, CONE, mat(0x5e3e26), -0.16, 0.24, 0, 0.07, 0.14, 0.07);
      add(head, CONE, mat(0x5e3e26), 0.16, 0.24, 0, 0.07, 0.14, 0.07);
      if (spec.horns) { hornCurve(head, -1, 0x6e5a42); hornCurve(head, 1, 0x6e5a42); }
    } else {
      ell(head, skinM, 0, 0, 0, 0.19, 0.23, 0.2);
      ell(head, skinM, 0, -0.04, 0.18, 0.055, 0.09, 0.07); // nose
      [-1, 1].forEach(function (sd) {
        ell(head, mat(0x1c1610, { rough: 0.3 }), sd * 0.075, 0.045, 0.175, 0.028, 0.034, 0.02); });
      if (spec.hood) lathe(head, [[0.3, -0.34], [0.31, 0.02], [0.24, 0.26], [0.08, 0.38]],
        clothM, 0, 0.02, -0.07, 1, 1, 0.92);
      else { ell(head, hairM, 0, 0.1, -0.06, 0.21, 0.2, 0.2);
        tube(head, [[-0.17, 0.12, -0.08], [-0.24, -0.3, -0.14], [-0.2, -0.62, -0.1]], 0.085, hairM);
        tube(head, [[0.17, 0.12, -0.08], [0.24, -0.3, -0.14], [0.2, -0.62, -0.1]], 0.085, hairM); }
      if (spec.beard) { ell(head, hairM, 0, -0.24, 0.1, 0.16, 0.3, 0.13);
        add(head, CONE, hairM, 0, -0.52, 0.08, 0.13, 0.34, 0.1, Math.PI); }
      if (spec.crown) { add(head, TOR, mat(0xd9a83f, { metal: 0.8, rough: 0.3 }),
          0, 0.2, 0, 0.17, 0.17, 0.17, Math.PI / 2);
        for (var ci = 0; ci < 5; ci++) { var ca = ci / 5 * Math.PI * 2;
          add(head, CONE, mat(0xd9a83f, { metal: 0.8, rough: 0.3 }),
            Math.cos(ca) * 0.16, 0.3, Math.sin(ca) * 0.16, 0.04, 0.13, 0.04); } }
      if (spec.antlers) { antler(head, -1, spec.antlers === 'branch' ? 0x6e5236 : 0xc8b498, spec.antlers === 'branch');
        antler(head, 1, spec.antlers === 'branch' ? 0x6e5236 : 0xc8b498, spec.antlers === 'branch'); }
    }
    anim.push(function (t) { head.rotation.y = Math.sin(t * 0.9) * 0.14;
      g.position.y = (spec.float ? 0.22 + Math.sin(t * 1.8) * 0.06 : Math.sin(t * 2.0) * 0.02); });
    if (spec.wings) { parts.wingL = wing(g, -1, spec.wings, 1, chestY + 0.1);
      parts.wingR = wing(g, 1, spec.wings, 1, chestY + 0.1);
      if (spec.wingPairs === 2) { wing(g, -1, spec.wings, 0.62, chestY - 0.28);
        wing(g, 1, spec.wings, 0.62, chestY - 0.28); } }
    if (spec.tail === 'snake') { var tl = tube(g,
        [[0, hipY - 0.4, -0.2], [0.4, 0.3, -0.5], [0.75, 0.14, -0.2], [0.85, 0.3, 0.25]],
        0.055, mat(0x8a6a42, { rough: 0.8 })); parts.tail = tl;
      anim.push(function (t) { tl.rotation.y = Math.sin(t * 2.2) * 0.12; }); }
    if (spec.talons) [-1, 1].forEach(function (sd) {
      for (var i = -1; i <= 1; i++)
        add(g, CONE, mat(0xe8e0cc), sd * 0.18 + i * 0.07, 0.05, 0.2, 0.03, 0.16, 0.03, 1.9, 0, i * 0.45); });
    if (spec.weapon) weapon(g, spec.weapon, spec.armUp ? 0.62 : 0.52,
      spec.armUp ? chestY + 0.55 : chestY - 0.5);
    if (spec.shield) { var sh = lathe(g, [[0.02, 0], [0.34, 0.05], [0.38, 0.14], [0.2, 0.2], [0.02, 0.22]],
        mat(0xb8842e, { metal: 0.7, rough: 0.4 }), -0.55, chestY - 0.45, 0.22);
      sh.rotation.x = Math.PI / 2.3; parts.shield = sh; }
    if (spec.torc) { add(g, TOR, mat(0xb8842e, { metal: 0.8, rough: 0.3 }),
        0, chestY + 0.18, 0.05, 0.2, 0.2, 0.2, Math.PI / 2.2);
      add(g, TOR, mat(0xb8842e, { metal: 0.8, rough: 0.3 }),
        0.55, chestY - 0.52, 0.2, 0.15, 0.15, 0.15, 0.4); }
    if (spec.serpent) { var sp = tube(g,
        [[-0.55, 0.12, 0.45], [-0.25, 0.3, 0.62], [0.05, 0.16, 0.55], [0.3, 0.1, 0.4]],
        0.06, mat(0x5e7a46, { rough: 0.75 }));
      ell(g, mat(0x5e7a46), -0.58, 0.18, 0.48, 0.1, 0.09, 0.14);
      hornCurve(g, -1, 0xc8b498); parts.serpent = sp; }
    if (spec.stag) smallAnimal(root, 'stag', 0.95, -0.15, 0x9a6e46);
    if (spec.crow) smallAnimal(g, 'crow', -0.42, 0, 0x16181e);
    if (spec.cat) smallAnimal(root, 'cat', 0.62, 0.25, 0x8a9a72);
    if (spec.lion) smallAnimal(root, 'lion', 0.85, 0.1, 0xc89850);
    if (spec.star) { var st = grp(g, 0, chestY + 0.95, -0.1);
      for (var si = 0; si < 8; si++) { var sa = si / 8 * Math.PI * 2;
        add(st, CONE, mat(0xffd970, { emissive: 0xffc040, ei: 1.1 }),
          Math.cos(sa) * 0.17, Math.sin(sa) * 0.17, 0, 0.045, 0.2, 0.045, 0, 0, sa - Math.PI / 2); }
      anim.push(function (t) { st.rotation.z = t * 0.6; }); }
    return g;
  }

  function quadruped() {
    var m = mat(spec.body, { rough: 0.9 }), maneM = mat(spec.mane || spec.body, { rough: 0.95 });
    var g = grp(body, 0, 0, 0);
    if (spec.water) waterDisc();
    var tilt = spec.rearing ? -0.62 : 0;
    var torso = grp(g, 0, spec.rearing ? 0.85 : 0.78, 0); torso.rotation.x = tilt;
    ell(torso, m, 0, 0, 0, 0.42, 0.44, 0.72);
    ell(torso, m, 0, 0.08, 0.55, 0.36, 0.38, 0.34);
    var head = grp(torso, 0, 0.42, 0.78); parts.head = head;
    if (spec.head === 'human') {
      seg(torso, [0, 0.15, 0.6], [0, 0.42, 0.74], 0.2, 0.16, m);
      ell(head, skinM, 0, 0.05, 0.05, 0.2, 0.24, 0.2);
      ell(head, hairM, 0, -0.22, 0.12, 0.16, 0.3, 0.13);
      ell(head, hairM, 0, 0.22, -0.04, 0.21, 0.16, 0.2);
      add(head, CONE, mat(0xc9973f, { metal: 0.6, rough: 0.4 }), 0, 0.42, 0, 0.15, 0.24, 0.15);
    } else if (spec.head === 'lion' || spec.head === 'bear') {
      ell(head, maneM, 0, 0, -0.05, 0.36, 0.38, 0.26);
      ell(head, m, 0, 0, 0.14, 0.24, 0.24, 0.22);
      ell(head, m, 0, -0.1, 0.34, 0.15, 0.12, 0.14);
      add(head, CONE, maneM, -0.2, 0.3, 0, 0.09, 0.18, 0.09);
      add(head, CONE, maneM, 0.2, 0.3, 0, 0.09, 0.18, 0.09);
      if (spec.head === 'bear') ell(head, mat(0x2c1c12), 0, -0.04, 0.47, 0.07, 0.06, 0.06);
    } else { // horse / stag
      seg(torso, [0, 0.18, 0.55], [0, 0.5, 0.82], 0.2, 0.14, m);
      ell(head, m, 0, 0.12, 0.1, 0.17, 0.2, 0.3, 0.35);
      ell(head, m, 0, -0.02, 0.36, 0.12, 0.12, 0.18);
      add(head, CONE, m, -0.11, 0.36, -0.05, 0.055, 0.2, 0.055, 0, 0, 0.25);
      add(head, CONE, m, 0.11, 0.36, -0.05, 0.055, 0.2, 0.055, 0, 0, -0.25);
      for (var i = 0; i < 5; i++)
        ell(torso, maneM, 0, 0.52 - i * 0.13, 0.72 - i * 0.13, 0.09, 0.2, 0.13, 0.5);
      if (spec.antlers) { antler(head, -1, 0xc8b498); antler(head, 1, 0xc8b498); }
    }
    [[-0.24, 0.42], [0.24, 0.42], [-0.24, -0.48], [0.24, -0.48]].forEach(function (q, idx) {
      var topY = spec.rearing ? (idx < 2 ? 1.15 : 0.62) : 0.62;
      var footZ = q[1] + (spec.rearing && idx < 2 ? 0.42 : 0);
      seg(g, [q[0], topY, q[1]], [q[0], 0.05, footZ], 0.11, 0.07, m);
      ell(g, mat(0x3a2a1c), q[0], 0.05, footZ + 0.05, 0.09, 0.06, 0.13); });
    var tail = tube(g, [[0, 0.92, -0.68], [0.16, 0.55, -0.95], [0.1, 0.18, -0.9]], 0.07, maneM);
    parts.tail = tail;
    if (spec.wings) { parts.wingL = wing(g, -1, spec.wings, 1.15, 1.05);
      parts.wingR = wing(g, 1, spec.wings, 1.15, 1.05); }
    anim.push(function (t) { head.rotation.y = Math.sin(t * 1.1) * 0.16;
      tail.rotation.x = Math.sin(t * 2.4) * 0.14;
      g.position.y = Math.abs(Math.sin(t * 2.0)) * 0.03; });
    return g;
  }

  function serpent() {
    var m = mat(spec.body, { rough: 0.55 });
    if (spec.water) waterDisc();
    var g = grp(body, 0, 0, 0);
    tube(g, [[-0.62, 0.14, -0.3], [0.1, 0.12, -0.55], [0.62, 0.16, -0.1],
      [0.3, 0.2, 0.35], [-0.25, 0.34, 0.3], [-0.1, 0.85, 0.18], [0.08, 1.35, 0.22]], 0.17, m);
    ell(g, mat(spec.body, { rough: 0.5 }), 0.02, 0.55, 0.32, 0.2, 0.5, 0.14); // belly rise
    var head = grp(g, 0.1, 1.52, 0.26); parts.head = head;
    ell(head, m, 0, 0, 0, 0.2, 0.18, 0.3);
    ell(head, m, 0, -0.05, 0.26, 0.14, 0.11, 0.16);
    [-1, 1].forEach(function (sd) {
      ell(head, mat(0xffd970, { emissive: 0xcc9020, ei: 0.7 }), sd * 0.12, 0.07, 0.16, 0.04, 0.045, 0.03);
      if (spec.fins) ell(head, mat(spec.aura, { rough: 0.6, opacity: 0.85 }),
        sd * 0.24, 0.02, -0.08, 0.05, 0.2, 0.16, 0, 0, sd * 0.5); });
    if (spec.horns === 'cattle') { hornCurve(head, -1, 0xc8b498); hornCurve(head, 1, 0xc8b498); }
    if (spec.tentacles) for (var i = 0; i < 6; i++) {
      var a = i / 6 * Math.PI * 2, tx = Math.cos(a) * 0.62, tz = Math.sin(a) * 0.5;
      var tn = tube(g, [[tx, 0.1, tz], [tx * 1.25, 0.5, tz * 1.25],
        [tx * 1.05, 0.85, tz * 1.05]], 0.07, m);
      (function (tn2, ph) { anim.push(function (t) {
        tn2.rotation.z = Math.sin(t * 2.0 + ph) * 0.1; }); })(tn, i); }
    anim.push(function (t) { head.rotation.y = Math.sin(t * 1.2) * 0.22;
      g.position.y = Math.sin(t * 1.7) * 0.04; });
    return g;
  }

  function bird() {
    var m = mat(spec.body, { rough: 0.8 }), acc = mat(spec.accent || 0xffc040,
      { rough: 0.7, emissive: spec.accent || 0, ei: 0.35 });
    var g = grp(body, 0, 0.55, 0);
    ell(g, m, 0, 0.35, 0, 0.34, 0.44, 0.4);
    ell(g, acc, 0, 0.28, 0.3, 0.24, 0.34, 0.16);
    var head = grp(g, 0, 0.88, 0.16); parts.head = head;
    ell(head, m, 0, 0, 0, 0.2, 0.2, 0.22);
    add(head, CONE, mat(0x2c2c30), 0, -0.03, 0.32, 0.07, 0.3, 0.07, Math.PI / 2);
    [-1, 1].forEach(function (sd) {
      ell(head, mat(0xffd970, { emissive: 0xcc9020, ei: 0.8 }), sd * 0.13, 0.06, 0.14, 0.04, 0.045, 0.03); });
    for (var i = -1; i <= 1; i++)
      ell(head, acc, i * 0.09, 0.26, -0.08, 0.05, 0.2, 0.09, -0.4, 0, i * 0.35);
    if (spec.crown) add(head, TOR, mat(0xc8ccd4, { metal: 0.8, rough: 0.3 }),
      0, 0.2, 0, 0.15, 0.15, 0.15, Math.PI / 2.2);
    parts.wingL = wing(g, -1, spec.body, 1.25, 0.62);
    parts.wingR = wing(g, 1, spec.body, 1.25, 0.62);
    var tailN = spec.longTail ? 5 : 3;
    for (var j = 0; j < tailN; j++) {
      var off = (j - (tailN - 1) / 2) * 0.14;
      tube(g, [[off * 0.4, 0.05, -0.3], [off, -0.35, -0.62], [off * 1.4, -0.62, -0.5]],
        0.055, j % 2 ? acc : m); }
    if (spec.eclipse) { var ec = grp(root, 0, 2.15, -0.75);
      ell(ec, mat(0x0c0c10, { rough: 1 }), 0, 0, 0, 0.52, 0.52, 0.1);
      add(ec, TOR, mat(0xffa050, { emissive: 0xff7a2e, ei: 1.4 }), 0, 0, 0.02,
        0.56, 0.56, 0.56);
      anim.push(function (t) { ec.rotation.z = t * 0.15; }); }
    anim.push(function (t) { g.position.y = 0.55 + Math.sin(t * 2.3) * 0.09;
      head.rotation.y = Math.sin(t * 1.4) * 0.2; });
    return g;
  }

  function scorpion() {
    var m = mat(spec.body, { rough: 0.6 });
    var g = grp(body, 0, 0, 0);
    ell(g, m, 0, 0.42, -0.15, 0.4, 0.3, 0.62);
    for (var i = 0; i < 4; i++) [-1, 1].forEach(function (sd) {
      seg(g, [sd * 0.3, 0.42, 0.25 - i * 0.3], [sd * 0.72, 0.3, 0.35 - i * 0.34], 0.055, 0.04, m);
      seg(g, [sd * 0.72, 0.3, 0.35 - i * 0.34], [sd * 0.85, 0.03, 0.45 - i * 0.36], 0.04, 0.025, m); });
    [-1, 1].forEach(function (sd) { // claws
      seg(g, [sd * 0.28, 0.5, 0.42], [sd * 0.58, 0.62, 0.72], 0.08, 0.06, m);
      ell(g, m, sd * 0.66, 0.68, 0.88, 0.16, 0.12, 0.24, 0, sd * 0.4);
      add(g, CONE, m, sd * 0.78, 0.72, 1.08, 0.07, 0.26, 0.07, Math.PI / 2.4, 0, sd * -0.5); });
    var tail = tube(g, [[0, 0.55, -0.7], [0, 1.05, -0.95], [0, 1.55, -0.7], [0, 1.72, -0.3]], 0.09, m);
    add(g, CONE, mat(0x6e3422), 0, 1.78, -0.18, 0.07, 0.3, 0.07, 2.2);
    parts.tail = tail;
    // human torso + head rising from scorpion body
    lathe(g, [[0.3, 0], [0.27, 0.4], [0.3, 0.68], [0.16, 0.82]], skinM, 0, 0.55, 0.28, 1, 1, 0.82);
    [-1, 1].forEach(function (sd) {
      seg(g, [sd * 0.3, 1.28, 0.28], [sd * 0.52, 0.85, 0.42], 0.08, 0.06, skinM);
      ell(g, skinM, sd * 0.54, 0.8, 0.45, 0.07, 0.08, 0.07); });
    var head = grp(g, 0, 1.58, 0.3); parts.head = head;
    ell(head, skinM, 0, 0, 0, 0.19, 0.23, 0.2);
    ell(head, hairM, 0, 0.11, -0.06, 0.21, 0.19, 0.2);
    anim.push(function (t) { tail.rotation.x = Math.sin(t * 2.0) * 0.07;
      head.rotation.y = Math.sin(t * 1.0) * 0.18; });
    return g;
  }

  function artefact() {
    var g = grp(body, 0, 0.35, 0);
    lathe(root, [[0.55, 0], [0.6, 0.06], [0.42, 0.16], [0.46, 0.24]],
      mat(0x4a4238, { rough: 0.9 }), 0, 0, 0); // stone pedestal
    if (spec.kind === 'cauldron') {
      lathe(g, [[0.12, 0.1], [0.52, 0.18], [0.66, 0.5], [0.58, 0.82], [0.64, 0.9], [0.5, 0.94]],
        mat(0x9a6e2e, { metal: 0.75, rough: 0.38 }), 0, 0.1, 0);
      add(g, TOR, mat(0xc9973f, { metal: 0.8, rough: 0.3 }), 0, 0.62, 0, 0.64, 0.64, 0.64, Math.PI / 2);
      [-1, 1].forEach(function (sd) {
        add(g, TOR, mat(0x9a6e2e, { metal: 0.75, rough: 0.4 }), sd * 0.68, 0.78, 0, 0.14, 0.14, 0.14, 0, Math.PI / 2);
        seg(g, [sd * 0.34, 0.28, 0.2], [sd * 0.4, 0.02, 0.26], 0.06, 0.045, mat(0x7a5626, { metal: 0.7 })); });
      ell(g, mat(0xffc860, { emissive: 0xffa030, ei: 1.2, opacity: 0.9 }), 0, 1.02, 0, 0.44, 0.12, 0.44);
    } else if (spec.kind === 'tablet') {
      var tb = ell(g, mat(0xc8a878, { rough: 0.9 }), 0, 0.75, 0, 0.5, 0.72, 0.16);
      tb.rotation.x = -0.08;
      for (var r = 0; r < 5; r++) for (var cix = 0; cix < 4; cix++)
        add(g, CONE, mat(0x8a6a42, { rough: 0.9 }),
          -0.3 + cix * 0.2 + (r % 2) * 0.05, 1.22 - r * 0.24, 0.17,
          0.045, 0.11, 0.03, Math.PI / 2, 0, (r + cix) % 3 * 0.7);
    } else if (spec.kind === 'feather') {
      var f = grp(g, 0, 0.75, 0); f.rotation.z = 0.5;
      ell(f, mat(0xd85a22, { rough: 0.7, emissive: 0xff6a1e, ei: 0.55 }), 0, 0.25, 0, 0.2, 0.62, 0.045);
      ell(f, mat(0xffc040, { rough: 0.7, emissive: 0xffa030, ei: 0.7 }), 0, 0.42, 0.02, 0.12, 0.42, 0.04);
      seg(f, [0, -0.55, 0], [0, 0.8, 0], 0.025, 0.012, mat(0xece2c8));
      anim.push(function (t) { f.rotation.z = 0.5 + Math.sin(t * 1.8) * 0.08; });
    } else if (spec.kind === 'mere') {
      var mr = lathe(g, [[0.09, 0], [0.13, 0.18], [0.3, 0.45], [0.34, 0.8], [0.22, 1.05], [0.02, 1.12]],
        mat(0x1e7a52, { rough: 0.28 }), 0, 0.15, 0, 1, 1, 0.42);
      mr.rotation.z = 0.35;
      add(g, TOR, mat(0xc8b088, { rough: 0.9 }), -0.2, 0.28, 0, 0.13, 0.13, 0.13, 0.4, 0, 0.35);
    }
    anim.push(function (t) { g.position.y = 0.35 + Math.sin(t * 1.9) * 0.05;
      g.rotation.y = Math.sin(t * 0.7) * 0.22; });
    return g;
  }

  function spell() {
    var g = grp(body, 0, 0, 0);
    if (spec.kind === 'mist-isle') {
      waterDisc(0x4a7a72);
      ell(g, mat(0x4d7a52, { rough: 0.95 }), 0, 0.22, -0.1, 0.62, 0.26, 0.5);
      [-0.4, -0.15, 0.18, 0.42].forEach(function (x, i) {
        add(g, CYLT, mat(0x8a8f88, { rough: 0.95 }), x, 0.55, -0.18 + (i % 2) * 0.16,
          0.11, 0.55 + (i % 3) * 0.12, 0.09, 0, 0, (i - 1.5) * 0.06); });
      [0.5, -0.55].forEach(function (x) {
        seg(g, [x, 0.3, 0.05], [x, 0.78, 0.05], 0.05, 0.035, mat(0x5e4630));
        ell(g, mat(0x3e6e3a, { rough: 0.95 }), x, 0.95, 0.05, 0.3, 0.28, 0.3);
        for (var i = 0; i < 6; i++) ell(g, mat(0xd84a2e, { rough: 0.6 }),
          x + Math.cos(i * 2.4) * 0.24, 0.88 + Math.sin(i * 3.1) * 0.16, 0.28, 0.045, 0.045, 0.045); });
      for (var mi = 0; mi < 4; mi++) {
        var mist = ell(g, mat(0xdfe8e2, { opacity: 0.42, rough: 1 }),
          (mi - 1.5) * 0.4, 0.32 + mi * 0.13, 0.34, 0.5, 0.14, 0.3);
        (function (mm, ph) { anim.push(function (t) {
          mm.position.x += Math.sin(t * 0.8 + ph) * 0.0016; }); })(mist, mi); }
    } else if (spec.kind === 'flood') {
      waterDisc(0x1e5a7a);
      var wave = tube(g, [[-0.75, 0.1, -0.3], [-0.55, 0.9, -0.32], [-0.05, 1.55, -0.3],
        [0.5, 1.5, -0.28], [0.72, 1.05, -0.26]], 0.3, mat(0x2e7aa8, { rough: 0.35, opacity: 0.94 }));
      ell(g, mat(0xeaf6fa, { rough: 0.6 }), 0.62, 1.28, -0.2, 0.34, 0.22, 0.3);
      anim.push(function (t) { wave.rotation.z = Math.sin(t * 1.6) * 0.05; });
      lathe(g, [[0.5, 0], [0.42, 0.35], [0.32, 0.65], [0.22, 0.92], [0.12, 1.12]],
        mat(0xb8845a, { rough: 0.9 }), 0.55, 0.05, -0.55, 1, 1, 1); // ziggurat steps
      var boat = grp(g, 0.15, 0.32, 0.42);
      lathe(boat, [[0.05, 0], [0.42, 0.08], [0.5, 0.26]], mat(0x7a5230, { rough: 0.9 }),
        0, 0, 0, 1.25, 1, 0.55);
      anim.push(function (t) { boat.position.y = 0.32 + Math.sin(t * 2.2) * 0.05;
        boat.rotation.z = Math.sin(t * 1.9) * 0.08; });
    } else if (spec.kind === 'winter') {
      ell(g, mat(0xeef4fa, { rough: 0.9 }), 0, 0.1, 0, 0.85, 0.18, 0.85);
      var vortex = grp(g, 0, 0.2, -0.15);
      for (var vi = 0; vi < 5; vi++) {
        var ring = add(vortex, TOR, mat(0xdceaf6, { opacity: 0.75, rough: 0.8 }),
          0, vi * 0.3, 0, 0.62 - vi * 0.07, 0.62 - vi * 0.07, 0.62 - vi * 0.07, Math.PI / 2);
        ring.scale.y = 0.35; }
      anim.push(function (t) { vortex.rotation.y = t * 1.5; });
      [-0.68, 0.7].forEach(function (x) {
        seg(g, [x, 0.1, 0.25], [x, 0.55, 0.25], 0.05, 0.04, mat(0x5e4630));
        add(g, CONE, mat(0x2e5238, { rough: 0.95 }), x, 0.95, 0.25, 0.3, 0.85, 0.3);
        add(g, CONE, mat(0xeef4fa, { rough: 0.9 }), x, 1.22, 0.25, 0.18, 0.4, 0.18); });
      lathe(g, [[0.34, 0], [0.36, 0.3], [0.05, 0.55]], mat(0x7a5a3a, { rough: 0.9 }),
        0.42, 0.12, 0.5, 1, 1, 0.85); // snow cabin
    } else if (spec.kind === 'eruption') {
      waterDisc(0x1e6a7a);
      lathe(g, [[0.85, 0], [0.62, 0.45], [0.4, 0.9], [0.26, 1.22], [0.3, 1.32]],
        mat(0x2c2628, { rough: 0.95 }), 0, 0.05, -0.15);
      ell(g, mat(0xff5a1e, { emissive: 0xff4a08, ei: 1.5 }), 0, 1.4, -0.15, 0.24, 0.1, 0.24);
      tube(g, [[0.1, 1.32, 0.05], [0.34, 0.85, 0.3], [0.55, 0.35, 0.52], [0.72, 0.12, 0.66]],
        0.09, mat(0xff6a22, { emissive: 0xff5208, ei: 1.3, rough: 0.5 }));
      tube(g, [[-0.12, 1.3, 0], [-0.4, 0.8, 0.24], [-0.62, 0.3, 0.44]],
        0.07, mat(0xff7a2e, { emissive: 0xff5208, ei: 1.2, rough: 0.5 }));
      for (var ei2 = 0; ei2 < 4; ei2++) {
        var puff = ell(g, mat(0x9aa0a4, { opacity: 0.55, rough: 1 }),
          (ei2 - 1.5) * 0.22, 1.75 + ei2 * 0.24, -0.2, 0.3 + ei2 * 0.07, 0.2, 0.3);
        (function (pp, ph) { anim.push(function (t) {
          pp.position.y = 1.75 + ph * 0.24 + Math.sin(t * 1.4 + ph) * 0.05; }); })(puff, ei2); }
    }
    return g;
  }

  function boat() {
    var g = grp(body, 0, 0, 0);
    if (spec.lavaWave) {
      var lw = tube(g, [[-0.9, 0.05, 0], [-0.4, 0.55, 0], [0.25, 0.72, 0], [0.85, 0.3, 0]],
        0.3, mat(0xd85a22, { emissive: 0xb83e08, ei: 0.8, rough: 0.5 }));
      anim.push(function (t) { lw.rotation.z = Math.sin(t * 1.8) * 0.04; });
    } else waterDisc(0x1e5a7a);
    var hull = grp(g, 0, spec.lavaWave ? 0.78 : 0.18, 0);
    lathe(hull, [[0.06, 0], [0.4, 0.1], [0.48, 0.3]], mat(0x7a5230, { rough: 0.9 }),
      0, 0, 0, 1.7, 1, 0.6);
    add(hull, CONE, mat(0x7a5230, { rough: 0.9 }), 0.82, 0.34, 0, 0.12, 0.42, 0.12, 0, 0, -0.7);
    add(hull, CONE, mat(0x7a5230, { rough: 0.9 }), -0.82, 0.34, 0, 0.12, 0.42, 0.12, 0, 0, 0.7);
    if (spec.sail) {
      seg(hull, [-0.1, 0.25, 0], [0.42, 1.75, 0], 0.035, 0.028, mat(0x6e4a2c));
      seg(hull, [-0.1, 0.25, 0], [-0.55, 0.4, 0], 0.03, 0.026, mat(0x6e4a2c));
      var sail = ell(hull, mat(0xf0e6d2, { rough: 0.9, side: true }),
        -0.02, 1.0, 0.02, 0.42, 0.72, 0.045, 0, 0, 0.32);
      anim.push(function (t) { sail.rotation.y = Math.sin(t * 1.7) * 0.1; });
    }
    var person = grp(hull, -0.25, 0.28, 0.12);
    lathe(person, [[0.26, 0], [0.24, 0.35], [0.2, 0.68], [0.12, 0.85]], clothM, 0, 0, 0, 1, 1, 0.82);
    var ph = grp(person, 0, 1.02, 0); parts.head = ph;
    ell(ph, skinM, 0, 0, 0, 0.17, 0.21, 0.18);
    ell(ph, hairM, 0, 0.09, -0.05, 0.19, 0.18, 0.18);
    if (spec.beard) ell(ph, hairM, 0, -0.22, 0.09, 0.15, 0.28, 0.12);
    if (spec.crown) add(ph, TOR, mat(0xd9a83f, { metal: 0.8, rough: 0.3 }),
      0, 0.18, 0, 0.15, 0.15, 0.15, Math.PI / 2);
    seg(person, [0.2, 0.68, 0], [0.42, 0.3, 0.12], 0.07, 0.055, skinM);
    if (spec.weapon) weapon(person, spec.weapon, 0.48, 0.45);
    anim.push(function (t) { hull.position.y = (spec.lavaWave ? 0.78 : 0.18) +
        Math.sin(t * 2.0) * 0.05;
      hull.rotation.z = Math.sin(t * 1.7) * 0.05;
      ph.rotation.x = spec.sail && !spec.lavaWave ? -0.35 : Math.sin(t) * 0.08; });
    return g;
  }

  if (spec.plan === 'humanoid') humanoid(false);
  else if (spec.plan === 'seated') humanoid(true);
  else if (spec.plan === 'quadruped') quadruped();
  else if (spec.plan === 'serpent') serpent();
  else if (spec.plan === 'bird') bird();
  else if (spec.plan === 'scorpion') scorpion();
  else if (spec.plan === 'artefact') artefact();
  else if (spec.plan === 'spell') spell();
  else if (spec.plan === 'boat') boat();
  aura(spec.aura || 0xffd890, 0.95, 1.5);
  var scale = RARITY_SCALE[card.rarity] * (card.type === 'Fusion' ? 1.09 : 1);
  root.scale.set(scale, scale, scale);
  root.userData = {
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); },
    parts: parts,
    meta: { id: id, rarity: card.rarity, scale: scale,
      height: 2.1 * scale, meshes: meshes, plan: spec.plan,
      research: RESEARCH[id] }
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
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
  });
  FACTIONS.forEach(function (f) {
    var set = CARDS.filter(function (c) { return c.faction === f; });
    if (set.length !== 8) problems.push(f + ' has ' + set.length + ' cards');
    RARITIES.forEach(function (r) {
      var n = set.filter(function (c) { return c.rarity === r; }).length;
      if (n !== 2) problems.push(f + ' ' + r + ' count ' + n); });
    if (!set.some(function (c) { return c.type === 'Spell' || c.type === 'Artefact'; }))
      problems.push(f + ' has no spell/artefact');
    var fus = FUSIONS.filter(function (x) { return x.home === f; });
    if (fus.length !== 2) problems.push(f + ' fusions ' + fus.length);
    if (!HERO_POWERS[f]) problems.push(f + ' no hero power');
    if (!VOICES[f]) problems.push(f + ' no voice');
  });
  FUSIONS.forEach(function (f) {
    if (!byId[f.id]) problems.push('fusion missing card ' + f.id);
    if (!byId[f.recipe[0]]) problems.push('fusion ' + f.id + ' home ingredient missing');
  });
  return problems;
}

return { FACTIONS: FACTIONS, RARITIES: RARITIES, TYPES: TYPES,
  KEYWORDS: KEYWORDS, CARDS: CARDS, byId: byId, FUSIONS: FUSIONS,
  HERO_POWERS: HERO_POWERS, VOICES: VOICES, ARENAS: ARENAS,
  RESEARCH: RESEARCH, MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  validateExpansion: validateExpansion };
});
