// Aether Duel — expansion mythology: Basque (Euskal Herria).
// 8 faction cards (Common 2 / Rare 2 / Epic 2 / Legendary 2, including
// 1 Spell + 1 Artefact) + 2 Fusion cards outside the roster count,
// following the myth-celtic-meso-slavic-poly.js precedent. Same card
// schema as cards.js; coordinator wires this module in (it does not
// modify data.js/cards.js/engine.js).
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio inside 0.90-1.10 (validateExpansion() recomputes).
// Stats are benchmarked on existing catalogue cards with the same fx
// (see docs/myth-basque.md), not invented in isolation.
//
// RESEARCH RULE (Gun): canonical forms were researched before art/model
// specs. RESEARCH[id] records form, head/body/limbs, clothing, weapons,
// symbols, colours, variants, respectful limits and what must not
// change. Basque material survives mainly through 19th-20th-century
// folklore collection (Webster 1877; Barandiaran's fieldwork), so
// regional variants are labelled as variants, never as one fixed canon,
// and 20th-century systematisation (e.g. a tidy "pantheon") is flagged.
// Fusion cards are invented game combinations, labelled as such.
//
// Models: buildModel(id, THREE) -> THREE.Group, base y=0, faces +Z,
// userData {idle(t), parts, meta} matching models.js convention.
// No BoxGeometry anywhere; shaped lathe/ellipsoid/tube/segment forms.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_BASQUE = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = ['Basque'];
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses existing engine keys except artEguzkilore (new, weaker than
// artAegis; engine note in docs/myth-basque.md). Effect text matches the
// engine's actual behaviour for each reused key.
var RAW = [
  // ---- Common (2) ----
  ['lamia','Lamia','Penjaga Mata Air','Basque','Common','Unit',2,2,3,0.6,
    '+1 ATK di jalur Es','esBonus',['buff'],'lamia-spring',0.38,
    'Sisir emasnya berkilau di tepi mata air. Kaki bebeknya jangan ditertawakan.'],
  ['eguzkilore','Eguzkilore','Bunga Matahari di Pintu','Basque','Common','Artefact',2,0,0,4.4,
    'Sekali tiap giliran, unitmu pertama yang kena damage -1','artEguzkilore',['shield'],'artefact-eguzkilore',0.50,
    'Bunga kering di pintu baserri. Malam harus menghitung dulu sebelum masuk.'],
  // ---- Rare (2) ----
  ['jentil','Jentil','Raksasa Pembangun Dolmen','Basque','Rare','Unit',4,3,5,1.6,
    'Lempar batu dolmen: damage ke kristal +2','crystalBonus',['crystal-damage'],'jentil-dolmen',0.36,
    'Batu sebesar rumah ia lempar dari puncak ke puncak, seperti main-main.'],
  ['hujan-es-odei','Hujan Es Odei','Awan Badai di Atas Ladang','Basque','Rare','Spell',4,0,0,8.2,
    '2 damage segaris + kunci yang selamat 1 ronde','spellWave',['root'],'spell-odei-hail',0.42,
    'Awan itu datang membawa es. Ladang tidak sempat berunding.'],
  // ---- Epic (2) ----
  ['basajaun','Basajaun','Tuan Hutan','Basque','Epic','Unit',6,5,7,1.6,
    'Lolong peringatan: unit segaris +1 ATK','laneAura',['buff'],'basajaun-forest',0.34,
    'Lolongnya dari hutan berarti badai atau serigala. Gembala boleh tidur; ia berjaga.'],
  ['herensuge','Herensuge','Naga Tujuh Kepala','Basque','Epic','Unit',6,5,6,2.6,
    'Tujuh kepala: serang 2 target','multi2',['multi-attack'],'herensuge-seven',0.40,
    'Tujuh kepala menoleh bersamaan. Jalan pulang tiba-tiba terasa jauh.'],
  // ---- Legendary (2) ----
  ['mari','Mari','Nyonya Anboto','Basque','Legendary','Unit',8,5,8,4.6,
    'Cuaca gunung: kunci 2 unit musuh','root2',['root'],'mari-anboto',0.34,
    'Ia pindah dari gua ke gua, dan cuaca ikut pindah bersamanya.'],
  ['sugaar','Sugaar','Ular Badai','Basque','Legendary','Unit',8,6,7,4.6,
    'Sabit api: 3 damage ke satu jalur','zeusLane',['poison'],'sugaar-serpent',0.40,
    'Sabit api melintasi langit antar-puncak. Badai sedang dalam perjalanan.'],

  // ---- Fusion (2, invented game combinations, outside roster count) ----
  ['jentil-dolmen-aether','Jentil Dolmen Aether','Fusion Basque × Olympus','Fusion','Epic','Fusion',6,5,6,2.2,
    'Amuk batu: +1 ATK saat terluka','enrage',['enrage','buff'],'dolmen-aether-giant',0.38,
    'Dolmennya kini berdiri di langit, dan ia masih mengangkat batunya.'],
  ['badai-jumat','Badai Jumat Mari–Sugaar','Fusion Rahasia Basque','Fusion','Legendary','Fusion',9,7,9,3.8,
    'Pertemuan badai: 2 damage ke semua unit musuh','titanQuake',[],'mari-sugaar-storm',0.36,
    'Saat Nyonya gunung dan ular badai bertemu, langit yang membayar.']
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

// Fusion recipes. badai-jumat is the secret in-faction fusion: Mari and
// Sugaar in one lane (their meeting engenders storms in the collected
// tradition; the fused card itself is a game invention). Engine
// fallback as in cards.js: combined cost >= minCombinedCost, +1 energy.
var FUSIONS = [
  { id: 'jentil-dolmen-aether', home: 'Basque', recipe: ['jentil', 'hercules'], minCombinedCost: 7, energyCost: 1 },
  { id: 'badai-jumat', home: 'Basque', recipe: ['mari', 'sugaar'], minCombinedCost: 8, energyCost: 1 }
].map(function (f) { f.card = byId[f.id]; return f; });

// Hero power (cost 2, once/turn). Benchmarked against data.js: Zeus
// 3 damage to one unit, Poseidon 1 damage to densest lane + heal 2,
// Hades 0/1 token. Hail spreads at most 2 damage over one lane's two
// slots, or heals 3 when the lane is empty: comparable swing, never
// strictly better than Zeus focus or Poseidon damage+heal together.
var HERO_POWERS = {
  Basque: { name: 'Hujan Es Anboto', cost: 2, god: 'Mari', color: '#b83a2e',
    desc: '1 damage ke semua unit musuh di satu jalur. Jika jalur itu kosong: sembuhkan kristalmu terlemah 3.' }
};
var FACTION = { name: 'Basque', god: 'Mari', color: '#b83a2e',
  hero: HERO_POWERS.Basque };

// Voice profiles, audio.js VOICES-compatible {f:Hz, t:waveform} + note.
var VOICES = {
  Basque: { f: 147, t: 'triangle', character: 'mountain-calm, weathered, unhurried' },
  mari: { f: 220, t: 'sine', character: 'sovereign warm alto, storm behind it' },
  sugaar: { f: 82, t: 'sawtooth', character: 'subterranean serpent rumble, thunder edge' },
  basajaun: { f: 98, t: 'triangle', character: 'deep forest howl-voice, protective' },
  herensuge: { f: 73, t: 'sawtooth', character: 'seven-throated hiss, layered' },
  lamia: { f: 262, t: 'sine', character: 'bright spring-water soprano' },
  jentil: { f: 87, t: 'square', character: 'slow giant baritone, stone-deep' }
};

// Arena theme spec in arenas.js palette format. Pillars integrated:
// same rim coordinates/footprint rules as arenas.js (lanes x -4.9/0/+4.9,
// three mirrored pillar pairs + brazier pair on two-step plinths sunk
// into the floor, never in a lane or before a crystal); only capital /
// motif / material change, so readability and lane colours never change.
var ARENAS = {
  basque: { id: 'basque', name: 'Puncak Anboto Berkabut', unlock: 'Menang melawan kubu Basque',
    sky: { low: [0.14,0.20,0.26], mid: [0.45,0.52,0.58], top: [0.92,0.82,0.66], sunDir: [-0.5,0.28,-0.8], sunCol: [1.0,0.78,0.52] },
    fog: { color: 0x36444a, near: 36, far: 118 }, hemi: [0xd8e4e0, 0x1e2c26, 1.0],
    sun: [0xffd9a8, 2.7, -22, 19, -26], fill: [0x9fc4b8, 0.5],
    stone: { h: 200, s: 7, l: 42 }, marble: '#36444a', rock: { h: 150, s: 12, l: 27 },
    trim: 0xb83a2e, trimEmissive: 0x380c06, rune: '255,196,140',
    heart: 0xffb35e, heartEmissive: 0xd86a1e, flame: 0xff8a3c, flameLight: 0xff9a4e,
    clouds: 0xdde6e4, cloudOpacity: 0.62, ambient: 'wisps', pillarH: 1.04,
    pillars: 'rough limestone dolmen uprights in mirrored pairs, each pair carrying one flat capstone slab seated on both uprights (never floating), mossy two-step plinths sunk into the floor, plain carved band without copied sacred text, eguzkilore sun-thistle medallion on the brazier pair only',
    props: 'beech-forest silhouette ring below the rim, limestone Anboto-like ridge behind the opponent crystals, cave mouth (dark, empty) centred far behind, drifting cloud wisps at rim height, no flags, no witch/sabbath imagery' }
};

// ---- Research sheet (Gun's rule). Sources cited in docs/myth-basque.md.
var RESEARCH = {
 lamia:{form:'Lamia (pl. lamiak/laminak), female water being of rivers, springs and caves; helpful to those who respect her, dangerous when offended or robbed',head:'beautiful woman, long hair combed at the water edge',body:'woman in a long dress at a spring/river bank',limbs:'human arms holding a golden comb; WEBBED DUCK/BIRD FEET are the tell (coastal itsaslamiak variant: fish tail instead)',clothing:'long modest dress, often light/white in art',weapons:'none; golden comb is her treasure, stealing it angers her',symbols:'golden comb, spring, reeds, rainbow in some tellings',colours:'spring green, gold comb, pale dress',variants:'duck feet (inland) vs fish tail (coastal itsaslamiak); goat/vulture feet in some accounts; also bridge/house builder at night',limits:'dignified, not sexualised; not Greek Lamia (child-eating) — Basque lamia is a different being',mustNotChange:'golden comb + long hair + webbed feet visible + water setting'},
 eguzkilore:{form:'Dried carline thistle (Carlina sp.) fixed on farmhouse (baserri) doors as a sun-flower protective sign against night beings, storms and illness',head:'none (artefact): round flower head with silvery radiating bracts like a small sun',body:'flat dried thistle head on a dark wooden door',limbs:'none',clothing:'none',weapons:'none; protection by resemblance to the sun / counting task in tales',symbols:'sun disc, farmhouse door',colours:'silver-white bracts, straw-gold centre, dark wood',variants:'Carlina acaulis / acanthifolia identifications vary by area; plant is now rare/protected in the wild',limits:'living cultural symbol; show the real dried thistle, never a sunflower, never encourage wild picking',mustNotChange:'silvery thistle sun-disc on dark wood, not a sunflower'},
 jentil:{form:'Jentil (pl. jentilak), race of pre-Christian giants credited with building dolmens/cromlechs and teaching farming and ironwork, then vanishing',head:'huge human head, hairy, bearded in most art (no single canonical portrait)',body:'enormous hairy humanoid, strides crossing valleys',limbs:'human arms lifting/throwing house-sized stones peak to peak',clothing:'plain rough tunic/hides (artistic; no canonical costume)',weapons:'thrown boulders / dolmen capstone in hand',symbols:'dolmen (jentiletxe), cromlech (jentilbaratz), standing stones',colours:'limestone grey, mountain green, earth brown',variants:'sometimes folded into one giant family with Basajaun; name from Latin gentilis (pagan) is post-Roman',limits:'a vanished people, not a mindless monster; megalith attribution is folklore, not archaeology',mustNotChange:'giant scale + stone/dolmen in hand or beside him'},
 'hujan-es-odei':{form:'Odei/Hodei, storm-cloud personification and thunder agent who brings hail that ruins crops; households warded him with candles, laurel, upturned axe (custom, not depicted as ritual instruction)',head:'none (spell): the storm cloud itself, no fixed human portrait',body:'dark hail cloud over farmland and ridge',limbs:'none',clothing:'none',weapons:'hail and lightning',symbols:'hailstones, bent trees, dark cloud bank',colours:'slate cloud, white hail, field green',variants:'name slides between cloud, thunder and its agent; son-of-Mari link is a later/secondary telling',limits:'do not invent a bearded sky-god portrait and call it canonical',mustNotChange:'cloud + hail over land, no humanoid god figure'},
 basajaun:{form:'Basajaun (pl. basajaunak, female basandere), "Lord of the forest": huge hairy wild man who protects flocks, warns shepherds of wolves/storms by howling, first farmer/smith/miller in tales',head:'tall human head, face covered in hair; two eyes (single eye belongs to Tartalo, with whom he is often confounded)',body:'tall upright human form, hair strands reaching the knees',limbs:'human arms; feet MISMATCHED — one normal foot, one round stump-like foot leaving circular prints',clothing:'none; his own hair is the covering',weapons:'none; strength and warning howl',symbols:'beech forest (Irati/Gorbea/Ataun), sheep bells, cave',colours:'dark brown hair, beech green, limestone',variants:'also called Ancho/Antxo; sometimes counted among the last jentilak; secrets stolen from him by San Martin Txiki tales',limits:'wise guardian, not a horror ape/Bigfoot caricature; no single eye',mustNotChange:'hair to the knees + mismatched feet + forest/flock guardian reading'},
 herensuge:{form:'Herensuge (also erensuge etc.), dragon/serpent of the legends, sometimes seven-headed, demanding tribute, killed by heroes or Saint Michael in Christianised tellings (Aralar)',head:'SEVEN serpent heads on long necks in the seven-headed telling (Webster: Heren-Suge)',body:'great serpentine dragon body from a mountain cave',limbs:'serpent coils; wings are a later/generic-dragon addition, keep small or absent',clothing:'none',weapons:'seven jaws; fire breath is generic-dragon, use sparingly or not at all',symbols:'mountain cave, tribute road',colours:'dark green-bronze scales, cave shadow',variants:'one-headed serpent form also attested; seven heads sometimes read as offspring',limits:'no maiden-sacrifice scene, no saint slaying him on the card; seven heads must be countable',mustNotChange:'exactly seven heads, serpent body, cave/mountain setting'},
 mari:{form:'Mari, Lady of Anboto (Anbotoko Dama) and of other named peaks: sovereign lady of mountain caves who governs weather/hail, rewards honesty and punishes lies, theft and broken promises; moves between cave dwellings and the weather follows',head:'beautiful woman, long hair (golden comb appears in some tellings, overlapping lamia motif)',body:'woman in a long dress, often RED (also green in some accounts); one animal foot (goat/bird) betrays her in some tellings',limbs:'human arms; no wings in woman form',clothing:'long red dress is the chosen variant here',weapons:'none; hail, storm and judgement',symbols:'limestone cave mouth, peak, storm cloud, fire sickle crossing between summits (alternate form)',colours:'red dress, limestone grey, storm slate, gold accents',variants:'fire ball/sickle, burning tree, white cloud, vulture/crow, black ram rider; local ladies (Murumendi, Aloña, Aizkorri...) gathered under one name largely by Barandiaran — systematisation, flagged in docs',limits:'not the Virgin Mary (name resemblance is disputed/syncretic), not a witch on a broom, no Christian iconography, dignified sovereign',mustNotChange:'red-dressed lady + cave/peak + storm; no broom, no halo'},
 sugaar:{form:'Sugaar (also Maju, Sugoi), male serpent/dragon consort of Mari in the Ataun-collected tradition; their meeting engenders storms, in one common version on Friday nights',head:'serpent/dragon head, single (seven heads belong to Herensuge)',body:'great serpent, often seen as a fiery sickle/half-moon of light crossing the sky between Mari peaks',limbs:'serpent coils, no legs; wings not canonical',clothing:'none',weapons:'thunder, lightning, hail of the storm he brings',symbols:'fire sickle in night sky, cave, storm',colours:'dark serpent with fire-orange rim light',variants:'man who becomes serpent in some tellings; name may echo suge (snake) + ar (male), derivation not certain',limits:'distinct from Herensuge; do not give him seven heads or a human king portrait as canon',mustNotChange:'single-headed fiery serpent crossing between peaks'},
 'jentil-dolmen-aether':{form:'INVENTED fusion: Basque jentil + Olympus hero strength (Hercules recipe)',head:'giant bearded head',body:'giant carrying a glowing dolmen capstone',limbs:'human arms overhead holding slab',clothing:'rough tunic',weapons:'capstone',symbols:'dolmen, aether light',colours:'limestone, gold aether',variants:'none',limits:'labelled fusion invention',mustNotChange:'giant + capstone overhead'},
 'badai-jumat':{form:'INVENTED fusion card of a traditional motif: Mari and Sugaar meeting engenders the storm (Friday-night version)',head:'Mari in red + single serpent head of Sugaar circling her',body:'lady standing on peak inside a storm ring, serpent coiled around the summit',limbs:'human arms raised to hail cloud; serpent coils',clothing:'red dress',weapons:'hail and lightning',symbols:'two peaks, storm ring, hail',colours:'red, slate, fire-orange rim',variants:'Friday detail is one version, not universal',limits:'labelled fusion invention; dignified, no romanticised embrace scene',mustNotChange:'red lady + single-headed serpent + storm ring'}
};

// ---- 2D art spec per card (flat card facing screen, painterly,
// restrained glow, one light source, text typeset by UI, never baked).
var ART_SPECS = {
 lamia:{composition:'three-quarter figure seated on a spring stone, comb mid-stroke, webbed feet clearly visible in shallow water',palette:'spring green, gold, pale dress, slate rock',avoid:'mermaid tail (that is the coastal variant, not this card), sexualised pose, Greek Lamia horror'},
 eguzkilore:{composition:'centred dried thistle sun-disc nailed on dark baserri door planks, soft dawn rim light',palette:'silver-white, straw gold, dark oak',avoid:'sunflower, fresh flower, glowing magic rune circle'},
 jentil:{composition:'low-angle giant mid-throw, capstone leaving his hands toward a distant dolmen, valley far below for scale',palette:'limestone grey, mountain green, dusk sky',avoid:'caveman club, single eye, cartoon ogre'},
 'hujan-es-odei':{composition:'dark hail cloud bank breaking over green fields and a ridge, hail streaks diagonal, no figure',palette:'slate, white hail, field green',avoid:'bearded sky god, tornado (wrong weather), city'},
 basajaun:{composition:'tall hairy figure between beech trunks at dusk, head raised in warning howl, sheep bells small in foreground, mismatched feet on moss',palette:'dark brown, beech green, dusk amber',avoid:'ape/Bigfoot caricature, single eye, bared-fang horror'},
 herensuge:{composition:'seven necks fanning from a cave mouth, every head countable and distinct in silhouette, coils in shadow below',palette:'dark green-bronze, cave black, cold rim light',avoid:'extra/fused heads, maiden victim, knight/saint, huge bat wings'},
 mari:{composition:'red-dressed lady standing at a limestone cave mouth high on Anboto-like ridge, storm cloud gathering behind her, valley below',palette:'red dress, limestone grey, storm slate',avoid:'broom, halo, Virgin Mary iconography, pin-up pose, wings'},
 sugaar:{composition:'single great serpent arcing as a fire sickle between two limestone peaks at night, hail cloud under the arc',palette:'dark serpent, fire orange rim, night slate',avoid:'seven heads, legs, human rider'},
 'jentil-dolmen-aether':{composition:'giant holding a glowing capstone overhead above a half-built dolmen, aether sparks restrained',palette:'limestone, gold aether, dusk',avoid:'over-glow mush, extra limbs'},
 'badai-jumat':{composition:'Mari in red on a peak inside a hail storm ring, Sugaar single serpent circling the summit, lightning in cloud',palette:'red, slate, fire orange',avoid:'romantic embrace, seven heads, broom/halo'}
};

// ---- 3D model specs: one per card, derived from RESEARCH + art palette.
// plan: humanoid|artefact|spell|serpent|storm-pair
var MODEL_SPECS = {
 lamia:{plan:'humanoid',skin:0xe8d0b8,cloth:0xdfe6da,hair:0xc9a24a,comb:true,webbedFeet:true,water:true,aura:0xa8e0c8},
 eguzkilore:{plan:'artefact',kind:'eguzkilore',aura:0xffd98a},
 jentil:{plan:'humanoid',skin:0xc89870,cloth:0x6e5a42,hair:0x4a3422,beard:true,giant:true,capstone:true,aura:0xd8c8a8},
 'hujan-es-odei':{plan:'spell',kind:'odei-hail',aura:0xc8d8e8},
 basajaun:{plan:'humanoid',skin:0x8a6a4a,cloth:0x4a3422,hair:0x3a2818,beard:true,hairy:true,mismatchedFeet:true,tall:true,aura:0xa8d888},
 herensuge:{plan:'serpent',body:0x2e4a34,heads:7,cave:true,aura:0x8fd8a8},
 mari:{plan:'humanoid',skin:0xe8c8a8,cloth:0xa82e22,hair:0x2e1c12,cloak:0x7a1e16,cave:true,aura:0xffb35e},
 sugaar:{plan:'serpent',body:0x2c2c34,heads:1,fireRim:true,arc:true,aura:0xff8a3c},
 'jentil-dolmen-aether':{plan:'humanoid',skin:0xc89870,cloth:0x6e5a42,hair:0x4a3422,beard:true,giant:true,capstone:true,capstoneUp:true,aura:0xffe0a8},
 'badai-jumat':{plan:'storm-pair',skin:0xe8c8a8,cloth:0xa82e22,hair:0x2e1c12,serpent:0x2c2c34,aura:0xffa050}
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
  function waterDisc() {
    var d = lathe(root, [[0.01, 0], [0.78, 0.01], [0.86, 0.07], [0.7, 0.12], [0.01, 0.13]],
      mat(0x2e7a72, { rough: 0.3, opacity: 0.88 }), 0, 0, 0);
    anim.push(function (t) { var s = 1 + Math.sin(t * 2.1) * 0.025; d.scale.set(s, 1, s); });
    return d; }
  function caveMouth(p, scale) {
    var rock = mat(0x7a7e7c, { rough: 0.95 }), dark = mat(0x14181a, { rough: 1 });
    ell(p, rock, 0, 0.75 * scale, -0.62 * scale, 0.95 * scale, 0.85 * scale, 0.4 * scale);
    ell(p, dark, 0, 0.62 * scale, -0.34 * scale, 0.5 * scale, 0.58 * scale, 0.22 * scale);
    ell(p, rock, -0.72 * scale, 0.3 * scale, -0.3 * scale, 0.34 * scale, 0.42 * scale, 0.3 * scale);
    ell(p, rock, 0.74 * scale, 0.26 * scale, -0.32 * scale, 0.3 * scale, 0.36 * scale, 0.28 * scale); }
  function serpentHead(p, x, y, z, s, bodyM, fire) {
    var h = grp(p, x, y, z);
    ell(h, bodyM, 0, 0, 0, 0.16 * s, 0.14 * s, 0.22 * s);
    ell(h, bodyM, 0, -0.05 * s, 0.2 * s, 0.11 * s, 0.08 * s, 0.16 * s);
    [-1, 1].forEach(function (sd) {
      ell(h, mat(fire ? 0xffa63c : 0xd8e8a8, { emissive: fire ? 0xff7a1e : 0x5e7a2e, ei: 0.9 }),
        sd * 0.1 * s, 0.06 * s, 0.12 * s, 0.035 * s, 0.035 * s, 0.035 * s);
      add(h, CONE, mat(0xece2c8, { rough: 0.5 }), sd * 0.07 * s, -0.14 * s, 0.26 * s,
        0.03 * s, 0.12 * s, 0.03 * s, Math.PI); });
    tube(h, [[0, -0.08 * s, 0.3 * s], [0, -0.1 * s, 0.46 * s]], 0.018 * s,
      mat(0xb83a4a, { rough: 0.6 }));
    return h; }

  var body = grp(root, 0, 0, 0); parts.body = body;
  var skinM = mat(spec.skin || 0xd8b498, { rough: 0.6 }),
      clothM = mat(spec.cloth || spec.body || 0x5e6e7a, { rough: 0.85 }),
      hairM = mat(spec.hair || 0x3a2a1c, { rough: 0.9 });

  function humanoid() {
    var s = spec.giant ? 1.22 : spec.tall ? 1.16 : 1;
    var g = grp(body, 0, 0, 0); g.scale.set(s, s, s);
    if (spec.water) waterDisc();
    if (spec.cave) caveMouth(g, 1.15);
    var hipY = 0.92;
    lathe(g, [[0.34, 0], [0.36, 0.3], [0.27, 0.62], [0.3, 0.95], [0.32, 1.12], [0.17, 1.28]],
      clothM, 0, hipY - 0.55, 0, spec.hairy || spec.giant ? 1.28 : 1, 1, 0.82);
    if (spec.cloak) { var ck = lathe(g, [[0.4, 0], [0.38, 0.5], [0.26, 1.05], [0.2, 1.3]],
        mat(spec.cloak, { rough: 0.9, side: true }), 0, hipY - 0.5, -0.17, 1.05, 1, 0.55);
      anim.push(function (t) { ck.rotation.x = Math.sin(t * 1.6) * 0.045; }); }
    if (spec.hairy) { // hair curtain to the knees, front and back
      ell(g, hairM, 0, 0.95, 0.16, 0.34, 0.62, 0.16);
      ell(g, hairM, 0, 0.92, -0.18, 0.36, 0.66, 0.16);
      [-1, 1].forEach(function (sd) { ell(g, hairM, sd * 0.34, 0.9, 0, 0.14, 0.6, 0.2); }); }
    [-1, 1].forEach(function (sd) {
      var legM = spec.hairy ? hairM : clothM;
      seg(g, [sd * 0.15, hipY - 0.35, 0], [sd * 0.18, 0.08, 0.02], 0.1, 0.07, legM);
      if (spec.webbedFeet) { // flat webbed duck foot, toes fanned
        ell(g, mat(0xd8a83c, { rough: 0.7 }), sd * 0.18, 0.035, 0.16, 0.13, 0.035, 0.2);
        [-0.07, 0, 0.07].forEach(function (dx) {
          ell(g, mat(0xd8a83c, { rough: 0.7 }), sd * 0.18 + dx, 0.03, 0.34, 0.035, 0.025, 0.09); });
      } else if (spec.mismatchedFeet && sd < 0) { // round stump foot (left)
        lathe(g, [[0.13, 0], [0.14, 0.1], [0.1, 0.16]], mat(0x5e4630, { rough: 0.95 }),
          sd * 0.18, 0, 0.08);
      } else {
        ell(g, mat(0x4a3422, { rough: 0.85 }), sd * 0.18, 0.05, 0.1, 0.09, 0.055, 0.16); } });
    // arms: raised for capstone-up / storm, combing for lamia, else down
    var armPose = spec.capstoneUp ? [[-0.3, 1.32], [0.3, 1.32]]
      : spec.comb ? [[-0.34, 0.95], [0.4, 1.52]]
      : spec.capstone ? [[-0.42, 1.1], [0.46, 1.34]]
      : [[-0.44, 0.72], [0.44, 0.72]];
    [-1, 1].forEach(function (sd, i) {
      var hand = armPose[i];
      seg(g, [sd * 0.3, 1.42, 0], [hand[0], hand[1], 0.1], 0.085, 0.06,
        spec.hairy ? hairM : skinM);
      ell(g, skinM, hand[0], hand[1], 0.12, 0.075, 0.09, 0.075); });
    if (spec.comb) { var comb = grp(g, 0.44, 1.58, 0.14); parts.weapon = comb;
      ell(comb, mat(0xd9a83f, { metal: 0.8, rough: 0.3 }), 0, 0, 0, 0.16, 0.05, 0.03);
      for (var ci = 0; ci < 6; ci++)
        seg(comb, [-0.13 + ci * 0.052, -0.02, 0], [-0.13 + ci * 0.052, -0.14, 0],
          0.012, 0.008, mat(0xd9a83f, { metal: 0.8, rough: 0.3 }));
      anim.push(function (t) { comb.position.y = 1.58 + Math.sin(t * 1.8) * 0.06; }); }
    if (spec.capstone) { var slab = ell(g, mat(0x8a8e8c, { rough: 0.95 }),
        spec.capstoneUp ? 0 : 0.52, spec.capstoneUp ? 1.78 : 1.5, 0.08,
        0.52, 0.16, 0.4, 0.08, 0.2, spec.capstoneUp ? 0.04 : -0.3);
      parts.capstone = slab;
      anim.push(function (t) { slab.position.y =
        (spec.capstoneUp ? 1.78 : 1.5) + Math.sin(t * 1.5) * 0.03; }); }
    var head = grp(g, 0, 1.72, 0); parts.head = head;
    ell(head, skinM, 0, 0, 0, 0.19, 0.23, 0.2);
    ell(head, hairM, 0, 0.1, -0.06, 0.21, 0.2, 0.19);
    if (!spec.beard && !spec.hairy) // long hair down the back (Mari/Lamia)
      ell(head, hairM, 0, -0.42, -0.14, 0.18, 0.48, 0.1);
    if (spec.beard || spec.hairy)
      ell(head, hairM, 0, -0.26, 0.1, 0.16, 0.34, 0.12);
    [-1, 1].forEach(function (sd) {
      ell(head, mat(0x1c1610), sd * 0.07, 0.02, 0.185, 0.028, 0.035, 0.02); });
    anim.push(function (t) {
      g.position.y = Math.sin(t * 1.7) * 0.03;
      head.rotation.y = Math.sin(t * 0.9) * 0.16;
      head.rotation.x = spec.hairy ? -0.28 + Math.sin(t * 0.7) * 0.06
        : Math.sin(t * 1.1) * 0.05; });
    return g; }

  function serpent() {
    var g = grp(body, 0, 0, 0), bodyM = mat(spec.body, { rough: 0.55 });
    if (spec.cave) caveMouth(g, 1.35);
    // coiled base
    [0.72, 0.52, 0.34].forEach(function (r, i) {
      add(g, TOR, bodyM, 0, 0.14 + i * 0.2, 0.05, r, r, r, Math.PI / 2); });
    var heads = spec.heads || 1;
    for (var i = 0; i < heads; i++) {
      var t = heads === 1 ? 0 : (i / (heads - 1) - 0.5) * 2; // -1..1
      var hx = t * 0.78, hy = 1.55 - Math.abs(t) * 0.42, hz = 0.18 - Math.abs(t) * 0.1;
      tube(g, [[t * 0.2, 0.55, 0], [hx * 0.7, 1.0, hz - 0.05], [hx, hy - 0.12, hz]],
        heads === 1 ? 0.17 : 0.085, bodyM);
      var h = serpentHead(g, hx, hy, hz + 0.08, heads === 1 ? 1.5 : 0.95,
        bodyM, spec.fireRim);
      (function (hh, ph, baseY) { anim.push(function (tt) {
        hh.rotation.y = Math.sin(tt * 1.4 + ph) * 0.3;
        hh.position.y = baseY + Math.sin(tt * 2 + ph) * 0.045; }); })(h, i * 1.1, hy); }
    if (spec.fireRim) { // fiery sickle arc over the serpent
      var arc = tube(g, [[-0.95, 1.15, -0.25], [-0.4, 1.95, -0.3],
        [0.35, 2.05, -0.3], [0.95, 1.45, -0.25]], 0.05,
        mat(0xff8a3c, { emissive: 0xff6a1e, ei: 1.4, rough: 0.5 }));
      anim.push(function (t) { arc.rotation.z = Math.sin(t * 1.6) * 0.05; }); }
    anim.push(function (t) { g.rotation.y = Math.sin(t * 0.8) * 0.1; });
    return g; }

  function artefact() { // eguzkilore on a dark door plank backing
    var g = grp(body, 0, 0, 0);
    lathe(g, [[0.62, 0], [0.66, 0.5], [0.62, 1.15], [0.4, 1.5], [0.05, 1.58]],
      mat(0x4a3422, { rough: 0.92 }), 0, 0.05, -0.18, 1.15, 1, 0.42);
    var flower = grp(g, 0, 0.95, 0.12); parts.flower = flower;
    ell(flower, mat(0xc9a24a, { rough: 0.8 }), 0, 0, 0, 0.3, 0.3, 0.1);
    for (var i = 0; i < 22; i++) { var a = i / 22 * Math.PI * 2;
      ell(flower, mat(0xe4e0d2, { rough: 0.85 }),
        Math.cos(a) * 0.46, Math.sin(a) * 0.46, -0.02,
        0.2, 0.055, 0.035, 0, 0, a); }
    anim.push(function (t) { g.position.y = 0.3 + Math.sin(t * 1.9) * 0.05;
      g.rotation.y = Math.sin(t * 0.7) * 0.18; });
    return g; }

  function spell() { // Odei hail cloud over a ridge, no humanoid figure
    var g = grp(body, 0, 0, 0);
    lathe(g, [[0.95, 0], [0.7, 0.3], [0.42, 0.62], [0.2, 0.85]],
      mat(0x4d6e42, { rough: 0.95 }), 0, 0, -0.1);
    var cloud = grp(g, 0, 1.45, -0.05); parts.cloud = cloud;
    var cm = mat(0x3c4652, { rough: 1, opacity: 0.96 });
    ell(cloud, cm, 0, 0, 0, 0.78, 0.34, 0.5);
    ell(cloud, cm, -0.55, -0.08, 0.08, 0.48, 0.27, 0.4);
    ell(cloud, cm, 0.58, -0.06, 0.05, 0.5, 0.28, 0.42);
    ell(cloud, mat(0x59636e, { rough: 1 }), 0.1, 0.24, -0.05, 0.55, 0.26, 0.42);
    var hail = [];
    for (var i = 0; i < 26; i++) {
      var hx = -0.75 + (i % 9) * 0.19, hz = -0.25 + (i % 3) * 0.22;
      var stone = ell(g, mat(0xf2f6fa, { rough: 0.35 }), hx, 1.1, hz, 0.045, 0.045, 0.045);
      hail.push({ m: stone, x: hx, z: hz, ph: (i * 0.37) % 1 }); }
    anim.push(function (t) {
      cloud.position.x = Math.sin(t * 0.9) * 0.08;
      hail.forEach(function (h) { var f = (t * 0.85 + h.ph) % 1;
        h.m.position.set(h.x + f * 0.22, 1.18 - f * 0.95, h.z); }); });
    return g; }

  function stormPair() { // Mari on the peak, Sugaar circling, hail ring
    var g = grp(body, 0, 0, 0);
    lathe(g, [[0.85, 0], [0.62, 0.4], [0.38, 0.8], [0.24, 1.05]],
      mat(0x7a7e7c, { rough: 0.95 }), 0, 0, -0.05);
    var mari = grp(g, 0, 0.98, 0.12);
    lathe(mari, [[0.3, 0], [0.3, 0.35], [0.22, 0.7], [0.24, 0.95], [0.13, 1.08]],
      mat(spec.cloth, { rough: 0.85 }), 0, 0, 0, 1, 1, 0.82);
    [-1, 1].forEach(function (sd) {
      seg(mari, [sd * 0.22, 0.88, 0], [sd * 0.44, 1.22, 0.06], 0.06, 0.045, skinM); });
    var mh = grp(mari, 0, 1.26, 0); parts.head = mh;
    ell(mh, skinM, 0, 0, 0, 0.16, 0.2, 0.17);
    ell(mh, hairM, 0, 0.08, -0.05, 0.18, 0.17, 0.16);
    ell(mh, hairM, 0, -0.36, -0.12, 0.15, 0.42, 0.09);
    var serpM = mat(spec.serpent, { rough: 0.55 });
    var ring = tube(g, [[-0.95, 0.75, 0.25], [-0.7, 1.55, -0.35],
      [0.15, 2.15, -0.4], [0.9, 1.6, -0.2], [0.95, 0.8, 0.3]], 0.11, serpM);
    var sh = serpentHead(g, 0.98, 0.82, 0.38, 1.15, serpM, true);
    var hailRing = add(g, TOR, mat(0xdce8f2, { opacity: 0.55, rough: 0.8 }),
      0, 1.7, 0, 1.05, 1.05, 1.05, Math.PI / 2);
    hailRing.scale.y = 0.3;
    anim.push(function (t) {
      ring.rotation.y = Math.sin(t * 0.9) * 0.14;
      sh.rotation.y = Math.sin(t * 1.5) * 0.3;
      hailRing.rotation.z = t * 0.8;
      mari.position.y = 0.98 + Math.sin(t * 1.7) * 0.03; });
    return g; }

  if (spec.plan === 'humanoid') humanoid();
  else if (spec.plan === 'serpent') serpent();
  else if (spec.plan === 'artefact') artefact();
  else if (spec.plan === 'spell') spell();
  else if (spec.plan === 'storm-pair') stormPair();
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
  if (!ARENAS.basque) problems.push('missing basque arena');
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
