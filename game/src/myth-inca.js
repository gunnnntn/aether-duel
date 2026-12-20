// Aether Duel — expansion mythology: INCA (Tawantinsuyu).
// 8 faction cards (Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Units +
// 1 Spell + 1 Artefact) + 2 cross-mythology Fusion cards, same schema as
// game/src/cards.js. Coordinator wires this module in; it does not modify
// data.js/cards.js/engine.js. Plain script like data.js/arenas.js:
// attaches window.AD.MYTH_INCA in the browser, module.exports under Node.
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-inca.md). Rarity is deck frequency, not lore rank.
//
// RESEARCH FIRST (Gun's rule): canonical forms were researched before
// finalising roster/art/model. RESEARCH[id] + ART_SPECS[id] record the
// canonical form, clothing, symbols, colours, variants, respectful limits
// and what must not change; buildModel() follows that sheet. Full
// citations in docs/myth-inca.md. Key limits baked in:
//  - Inti = youthful sun god, gold ray-splayed disc with a face (gold is
//    "sweat of the sun"); Mama Quilla = silver disc with a face (silver is
//    "tears of the moon"). Discs are identity, not decoration.
//  - Viracocha = remote creator / Old Man of the Sky. The bearded
//    pale-skinned portrait is a colonial-era layer, so he is an elder
//    Andean creator in a long unku with a staff, never a European saint.
//  - Supay = ambivalent shadow lord of Ukhu Pacha, NOT the Christian
//    devil. No pre-conquest image survives; horns/fangs are the colonial
//    Diablada layer, kept small and shadowy, no red devil/pitchfork.
//  - Illapa = thunder/rain god visualised as a man with a sling
//    (warak'a); the crack of the sling is thunder.
//  - Chakana stepped-cross meaning is a modern interpretation not
//    supported by scholarly literature, so the arena/art use stepped
//    terrace + trapezoidal niche forms instead of claiming chakana lore.
//  - Tocapu squares on unku tunics are abstract geometry; no fake
//    readable glyphs/text are baked into art or models.
// Models: buildModel(id, THREE) -> THREE.Group, base y=0, faces +Z,
// userData {idle(t), parts, meta} matching models.js convention.
// No BoxGeometry anywhere; ellipsoid/lathe/tube/segment forms only.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_INCA = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = ['Inca'];
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses existing engine keys where behaviour matches. New keys
// (spellIntiRaymi, illapaSling, artQuipu, mamaQuilla, intiSun,
// viracochaCreate) are flagged in docs/myth-inca.md with the nearest
// existing fx as fallback until the engine implements them.
var RAW = [
  // ---- Inca (8) ----
  ['kuntur','Kuntur','Kondor Hanan Pacha','Inca','Common','Unit',2,2,2,1.4,
    'Terbang: lewati unit darat','flying',['flying'],'condor',0.40,
    'Ia tidak mengepak untuk naik. Angin Andes yang mengangkatnya.'],
  ['inti-raymi','Inti Raymi','Festival Matahari','Inca','Common','Spell',3,0,0,6.6,
    'Sembuhkan kristal 3, unit segaris +1 ATK','spellIntiRaymi',['heal','buff'],'spell-inti-raymi',0.45,
    'Hari terpendek dirayakan agar matahari mau kembali.'],
  ['illapa','Illapa','Pemilik Umban Guntur','Inca','Rare','Unit',4,4,4,1.4,
    'Umban petir: 1 damage ke jalur lawan','illapaSling',['poison'],'illapa-sling',0.34,
    'Bunyi umbannya adalah guntur. Batunya adalah petirnya.'],
  ['quipu','Quipu Tawantinsuyu','Simpul Ingatan Kekaisaran','Inca','Rare','Artefact',4,0,0,8.4,
    'Unit Inca +1 HP','artQuipu',['buff'],'artefact-quipu',0.48,
    'Empat penjuru dunia, diingat oleh simpul-simpul tali.'],
  ['mama-quilla','Mama Quilla','Ibu Bulan Perak','Inca','Epic','Unit',5,3,6,2.8,
    'Kalender bulan: bekukan 1 unit, sembuhkan kristal 2','mamaQuilla',['freeze','heal'],'mama-quilla',0.34,
    'Perak adalah air matanya. Kalender adalah janji-janjinya.'],
  ['supay','Supay','Penguasa Bayangan Ukhu Pacha','Inca','Epic','Unit',6,5,5,3.2,
    'Jemput bayangan: bunuh unit HP<=2','execute',['execute','lifesteal'],'supay-shadow',0.36,
    'Ia bukan iblis. Ia bayangan yang menunggu di bawah dunia.'],
  ['inti','Inti','Dewa Matahari Qorikancha','Inca','Legendary','Unit',8,6,7,4.6,
    'Sinar matahari: 2 damage semua jalur','intiSun',[],'inti-disc',0.32,
    'Emas adalah keringatnya. Kekaisaran adalah anaknya.'],
  ['viracocha','Viracocha','Pencipta dari Danau Titicaca','Inca','Legendary','Unit',8,5,8,4.8,
    'Ciptakan kembali: bangkitkan unit epic, tarik 1 kartu','viracochaCreate',['revive','draw'],'viracocha-creator',0.32,
    'Ia menciptakan matahari, lalu pergi berjalan di atas air.'],

  // ---- Fusion (2, invented cross-mythology combinations, labelled) ----
  ['amaru-petir','Amaru Petir','Ular Suci Pembawa Hujan','Fusion','Epic','Fusion',6,5,6,2.4,
    'Arus bawah tanah: tarik musuh ke jalurnya','pull',['pull','poison'],'amaru-serpent',0.44,
    'Ular dari dunia bawah membawa hujan ke dunia atas.'],
  ['kuntur-surya','Kuntur Surya','Kondor Emas Fajar','Fusion','Legendary','Fusion',7,6,7,2.6,
    'Terbang: 1 damage ke jalur lawan','griffin',['flying','poison'],'golden-condor',0.38,
    'Sayap kondor, bulu matahari, fajar yang tidak bisa ditolak.']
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

// Fusion recipes: one Inca ingredient + one existing Greek card
// (cross-mythology by construction). Engine fallback as in cards.js:
// any 2 friendly units in one lane with combined cost >= minCombinedCost
// may fuse for +1 energy, so a pure Inca deck is never locked out.
var FUSIONS = [
  { id: 'amaru-petir', home: 'Inca', recipe: ['illapa', 'hippocampus'],
    minCombinedCost: 6, energyCost: 1,
    note: 'Inca x Sea: thunder-slinger + sea-horse = rain serpent Amaru' },
  { id: 'kuntur-surya', home: 'Inca', recipe: ['kuntur', 'phoenix'],
    minCombinedCost: 6, energyCost: 1,
    note: 'Inca x Olympus: Andean condor + fire bird = golden dawn condor' }
].map(function (f) { f.card = byId[f.id]; return f; });

// Hero power (cost 2, benchmarked vs Zeus 3 dmg / Poseidon wave+heal 2 /
// Hades token in data.js: comparable swing, no strictly-better effect).
var HERO_POWERS = {
  Inca: { name: 'Sinar Inti', cost: 2, god: 'Inti', color: '#e0a83c',
    desc: '2 damage ke satu unit musuh dan sembuhkan kristalmu terlemah 1. Tanpa unit musuh: sembuhkan kristalmu terlemah 3.' }
};
// Faction entry in data.js FACTIONS shape, for the coordinator to merge.
var FACTION_INFO = {
  Inca: { name: 'Inca', god: 'Inti', color: '#e0a83c',
    hero: HERO_POWERS.Inca }
};

// Voice profiles, audio.js VOICES-compatible {f:Hz, t:waveform} + timbre.
// Keys: lowercase slug for named gods + faction name, as in audio.js.
var VOICES = {
  inti:         { f: 147, t: 'triangle', timbre: 'bright solar tenor, warm gold overtone' },
  viracocha:    { f: 82,  t: 'sine',     timbre: 'ancient, distant, slow creator bass' },
  'mama-quilla':{ f: 220, t: 'sine',     timbre: 'calm silver alto, night-calendar hush' },
  supay:        { f: 73,  t: 'sine',     timbre: 'shadow whisper from below, ambivalent not snarling' },
  illapa:       { f: 104, t: 'sawtooth', timbre: 'thunder baritone, sling-crack edge' },
  Inca:         { f: 131, t: 'triangle', timbre: 'highland, sturdy, ceremonial' }
};

// Arena theme spec in arenas.js palette format (exact field names).
// Pillars stay on the existing rim/plinth system (three mirrored pairs +
// brazier pair, plinths sunk into the floor, never in a lane or before a
// crystal); only capital/motif/material change, lane colours never do.
var ARENAS = {
  qorikancha: {
    id: 'qorikancha', name: 'Qorikancha, Pelataran Emas',
    unlock: 'Menang melawan kubu Inca',
    sky: { low: [0.24, 0.30, 0.42], mid: [0.85, 0.62, 0.40], top: [1.0, 0.85, 0.60],
           sunDir: [-0.5, 0.32, -0.8], sunCol: [1.0, 0.80, 0.48] },
    fog: { color: 0x6a5a48, near: 44, far: 135 },
    hemi: [0xffe4bc, 0x3e3428, 1.08],
    sun: [0xffdfa8, 3.1, -22, 24, -26], fill: [0x9fd0d8, 0.5],
    stone: { h: 36, s: 16, l: 46 }, marble: '#6a5a44', rock: { h: 34, s: 18, l: 34 },
    trim: 0xd9a83f, trimEmissive: 0x5a3805, rune: '255,214,130',
    heart: 0xffc85e, heartEmissive: 0xd88a1e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xfff0d8, cloudOpacity: 0.4, ambient: 'wisps', pillarH: 1.05, lintel: true,
    props: ['gold sun disc with ray fringe above the far lintel, smaller silver moon disc beside it',
            'Sacsayhuaman-style zigzag ashlar wall silhouette beyond opponent rim (fitted polygonal stones, no mortar lines)',
            'stepped agricultural terraces (andenes) with ichu grass on rim rocks, left and right',
            'condor circling high above the arena, puma statue pair flanking player crystals (Kay Pacha), serpent relief band on floor edge (Ukhu Pacha) — the three-realm trilogy, labelled as the familiar interpretation',
            'miniature gold maize stalks + gold llama figures in side niches, after the Coricancha golden enclosure accounts',
            'snow-capped Andean peaks + thin high-altitude dawn sky beyond the fog'],
    pillars: 'ashlar stone pillars with trapezoidal niche recesses (canonical Inca doorway/niche profile) on the shaft, gold trim band, tocapu-square abstract band on the capital (geometry only, no glyphs), warm brazier flames; lintel carries the gold sun disc'
  }
};
var ARENA_LIST = [{ id: 'qorikancha', name: ARENAS.qorikancha.name,
                   unlock: ARENAS.qorikancha.unlock }];

// ---- Research sheet (Gun's rule). form/head/body/limbs/clothing/weapons/
// symbols/colours/variants/limits/mustNotChange per card. Sources are
// cited fully in docs/myth-inca.md.
var RESEARCH = {
 kuntur:{form:'Andean condor (kuntur), sacred bird of Hanan Pacha (upper world) in the familiar condor/puma/serpent three-realm reading',head:'bald pink-grey head, hooked ivory beak, white neck ruff; male has comb and throat wattle',body:'huge black body, broad soaring wings with white upper-wing patches, short wedge tail',limbs:'two great wings held flat in soaring dihedral, feathered legs, blunt talons (scavenger, not eagle claws)',clothing:'none',weapons:'none; size and altitude',symbols:'Andes peaks, Temple of the Condor rock wings at Machu Picchu',colours:'black, white ruff/patches, pink-grey bare head',variants:'juvenile is brown; card uses adult',limits:'living sacred symbol of the Andes; majestic scavenger, never a monster or eagle',mustNotChange:'black wings + white patches + white ruff + bald head + hooked beak'},
 'inti-raymi':{form:'Inti Raymi, festival of the sun at the June solstice, the great state festival of Cusco (Coricancha/Sacsayhuaman)',head:'none (place/festival spell); gold sun disc rises over terraces',body:'stepped terraces, ashlar walls, dawn light, gold maize',limbs:'none; no crowd portraits needed',clothing:'none',weapons:'none',symbols:'sun disc, terraces, gold maize stalks',colours:'dawn gold, terrace green, ashlar grey-brown',variants:'modern Inti Raymi re-enactment is a living festival; card shows the place and dawn, not costumed actors',limits:'no human/animal sacrifice depiction, no mummies, no ritual re-enactment scene',mustNotChange:'sunrise over terraces + gold disc + maize, empty of people'},
 illapa:{form:'Illapa (Inti-Illapa, Apu Illapu), thunder/lightning/rain god, third of the great triad with Viracocha and Inti; rain drawn from the Milky Way',head:'human male head, dark hair, gold ear spools',body:'standing man in shining garment (lightning sheen)',limbs:'arm swung back whirling a sling (warak\'a) overhead',clothing:'unku tunic with abstract tocapu-square band, mantle',weapons:'sling whose crack is thunder; war club is a variant symbol of the bolt (not both at once)',symbols:'lightning zigzag, rain clouds, Milky Way band',colours:'storm slate, silver-white lightning, deep red unku',variants:'jar of water poured as rain; shining garment; club-bearer',limits:'agricultural rain god prayed to by commoners; not a Thor clone with hammer',mustNotChange:'sling whirling overhead + lightning + rain, no hammer'},
 quipu:{form:'Quipu/khipu, knotted-cord recording device of Tawantinsuyu: census, tribute, labour records (possibly narrative), kept by quipukamayuq specialists',head:'none (artefact)',body:'thick primary cord with many pendant cords hanging in ordered groups, knots at measured heights, subsidiary branch cords',limbs:'none',clothing:'none',weapons:'none',symbols:'knot groups, dyed cotton/camelid fibre colours',colours:'undyed cream, madder red, indigo, ochre, dark brown cords',variants:'Wari antecedents; Inca imperial quipus are the card form',limits:'real administrative technology, not a magic rope or dreamcatcher; no fake readable code claimed',mustNotChange:'primary cord + hanging pendant cords + visible knot groups'},
 'mama-quilla':{form:'Mama Quilla (Mama Killa), Moon Mother, wife/sister of Inti, regulator of calendars and women\'s cycles; Coya queen as her daughter/leader of moon worship',head:'woman\'s face before a silver disc with human features; long black hair',body:'dignified standing woman',limbs:'human arms, one raised toward the moon disc',clothing:'long anaku dress, lliclla shawl pinned with a tupu pin, woven belt (chumpi)',weapons:'none',symbols:'silver moon disc (silver = tears of the moon), stars, calendar count of moons',colours:'silver, deep night blue, woven red shawl',variants:'silver disc idol in Coricancha opposite Inti\'s gold disc',limits:'dignified goddess, modest dress, no pin-up fantasy; lunar not witchy',mustNotChange:'silver disc behind head + anaku/lliclla + tupu pin'},
 supay:{form:'Supay (Quechua supay, shadow), ambivalent lord of Ukhu Pacha, the inner/below world of the dead, ancestors, fertility and metals; guide of the dead, propitiated not simply evil',head:'shadowy human-feline face, long ears, glassy star-like eyes, fangs; small horns are the colonial layer',body:'dark cloaked humanoid emerging from a cave mouth / earth crack',limbs:'human arms, clawed hands kept restrained',clothing:'dark mantle with mineral glints (ore of the mines)',weapons:'none; shadow and passage',symbols:'cave, serpent of the below world, ore crystals, ancestor bones kept abstract',colours:'near-black indigo, ash grey, faint mineral teal/gold glints',variants:'Diablada carnival devil mask (colonial Catholic layer), El Tio of the mines; no pre-conquest image survives',limits:'NEVER red Christian devil, pitchfork, hellfire or horror caricature; ambivalent shadow lord, dignified and unsettling',mustNotChange:'shadow form + cave + feline ears/eyes, no devil costume'},
 inti:{form:'Inti, sun god, ranking deity of the state pantheon, divine ancestor of the Sapa Inca, warmth that matures crops; chief temple Coricancha (Golden Enclosure) in Cusco',head:'youthful radiant face (boy/young-man variant) centred on a gold ray-splayed disc with a face; gold ear spools',body:'young standing god, arms open in blessing/authority',limbs:'human arms raised/open',clothing:'fine unku with abstract tocapu-square band, gold ornaments; mascapaycha fringe is the Sapa Inca ruler\'s insignia and is NOT used, to avoid confusing god with emperor',weapons:'none; sun rays',symbols:'gold disc with flame-like rays, gold maize, Coricancha ashlar wall',colours:'gold, dawn orange, deep red unku',variants:'Punchao idol: boy with rays from the head; pure disc-with-face idol',limits:'state god and living Quechua reverence; radiant and dignified, not a cartoon sun with sunglasses',mustNotChange:'gold disc + rays behind head + youthful face + ear spools'},
 viracocha:{form:'Viracocha (Wiraqucha), creator of earth, humans and animals, culture hero and teacher, Old Man of the Sky, emerged from Lake Titicaca, made sun/moon/stars, then travelled teaching and departed over the sea',head:'elder Andean man, grey-streaked long hair and beard kept modest (beard/pale skin is the colonial portrait layer, not canonical)',body:'tall elder in long robe/unku, walking staff in hand, other hand raised in creation/teaching',limbs:'human arms; staff planted like the golden staff of the Manco Capac origin story is a related motif, kept as a plain staff here',clothing:'long undyed/cream unku with woven band, mantle',weapons:'staff, not a weapon',symbols:'Lake Titicaca shore, first dawn, stars being set in place, sun crown is a variant (kept as faint halo disc, smaller than Inti\'s)',colours:'cream, lake teal, dawn gold, grey hair',variants:'gold figure about the size of a 10-year-old child in his Cusco temple; sun-as-crown with thunderbolts in some depictions',limits:'remote creator, dignified elder; never European saint/coloniser portrait, never mocked',mustNotChange:'elder creator + staff + lake dawn + raised creating hand'},
 'amaru-petir':{form:'INVENTED fusion built on Amaru, sacred serpent associated with wisdom, water, earth and the underworld, plus Illapa thunder',head:'serpent head with small crest, forked tongue',body:'great coiled serpent rising from a mountain lake, rain falling from its coils',limbs:'none; small fins are artistic licence, labelled fusion',clothing:'none',weapons:'lightning along the spine (fusion invention)',symbols:'lake, rain, lightning, terraces below',colours:'deep teal-green scales, silver belly, white lightning',variants:'amaru forms vary widely in Andean art; no single canonical portrait claimed',limits:'labelled fusion invention; serpent of water/earth, not a European dragon (no bat wings)',mustNotChange:'coiled serpent + rain + lightning, no dragon wings'},
 'kuntur-surya':{form:'INVENTED fusion: Andean condor of Hanan Pacha + phoenix/sun fire',head:'condor bald head and hooked beak with gold crest feathers (fusion invention)',body:'condor body, black wings edged in gold flame feathers, white ruff',limbs:'great soaring wings, blunt talons',clothing:'none',weapons:'dawn fire trail',symbols:'rising sun disc behind, Andes peaks below',colours:'black, white, gold flame',variants:'none',limits:'labelled fusion invention; condor anatomy stays condor, fire is the fusion layer',mustNotChange:'condor form + gold flame feather edges + sun disc'}
};

// ---- 2D art specs (flat painted panel, no baked text; UI typesets all
// text/numbers). Anti-AI-slop: one clear subject, correct anatomy/hands,
// one light source, restrained glow, varied composition per card.
var ART_SPECS = {
 kuntur:{composition:'condor soaring three-quarter view, wings flat and huge across frame, Andes peaks and terraces far below',palette:'black/white plumage, dawn gold sky, slate peaks',must:'white wing patches, white ruff, bald head, hooked beak, separated primary feathers',mustNot:'eagle beak/claws, extra wings, cartoon bird'},
 'inti-raymi':{composition:'wide dawn over stepped terraces and zigzag ashlar wall, gold sun disc cresting the ridge, gold maize in foreground',palette:'dawn gold, terrace green, ashlar grey',must:'terraces, ashlar wall, sun disc, maize',mustNot:'people, sacrifice, mummies, text'},
 illapa:{composition:'low angle, sling whirling overhead in a blurred arc, lightning splitting rain clouds behind',palette:'storm slate, silver lightning, deep red unku',must:'sling in raised hand, correct hands, rain, ear spools',mustNot:'hammer, Thor costume, extra arms'},
 quipu:{composition:'still life: quipu draped over a stone ledge, pendant cords and knot groups in sharp focus, woven textile beneath',palette:'cream/red/indigo/ochre cords, warm stone',must:'primary cord, hanging pendants, knot groups',mustNot:'dreamcatcher ring, feathers, readable fake code'},
 'mama-quilla':{composition:'woman in anaku and red lliclla before a large silver moon disc, stars and Cusco rooftops/terraces below',palette:'silver, night blue, woven red',must:'silver disc, tupu pin, long black hair, modest dress',mustNot:'witch hat, sexualised dress, gold disc (that is Inti)'},
 supay:{composition:'shadow figure emerging from a cave mouth in a cliff, serpent silhouette at his feet, mineral glints in the rock',palette:'near-black indigo, ash, faint teal/gold glints',must:'feline ears, star-like eyes, cave, shadow mantle',mustNot:'red devil, pitchfork, hellfire, Diablada carnival costume as base form'},
 inti:{composition:'youthful god centred before a huge gold ray disc, Coricancha ashlar wall and gold maize below, arms open',palette:'gold, dawn orange, deep red',must:'ray disc with face motif, ear spools, tocapu-square band (abstract)',mustNot:'mascapaycha fringe, sunglasses sun, garbled glyphs'},
 viracocha:{composition:'elder creator standing on Lake Titicaca shore at first dawn, staff planted, raised hand setting stars, reed boats far behind',palette:'cream robe, lake teal, dawn gold',must:'elder, staff, lake, first light',mustNot:'European saint portrait, crown of thorns/halo of Christianity, coloniser armour'},
 'amaru-petir':{composition:'great serpent coiling out of a mountain lake, rain sheeting from coils, lightning along spine, terraces below',palette:'teal-green scales, silver, white lightning',must:'serpent coils, rain, lake',mustNot:'bat wings, dragon horns, European dragon head'},
 'kuntur-surya':{composition:'condor banking across a rising sun disc, gold flame edging the black wing feathers, peaks below',palette:'black/white condor, gold fire, dawn sky',must:'condor anatomy, white ruff/patches, flame feather edges',mustNot:'phoenix head swap, eagle form, extra wings'}
};

// ---- 3D model specs: one per card, derived from RESEARCH + art palette.
// plan: humanoid|condor|serpent|spell|artefact
var MODEL_SPECS = {
 kuntur:{plan:'condor',body:0x1e2026,accent:0xf2f0ea,head:0xc8a0a0,aura:0xffe0a8},
 'inti-raymi':{plan:'spell',kind:'inti-raymi',aura:0xffc85e},
 illapa:{plan:'humanoid',skin:0xa8764e,cloth:0x8a2e2e,hair:0x1e1610,sling:true,earSpools:true,aura:0xc8e4ff},
 quipu:{plan:'artefact',kind:'quipu',aura:0xffd98a},
 'mama-quilla':{plan:'humanoid',skin:0xb8845e,cloth:0x2e3a5e,shawl:0xa83a3a,hair:0x14100e,female:true,moonDisc:true,tupu:true,aura:0xd8e4f4},
 supay:{plan:'humanoid',skin:0x3a3644,cloth:0x1c1a26,hair:0x100e16,shadow:true,feline:true,aura:0x6fe8c8},
 inti:{plan:'humanoid',skin:0xc89870,cloth:0x9a3428,hair:0x1e1610,sunDisc:true,earSpools:true,armsOpen:true,aura:0xffc85e},
 viracocha:{plan:'humanoid',skin:0xa8764e,cloth:0xe8dcc0,hair:0xb8b0a0,beard:true,staff:true,elder:true,aura:0x9fd8e8},
 'amaru-petir':{plan:'serpent',body:0x2e6a5e,belly:0xb8c8bc,aura:0xc8e4ff},
 'kuntur-surya':{plan:'condor',body:0x24222a,accent:0xf2f0ea,head:0xc8a0a0,golden:true,aura:0xffb45e}
};
var RARITY_SCALE = { Common: 0.82, Rare: 0.98, Epic: 1.2, Legendary: 1.45 };

function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown Inca card ' + id);
  var anim = [], parts = {};
  var root = new THREE.Group(); root.name = 'inca-' + id;
  function mat(color, o) {
    o = o || {};
    var p = { color: color, roughness: o.rough != null ? o.rough : 0.7,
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
  var SILVER = mat(0xc8d2dc, { metal: 0.85, rough: 0.3 });
  var DARK = mat(0x1c1610, { rough: 0.85 });
  var STONE = mat(0x7a6a56, { rough: 0.95 });

  function disc(p, r, material, rayMaterial, y, z, rays) {
    var d = grp(p, 0, y, z);
    mesh(d, new THREE.CylinderGeometry(r, r, 0.045, 36), material,
         0, 0, 0, 1, 1, 1, Math.PI / 2, 0, 0);
    mesh(d, TOR, material, 0, 0, 0.03, r, r, r);
    // face motif on the disc (canonical disc-with-face), kept abstract
    ell(d, rayMaterial, -r * 0.32, r * 0.16, 0.05, r * 0.10, r * 0.07, 0.03);
    ell(d, rayMaterial, r * 0.32, r * 0.16, 0.05, r * 0.10, r * 0.07, 0.03);
    ell(d, rayMaterial, 0, -r * 0.05, 0.05, r * 0.09, r * 0.16, 0.03);
    tube(d, [[-r * 0.3, -r * 0.42, 0.05], [0, -r * 0.52, 0.05], [r * 0.3, -r * 0.42, 0.05]],
         r * 0.05, rayMaterial);
    if (rays) for (var i = 0; i < 16; i++) {
      var a = i / 16 * Math.PI * 2, long = i % 2 === 0;
      mesh(d, CONE, rayMaterial, Math.cos(a) * r * 1.22, Math.sin(a) * r * 1.22, 0,
           r * 0.09, r * (long ? 0.52 : 0.34), r * 0.05, 0, 0, a - Math.PI / 2);
    }
    parts.aura = d; bob(d, 0.03, 1.2);
    return d;
  }
  function tocapuBand(p, y, r) { // abstract woven squares, no glyphs
    var cols = [0xa83a3a, 0xe8dcc0, 0x2e4a7a, 0xd9a83f, 0x3e6e46];
    for (var i = 0; i < 12; i++) {
      var a = i / 12 * Math.PI * 2;
      ell(p, mat(cols[i % cols.length], { rough: 0.9 }),
          Math.cos(a) * r, y, Math.sin(a) * r, 0.045, 0.055, 0.02, 0, -a + Math.PI / 2, 0);
    }
  }

  function humanoid() {
    var skinM = mat(spec.skin, { rough: 0.62, opacity: spec.shadow ? 0.92 : 1 });
    var clothM = mat(spec.cloth, { rough: 0.92 });
    var body = grp(root, 0, 0, 0); parts.body = body;
    if (spec.shadow) { // cave mouth behind Supay
      var cave = lathe(body, [[0.85, 0.0], [0.80, 0.7], [0.62, 1.45], [0.30, 1.95], [0.02, 2.1]],
                       mat(0x2e2a34, { rough: 1 }), 0, 0, -0.55, 1);
      cave.scale.z = 0.55;
      ell(body, mat(0x100e16, { rough: 1 }), 0, 0.95, -0.42, 0.52, 0.85, 0.18);
      for (var ci = 0; ci < 7; ci++) { // mineral glints in the rock
        var ca = ci * 2.4;
        ell(body, mat(ci % 2 ? 0x3fae96 : 0xd9a83f, { emissive: ci % 2 ? 0x1e5a4a : 0x6a4208, ei: 0.7 }),
            Math.cos(ca) * 0.72, 0.35 + (ci % 4) * 0.42, -0.28, 0.035, 0.05, 0.03);
      }
      tube(body, [[-0.62, 0.10, 0.28], [-0.25, 0.16, 0.48], [0.28, 0.10, 0.42], [0.62, 0.20, 0.22]],
           0.055, mat(0x2e4a42, { rough: 0.7 })); // serpent of the below world
      ell(body, mat(0x2e4a42, { rough: 0.7 }), 0.66, 0.24, 0.20, 0.09, 0.07, 0.12);
    }
    // lower garment: anaku skirt / long unku / tunic + legs
    if (spec.female || spec.elder || spec.shadow) {
      lathe(body, [[0.36, 0.02], [0.32, 0.32], [0.22, 0.74], [0.18, 0.96]], clothM, 0, 0, 0, 1);
    } else {
      lathe(body, [[0.28, 0.44], [0.25, 0.68], [0.20, 0.94]], clothM, 0, 0, 0, 1);
      [-1, 1].forEach(function (s) {
        seg(body, s * 0.13, 0.56, 0, s * 0.15, 0.07, 0.02, 0.085, skinM);
        ell(body, mat(0x6a4a2e, { rough: 0.9 }), s * 0.15, 0.035, 0.09, 0.07, 0.035, 0.13);
      });
    }
    // torso unku + tocapu band + woven belt
    lathe(body, [[0.20, 0.90], [0.24, 1.12], [0.26, 1.34], [0.20, 1.50], [0.10, 1.58]], clothM, 0, 0, 0, 1);
    ell(body, clothM, 0, 1.36, 0.03, 0.25, 0.20, 0.18);
    tocapuBand(body, 1.06, 0.245);
    mesh(body, TOR, mat(0x6a3a2e, { rough: 0.9 }), 0, 0.98, 0, 0.22, 0.22, 0.22, Math.PI / 2, 0, 0);
    if (spec.shawl) { // lliclla over shoulders + tupu pin
      var sh = lathe(body, [[0.40, 0.72], [0.34, 1.12], [0.27, 1.44], [0.18, 1.56]],
                     mat(spec.shawl, { rough: 0.95, side: true }), 0, 0, -0.04, 1);
      sh.scale.z = 0.78; parts.cloak = sh; sway(sh, 'x', 0.025, 1.3);
      ell(body, SILVER, 0, 1.42, 0.24, 0.055, 0.055, 0.03); // tupu head
      seg(body, 0, 1.42, 0.24, 0, 1.20, 0.26, 0.012, SILVER);
    }
    if (spec.shadow) { // mineral-glint mantle
      var mn = lathe(body, [[0.44, 0.22], [0.38, 0.82], [0.29, 1.32], [0.20, 1.54]],
                     mat(0x241f30, { rough: 0.95, side: true }), 0, 0, -0.13, 1);
      mn.scale.z = 0.58; parts.cloak = mn; sway(mn, 'x', 0.03, 1.1);
    }
    // arms posed per identity
    var armPose = { L: [-0.36, 1.02, 0.12], R: [0.38, 1.10, 0.14] };
    if (spec.armsOpen) { armPose.L = [-0.52, 1.52, 0.10]; armPose.R = [0.52, 1.52, 0.10]; }
    if (spec.sling) { armPose.R = [0.40, 1.78, 0.08]; armPose.L = [-0.34, 0.98, 0.16]; }
    if (spec.staff) { armPose.R = [0.36, 1.16, 0.16]; armPose.L = [-0.46, 1.66, 0.10]; }
    if (spec.moonDisc) { armPose.R = [0.44, 1.62, 0.10]; armPose.L = [-0.34, 1.04, 0.16]; }
    if (spec.shadow) { armPose.L = [-0.44, 1.24, 0.22]; armPose.R = [0.44, 1.24, 0.22]; }
    ['L', 'R'].forEach(function (side) {
      var s = side === 'L' ? -1 : 1, end = armPose[side];
      var arm = grp(body, s * 0.25, 1.44, 0);
      seg(arm, 0, 0, 0, (end[0] - s * 0.25) * 0.55, (end[1] - 1.44) * 0.55, end[2] * 0.5, 0.085, skinM);
      seg(arm, (end[0] - s * 0.25) * 0.55, (end[1] - 1.44) * 0.55, end[2] * 0.5,
          end[0] - s * 0.25, end[1] - 1.44, end[2], 0.066, skinM);
      ell(arm, skinM, end[0] - s * 0.25, end[1] - 1.44, end[2], 0.06, 0.075, 0.06);
      if (spec.shadow) for (var fi = -1; fi <= 1; fi++) // restrained claws
        mesh(arm, CONE, mat(0x8a94a4, { rough: 0.5 }),
             end[0] - s * 0.25 + fi * 0.04, end[1] - 1.52, end[2] + 0.05,
             0.014, 0.07, 0.014, 2.6, 0, fi * 0.3);
      parts['arm' + side] = arm; sway(arm, 'x', 0.045, 1.4, s > 0 ? 0 : 1.2);
    });
    // head
    var head = grp(body, 0, 1.74, 0); parts.head = head;
    ell(head, skinM, 0, 0, 0, 0.155, 0.185, 0.165);
    ell(head, skinM, 0, -0.10, 0.05, 0.115, 0.10, 0.12);
    ell(head, skinM, 0, -0.02, 0.165, 0.032, 0.05, 0.045);
    var eyeM = spec.shadow ? mat(0xbfe8ff, { emissive: 0x4a8ab8, ei: 1.2 }) : DARK;
    [-1, 1].forEach(function (s) {
      ell(head, eyeM, s * 0.058, 0.025, 0.145, 0.021, 0.017, 0.014);
      ell(head, skinM, s * 0.155, -0.01, 0, 0.03, 0.055, 0.04);
    });
    var hairM = mat(spec.hair, { rough: 0.95 });
    ell(head, hairM, 0, 0.085, -0.045, 0.165, 0.14, 0.17);
    if (spec.female) tube(head, [[0, 0.10, -0.13], [0, -0.28, -0.21], [0.03, -0.66, -0.18]], 0.09, hairM);
    if (spec.elder) {
      tube(head, [[0, 0.08, -0.13], [-0.04, -0.34, -0.19], [0, -0.62, -0.15]], 0.075, hairM);
      tube(head, [[0, -0.10, 0.10], [0.01, -0.34, 0.14], [0, -0.56, 0.10]], 0.08, hairM); // modest beard
      ell(head, hairM, 0, -0.13, 0.13, 0.11, 0.07, 0.07);
    }
    if (spec.earSpools) [-1, 1].forEach(function (s) { // gold ear ornaments
      mesh(head, new THREE.CylinderGeometry(0.055, 0.055, 0.03, 18), GOLD,
           s * 0.17, -0.04, 0.01, 1, 1, 1, 0, 0, Math.PI / 2);
    });
    if (spec.feline) [-1, 1].forEach(function (s) {
      mesh(head, CONE, mat(0x241f30, { rough: 0.95 }), s * 0.11, 0.24, -0.02,
           0.055, 0.26, 0.04, 0, 0, s * -0.18); // long feline ears
      mesh(head, CONE, mat(0x4a4258, { rough: 0.8 }), s * 0.06, 0.20, -0.06,
           0.032, 0.16, 0.032, -0.25, 0, s * -0.35); // small colonial-layer horns
      mesh(head, CONE, mat(0xe8e0cc, { rough: 0.6 }), s * 0.055, -0.17, 0.13,
           0.02, 0.09, 0.02, Math.PI, 0, 0); // fangs
    });
    sway(head, 'y', 0.06, 0.9);
    // identity props
    if (spec.sunDisc) {
      disc(body, 0.52, mat(0xe8b84a, { metal: 0.75, rough: 0.3, emissive: 0x7a4a08, ei: 0.55 }),
           mat(0xc8862a, { metal: 0.7, rough: 0.35, emissive: 0x6a3a08, ei: 0.45 }), 1.82, -0.26, true);
      particles(body, 30, 0xffd98a, 0.05, 0.9, 1.6, 0.15);
    }
    if (spec.moonDisc) {
      disc(body, 0.46, mat(0xd8e2ec, { metal: 0.8, rough: 0.28, emissive: 0x3a4a6a, ei: 0.4 }),
           mat(0x9aa8bc, { metal: 0.75, rough: 0.35 }), 1.86, -0.26, false);
      particles(body, 26, 0xd8e8ff, 0.045, 0.85, 1.5, 0.2);
    }
    if (spec.sling) {
      var hand = armPose.R, sling = grp(body, hand[0], hand[1], hand[2]);
      parts.weapon = sling;
      tube(sling, [[0, 0, 0], [0.22, 0.30, -0.06], [0.48, 0.34, -0.14]], 0.016,
           mat(0x8a6a4a, { rough: 0.95 })); // warak'a cord
      ell(sling, mat(0x6a4a2e, { rough: 0.95 }), 0.30, 0.34, -0.10, 0.09, 0.045, 0.06, 0, 0, 0.5); // pouch
      ell(sling, mat(0x9aa4ae, { rough: 0.6 }), 0.52, 0.36, -0.15, 0.05, 0.05, 0.05); // stone
      anim.push(function (t) { sling.rotation.z = Math.sin(t * 5.2) * 0.38; }); // whirling
      // lightning zigzag + rain
      var boltM = mat(0xeaf4ff, { emissive: 0x8ab8e8, ei: 1.1 });
      tube(body, [[-0.55, 2.15, -0.35], [-0.38, 1.72, -0.35], [-0.52, 1.70, -0.35], [-0.30, 1.28, -0.35]],
           0.028, boltM);
      particles(body, 34, 0x9fd0e8, 0.04, 0.95, 1.9, 0.1);
    }
    if (spec.staff) {
      var st = grp(body, armPose.R[0], 0, armPose.R[2]); parts.weapon = st;
      seg(st, 0, 0.02, 0, 0, 1.78, 0, 0.03, mat(0x6a4a2e, { rough: 0.85 }));
      ell(st, GOLD, 0, 1.86, 0, 0.055, 0.09, 0.055);
      mesh(st, TOR, GOLD, 0, 1.86, 0, 0.10, 0.10, 0.10);
      // lake water at his feet + first stars
      var lake = lathe(body, [[0.78, 0.0], [0.74, 0.05], [0.60, 0.09]],
                       mat(0x2e6a7a, { rough: 0.35, opacity: 0.94 }), 0, 0, 0.08, 1);
      lake.scale.z = 0.8;
      particles(body, 28, 0xffe8b8, 0.045, 0.95, 1.9, 0.5);
    }
    if (spec.shadow) particles(body, 22, 0x6fe8c8, 0.04, 0.8, 1.4, 0.1);
    bob(body, 0.022, 1.5);
    return 2.05;
  }

  function condor() {
    var bodyM = mat(spec.body, { rough: 0.92 });
    var accentM = mat(spec.accent, { rough: 0.95 });
    var goldM = mat(0xe8a83c, { rough: 0.55, emissive: 0x7a4208, ei: 0.65 });
    var body = grp(root, 0, 0.55, 0); parts.body = body;
    if (spec.golden) disc(root, 0.55, mat(0xe8b84a, { metal: 0.7, rough: 0.3, emissive: 0x7a4a08, ei: 0.5 }),
                          goldM, 1.35, -0.85, true);
    ell(body, bodyM, 0, 0.42, 0, 0.30, 0.30, 0.52);              // barrel
    ell(body, accentM, 0, 0.30, 0.10, 0.24, 0.20, 0.40);         // pale underside hint
    ell(body, bodyM, 0, 0.50, -0.58, 0.26, 0.10, 0.30, 0.35, 0, 0); // wedge tail
    // head: bald, hooked beak, white ruff
    var head = grp(body, 0, 0.72, 0.52); parts.head = head;
    mesh(head, TOR, accentM, 0, -0.10, -0.08, 0.17, 0.15, 0.17, Math.PI / 2.6, 0, 0); // ruff
    ell(head, mat(spec.head, { rough: 0.7 }), 0, 0.02, 0.02, 0.115, 0.13, 0.14);
    mesh(head, CONE, mat(0xe8dcc0, { rough: 0.55 }), 0, -0.02, 0.22,
         0.055, 0.24, 0.06, Math.PI / 1.85, 0, 0);               // hooked beak
    ell(head, mat(0xc88a8a, { rough: 0.7 }), 0, -0.12, 0.10, 0.05, 0.09, 0.06); // wattle
    if (spec.golden) for (var gi = -2; gi <= 2; gi++)
      ell(head, goldM, gi * 0.045, 0.17 + (2 - Math.abs(gi)) * 0.035, -0.04,
          0.028, 0.11, 0.04, -0.35, 0, gi * -0.22);              // gold crest (fusion)
    [-1, 1].forEach(function (s) {
      ell(head, mat(0x8a2e2e, { rough: 0.5 }), s * 0.085, 0.06, 0.10, 0.024, 0.024, 0.02);
    });
    sway(head, 'y', 0.10, 0.8);
    // great soaring wings, layered feathers, white upper patches
    parts.wings = [];
    [-1, 1].forEach(function (s) {
      var w = grp(body, s * 0.24, 0.58, -0.02);
      for (var i = 0; i < 8; i++) {
        var f = i / 7;
        ell(w, bodyM, s * (0.28 + f * 0.95), 0.10 - f * 0.16, -0.04 - f * 0.22,
            0.42 - f * 0.14, 0.055, 0.20 - f * 0.05, 0, s * 0.28, s * (0.16 - f * 0.30));
        if (i >= 2 && i <= 5) // white upper-wing patch
          ell(w, accentM, s * (0.34 + f * 0.80), 0.15 - f * 0.13, -0.02 - f * 0.18,
              0.30 - f * 0.08, 0.04, 0.15, 0, s * 0.28, s * (0.14 - f * 0.26));
        if (spec.golden) // flame feather edge (fusion)
          ell(w, goldM, s * (0.30 + f * 1.02), 0.02 - f * 0.20, -0.16 - f * 0.24,
              0.30 - f * 0.10, 0.045, 0.10, 0, s * 0.3, s * (0.05 - f * 0.35));
      }
      parts.wings.push(w);
      sway(w, 'z', 0.07, 1.15, s > 0 ? 0 : 0.5); // slow soaring rock, not flapping
    });
    [-1, 1].forEach(function (s) { // feathered legs, blunt talons
      seg(body, s * 0.14, 0.22, 0.12, s * 0.16, -0.16, 0.16, 0.07, bodyM);
      for (var ti = -1; ti <= 1; ti++)
        mesh(body, CONE, mat(0x6a6258, { rough: 0.6 }), s * 0.16 + ti * 0.05, -0.22, 0.26,
             0.02, 0.09, 0.02, Math.PI / 2.4, 0, ti * 0.25);
    });
    // Andean peak beneath
    var peak = lathe(root, [[0.85, 0.0], [0.62, 0.28], [0.34, 0.55], [0.05, 0.78]], STONE, 0, 0, -0.15, 1);
    peak.scale.z = 0.85;
    ell(root, mat(0xf2f4f6, { rough: 0.85 }), 0, 0.70, -0.15, 0.20, 0.12, 0.18); // snow cap
    bob(body, 0.06, 1.05);
    particles(root, 20, spec.aura, 0.045, 1.0, 1.4, 0.35);
    return 1.85;
  }

  function serpent() {
    var scaleM = mat(spec.body, { rough: 0.55 }), bellyM = mat(spec.belly, { rough: 0.7 });
    var body = grp(root, 0, 0, 0); parts.body = body;
    var lake = lathe(body, [[0.88, 0.0], [0.82, 0.06], [0.64, 0.11]],
                     mat(0x2e6a7a, { rough: 0.35, opacity: 0.94 }), 0, 0, 0, 1);
    lake.scale.z = 0.85;
    var coilPts = [];
    for (var i = 0; i <= 10; i++) {
      var a = i / 10 * Math.PI * 1.85;
      coilPts.push([Math.cos(a) * 0.60, 0.18 + Math.sin(i * 1.3) * 0.05, Math.sin(a) * 0.60 - 0.04]);
    }
    tube(body, coilPts, 0.165, scaleM);
    tube(body, [[0.52, 0.20, 0.26], [0.28, 0.78, 0.28], [0.02, 1.28, 0.20], [-0.05, 1.64, 0.28]],
         0.15, scaleM);
    for (var s2 = 0; s2 < 6; s2++)
      ell(body, bellyM, 0.32 - s2 * 0.07, 0.58 + s2 * 0.19, 0.38 - s2 * 0.02,
          0.105, 0.07, 0.05, 0.3, 0, 0.25);
    var boltM = mat(0xeaf4ff, { emissive: 0x8ab8e8, ei: 1.0 });
    tube(body, [[0.42, 0.55, 0.10], [0.24, 0.95, 0.08], [0.34, 0.98, 0.08], [0.10, 1.42, 0.08]],
         0.022, boltM); // lightning along spine (fusion)
    var head = grp(body, -0.05, 1.76, 0.32); parts.head = head;
    ell(head, scaleM, 0, 0, 0, 0.17, 0.15, 0.22);
    ell(head, scaleM, 0, -0.03, 0.24, 0.115, 0.09, 0.20);
    ell(head, bellyM, 0, -0.13, 0.20, 0.10, 0.05, 0.18);
    for (var ci = -2; ci <= 2; ci++) // small crest, no dragon horns
      ell(head, mat(0x3e8a72, { rough: 0.7, side: true }), ci * 0.05, 0.16, -0.06,
          0.035, 0.12 - Math.abs(ci) * 0.02, 0.05, -0.3, 0, ci * -0.2);
    [-1, 1].forEach(function (s) {
      ell(head, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.7 }),
          s * 0.10, 0.07, 0.13, 0.032, 0.032, 0.026);
      mesh(head, CONE, mat(0xf4eedd), s * 0.07, -0.14, 0.36, 0.022, 0.13, 0.022, Math.PI, 0, 0);
      ell(head, mat(0x3e7a6a, { rough: 0.7, side: true }),
          s * 0.20, 0.0, -0.10, 0.04, 0.18, 0.12, 0, s * 0.5, s * 0.45); // fins
    });
    tube(head, [[0, -0.08, 0.40], [0, -0.10, 0.54]], 0.013, mat(0xb84a5e, { rough: 0.6 }));
    tube(head, [[0, -0.10, 0.54], [-0.05, -0.11, 0.64]], 0.010, mat(0xb84a5e, { rough: 0.6 }));
    tube(head, [[0, -0.10, 0.54], [0.05, -0.11, 0.64]], 0.010, mat(0xb84a5e, { rough: 0.6 }));
    sway(head, 'y', 0.10, 0.9); bob(body, 0.03, 1.1);
    particles(body, 34, 0x9fd0e8, 0.04, 0.9, 1.7, 0.15); // rain
    return 1.95;
  }

  function spell() { // Inti Raymi: terraces + zigzag wall + sun disc + maize
    var body = grp(root, 0, 0, 0); parts.body = body;
    var greenM = mat(0x5e7a42, { rough: 0.95 }), earthM = mat(0x6a5238, { rough: 1 });
    for (var ti = 0; ti < 4; ti++) { // stepped terraces (andenes)
      var tw = 1.55 - ti * 0.30, ty = 0.10 + ti * 0.20;
      var terr = lathe(body, [[tw * 0.62, ty - 0.10], [tw * 0.58, ty], [tw * 0.40, ty + 0.03]],
                       ti % 2 ? earthM : STONE, 0, 0, -0.10 - ti * 0.06, 1);
      terr.scale.z = 0.72;
      var grass = lathe(body, [[tw * 0.56, ty + 0.01], [tw * 0.42, ty + 0.06]],
                        greenM, 0, 0, -0.10 - ti * 0.06, 1);
      grass.scale.z = 0.72;
    }
    for (var wi = 0; wi < 7; wi++) { // zigzag ashlar wall stones
      var wx = -0.72 + wi * 0.24;
      ell(body, STONE, wx, 0.98 + (wi % 2) * 0.10, -0.62, 0.15, 0.20, 0.12, 0, (wi % 2 ? 0.4 : -0.4), 0);
    }
    disc(body, 0.44, mat(0xe8b84a, { metal: 0.75, rough: 0.3, emissive: 0x7a4a08, ei: 0.6 }),
         mat(0xc8862a, { metal: 0.7, rough: 0.35, emissive: 0x6a3a08, ei: 0.45 }), 1.62, -0.55, true);
    [-0.62, -0.34, 0.36, 0.64].forEach(function (mx) { // gold maize stalks
      seg(body, mx, 0.08, 0.52, mx * 1.05, 0.78, 0.50, 0.022, mat(0x7a9a4a, { rough: 0.9 }));
      ell(body, GOLD, mx * 1.05, 0.86, 0.50, 0.055, 0.14, 0.055, 0.25, 0, mx * 0.3);
      ell(body, mat(0x7a9a4a, { rough: 0.9 }), mx + 0.10, 0.55, 0.52, 0.16, 0.035, 0.06, 0, 0, -0.7);
      ell(body, mat(0x7a9a4a, { rough: 0.9 }), mx - 0.10, 0.42, 0.52, 0.15, 0.035, 0.06, 0, 0, 0.7);
    });
    particles(body, 30, 0xffd98a, 0.05, 1.0, 1.6, 0.2);
    bob(body, 0.03, 1.0);
    return 2.1;
  }

  function artefact() { // quipu on a stone ledge over woven textile
    var body = grp(root, 0, 0, 0); parts.body = body;
    lathe(body, [[0.72, 0.0], [0.64, 0.12], [0.50, 0.24]], STONE, 0, 0, 0, 1).scale.z = 0.8;
    var textile = lathe(body, [[0.58, 0.24], [0.52, 0.30]],
                        mat(0x8a2e2e, { rough: 0.95 }), 0, 0, 0.05, 1);
    textile.scale.z = 0.78;
    tocapuBand(body, 0.30, 0.54);
    var item = grp(body, 0, 1.28, 0.10); parts.weapon = item;
    var cordCols = [0xe8dcc0, 0xa83a3a, 0x2e4a7a, 0xd9a83f, 0x6a4a2e, 0x3e6e46];
    tube(item, [[-0.78, 0.34, 0], [-0.30, 0.44, 0.04], [0.30, 0.44, 0.04], [0.78, 0.34, 0]],
         0.045, mat(0xd8c8a8, { rough: 0.95 })); // primary cord
    for (var pi = 0; pi < 13; pi++) {
      var px = -0.72 + pi * 0.12;
      var py = 0.42 - Math.abs(pi - 6) * 0.012;
      var len = 0.78 + ((pi * 37) % 5) * 0.09;
      var cm = mat(cordCols[pi % cordCols.length], { rough: 0.95 });
      tube(item, [[px, py, 0.03], [px + Math.sin(pi * 3.1) * 0.03, py - len * 0.55, 0.06],
                  [px + Math.cos(pi * 2.3) * 0.04, py - len, 0.05]], 0.020, cm);
      var knots = 1 + (pi * 29) % 4;
      for (var ki = 0; ki < knots; ki++) { // knot groups at measured heights
        var ky = py - 0.22 - ki * 0.20 - ((pi * 13) % 3) * 0.05;
        ell(item, cm, px, ky, 0.06, 0.038, 0.05, 0.038);
        mesh(item, TOR, cm, px, ky, 0.06, 0.038, 0.038, 0.038, Math.PI / 2, 0, 0);
      }
      if (pi % 4 === 1) // subsidiary branch cord
        tube(item, [[px, py - 0.30, 0.05], [px + 0.14, py - 0.52, 0.08], [px + 0.16, py - 0.72, 0.07]],
             0.014, cm);
    }
    bob(item, 0.045, 1.25);
    sway(item, 'z', 0.035, 0.9);
    particles(body, 22, 0xffd98a, 0.045, 0.85, 1.5, 0.3);
    return 1.95;
  }

  var height;
  switch (spec.plan) {
    case 'humanoid': height = humanoid(); break;
    case 'condor': height = condor(); break;
    case 'serpent': height = serpent(); break;
    case 'artefact': height = artefact(); break;
    default: height = spell(); break;
  }
  var scale = RARITY_SCALE[card.rarity] || 1;
  root.scale.setScalar(scale);
  var meshes = 0; root.traverse(function () { meshes++; });
  root.userData = {
    parts: parts,
    meta: { id: id, rarity: card.rarity, scale: scale,
            height: height * scale, meshes: meshes,
            research: RESEARCH[id], artSpec: ART_SPECS[id] },
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); }
  };
  return root;
}
function registerModels(registry) {
  CARDS.forEach(function (c) {
    registry[c.id] = function (THREE) { return buildModel(c.id, THREE); };
  });
  return registry;
}

