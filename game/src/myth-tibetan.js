// Aether Duel — expansion: Tibetan (Himalayan plateau traditions).
// 8 faction cards (Common 2 / Rare 2 / Epic 2 / Legendary 2, incl. 1 Spell
// + 1 Artefact) + 2 cross-mythology Fusion cards. Same schema as cards.js /
// myth-celtic-meso-slavic-poly.js; coordinator wires this module in.
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio inside 0.90-1.10 (validateExpansion() recomputes).
//
// RESEARCH RULE (Gun): canonical form researched before art/model.
// RESEARCH[id] records form/head/body/limbs/clothing/weapons/symbols/
// colours/variants/limits/mustNotChange. Full citations in
// docs/myth-tibetan.md. Fusion cards are invented, labelled as such.
//
// LIVING-RELIGION CARE: Tibetan Buddhism and Yungdrung Bon are living
// religions. No Buddha, Tönpa Shenrab, Padmasambhava, Dalai Lama or living
// teacher is a playable/killable card. No mantra, Tibetan script, yungdrung
// symbol, prayer wheel, dorje or phurba as loot/weapon. Prayer-flag cloth
// is plain coloured bands with NO sacred inscription. Pehar is a revered
// protector: dignified form, no severed-head necklace, no corpse, no
// oracle-possession/trance depiction. Gesar religious-emanation claims are
// noted as tradition, not asserted as game fact.
//
// Models: buildModel(id, THREE) -> THREE.Group, base y=0, faces +Z,
// userData {idle(t), parts, meta}. No BoxGeometry; shaped forms only.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_TIBETAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = ['Tibetan'];
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses engine keys; lungtaBless / artTurquoise are NEW keys flagged for
// engine implementation (fallbacks: laneAura / artAegis) — see docs.
var RAW = [
  ['singa-salju','Singa Salju','Gangs Seng Ge, Penjaga Puncak','Tibetan','Common','Unit',2,2,3,0.6,
    'Perisai puncak: -1 damage pertama','shield',['shield'],'snow-lion',0.42,
    'Putih salju, surai turkuois. Ia tidak takut ketinggian.'],
  ['penunggang-kham','Penunggang Kham','Pengembala Dataran Tinggi','Tibetan','Common','Unit',2,2,2,1.2,
    'Arus dataran: pindah jalur sekali','moveOnce',['move'],'khampa-rider',0.38,
    'Jalan di dataran tinggi dibaca dari angin dan jejak kuda.'],
  ['khyung','Khyung','Burung Langit Bertanduk','Tibetan','Rare','Unit',4,4,3,2.2,
    'Terbang: lewati unit darat, lacak yang terlemah','flying',['flying','hunt'],'khyung-bird',0.36,
    'Sayapnya terbuka penuh sejak ia menetas. Langit memang rumahnya.'],
  ['lungta-kuda-angin','Lungta, Kuda Angin','Bendera Doa di Celah Gunung','Tibetan','Rare','Spell',3,0,0,6.5,
    'Unit segaris +1 ATK 1 ronde, tarik 1 kartu','lungtaBless',['buff','draw'],'spell-lungta',0.44,
    'Angin membawa doa ke segala arah, tanpa memilih siapa.'],
  ['migoi','Migoi','Manusia Liar Himalaya','Tibetan','Epic','Unit',5,4,6,2.2,
    'Amuk liar: +1 ATK saat terluka','enrage',['enrage','buff'],'migoi-wild',0.38,
    'Jejaknya besar di salju. Pemiliknya lebih suka tidak ditemui.'],
  ['turkuois-penjaga','Turkuois Penjaga','Batu Langit Warisan Keluarga','Tibetan','Epic','Artefact',4,0,0,8.5,
    'Unitmu -1 damage diterima','artTurquoise',['shield','buff'],'artefact-turquoise',0.50,
    'Batu langit ini diwariskan, bukan dibeli untuk gaya.'],
  ['gesar-ling','Raja Gesar dari Ling','Pahlawan Epik Dataran Tinggi','Tibetan','Legendary','Unit',8,6,7,5.2,
    'Serangan raja: serang 2 target','multi2',['multi-attack','crystal-damage'],'gesar-rider',0.34,
    'Epiknya dinyanyikan berabad-abad, dan belum selesai.'],
  ['pehar-gyalpo','Pehar Gyalpo','Raja Pelindung di atas Singa Salju','Tibetan','Legendary','Unit',7,5,6,5.5,
    'Penjaga sumpah: bekukan satu jalur musuh','freezeLane',['freeze','shield'],'pehar-rider',0.34,
    'Kekuatan liar yang bersumpah menjaga, bukan merusak.'],
  // Fusion (invented cross-mythology combinations, labelled as such)
  ['singa-salju-aether','Singa Salju Aether','Fusion Tibet × Olympus','Fusion','Epic','Fusion',6,5,6,3.2,
    'Terbang + perisai: -1 damage pertama','shield',['shield','flying'],'snow-lion-winged',0.40,
    'Surai turkuois, sayap badai. Puncak kini bisa terbang.'],
  ['khyung-badai','Khyung Badai','Fusion Tibet × Olympus','Fusion','Legendary','Fusion',7,5,6,5.5,
    'Badai langit: bekukan satu jalur','freezeLane',['freeze','flying'],'khyung-storm',0.38,
    'Tanduknya menyimpan petir dari dua langit.']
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
  { id: 'singa-salju-aether', home: 'Tibetan', recipe: ['singa-salju', 'pegasus'], minCombinedCost: 4, energyCost: 1 },
  { id: 'khyung-badai', home: 'Tibetan', recipe: ['khyung', 'griffin-badai'], minCombinedCost: 6, energyCost: 1 }
].map(function (f) { f.card = byId[f.id]; return f; });

