// Aether Duel — expansion: Assyrian (Neo-Assyrian, Nineveh/Nimrud/Khorsabad).
// 8 faction cards (Common 2 / Rare 2 / Epic 2 / Legendary 2, incl. 1 Spell
// + 1 Artefact) + 2 cross-mythology Fusion cards. Same schema as cards.js;
// coordinator wires this module in (it does not modify data.js/cards.js).
// Distinct from the generic Mesopotamian set: full gate-colossus Lamassu
// (not Lamassu Muda), Ishtar OF NINEVEH (distinct Neo-Assyrian aspect, not
// generic Ishtar), Ashur in the winged disc, mural-crown queen artefact.
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio inside 0.90-1.10 (validateExpansion() recomputes).
//
// RESEARCH RULE (Gun): canonical form researched before art/model.
// RESEARCH[id] + ART_SPECS[id] (2D) + MODEL_SPECS[id] (3D) follow the
// sheet; full citations/limits in docs/myth-assyrian.md. Fusions invented.
// Models: buildModel(id, THREE) -> Group, base y=0, faces +Z,
// userData {idle(t), parts, meta}. No BoxGeometry; shaped forms only.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_ASSYRIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = ['Assyrian'];
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
var RAW = [
  ['prajurit-perisai-asyur','Prajurit Perisai Asyur','Helm Runcing Nineveh','Assyrian','Common','Unit',2,2,3,0.6,
    'Perisai besar: -1 damage pertama','shield',['shield'],'assyrian-shieldbearer',0.36,
    'Perisainya menutup pemanah. Barisan tidak pernah terbuka.'],
  ['pemanah-nineveh','Pemanah Nineveh','Panah dari Balik Perisai','Assyrian','Common','Unit',2,3,2,0.4,
    'Serangan pertama +1 damage','firstStrike',['buff'],'assyrian-archer',0.36,
    'Ia menembak dari balik perisai kawannya, seperti relief di dinding istana.'],
  ['apkallu-elang','Apkallu Elang','Penjaga Pintu Istana','Assyrian','Rare','Unit',3,2,4,1.4,
    'Pemurnian: musuh segaris -1 ATK','sirenAura',['buff','flying'],'apkallu-eagle',0.34,
    'Ember dan kerucutnya membersihkan ambang pintu dari yang jahat.'],
  ['pohon-suci-nimrud','Pohon Suci Nimrud','Palmet di Antara Penjaga','Assyrian','Rare','Spell',3,0,0,7.0,
    'Pemurnian: musuh segaris -2 ATK 1 ronde','spellFog',['buff'],'spell-sacred-tree',0.46,
    'Pohon itu bukan tumbuhan biasa. Ia lambang kemakmuran Asyur.'],
  ['lamassu-gerbang','Lamassu Gerbang','Kolossus Lima Kaki','Assyrian','Epic','Unit',6,4,8,1.8,
    'Perisai gerbang: -1 damage pertama','shield',['shield'],'lamassu-colossus',0.44,
    'Dari depan ia diam menjaga. Dari samping ia melangkah maju.'],
  ['mahkota-tembok-libbali','Mahkota Tembok Libbali','Mahkota Ratu Nineveh','Assyrian','Epic','Artefact',4,0,0,8.5,
    'Unitmu -1 damage diterima','artAegis',['shield'],'artefact-mural-crown',0.48,
    'Mahkota berbentuk tembok kota: kota ini tidak bisa ditembus.'],
  ['ishtar-nineveh','Ishtar dari Nineveh','Singa dan Bintang Fajar','Assyrian','Legendary','Unit',7,5,6,4.7,
    'Panah bintang: 3 damage ke satu jalur','zeusLane',['poison'],'ishtar-nineveh-lion',0.34,
    'Di Nineveh ia bukan sekadar dewi cinta. Ia berjalan di depan raja ke medan perang.'],
  ['ashur','Ashur','Pemanah dalam Cakram Bersayap','Assyrian','Legendary','Unit',8,6,7,5.2,
    'Panah cakram: serang 2 target','multi2',['multi-attack','flying'],'ashur-winged-disc',0.36,
    'Dewa kota yang menjadi dewa kekaisaran, melayang di atas raja.'],

  // ---- Fusion (2, invented cross-mythology combinations) ----
  ['cakram-sayap-aether','Cakram Sayap Aether','Fusion Asyur x Olympus','Fusion','Epic','Fusion',6,5,6,2.4,
    'Terbang + petir 1','griffin',['flying'],'aether-winged-disc',0.40,
    'Cakram kuno menangkap petir Olympus.'],
  ['singa-bintang-nineveh','Singa Bintang Nineveh','Fusion Asyur x Olympus','Fusion','Legendary','Fusion',7,5,7,4.0,
    'Cakar bintang: serang 2 target','multi2',['multi-attack'],'star-lion-nineveh',0.42,
    'Singa Ishtar menyala seperti bintang fajar.']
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

var FUSIONS = [
  { id: 'cakram-sayap-aether', home: 'Assyrian', recipe: ['apkallu-elang', 'pegasus'], minCombinedCost: 5, energyCost: 1 },
  { id: 'singa-bintang-nineveh', home: 'Assyrian', recipe: ['ishtar-nineveh', 'phoenix'], minCombinedCost: 7, energyCost: 1 }
].map(function (f) { f.card = byId[f.id]; return f; });

// Hero power (cost 2, benchmarked vs Zeus 3 dmg single / Poseidon wave+heal
// / Hades token: lane-wide 1 is weaker per target, never strictly better).
var HERO_POWERS = {
  Assyrian: { name: 'Panah Cakram Ashur', cost: 2, god: 'Ashur', color: '#c9973f',
    desc: '1 damage ke semua unit musuh di satu jalur. Jika jalur itu kosong: tarik 1 kartu.' }
};

var VOICES = {
  Assyrian: { f: 124, t: 'triangle', character: 'bronze-resonant, measured, palace-relief formal' },
  ashur: { f: 98, t: 'sawtooth', character: 'deep imperial baritone, distant, from above' },
  'ishtar-nineveh': { f: 220, t: 'triangle', character: 'bright commanding alto, lion-roar edge on attack' },
  'lamassu-gerbang': { f: 73, t: 'sine', character: 'stone-deep rumble, slow, gatekeeper' },
  'apkallu-elang': { f: 165, t: 'square', character: 'sharp raptor screech under a calm sage voice' },
  'prajurit-perisai-asyur': { f: 147, t: 'square', character: 'disciplined soldier tenor' },
  'pemanah-nineveh': { f: 175, t: 'triangle', character: 'focused young archer tenor' }
};

// Arena: arenas.js palette format; pillars on the same rim coordinates as
// arenas.js (lanes x -4.9/0/+4.9, mirrored pairs on two-step plinths sunk
// into floor, never in a lane / before a crystal); only motif changes.
var ARENAS = {
  assyrian: { id: 'assyrian', name: 'Gerbang Nineveh', unlock: 'Menang melawan kubu Asyur',
    sky: { low: [0.34,0.20,0.30], mid: [0.88,0.52,0.30], top: [1.0,0.78,0.50], sunDir: [-0.55,0.24,-0.8], sunCol: [1.0,0.70,0.38] },
    fog: { color: 0x6e4636, near: 44, far: 132 }, hemi: [0xffe2bc, 0x38283c, 1.05],
    sun: [0xffbe78, 3.0, -26, 16, -28], fill: [0x7fa8d8, 0.5],
    stone: { h: 34, s: 24, l: 46 }, marble: '#4a3644', rock: { h: 30, s: 22, l: 33 },
    trim: 0x1f6f8b, trimEmissive: 0x06283a, rune: '255,214,140',
    heart: 0xffd98a, heartEmissive: 0xd99a2e, flame: 0xff8a2e, flameLight: 0xff9a3c,
    clouds: 0xf2d2ae, cloudOpacity: 0.42, ambient: 'embers', pillarH: 1.14, lintel: true,
    pillars: 'glazed turquoise/lapis brick gate-towers with crenellated mural-crown capitals on lamassu-relief plinths (abstract relief, no readable cuneiform), sacred-tree braziers, winged-disc lintel motif between the rear pair only' }
};

// ---- Research sheet. See docs/myth-assyrian.md for full citations. ----
var RESEARCH = {
 'prajurit-perisai-asyur':{form:'Neo-Assyrian heavy infantry shield-bearer/spearman of palace reliefs (Lachish, Nineveh c.700-692 BCE)',head:'bearded human, pointed bronze/iron helmet (characteristic Assyrian form)',body:'human soldier',limbs:'human arms: large shield + spear, dagger at belt',clothing:'belted tunic, scale armour (segmented copper-alloy scales)',weapons:'spear, large shield rounded top/straight bottom, dagger',symbols:'shield-bearer protecting archer (paired tactic in reliefs)',colours:'bronze, iron grey, madder-red tunic, sand',variants:'wicker rectangular shield for regular infantry; crested helmet later',limits:'generic soldier, no captive/torture imagery, no glorifying conquest',mustNotChange:'pointed helmet + big shield + spear + beard'},
 'pemanah-nineveh':{form:'Neo-Assyrian archer firing from behind a shield-bearer (Lachish reliefs, Sennacherib, Nineveh)',head:'bearded human, hair in fillet/bun or pointed helmet',body:'human archer at full draw',limbs:'human arms drawing composite bow, quiver at back',clothing:'short belted tunic, cross-belt for quiver, scale armour variant',weapons:'composite bow, arrows',symbols:'paired shield-bearer at his side (background silhouette)',colours:'bronze, sand, deep red, lapis accent',variants:'auxiliary archers in short tunics vs armoured Assyrian archers',limits:'generic soldier; no siege-victim imagery',mustNotChange:'bow at full draw + quiver + shield-bearer pairing hinted'},
 'apkallu-elang':{form:'Eagle-headed winged apkallu/genius of Neo-Assyrian palace reliefs (Nimrud/Khorsabad); identification with the seven pre-Flood sages is suggested, not certain',head:'eagle/raptor head with hooked beak (NOT human head)',body:'human torso, fringed robe',limbs:'human arms: bucket (banduddu) in left hand, cone/purifier (mullilu) raised in right; two feathered wings',clothing:'long fringed robe, horned cap variant on human-headed type (omit here, eagle head is the marker), rosette bracelet',weapons:'none; purification implements',symbols:'bucket + cone, sacred tree / doorway',colours:'gypsum sand, lapis, gold, feather brown',variants:'human-headed winged and fish-cloaked apkallu are separate types; do not merge',limits:'protective sage, not demon/horror; cone exact nature debated',mustNotChange:'eagle head + human body + wings + bucket left + cone right'},
 'pohon-suci-nimrud':{form:'Stylised sacred tree/palmette of Ashurnasirpal II Northwest Palace, Nimrud (883-859 BCE), flanked by winged genii, winged disc above',head:'none (spell/place)',body:'palmette tree: central pole, tiered palmette fans, no real plant',limbs:'none; two flanking apkallu silhouettes with bucket+cone',clothing:'none',weapons:'none',symbols:'palmette tiers, winged disc above, rosettes',colours:'lapis, turquoise glaze, gold, sand stone',variants:'form varies across Neo-Assyrian art; date-palm reading is one interpretation',limits:'meaning debated (fertility/abundance/prosperity of Assyria per Met); present as symbol, not proven doctrine',mustNotChange:'tiered palmette, symmetrical flanking genii, disc above, no readable cuneiform'},
 'lamassu-gerbang':{form:'Assyrian gate colossus (lamassu/sedu/aladlammu): pairs at palace/city gates, Nimrud, Dur-Sharrukin/Khorsabad, Nineveh; gypsum alabaster, 4m+, up to 30t',head:'bearded HUMAN male head, curled hair/beard, horned tiara/cap (divinity), human ears, calm frontal gaze',body:'bull body (lion variant exists; bull chosen, differs from lion-bodied throne-room pair)',limbs:'FIVE legs by convention: standing from front, striding from side; two large feathered wings raised on back; bull tail with tuft',clothing:'none; carved feather/fur patterning, rosette collar',weapons:'none; presence repels evil (Esarhaddon inscription)',symbols:'gate jamb, brick palace wall, inscription band between legs (abstract wedges only)',colours:'warm gypsum sand, lapis/turquoise accents, gold horn tips',variants:'lion body; five-legged vs later four; Sumerian lamma goddess is different iconography, do not merge',limits:'living Assyrian heritage + destroyed Nineveh/Nimrud heritage (2015): dignified guardian, never monster, no fake readable inscription',mustNotChange:'human bearded head + horned cap + bull body + wings + five legs'},
 'mahkota-tembok-libbali':{form:'Mural crown (city-wall crown with towers) of queen Libbali-sharrat, wife of Ashurbanipal (r.669-631 BCE), Garden Party relief + Assur stele; historical queen, not goddess',head:'none (artefact; crown alone on cushion/stand)',body:'gold crown band shaped as fortified city wall with crenellations and small towers',limbs:'none',clothing:'none; rosette bracelets/jewellery beside it optional',weapons:'none',symbols:'city wall = inviolability of empire / principal queen status; grapevine garden hint',colours:'gold, carnelian, lapis',variants:'no physical mural crown has been excavated; form known from relief/stele only',limits:'historical person artefact; do not depict queen as goddess or pin-up',mustNotChange:'wall-and-towers crown silhouette, gold'},
 'ishtar-nineveh':{form:'Ishtar of Nineveh: distinct Neo-Assyrian aspect (with Ishtar of Arbela treated as separate goddesses in Ashurbanipal inscriptions/treaties), warrior patroness of the king; wife of Ashur in Assyrian theology',head:'goddess, horned cap/helmet (divinity), long dark hair; warrior aspect sometimes bearded in older art (not used, note variant)',body:'female figure in flounced robe, dignified, martial',limbs:'human arms: bow in hand, weapons (maces/axes) rising from shoulders in seal tradition; one foot on lion back',clothing:'flounced layered robe, lapis + carnelian/red (her colours), rosette jewellery',weapons:'bow and arrows, shoulder weapons',symbols:'eight-pointed star (Venus; rosette rises in Neo-Assyrian period), lion attribute animal',colours:'lapis blue, carnelian red, gold',variants:'Ishtar of Arbela (oracle prophetess voice), Uruk Inanna, Babylon gate lions are related but distinct; naked terracotta form NOT used',limits:'dignified war goddess, never sexualised; distinct from generic Mesopotamian Ishtar card by Nineveh lion+rosette+flounced robe',mustNotChange:'lion + eight-pointed star/rosette + bow + flounced robe + horned cap'},
 'ashur':{form:'Ashur (Assur), head of Assyrian pantheon, god of city Assur become imperial god; Neo-Assyrian image = bearded archer figure emerging from winged disc above the king (Nimrud reliefs)',head:'bearded human head emerging from disc centre, horned cap variant',body:'upper torso only inside disc; NO separate full standing body in canonical relief form',limbs:'arms drawing bow (or bow in left, right raised in blessing variant); two great feathered wings from disc; tail feathers/rays below',clothing:'fringed robe on torso',weapons:'bow and arrow',symbols:'winged disc, sacred tree below, royal standard on campaign',colours:'gold disc, lapis, turquoise, sand',variants:'disc without figure; blessing-hand variant',limits:'IDENTIFICATION DEBATED: winged disc also read as Shamash (sun god) by some scholars (British Museum Kurkh stela entry gives both); game follows common Assyrian reading, docs must flag debate; modern Assyrian flag uses this emblem - treat respectfully, no flag copy',mustNotChange:'archer inside winged disc, wings spread, bow drawn, hovering'},
 'cakram-sayap-aether':{form:'INVENTED fusion: Ashur winged disc + Olympus lightning/aether',head:'small bearded archer head in disc',body:'disc with lightning core',limbs:'wings, bow',clothing:'fringed robe',weapons:'bow, lightning',symbols:'winged disc, storm',colours:'gold, lapis, storm violet',variants:'none',limits:'labelled fusion invention; disc-debate note still applies',mustNotChange:'winged disc + lightning'},
 'singa-bintang-nineveh':{form:'INVENTED fusion: Ishtar of Nineveh lion + phoenix fire/star',head:'lion head, star between ears',body:'great lion with feathered wings, ember mane',limbs:'four legs, two wings',clothing:'rosette collar',weapons:'claws, star-fire',symbols:'eight-pointed star, rosette',colours:'gold, carnelian, lapis collar',variants:'none',limits:'labelled fusion invention',mustNotChange:'winged lion + eight-pointed star'}
};

// ---- 2D art specs (flat painted panel, no baked text, anti-slop QC) ----
var ART_SPECS = {
 'prajurit-perisai-asyur':{composition:'three-quarter stance, shield filling left foreground, spear diagonal, palace brick wall behind',palette:'bronze/iron, madder red, sand',pose:'braced, shield planted',mustNot:'no Greek hoplite crest, no Roman scutum curve, correct hand on spear shaft'},
 'pemanah-nineveh':{composition:'profile full draw, shield-bearer shoulder cropped at edge, hills (relief mountain pattern, abstract)',palette:'sand, deep red, bronze',pose:'bow fully drawn, arrow level',mustNot:'bowstring/fingers correct, no extra arrows, quiver straps coherent'},
 'apkallu-elang':{composition:'profile striding toward sacred-tree edge, cone raised to tree, bucket low',palette:'gypsum sand, lapis, feather brown, gold',pose:'ritual purification stride',mustNot:'eagle head not human, bucket left/cone right, wings feathered not bat'},
 'pohon-suci-nimrud':{composition:'strict symmetry, tree centre, two genii flanking, disc above, glazed brick ground',palette:'lapis, turquoise, gold, sand',pose:'iconic frontal',mustNot:'no readable cuneiform, palmette tiers regular, genii mirrored correctly'},
 'lamassu-gerbang':{composition:'oblique gate view showing front standing legs + side stride (five legs readable), gate jamb behind',palette:'warm gypsum, lapis accents',pose:'colossal guardian, head frontal to viewer',mustNot:'exactly five legs, human head not bull head, wings on back not shoulders-as-arms'},
 'mahkota-tembok-libbali':{composition:'still life on dark cushion, garden vine soft behind, single light source',palette:'gold, carnelian, lapis, deep green',pose:'artefact hero shot',mustNot:'towers/crenellations even, no invented inscription, no wearer'},
 'ishtar-nineveh':{composition:'standing with one foot on lion back, bow lowered-ready, star upper corner, Nineveh gate towers distant',palette:'lapis, carnelian, gold',pose:'martial, chin up, robes flounced in tiers',mustNot:'dignified full robe, lion anatomy correct, eight star points exactly'},
 'ashur':{composition:'disc centred high, wings spanning frame, sacred tree + tiny king silhouette below for scale, dusk sky',palette:'gold, lapis, turquoise, dusk violet',pose:'bow drawn downward-forward, hovering',mustNot:'no full body below disc, bowstring correct, wings feathered symmetrical'},
 'cakram-sayap-aether':{composition:'disc banking through storm cloud, lightning from rim',palette:'gold, violet storm',pose:'dynamic bank',mustNot:'labelled fusion, disc form intact'},
 'singa-bintang-nineveh':{composition:'lion leaping over gate towers, star flare at chest, ember mane',palette:'gold, carnelian, night lapis',pose:'mid-leap, wings spread',mustNot:'lion limbs correct count, star eight points'}
};

// ---- 3D model specs ----
var MODEL_SPECS = {
 'prajurit-perisai-asyur':{plan:'humanoid',skin:0xc89870,cloth:0x8a3a2e,hair:0x2e2018,beard:true,helmet:'pointed',weapon:'spear',shield:'tall',aura:0xffd890},
 'pemanah-nineveh':{plan:'humanoid',skin:0xc89870,cloth:0x7a4a34,hair:0x2e2018,beard:true,helmet:'pointed',weapon:'bow',quiver:true,aura:0xffc890},
 'apkallu-elang':{plan:'humanoid',skin:0xc89870,cloth:0x2e5aa8,hair:0x6e5234,head:'eagle',wings:0x8a6a42,bucketCone:true,aura:0xffe0a8},
 'pohon-suci-nimrud':{plan:'spell',kind:'sacred-tree',aura:0x7fd8c8},
 'lamassu-gerbang':{plan:'quadruped',body:0xcbb088,mane:0x8a6a42,head:'human',beard:true,hornedCap:true,wings:0x7fa8c8,legs:5,aura:0xffe0a8},
 'mahkota-tembok-libbali':{plan:'artefact',kind:'mural-crown',aura:0xffd070},
 'ishtar-nineveh':{plan:'humanoid',skin:0xe0b898,cloth:0x2e5aa8,cloak:0xa83a2e,hair:0x1c1610,hornedCap:true,weapon:'bow',star:true,lion:true,flounced:true,aura:0xffe8a0},
 'ashur':{plan:'disc',skin:0xd8a878,cloth:0x8a5a34,hair:0x2e2018,beard:true,wings:0xc9973f,aura:0xffd98a},
 'cakram-sayap-aether':{plan:'disc',skin:0xd8a878,cloth:0x4a3a6e,hair:0x2e2018,beard:true,wings:0xb8a8e8,lightning:true,aura:0xc8b8ff},
 'singa-bintang-nineveh':{plan:'quadruped',body:0xc89850,mane:0xa83a22,head:'lion',wings:0xe0c888,star:true,legs:4,aura:0xffb060}
};
var RARITY_SCALE = { Common: 0.78, Rare: 0.95, Epic: 1.18, Legendary: 1.45 };

function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown Assyrian card ' + id);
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
      CYL = new THREE.CylinderGeometry(1, 1, 1, 16),
      CYLT = new THREE.CylinderGeometry(0.55, 1, 1, 16),
      CONE = new THREE.ConeGeometry(1, 1, 14),
      TOR = new THREE.TorusGeometry(1, 0.12, 10, 40);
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
    var mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, r, 9, false), m);
    mesh.castShadow = true; p.add(mesh); meshes++; return mesh; }
  function lathe(p, profile, m, x, y, z, sx, sy, sz) {
    var geo = new THREE.LatheGeometry(profile.map(function (q) {
      return new THREE.Vector2(q[0], q[1]); }), 26);
    return add(p, geo, m, x, y, z, sx, sy, sz); }
  function grp(p, x, y, z) { var g = new THREE.Group();
    g.position.set(x || 0, y || 0, z || 0); p.add(g); return g; }
  function wing(p, side, color, scale, y) {
    var w = grp(p, side * 0.22, y || 1.35, -0.14), m = mat(color, { rough: 0.8 });
    for (var i = 0; i < 6; i++) { var t = i / 5;
      ell(w, m, side * (0.22 + t * 0.62) * scale, (0.34 - t * t * 0.55) * scale,
        -0.05 - t * 0.08, 0.34 * scale, 0.09 * scale, 0.20 * scale,
        0, side * -0.25, side * (0.65 - t * 0.75)); }
    anim.push(function (t) { w.rotation.z = side * (0.08 + Math.sin(t * 2.4) * 0.14); });
    return w; }
  function star8(p, x, y, z, s, color) {
    var g = grp(p, x, y, z), m = mat(color, { emissive: color, ei: 0.55, metal: 0.4 });
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4;
      ell(g, m, Math.cos(a) * s * 0.55, Math.sin(a) * s * 0.55, 0,
        s * 0.55, s * 0.16, s * 0.10, 0, 0, a); }
    ell(g, m, 0, 0, 0, s * 0.28, s * 0.28, s * 0.14);
    anim.push(function (t) { g.rotation.z = Math.sin(t * 1.4) * 0.12;
      var k = 1 + Math.sin(t * 3) * 0.06; g.scale.set(k, k, 1); });
    return g; }
  function beard(p, x, y, z, color, s) {
    var m = mat(color, { rough: 0.9 });
    ell(p, m, x, y, z, 0.16 * s, 0.26 * s, 0.13 * s);
    for (var i = 0; i < 3; i++)
      ell(p, m, x, y - (0.10 + i * 0.11) * s, z + 0.03 * s,
        (0.15 - i * 0.02) * s, 0.07 * s, 0.12 * s); }
  function hornedCap(p, x, y, z, s) {
    var gold = mat(0xc9973f, { metal: 0.55, rough: 0.35 });
    add(p, CYLT, gold, x, y, z, 0.20 * s, 0.22 * s, 0.20 * s);
    [-1, 1].forEach(function (sd) {
      tube(p, [[x + sd * 0.16 * s, y, z], [x + sd * 0.30 * s, y + 0.10 * s, z],
        [x + sd * 0.28 * s, y + 0.24 * s, z]], 0.035 * s, gold); }); }
  function bow(p, x, y, z, s, color) {
    var m = mat(color || 0x6e4a2a, { rough: 0.6 });
    tube(p, [[x, y + 0.55 * s, z], [x + 0.20 * s, y + 0.28 * s, z],
      [x + 0.24 * s, y, z], [x + 0.20 * s, y - 0.28 * s, z],
      [x, y - 0.55 * s, z]], 0.030 * s, m);
    seg(p, [x, y + 0.55 * s, z], [x, y - 0.55 * s, z], 0.008 * s, 0.008 * s,
      mat(0xe8e0cc));
    seg(p, [x - 0.28 * s, y, z], [x + 0.30 * s, y, z], 0.014 * s, 0.014 * s, m);
    add(p, CONE, mat(0xb8bcc0, { metal: 0.6 }), x + 0.36 * s, y, z,
      0.035 * s, 0.12 * s, 0.035 * s, 0, 0, -Math.PI / 2); }
  function lion(p, x, y, z, s, bodyC, maneC, wingC) {
    var g = grp(p, x, y, z), bm = mat(bodyC), mm = mat(maneC, { rough: 0.9 });
    ell(g, bm, 0, 0.42 * s, 0, 0.34 * s, 0.30 * s, 0.62 * s);
    ell(g, bm, 0, 0.72 * s, 0.62 * s, 0.26 * s, 0.26 * s, 0.28 * s);
    ell(g, mm, 0, 0.74 * s, 0.48 * s, 0.38 * s, 0.40 * s, 0.30 * s);
    ell(g, bm, 0, 0.66 * s, 0.86 * s, 0.16 * s, 0.13 * s, 0.16 * s);
    [-1, 1].forEach(function (sd) {
      ell(g, bm, sd * 0.20 * s, 0.98 * s, 0.55 * s, 0.09 * s, 0.09 * s, 0.06 * s);
      seg(g, [sd * 0.22 * s, 0.38 * s, 0.42 * s], [sd * 0.24 * s, 0.02 * s, 0.46 * s], 0.10 * s, 0.08 * s, bm);
      seg(g, [sd * 0.24 * s, 0.38 * s, -0.42 * s], [sd * 0.26 * s, 0.02 * s, -0.40 * s], 0.11 * s, 0.08 * s, bm); });
    tube(g, [[0, 0.55 * s, -0.60 * s], [0.18 * s, 0.75 * s, -0.85 * s],
      [0.10 * s, 1.0 * s, -0.80 * s]], 0.045 * s, bm);
    ell(g, mm, 0.10 * s, 1.02 * s, -0.80 * s, 0.09 * s, 0.11 * s, 0.09 * s);
    if (wingC) { wing(g, -1, wingC, 1.15 * s, 0.78 * s); wing(g, 1, wingC, 1.15 * s, 0.78 * s); }
    return g; }

  var scale = RARITY_SCALE[card.rarity] || 1;
  var body = grp(root, 0, 0, 0);
  // base plinth (sunk, contact shadow catcher handled by engine)
  add(root, CYL, mat(0x8a7358, { rough: 0.9 }), 0, 0.04, 0, 0.85, 0.08, 0.85);
  add(root, TOR, mat(spec.aura, { emissive: spec.aura, ei: 0.35 }),
    0, 0.09, 0, 0.80, 0.80, 0.80, Math.PI / 2, 0, 0);

  if (spec.plan === 'humanoid') {
    var skin = mat(spec.skin), cloth = mat(spec.cloth, { rough: 0.8 });
    if (spec.flounced) { // tiered flounced robe (Ishtar)
      for (var fi = 0; fi < 4; fi++)
        lathe(body, [[0.01, 0], [0.42 - fi * 0.055, 0.02], [0.30 - fi * 0.045, 0.30]],
          fi % 2 ? mat(spec.cloak) : cloth, 0, 0.08 + fi * 0.27, 0, 1, 1, 1);
    } else {
      lathe(body, [[0.01, 0], [0.40, 0.02], [0.27, 0.55], [0.30, 0.95]], cloth, 0, 0.08, 0, 1, 1, 1);
      add(body, TOR, mat(0xc9973f, { metal: 0.5 }), 0, 0.98, 0, 0.30, 0.30, 0.30, Math.PI / 2, 0, 0);
    }
    ell(body, cloth, 0, 1.28, 0, 0.34, 0.34, 0.26); // torso
    // arms
    var armL = grp(body, -0.34, 1.42, 0), armR = grp(body, 0.34, 1.42, 0);
    seg(armL, [0, 0, 0], [-0.22, -0.42, 0.16], 0.10, 0.08, skin);
    seg(armR, [0, 0, 0], [0.22, -0.42, 0.16], 0.10, 0.08, skin);
    ell(armL, skin, -0.24, -0.46, 0.18, 0.09, 0.09, 0.09);
    ell(armR, skin, 0.24, -0.46, 0.18, 0.09, 0.09, 0.09);
    parts.armL = armL; parts.armR = armR;
    // head
    var head = grp(body, 0, 1.78, 0); parts.head = head;
    if (spec.head === 'eagle') {
      ell(head, mat(0xe8e2d4), 0, 0, 0, 0.20, 0.22, 0.24);
      add(head, CONE, mat(0xd8a03c), 0, -0.04, 0.34, 0.11, 0.34, 0.11, Math.PI / 2.25, 0, 0);
      [-1, 1].forEach(function (sd) {
        ell(head, mat(0x1c1610), sd * 0.13, 0.06, 0.16, 0.035, 0.035, 0.035);
        ell(head, mat(spec.wings), sd * 0.16, -0.10, -0.08, 0.10, 0.20, 0.16); });
    } else {
      ell(head, skin, 0, 0, 0, 0.21, 0.24, 0.22);
      ell(head, mat(spec.hair), 0, 0.10, -0.07, 0.23, 0.20, 0.20);
      if (spec.beard) beard(head, 0, -0.22, 0.14, spec.hair, 1);
      if (!spec.beard) // long hair fall (Ishtar)
        ell(head, mat(spec.hair), 0, -0.34, -0.16, 0.24, 0.44, 0.14);
    }
    if (spec.helmet === 'pointed') {
      var bronze = mat(0xa87a3c, { metal: 0.6, rough: 0.4 });
      add(head, CONE, bronze, 0, 0.34, 0, 0.24, 0.52, 0.24);
      add(head, CYL, bronze, 0, 0.10, 0, 0.25, 0.10, 0.25);
    }
    if (spec.hornedCap) hornedCap(head, 0, 0.26, 0, 1);
    if (spec.wings) { wing(body, -1, spec.wings, 1.25, 1.45); wing(body, 1, spec.wings, 1.25, 1.45); }
    if (spec.bucketCone) {
      lathe(body, [[0.02, 0], [0.15, 0.02], [0.11, 0.26]], mat(0xa87a3c, { metal: 0.55 }),
        -0.62, 0.66, 0.20, 1, 1, 1); // banduddu, left
      add(body, CONE, mat(0x7a5a34, { rough: 0.9 }), 0.62, 1.22, 0.20,
        0.11, 0.30, 0.11, Math.PI, 0, 0); // mullilu raised, right
      anim.push(function (t) { armR.rotation.z = -0.5 + Math.sin(t * 2) * 0.10; });
    }
    if (spec.shield === 'tall') {
      var sh = grp(body, -0.58, 0.85, 0.30);
      ell(sh, mat(0xa87a3c, { metal: 0.55, rough: 0.45 }), 0, 0, 0, 0.42, 0.78, 0.10);
      ell(sh, mat(0x8a3a2e), 0, 0, 0.07, 0.34, 0.68, 0.06);
      ell(sh, mat(0xc9973f, { metal: 0.6 }), 0, 0.1, 0.13, 0.12, 0.12, 0.07);
      parts.shield = sh;
    }
    if (spec.weapon === 'spear') {
      seg(body, [0.58, 0.25, 0.18], [0.58, 2.15, 0.18], 0.035, 0.035, mat(0x6e4a2a));
      add(body, CONE, mat(0xb8bcc0, { metal: 0.65 }), 0.58, 2.30, 0.18, 0.07, 0.30, 0.07);
    }
    if (spec.weapon === 'bow') bow(body, 0.62, 1.30, 0.22, 1.15);
    if (spec.quiver) {
      add(body, CYLT, mat(0x7a4a34), -0.30, 1.35, -0.30, 0.13, 0.55, 0.13, 0.3, 0, 0.35);
      for (var qi = 0; qi < 3; qi++)
        seg(body, [-0.36 + qi * 0.07, 1.60, -0.36], [-0.40 + qi * 0.07, 1.95, -0.40],
          0.014, 0.014, mat(0x6e4a2a));
    }
    if (spec.star) star8(body, -0.85, 2.25, 0.1, 0.42, 0xffd98a);
    if (spec.lion) { parts.lion = lion(body, 0.55, 0.08, 0.55, 0.85, 0xc89850, 0x8a5a34);
      anim.push(function (t) { parts.lion.rotation.y = Math.sin(t * 0.9) * 0.08; }); }
    if (id === 'ishtar-nineveh') // weapons rising from shoulders (seal tradition)
      [-1, 1].forEach(function (sd) {
        seg(body, [sd * 0.20, 1.55, -0.18], [sd * 0.42, 2.05, -0.24], 0.03, 0.03, mat(0x6e4a2a));
        ell(body, mat(0xa87a3c, { metal: 0.55 }), sd * 0.44, 2.12, -0.24, 0.10, 0.13, 0.10); });
    anim.push(function (t) { body.position.y = Math.sin(t * 1.8) * 0.03;
      head.rotation.y = Math.sin(t * 0.7) * 0.14; });
  }

  if (spec.plan === 'quadruped') {
    var bm = mat(spec.body, { rough: 0.85 }), mm = mat(spec.mane, { rough: 0.9 });
    if (spec.head === 'lion') {
      parts.lion = lion(body, 0, 0.10, 0, 1.55, spec.body, spec.mane, spec.wings);
      if (spec.star) star8(body, 0, 2.05, 0.55, 0.5, 0xffd98a);
      anim.push(function (t) { body.position.y = Math.abs(Math.sin(t * 2.2)) * 0.06; });
    } else { // Lamassu colossus: bull body, human head, FIVE legs
      ell(body, bm, 0, 1.05, -0.10, 0.52, 0.55, 0.95);
      ell(body, bm, 0, 1.18, 0.72, 0.46, 0.50, 0.42); // chest
      // five legs: front pair standing (frontal reading) + striding side
      // legs + fifth leg completing both readings, per convention
      var legPos = [[-0.30, 0.68], [0.30, 0.68], [-0.32, -0.72], [0.32, -0.72], [0.34, 0.05]];
      legPos.forEach(function (lp, i) {
        var stride = (i === 4) ? 0.22 : (i % 2 ? 0.06 : -0.04);
        seg(body, [lp[0], 0.85, lp[1]], [lp[0], 0.10, lp[1] + stride], 0.16, 0.12, bm);
        ell(body, mat(0x6e5638), lp[0], 0.09, lp[1] + stride + 0.05, 0.13, 0.08, 0.17); });
      parts.legCount = 5;
      tube(body, [[0, 1.35, -1.0], [0.16, 0.95, -1.25], [0.10, 0.55, -1.15]], 0.06, bm);
      ell(body, mm, 0.10, 0.48, -1.15, 0.10, 0.16, 0.10);
      // human head, frontal, curled beard, horned cap
      var lh = grp(body, 0, 1.95, 0.85); parts.head = lh;
      ell(lh, mat(0xd8b498), 0, 0, 0, 0.30, 0.34, 0.30);
      ell(lh, mm, 0, 0.16, -0.10, 0.33, 0.26, 0.28);
      beard(lh, 0, -0.34, 0.20, spec.mane, 1.45);
      [-1, 1].forEach(function (sd) {
        ell(lh, mat(0xd8b498), sd * 0.31, 0.02, 0, 0.07, 0.11, 0.05);
        ell(lh, mat(0x1c1610), sd * 0.12, 0.05, 0.27, 0.04, 0.04, 0.03); });
      if (spec.hornedCap) hornedCap(lh, 0, 0.38, 0, 1.45);
      add(body, TOR, mat(0x1f6f8b, { metal: 0.3 }), 0, 1.55, 0.72, 0.42, 0.42, 0.42, 0.5, 0, 0);
      wing(body, -1, spec.wings, 1.7, 1.55); wing(body, 1, spec.wings, 1.7, 1.55);
      anim.push(function (t) { lh.rotation.y = Math.sin(t * 0.5) * 0.07;
        body.position.y = Math.sin(t * 1.1) * 0.015; }); // stone-slow breath
    }
  }

  if (spec.plan === 'disc') { // Ashur: archer emerging from winged disc
    var hover = grp(body, 0, 1.55, 0); parts.hover = hover;
    var gold = mat(0xc9973f, { metal: 0.6, rough: 0.32, emissive: 0x664a10, ei: 0.35 });
    add(hover, TOR, gold, 0, 0, 0, 0.62, 0.62, 0.62);
    ell(hover, mat(0x1f6f8b, { emissive: 0x0a3448, ei: 0.5 }), 0, 0, -0.06, 0.56, 0.56, 0.10);
    wing(hover, -1, spec.wings, 1.9, 0.18); wing(hover, 1, spec.wings, 1.9, 0.18);
    // tail feathers / rays below disc
    for (var ri = -2; ri <= 2; ri++)
      ell(hover, mat(spec.wings), ri * 0.16, -0.78 - Math.abs(ri) * -0.05, -0.08,
        0.09, 0.34, 0.05, 0, 0, ri * 0.16);
    // archer torso emerging from centre (no separate full body)
    var skin2 = mat(spec.skin), cloth2 = mat(spec.cloth);
    ell(hover, cloth2, 0, 0.05, 0.10, 0.30, 0.36, 0.22);
    var ah = grp(hover, 0, 0.58, 0.12); parts.head = ah;
    ell(ah, skin2, 0, 0, 0, 0.20, 0.23, 0.21);
    ell(ah, mat(spec.hair), 0, 0.10, -0.06, 0.22, 0.19, 0.19);
    beard(ah, 0, -0.20, 0.13, spec.hair, 1);
    hornedCap(ah, 0, 0.24, 0, 0.95);
    seg(hover, [-0.28, 0.22, 0.14], [-0.58, 0.30, 0.30], 0.09, 0.07, skin2);
    seg(hover, [0.28, 0.22, 0.14], [0.10, 0.34, 0.34], 0.09, 0.07, skin2);
    bow(hover, -0.66, 0.32, 0.34, 1.05);
    if (spec.lightning) {
      var lm = mat(0xc8b8ff, { emissive: 0x8a6eff, ei: 0.9 });
      tube(hover, [[0.5, 0.7, 0.2], [0.34, 0.25, 0.26], [0.55, 0.18, 0.26],
        [0.36, -0.35, 0.2]], 0.035, lm);
      star8(hover, 0, 0.95, 0.1, 0.30, 0xc8b8ff);
    }
    anim.push(function (t) { hover.position.y = 1.55 + Math.sin(t * 1.6) * 0.09;
      hover.rotation.z = Math.sin(t * 0.9) * 0.04; });
  }

  if (spec.plan === 'spell') { // sacred tree manifestation
    var trunk = mat(0x6e4a2a, { rough: 0.9 });
    seg(body, [0, 0.1, 0], [0, 1.15, 0], 0.13, 0.09, trunk);
    var lapis = mat(0x2e5aa8, { rough: 0.5 }), turq = mat(0x1f8b8b, { rough: 0.5 }),
        goldm = mat(0xc9973f, { metal: 0.55 });
    for (var ti = 0; ti < 4; ti++) { // tiered palmette fans
      var ty = 0.85 + ti * 0.38, tw = 0.78 - ti * 0.13;
      [-1, 1].forEach(function (sd) {
        ell(body, ti % 2 ? turq : lapis, sd * tw * 0.55, ty, 0,
          tw * 0.55, 0.17, 0.10, 0, 0, sd * 0.55);
        ell(body, goldm, sd * tw * 0.95, ty + 0.16, 0, 0.09, 0.09, 0.07); });
      ell(body, ti % 2 ? lapis : turq, 0, ty + 0.14, 0, 0.20, 0.26, 0.10); }
    star8(body, 0, 2.62, 0, 0.34, 0xffd98a); // disc/star above (abstract)
    // flanking genii silhouettes with bucket+cone (small, symmetrical)
    [-1, 1].forEach(function (sd) {
      var g2 = grp(body, sd * 0.95, 0.1, 0);
      lathe(g2, [[0.01, 0], [0.30, 0.02], [0.20, 0.85]], mat(0xcbb088), 0, 0, 0, 1, 1, 1);
      ell(g2, mat(0xd8b498), 0, 1.12, 0, 0.16, 0.18, 0.17);
      beard(g2, 0, 0.94, 0.10, 0x4a3422, 0.8);
      wing(g2, sd, 0x7fa8c8, 0.85, 0.95);
      add(g2, CONE, mat(0x7a5a34), -sd * 0.38, 1.02, 0.12, 0.08, 0.22, 0.08, Math.PI, 0, 0);
      lathe(g2, [[0.02, 0], [0.12, 0.02], [0.09, 0.20]], goldm, sd * 0.38, 0.55, 0.12, 1, 1, 1); });
    anim.push(function (t) { body.rotation.y = Math.sin(t * 0.6) * 0.10; });
  }

  if (spec.plan === 'artefact') { // mural crown still life
    lathe(body, [[0.01, 0], [0.62, 0.02], [0.55, 0.22]], mat(0x4a2432, { rough: 0.95 }),
      0, 0.08, 0, 1, 1, 1); // cushion
    var crown = grp(body, 0, 0.62, 0); parts.crown = crown;
    var gold2 = mat(0xd8a83c, { metal: 0.7, rough: 0.28 });
    add(crown, CYL, gold2, 0, 0, 0, 0.46, 0.30, 0.46);
    for (var ci = 0; ci < 10; ci++) { var ca = ci / 10 * Math.PI * 2;
      var cx = Math.cos(ca) * 0.46, cz = Math.sin(ca) * 0.46;
      add(crown, CYL, gold2, cx, 0.28, cz, 0.085, 0.30, 0.085); // wall towers
      ell(crown, mat(ci % 2 ? 0xa83a2e : 0x2e5aa8, { metal: 0.3 }),
        Math.cos(ca) * 0.47, -0.02, Math.sin(ca) * 0.47, 0.055, 0.07, 0.04); }
    add(crown, TOR, gold2, 0, -0.17, 0, 0.46, 0.46, 0.46, Math.PI / 2, 0, 0);
    star8(body, 0, 1.55, 0, 0.30, 0xffd98a);
    anim.push(function (t) { crown.rotation.y = t * 0.45;
      crown.position.y = 0.62 + Math.sin(t * 1.8) * 0.045; });
  }

  root.scale.set(scale, scale, scale);
  root.userData = {
    idle: function (t) { anim.forEach(function (f) { f(t); }); },
    parts: parts,
    meta: { id: id, plan: spec.plan, meshes: meshes, scale: scale,
      research: RESEARCH[id].mustNotChange }
  };
  return root;
}

