// Aether Duel — expansion: Canaanite (Ugaritic Baal Cycle).
// 8 faction cards (Common 2 / Rare 2 / Epic 2 / Legendary 2, incl. 1 Spell
// + 1 Artefact) + 2 cross-mythology Fusion cards. Same schema as cards.js;
// coordinator wires this module in (it does not modify data.js/cards.js).
// Rarity = gameplay prominence in the Baal Cycle, NOT theological rank:
// El/Asherah head the pantheon but are Epic support; Baal/Anat drive the
// story and are Legendary; Yam/Mot are Rare antagonists; the two Commons
// are their rain spell and sacred-tree artefact, so all six named deities
// appear as units.
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio inside 0.90-1.10 (validateExpansion() recomputes).
// fx keys reuse engine behaviour where exact (spellBolt, pull, lifesteal,
// laneAura, reviveCheap, zeusLane, multi2, freezeLane, revive3). One new
// fx, artAsherah (+1 HP to your Canaanite units), needs engine wiring;
// until then it must not be treated as an existing artefact passive.
//
// RESEARCH RULE (Gun): canonical forms researched before art/model.
// RESEARCH[id] records form/head/body/limbs/clothing/weapons/symbols/
// colours/variants/limits/mustNotChange. Full citations + honest limits
// (Ugarit is one northern city, not all Canaan; Yam/Mot have no surviving
// unambiguous portrait; Anat/El identifications are partly inferred) in
// docs/myth-canaanite.md. Fusion cards are invented combinations, labelled.
//
// Models: buildModel(id, THREE) -> THREE.Group, base y=0, faces +Z,
// userData {idle(t), parts, meta} matching models.js convention.
// No BoxGeometry anywhere; shaped lathe/ellipsoid/tube/segment forms only.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_CANAANITE = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTION = 'Canaanite';
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
var RAW = [
  // ---- Common (2): spell + artefact ----
  ['hujan-petir-zaphon','Hujan Petir Zaphon','Suara dari Jendela Istana','Canaanite','Common','Spell',3,0,0,7.0,
    '3 damage ke satu unit','spellBolt',['poison'],'spell-rain-lightning',0.42,
    'Jendela istana dibuka. Langit menjawab dengan hujan dan petir.'],
  ['pohon-suci-asherah','Pohon Suci Asherah','Pohon Kehidupan di Bukit','Canaanite','Common','Artefact',3,0,0,6.5,
    'Unit Canaanite-mu +1 HP','artAsherah',['buff','heal'],'artefact-sacred-tree',0.48,
    'Di bawah dahannya, yang lelah menemukan teduh untuk bertahan.'],

  // ---- Rare (2): the two antagonists, Sea and Death ----
  ['yam','Yam','Pangeran Laut, Hakim Sungai','Canaanite','Rare','Unit',4,3,5,2.0,
    'Arus hakim: tarik musuh ke jalurnya','pull',['pull'],'yam-sea-prince',0.38,
    'Laut menuntut takhta. Ombaknya datang menagih.'],
  ['mot','Mot','Kematian yang Tak Pernah Kenyang','Canaanite','Rare','Unit',4,4,4,1.6,
    'Hisap: sembuh sebesar damage','lifesteal',['lifesteal'],'mot-devourer',0.40,
    'Satu bibir di bumi, satu di langit. Semua jalan turun ke tenggorokannya.'],

  // ---- Epic (2): heads of the pantheon, support/control ----
  ['el','El','Bapa Tahun-Tahun, Lembu El','Canaanite','Epic','Unit',6,4,7,2.6,
    'Dewan dewa: unit segaris +1 ATK','laneAura',['buff'],'el-father',0.34,
    'Ia tidak berteriak. Dewan dewa diam karena ia sudah memutuskan.'],
  ['asherah','Asherah','Athirat, Ibu Para Dewa','Canaanite','Epic','Unit',5,3,6,2.6,
    'Ibu dewa: bangkitkan unit murah','reviveCheap',['revive','heal'],'asherah-mother',0.36,
    'Tujuh puluh dewa memanggilnya ibu. Yang jatuh pun ia panggil pulang.'],

  // ---- Legendary (2): protagonists of the Baal Cycle ----
  ['baal','Baal','Penunggang Awan, Raja Zaphon','Canaanite','Legendary','Unit',8,6,7,4.6,
    'Petir Zaphon: 3 damage ke satu jalur','zeusLane',['poison'],'baal-storm',0.34,
    'Ia mengalahkan Laut, turun ke Kematian, dan kembali membawa hujan.'],
  ['anat','Anat','Perawan Perang, Saudari Baal','Canaanite','Legendary','Unit',7,5,6,5.5,
    'Amuk perang: serang 2 target','multi2',['multi-attack','flying'],'anat-warrior',0.34,
    'Mot menggiling saudaranya. Anat menggiling Mot seperti gandum.'],

  // ---- Fusion (2, invented cross-mythology combinations) ----
  ['lotan-tujuh-kepala','Lotan Tujuh Kepala','Fusion Canaanite × Laut','Fusion','Epic','Fusion',6,4,7,3.6,
    'Lilitan tujuh kepala: bekukan jalur lawan','freezeLane',['freeze','root'],'lotan-serpent',0.42,
    'Ular berliku yang dulu dikalahkan Baal kini berliku untukmu.'],
  ['baal-bangkit','Baal Bangkit','Fusion Canaanite × Olympus','Fusion','Legendary','Fusion',8,6,8,4.0,
    'Bangkit sekali dengan 3 HP','revive3',['revive'],'baal-risen',0.36,
    'Matahari Shapash mengantarnya pulang. Hujan pun kembali.']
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

// Fusion recipes: one Canaanite ingredient + one existing card
// (cross-mythology by construction). Engine fallback as in cards.js:
// combined cost >= minCombinedCost, +1 energy. Lotan himself is canonical
// (Yam's seven-headed serpent); the fusion pairing is the invention.
// Baal Bangkit retells Anat/Shapash restoring Baal, paired with Phoenix.
var FUSIONS = [
  { id: 'lotan-tujuh-kepala', home: 'Canaanite', recipe: ['yam', 'scylla'], minCombinedCost: 6, energyCost: 1 },
  { id: 'baal-bangkit', home: 'Canaanite', recipe: ['anat', 'phoenix'], minCombinedCost: 8, energyCost: 1 }
].map(function (f) { f.card = byId[f.id]; return f; });

// Hero power (cost 2, benchmarked vs Zeus 3 dmg / Poseidon wave+heal /
// Hades token: rain = small lane damage + small crystal heal, neither
// half alone beats the benchmark it borrows from).
var HERO_POWERS = {
  Canaanite: { name: 'Hujan Zaphon', cost: 2, god: 'Baal', color: '#c98a2e',
    desc: 'Hujan: 1 damage ke unit musuh di satu jalur dan sembuhkan kristalmu terlemah 2. Jika jalur kosong: sembuhkan kristalmu terlemah 3.' }
};

// Voice profiles, audio.js VOICES-compatible {f:Hz, t:waveform} + character.
var VOICES = {
  Canaanite: { f: 139, t: 'triangle', character: 'cedar-and-bronze warmth, measured' },
  baal: { f: 98, t: 'sawtooth', character: 'thunder baritone, rider of clouds' },
  anat: { f: 220, t: 'square', character: 'fierce young alto, war-cry edge' },
  el: { f: 82, t: 'sine', character: 'aged patriarch bass, slow decree' },
  asherah: { f: 175, t: 'triangle', character: 'warm maternal contralto, unhurried' },
  mot: { f: 65, t: 'sine', character: 'hollow devouring whisper-bass' },
  yam: { f: 92, t: 'sine', character: 'deep sea rumble, judicial calm' }
};

// Arena theme spec in arenas.js palette format. Pillars integrated: same
// rim coordinates/footprint rules as arenas.js (lanes x -4.9/0/+4.9, three
// mirrored pillar pairs + brazier pair on two-step plinths sunk into the
// floor, never in a lane or before a crystal); only capital/motif/material
// change so readability and lane colours never change.
var ARENAS = {
  zaphon: { id: 'zaphon', name: 'Istana Gunung Zaphon', unlock: 'Menang melawan kubu Canaanite',
    sky: { low: [0.22,0.28,0.38], mid: [0.72,0.55,0.38], top: [0.98,0.82,0.58], sunDir: [-0.5,0.32,-0.8], sunCol: [1.0,0.78,0.48] },
    fog: { color: 0x4a4238, near: 42, far: 128 }, hemi: [0xffe4c0, 0x2a3038, 1.05],
    sun: [0xffd9a0, 2.9, -24, 20, -26], fill: [0x8ab4d8, 0.5],
    stone: { h: 36, s: 18, l: 42 }, marble: '#3e3a34', rock: { h: 32, s: 14, l: 30 },
    trim: 0xc98a2e, trimEmissive: 0x3a2405, rune: '255,205,130',
    heart: 0xffc85e, heartEmissive: 0xd88a1e, flame: 0xff9a3c, flameLight: 0xffa63c,
    clouds: 0xf0e2cc, cloudOpacity: 0.55, ambient: 'wisps', pillarH: 1.08, lintel: true,
    props: ['cedar palace facade with ONE open window behind opponent crystals (Baal sends thunder/rain through it)',
            'mountain band + wave band carved on plinth bases (Baal stele pedestal)',
            'distant sea strip and cedar silhouettes on rim rocks',
            'rain streak particles only during hero power / Baal arrival, never constant'],
    pillars: 'pale limestone pillars with cedar-wood capital beams, abstract bull-horn capital silhouette, wave-band plinths sunk into floor, bronze braziers; no readable Ugaritic cuneiform, no cult statue' }
};

// ---- Research sheet (Gun's rule). Sources cited fully in the doc.
var RESEARCH = {
 'hujan-petir-zaphon':{form:'Spell: Baal opens palace window on Mount Zaphon/Saphon and sends thunder/rain (Baal Cycle KTU 1.4)',head:'none (spell)',body:'storm cloud over cedar palace window, rain + one lightning bolt',limbs:'none',clothing:'none',weapons:'lightning as weather, not a held weapon',symbols:'cedar palace, mountain, rain',colours:'storm slate, cedar brown, lightning white-gold',variants:'Zaphon/Saphon/Zephon spellings',limits:'no deity portrait needed; weather event only',mustNotChange:'palace window + mountain + rain/lightning'},
 'pohon-suci-asherah':{form:'Artefact: asherah as sacred tree/pole beside sanctuary; tree = goddess symbol (Hestrin, Lachish ewer: sacred tree flanked by ibexes)',head:'none (artefact)',body:'stylised date-palm-like sacred tree, carved wooden pole form',limbs:'branches; two ibex silhouettes flanking',clothing:'none',weapons:'none',symbols:'sacred tree, ibex pair, hilltop shrine stones',colours:'cedar green, warm wood, sand',variants:'living tree vs carved pole vs figurine debated',limits:'debated whether pole IS goddess or symbol; label artefact, never claim settled',mustNotChange:'tree flanked by ibexes, no human figure'},
 yam:{form:'Yam (Yammu), Sea, Prince Yam / Judge Nahar (River); granted kingship by El, defeated by Baal with Kothar clubs Driver/Chaser',head:'NO surviving unambiguous portrait; dignified sea-prince human head is game interpretation',body:'robed figure rising from waves (interpretation)',limbs:'human arms, one raised in judgement',clothing:'deep-sea robe with wave band (artistic)',weapons:'none canonical; river staff is artistic, NEVER Poseidon trident',symbols:'waves, river current, undersea palace hint',colours:'deep teal, sea foam, bronze',variants:'Yamm/Yam, Nahar; Lotan is his serpent ally, not Yam himself',limits:'personification of Sea; do not merge with Lotan or Poseidon',mustNotChange:'sea + judgement pose, no trident, no serpent body'},
 mot:{form:'Mot (mt = Death itself), beloved of El; cosmic maw: one lip earth, one lip sky, tongue to stars; swallows Baal; Anat splits/winnows/burns/grinds him like grain',head:'NO unambiguous iconography; gaunt bearded giant head with vast open mouth is interpretation from text',body:'emaciated giant in dry cracked earth (interpretation)',limbs:'long human arms holding sceptres of bereavement and widowhood',clothing:'tattered dark robe (artistic)',weapons:'mouth/throat itself; two sceptres',symbols:'cracked dry earth, empty grain sieve hint, pit throne',colours:'bone, ash grey, drought ochre',variants:'Mot-and-Shar; seasonal drought reading is scholarly interpretation',limits:'not a skeleton, not Hades, no gore; hunger not horror caricature; no cult worship depiction',mustNotChange:'vast mouth + dry earth + two sceptres, never skeleton'},
 el:{form:'El, aged head of pantheon, Father of Years, Bull El, creator, dwells at source of two rivers; presides, rarely acts; grants Yam kingship and Baal palace',head:'aged bearded human, grey/white beard; conical crown in candidate statuette (uninscribed, identification inferred)',body:'seated enthroned patriarch, one hand raised in blessing/decree',limbs:'human arms; blessing hand raised',clothing:'long robe, sandals (candidate figurines)',weapons:'none; decree is his power',symbols:'bull beside throne (Bull El), two river streams at base',colours:'ivory, deep blue, bronze/gold leaf',variants:'Elyon Most High; bull imagery shared with Baal, keep bull small beside throne',limits:'no inscribed portrait; never bull-headed, never Yahweh depiction',mustNotChange:'aged beard + seated + raised hand + bull + two rivers'},
 asherah:{form:'Asherah/Athirat, consort of El, mother of seventy gods, Lady Athirat of the Sea; persuades El to grant Baal palace',head:'mature dignified woman, Hathor-style wig in Ugarit gold pendants (identification debated)',body:'standing matriarch in long dress',limbs:'human arms, one holding sacred-tree branch',clothing:'long patterned dress, modest (artistic; fertility figurines NOT copied)',weapons:'none; intercession is her power',symbols:'sacred tree/date palm, lioness at feet, sea hint',colours:'warm gold, palm green, sea teal accent',variants:'Athirat/Elat; Yahweh-consort inscriptions disputed, not depicted',limits:'no sexualised fertility form, no nursing figurine copy, dignified mother',mustNotChange:'mature matriarch + tree branch + lioness, modest dress'},
 baal:{form:'Baal Hadad, storm/rain king, Rider/Charioteer of Clouds, son of Dagan in epithet (El son elsewhere); defeats Yam, dies to Mot, returns',head:'bearded human, horned helmet/headdress, braided locks (Baal au foudre stele, Louvre AO 15775)',body:'striding muscular human on mountain-and-sea pedestal',limbs:'right arm raised with club/mace, left holds plant-branching lightning spear point-down',clothing:'striped kilt, wide belt, curved dagger at belt',weapons:'raised club + lightning/vegetation spear; Kothar clubs vs Yam',symbols:'horned helmet, lightning spear, mountain+wave base, bull association',colours:'bronze, limestone, storm gold',variants:'Baal-Zaphon Egyptian dress was-sceptre (Mami stele) not used; stele has NO inscription, ID by emblems',limits:'not Zeus (no Greek himation/eagle), not demon Bael/Beelzebub, bull is association not his body',mustNotChange:'horned helmet + raised club + branching lightning spear + kilt/dagger + mountain-sea base'},
 anat:{form:'Anat, Baal sister/ally, war and hunt, btlt maiden; avenges Baal on Mot; winged in texts; Egyptian New Kingdom atef crown + spear/shield',head:'young woman, atef crown (Egyptian depiction) OR horned helmet (possible Ugarit seal); card uses atef, labelled Egyptian form',body:'athletic young warrior woman, wings from textual description',limbs:'human arms: spear + shield; fenestrated axe variant',clothing:'war dress/armour, modest (artistic)',weapons:'spear and shield (inscribed Egyptian stela BM 191 tradition)',symbols:'atef crown, wings, shield',colours:'bronze, crimson accent, white atef',variants:'Anath/Anatu; Astarte confusion in uninscribed figurines; fertility reading no longer consensus',limits:'no blood/gore wading scene, no severed heads/hands, no sexualised form; virgin = maiden status not purity claim',mustNotChange:'young warrior + atef + spear/shield + wings, no gore'},
 'lotan-tujuh-kepala':{form:'INVENTED fusion pairing; Lotan canonical: fleeing/twisting serpent, tyrant with seven heads, Yam ally, smitten by Baal/Anat lists',head:'SEVEN serpent heads exactly, counted',body:'long coiled sea serpent in waves',limbs:'fins, no legs',clothing:'none',weapons:'seven jaws',symbols:'sea waves',colours:'sea teal, foam',variants:'Litan/Lotan, Leviathan cognate',limits:'labelled fusion; seven heads is canonical, pairing with Scylla invented',mustNotChange:'exactly seven heads, serpent in sea'},
 'baal-bangkit':{form:'INVENTED fusion form; canonical return: Anat destroys Mot, Shapash sun goddess helps Baal return, rain resumes',head:'Baal horned helmet as base card',body:'Baal striding, sun disc of Shapash behind, rain falling',limbs:'raised club, lightning spear',clothing:'striped kilt, dagger belt',weapons:'club + lightning spear',symbols:'sun disc, rain, green shoots',colours:'storm gold, sun amber, rain slate',variants:'seasonal reading labelled interpretation',limits:'labelled fusion invention; Shapash as sun disc only, no second portrait',mustNotChange:'Baal stele form + sun disc + rain'}
};

// ---- 2D art specs: flat painted panel, no baked text, one subject,
// one light source, restrained glow (BLUEPRINT anti-AI-slop rules).
var ART_SPECS = {
 'hujan-petir-zaphon':{composition:'cedar palace window on mountain peak, storm cloud breaking, diagonal rain, single lightning bolt to sea below; no figure',palette:'slate, cedar brown, gold-white bolt',focus:'window + bolt',mustNot:'no Zeus, no readable cuneiform, no extra bolts'},
 'pohon-suci-asherah':{composition:'stylised sacred palm-tree centred on hilltop stones, two ibexes flanking symmetrically, dawn light',palette:'palm green, warm wood, sand',focus:'tree crown',mustNot:'no human goddess, no altar sacrifice scene'},
 yam:{composition:'sea-prince rising waist-high from judge-like waves, one hand raised, undersea palace arches behind foam',palette:'deep teal, foam white, bronze',focus:'raised hand + face',mustNot:'no trident, no serpent body, no Poseidon beard-crown copy'},
 mot:{composition:'gaunt giant seated on pit edge in cracked dry plain, vast open mouth in profile shadow, two sceptres planted, empty sieve at feet',palette:'bone, ash, drought ochre',focus:'mouth + sceptres',mustNot:'no skeleton, no gore, no Hades helm'},
 el:{composition:'aged bearded patriarch seated frontal on throne, right hand raised, small bull beside throne, two river streams curling from base',palette:'ivory, deep blue, gold',focus:'beard + raised hand',mustNot:'no bull head, no lightning, no young face'},
 asherah:{composition:'mature matriarch standing by sacred palm, branch in hand, lioness at feet, sea strip behind',palette:'gold, palm green, teal',focus:'face + branch',mustNot:'no nudity/sexualised fertility pose, no nursing scene'},
 baal:{composition:'striding storm god three-quarter, club raised overhead, branching lightning spear planted, mountain-and-wave pedestal, small king figure omitted for readability',palette:'bronze, limestone, storm gold',focus:'raised club + horned helmet',mustNot:'no eagle, no Greek dress, no bull body, no demon horns'},
 anat:{composition:'young winged warrior mid-stride, atef crown, spear forward, shield on arm, battlefield banners far behind, clean ground',palette:'bronze, crimson, white atef',focus:'atef + spear',mustNot:'no blood, no severed heads, no pin-up armour'},
 'lotan-tujuh-kepala':{composition:'coiled sea serpent, seven heads fanned and countable, waves breaking on coil',palette:'teal, foam, dark green',focus:'seven-head fan',mustNot:'not six or eight heads, no dragon wings'},
 'baal-bangkit':{composition:'Baal stele pose under large sun disc, rain falling, green shoots at pedestal, clouds parting',palette:'gold, amber, slate rain',focus:'sun disc + raised club',mustNot:'no phoenix bird body, no resurrection tomb scene'}
};

var MODEL_SPECS = {
 'hujan-petir-zaphon':{archetype:'spell-rain',cloud:0x4a5566,rain:0x9fd4ff,bolt:0xffd98a,cedar:0x6a4a2e},
 'pohon-suci-asherah':{archetype:'artefact-tree',trunk:0x6a4a2e,leaf:0x3e7a44,ibex:0xb89a72,stone:0x9a8a72},
 yam:{archetype:'humanoid',skin:0xc89878,garment:0x1e5a6e,hair:0x2a2018,bulk:1.05,accessories:['waveBase','riverStaff','waveCrown','beard']},
 mot:{archetype:'humanoid',skin:0xcbb89a,garment:0x3a3630,hair:0x8a8074,bulk:0.92,accessories:['maw','twoSceptres','crackedBase','beard']},
 el:{archetype:'humanoid',skin:0xd8b090,garment:0x2e4a6e,hair:0xe8e2d4,bulk:1.1,seated:true,accessories:['conicalCrown','beard','bull','twoRivers','blessingHand']},
 asherah:{archetype:'humanoid',skin:0xd8a878,garment:0x8a6a2e,hair:0x2a1c12,bulk:1.0,female:true,accessories:['diadem','treeBranch','lioness','longDress']},
 baal:{archetype:'humanoid',skin:0xc88858,garment:0x7a3a2e,hair:0x2a1c12,bulk:1.22,accessories:['hornedHelmet','club','lightningSpear','kilt','dagger','beard','mountainSeaBase']},
 anat:{archetype:'humanoid',skin:0xd8a878,garment:0x8a2e2e,hair:0x1e140e,bulk:0.95,female:true,accessories:['atef','wings','spear','shield']},
 'lotan-tujuh-kepala':{archetype:'serpent7',scales:0x2e6a62,belly:0x9fd4c8,bulk:1.25},
 'baal-bangkit':{archetype:'humanoid',skin:0xc88858,garment:0x7a3a2e,hair:0x2a1c12,bulk:1.22,accessories:['hornedHelmet','club','lightningSpear','kilt','dagger','beard','sunDisc','rain']}
};

// ---- balance helpers ----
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
function validateExpansion() {
  var problems = [], seen = {}, counts = {}, types = {};
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!RESEARCH[c.id]) problems.push(c.id + ' missing research');
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    if (c.faction === FACTION) {
      counts[c.rarity] = (counts[c.rarity] || 0) + 1;
      types[c.type] = (types[c.type] || 0) + 1;
    }
  });
  RARITIES.forEach(function (r) {
    if (counts[r] !== 2) problems.push('Canaanite ' + r + ' count ' + (counts[r] || 0));
  });
  if (types.Spell !== 1) problems.push('Canaanite spell count ' + (types.Spell || 0));
  if (types.Artefact !== 1) problems.push('Canaanite artefact count ' + (types.Artefact || 0));
  if (types.Unit !== 6) problems.push('Canaanite unit count ' + (types.Unit || 0));
  if (FUSIONS.length !== 2) problems.push('fusion count ' + FUSIONS.length);
  FUSIONS.forEach(function (f) {
    if (!byId[f.id]) problems.push('fusion missing card ' + f.id);
    if (!byId[f.recipe[0]]) problems.push('fusion ' + f.id + ' home ingredient missing');
  });
  if (!HERO_POWERS[FACTION]) problems.push('no hero power');
  if (!VOICES[FACTION]) problems.push('no voice');
  if (!ARENAS.zaphon) problems.push('no arena');
  return problems;
}