// Hero power (cost 2, benchmarked vs Zeus 3 dmg / Poseidon wave+heal /
// Hades token: comparable swing, no strictly-better effect).
var HERO_POWERS = {
  Tibetan: { name: 'Angin Lungta', cost: 2, god: 'Gesar', color: '#2a9d8f',
    desc: 'Unitmu +1 ATK selama 1 ronde dan sembuhkan kristalmu terlemah 1. Tanpa unit: tarik 1 kartu.' }
};

// Voice: synthetic tones only. Do NOT imitate sacred chanting, mantra
// recitation or oracle trance speech.
var VOICES = {
  Tibetan: { f: 130, t: 'triangle', character: 'high-plateau wind, calm and unhurried' },
  'gesar-ling': { f: 117, t: 'triangle', character: 'heroic epic-singer baritone' },
  'pehar-gyalpo': { f: 82, t: 'sine', character: 'deep resonant protector, dignified, never mocking' },
  khyung: { f: 880, t: 'sawtooth', character: 'piercing sky-bird cry, brief' },
  'singa-salju': { f: 196, t: 'triangle', character: 'bright joyful roar, short' },
  migoi: { f: 73, t: 'sine', character: 'low mountain rumble' },
  'penunggang-kham': { f: 147, t: 'triangle', character: 'open-air rider call' }
};

// Arena in arenas.js palette format; same lane/pillar footprint rules as
// arenas.js (lanes x -4.9/0/+4.9, mirrored pillar pairs + brazier pair on
// two-step plinths, never in a lane or before a crystal).
var ARENAS = {
  tibetan: { id: 'tibetan', name: 'Celah Gunung Berbendera', unlock: 'Menang melawan kubu Tibet',
    sky: { low: [0.22,0.34,0.52], mid: [0.55,0.72,0.88], top: [0.98,0.90,0.74], sunDir: [-0.5,0.42,-0.8], sunCol: [1.0,0.92,0.76] },
    fog: { color: 0x8aa8c4, near: 44, far: 132 }, hemi: [0xeaf2ff, 0x2c3a4a, 1.05],
    sun: [0xfff0d0, 2.9, -22, 26, -26], fill: [0x9fd4d8, 0.55],
    stone: { h: 210, s: 10, l: 42 }, marble: '#3e4e5e', rock: { h: 205, s: 12, l: 30 },
    trim: 0x2a9d8f, trimEmissive: 0x083a34, rune: '170,240,230',
    heart: 0x6fe8d8, heartEmissive: 0x1fa89a, flame: 0xff9a3c, flameLight: 0xffa85e,
    clouds: 0xffffff, cloudOpacity: 0.55, ambient: 'wisps', pillarH: 1.08,
    pillars: 'plain stone pillars with snow caps and plain five-colour cloth bands (blue/white/red/green/yellow, NO script, NO sacred symbol), juniper-green braziers, snow-peak backdrop' }
};

