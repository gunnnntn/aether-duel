// Aether Duel — expansion mythology: PERSIAN (8 faction cards + 2 fusions).
// Plain script like data.js/arenas.js/models.js and the sibling myth modules:
// attaches window.AD.MYTH_PERSIAN in the browser, module.exports under Node.
// Coordinator wires it in; this module modifies nothing else.
//
// Roster: Common 2 / Rare 2 / Epic 2 / Legendary 2, including 1 Spell
// (Bulu Simurgh) + 1 Artefact (Derafsh Kaviani), plus 2 invented
// cross-mythology Fusion cards (labelled as inventions, never canon).
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio inside 0.90-1.10 (validateExpansion() recomputes).
//
// RESEARCH RULE (Gun): canonical form researched before art/model.
// RESEARCH[id] = form/head/body/limbs/clothing/weapons/symbols/colours/
// variants/limits/mustNotChange. ART_SPECS[id] = flat 2D card panel spec.
// MODEL_SPECS[id] + buildModel(id, THREE) = living 3D form matching the art
// (THREE.Group, base y=0, faces +Z, userData {idle(t), parts, meta}).
// No BoxGeometry anywhere; ellipsoid/lathe/tube/segment forms only.
// Full citations, balance table and QA notes: docs/myth-persian.md.
//
// RESPECT (living faith): Zoroastrianism is a living religion. Ahura Mazda
// and Zarathustra are NOT playable cards and are never depicted; no sacred
// fire / atash, no fire-temple ritual, no Faravahar used as loot/artefact,
// no Avestan scripture text baked into art. Yazata cards (Anahita, Tishtrya)
// are dignified, modest, non-caricature; Mithra appears only as hero-power
// name (covenant/dawn), never as a mocked portrait. Fire in Bulu Simurgh is
// the Shahnameh literary feather-in-censer summoning, not temple fire.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_PERSIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = ['Persian'];
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
var RAW = [
  // ---- Persian (8) — identity: dawn, covenant, water/rain healing,
  // shields and rallying; strong sustain, modest direct damage. ----
  ['immortal-persia','Immortal Persia','Sepuluh Ribu Tak Pernah Kurang','Persian','Common','Unit',2,2,3,0.6,
    'Perisai anyaman: -1 damage pertama','shield',['shield'],'achaemenid-immortal',0.36,
    'Satu gugur, satu menggantikan. Barisan tidak pernah berkurang.'],
  ['peri-taman','Peri Taman','Sayap di Tepi Air','Persian','Common','Unit',2,1,3,1.2,
    'Terbang; sembuhkan kristal 2','healCrystal',['flying','heal'],'peri-winged',0.38,
    'Ia datang seperti kabar baik: pelan, terang, sulit ditangkap.'],
  ['tishtrya','Tishtrya','Kuda Putih Bintang Sirius','Persian','Rare','Unit',4,3,5,1.8,
    'Hujan: unit segaris + kristal sembuh 1','rainHeal',['heal','buff'],'tishtrya-white-horse',0.42,
    'Kekeringan kalah bukan oleh pedang, melainkan oleh hujan yang pulang.'],
  ['bulu-simurgh','Bulu Simurgh','Panggilan dari Alborz','Persian','Rare','Spell',3,0,0,7.0,
    'Sembuhkan unit 3, tarik 1 kartu','spellHealDraw',['heal','draw'],'spell-simurgh-feather',0.45,
    'Satu bulu dibakar, langit pun gelap oleh sayap penolong.'],
  ['anahita','Anahita','Air yang Tak Ternoda','Persian','Epic','Unit',6,4,7,3.4,
    'Arus suci: unit segaris +1 HP, sembuh 1','waterAura',['buff','heal'],'anahita-waters',0.34,
    'Semua sungai bermula dari ketinggian yang jernih.'],
  ['derafsh-kaviani','Derafsh Kaviani','Celemek Pandai Besi','Persian','Epic','Artefact',4,0,0,8.5,
    'Unitmu +1 ATK','artBanner',['buff'],'artefact-kaviani-banner',0.42,
    'Dulu celemek tukang besi. Lalu panji yang bersinar seperti matahari.'],
  ['rostam','Rostam','Pahlawan Sistan','Persian','Legendary','Unit',8,7,7,4.4,
    'Gada kepala banteng: serang 2 target','multi2',['multi-attack','crystal-damage'],'rostam-babr-bayan',0.34,
    'Tujuh ujian dilewati sendirian. Yang kedelapan adalah kau.'],
  ['simurgh','Simurgh','Penjaga Alborz','Persian','Legendary','Unit',7,4,7,5.0,
    'Sayap penyembuh: semua unitmu sembuh 2','simurghHeal',['flying','heal'],'simurgh-alborz',0.40,
    'Ia membesarkan anak yang dibuang dunia, lalu menyelamatkan pahlawannya.'],

  // ---- Fusion (2, INVENTED cross-mythology combinations) ----
  ['pahlawan-dua-dunia','Pahlawan Dua Dunia','Fusion Persia × Olympus','Fusion','Epic','Fusion',6,6,6,2.6,
    'Kulit macan + kulit singa: -1 damage pertama','shield',['shield','crystal-damage'],'hero-two-worlds',0.36,
    'Dua legenda, satu barisan depan.'],
  ['simurgh-fajar','Simurgh Fajar','Fusion Persia × Olympus','Fusion','Legendary','Fusion',7,5,6,5.3,
    'Fajar penyembuh: unitmu sembuh 2 + perisai','simurghDawn',['flying','heal','shield'],'simurgh-dawn',0.40,
    'Bukan lahir dari abu. Ia datang membawa obat dan fajar.']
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

// Cross-mythology by construction: one Persian ingredient + one existing
// Greek card. Engine fallback as in cards.js (combined cost, +1 energy).
var FUSIONS = [
  { id: 'pahlawan-dua-dunia', home: 'Persian', recipe: ['rostam', 'hercules'], minCombinedCost: 8, energyCost: 1 },
  { id: 'simurgh-fajar', home: 'Persian', recipe: ['simurgh', 'phoenix'], minCombinedCost: 7, energyCost: 1 }
].map(function (f) { f.card = byId[f.id]; return f; });

// Hero power (cost 2, benchmarked vs Zeus 3 dmg / Poseidon wave+heal 2 /
// Hades token: comparable swing, control+heal instead of raw damage).
// Mithra = yazata of covenant and dawn light (Yasht 10); name only, no
// portrait, no mockery. He precedes the sun; he is not simply "the sun".
var HERO_POWERS = {
  Persian: { name: 'Sumpah Fajar Mithra', cost: 2, god: 'Mithra', color: '#d9a441',
    desc: 'Unit musuh terkuat -2 ATK selama 1 ronde dan sembuhkan kristalmu terlemah 2. Tanpa unit musuh: tarik 1 kartu.' }
};
var FACTION = { name: 'Persia', god: 'Mithra', color: '#d9a441',
  identity: 'fajar, sumpah, air/hujan penyembuh, perisai, panji penyemangat' };

// Voice profiles, audio.js VOICES-compatible {f:Hz, t:waveform} + character.
var VOICES = {
  Persian: { f: 139, t: 'triangle', character: 'warm dawn herald, measured, no caricature accent' },
  rostam: { f: 98, t: 'sawtooth', character: 'deep heroic baritone, unhurried' },
  simurgh: { f: 523, t: 'sine', character: 'great-bird cry, wise and gentle, slow glissando' },
  anahita: { f: 220, t: 'sine', character: 'clear calm alto over running water' },
  tishtrya: { f: 174, t: 'triangle', character: 'bright star-horse neigh, rain-soft' },
  'peri-taman': { f: 330, t: 'sine', character: 'light winged soprano, playful not seductive' },
  'immortal-persia': { f: 131, t: 'square', character: 'disciplined spearman bark' }
};

// Arena theme in arenas.js palette format. Pillars integrated: same rim
// coordinates/footprint rules as arenas.js (lanes x -4.9/0/+4.9, mirrored
// pillar pairs + brazier pair on two-step plinths sunk into the floor, never
// in a lane or before a crystal); only capital/motif/material change so
// lane colours and readability never change. NO Faravahar, NO fire altar,
// NO temple ritual: dawn light, cypress and lotus only.
var ARENAS = {
  persian: { id: 'persian', name: 'Teras Apadana Persepolis', unlock: 'Menang melawan kubu Persia',
    sky: { low: [0.24,0.20,0.38], mid: [0.82,0.52,0.38], top: [1.0,0.82,0.56], sunDir: [0.55,0.28,-0.8], sunCol: [1.0,0.76,0.46] },
    fog: { color: 0x5e463e, near: 44, far: 130 }, hemi: [0xffe4c0, 0x34283e, 1.05],
    sun: [0xffc98a, 3.0, 26, 17, -28], fill: [0x8fb8c8, 0.5],
    stone: { h: 34, s: 18, l: 46 }, marble: '#4c3e4e', rock: { h: 28, s: 16, l: 32 },
    trim: 0x2e7d86, trimEmissive: 0x083a3e, rune: '255,214,140',
    heart: 0xffd98a, heartEmissive: 0xd99a2e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xf4d8c0, cloudOpacity: 0.45, ambient: 'embers', pillarH: 1.14, lintel: true,
    pillars: 'slender fluted Achaemenid columns on bell bases, double-bull protome capitals back-to-back over volutes, lotus/palmette band, cypress relief plinths, plain lotus-bowl lamps (not a fire altar, no Faravahar)' }
};

// ---- Research sheet. Sources cited fully in docs/myth-persian.md.
var RESEARCH = {
 'immortal-persia':{form:'Achaemenid elite infantry, Herodotus Histories 7.83/7.61 "Immortals" kept at exactly 10,000; historical corps, not undead',head:'human, soft felt tiara cap (can pull over face)',body:'human infantry, scale coat like fish scales under embroidered sleeved tunic',limbs:'human arms/legs, trousers, soft shoes',clothing:'embroidered tunic, trousers, gold jewellery (ceremonial reliefs richer than battle dress)',weapons:'short spear with silver (officers gold) pomegranate/apple butt, large bow + cane arrows, quiver, short sword/dagger at right thigh',symbols:'tall wicker spara shield, spear butt counterweight',colours:'deep teal, madder red, sand, gold accents',variants:'Persepolis glazed-brick/relief ceremonial dress vs Herodotus battle kit; card uses battle kit',limits:'historical soldiers; never zombie/undead "immortal", no modern Iran military conflation',mustNotChange:'tiara + wicker shield + spear with round butt + bow/quiver'},
 'peri-taman':{form:'Later Persian peri/pari: beautiful winged supernatural being of tale/poetry; Avestan pairika ancestor was a harmful female demon/sorceress — moral reversal documented',head:'young woman, long dark hair, small circlet',body:'slim female figure, modest long flowing dress',limbs:'human arms, two large feathered wings from back',clothing:'long teal/rose garden dress with sash, fully modest',weapons:'none; magic/light only',symbols:'garden pool, roses, cypress',colours:'teal, rose, cream, gold',variants:'early pairika (malevolent), Islamic-era peri (benevolent, morally complex), dove form in some folklore',limits:'no erotic/seductress framing, no houri conflation, note early dark origin in docs',mustNotChange:'winged woman in modest long dress by water/garden, never tiny Tinkerbell fairy'},
 tishtrya:{form:'Yazata of star Sirius and rain, Yasht 8 (Tishtar Yasht); three forms over 30 nights: youth of 15, golden-horned bull, white horse',head:'WHITE HORSE head with GOLDEN EARS (card form, Yasht 8.18-20)',body:'beautiful white horse, golden caparison',limbs:'four horse legs, no wings in text',clothing:'golden caparison/harness only',weapons:'rain itself; battles Apaosha black horse of drought hoof to hoof',symbols:'Sirius star, rain, sea Vourukasha',colours:'white, gold, rain blue-grey',variants:'youth and bull forms exist; card locks horse form, do not mix all three',limits:'living-faith yazata: dignified, no rider, no cartoon horse, no prayer/sacrifice scene',mustNotChange:'white horse + golden ears + golden caparison + rain/star, NO wings'},
 'bulu-simurgh':{form:'Shahnameh: Simurgh gives Zal a feather; burning it in a censer summons her aid (also Rostam/Esfandiyar healing episode)',head:'none (spell object)',body:'one great iridescent feather over a small bronze censer',limbs:'none',clothing:'none',weapons:'none',symbols:'feather, thin smoke, Alborz dawn, distant great wings shadow',colours:'copper, teal, gold, dawn rose',variants:'feather used for summoning/healing counsel, not a magic wand',limits:'literary censer, explicitly NOT sacred temple fire/atash, no priest, no ritual',mustNotChange:'single great feather + small censer + smoke, no temple'},
 anahita:{form:'Aredvi Sura Anahita, yazata of waters, Aban Yasht (Yasht 5); tall strong high-girdled maid, source of waters from Mount Hara',head:'young woman, golden crown with 100 stars and 8 rays, streaming fillets, square gold earrings',body:'tall dignified female figure',limbs:'human arms; one holds ewer pouring water (Taq-e Bostan relief reading), other open',clothing:'mantle fully embroidered with gold over long dress, gold necklace; beaver/otter-skin garment in text rendered as rich brown-gold cloak trim, no animal pelts shown literally',weapons:'none; water is her power (chariot of wind/rain/cloud/sleet horses in text, not modelled on card)',symbols:'ewer, flowing water, eight-ray crown, lotus',colours:'lapis/teal water, gold, cream',variants:'Yasht 5 description may reflect a cult statue (Boyce); Sasanian relief figure identification debated',limits:'living-faith yazata: modest, dignified, no sexualised body, no barsom ritual depiction (sacred twigs omitted), no fertility caricature',mustNotChange:'eight-ray gold crown + ewer + flowing water + gold-embroidered mantle'},
 'derafsh-kaviani':{form:'Legendary royal standard: Kaveh the blacksmith raised his leather apron on a spear against Zahhak; Fereydun adorned it with gold, brocade, gems, red/yellow/violet tassels (Shahnameh; Iranica Derafs-e Kavian)',head:'none (artefact), spear tip above cloth',body:'rectangular leather/brocade banner hung from spear, jewelled gold ground',limbs:'none; hanging tassels/ribbons',clothing:'none',weapons:'spear pole itself',symbols:'jewels shining like sun, red/yellow/violet ribbons; NO secure central device in sources',colours:'violet-purple field, gold, red, yellow ribbons',variants:'panther/lion/bear/goat skin in Tabari/Masudi; modern purple lotus/star reconstructions are modern, not canonical',limits:'national/epic symbol: respectful, no modern flag, no lion-and-sun, no Faravahar, no fake inscription',mustNotChange:'apron-banner on spear + jewels + red/yellow/violet tassels, no invented emblem'},
 rostam:{form:'Shahnameh supreme hero of Sistan, son of Zal and Rudaba, Seven Labours, rider of Rakhsh',head:'bearded hero; in Persian painting recognised by spotted tiger/leopard-skin coat and animal-head helmet (variant)',body:'mighty human, broad chest/shoulders',limbs:'human arms; one raises ox/bull-headed mace',clothing:'babr-e bayan tiger-skin cuirass (also called palangina, leopard — animal uncertain) over mail, belt, trousers, boots',weapons:'ox-headed mace, bow, sword, lasso (card: mace raised)',symbols:'spotted babr-e bayan, Rakhsh implied by horsehair plume/banner edge only (no second character)',colours:'tawny spotted hide, iron mail, deep red sash',variants:'tiger vs leopard vs dragon-skin readings; White Div head helmet is later popular art, not locked',limits:'literary hero, not a god/prophet; no gore from Seven Labours',mustNotChange:'spotted hide cuirass + ox-headed mace + beard, face visible'},
 simurgh:{form:'Benevolent great bird of Alborz: Avesta Saena, Pahlavi Senmurw, Shahnameh foster-mother/healer of Zal and Rostam; Attar Sufi metaphor (not depicted)',head:'majestic bird head with crest (later Persian miniature form); Sasanian dog-headed senmurv identification is DISPUTED and not used as canon',body:'gigantic bird, copper/gold and teal plumage, peacock-like flowing tail',limbs:'two vast wings, strong talons (three-claw note in Bundahishn not forced)',clothing:'none',weapons:'none; wisdom, healing, guardianship, seed-scattering',symbols:'Alborz nest, dawn, healing feather, seeds',colours:'copper, gold, teal, peacock green-blue',variants:'dog-head/lion-claw/peacock composite in popular summaries; human-faced in some art; manuscript bird form chosen and labelled',limits:'never phoenix self-immolation/rebirth (no Persian source), never evil monster, no Sufi God depiction',mustNotChange:'giant benevolent bird + long flowing tail + Alborz, NO flames on body'},
 'pahlawan-dua-dunia':{form:'INVENTED fusion: Rostam babr-e bayan + Hercules lion skin',head:'bearded hero, spotted hide hood pushed back, face visible',body:'mighty human, half tiger-spotted half lion-tawny hide cloak',limbs:'human arms, mace in one hand, club in other',clothing:'two-hide cloak over mail',weapons:'ox-headed mace + wooden club',symbols:'two hides, dawn laurel/cypress',colours:'tawny, spotted orange-brown, iron',variants:'none',limits:'labelled fusion invention, neither hero mocked',mustNotChange:'two hides + mace + club'},
 'simurgh-fajar':{form:'INVENTED fusion: Simurgh guardian-healer + phoenix dawn light; explicitly NOT rebirth from ashes',head:'crested great-bird head',body:'giant bird, copper-teal plumage edged with dawn gold light',limbs:'vast wings, talons open in blessing/healing pose',clothing:'none',weapons:'none; healing light and shield',symbols:'rising sun behind Alborz, falling healing feathers/seeds',colours:'copper, teal, dawn gold, rose',variants:'none',limits:'labelled fusion; Simurgh side keeps guardian/healer nature, no self-burning',mustNotChange:'great bird before dawn, light on feathers, body not on fire'}
};

// ---- Flat 2D card art specs (painterly, one subject, no baked text,
// correct anatomy/hands/weapons, restrained glow, UI typesets all text).
var ART_SPECS = {
 'immortal-persia':{composition:'three-quarter standing spearman, wicker shield planted front-left, spear vertical',pose:'alert guard stance, bow and quiver on back, dagger at right thigh',background:'Persepolis terrace steps and fluted columns at dawn, cypress',palette:'teal tunic, madder red trousers, sand stone, gold butt-spike',negative:'no undead, no Spartan helmet, no modern uniform, no extra limbs, no text'},
 'peri-taman':{composition:'winged figure hovering over garden pool, wings arched framing her',pose:'one hand trailing light over water, modest long dress flowing',background:'Persian garden, roses, cypress, tiled pool edge (plain tiles, no calligraphy)',palette:'teal, rose, cream, soft gold',negative:'no erotic pose, no tiny fairy, no butterfly wings, no text'},
 tishtrya:{composition:'white horse galloping left-to-right over dark sea, rain slanting, Sirius bright above',pose:'head high, golden ears and caparison catching light, hooves over foam',background:'sea Vourukasha and storm clearing to dawn; small black horse silhouette far behind (Apaosha, optional, distant)',palette:'white, gold, slate blue, foam',negative:'no wings, no rider, no unicorn horn, no cartoon eyes, no text'},
 'bulu-simurgh':{composition:'single great feather rising from small bronze censer, smoke curling into wing-shaped shadow',pose:'feather diagonal, embers small and restrained',background:'Alborz ridge at dawn, empty sky',palette:'copper, teal, gold, rose dawn',negative:'no temple, no priest, no altar ritual, no whole bird, no text'},
 anahita:{composition:'tall figure standing in flowing water, ewer pouring a bright arc',pose:'dignified frontal, eight-ray crown, gold-embroidered mantle, modest long dress',background:'mountain spring and waterfall, lotus, dawn',palette:'lapis teal, gold, cream, white water',negative:'no sexualised body, no barsom ritual, no animal pelts, no text'},
 'derafsh-kaviani':{composition:'banner on tall spear centre frame, cloth rippling, tassels hanging',pose:'spear tip above violet-gold cloth, jewels catching dawn',background:'mountain pass at dawn, distant small silhouetted crowd with raised hands (no faces)',palette:'violet, gold, red, yellow ribbons, leather brown edge',negative:'no lion-and-sun, no Faravahar, no modern flag, no inscription, no text'},
 rostam:{composition:'hero three-quarter, ox-headed mace raised, spotted babr-e bayan filling frame',pose:'feet planted, beard and face visible, mail under hide cuirass',background:'Sistan rocky pass and dawn dust, reed bed edge',palette:'tawny spotted hide, iron, deep red sash, sand',negative:'no gore, no White Div head trophy, no bodybuilder oil, no extra arms, no text'},
 simurgh:{composition:'giant bird descending toward Alborz nest, wings spanning frame, long tail flowing',pose:'talons open gently, head turned toward viewer, healing feather falling',background:'Alborz peaks, dawn clouds, tiny nest below',palette:'copper, gold, teal, peacock green',negative:'no flames, no phoenix ashes, no dog head, no human face, no text'},
 'pahlawan-dua-dunia':{composition:'fusion hero centre, mace and club crossed low',pose:'two-hide cloak split spotted/tawny, face visible',background:'dawn pass with cypress and olive',palette:'tawny, spotted hide, iron, gold dawn',negative:'labelled fusion in UI, no caricature, no text in art'},
 'simurgh-fajar':{composition:'great bird before rising sun disc over Alborz, wings wide',pose:'healing feathers/seeds falling, body lit not burning',background:'dawn sky, peaks below',palette:'copper, teal, dawn gold, rose',negative:'no ashes, no self-immolation, no Faravahar sun disc, no text'}
};

var MODEL_SPECS = {
 'immortal-persia':{plan:'humanoid',skin:0xc89870,cloth:0x1e6e72,cloth2:0x9a3a32,hair:0x2a1e16,tiara:true,spear:true,shieldWicker:true,bow:true,aura:0xffd98a},
 'peri-taman':{plan:'winged',skin:0xe0b898,cloth:0x2e7d86,cloth2:0xc86a7a,hair:0x241610,wings:0xe8dcc0,float:true,aura:0xa8e8dc},
 tishtrya:{plan:'horse',body:0xf2ede2,mane:0xd9c9a8,gold:0xd9a441,rain:true,star:true,aura:0xbfe0ff},
 'bulu-simurgh':{plan:'spell-feather',aura:0xffc98a},
 anahita:{plan:'humanoid',skin:0xe0b898,cloth:0x245a8a,cloth2:0xd9a441,hair:0x1c1410,crownRays:true,ewer:true,water:true,aura:0x7fd4e8},
 'derafsh-kaviani':{plan:'artefact-banner',aura:0xffd98a},
 rostam:{plan:'humanoid',skin:0xc89870,cloth:0x8a5a34,cloth2:0x9a3a32,hair:0x241610,beard:true,bulky:true,spotted:true,mace:true,aura:0xffb060},
 simurgh:{plan:'bird',body:0xb87333,accent:0x1e7d86,tail:0x2e9d7a,crest:true,aura:0xffd98a},
 'pahlawan-dua-dunia':{plan:'humanoid',skin:0xc89870,cloth:0x9a6a34,cloth2:0x7a5234,hair:0x241610,beard:true,bulky:true,spotted:true,mace:true,club:true,aura:0xffe0a8},
 'simurgh-fajar':{plan:'bird',body:0xc47a3a,accent:0x2e8a96,tail:0xd9a441,crest:true,dawn:true,aura:0xffc98a}
};
var RARITY_SCALE = { Common: 0.78, Rare: 0.95, Epic: 1.18, Legendary: 1.45 };

function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown persian card ' + id);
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
  function lathe(p, profile, material, x, y, z, s) {
    var pts = profile.map(function (q) { return new THREE.Vector2(q[0], q[1]); });
    var m = new THREE.Mesh(new THREE.LatheGeometry(pts, 22), material);
    m.position.set(x || 0, y || 0, z || 0); m.scale.setScalar(s || 1);
    m.castShadow = true; p.add(m); meshes++; return m; }
  function baseRing() {
    var r = add(root, TOR, mat(spec.aura, { emissive: spec.aura, ei: 0.55 }),
      0, 0.05, 0, 0.85, 0.85, 0.85, Math.PI / 2);
    anim.push(function (t) { var s = 0.85 + Math.sin(t * 2) * 0.03; r.scale.set(s, s, s); });
    return r; }
  function wing(parent, side, color, x, y, z, len) {
    var w = new THREE.Group(); w.position.set(x, y, z); parent.add(w);
    var wm = mat(color, { rough: 0.8 });
    for (var i = 0; i < 5; i++) {
      ell(w, wm, side * (0.22 + i * len * 0.16), 0.10 - i * 0.07, -0.06 - i * 0.03,
        len * (0.34 - i * 0.035), 0.09, 0.20, 0, side * -0.25, side * (0.35 - i * 0.14)); }
    anim.push(function (t) { w.rotation.z = side * Math.sin(t * 2.2) * 0.16; });
    return w; }
  function humanoid() {
    var g = new THREE.Group(); root.add(g);
    var skin = mat(spec.skin), cloth = mat(spec.cloth), cloth2 = mat(spec.cloth2 || spec.cloth),
        hairM = mat(spec.hair || 0x241610), gold = mat(0xd9a441, { metal: 0.65, rough: 0.35 }),
        iron = mat(0x8a929c, { metal: 0.7, rough: 0.4 }), wood = mat(0x6e4a2c, { rough: 0.85 });
    var bulky = spec.bulky ? 1.22 : 1;
    // long robe/tunic skirt (lathe) + torso + sash
    lathe(g, [[0.46,0],[0.44,0.25],[0.30,0.85],[0.34,1.05]], cloth, 0, 0.02, 0, bulky);
    ell(g, cloth, 0, 1.28, 0, 0.36 * bulky, 0.42, 0.26 * bulky);
    add(g, TOR, cloth2, 0, 1.02, 0, 0.34 * bulky, 0.34 * bulky, 0.30 * bulky, Math.PI / 2);
    if (spec.spotted) { // babr-e bayan spots over torso/skirt
      var spot = mat(0x3a2616, { rough: 0.9 });
      [[-0.2,1.45,0.24],[0.16,1.32,0.26],[0.02,1.58,0.22],[-0.26,0.7,0.34],[0.24,0.55,0.36],[0.05,0.35,0.42],[-0.14,0.95,0.36]]
        .forEach(function (q) { ell(g, spot, q[0], q[1], q[2], 0.075, 0.06, 0.03); });
      ell(g, cloth, 0, 1.34, -0.10, 0.44 * bulky, 0.52, 0.20); // hide cloak back
    }
    // head, hair, beard
    ell(g, skin, 0, 1.86, 0, 0.21, 0.24, 0.21);
    ell(g, hairM, 0, 1.97, -0.05, 0.22, 0.17, 0.21);
    if (spec.beard) ell(g, hairM, 0, 1.68, 0.10, 0.17, 0.22, 0.14);
    if (spec.tiara) { // soft felt cap
      lathe(g, [[0.24,0],[0.23,0.16],[0.14,0.34],[0.03,0.42]], mat(0xd8cfb8, { rough: 0.9 }), 0, 1.96, 0, 1);
      add(g, TOR, gold, 0, 1.98, 0, 0.23, 0.23, 0.23, Math.PI / 2); }
    if (spec.crownRays) { // eight-ray gold crown (Yasht 5), fillets behind
      add(g, TOR, gold, 0, 2.04, 0, 0.22, 0.22, 0.22, Math.PI / 2);
      for (var i = 0; i < 8; i++) { var a = i / 8 * Math.PI * 2;
        add(g, CONE, gold, Math.cos(a) * 0.24, 2.20, Math.sin(a) * 0.24, 0.045, 0.22, 0.045,
          Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); }
      ell(g, gold, -0.23, 1.84, 0, 0.045, 0.07, 0.045); // square-ish earrings
      ell(g, gold, 0.23, 1.84, 0, 0.045, 0.07, 0.045);
      tube(g, [[-0.18,2.0,-0.14],[-0.26,1.6,-0.24],[-0.22,1.15,-0.28]], 0.035, gold);
      tube(g, [[0.18,2.0,-0.14],[0.26,1.6,-0.24],[0.22,1.15,-0.28]], 0.035, gold); }
    // arms: right raised if weapon, left forward
    var rHand = spec.mace ? [0.58, 1.95, 0.18] : [0.52, 1.25, 0.30];
    var lHand = spec.club ? [-0.58, 1.55, 0.18] : [-0.50, 1.30, 0.32];
    seg(g, [0.32 * bulky, 1.52, 0], [0.52, 1.62, 0.10], 0.10, 0.085, cloth);
    seg(g, [0.52, 1.62, 0.10], rHand, 0.08, 0.065, skin);
    seg(g, [-0.32 * bulky, 1.52, 0], [-0.52, 1.48, 0.12], 0.10, 0.085, cloth);
    seg(g, [-0.52, 1.48, 0.12], lHand, 0.08, 0.065, skin);
    ell(g, skin, rHand[0], rHand[1], rHand[2], 0.085, 0.085, 0.085);
    ell(g, skin, lHand[0], lHand[1], lHand[2], 0.085, 0.085, 0.085);
    if (spec.spear) { // short spear, round silver butt
      seg(g, [0.52, 0.25, 0.30], [0.52, 2.35, 0.30], 0.035, 0.035, wood);
      add(g, CONE, iron, 0.52, 2.48, 0.30, 0.07, 0.26, 0.07);
      ell(g, mat(0xc8ccd4, { metal: 0.8, rough: 0.3 }), 0.52, 0.18, 0.30, 0.085, 0.085, 0.085); }
    if (spec.shieldWicker) { // tall wicker spara, woven bands
      var sh = lathe(g, [[0.02,0],[0.42,0.06],[0.48,0.55],[0.44,1.05],[0.30,1.18]],
        mat(0xb08a54, { rough: 0.95 }), -0.55, 0.04, 0.38, 1);
      sh.scale.z = 0.35;
      [0.35, 0.65, 0.95].forEach(function (y) {
        var b = add(g, TOR, mat(0x7a5a34, { rough: 0.95 }), -0.55, y, 0.40, 0.46, 0.46, 0.18, Math.PI / 2); b.scale.z = 0.4; }); }
    if (spec.bow) { // bow + quiver on back
      tube(g, [[-0.28,1.95,-0.30],[-0.48,1.45,-0.38],[-0.28,0.95,-0.30]], 0.03, wood);
      add(g, CYLT, mat(0x7a4a2c, { rough: 0.85 }), 0.30, 1.35, -0.32, 0.13, 0.62, 0.13, 0.25, 0, -0.2); }
    if (spec.mace) { // ox-headed mace: shaft + bull head block (ellipsoids/horns)
      seg(g, rHand, [0.78, 2.55, 0.22], 0.045, 0.045, wood);
      ell(g, iron, 0.82, 2.66, 0.23, 0.17, 0.20, 0.17);
      ell(g, iron, 0.82, 2.52, 0.34, 0.11, 0.12, 0.12); // muzzle
      tube(g, [[0.68,2.78,0.23],[0.52,2.92,0.23],[0.44,3.02,0.23]], 0.035, gold);
      tube(g, [[0.96,2.78,0.23],[1.12,2.92,0.23],[1.20,3.02,0.23]], 0.035, gold); }
    if (spec.club) seg(g, lHand, [-0.85, 2.15, 0.22], 0.06, 0.11, wood);
    if (spec.ewer) { // ewer pouring water arc (no barsom ritual)
      lathe(g, [[0.02,0],[0.16,0.05],[0.20,0.28],[0.10,0.48],[0.13,0.58]], gold, 0.55, 1.02, 0.34, 0.85);
      var water = tube(g, [[0.66,1.52,0.38],[0.95,1.30,0.55],[1.02,0.55,0.62],[0.95,0.08,0.60]],
        0.045, mat(0x6fc8e8, { opacity: 0.75, emissive: 0x1e6e8a, ei: 0.5 }));
      anim.push(function (t) { water.scale.x = 1 + Math.sin(t * 3) * 0.06; });
      var pool = add(g, CYL, mat(0x2e8ab8, { opacity: 0.65, emissive: 0x144a66, ei: 0.6 }),
        0, 0.045, 0.25, 1.05, 0.05, 0.85);
      anim.push(function (t) { pool.scale.x = 1.05 + Math.sin(t * 1.8) * 0.04; }); }
    anim.push(function (t) { g.position.y = Math.sin(t * 1.6) * 0.03; g.rotation.y = Math.sin(t * 0.7) * 0.05; });
    parts.body = g; return g;
  }
  function build() {
    baseRing();
    if (spec.plan === 'humanoid') { humanoid(); return; }
    if (spec.plan === 'winged') { // peri: humanoid + wings, floating
      var g = humanoid(); g.position.y = 0.35;
      parts.wingL = wing(g, -1, spec.wings, -0.28, 1.62, -0.18, 1.15);
      parts.wingR = wing(g, 1, spec.wings, 0.28, 1.62, -0.18, 1.15);
      anim.push(function (t) { g.position.y = 0.35 + Math.sin(t * 1.9) * 0.09; });
      return; }
    if (spec.plan === 'horse') { // Tishtrya: white horse, golden ears/caparison, NO wings
      var h = new THREE.Group(); root.add(h);
      var white = mat(spec.body, { rough: 0.75 }), maneM = mat(spec.mane, { rough: 0.9 }),
          gold = mat(spec.gold, { metal: 0.65, rough: 0.35 });
      ell(h, white, 0, 1.05, 0, 0.95, 0.46, 0.42); // body along X
      seg(h, [0.72, 1.25, 0], [1.22, 1.72, 0], 0.30, 0.20, white); // neck
      ell(h, white, 1.42, 1.82, 0, 0.34, 0.20, 0.19, 0, 0, -0.35); // head
      ell(h, white, 1.68, 1.70, 0, 0.16, 0.13, 0.13); // muzzle
      add(h, CONE, gold, 1.28, 2.12, 0.11, 0.07, 0.30, 0.07, 0.2, 0, -0.15); // golden ears
      add(h, CONE, gold, 1.28, 2.12, -0.11, 0.07, 0.30, 0.07, -0.2, 0, -0.15);
      tube(h, [[1.25,2.0,0],[0.95,1.75,-0.05],[0.68,1.45,-0.08]], 0.11, maneM); // mane
      tube(h, [[-0.92,1.25,0],[-1.25,0.95,0],[-1.30,0.45,0]], 0.10, maneM); // tail
      [[0.62,0.26],[0.62,-0.26],[-0.62,0.26],[-0.62,-0.26]].forEach(function (q, i) {
        var gallop = i % 2 ? 0.18 : -0.18;
        seg(h, [q[0], 0.85, q[1]], [q[0] + gallop, 0.42, q[1]], 0.13, 0.09, white);
        seg(h, [q[0] + gallop, 0.42, q[1]], [q[0] + gallop * 1.7, 0.06, q[1]], 0.08, 0.06, white);
        ell(h, gold, q[0] + gallop * 1.7, 0.05, q[1], 0.09, 0.05, 0.09); });
      ell(h, gold, -0.05, 1.38, 0, 0.55, 0.16, 0.48); // golden caparison
      add(h, TOR, gold, 0.95, 1.58, 0, 0.30, 0.30, 0.30, 0, Math.PI / 2, 0.6);
      var star = ell(h, mat(0xffffff, { emissive: 0xcfe8ff, ei: 1.6 }), 1.55, 2.75, -0.4, 0.11, 0.11, 0.11);
      var drops = [];
      for (var i = 0; i < 14; i++) {
        var d = seg(h, [0,0,0], [0.08,-0.28,0], 0.014, 0.014,
          mat(0x9fd4f0, { opacity: 0.7, emissive: 0x2e6e9a, ei: 0.6 }));
        d.position.set(-1.3 + (i % 7) * 0.45, 2.3 - Math.floor(i / 7) * 0.9, -0.55 + (i % 3) * 0.5);
        drops.push(d); }
      anim.push(function (t) {
        h.position.y = Math.abs(Math.sin(t * 3.2)) * 0.10;
        h.rotation.z = Math.sin(t * 3.2) * 0.035;
        star.scale.setScalar(0.11 * (1 + Math.sin(t * 4) * 0.25));
        drops.forEach(function (d, j) { d.position.y = 2.5 - ((t * 1.4 + j * 0.37) % 2.2); }); });
      parts.body = h; return; }
    if (spec.plan === 'bird') { // Simurgh: giant benevolent bird, long tail, no flames
      var b = new THREE.Group(); b.position.y = 0.55; root.add(b);
      var bodyM = mat(spec.body, { rough: 0.7 }), accM = mat(spec.accent, { rough: 0.7 }),
          tailM = mat(spec.tail, { rough: 0.75, emissive: spec.dawn ? 0x6e4205 : 0x000000, ei: spec.dawn ? 0.5 : 0 });
      ell(b, bodyM, 0, 1.05, 0, 0.52, 0.58, 0.78);
      ell(b, accM, 0, 0.92, 0.42, 0.40, 0.44, 0.34); // breast
      tube(b, [[0,1.45,0.45],[0,1.85,0.62],[0,2.08,0.58]], 0.20, bodyM); // neck
      ell(b, bodyM, 0, 2.18, 0.60, 0.24, 0.26, 0.28); // bird head (not dog, not human)
      add(b, CONE, mat(0xd9a441, { metal: 0.4, rough: 0.4 }), 0, 2.12, 0.98, 0.10, 0.34, 0.10, Math.PI / 2 + 0.35);
      for (var i = -1; i <= 1; i++) // crest feathers
        tube(b, [[i*0.08,2.38,0.52],[i*0.16,2.66,0.30],[i*0.20,2.78,0.05]], 0.035, accM);
      parts.wingL = wing(b, -1, spec.accent, -0.42, 1.45, -0.05, 1.85);
      parts.wingR = wing(b, 1, spec.accent, 0.42, 1.45, -0.05, 1.85);
      var tails = [];
      for (var j = -2; j <= 2; j++) { // long flowing peacock-like tail
        var tt = tube(b, [[j*0.10,0.85,-0.65],[j*0.22,0.45,-1.25],[j*0.30,0.02,-1.85]], 0.07, tailM);
        ell(b, mat(0xd9a441, { emissive: 0x6e4205, ei: 0.45 }), j * 0.30, 0.02, -1.88, 0.10, 0.13, 0.05);
        tails.push(tt); }
      [-0.22, 0.22].forEach(function (x) { // talons open gently
        seg(b, [x, 0.55, 0.25], [x, 0.18, 0.35], 0.07, 0.055, mat(0xd9a441, { rough: 0.5 }));
        [-0.09, 0, 0.09].forEach(function (dx) {
          tube(b, [[x,0.18,0.35],[x+dx,0.06,0.52],[x+dx*1.4,0.02,0.62]], 0.028, mat(0x8a6a34, { rough: 0.5 })); }); });
      if (spec.dawn) { // dawn disc BEHIND bird (plain sun, no Faravahar figure)
        var sun = ell(b, mat(0xffd98a, { emissive: 0xd99a2e, ei: 1.1, opacity: 0.9 }), 0, 1.7, -1.15, 0.95, 0.95, 0.08);
        anim.push(function (t) { sun.scale.set(0.95 + Math.sin(t * 1.5) * 0.04, 0.95 + Math.sin(t * 1.5) * 0.04, 0.08); }); }
      anim.push(function (t) { b.position.y = 0.55 + Math.sin(t * 1.7) * 0.12; b.rotation.y = Math.sin(t * 0.6) * 0.06; });
      parts.body = b; return; }
    if (spec.plan === 'spell-feather') { // feather + small literary censer
      var s = new THREE.Group(); root.add(s);
      lathe(s, [[0.05,0],[0.42,0.06],[0.48,0.30],[0.38,0.48],[0.44,0.56]],
        mat(0x9a6a34, { metal: 0.65, rough: 0.4 }), 0, 0.05, 0, 1);
      ell(s, mat(0xff8a3c, { emissive: 0xd95a1e, ei: 1.2 }), 0, 0.62, 0, 0.30, 0.10, 0.30);
      var feather = new THREE.Group(); feather.position.set(0, 0.65, 0); feather.rotation.z = -0.35; s.add(feather);
      tube(feather, [[0,0,0],[0.06,0.8,0],[0.02,1.65,0]], 0.035, mat(0xd8cfb8, { rough: 0.8 }));
      for (var i = 0; i < 7; i++) {
        var y = 0.35 + i * 0.19, len = 0.55 - Math.abs(i - 3) * 0.07;
        ell(feather, mat(i % 2 ? 0x1e7d86 : 0xb87333, { rough: 0.75 }), -len * 0.55, y, 0, len * 0.62, 0.10, 0.045, 0, 0, 0.55);
        ell(feather, mat(i % 2 ? 0xb87333 : 0x1e7d86, { rough: 0.75 }), len * 0.55, y, 0, len * 0.62, 0.10, 0.045, 0, 0, -0.55); }
      var smoke = tube(s, [[0,0.75,0],[0.35,1.5,-0.15],[-0.25,2.3,-0.25],[0.30,3.0,-0.35]],
        0.06, mat(0xe8e0d4, { opacity: 0.45 }));
      anim.push(function (t) { feather.rotation.z = -0.35 + Math.sin(t * 1.8) * 0.07;
        feather.position.y = 0.65 + Math.sin(t * 1.8) * 0.06; smoke.rotation.y = Math.sin(t * 0.9) * 0.12; });
      parts.body = s; return; }
    if (spec.plan === 'artefact-banner') { // Derafsh Kaviani, no invented emblem
      var a = new THREE.Group(); root.add(a);
      var wood = mat(0x6e4a2c, { rough: 0.85 }), gold = mat(0xd9a441, { metal: 0.65, rough: 0.35 });
      seg(a, [0, 0, 0], [0, 3.1, 0], 0.05, 0.045, wood);
      add(a, CONE, mat(0xc8ccd4, { metal: 0.8, rough: 0.3 }), 0, 3.28, 0, 0.09, 0.36, 0.09);
      lathe(a, [[0.30,0],[0.34,0.10],[0.18,0.28]], mat(0x8a7358, { rough: 0.9 }), 0, 0.02, 0, 1);
      // curved cloth: open cylinder segment, violet brocade + leather edge
      var clothGeo = new THREE.CylinderGeometry(1.55, 1.55, 1.35, 20, 1, true, -0.42, 0.84);
      var cloth = new THREE.Mesh(clothGeo, mat(0x5e2e7a, { rough: 0.8, side: true }));
      cloth.position.set(0, 2.28, -1.52); cloth.castShadow = true; a.add(cloth); meshes++;
      var edgeGeo = new THREE.CylinderGeometry(1.57, 1.57, 0.14, 20, 1, true, -0.42, 0.84);
      var edge = new THREE.Mesh(edgeGeo, mat(0x8a5a34, { rough: 0.9, side: true }));
      edge.position.set(0, 1.64, -1.52); a.add(edge); meshes++;
      // jewels on gold ground (abstract dots, no emblem/inscription)
      var jewelCols = [0xd94a4a, 0x2e9db4, 0x3fae6a, 0xffd98a];
      for (var i = 0; i < 12; i++) {
        var ang = -0.34 + (i % 4) * 0.22, yy = 1.95 + Math.floor(i / 4) * 0.34;
        ell(a, mat(jewelCols[i % 4], { emissive: jewelCols[i % 4], ei: 0.35 }),
          Math.sin(ang) * 1.56, yy, -1.52 + Math.cos(ang) * 1.56, 0.065, 0.065, 0.04); }
      ell(a, gold, 0, 2.30, 0.06, 0.13, 0.13, 0.05); // central gold boss, not a device
      // red / yellow / violet tassels
      var tasselCols = [0xb83a32, 0xd9a441, 0x7a4a9a, 0xb83a32, 0xd9a441, 0x7a4a9a];
      var tassels = [];
      tasselCols.forEach(function (c, i) {
        var x = -0.58 + i * 0.23;
        var tg = new THREE.Group(); tg.position.set(x, 1.60, 0.02); a.add(tg);
        seg(tg, [0,0,0], [0,-0.42,0], 0.028, 0.028, mat(c, { rough: 0.85 }));
        add(tg, CONE, mat(c, { rough: 0.85 }), 0, -0.55, 0, 0.07, 0.26, 0.07, Math.PI);
        tassels.push(tg); });
      anim.push(function (t) { cloth.rotation.y = Math.sin(t * 1.6) * 0.045;
        edge.rotation.y = cloth.rotation.y;
        tassels.forEach(function (tg, i) { tg.rotation.x = Math.sin(t * 2.1 + i * 0.7) * 0.14; }); });
      parts.body = a; return; }
  }
  build();
  var scale = RARITY_SCALE[card.rarity] * (card.type === 'Fusion' ? 1.09 : 1);
  root.scale.set(scale, scale, scale);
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
  FACTIONS.forEach(function (f) {
    var set = CARDS.filter(function (c) { return c.faction === f; });
    if (set.length !== 8) problems.push(f + ' has ' + set.length + ' cards');
    RARITIES.forEach(function (r) {
      var n = set.filter(function (c) { return c.rarity === r; }).length;
      if (n !== 2) problems.push(f + ' ' + r + ' count ' + n); });
    if (!set.some(function (c) { return c.type === 'Spell'; }))
      problems.push(f + ' has no spell');
    if (!set.some(function (c) { return c.type === 'Artefact'; }))
      problems.push(f + ' has no artefact');
    var fus = FUSIONS.filter(function (x) { return x.home === f; });
    if (fus.length !== 2) problems.push(f + ' fusions ' + fus.length);
    if (!HERO_POWERS[f]) problems.push(f + ' no hero power');
    if (!VOICES[f]) problems.push(f + ' no voice');
  });
  FUSIONS.forEach(function (f) {
    if (!byId[f.id]) problems.push('fusion missing card ' + f.id);
    if (!byId[f.recipe[0]]) problems.push('fusion ' + f.id + ' home ingredient missing');
  });
  if (!ARENAS.persian) problems.push('no persian arena');
  return problems;
}

return { FACTIONS: FACTIONS, FACTION: FACTION, RARITIES: RARITIES, TYPES: TYPES,
  KEYWORDS: KEYWORDS, CARDS: CARDS, byId: byId, FUSIONS: FUSIONS,
  HERO_POWERS: HERO_POWERS, VOICES: VOICES, ARENAS: ARENAS,
  RESEARCH: RESEARCH, ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
  buildModel: buildModel,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  validateExpansion: validateExpansion };
});
