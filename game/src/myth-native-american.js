// Aether Duel — expansion mythology: Native American (Indigenous North
// America), 8 faction cards (Common 2 / Rare 2 / Epic 2 / Legendary 2,
// including 1 Spell + 1 Artefact) + 2 invented cross-mythology Fusion
// cards. Plain script like data.js/arenas.js/models.js: attaches
// window.AD.MYTH_NATIVE_AMERICAN in the browser, module.exports in Node.
//
// RESPECT RULES (researched first; full sheet + citations in
// docs/myth-native-american.md). "Native American" is an umbrella, not one
// mythology: every card is tagged to a specific named nation/tradition
// (Abenaki, Ojibwe/Anishinaabe, Lakota, Cherokee, Wabanaki Mi'kmaq/
// Wolastoqiyik, Haudenosaunee; hero figure Yéil is Tlingit). No generic
// stereotypes: NO feather headdress/war bonnet, NO teepee, NO totem pole,
// NO dreamcatcher, NO peace pipe, NO face paint, NO "tribal" pattern
// wallpaper, NO broken-English speech, NO fake chanting. Closed/sacred
// material is excluded entirely (no Katsinam, no Yeibichai, no skinwalker,
// no White Buffalo Calf Woman, no ceremony/regalia depiction, no copied
// crest/family designs, no reproduced rock-art pictographs). Human figures
// wear plain, nation-plausible clothing without regalia. Fusion cards are
// modern game inventions and are labelled as such in their epithet.
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validate() recomputes). Rarity = deck frequency,
// not sacred rank. Coordinator integration: CARDS append to catalogue
// (cards.js field shape), FACTION merges into data.js FACTIONS, VOICES into
// audio.js VOICES, ARENA palette drops into arenas.js ARENAS, FUSIONS into
// the fusion pool, buildModel(id, THREE) -> living procedural model
// (Group base y=0, faces +Z, userData {idle, parts, meta}), no boxes.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_NATIVE_AMERICAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTION = {
  NativeAmerican: { name: 'Asli Amerika Utara', god: 'Yéil — Raven (Tlingit)',
    color: '#c47b42',
    hero: { name: 'Cahaya Yéil', cost: 2,
      desc: 'Raven membawa cahaya: 1 damage ke satu unit musuh dan tarik 1 kartu. Tanpa unit musuh: sembuhkan kristalmu terlemah 3.' },
    note: 'god field kept for data.js shape only; Yéil is a Tlingit culture hero, not a pan-Indigenous deity. No single figure rules this umbrella faction.' }
};

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) + timbre note.
// Procedural blips only: animal/weather timbres, never imitation chanting,
// sacred song, or accented speech.
var VOICES = {
  NativeAmerican: { f: 139, t: 'triangle', timbre: 'warm woodland, unhurried' },
  azeban:        { f: 294, t: 'square',   timbre: 'quick chittering raccoon chirps' },
  pukwudgie:     { f: 330, t: 'triangle', timbre: 'small forest voice, sudden and quiet' },
  kluskap:       { f: 123, t: 'triangle', timbre: 'calm deep storyteller baritone' },
  mishipeshu:    { f: 73,  t: 'sine',     timbre: 'deep lake rumble under water' },
  animikii:      { f: 98,  t: 'sawtooth', timbre: 'thunder roll with eagle cry edge' },
  'sky-woman':   { f: 233, t: 'sine',     timbre: 'gentle clear alto, falling-light softness' },
  yeil:          { f: 175, t: 'sawtooth', timbre: 'croaking raven tenor, mischievous' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
var RAW = [
  ['azeban','Azeban','Raccoon Penipu Abenaki','NativeAmerican','Common','Unit',2,2,3,0.6,
    'Licik: pindah jalur sekali','moveOnce',['move'],'azeban-raccoon',0.48,
    'Ia menantang air terjun berteriak. Air terjun menang.'],
  ['pukwudgie','Pukwudgie','Orang Kecil Hutan Ojibwe','NativeAmerican','Common','Unit',2,3,2,0.4,
    'Umpan hutan: serang unit terlemah','huntWeak',['hunt'],'pukwudgie',0.44,
    'Kecil, abu-abu, dan hutan selalu berpihak padanya.'],
  ['jaring-iktomi','Jaring Iktomi','Jaring Penipu Lakota','NativeAmerican','Rare','Spell',4,0,0,8.4,
    'Kunci 2 unit musuh 1 ronde','root2',['root'],'spell-spiderweb',0.45,
    'Iktomi memasang jaring untuk orang lain. Kadang ia sendiri yang kena.'],
  ['keranjang-rivercane','Keranjang Rivercane','Anyaman Ganda Cherokee','NativeAmerican','Rare','Artefact',3,0,0,6.9,
    'Unitmu +1 HP','artRivercane',['buff'],'artefact-rivercane-basket',0.50,
    'Dua keranjang dalam satu anyaman, cukup rapat menahan air.'],
  ['kluskap','Kluskap','Pahlawan Budaya Wabanaki','NativeAmerican','Epic','Unit',5,4,5,2.6,
    'Menjinakkan yang berlebihan: musuh segaris -1 ATK','sirenAura',['buff'],'kluskap',0.34,
    'Ia mengecilkan yang terlalu besar agar dunia bisa dihuni.'],
  ['mishipeshu','Mishipeshu','Panther Bawah Air Anishinaabe','NativeAmerican','Epic','Unit',6,5,6,2.4,
    'Arus dalam: tarik musuh ke jalurnya','pull',['pull'],'mishipeshu',0.42,
    'Di bawah Danau Superior, tembaga dijaga dan arus mematuhinya.'],
  ['animikii','Animikii','Burung Petir Anishinaabe','NativeAmerican','Legendary','Unit',8,7,6,4.2,
    'Petir dari mata: 3 damage ke satu jalur','zeusLane',['poison','flying'],'animikii-thunderbird',0.36,
    'Sayapnya guntur. Matanya yang membuka petir.'],
  ['sky-woman','Sky Woman','Ibu Langit Haudenosaunee','NativeAmerican','Legendary','Unit',7,5,7,3.6,
    'Tanah di punggung kura-kura: sembuhkan kristal 4, unit segaris +1 HP','skyWomanEarth',['heal','buff'],'sky-woman',0.38,
    'Burung-burung menangkapnya. Kura-kura menawarkan punggungnya. Bumi pun mulai.'],

  // Fusion: invented cross-mythology combinations, labelled rekaan.
  ['raven-petir-aether','Raven Petir Aether','Fusion Tlingit × Anishinaabe (rekaan)','Fusion','Epic','Fusion',6,5,6,2.6,
    'Terbang + petir 1','griffin',['flying'],'raven-thunder-fusion',0.40,
    'Pembawa cahaya bertemu pembawa badai. Keduanya suka membuat kejutan.'],
  ['mishipeshu-aether','Mishipeshu Aether','Fusion Anishinaabe × Laut (rekaan)','Fusion','Legendary','Fusion',8,6,8,3.8,
    'Tentakel arus: kunci 2 unit musuh','root2',['root'],'mishipeshu-kraken-fusion',0.42,
    'Penjaga tembaga danau bertemu raja kedalaman laut.']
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

// New fx keys for the engine; until implemented, map to the fallback.
var FX_FALLBACK = { artRivercane: 'artTablet', skyWomanEarth: 'healCrystal' };

var FUSIONS = [
  { id: 'raven-petir-aether', recipe: ['animikii', 'pegasus'], minCombinedCost: 8, energyCost: 1,
    note: 'Invented: Tlingit Yéil Raven x Anishinaabe Animikii, via Pegasus wing slot' },
  { id: 'mishipeshu-aether', recipe: ['mishipeshu', 'kraken'], minCombinedCost: 8, energyCost: 1,
    note: 'Invented: Anishinaabe underwater panther x Sea kraken' }
].map(function (f) { f.card = byId[f.id]; return f; });

// Arena: Lake Superior north shore (Anishinaabe homeland, Mishipeshu /
// Animikii country). Palette fields match arenas.js exactly; pillars stay
// on the existing rim/plinth system (lanes x -4.9/0/+4.9, mirrored pairs,
// plinths sunk into floor, never in a lane or before a crystal).
var ARENA = {
  superior: {
    id: 'superior', name: 'Tepi Danau Superior', unlock: 'Menang melawan kubu Asli Amerika Utara',
    sky: { low: [0.14, 0.22, 0.30], mid: [0.45, 0.58, 0.62], top: [0.92, 0.78, 0.58],
           sunDir: [-0.55, 0.28, -0.79], sunCol: [1.0, 0.78, 0.52] },
    fog: { color: 0x33454e, near: 40, far: 126 },
    hemi: [0xd8e8e2, 0x24302c, 1.0],
    sun: [0xffd9a8, 2.9, -24, 20, -27], fill: [0x8fc8c0, 0.5],
    stone: { h: 200, s: 9, l: 36 }, marble: '#37474c', rock: { h: 24, s: 14, l: 28 },
    trim: 0xb87333, trimEmissive: 0x3a1e08, rune: '255,205,150',
    heart: 0x6fd8c8, heartEmissive: 0x1e9a8a, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xe2ece8, cloudOpacity: 0.5, ambient: 'wisps', pillarH: 1.04, lintel: false,
    props: ['cold lake horizon + low copper-veined basalt shore rocks beyond opponent rim',
            'white pine and birch silhouettes on rim rocks (plain trunks, no carving)',
            'storm cloud band on one side, dawn light on the other (Animikii / Mishipeshu balance)',
            'plain birch-bark white band on pillar shafts, copper trim rings'],
    pillars: 'dark basalt pillars with plain birch-white band and copper trim, pine-cone capital silhouette; NO totem carving, NO pictograph copies, NO teepee/tent shapes',
    limits: 'Agawa Rock pictographs are real Anishinaabe rock art and must NOT be reproduced as decoration.'
  }
};
var ARENA_LIST = [{ id: ARENA.superior.id, name: ARENA.superior.name, unlock: ARENA.superior.unlock }];

// ---- Research sheet: canonical form per card. nation is mandatory.
var RESEARCH = {
  azeban: { nation: 'Abenaki (Wabanaki, Wobanakik / Dawnland)',
    form: 'raccoon trickster of Abenaki tales; mischievous and foolish, not dangerous or malevolent; deceives animals for food/services; shouts at a waterfall and falls in',
    head: 'ordinary raccoon head, black mask markings', body: 'ordinary raccoon body, ringed bushy tail',
    limbs: 'four raccoon legs, dexterous front paws', clothing: 'none', weapons: 'none; trickery',
    symbols: 'waterfall, stream, crayfish', colours: 'grey-brown fur, black mask, cream muzzle',
    variants: 'spelled Azban/Asban/Azaban; related tales among Penobscot neighbours',
    limits: 'living storytelling tradition; comic cautionary figure, not a mascot with human clothes/hat',
    mustNotChange: 'must read as a real raccoon; no clothing, no headdress, no human hands' },
  pukwudgie: { nation: 'Ojibwe (Anishinaabe) origin; later Wampanoag folklore of Massachusetts',
    form: 'little forest people; name from Ojibwe bagwajinini/bgoji-nini (wild person) printed by Schoolcraft 1839 and popularised by Longfellow; transposed to Wampanoag country where the original local name is lost (Gencarella). Card credits Ojibwe origin honestly instead of claiming an ancient Wampanoag name',
    head: 'small human-like head, large nose and ears', body: '2-3 ft grey-skinned human-like figure',
    limbs: 'human-like arms with long fingers, short legs', clothing: 'plain bark/leaf cloak (artistic, no regalia)',
    weapons: 'small bow in some tellings; here unarmed, lure/trick is the power',
    symbols: 'deep forest, swamp mist, porcupine quills in some variants',
    colours: 'grey skin, bark brown, forest green',
    variants: 'shapeshift to porcupine/cougar, vanish at will; enemies of Maushop in Wampanoag tellings',
    limits: 'not a cryptid/horror troll; dignified small person, no caricature proportions beyond the large nose/ears/fingers of the descriptions',
    mustNotChange: 'small grey forest person, large ears/nose/fingers, no feather, no face paint' },
  'jaring-iktomi': { nation: 'Lakota (also Dakota; Zitkala-Sa, Yankton Dakota, Old Indian Legends 1901)',
    form: 'Iktomi the spider trickster: wise and foolish, inventor of language/namer of animals in some tellings, shapeshifter whose schemes often trap himself. Spell shows only his web, not a monster spider',
    head: 'none in frame (small spider silhouette at web edge only)', body: 'great dew web strung between prairie grasses',
    limbs: 'web radial + spiral threads', clothing: 'none', weapons: 'the web/trick itself',
    symbols: 'web, dew, dawn prairie grass', colours: 'silver thread, dew white, dawn gold, sage green',
    variants: 'Iktomi also appears in human-like form in tales (brown deerskin leggings in Zitkala-Sa); not used, to avoid costume invention',
    limits: 'no sacred depiction; web is a story motif, not ceremony. No dreamcatcher hoop — that is a different Ojibwe object and must not be conflated',
    mustNotChange: 'natural spider web between grasses; never a dreamcatcher, never a giant horror spider' },
  'keranjang-rivercane': { nation: 'Cherokee (Eastern Band tradition documented by Western Carolina University)',
    form: 'double-weave rivercane basket: two baskets woven in one piece, turned at the rim and woven back down; so tight some hold water; women weavers, designs handed mother to daughter',
    head: 'none (artefact)', body: 'lidded oblong basket, diagonal twill weave',
    limbs: 'none', clothing: 'none', weapons: 'none; storage/gathering craft',
    symbols: 'rivercane splints dyed with walnut/bloodroot/butternut',
    colours: 'natural cane tan, walnut brown, bloodroot orange-red bands',
    variants: 'single weave also traditional; named patterns (Arrow Point, Man-in-a-Coffin) exist',
    limits: 'patterns once belonged to families: use abstract diagonal twill only, do NOT copy a named/family pattern or a museum piece',
    mustNotChange: 'double-wall lidded basket, diagonal weave, natural dye colours, no invented tribal motif' },
  kluskap: { nation: 'Wabanaki — Mi’kmaq Kluskap, Wolastoqiyik (Maliseet) Koluskap, Passamaquoddy/Penobscot/Abenaki Glooscap variants',
    form: 'culture hero/transformer, first human in some tellings; shapes landscapes, shrinks oversized animals, binds the wind bird, frees hoarded water; teacher of values, not a god',
    head: 'adult human man, long dark hair, no headdress', body: 'tall strong human figure',
    limbs: 'human arms, one raised calming the wind', clothing: 'plain tunic and cloak, woven belt, no regalia, no beadwork pattern copied',
    weapons: 'walking staff only (artistic); power is transformation, not a weapon',
    symbols: 'river, pine forest, great wind swirl calming, canoe in distance',
    colours: 'forest green, bark brown, river teal',
    variants: 'twin Malsum/Malsumsis the wolf/wolverine in several cycles; spelling varies by nation/language',
    limits: 'living Wabanaki tradition; dignified teacher, no generic chief costume, no feather',
    mustNotChange: 'plain-clothed human hero in Dawnland river/forest; no headdress, no face paint' },
  mishipeshu: { nation: 'Anishinaabe (Ojibwe Mishibizhiw/Mishipeshu; Odawa, Potawatomi; Innu stories too)',
    form: 'underwater panther/great lynx of the Great Lakes, home Michipicoten Island, Lake Superior; opposing yet complementary to thunderbirds; raises storms/currents, guards Lake Superior copper',
    head: 'great feline head with deer/bison-like horns', body: 'cougar/lynx body with upright scales/spikes along the back',
    limbs: 'four feline legs with claws, exceptionally long serpentine tail',
    clothing: 'none', weapons: 'horns, claws, currents',
    symbols: 'copper glints, deep lake water, storm squall',
    colours: 'dark teal-slate scales, copper horns/spikes, pale belly',
    variants: 'feathers in some descriptions; spelling varies by dialect/transcription',
    limits: 'powerful living tradition; majestic and dangerous, not a cute cat, not a dragon with wings. Do not copy Agawa Rock pictograph',
    mustNotChange: 'horned feline + dorsal spikes/scales + long tail in deep water; no wings' },
  animikii: { nation: 'Anishinaabe (Ojibwe Animikii, plural Animikiig)',
    form: 'thunderbird: powerful sky being; wings make thunder, lightning comes from its eyes when they open (Leech Lake tribal historian account via Penn Museum Ojibwe archive); eagle migizi as its manifestation/messenger in that account; counterpart of Mishipeshu',
    head: 'eagle-like head, fierce beak, lightning at the eyes', body: 'immense eagle-like bird body',
    limbs: 'vast feathered wings, taloned feet', clothing: 'none', weapons: 'thunder and lightning',
    symbols: 'storm clouds, lightning, high cliffs over the lake',
    colours: 'dark brown-black feathers, white head accent (eagle manifestation), lightning white-gold',
    variants: 'thunderbirds exist in many nations with different names/forms; this card is specifically Anishinaabe Animikii, not a generic totem-pole thunderbird',
    limits: 'no Northwest Coast formline/crest design copied; no eagle-feather regalia on humans anywhere in the set',
    mustNotChange: 'giant eagle-like storm bird, lightning from eyes; no humanoid body, no crest art' },
  'sky-woman': { nation: 'Haudenosaunee (Cayuga, Onondaga, Oneida, Mohawk, Seneca, Tuscarora; versions vary by nation)',
    form: 'Sky Woman falls from the sky world through the uprooted celestial tree hole, grasping seeds; birds catch her on their wings; Great Turtle offers his back; muskrat brings earth that grows into Turtle Island (Oneida Nation cultural heritage account)',
    head: 'adult woman, long dark hair, calm expression', body: 'dignified female figure descending, seeds in hand',
    limbs: 'human arms outstretched, supported by birds', clothing: 'plain long dress, no regalia, no beadwork pattern copied',
    weapons: 'none; seeds/plants she carries', symbols: 'great turtle below, flock of birds, seeds, first earth',
    colours: 'dawn gold, sky blue, turtle shell green-brown',
    variants: 'names/forms differ (Awëöha’i’/Atsi’tsaká:ion, Atahensic in some records); card uses the widely published English name Sky Woman',
    limits: 'creation story of living nations; reverent depiction, no pin-up, no generic princess costume, pregnancy not emphasised',
    mustNotChange: 'woman + birds + great turtle + seeds; the turtle must be present' },
  'raven-petir-aether': { nation: 'INVENTED fusion: Tlingit Yéil (Raven) x Anishinaabe Animikii',
    form: 'game invention only: black raven with storm-lightning wingtips carrying a small sun disc, recalling Yéil bringing light (stars/moon/daylight released from the rich man’s house on the Nass) fused with Animikii thunder',
    head: 'raven head, strong beak', body: 'raven body', limbs: 'wings with lightning tips, talons holding sun disc',
    clothing: 'none', weapons: 'lightning', symbols: 'sun disc, storm cloud',
    colours: 'raven black-blue, lightning gold',
    variants: 'none; labelled rekaan on the card',
    limits: 'no Tlingit formline/crest design copied; plain natural raven',
    mustNotChange: 'natural black raven + sun disc + lightning; labelled invented' },
  'mishipeshu-aether': { nation: 'INVENTED fusion: Anishinaabe Mishipeshu x Greek Sea kraken',
    form: 'game invention only: horned underwater panther with kraken tentacles rising from deep water',
    head: 'horned feline head', body: 'scaled feline body', limbs: 'feline forelegs, tentacles, long tail',
    clothing: 'none', weapons: 'horns, tentacles, currents', symbols: 'copper spikes, deep waves',
    colours: 'deep teal, copper', variants: 'none; labelled rekaan on the card',
    limits: 'same Mishipeshu limits; fusion does not claim traditional form',
    mustNotChange: 'horned panther clearly readable inside the fusion' }
};

// ---- 2D art direction per card (painted panel, UI typesets all text).
var ART_SPEC = {
  azeban: { composition: 'raccoon rearing at a waterfall pool edge, front paws raised mid-boast, crayfish in shallows', palette: 'grey-brown, moss green, white water', must: 'real raccoon anatomy, ringed tail, black mask', mustNot: 'clothes, hat, human hands, mascot grin' },
  pukwudgie: { composition: 'small grey figure half-hidden between ferns and swamp mist, large ears catching light, looking back', palette: 'grey, fern green, mist silver', must: '2-3 ft scale against ferns, large nose/ears/fingers', mustNot: 'troll caricature, feather, face paint, horror pose' },
  'jaring-iktomi': { composition: 'dew web between prairie grasses at dawn, tiny spider silhouette at rim, light through threads', palette: 'silver, dawn gold, sage', must: 'natural radial web', mustNot: 'dreamcatcher hoop, giant spider, feathers hanging from web' },
  'keranjang-rivercane': { composition: 'lidded double-weave basket still life on riverbank stones, cane splints beside it', palette: 'cane tan, walnut brown, bloodroot orange', must: 'diagonal twill, double-wall rim, lid', mustNot: 'copied named pattern, generic tribal motif, people in costume' },
  kluskap: { composition: 'tall plain-clothed hero on a river rock, one hand raised calming a great wind swirl, pines bending less', palette: 'forest green, river teal, dawn', must: 'dignified adult man, plain tunic/cloak', mustNot: 'headdress, face paint, chief costume, weapon brandishing' },
  mishipeshu: { composition: 'horned panther surfacing in Lake Superior squall, dorsal copper spikes breaking waves, long tail coiling', palette: 'deep teal, slate, copper', must: 'feline body, horns, spikes, long tail', mustNot: 'wings, dragon head, copied pictograph, cute cat' },
  animikii: { composition: 'immense storm bird above lake cliffs, wings spread, lightning from eyes into cloud', palette: 'dark brown-black, white head accent, lightning gold', must: 'eagle-like bird, vast wings, eye lightning', mustNot: 'formline crest art, humanoid body, totem pole' },
  'sky-woman': { composition: 'woman descending in dawn light held by a flock of birds, great turtle surfacing below, seeds in her hand', palette: 'dawn gold, sky blue, shell green', must: 'birds supporting her, turtle below, seeds', mustNot: 'regalia, pin-up pose, generic princess dress' },
  'raven-petir-aether': { composition: 'black raven carrying a small sun disc through storm cloud, lightning at wingtips', palette: 'raven black-blue, gold', must: 'natural raven, sun disc', mustNot: 'formline design, copied crest' },
  'mishipeshu-aether': { composition: 'horned panther rising with tentacles in deep waves, copper spikes lit', palette: 'deep teal, copper', must: 'panther readable first', mustNot: 'pure kraken with cat ears' }
};

// ---- 3D model specs derived from RESEARCH + ART_SPEC palettes.
var MODEL_SPECS = {
  azeban: { plan: 'raccoon', body: 0x8a7f72, belly: 0xcbbfa8, mask: 0x2e2a26, aura: 0xbfe3c8 },
  pukwudgie: { plan: 'smallperson', skin: 0x9aa0a0, cloth: 0x5e4a32, hair: 0x3e3a34, aura: 0xc8d8c0 },
  'jaring-iktomi': { plan: 'web', thread: 0xe8ecec, dew: 0xffffff, grass: 0x7a8a52, aura: 0xffe0a8 },
  'keranjang-rivercane': { plan: 'basket', cane: 0xc8a468, walnut: 0x6e4a2c, bloodroot: 0xb85a30, aura: 0xffd9a0 },
  kluskap: { plan: 'humanoid', skin: 0xa87850, cloth: 0x4a5e42, cloak: 0x3a4a34, hair: 0x241a12, staff: true, armUp: true, aura: 0xa8e0c0 },
  mishipeshu: { plan: 'panther', body: 0x2e4e54, belly: 0x7fa8a4, copper: 0xb87333, water: true, aura: 0x6fd8c8 },
  animikii: { plan: 'thunderbird', body: 0x3a2e26, head: 0xf0ead8, beak: 0xe8a83c, aura: 0xffe08a },
  'sky-woman': { plan: 'skywoman', skin: 0xa87850, cloth: 0x7a8aa8, hair: 0x1e1610, shell: 0x4e6e4a, aura: 0xffe8b8 },
  'raven-petir-aether': { plan: 'raven', body: 0x1c1e26, sun: 0xffc84e, aura: 0xffd970 },
  'mishipeshu-aether': { plan: 'panther', body: 0x24444e, belly: 0x6f9a94, copper: 0xc47b42, water: true, tentacles: true, aura: 0x7fe0d0 }
};
var RARITY_SCALE = { Common: 0.78, Rare: 0.95, Epic: 1.18, Legendary: 1.45 };

function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }
function emergenceFor(card) {
  if (card.type === 'Fusion' || card.rarity === 'Legendary')
    return { scale: 1.6, arrival: 'cinematic', particles: 'large', camera: 'zoom-shake' };
  if (card.rarity === 'Epic')
    return { scale: 1.3, arrival: 'dramatic', particles: 'medium', camera: 'push-in' };
  if (card.rarity === 'Rare')
    return { scale: 1.1, arrival: 'clear', particles: 'small', camera: 'none' };
  return { scale: 0.85, arrival: 'simple', particles: 'tiny', camera: 'none' };
}
function validate() {
  var problems = [], seen = {}, counts = { Common: 0, Rare: 0, Epic: 0, Legendary: 0, Spell: 0, Artefact: 0 };
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    if (!RESEARCH[c.id] || !RESEARCH[c.id].nation) problems.push(c.id + ' missing nation research');
    if (!ART_SPEC[c.id]) problems.push(c.id + ' missing art spec');
    if (c.faction === 'NativeAmerican') { counts[c.rarity]++; if (counts[c.type] != null) counts[c.type]++; }
  });
  if (counts.Common !== 2 || counts.Rare !== 2 || counts.Epic !== 2 || counts.Legendary !== 2)
    problems.push('rarity split wrong ' + JSON.stringify(counts));
  if (counts.Spell !== 1 || counts.Artefact !== 1) problems.push('spell/artefact split wrong');
  return problems;
}