function valueOf(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function budgetOf(c) { return c.cost * 2.1 + 0.6; }
function ratioOf(c) { return valueOf(c) / budgetOf(c); }
function emergenceFor(card) {
  return { scale: RARITY_SCALE[card.rarity] || 1,
    tier: card.rarity === 'Legendary' || card.type === 'Fusion' ? 'cinematic'
      : card.rarity === 'Epic' ? 'dramatic'
      : card.rarity === 'Rare' ? 'clear' : 'simple',
    legendaryArrival: !!card.legendaryArrival };
}
function validateExpansion() {
  var errs = [], seen = {};
  CARDS.forEach(function (c) {
    if (seen[c.id]) errs.push('duplicate id ' + c.id); seen[c.id] = 1;
    var r = ratioOf(c);
    if (r < 0.90 || r > 1.10) errs.push(c.id + ' ratio ' + r.toFixed(3));
    if (!RESEARCH[c.id]) errs.push(c.id + ' missing RESEARCH');
    if (!ART_SPECS[c.id]) errs.push(c.id + ' missing ART_SPECS');
    if (!MODEL_SPECS[c.id]) errs.push(c.id + ' missing MODEL_SPECS');
    c.keywords.forEach(function (k) {
      if (KEYWORDS.indexOf(k) < 0) errs.push(c.id + ' bad keyword ' + k); });
  });
  var fam = CARDS.filter(function (c) { return c.faction === 'Assyrian'; });
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (r) {
    var n = fam.filter(function (c) { return c.rarity === r; }).length;
    if (n !== 2) errs.push('Assyrian ' + r + ' count ' + n + ' != 2'); });
  if (!fam.some(function (c) { return c.type === 'Spell'; })) errs.push('no Spell');
  if (!fam.some(function (c) { return c.type === 'Artefact'; })) errs.push('no Artefact');
  return errs;
}

return { FACTIONS: FACTIONS, RARITIES: RARITIES, TYPES: TYPES,
  KEYWORDS: KEYWORDS, CARDS: CARDS, byId: byId, FUSIONS: FUSIONS,
  HERO_POWERS: HERO_POWERS, VOICES: VOICES, ARENAS: ARENAS,
  RESEARCH: RESEARCH, ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
  RARITY_SCALE: RARITY_SCALE, buildModel: buildModel,
  valueOf: valueOf, budgetOf: budgetOf, ratioOf: ratioOf,
  emergenceFor: emergenceFor, validateExpansion: validateExpansion };
});