// ---- Research sheet. Sources cited fully in docs/myth-tibetan.md.
var RESEARCH = {
 'singa-salju':{form:'Snow lion (gangs seng ge), celestial animal, one of Four Dignities, fearlessness/joy, national emblem',head:'lion head, turquoise/green curling mane, pink-red nose/mouth in traditional art',body:'white lion body, turquoise curls/tufts on legs and tail, playful/leaping pose',limbs:'four lion legs',clothing:'none',weapons:'none; roar is the teaching metaphor, not a weapon',symbols:'flaming jewel sometimes between pair; single lion here, no flag copy',colours:'snow white, turquoise-green mane',variants:'pair supporting throne/jewel; mount of protectors (see Pehar)',limits:'revered/national symbol: joyful dignified, never a pet, mascot or joke; do not copy the Tibetan flag composition',mustNotChange:'white body + turquoise mane/tail tufts, lion (no wings in base card)'},
 'penunggang-kham':{form:'Generic Khampa rider of Kham, eastern Tibet (invented individual, no named person)',head:'human, long black hair with red/black tassel braid wound round head',body:'rider on small sturdy plateau horse',limbs:'human arms, one sleeve loose in warm weather variant',clothing:'wool chuba robe with wide sash/belt, boots',weapons:'none drawn; belt knife is everyday tool/ornament in sources, keep sheathed or omit',symbols:'turquoise/coral/silver jewellery, decorated saddle',colours:'dark maroon/brown chuba, red tassels, turquoise',variants:'regional dress varies Amdo/Kham/U-Tsang; festival finery heavier',limits:'living people: dignified generic, no bandit/wild-man stereotype, no caricature features',mustNotChange:'chuba + sash + braided hair tassel + horse'},
 khyung:{form:'Khyung, horned sky bird; Bon sky bird merged with Indian garuda in Tibet',head:'bird head, hooked beak, two horns with jewel between them',body:'great bird body, broad wings',limbs:'wings, taloned feet; serpent in beak/hands in some art (omit prey gore)',clothing:'none',weapons:'talons/beak',symbols:'jewel between horns, sky/fire association, Four Dignities corner',colours:'golden-brown, deep red, turquoise jewel',variants:'humanoid garuda form in Indian/Hindu tradition is different; Tibetan khyung is horned bird',limits:'sacred in Bon and Buddhism: dignified, no ritual scene, no thokcha/amulet copy as loot',mustNotChange:'horns + jewel + hooked beak + great wings, bird body not human body'},
 'lungta-kuda-angin':{form:'Lungta (rlung rta) wind horse: galloping horse bearing flaming jewels, centre of prayer flags (rlung dar), good fortune/life-force',head:'horse head, flowing mane',body:'galloping horse, caparisoned, WITHOUT wings in traditional flag form',limbs:'four galloping legs',clothing:'decorated saddle cloth',weapons:'none',symbols:'flaming jewel cluster on back (abstract jewel, not Three Jewels depiction), five-colour flag cloth around',colours:'white horse, blue/white/red/green/yellow flags',variants:'klung rta spelling debate; Four Dignities at flag corners',limits:'flags carry sacred inscriptions in real life: game art uses PLAIN cloth, no mantra, no Tibetan script, no gibberish text; never trample/discard flags',mustNotChange:'wingless galloping horse + jewel + plain five-colour cloth'},
 migoi:{form:'Migoi (mi rgod, wild man), Himalayan folklore being; yeti complex, not a proven animal',head:'ape-like/humanlike head, hair-covered, calm face',body:'large bipedal hairy body, long arms',limbs:'long arms, bipedal legs',clothing:'none',weapons:'none',symbols:'snowy forest slope, large footprints',colours:'reddish-brown to dark brown/grey fur (white yeti is Western picture-book invention)',variants:'Nyalmo/Chuti/Rang Shim Bombo size/colour variants in lore; Bhutanese migoi differs',limits:'folklore of living Himalayan communities: elusive and dignified, no horror monster, no fangs/gore, do not claim real species',mustNotChange:'bipedal, long arms, brown/grey fur, mountain setting'},
 'turkuois-penjaga':{form:'Invented game artefact from turquoise (yu) heirloom jewellery tradition; not a ritual implement',head:'none (artefact)',body:'polished turquoise stone in plain silver setting on woven cord, coral/amber beads beside',limbs:'none',clothing:'none',weapons:'none',symbols:'turquoise as sky/protection stone in jewellery',colours:'turquoise, silver, coral red, amber',variants:'gau amulet boxes exist and may hold sacred contents: do NOT depict gau or its contents',limits:'labelled invented; no mantra, no sacred contents, no prayer wheel/dorje/phurba substitution',mustNotChange:'single turquoise stone, plain silver, cord, still-life presentation'},
 'gesar-ling':{form:'King Gesar of Ling, hero of the vast Tibetan epic, still sung orally; Norbu Dradul mounted dralha-warrior form',head:'human king, moustache and goatee, gold battle helmet with flags/streamers and victory banner',body:'armoured rider at gallop',limbs:'right hand raised with bamboo riding whip, left holds reins + upright flag spear',clothing:'decorated body armour, silk garments, sword/bow/quiver at belt',weapons:'flag spear, bow and quiver, sword at belt',symbols:'helmet flags, decorated horse trappings',colours:'gold helmet/armour, light brown horse with blue mane/tail (Himalayan Art form)',variants:'Dorje Tsegyal seated king form (white hat, jewel + bow); white/blue horse in other paintings; religious tradition regards Gesar as emanation — note as tradition only',limits:'culture hero and religious figure: heroic dignified, no parody, no modern political flag/propaganda composition',mustNotChange:'mounted, flag helmet, whip raised, spear + reins, bow at belt, galloping horse'},
 'pehar-gyalpo':{form:'Pehar Gyalpo, chief gyalpo protector (dharmapala), guardian of Samye, later Nechung; Five Kings, Activity aspect is the usual main form',head:'THREE faces, fierce protector expression, round broad-brimmed hat (tipshu)',body:'kingly robed figure riding snow lion',limbs:'SIX arms: right hook/arrow/sword, left knife/bow/staff (stylised, no gore)',clothing:'coloured silks, white shawl, boots; OMIT severed-head necklace and animal-skin skirt gore details',weapons:'hook, arrow, sword, knife, bow, staff as protector implements',symbols:'snow lion mount with green/turquoise mane, flame halo (wisdom flames, abstract)',colours:'white main form in several sources (navy-blue Activity variant also recorded — do not mix), white lion',variants:'other four kings differ in colour/mount (elephant, lioness, horse, mule); Dorje Drakden is the Nechung oracle emanation, not this card',limits:'LIVING reverence: no demon/devil framing, no corpse under lion, no oracle possession/trance, no ritual scene, no mockery; protector not villain',mustNotChange:'three faces + six arms + broad hat + snow lion mount'},
 'singa-salju-aether':{form:'INVENTED fusion: snow lion + Olympus winged horse/griffin',head:'snow lion head, turquoise mane',body:'white lion body with feathered wings',limbs:'four legs, two wings',clothing:'none',weapons:'none',symbols:'aether sparks, snow peak',colours:'white, turquoise, pale gold wings',variants:'none',limits:'labelled fusion invention; base snow lion has no wings',mustNotChange:'white lion, turquoise mane, wings clearly fusion-added'},
 'khyung-badai':{form:'INVENTED fusion: khyung + storm griffin',head:'horned khyung head, jewel between horns, hooked beak',body:'great storm bird, lightning-edged wings',limbs:'wings, talons',clothing:'none',weapons:'talons, storm',symbols:'lightning, jewel',colours:'golden-brown, storm grey, turquoise jewel',variants:'none',limits:'labelled fusion invention; keep khyung dignified',mustNotChange:'horns + jewel + beak + storm wings'}
};