// ---- Procedural living 3D models. No BoxGeometry anywhere; ellipsoid /
// lathe / tube / tapered-segment forms only, matching ART_SPEC.
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown native-american card ' + id);
  var anim = [], parts = {}, meshes = 0;
  var root = new THREE.Group(); root.name = 'model-' + id;
  function mat(c, o) { o = o || {};
    return new THREE.MeshStandardMaterial({ color: c,
      roughness: o.rough != null ? o.rough : 0.7, metalness: o.metal || 0,
      emissive: o.emissive || 0x000000, emissiveIntensity: o.ei || 0,
      transparent: !!o.opacity, opacity: o.opacity || 1,
      side: o.side ? THREE.DoubleSide : THREE.FrontSide }); }
  function add(p, geo, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.scale.set(sx != null ? sx : 1, sy != null ? sy : 1, sz != null ? sz : 1);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    m.castShadow = true; m.receiveShadow = true; p.add(m); meshes++; return m; }
  var SPH = new THREE.SphereGeometry(1, 18, 13),
      CONE = new THREE.ConeGeometry(1, 1, 14),
      TOR = new THREE.TorusGeometry(1, 0.1, 9, 36);
  function ell(p, m, x, y, z, sx, sy, sz, rx, ry, rz) { return add(p, SPH, m, x, y, z, sx, sy, sz, rx, ry, rz); }
  function grp(p, x, y, z) { var g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0); p.add(g); return g; }
  function seg(p, a, b, r1, r2, m) {
    var va = new THREE.Vector3(a[0], a[1], a[2]), vb = new THREE.Vector3(b[0], b[1], b[2]);
    var d = vb.clone().sub(va), len = d.length();
    var mesh = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, 10), m);
    mesh.position.copy(va).add(vb).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    mesh.castShadow = true; p.add(mesh); meshes++; return mesh; }
  function tube(p, pts, r, m) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) { return new THREE.Vector3(q[0], q[1], q[2]); }));
    var mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 30, r, 8, false), m);
    mesh.castShadow = true; p.add(mesh); meshes++; return mesh; }
  function lathe(p, profile, m, x, y, z, sx, sy, sz) {
    var geo = new THREE.LatheGeometry(profile.map(function (q) { return new THREE.Vector2(q[0], q[1]); }), 26);
    return add(p, geo, m, x, y, z, sx, sy, sz); }
  function aura(color, radius, height) {
    var n = 40, pos = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * radius; pos[i * 3 + 1] = (i % 7) / 7 * height; pos[i * 3 + 2] = Math.sin(a) * radius; }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    var pts = new THREE.Points(g, new THREE.PointsMaterial({ color: color, size: 0.055, transparent: true, opacity: 0.85 }));
    pts.position.y = 0.1; root.add(pts); parts.aura = pts;
    anim.push(function (t) { pts.rotation.y = t * 0.5; pts.position.y = 0.1 + Math.sin(t * 1.6) * 0.05; }); }
  function waterDisc(color) {
    var d = lathe(root, [[0.01, 0], [0.8, 0.01], [0.88, 0.07], [0.7, 0.12], [0.01, 0.13]],
      mat(color || 0x2e6a72, { rough: 0.3, opacity: 0.9 }), 0, 0, 0);
    anim.push(function (t) { var s = 1 + Math.sin(t * 2) * 0.03; d.scale.set(s, 1, s); });
    return d; }
  function wing(p, side, color, scale, y, tipColor) {
    var w = grp(p, side * 0.2, y, -0.1), m = mat(color, { rough: 0.9 });
    for (var i = 0; i < 7; i++) { var t = i / 6;
      ell(w, (tipColor && i > 4) ? mat(tipColor, { emissive: tipColor, ei: 0.55 }) : m,
        side * (0.2 + t * 0.72) * scale, (0.36 - t * t * 0.6) * scale, -0.04 - t * 0.09,
        0.36 * scale, 0.085 * scale, 0.2 * scale, 0, side * -0.22, side * (0.7 - t * 0.8)); }
    anim.push(function (t) { w.rotation.z = side * (0.08 + Math.sin(t * 2.4) * 0.15); });
    return w; }
  function eyes(p, x, y, z, gap, color, glow) {
    [-1, 1].forEach(function (s) {
      ell(p, mat(color, glow ? { emissive: color, ei: 1.2 } : { rough: 0.35 }),
        x + s * gap, y, z, 0.028, 0.028, 0.02); }); }
  function humanHead(p, skin, hair, y, female) {
    var h = grp(p, 0, y, 0), skinM = mat(skin, { rough: 0.6 }), hairM = mat(hair, { rough: 0.95 });
    ell(h, skinM, 0, 0, 0, 0.155, 0.185, 0.165);
    ell(h, skinM, 0, -0.1, 0.05, 0.115, 0.1, 0.12);
    ell(h, skinM, 0, -0.02, 0.165, 0.032, 0.05, 0.045);
    eyes(h, 0, 0.025, 0.148, 0.058, 0x241a12);
    ell(h, hairM, 0, 0.09, -0.05, 0.168, 0.14, 0.172);
    tube(h, [[0, 0.08, -0.14], [0.02, -0.3, -0.2], [0, female ? -0.72 : -0.55, -0.17]], 0.085, hairM);
    anim.push(function (t) { h.rotation.y = Math.sin(t * 0.8) * 0.08; });
    parts.head = h; return h; }

  var body = grp(root, 0, 0, 0); parts.body = body;
  var plan = spec.plan;

  if (plan === 'raccoon') {
    var fur = mat(spec.body, { rough: 0.95 }), belly = mat(spec.belly, { rough: 0.95 }), dark = mat(spec.mask, { rough: 0.9 });
    ell(body, fur, 0, 0.42, -0.05, 0.3, 0.34, 0.42, -0.5);            // rearing body
    ell(body, belly, 0, 0.4, 0.14, 0.22, 0.28, 0.2, -0.5);
    var hd = grp(body, 0, 0.82, 0.16); parts.head = hd;
    ell(hd, fur, 0, 0, 0, 0.19, 0.17, 0.18);
    ell(hd, belly, 0, -0.06, 0.14, 0.11, 0.09, 0.12);                  // muzzle
    ell(hd, dark, 0, -0.02, 0.25, 0.04, 0.035, 0.04);                  // nose
    ell(hd, dark, 0, 0.04, 0.13, 0.17, 0.07, 0.1);                     // mask band
    eyes(hd, 0, 0.045, 0.2, 0.07, 0x14100c);
    [-1, 1].forEach(function (s) {
      add(hd, CONE, fur, s * 0.13, 0.18, -0.02, 0.07, 0.14, 0.04, 0, 0, s * -0.2); // ears
      seg(body, [s * 0.2, 0.55, 0.18], [s * 0.34, 0.86, 0.3], 0.07, 0.05, fur);     // raised front legs
      ell(body, dark, s * 0.36, 0.9, 0.32, 0.055, 0.07, 0.055);                     // paws
      seg(body, [s * 0.2, 0.3, -0.2], [s * 0.26, 0.05, -0.05], 0.09, 0.06, fur);    // hind legs
      ell(body, dark, s * 0.27, 0.04, 0.06, 0.07, 0.04, 0.13);
    });
    for (var ti = 0; ti < 5; ti++) {                                   // ringed tail
      var tt = ti / 4;
      ell(body, ti % 2 ? dark : fur, 0.1 + tt * 0.35, 0.22 + Math.sin(tt * 2.2) * 0.16, -0.42 - tt * 0.3,
        0.13 - tt * 0.03, 0.13 - tt * 0.03, 0.16);
    }
    anim.push(function (t) { body.rotation.z = Math.sin(t * 2.2) * 0.04; hd.rotation.x = Math.sin(t * 1.7) * 0.09; });
  }
  else if (plan === 'smallperson') {
    var skinM = mat(spec.skin, { rough: 0.75 }), clothM = mat(spec.cloth, { rough: 0.95 }), hairM = mat(spec.hair, { rough: 0.95 });
    lathe(body, [[0.3, 0.02], [0.27, 0.3], [0.19, 0.58], [0.2, 0.78], [0.11, 0.9]], clothM, 0, 0, 0, 1, 1, 0.85);
    [-1, 1].forEach(function (s) {
      seg(body, [s * 0.18, 0.72, 0], [s * 0.36, 0.42, 0.14], 0.06, 0.045, skinM);
      for (var f = 0; f < 4; f++)                                      // long fingers
        seg(body, [s * 0.36, 0.42, 0.14], [s * (0.4 + f * 0.025), 0.26, 0.18 + (f - 1.5) * 0.035], 0.016, 0.01, skinM);
      ell(body, clothM, s * 0.13, 0.04, 0.1, 0.08, 0.04, 0.14);
    });
    var ph = grp(body, 0, 1.02, 0); parts.head = ph;
    ell(ph, skinM, 0, 0, 0, 0.17, 0.19, 0.17);
    ell(ph, skinM, 0, -0.03, 0.2, 0.055, 0.08, 0.09);                  // large nose
    eyes(ph, 0, 0.04, 0.155, 0.065, 0x1c1a16);
    [-1, 1].forEach(function (s) {
      ell(ph, skinM, s * 0.22, 0.03, -0.02, 0.05, 0.13, 0.07, 0, 0, s * 0.35); // large ears
    });
    ell(ph, hairM, 0, 0.13, -0.06, 0.175, 0.12, 0.17);
    for (var q = 0; q < 7; q++)                                        // porcupine-quill variant hint at back
      seg(body, [(q - 3) * 0.07, 0.78 - Math.abs(q - 3) * 0.05, -0.18],
        [(q - 3) * 0.11, 0.52 - Math.abs(q - 3) * 0.04, -0.34], 0.014, 0.006, hairM);
    anim.push(function (t) { body.position.y = Math.abs(Math.sin(t * 2.6)) * 0.05; ph.rotation.y = Math.sin(t * 1.1) * 0.22; });
  }
  else if (plan === 'web') {
    var thread = mat(spec.thread, { rough: 0.35, opacity: 0.92 }), dewM = mat(spec.dew, { emissive: 0x8899aa, ei: 0.35 }),
        grassM = mat(spec.grass, { rough: 0.95 });
    var web = grp(body, 0, 0.95, 0); parts.web = web;
    var spokes = 10, R = 0.72;
    for (var si = 0; si < spokes; si++) {
      var sa = si / spokes * Math.PI * 2;
      seg(web, [0, 0, 0], [Math.cos(sa) * R, Math.sin(sa) * R, 0], 0.008, 0.008, thread);
      seg(body, [Math.cos(sa) * R * 0.92, 0, Math.sin(sa) * 0.18],
        [Math.cos(sa) * R, 0.95 + Math.sin(sa) * R, 0], 0.02, 0.01, grassM); // grass stems holding web
    }
    [0.22, 0.4, 0.58, 0.72].forEach(function (rr, ri) {
      var ring = add(web, TOR, thread, 0, 0, 0, rr, rr, rr);
      ring.scale.z = 0.12;
      for (var di = 0; di < 8; di++) { var da = (di + ri * 0.4) / 8 * Math.PI * 2;
        ell(web, dewM, Math.cos(da) * rr, Math.sin(da) * rr, 0.015, 0.022, 0.028, 0.022); }
    });
    var spider = grp(web, R * 0.72, R * 0.55, 0.03); parts.spider = spider;  // small, at rim
    ell(spider, mat(0x3a342c, { rough: 0.8 }), 0, 0, 0, 0.05, 0.045, 0.06);
    ell(spider, mat(0x3a342c, { rough: 0.8 }), 0, 0.01, 0.07, 0.032, 0.03, 0.035);
    for (var li = 0; li < 4; li++) [-1, 1].forEach(function (s) {
      seg(spider, [s * 0.03, 0, (li - 1.5) * 0.03], [s * 0.13, 0.05 - li * 0.03, (li - 1.5) * 0.06], 0.008, 0.005, mat(0x3a342c));
    });
    anim.push(function (t) { web.rotation.z = Math.sin(t * 0.9) * 0.03; web.position.y = 0.95 + Math.sin(t * 1.3) * 0.03; });
  }
  else if (plan === 'basket') {
    var cane = mat(spec.cane, { rough: 0.8 }), walnut = mat(spec.walnut, { rough: 0.8 }), blood = mat(spec.bloodroot, { rough: 0.8 });
    var basket = grp(body, 0, 0, 0); parts.basket = basket;
    lathe(basket, [[0.34, 0.02], [0.46, 0.1], [0.5, 0.42], [0.47, 0.66]], cane, 0, 0, 0, 1.25, 1, 0.85);
    lathe(basket, [[0.47, 0.66], [0.5, 0.78], [0.4, 0.92], [0.12, 0.98]], cane, 0, 0, 0, 1.25, 1, 0.85); // lid
    [0.18, 0.34, 0.5, 0.66, 0.8].forEach(function (yy, i) {             // weave bands
      var band = add(basket, TOR, i % 2 ? walnut : blood, 0, yy, 0, 0.5, 0.5, 0.5, Math.PI / 2);
      band.scale.set(0.63, 0.43, 0.5);
    });
    for (var wi = 0; wi < 16; wi++) {                                  // diagonal twill splints (abstract)
      var wa = wi / 16 * Math.PI * 2;
      seg(basket, [Math.cos(wa) * 0.58, 0.08, Math.sin(wa) * 0.4],
        [Math.cos(wa + 0.5) * 0.6, 0.64, Math.sin(wa + 0.5) * 0.41], 0.018, 0.018, wi % 3 ? cane : walnut);
    }
    ell(basket, walnut, 0, 1.0, 0, 0.09, 0.05, 0.09);                  // lid knob
    for (var ci = 0; ci < 5; ci++)                                     // loose cane splints beside
      seg(body, [0.55 + ci * 0.05, 0.03, 0.3], [0.75 + ci * 0.05, 0.5, 0.42], 0.014, 0.01, cane);
    anim.push(function (t) { basket.rotation.y = Math.sin(t * 0.6) * 0.14; basket.position.y = Math.sin(t * 1.4) * 0.02; });
  }
  else if (plan === 'humanoid') {
    var kSkin = mat(spec.skin, { rough: 0.6 }), kCloth = mat(spec.cloth, { rough: 0.9 });
    lathe(body, [[0.34, 0.02], [0.32, 0.4], [0.24, 0.85], [0.28, 1.15], [0.16, 1.34]], kCloth, 0, 0, 0, 1.08, 1, 0.85);
    var cloak = lathe(body, [[0.42, 0.1], [0.38, 0.7], [0.26, 1.25], [0.19, 1.42]],
      mat(spec.cloak, { rough: 0.95, side: true }), 0, 0, -0.16, 1.05, 1, 0.55);
    anim.push(function (t) { cloak.rotation.x = Math.sin(t * 1.5) * 0.04; });
    [-1, 1].forEach(function (s) { ell(body, mat(0x4a3422, { rough: 0.9 }), s * 0.16, 0.04, 0.12, 0.085, 0.04, 0.15); });
    seg(body, [-0.26, 1.28, 0], [-0.42, 0.85, 0.16], 0.085, 0.06, kSkin);       // left arm to staff
    ell(body, kSkin, -0.43, 0.83, 0.17, 0.06, 0.075, 0.06);
    seg(body, [-0.43, 0.02, 0.17], [-0.43, 1.55, 0.17], 0.028, 0.022, mat(0x6e4a2c, { rough: 0.9 })); // staff
    var armR = grp(body, 0.26, 1.3, 0); parts.armR = armR;                        // raised calming arm
    seg(armR, [0, 0, 0], [0.3, 0.34, 0.1], 0.085, 0.06, kSkin);
    ell(armR, kSkin, 0.33, 0.38, 0.11, 0.06, 0.08, 0.06);
    anim.push(function (t) { armR.rotation.z = Math.sin(t * 1.2) * 0.09; });
    humanHead(body, spec.skin, spec.hair, 1.58, false);
    for (var pi = 0; pi < 3; pi++) {                                              // wind swirl calming
      var sw = add(body, TOR, mat(0xcfe8dc, { opacity: 0.55, rough: 0.4 }),
        0.62, 1.72 + pi * 0.16, 0.1, 0.3 - pi * 0.07, 0.3 - pi * 0.07, 0.3 - pi * 0.07, 0.4, 0.3);
      sw.scale.z = 0.3;
      (function (m, ph) { anim.push(function (t) { m.rotation.z = t * (0.9 - ph * 0.2); }); })(sw, pi);
    }
    anim.push(function (t) { body.position.y = Math.sin(t * 1.4) * 0.025; });
  }
  else if (plan === 'panther') {
    if (spec.water) waterDisc();
    var pBody = mat(spec.body, { rough: 0.55 }), pBelly = mat(spec.belly, { rough: 0.7 }),
        copper = mat(spec.copper, { metal: 0.75, rough: 0.35 });
    ell(body, pBody, 0, 0.62, -0.05, 0.34, 0.36, 0.64);
    ell(body, pBelly, 0, 0.48, 0.05, 0.28, 0.27, 0.52);
    ell(body, pBody, 0, 0.74, 0.4, 0.3, 0.32, 0.3);
    [[-0.2, 0.38], [0.2, 0.38], [-0.22, -0.46], [0.22, -0.46]].forEach(function (lp) {
      seg(body, [lp[0], 0.55, lp[1]], [lp[0], 0.08, lp[1] + 0.04], 0.105, 0.075, pBody);
      ell(body, pBody, lp[0], 0.06, lp[1] + 0.12, 0.1, 0.06, 0.15);
      for (var c = -1; c <= 1; c++)
        add(body, CONE, copper, lp[0] + c * 0.055, 0.045, lp[1] + 0.26, 0.018, 0.08, 0.018, Math.PI / 2.3);
    });
    for (var spi = 0; spi < 7; spi++) {                                        // dorsal copper spikes/scales
      var sz = 0.42 - spi * 0.16;
      add(body, CONE, copper, 0, 0.98 - Math.abs(spi - 2) * 0.045, sz, 0.07, 0.3 - Math.abs(spi - 2) * 0.03, 0.035, -0.25);
    }
    seg(body, [0, 0.78, 0.5], [0, 1.0, 0.74], 0.19, 0.15, pBody);
    var mh = grp(body, 0, 1.08, 0.84); parts.head = mh;
    ell(mh, pBody, 0, 0, 0, 0.21, 0.19, 0.22);
    ell(mh, pBelly, 0, -0.07, 0.16, 0.13, 0.1, 0.14);
    ell(mh, mat(0x1c2226, { rough: 0.5 }), 0, -0.02, 0.29, 0.05, 0.04, 0.045);
    eyes(mh, 0, 0.05, 0.19, 0.09, 0xffc84e, true);
    [-1, 1].forEach(function (s) {
      add(mh, CONE, pBody, s * 0.14, 0.17, -0.04, 0.06, 0.13, 0.04, 0, 0, s * -0.2); // ears
      tube(mh, [[s * 0.1, 0.14, 0.02], [s * 0.3, 0.34, -0.04], [s * 0.4, 0.52, -0.12]], 0.035, copper); // horns
      add(mh, CONE, mat(0xf0ead8, { rough: 0.5 }), s * 0.08, -0.16, 0.2, 0.024, 0.13, 0.024, Math.PI); // fangs
    });
    tube(body, [[0, 0.66, -0.64], [0.3, 0.5, -1.0], [0.62, 0.72, -1.05], [0.7, 1.05, -0.8]], 0.085, pBody); // long tail
    add(body, CONE, copper, 0.7, 1.14, -0.78, 0.06, 0.2, 0.03, -0.4);
    if (spec.tentacles) for (var tni = 0; tni < 4; tni++) {
      var ta = (tni - 1.5) * 0.55;
      tube(body, [[Math.sin(ta) * 0.4, 0.12, -0.3], [Math.sin(ta) * 0.75, 0.4, -0.55],
        [Math.sin(ta) * 0.85, 0.85, -0.4]], 0.07, pBody);
    }
    anim.push(function (t) { body.position.y = Math.sin(t * 1.6) * 0.045; mh.rotation.y = Math.sin(t * 0.7) * 0.1; });
  }
  else if (plan === 'thunderbird' || plan === 'raven') {
    var isRaven = plan === 'raven';
    var bBody = mat(spec.body, { rough: 0.9 });
    var cloud = grp(body, 0, 0.16, 0); parts.cloud = cloud;
    [[0, 0, 0, 0.55], [-0.45, -0.04, 0.1, 0.4], [0.45, -0.03, -0.08, 0.42], [0.1, 0.1, -0.25, 0.38]].forEach(function (cp) {
      ell(cloud, mat(isRaven ? 0x4a505e : 0x5e6672, { rough: 1, opacity: 0.95 }), cp[0], cp[1], cp[2], cp[3], cp[3] * 0.42, cp[3] * 0.8);
    });
    var bird = grp(body, 0, 0.72, 0); parts.bird = bird;
    ell(bird, bBody, 0, 0.28, 0, 0.3, 0.34, 0.46, 0.35);
    ell(bird, mat(isRaven ? 0x2a2e3a : 0x6e5a44, { rough: 0.9 }), 0, 0.2, 0.2, 0.23, 0.26, 0.3, 0.35);
    wing(bird, -1, spec.body, isRaven ? 0.95 : 1.25, 0.48, isRaven ? 0xffd970 : null);
    wing(bird, 1, spec.body, isRaven ? 0.95 : 1.25, 0.48, isRaven ? 0xffd970 : null);
    for (var fi = -2; fi <= 2; fi++)                                           // tail feathers
      ell(bird, bBody, fi * 0.09, 0.02, -0.52, 0.07, 0.035, 0.34, 0.5, fi * 0.12);
    var bh = grp(bird, 0, 0.66, 0.34); parts.head = bh;
    ell(bh, mat(isRaven ? spec.body : spec.head, { rough: 0.9 }), 0, 0, 0, 0.17, 0.18, 0.19);
    add(bh, CONE, mat(isRaven ? 0x2e323c : spec.beak, { rough: 0.5 }), 0, -0.04, 0.28, 0.075, 0.3, 0.06, 1.85);
    eyes(bh, 0, 0.05, 0.16, 0.085, isRaven ? 0xffd970 : 0xffe08a, true);
    if (!isRaven) [-1, 1].forEach(function (s) {                               // lightning from eyes
      tube(bh, [[s * 0.085, 0.05, 0.18], [s * 0.2, -0.12, 0.42], [s * 0.12, -0.3, 0.6], [s * 0.24, -0.52, 0.78]],
        0.016, mat(0xffe08a, { emissive: 0xffc84e, ei: 1.6 }));
    });
    [-1, 1].forEach(function (s) {                                             // talons
      seg(bird, [s * 0.14, 0.05, 0.18], [s * 0.18, -0.22, 0.26], 0.045, 0.035, mat(0xe8a83c, { rough: 0.7 }));
      for (var tc = -1; tc <= 1; tc++)
        add(bird, CONE, mat(0x2e2a26, { rough: 0.5 }), s * 0.18 + tc * 0.05, -0.28, 0.34, 0.02, 0.11, 0.02, 2.2);
    });
    if (isRaven) {                                                             // sun disc held in talons
      var sun = grp(bird, 0, -0.38, 0.34); parts.sun = sun;
      add(sun, new THREE.CylinderGeometry(0.2, 0.2, 0.04, 28),
        mat(spec.sun, { emissive: 0xcc7a10, ei: 0.9, metal: 0.5, rough: 0.35 }), 0, 0, 0, 1, 1, 1, Math.PI / 2);
      for (var ri = 0; ri < 8; ri++) { var ra2 = ri / 8 * Math.PI * 2;
        add(sun, CONE, mat(spec.sun, { emissive: 0xcc7a10, ei: 0.7 }),
          Math.cos(ra2) * 0.27, Math.sin(ra2) * 0.27, 0, 0.035, 0.13, 0.025, 0, 0, ra2 - Math.PI / 2); }
      anim.push(function (t) { sun.rotation.z = t * 0.7; });
    }
    anim.push(function (t) { bird.position.y = 0.72 + Math.sin(t * 1.8) * 0.07; bh.rotation.y = Math.sin(t * 0.9) * 0.14; });
  }
  else if (plan === 'skywoman') {
    waterDisc(0x2e5e6e);
    var turtle = grp(body, 0, 0.1, 0); parts.turtle = turtle;
    ell(turtle, mat(spec.shell, { rough: 0.85 }), 0, 0.16, -0.05, 0.62, 0.3, 0.72);   // great turtle shell
    ell(turtle, mat(0x6e8a5a, { rough: 0.85 }), 0, 0.34, -0.05, 0.48, 0.2, 0.56);
    for (var shi = 0; shi < 5; shi++)
      ell(turtle, mat(0x3e5a3a, { rough: 0.9 }), (shi % 2 ? 0.24 : -0.24) * (shi === 4 ? 0 : 1),
        0.46, -0.38 + shi * 0.19, 0.17, 0.07, 0.15);                                  // shell plates
    ell(turtle, mat(0x5e7a52, { rough: 0.85 }), 0, 0.22, 0.78, 0.16, 0.14, 0.2);      // turtle head
    eyes(turtle, 0, 0.28, 0.94, 0.07, 0x1c2416);
    [[-0.58, 0.42], [0.58, 0.42], [-0.58, -0.5], [0.58, -0.5]].forEach(function (fp) {
      ell(turtle, mat(0x5e7a52, { rough: 0.85 }), fp[0], 0.08, fp[1], 0.2, 0.07, 0.26, 0, fp[0] > 0 ? -0.5 : 0.5);
    });
    ell(turtle, mat(0x7a6a4a, { rough: 1 }), 0, 0.5, -0.05, 0.4, 0.1, 0.46);          // first earth on shell
    var woman = grp(body, 0, 0.62, 0); parts.woman = woman;
    lathe(woman, [[0.36, 0.02], [0.3, 0.35], [0.21, 0.72], [0.24, 0.98], [0.14, 1.14]],
      mat(spec.cloth, { rough: 0.9 }), 0, 0, 0, 1, 1, 0.85);                           // plain long dress
    [-1, 1].forEach(function (s) {
      seg(woman, [s * 0.2, 1.02, 0], [s * 0.52, 0.78, 0.12], 0.07, 0.05, mat(spec.skin, { rough: 0.6 }));
      ell(woman, mat(spec.skin, { rough: 0.6 }), s * 0.55, 0.76, 0.13, 0.055, 0.07, 0.055);
    });
    for (var sdi = 0; sdi < 5; sdi++)                                                  // seeds in right hand
      ell(woman, mat(0xd8b468, { rough: 0.6 }), 0.55 + (sdi - 2) * 0.035, 0.82, 0.16, 0.022, 0.03, 0.022);
    humanHead(woman, spec.skin, spec.hair, 1.32, true);
    parts.birds = [];
    for (var bi = 0; bi < 5; bi++) {                                                   // birds supporting her
      var ba = bi / 5 * Math.PI * 2, birdlet = grp(body, Math.cos(ba) * 0.68, 1.05 + (bi % 2) * 0.22, Math.sin(ba) * 0.5);
      var bm = mat(bi % 2 ? 0x8aa8b8 : 0xd8d2c2, { rough: 0.9 });
      ell(birdlet, bm, 0, 0, 0, 0.09, 0.08, 0.14);
      ell(birdlet, bm, 0, 0.06, 0.13, 0.06, 0.06, 0.07);
      add(birdlet, CONE, mat(0xe8a83c, { rough: 0.6 }), 0, 0.04, 0.24, 0.025, 0.09, 0.025, Math.PI / 2);
      [-1, 1].forEach(function (s) {
        ell(birdlet, bm, s * 0.16, 0.05, -0.02, 0.17, 0.03, 0.09, 0, s * -0.3, s * 0.5);
      });
      birdlet.rotation.y = -ba + Math.PI / 2;
      parts.birds.push(birdlet);
      (function (b, ph) { var by = b.position.y; anim.push(function (t) { b.position.y = by + Math.sin(t * 3 + ph) * 0.05; b.rotation.z = Math.sin(t * 3 + ph) * 0.12; }); })(birdlet, bi * 1.3);
    }
    anim.push(function (t) { woman.position.y = 0.62 + Math.sin(t * 1.3) * 0.05; turtle.position.y = 0.1 + Math.sin(t * 1.1) * 0.03; });
  }

  aura(spec.aura, 0.85, 1.5);
  var scale = RARITY_SCALE[card.rarity] || 1;
  root.scale.setScalar(scale);
  root.userData = {
    id: id, card: card, parts: parts, meshCount: meshes,
    meta: { plan: plan, nation: RESEARCH[id].nation, scale: scale,
            emergence: emergenceFor(card), art: card.art },
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); }
  };
  return root;
}
function registerModels(registry) {
  CARDS.forEach(function (c) { registry[c.id] = function (THREE) { return buildModel(c.id, THREE); }; });
  return registry;
}

return {
  FACTION: FACTION, FACTIONS: FACTION, CARDS: CARDS, byId: byId,
  FUSIONS: FUSIONS, FX_FALLBACK: FX_FALLBACK, VOICES: VOICES,
  ARENA: ARENA, ARENAS: ARENA, ARENA_LIST: ARENA_LIST,
  RESEARCH: RESEARCH, ART_SPEC: ART_SPEC, MODEL_SPECS: MODEL_SPECS,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate,
  buildModel: buildModel, registerModels: registerModels
};
});