// ---- balance helpers (same formula as cards.js) ----
function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }
function emergenceFor(card) {
  if (card.type === 'Fusion' || card.rarity === 'Legendary')
    return { scale: 1.45, arrival: 'cinematic', particles: 'large', camera: 'zoom-shake' };
  if (card.rarity === 'Epic')
    return { scale: 1.2, arrival: 'dramatic', particles: 'medium', camera: 'push-in' };
  if (card.rarity === 'Rare')
    return { scale: 0.98, arrival: 'clear', particles: 'small', camera: 'none' };
  return { scale: 0.82, arrival: 'simple', particles: 'tiny', camera: 'none' };
}
function validate(existingIds) {
  var problems = [], seen = {};
  (existingIds || []).forEach(function (id) { seen[id] = 1; });
  var counts = { Common: 0, Rare: 0, Epic: 0, Legendary: 0,
                 Unit: 0, Spell: 0, Artefact: 0, Fusion: 0 };
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!RESEARCH[c.id]) problems.push(c.id + ' missing research');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    c.keywords.forEach(function (k) {
      if (KEYWORDS.indexOf(k) < 0) problems.push(c.id + ' unknown keyword ' + k);
    });
    if (c.faction === 'Inca') { counts[c.rarity]++; counts[c.type]++; }
    else if (c.type === 'Fusion') counts.Fusion++;
    else problems.push(c.id + ' unexpected faction ' + c.faction);
  });
  if (counts.Common !== 2 || counts.Rare !== 2 || counts.Epic !== 2 || counts.Legendary !== 2)
    problems.push('Inca rarity split wrong ' + JSON.stringify(counts));
  if (counts.Unit !== 6 || counts.Spell !== 1 || counts.Artefact !== 1)
    problems.push('Inca type split wrong ' + JSON.stringify(counts));
  if (counts.Fusion !== 2) problems.push('fusion count wrong');
  if (!HERO_POWERS.Inca) problems.push('Inca no hero power');
  if (!VOICES.Inca || !VOICES.inti || !VOICES.viracocha) problems.push('Inca voices missing');
  if (!ARENAS.qorikancha) problems.push('Inca arena missing');
  FUSIONS.forEach(function (f) {
    if (!byId[f.id]) problems.push('fusion ' + f.id + ' has no card');
    if (!byId[f.recipe[0]]) problems.push('fusion ' + f.id + ' home ingredient missing');
  });
  return problems;
}

return {
  FACTIONS: FACTIONS, RARITIES: RARITIES, TYPES: TYPES, KEYWORDS: KEYWORDS,
  CARDS: CARDS, byId: byId, FUSIONS: FUSIONS,
  FACTION_INFO: FACTION_INFO, HERO_POWERS: HERO_POWERS, VOICES: VOICES,
  ARENAS: ARENAS, ARENA_LIST: ARENA_LIST,
  RESEARCH: RESEARCH, ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
  buildModel: buildModel, registerModels: registerModels,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate
};
});