var MODEL_SPECS = {
 'singa-salju':{plan:'lion',body:0xf2f4f2,mane:0x2a9d8f,aura:0xa8e8dc},
 'penunggang-kham':{plan:'rider',skin:0xc89870,cloth:0x6e2e2a,hair:0x1c1610,horse:0x6e4a30,mane:0x2c2018,aura:0xffd8a8},
 khyung:{plan:'bird',body:0x9a6a34,accent:0xb84a2e,horns:true,jewel:0x2a9d8f,aura:0xffc860},
 'lungta-kuda-angin':{plan:'spell',kind:'lungta',aura:0xa8e0ff},
 migoi:{plan:'migoi',body:0x6e4a34,face:0xc8a888,aura:0xd8e4ee},
 'turkuois-penjaga':{plan:'artefact',kind:'turquoise',aura:0x6fe8d8},
 'gesar-ling':{plan:'rider',skin:0xd8a878,cloth:0xc9973f,hair:0x241a12,horse:0xa87848,mane:0x2e5aa8,helmet:true,weapon:'spear',whip:true,aura:0xffd070},
 'pehar-gyalpo':{plan:'pehar',skin:0xf0e8dc,cloth:0xe8e0d0,hair:0x2c2018,body:0xf2f4f2,mane:0x2a9d8f,aura:0xffa050},
 'singa-salju-aether':{plan:'lion',body:0xf2f4f2,mane:0x2a9d8f,wings:0xe8dcc0,aura:0xc8e8ff},
 'khyung-badai':{plan:'bird',body:0x7a6a52,accent:0x5e7a9a,horns:true,jewel:0x2a9d8f,storm:true,aura:0xc39bff}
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
  function add(p, geo, material, x, y, z, sx, sy, sz, rx, ry, rz) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.scale.set(sx != null ? sx : 1, sy != null ? sy : 1, sz != null ? sz : 1);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    m.castShadow = true; m.receiveShadow = true; p.add(m); meshes++;
    return m; }
  var SPH = new THREE.SphereGeometry(1, 18, 13),
      CONE = new THREE.ConeGeometry(1, 1, 14),
      TOR = new THREE.TorusGeometry(1, 0.12, 10, 36);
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
  function wing(p, side, color, y) {
    var w = grp(p, side * 0.2, y || 1.1, -0.12), m = mat(color, { rough: 0.8 });
    for (var i = 0; i < 6; i++) { var t = i / 5;
      ell(w, m, side * (0.2 + t * 0.6), 0.3 - t * t * 0.5, -0.04 - t * 0.07,
        0.32, 0.08, 0.18, 0, side * -0.25, side * (0.6 - t * 0.7)); }
    anim.push(function (t) { w.rotation.z = side * (0.08 + Math.sin(t * 2.6) * 0.15); });
    return w; }
  function snowDisc() { ell(root, mat(0xeef4fa, { rough: 0.95 }), 0, 0.04, 0, 0.9, 0.09, 0.9); }
  function lionBody(p, bodyC, maneC, withWings) {
    snowDisc();
    var b = grp(p, 0, 0.62, 0), bm = mat(bodyC, { rough: 0.85 }), mm = mat(maneC, { rough: 0.8 });
    ell(b, bm, 0, 0, -0.05, 0.42, 0.38, 0.62);
    ell(b, bm, 0, 0.08, 0.42, 0.36, 0.34, 0.34);
    var head = grp(b, 0, 0.34, 0.72); parts.head = head;
    ell(head, bm, 0, 0, 0, 0.3, 0.28, 0.28);
    ell(head, mat(0xd86a7a), 0, -0.05, 0.27, 0.09, 0.06, 0.05);
    for (var i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2;
      ell(head, mm, Math.cos(a) * 0.3, Math.sin(a) * 0.3, -0.08, 0.16, 0.2, 0.16); }
    [-1, 1].forEach(function (s) {
      seg(b, [s * 0.24, -0.2, 0.38], [s * 0.26, -0.62, 0.44], 0.11, 0.09, bm);
      seg(b, [s * 0.26, -0.2, -0.42], [s * 0.28, -0.62, -0.48], 0.12, 0.09, bm);
      ell(b, mm, s * 0.26, -0.55, 0.44, 0.1, 0.08, 0.1); });
    tube(b, [[0, 0.15, -0.62], [0.18, 0.45, -0.85], [0.05, 0.75, -0.8]], 0.05, bm);
    ell(b, mm, 0.05, 0.8, -0.8, 0.13, 0.16, 0.13);
    if (withWings) { wing(b, -1, withWings, 0.3); wing(b, 1, withWings, 0.3); }
    anim.push(function (t) { b.position.y = 0.62 + Math.abs(Math.sin(t * 2.2)) * 0.06;
      head.rotation.x = Math.sin(t * 1.7) * 0.08; });
    return b; }
  function horse(p, bodyC, maneC) {
    snowDisc();
    var b = grp(p, 0, 0.78, 0), bm = mat(bodyC, { rough: 0.85 }), mm = mat(maneC, { rough: 0.9 });
    ell(b, bm, 0, 0, -0.05, 0.34, 0.34, 0.62);
    seg(b, [0, 0.15, 0.45], [0, 0.55, 0.72], 0.2, 0.15, bm);
    var head = grp(b, 0, 0.66, 0.82); parts.horseHead = head;
    ell(head, bm, 0, 0, 0.08, 0.16, 0.2, 0.3, 0.5);
    [-1, 1].forEach(function (s) {
      add(head, CONE, bm, s * 0.09, 0.24, -0.05, 0.05, 0.16, 0.05);
      seg(b, [s * 0.18, -0.25, 0.38], [s * 0.2, -0.78, 0.5], 0.08, 0.06, bm);
      seg(b, [s * 0.18, -0.25, -0.45], [s * 0.2, -0.78, -0.58], 0.09, 0.06, bm); });
    for (var i = 0; i < 5; i++)
      ell(b, mm, 0, 0.62 - i * 0.13, 0.62 - i * 0.14, 0.07, 0.16, 0.1);
    tube(b, [[0, 0.2, -0.62], [0.1, -0.2, -0.82], [0.05, -0.6, -0.78]], 0.06, mm);
    ell(b, mat(0xb84a2e, { rough: 0.9 }), 0, 0.32, -0.02, 0.38, 0.1, 0.42);
    anim.push(function (t) { b.position.y = 0.78 + Math.abs(Math.sin(t * 3)) * 0.05;
      head.rotation.x = Math.sin(t * 3) * 0.06; });
    return b; }
  function riderFigure(p, y, opts) {
    var g = grp(p, 0, y, 0), skin = mat(opts.skin), cloth = mat(opts.cloth, { rough: 0.9 }),
        hair = mat(opts.hair, { rough: 0.95 });
    lathe(g, [[0.34, 0], [0.3, 0.3], [0.24, 0.62], [0.15, 0.82]], cloth, 0, 0, 0, 1, 1, 0.85);
    add(g, TOR, mat(0xd8cfb8), 0, 0.34, 0, 0.3, 0.3, 0.3, Math.PI / 2);
    var head = grp(g, 0, 1.0, 0); parts.head = head;
    ell(head, skin, 0, 0, 0, 0.18, 0.22, 0.19);
    ell(head, hair, 0, 0.1, -0.05, 0.19, 0.17, 0.18);
    if (opts.beard) ell(head, hair, 0, -0.2, 0.1, 0.13, 0.16, 0.1);
    if (opts.tassel) { tube(head, [[0.14, 0.12, -0.08], [0.24, -0.15, -0.12], [0.2, -0.42, -0.08]],
      0.035, mat(0xb82e2e)); }
    if (opts.helmet) {
      ell(head, mat(0xd9a83f, { metal: 0.7, rough: 0.35 }), 0, 0.14, 0, 0.21, 0.16, 0.21);
      [-0.16, 0, 0.16].forEach(function (x, i) {
        seg(head, [x, 0.26, -0.05], [x * 1.4, 0.52, -0.12], 0.015, 0.01, mat(0x8a6a2c));
        ell(head, mat([0x2e5aa8, 0xf0e6d2, 0xb84a2e][i], { side: true }),
          x * 1.4 + 0.07, 0.46, -0.12, 0.09, 0.06, 0.015); }); }
    if (opts.hat) { // Pehar broad-brimmed tipshu
      add(head, TOR, mat(0xc9973f, { metal: 0.5, rough: 0.4 }), 0, 0.16, 0, 0.34, 0.34, 0.34, Math.PI / 2);
      ell(head, mat(0xc9973f, { metal: 0.5, rough: 0.4 }), 0, 0.2, 0, 0.2, 0.12, 0.2); }
    seg(g, [0.22, 0.68, 0], [0.44, opts.armUp ? 1.05 : 0.42, 0.14], 0.07, 0.055, skin);
    seg(g, [-0.22, 0.68, 0], [-0.42, 0.45, 0.18], 0.07, 0.055, skin);
    [-1, 1].forEach(function (s) {
      seg(g, [s * 0.2, 0.08, 0.05], [s * 0.42, -0.34, 0.18], 0.09, 0.07, cloth); });
    anim.push(function (t) { g.position.y = y + Math.abs(Math.sin(t * 3)) * 0.04;
      head.rotation.y = Math.sin(t * 0.9) * 0.12; });
    return g; }
  function spear(p, x, y, z) {
    seg(p, [x, y - 0.7, z], [x, y + 0.85, z], 0.025, 0.02, mat(0x6e4a2c));
    add(p, CONE, mat(0xd8b25e, { metal: 0.8, rough: 0.3 }), x, y + 0.98, z, 0.05, 0.24, 0.05);
    ell(p, mat(0xf0e6d2, { side: true }), x + 0.13, y + 0.72, z, 0.14, 0.09, 0.015); }

  if (spec.plan === 'lion') {
    lionBody(root, spec.body, spec.mane, spec.wings);
  } else if (spec.plan === 'rider') {
    horse(root, spec.horse, spec.mane);
    var r = riderFigure(root, 1.12, { skin: spec.skin, cloth: spec.cloth, hair: spec.hair,
      helmet: spec.helmet, beard: spec.helmet, tassel: !spec.helmet, armUp: spec.whip });
    if (spec.weapon === 'spear') spear(r, -0.46, 0.55, 0.2);
    if (spec.whip) seg(r, [0.44, 1.05, 0.14], [0.62, 1.42, 0.2], 0.018, 0.012, mat(0xb89a5e));
  } else if (spec.plan === 'pehar') {
    lionBody(root, spec.body, spec.mane, null);
    var pr = riderFigure(root, 1.05, { skin: spec.skin, cloth: spec.cloth,
      hair: spec.hair, hat: true });
    // four extra arms (six total), stylised implements, no gore
    var skinM = mat(spec.skin);
    [[1, 0.55], [1, 0.3], [-1, 0.55], [-1, 0.3]].forEach(function (cfg, i) {
      var s = cfg[0], yy = cfg[1];
      seg(pr, [s * 0.22, yy + 0.18, -0.05], [s * 0.52, yy, 0.08], 0.06, 0.045, skinM);
      if (i === 0) add(pr, TOR, mat(0xd8b25e, { metal: 0.8, rough: 0.3 }),
        s * 0.58, yy + 0.12, 0.08, 0.09, 0.09, 0.09); // hook ring
      if (i === 1) seg(pr, [s * 0.52, yy, 0.08], [s * 0.72, yy + 0.3, 0.12],
        0.015, 0.01, mat(0x8a6a42)); // arrow
      if (i === 2) tube(pr, [[s * 0.52, yy - 0.25, 0.08], [s * 0.66, yy + 0.1, 0.1],
        [s * 0.52, yy + 0.45, 0.08]], 0.02, mat(0x6e4a2c)); // bow
      if (i === 3) seg(pr, [s * 0.52, yy - 0.3, 0.08], [s * 0.52, yy + 0.45, 0.08],
        0.02, 0.015, mat(0x8a6a42)); // staff
    });
    spear(pr, 0.5, 0.75, 0.16);
    // two side faces (three total), calm-fierce, same hat band
    [-1, 1].forEach(function (s) {
      ell(pr, skinM, s * 0.24, 1.0, -0.04, 0.14, 0.18, 0.15); });
    var flame = ell(root, mat(0xff8a3c, { emissive: 0xd85a08, ei: 0.7, opacity: 0.35 }),
      0, 1.5, -0.55, 0.85, 1.15, 0.18);
    anim.push(function (t) { flame.scale.y = 1.15 + Math.sin(t * 4) * 0.08; });
  } else if (spec.plan === 'bird') {
    snowDisc();
    var b = grp(root, 0, 1.05, 0), bm = mat(spec.body, { rough: 0.85 });
    ell(b, bm, 0, 0, 0, 0.36, 0.42, 0.5);
    ell(b, mat(spec.accent, { rough: 0.85 }), 0, -0.12, 0.3, 0.26, 0.3, 0.24);
    var bh = grp(b, 0, 0.52, 0.34); parts.head = bh;
    ell(bh, bm, 0, 0, 0, 0.22, 0.24, 0.24);
    add(bh, CONE, mat(0xd8a83c, { rough: 0.5 }), 0, -0.06, 0.32, 0.1, 0.3, 0.1, 1.9);
    [-1, 1].forEach(function (s) { // horns
      tube(bh, [[s * 0.12, 0.18, -0.02], [s * 0.26, 0.42, -0.08], [s * 0.2, 0.62, -0.14]],
        0.035, mat(0xe8dcc0, { rough: 0.6 })); });
    ell(bh, mat(spec.jewel, { emissive: 0x0a5a4e, ei: 0.8 }), 0, 0.34, 0.08, 0.08, 0.1, 0.08);
    wing(b, -1, spec.body, 0.25); wing(b, 1, spec.body, 0.25);
    for (var i = 0; i < 5; i++)
      ell(b, mat(spec.accent, { rough: 0.85 }), (i - 2) * 0.13, -0.42, -0.55,
        0.09, 0.34, 0.05, 0.7, 0, (i - 2) * 0.18);
    [-1, 1].forEach(function (s) {
      seg(b, [s * 0.16, -0.38, 0.1], [s * 0.2, -0.72, 0.16], 0.05, 0.04, mat(0xd8a83c));
      add(b, CONE, mat(0xd8a83c), s * 0.2, -0.8, 0.26, 0.05, 0.18, 0.05, 1.4); });
    if (spec.storm) [-0.5, 0.5].forEach(function (x) {
      tube(root, [[x, 2.1, -0.3], [x + 0.15, 1.7, -0.25], [x - 0.05, 1.35, -0.2]],
        0.025, mat(0xffe89a, { emissive: 0xffd84a, ei: 1.4 })); });
    anim.push(function (t) { b.position.y = 1.05 + Math.sin(t * 2.4) * 0.09;
      bh.rotation.x = Math.sin(t * 1.8) * 0.1; });
  } else if (spec.plan === 'migoi') {
    snowDisc();
    var mg = grp(root, 0, 0, 0), fur = mat(spec.body, { rough: 1 });
    lathe(mg, [[0.42, 0.35], [0.46, 0.8], [0.38, 1.25], [0.2, 1.5]], fur, 0, 0, 0, 1, 1, 0.85);
    var mh = grp(mg, 0, 1.68, 0.05); parts.head = mh;
    ell(mh, fur, 0, 0, 0, 0.26, 0.3, 0.26);
    ell(mh, mat(spec.face, { rough: 0.9 }), 0, -0.04, 0.18, 0.17, 0.2, 0.12);
    [-1, 1].forEach(function (s) {
      seg(mg, [s * 0.38, 1.3, 0], [s * 0.58, 0.55, 0.12], 0.13, 0.1, fur);
      seg(mg, [s * 0.2, 0.42, 0], [s * 0.24, 0.05, 0.08], 0.14, 0.11, fur);
      ell(mg, fur, s * 0.24, 0.04, 0.2, 0.13, 0.07, 0.2); });
    anim.push(function (t) { mg.rotation.z = Math.sin(t * 1.3) * 0.04;
      mh.rotation.y = Math.sin(t * 0.8) * 0.18; });
  } else if (spec.plan === 'spell') { // lungta: wingless horse + jewel + plain flags
    var cols = [0x2e5aa8, 0xf2f2ee, 0xb84a2e, 0x2e8a5a, 0xd8b83c];
    [-0.85, 0.85].forEach(function (x) {
      seg(root, [x, 0, -0.3], [x, 1.9, -0.3], 0.035, 0.028, mat(0x6e4a2c)); });
    var flags = grp(root, 0, 1.78, -0.3);
    for (var fi = 0; fi < 9; fi++) {
      var fx2 = -0.76 + fi * 0.19;
      ell(flags, mat(cols[fi % 5], { side: true, rough: 0.95 }),
        fx2, -0.12 - Math.abs(fi - 4) * 0.03, 0, 0.085, 0.13, 0.012, 0, 0.15, 0.08); }
    anim.push(function (t) { flags.rotation.x = Math.sin(t * 2.6) * 0.12; });
    horse(root, 0xf2f2ee, 0x8aa8c4);
    var jewel = ell(root, mat(0xffc83c, { emissive: 0xd89a08, ei: 1.2 }),
      0, 1.62, -0.05, 0.13, 0.2, 0.13);
    add(root, CONE, mat(0xff8a3c, { emissive: 0xd85a08, ei: 1.1 }), 0, 1.92, -0.05, 0.09, 0.26, 0.09);
    anim.push(function (t) { jewel.position.y = 1.62 + Math.sin(t * 2.2) * 0.05; });
  } else if (spec.plan === 'artefact') { // turquoise still life
    ell(root, mat(0xd8cfb8, { rough: 0.95 }), 0, 0.08, 0, 0.8, 0.12, 0.8);
    tube(root, [[-0.45, 0.2, 0.25], [0, 0.55, 0.4], [0.45, 0.2, 0.25]], 0.025, mat(0x6e2e2a));
    ell(root, mat(0xc0c4c8, { metal: 0.85, rough: 0.3 }), 0, 0.78, 0.1, 0.34, 0.42, 0.14);
    var stone = ell(root, mat(0x2ab8a8, { rough: 0.35, emissive: 0x0a6a5e, ei: 0.55 }),
      0, 0.78, 0.2, 0.27, 0.35, 0.12);
    [[-0.5, 0xb84a3a], [0.5, 0xd88a2e], [-0.62, 0xd88a2e], [0.62, 0xb84a3a]].forEach(function (cfg) {
      ell(root, mat(cfg[1], { rough: 0.5 }), cfg[0], 0.22, 0.35, 0.09, 0.09, 0.09); });
    anim.push(function (t) { stone.rotation.y = Math.sin(t * 1.4) * 0.25;
      stone.position.y = 0.78 + Math.sin(t * 1.8) * 0.04; });
  }
  var aura = add(root, TOR, mat(spec.aura, { emissive: spec.aura, ei: 0.55, opacity: 0.8 }),
    0, 0.06, 0, 0.95, 0.95, 0.95, Math.PI / 2);
  anim.push(function (t) { aura.rotation.z = t * 0.6; });
  var scale = RARITY_SCALE[card.rarity] * (card.type === 'Fusion' ? 1.09 : 1);
  root.scale.set(scale, scale, scale);
  root.userData = {
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); },
    parts: parts,
    meta: { id: id, rarity: card.rarity, scale: scale, height: 2.1 * scale,
      meshes: meshes, plan: spec.plan, research: RESEARCH[id] }
  };
  return root;
}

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
    if (!set.some(function (c) { return c.type === 'Spell'; }))
      problems.push(f + ' has no spell');
    if (!set.some(function (c) { return c.type === 'Artefact'; }))
      problems.push(f + ' has no artefact');
    if (FUSIONS.filter(function (x) { return x.home === f; }).length !== 2)
      problems.push(f + ' fusions != 2');
    if (!HERO_POWERS[f]) problems.push(f + ' no hero power');
    if (!VOICES[f]) problems.push(f + ' no voice');
    if (!ARENAS.tibetan) problems.push(f + ' no arena');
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