// ---- procedural 3D builders (no boxes; ellipsoid/lathe/tube/segment) ----
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) return null;
  var anim = [], parts = {};
  var root = new THREE.Group(); root.name = 'myth-' + id;
  function mat(color, o) {
    o = o || {};
    var p = { color: color, roughness: o.rough != null ? o.rough : 0.65,
              metalness: o.metal || 0 };
    if (o.emissive) { p.emissive = o.emissive; p.emissiveIntensity = o.ei != null ? o.ei : 0.8; }
    if (o.opacity != null && o.opacity < 1) { p.transparent = true; p.opacity = o.opacity; }
    if (o.side) p.side = THREE.DoubleSide;
    return new THREE.MeshStandardMaterial(p);
  }
  var SPH = new THREE.SphereGeometry(1, 18, 13);
  var CONE = new THREE.ConeGeometry(1, 1, 14);
  var TOR = new THREE.TorusGeometry(1, 0.09, 9, 40);
  function mesh(parent, geo, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.scale.set(sx != null ? sx : 1, sy != null ? sy : 1, sz != null ? sz : 1);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  }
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
  var BRONZE = mat(0xa8743a, { metal: 0.8, rough: 0.38 });
  var STEEL = mat(0xb8c2cc, { metal: 0.85, rough: 0.3 });
  var DARK = mat(0x241e1a, { rough: 0.85 });
  var BONE = mat(0xe8ddc4, { rough: 0.8 });

  function baseDisc(color, r) {
    var b = lathe(root, [[0.01,0],[r,0],[r*0.92,0.09],[r*0.7,0.14],[0.01,0.14]], mat(color,{rough:0.9}), 0, 0, 0, 1);
    parts.base = b; return b;
  }
  function waves(y, color, n, spread) {
    var wm = mat(color, { rough: 0.35, emissive: color, ei: 0.12 });
    var g = grp(root, 0, y, 0);
    for (var i = 0; i < (n || 9); i++) {
      var a = i / (n || 9) * Math.PI * 2;
      ell(g, wm, Math.cos(a) * spread, 0.05 + (i % 3) * 0.04, Math.sin(a) * spread,
          0.34, 0.10, 0.18, 0, -a, 0.25);
    }
    sway(g, 'y', 0.08, 1.1); return g;
  }
  function wings(p, color, scale) {
    var out = [];
    [-1, 1].forEach(function (s) {
      var w = grp(p, s * 0.16, 1.30, -0.16);
      var fm = mat(color, { rough: 0.9 });
      for (var i = 0; i < 7; i++) {
        var f = i / 6;
        ell(w, fm, s * (0.22 + f * 0.62), 0.36 - f * 0.30, -0.05 - f * 0.10,
            0.34 - f * 0.10, 0.075, 0.16, 0, s * 0.35, s * (0.78 - f * 0.55));
        ell(w, fm, s * (0.16 + f * 0.48), 0.17 - f * 0.34, -0.10 - f * 0.08,
            0.28 - f * 0.08, 0.065, 0.14, 0, s * 0.3, s * (0.45 - f * 0.5));
      }
      w.scale.setScalar(scale || 1); out.push(w);
      sway(w, 'z', 0.10, 1.8, s > 0 ? 0 : 0.4);
    });
    parts.wingL = out[0]; parts.wingR = out[1]; return out;
  }
  function quadruped(x, z, scale, bodyColor, headKind) {
    var g = grp(root, x, 0.10, z, 0, x < 0 ? 0.5 : -0.5, 0);
    var bm = mat(bodyColor, { rough: 0.9 });
    ell(g, bm, 0, 0.34, 0, 0.42, 0.26, 0.24);
    ell(g, bm, 0.42, 0.48, 0, 0.20, 0.18, 0.17);
    ell(g, bm, 0.58, 0.40, 0, 0.13, 0.11, 0.12);
    [-0.26, 0.26].forEach(function (lx) {
      [-0.13, 0.13].forEach(function (lz) { seg(g, lx, 0.28, lz, lx, 0.02, lz, 0.055, bm); });
    });
    tube(g, [[-0.40,0.44,0],[-0.58,0.30,0.06],[-0.60,0.08,0.10]], 0.035, bm);
    if (headKind === 'bull' || headKind === 'ibex') {
      [-1, 1].forEach(function (s) {
        tube(g, [[0.42,0.62,s*0.10],[0.40,0.82,s*0.26],[0.52,0.92,s*0.34]], 0.035, BONE);
        ell(g, DARK, 0.56, 0.52, s * 0.10, 0.035, 0.035, 0.035);
      });
    } else { // lioness: round ears, no mane
      [-1, 1].forEach(function (s) {
        ell(g, bm, 0.36, 0.66, s * 0.11, 0.07, 0.07, 0.04);
        ell(g, DARK, 0.58, 0.52, s * 0.08, 0.032, 0.032, 0.032);
      });
    }
    g.scale.setScalar(scale); bob(g, 0.012, 1.4, x); return g;
  }

  function humanoid() {
    var skin = mat(spec.skin, { rough: 0.6 });
    var garment = mat(spec.garment, { rough: 0.85 });
    var hairM = mat(spec.hair, { rough: 0.9 });
    var bulk = spec.bulk || 1;
    var inner = grp(root, 0, 0, 0); parts.inner = inner;
    var seated = !!spec.seated;
    var hipY = seated ? 0.62 : 0.86;
    if (seated) { // throne: lathe seat + back, no boxes
      lathe(inner, [[0.01,0.08],[0.52,0.08],[0.46,0.55],[0.52,0.62],[0.01,0.62]],
            mat(0x6a5a42,{rough:0.8}), 0, 0, -0.05, 1);
      ell(inner, mat(0x6a5a42,{rough:0.8}), 0, 1.05, -0.42, 0.52, 0.72, 0.14);
      mesh(inner, TOR, GOLD, 0, 1.62, -0.40, 0.42, 0.42, 0.42);
    }
    // robe / kilt / dress skirt
    var kilt = spec.accessories.indexOf('kilt') >= 0;
    lathe(inner, kilt ? [[0.01,hipY-0.42],[0.40*bulk,hipY-0.42],[0.34*bulk,hipY],[0.01,hipY]]
                      : [[0.01,0.10],[0.50*bulk,0.10],[0.36*bulk,hipY],[0.01,hipY]],
          garment, 0, 0, 0, 1);
    if (kilt) { // striped bands + bare legs, striding
      [0.16, 0.30].forEach(function (dy) {
        mesh(inner, TOR, GOLD, 0, hipY - dy, 0, 0.38*bulk, 0.38*bulk, 0.38*bulk, Math.PI/2);
      });
      seg(inner, -0.16, hipY-0.36, 0.05, -0.30, 0.10, 0.22, 0.105*bulk, skin);
      seg(inner, 0.16, hipY-0.36, -0.05, 0.34, 0.10, -0.18, 0.105*bulk, skin);
      ell(inner, skin, -0.32, 0.08, 0.30, 0.09, 0.05, 0.16);
      ell(inner, skin, 0.36, 0.08, -0.24, 0.09, 0.05, 0.16);
    }
    // torso + belt + collar
    ell(inner, garment, 0, hipY + 0.34, 0, 0.36*bulk, 0.42, 0.26*bulk);
    mesh(inner, TOR, BRONZE, 0, hipY + 0.04, 0, 0.35*bulk, 0.35*bulk, 0.35*bulk, Math.PI/2);
    mesh(inner, TOR, GOLD, 0, hipY + 0.62, 0.06, 0.24, 0.24, 0.24, Math.PI/2.4);
    // head, hair, beard, eyes
    var head = grp(inner, 0, hipY + 0.92, 0); parts.head = head;
    ell(head, skin, 0, 0, 0, 0.21, 0.25, 0.21);
    ell(head, hairM, 0, 0.10, -0.07, 0.23, 0.20, 0.22);
    if (spec.female) { // long hair down back
      ell(head, hairM, 0, -0.34, -0.16, 0.20, 0.42, 0.11);
    }
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.075, 0.02, 0.195, 0.028, 0.035, 0.02);
    });
    if (spec.accessories.indexOf('beard') >= 0) {
      var beardLen = id === 'el' ? 0.52 : 0.34;
      mesh(head, CONE, hairM, 0, -0.22 - beardLen/2, 0.13, 0.17, beardLen, 0.13, Math.PI);
      ell(head, hairM, 0, -0.16, 0.16, 0.16, 0.12, 0.10);
    }
    sway(head, 'y', 0.07, 0.9);
    // arms by pose
    function arm(side, ex, ey, ez, hx, hy, hz) {
      var g = grp(inner, side * 0.34 * bulk, hipY + 0.58, 0);
      seg(g, 0, 0, 0, ex - side*0.34*bulk, ey - (hipY+0.58), ez, 0.085*bulk, skin);
      seg(g, ex - side*0.34*bulk, ey - (hipY+0.58), ez,
             hx - side*0.34*bulk, hy - (hipY+0.58), hz, 0.075*bulk, skin);
      ell(g, skin, hx - side*0.34*bulk, hy - (hipY+0.58), hz, 0.085, 0.095, 0.085);
      mesh(g, TOR, GOLD, ex - side*0.34*bulk, ey - (hipY+0.58), ez, 0.10, 0.10, 0.10, Math.PI/2);
      sway(g, 'z', 0.045, 1.5, side);
      return g;
    }
    var raised = (id === 'baal' || id === 'baal-bangkit' || id === 'yam' || id === 'el');
    parts.armR = arm(1, 0.62, hipY+0.78, 0.10, raised ? 0.72 : 0.66, raised ? hipY+1.28 : hipY+0.30, 0.24);
    parts.armL = arm(-1, -0.62, hipY+0.70, 0.10, -0.68, hipY+0.28, 0.26);

    spec.accessories.forEach(function (acc) {
      if (acc === 'hornedHelmet') {
        mesh(head, CONE, BRONZE, 0, 0.34, -0.02, 0.24, 0.52, 0.24);
        [-1, 1].forEach(function (s) {
          tube(head, [[s*0.18,0.22,0],[s*0.42,0.34,0],[s*0.48,0.58,0.04]], 0.045, BONE);
          tube(head, [[s*0.16,-0.05,-0.10],[s*0.24,-0.42,-0.14]], 0.05, hairM); // braided lock
        });
      } else if (acc === 'atef') { // tall white crown + side feathers (Egyptian form)
        ell(head, BONE, 0, 0.48, -0.02, 0.17, 0.42, 0.17);
        ell(head, mat(0xc84a3a,{rough:0.6}), 0, 0.86, -0.02, 0.09, 0.12, 0.09);
        [-1, 1].forEach(function (s) {
          ell(head, BONE, s*0.26, 0.44, -0.06, 0.07, 0.44, 0.05, 0, 0, s*0.18);
        });
        mesh(head, TOR, GOLD, 0, 0.16, 0, 0.22, 0.22, 0.22, Math.PI/2);
      } else if (acc === 'conicalCrown') {
        mesh(head, CONE, GOLD, 0, 0.40, -0.02, 0.23, 0.58, 0.23);
      } else if (acc === 'diadem') {
        mesh(head, TOR, GOLD, 0, 0.20, 0, 0.23, 0.23, 0.23, Math.PI/2.15);
        ell(head, GOLD, 0, 0.30, 0.20, 0.06, 0.08, 0.04);
      } else if (acc === 'waveCrown') {
        for (var i = -2; i <= 2; i++)
          ell(head, mat(0x2e8aa8,{rough:0.4}), i*0.11, 0.30 + (2-Math.abs(i))*0.05, -0.02,
              0.075, 0.16, 0.075, 0, 0, i*0.22);
      } else if (acc === 'maw') { // vast open mouth: dark oval + lip torus + jaw
        ell(head, mat(0x1a0f0c,{rough:1}), 0, -0.10, 0.17, 0.15, 0.19, 0.08);
        mesh(head, TOR, mat(0x8a6a58,{rough:0.8}), 0, -0.10, 0.20, 0.16, 0.20, 0.16);
        parts.jaw = ell(head, skin, 0, -0.34, 0.10, 0.16, 0.09, 0.15);
        anim.push(function (t) { parts.jaw.position.y = -0.34 + Math.sin(t*1.3)*0.025; });
      } else if (acc === 'club') { // raised right hand
        var cg = grp(inner, 0.72, hipY + 1.28, 0.24);
        seg(cg, 0, -0.12, 0, 0.16, 0.42, 0.02, 0.055, mat(0x5a3d22,{rough:0.85}));
        ell(cg, BRONZE, 0.20, 0.55, 0.02, 0.15, 0.22, 0.15);
        parts.weapon = cg; sway(cg, 'z', 0.06, 1.6);
      } else if (acc === 'lightningSpear') { // left hand, point down, branching
        var lg = grp(inner, -0.68, hipY + 0.28, 0.26);
        var boltM = mat(0xffd98a, { emissive: 0xffb43c, ei: 1.1, rough: 0.3 });
        tube(lg, [[0,0.55,0],[0.06,0.15,0],[-0.05,-0.35,0],[0.03,-0.85,0]], 0.035, boltM);
        tube(lg, [[0.02,0.30,0],[0.26,0.52,0.06]], 0.022, boltM);   // branch like plant
        tube(lg, [[-0.02,-0.05,0],[-0.24,0.16,-0.04]], 0.022, boltM);
        mesh(lg, CONE, boltM, 0.03, -0.98, 0, 0.09, 0.26, 0.09, Math.PI);
        parts.aura = lg; bob(lg, 0.02, 2.2);
      } else if (acc === 'dagger') {
        seg(inner, 0.30, hipY+0.02, 0.24, 0.48, hipY-0.28, 0.28, 0.035, GOLD);
        ell(inner, BRONZE, 0.28, hipY+0.06, 0.24, 0.06, 0.06, 0.06);
      } else if (acc === 'spear') {
        var sg = grp(inner, 0.66, hipY + 0.30, 0.24);
        seg(sg, 0, -0.75, 0, 0.10, 0.95, 0.06, 0.035, mat(0x5a3d22,{rough:0.85}));
        mesh(sg, CONE, STEEL, 0.11, 1.10, 0.07, 0.07, 0.30, 0.07);
        parts.weapon = sg; sway(sg, 'z', 0.05, 1.7);
      } else if (acc === 'shield') {
        var sh = ell(inner, BRONZE, -0.72, hipY + 0.34, 0.30, 0.34, 0.46, 0.09);
        ell(inner, GOLD, -0.72, hipY + 0.34, 0.40, 0.12, 0.16, 0.05);
        parts.shield = sh;
      } else if (acc === 'wings') {
        wings(inner, 0xe8ddc4, 0.95);
      } else if (acc === 'riverStaff') { // NOT a trident: single wave-crest staff
        var rg = grp(inner, -0.68, hipY + 0.28, 0.26);
        seg(rg, 0, -0.80, 0, 0, 0.85, 0, 0.04, mat(0x3d5a4a,{rough:0.8}));
        ell(rg, mat(0x2e8aa8,{rough:0.35,emissive:0x1e6a8a,ei:0.5}), 0, 1.02, 0, 0.16, 0.22, 0.10, 0, 0, 0.5);
        parts.weapon = rg;
      } else if (acc === 'twoSceptres') {
        [0.66, -0.68].forEach(function (x, i) {
          var pg = grp(inner, x, hipY + 0.30, 0.25);
          seg(pg, 0, -0.85, 0, 0, 0.70, 0, 0.035, DARK);
          ell(pg, i ? BONE : mat(0x8a8074,{rough:0.8}), 0, 0.86, 0, 0.10, 0.16, 0.10);
        });
      } else if (acc === 'treeBranch') {
        var tg = grp(inner, 0.66, hipY + 0.30, 0.24);
        tube(tg, [[0,-0.25,0],[0.05,0.30,0],[0.02,0.72,0.04]], 0.035, mat(0x5a3d22,{rough:0.9}));
        for (var j = 0; j < 7; j++) {
          var a = j / 7 * Math.PI * 2;
          ell(tg, mat(0x3e7a44,{rough:0.9}), Math.cos(a)*0.20, 0.82 + (j%3)*0.09,
              Math.sin(a)*0.20, 0.20, 0.06, 0.09, 0, -a, 0.6);
        }
        parts.weapon = tg; sway(tg, 'z', 0.05, 1.2);
      } else if (acc === 'bull') {
        parts.bull = quadruped(0.78, 0.28, 0.72, 0x7a5a3e, 'bull');
      } else if (acc === 'lioness') {
        parts.lioness = quadruped(0.72, 0.34, 0.66, 0xc8a05e, 'lioness');
      } else if (acc === 'twoRivers') {
        [-1, 1].forEach(function (s) {
          tube(root, [[s*0.18,0.16,0.30],[s*0.55,0.10,0.62],[s*0.85,0.08,0.95]],
               0.055, mat(0x2e8aa8,{rough:0.3,emissive:0x1e5a7a,ei:0.4}));
        });
      } else if (acc === 'waveBase') {
        waves(0.06, 0x2e8aa8, 10, 0.62);
      } else if (acc === 'crackedBase') {
        for (var k = 0; k < 8; k++) {
          var aa = k / 8 * Math.PI * 2;
          ell(root, mat(0xa88a5e,{rough:1}), Math.cos(aa)*0.58, 0.07, Math.sin(aa)*0.58,
              0.30, 0.06, 0.22, 0, -aa, 0.12);
        }
        tube(root, [[-0.7,0.12,0.3],[-0.2,0.13,0.42],[0.3,0.12,0.30],[0.72,0.13,0.48]], 0.018, DARK);
      } else if (acc === 'mountainSeaBase') { // stele pedestal: peaks + waves
        [-0.45, 0, 0.45].forEach(function (x, i) {
          mesh(root, CONE, mat(0x8a7a62,{rough:0.95}), x, 0.16, -0.34, 0.34, 0.34 + (i===1?0.14:0), 0.30);
        });
        waves(0.03, 0x2e6a8a, 8, 0.70);
      } else if (acc === 'sunDisc') { // Shapash disc behind
        var sd = grp(inner, 0, hipY + 1.05, -0.48);
        ell(sd, mat(0xffc85e,{emissive:0xd88a1e,ei:0.9,rough:0.35}), 0, 0, 0, 0.62, 0.62, 0.08);
        mesh(sd, TOR, GOLD, 0, 0, 0.04, 0.66, 0.66, 0.66);
        parts.aura = sd; bob(sd, 0.03, 1.1);
      } else if (acc === 'rain') {
        particles(root, 60, 0x9fd4ff, 0.045, 0.85, 1.9, 0.25);
      }
    });
    bob(inner, 0.018, 1.5);
    return inner;
  }

  if (spec.archetype === 'spell-rain') {
    baseDisc(0x6a5a42, 0.85);
    // cedar palace: lathe towers + window glow (no boxes)
    [-0.42, 0.42].forEach(function (x) {
      lathe(root, [[0.01,0.10],[0.30,0.10],[0.24,0.95],[0.30,1.05],[0.01,1.05]],
            mat(spec.cedar,{rough:0.9}), x, 0, -0.18, 1);
    });
    ell(root, mat(0xffd98a,{emissive:0xffb43c,ei:1.2}), 0, 0.78, -0.10, 0.20, 0.30, 0.10);
    mesh(root, CONE, mat(0x8a7a62,{rough:0.95}), 0, 0.30, -0.42, 0.85, 0.65, 0.55);
    var cloud = grp(root, 0, 1.78, 0); parts.inner = cloud;
    var cm = mat(spec.cloud, { rough: 1 });
    [[-0.45,0,0,0.48],[0,0.14,0,0.62],[0.48,0.02,0,0.50],[0.1,-0.12,0.22,0.44]].forEach(function (q) {
      ell(cloud, cm, q[0], q[1], q[2], q[3], q[3]*0.55, q[3]*0.8);
    });
    bob(cloud, 0.04, 0.9);
    var boltM = mat(spec.bolt, { emissive: 0xffb43c, ei: 1.3, rough: 0.3 });
    tube(root, [[0.18,1.62,0.28],[0.02,1.18,0.34],[0.22,0.92,0.30],[0.02,0.48,0.38]], 0.045, boltM);
    for (var i = 0; i < 14; i++) {
      var x = -0.75 + (i % 7) * 0.25, z = 0.30 + Math.floor(i/7) * 0.28;
      seg(root, x, 1.55, z, x - 0.14, 0.95, z, 0.014, mat(spec.rain,{rough:0.3,emissive:0x5aa8d8,ei:0.5}));
    }
    particles(root, 36, 0x9fd4ff, 0.04, 0.8, 1.5, 0.3);
  } else if (spec.archetype === 'artefact-tree') {
    baseDisc(spec.stone, 0.90);
    var tree = grp(root, 0, 0.10, -0.05); parts.inner = tree;
    tube(tree, [[0,0,0],[0.06,0.55,0],[-0.03,1.05,0.03]], 0.11, mat(spec.trunk,{rough:0.95}));
    var leafM = mat(spec.leaf, { rough: 0.9 });
    for (var j = 0; j < 11; j++) { // date-palm fronds
      var a = j / 11 * Math.PI * 2;
      tube(tree, [[-0.03,1.08,0.03],
                  [Math.cos(a)*0.42,1.42,Math.sin(a)*0.42],
                  [Math.cos(a)*0.78,1.22,Math.sin(a)*0.78]], 0.035, leafM);
      ell(tree, leafM, Math.cos(a)*0.62, 1.34, Math.sin(a)*0.62, 0.30, 0.06, 0.11, 0, -a, 0.45);
    }
    for (var d = 0; d < 6; d++) // date clusters
      ell(tree, mat(0xd88a2e,{rough:0.6}), Math.cos(d)*0.24, 0.98, Math.sin(d)*0.24, 0.07, 0.13, 0.07);
    sway(tree, 'z', 0.025, 0.9);
    parts.ibexL = quadruped(-0.72, 0.30, 0.62, spec.ibex, 'ibex');
    parts.ibexR = quadruped(0.72, 0.30, 0.62, spec.ibex, 'ibex');
    particles(root, 22, 0xffd98a, 0.035, 0.7, 1.5, 0.3);
  } else if (spec.archetype === 'serpent7') {
    waves(0.04, 0x2e8aa8, 11, 0.78);
    var sm = mat(spec.scales, { rough: 0.45 });
    var bm2 = mat(spec.belly, { rough: 0.6 });
    tube(root, [[-0.75,0.22,0.35],[-0.25,0.16,-0.45],[0.45,0.20,-0.40],[0.78,0.28,0.25],[0.25,0.34,0.55],[-0.35,0.40,0.30]],
         0.20, sm);
    tube(root, [[0.72,0.30,0.28],[1.02,0.55,0.10],[0.92,0.92,-0.12]], 0.09, sm); // tail rise
    parts.heads = [];
    for (var h = 0; h < 7; h++) { // EXACTLY seven heads, fanned
      var t = (h - 3) / 3; // -1..1
      var hx = t * 0.85, hy = 1.62 - Math.abs(t) * 0.34;
      var neck = tube(root, [[t*0.22,0.38,0.05],[t*0.55,0.95,0.02],[hx,hy-0.16,0.08]],
                      0.085 - Math.abs(t)*0.012, sm);
      var hg = grp(root, hx, hy, 0.10);
      ell(hg, sm, 0, 0, 0, 0.15, 0.13, 0.20);
      ell(hg, bm2, 0, -0.07, 0.10, 0.11, 0.06, 0.15);
      mesh(hg, CONE, sm, 0, 0.16, -0.08, 0.09, 0.22, 0.05, -0.5); // fin crest
      [-1, 1].forEach(function (s) {
        ell(hg, mat(0xffd98a,{emissive:0xd88a1e,ei:0.8}), s*0.085, 0.045, 0.13, 0.032, 0.032, 0.032);
        mesh(hg, CONE, BONE, s*0.06, -0.13, 0.20, 0.025, 0.11, 0.025, Math.PI);
      });
      sway(hg, 'z', 0.07, 1.4, h * 0.7);
      parts.heads.push(hg);
    }
    parts.inner = root;
    particles(root, 30, 0x9fd4e8, 0.04, 0.9, 1.2, 0.2);
  } else {
    baseDisc(id === 'mot' ? 0x8a6f4a : id === 'yam' ? 0x2e5a6e : 0x9a8a72, 0.88);
    humanoid();
    if (card.rarity === 'Legendary' || card.type === 'Fusion')
      particles(root, 42, id === 'anat' ? 0xffb48a : 0xffd98a, 0.045, 0.9, 2.1, 0.25);
    else if (card.rarity === 'Epic')
      particles(root, 24, 0xffe4b0, 0.038, 0.8, 1.8, 0.25);
  }

  var em = emergenceFor(card);
  root.scale.setScalar(em.scale);
  root.userData = {
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); },
    parts: parts,
    meta: { id: id, rarity: card.rarity, scale: em.scale,
            height: 2.1 * em.scale, arrival: em.arrival }
  };
  return root;
}

return { FACTION: FACTION, RARITIES: RARITIES, TYPES: TYPES,
  KEYWORDS: KEYWORDS, CARDS: CARDS, byId: byId, FUSIONS: FUSIONS,
  HERO_POWERS: HERO_POWERS, VOICES: VOICES, ARENAS: ARENAS,
  RESEARCH: RESEARCH, ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
  buildModel: buildModel, emergenceFor: emergenceFor,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  validateExpansion: validateExpansion };
});
