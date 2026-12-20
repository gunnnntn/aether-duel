// Aether Duel — expansion: ETRUSCAN (single mythology, 50-agent shared goal).
// Roster: exactly 8 faction cards (Common 2 / Rare 2 / Epic 2 / Legendary 2,
// including 1 Spell + 1 Artefact) + 1 clearly-labelled invented Fusion card
// outside the roster count. Same schema as cards.js / myth-celtic-*.js;
// coordinator wires this module in (it does not modify data.js/cards.js).
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio inside 0.90-1.10 (validateExpansion() recomputes, never hardcode).
//
// RESEARCH RULE: canonical forms researched before art/model (docs/myth-etruscan.md).
// Etruscan evidence is mostly objects/images/inscriptions + later Greek/Roman
// writers; there is no surviving Etruscan epic. Greek/Roman equations
// (Tinia~Zeus/Jupiter, Uni~Hera/Juno, Menrva~Athena/Minerva) are NOT identity:
// no peacock for Uni, no owl clone for Menrva, Charun is NOT Charon the
// ferryman (no boat, oar or coin — blue/grey flesh, hooked nose, animal ears,
// snakes, heavy mallet). No readable fake Etruscan script anywhere: inscribed
// surfaces use abstract incised compartments only. No sacrifice/gore: the
// haruspex holds the BRONZE liver model, never an organ.
//
// Models: buildModel(id, THREE) -> THREE.Group, base y=0, faces +Z,
// userData {idle(t), parts, meta}. No BoxGeometry; lathe/ellipsoid/tube only.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_ETRUSCAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = ['Etruscan'];
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// Identity: READING SIGNS + GUARDING THE THRESHOLD. Draw/omen tempo early,
// lane protection mid, execute/freeze control late. Deliberately no revive
// engine (Vanth/Charun escort the dead, they do not return them).
// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
var RAW = [
  // ---- Common (2) ----
  ['haruspex','Haruspex','Pembaca Pertanda','Etruscan','Common','Unit',2,1,3,1.2,
    'Saat dimainkan: tarik 1 kartu','drawOnPlay',['draw'],'haruspex-priest',0.34,
    'Langit menulis. Ia hanya membaca keras-keras.'],
  ['fulgur-pertanda','Fulgur Pertanda','Petir Enam Belas Wilayah','Etruscan','Common','Spell',2,0,0,4.6,
    '2 damage ke satu unit; jika mati, tarik 1 kartu','fulgurOmen',['draw'],'spell-fulgur',0.42,
    'Arah sambaran adalah separuh pesannya.'],
  // ---- Rare (2) ----
  ['vanth','Vanth','Pemandu Berobor','Etruscan','Rare','Unit',4,3,5,1.8,
    'Terbang; saat mati: tarik 1 kartu','vanthGuide',['flying','draw'],'vanth-winged',0.36,
    'Obornya bukan untuk menakuti. Obornya agar jalan terlihat.'],
  ['hati-piacenza','Hati Piacenza','Model Perunggu Enam Belas Wilayah','Etruscan','Rare','Artefact',3,0,0,6.6,
    'Unit Etruscan-mu +1 HP','artLiver',['buff'],'artefact-bronze-liver',0.52,
    'Peta langit, dilipat ke dalam perunggu sebesar telapak tangan.'],
  // ---- Epic (2) ----
  ['menrva','Menrva','Bersenjata dan Bijak','Etruscan','Epic','Unit',5,4,5,2.6,
    'Strategi: unit segaris +1 ATK; Perisai -1 damage pertama','menrvaStrategy',['buff','shield'],'menrva-armed',0.32,
    'Perang yang dipikirkan dulu jarang perlu diulang.'],
  ['charun','Charun','Penjaga Ambang Berpalu','Etruscan','Epic','Unit',6,5,6,3.2,
    'Palu ambang: bunuh unit musuh HP<=2','execute',['execute'],'charun-mallet',0.36,
    'Ia bukan penyeberang sungai. Ia penjaga pintunya.'],
  // ---- Legendary (2) ----
  ['tinia','Tinia','Pemegang Tiga Petir','Etruscan','Legendary','Unit',8,6,7,4.6,
    'Petir berjenjang: 2 damage segaris, unit terkuat membeku','tiniaBolts',['freeze'],'tinia-thunder',0.30,
    'Petir pertama peringatan. Yang ketiga mengubah kota.'],
  ['uni','Uni','Ratu Pelindung Kota','Etruscan','Legendary','Unit',7,4,7,5.0,
    'Unit segaris -1 damage diterima; sembuhkan kristal 3','uniGuard',['shield','heal'],'uni-queen',0.32,
    'Kota yang ia jaga tidak perlu merasa sendirian.'],
  // ---- Fusion (1, invented cross-mythology combination, NOT in roster) ----
  ['penjaga-ambang-eclipse','Penjaga Ambang Eclipse','Fusion Etruscan x Dunia Bawah','Fusion','Epic','Fusion',6,5,6,3.0,
    'Terbang; bunuh unit musuh HP<=2','ambangEclipse',['flying','execute'],'ambang-eclipse',0.38,
    'Satu menjaga pintu, satu menyeberangkan. Gerhana menyatukan tugasnya.']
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
var ROSTER = CARDS.filter(function (c) { return c.faction === 'Etruscan'; });

// Fusion recipe: Charun (threshold guardian, mallet) + Charon (Greek ferry,
// existing Underworld card) — the pairing itself teaches Charun != Charon.
// Engine fallback as in cards.js: combined cost >= minCombinedCost, +1 energy.
var FUSIONS = [
  { id: 'penjaga-ambang-eclipse', home: 'Etruscan',
    recipe: ['charun', 'charon'], minCombinedCost: 7, energyCost: 1 }
].map(function (f) { f.card = byId[f.id]; return f; });

// Hero power (cost 2, benchmarked vs Zeus 3 dmg / Poseidon wave+heal /
// Hades token / Mesopotamian draw+heal1: comparable swing, never strictly
// better; conditional heal keeps pure-draw from outvaluing damage powers).
var HERO_POWERS = {
  Etruscan: { name: 'Baca Pertanda', cost: 2, god: 'Tinia', color: '#b85c38',
    desc: 'Tarik 1 kartu. Jika kartu itu Etruscan, sembuhkan kristalmu terlemah 2.' }
};

// Voice profiles, audio.js VOICES-compatible {f:Hz, t:waveform} + character.
// No Etruscan speech survives; these are timbre cues, not language claims.
var VOICES = {
  Etruscan: { f: 138, t: 'triangle', character: 'measured bronze-resonant omen-reader' },
  haruspex: { f: 152, t: 'triangle', character: 'calm young priest, precise diction' },
  vanth: { f: 220, t: 'sine', character: 'clear gentle alto, unhurried guide' },
  menrva: { f: 196, t: 'triangle', character: 'firm strategist alto' },
  charun: { f: 82, t: 'sawtooth', character: 'low gravelly threshold growl, few words' },
  tinia: { f: 104, t: 'sawtooth', character: 'deep sky baritone, thunder under words' },
  uni: { f: 208, t: 'triangle', character: 'regal warm alto, city-mother authority' }
};

// Arena spec in arenas.js palette format. Pillars integrated: same rim
// coordinates/footprint as arenas.js (lanes x -4.9/0/+4.9, three mirrored
// pillar pairs + brazier pair on two-step plinths sunk into floor, never in
// a lane or before a crystal); only capital/motif/material change.
// Architecture basis: Tuscan temple — high tufa podium, frontal approach,
// deep pronaos, THREE cellae, painted terracotta antefixes (gorgon/maenad/
// satyr heads) and ridge acroteria (Portonaccio, Veii, late 6th c. BCE).
var ARENAS = {
  etruscan: { id: 'etruscan', name: 'Kuil Tiga Cella di Bukit Tufa',
    unlock: 'Menang melawan kubu Etruscan',
    sky: { low: [0.24,0.20,0.30], mid: [0.82,0.52,0.34], top: [0.98,0.78,0.52],
      sunDir: [-0.55,0.28,-0.8], sunCol: [1.0,0.72,0.42] },
    fog: { color: 0x5e4234, near: 40, far: 124 }, hemi: [0xffe2bc, 0x34283a, 1.02],
    sun: [0xffc07a, 2.9, -24, 19, -27], fill: [0x8aa4c8, 0.5],
    stone: { h: 30, s: 24, l: 42 }, marble: '#4a3644', rock: { h: 26, s: 22, l: 30 },
    trim: 0xb85c38, trimEmissive: 0x3a1408, rune: '255,196,120',
    heart: 0xffb45e, heartEmissive: 0xd86a1e, flame: 0xff8a2e, flameLight: 0xff9a3c,
    clouds: 0xf2d2ae, cloudOpacity: 0.48, ambient: 'embers', pillarH: 1.08,
    pillars: 'stuccoed-tufa Tuscan columns (plain shaft, simple capital) on ' +
      'two-step plinths; painted terracotta antefix discs (abstract gorgon/' +
      'maenad face, no text) at capital band; three dark cella doorways on ' +
      'the far podium wall (Tinia centre, Uni/Menrva sides, unlabelled); ' +
      'ridge acroterion silhouettes; cypress pair outside lanes; floor ' +
      'inlay of 16 abstract sky sectors (no fake script); bronze braziers' }
};

// ---- Research sheet. form/head/body/limbs/clothing/weapons/symbols/colours/
// variants/limits/mustNotChange per card. Full citations in docs file.
var RESEARCH = {
 haruspex:{form:'Etruscan diviner (netsvis; Latin haruspex), specialist of disciplina etrusca: liver + lightning signs',head:'human man, short dark hair, calm reading gaze',body:'standing human, one hand raised to sky sectors, other holding bronze liver model',limbs:'human arms/legs, pointed upturned shoes (calcei repandi type)',clothing:'fringed mantle over tunic (priestly dress in tomb/mirror art, generic)',weapons:'none; curved lituus-type staff is augural, optional and not claimed as haruspex-only',symbols:'bronze liver model, 16-sector sky grid, boundary stone',colours:'terracotta red, cream wool, bronze',variants:'Tages (child-old prophet) and Vegoia are revealers of the discipline, not this generic priest',limits:'no sacrifice, no organ, no blood; model only',mustNotChange:'bronze model in hand, fringed mantle, sky-reading gesture'},
 'fulgur-pertanda':{form:'Lightning divination (libri fulgurales): meaning from origin sector, path and strike point in 16-region sky',head:'none (spell)',body:'single bolt striking a boundary stone on a tufa hill',limbs:'none',clothing:'none',weapons:'lightning itself',symbols:'16 abstract sky sectors, boundary stone, cypress',colours:'storm indigo, bolt white-gold, terracotta earth',variants:'Tinia three bolt grades (own counsel / twelve gods / veiled gods, via Roman writers)',limits:'abstract sector lines only, no fake Etruscan letters',mustNotChange:'bolt + boundary stone + sector sky, no figure'},
 vanth:{form:'Winged female underworld guide/tomb guardian, escorts the dead; paired with Charun in Tarquinia tombs',head:'young woman, fair skin, dark hair, calm witness expression (contrast Charun)',body:'slim female figure, large feathered wings from back',limbs:'human arms: torch in one hand, scroll in other; snake coiled on arm (variant); tall laced pointed boots',clothing:'short or long chiton (both attested; card uses knee-length, modest, belted, crossed straps variant noted)',weapons:'torch (light for the road); sword/key are variants, not used',symbols:'torch, scroll of fate/deeds, wings, snakes',colours:'cream/golden-brown chiton, dark wings, torch amber',variants:'Vanth-Culsu at the door; Culsu/Leinth/Lasa are related but distinct winged females',limits:'guide not judge, not horror, not sexualised; scroll blank (no fake script)',mustNotChange:'wings + torch + scroll + boots, youthful calm face'},
 'hati-piacenza':{form:'Bronze model of sheep liver (Piacenza, 2nd-1st c. BCE), teaching/reference map of gods regions',head:'none (artefact)',body:'flattened liver-shaped bronze plaque with raised lobes/processes, incised compartments',limbs:'none',clothing:'none; rests on folded linen',weapons:'none',symbols:'16 outer compartments + inner fields, abstract incisions only',colours:'aged bronze, dark patina in grooves, linen cream',variants:'about 40 inscriptions / 20+ deity names in original (counts vary by reading)',limits:'NO readable or invented Etruscan text; no real organ',mustNotChange:'bronze liver shape, compartment grooves, palm-size scale cue'},
 menrva:{form:'Armed goddess of wisdom/war/craft, triad with Tinia+Uni, great sanctuary Portonaccio at Veii; born from Tinia head in mirror scenes',head:'woman, helmet pushed up / crested helmet variant, determined gaze',body:'standing armed female figure',limbs:'human arms: spear raised, round shield on other arm',clothing:'long chiton + himation, bronze cuirass variant in some art (card: chiton + aegis-like chest band, modest)',weapons:'spear and round shield',symbols:'helmet, spear, shield; temple terracotta behind',colours:'bronze, deep red chiton, cream himation',variants:'present at haruspicy/prophecy scenes on mirrors (distinctively Etruscan, beyond Athena clone)',limits:'no owl as default (Athena import), no Medusa aegis face claim',mustNotChange:'helmet + spear + shield, long dress, no wings'},
 charun:{form:'Underworld threshold guardian/escort (Charu/Charun), name adapted from Greek Charon but form/role Etruscan; multiple Charuns named in Tomba dei Caronti',head:'hooked beak-like nose, pointed animal ears, sometimes tusks/fangs, wild red/dark hair',body:'powerful male demon, blue/grey-green flesh (painted tombs), sometimes winged (card: small dark wings, variant labelled)',limbs:'humanoid arms with snakes coiled round them, heavy mallet in hand; tall laced pointed boots',clothing:'short red tunic',weapons:'heavy mallet/hammer (meaning disputed: death blow / sealing tomb / irreversibility)',symbols:'mallet, snakes, tomb doorway',colours:'blue-grey skin, red tunic, dark hair',variants:'winged or wingless; hammer rested or raised',limits:'NOT a ferryman: no boat, oar, coin, river; escort/guardian not moral judge; menace without gore',mustNotChange:'blue-grey flesh, hooked nose, animal ears, snakes, mallet, red tunic'},
 tinia:{form:'Chief sky/thunder god (Tin/Tinia/Tins), triad head; three thunderbolt grades requiring widening divine consent (Roman sources)',head:'mature bearded man, dark hair/beard',body:'powerful standing/enthroned male figure',limbs:'human arms: thunderbolt bundle in raised hand, sceptre in other',clothing:'himation over shoulder, bare chest variant in mirror art (card: draped himation, dignified)',weapons:'thunderbolt bundle (forked, not a single Greek zigzag spear)',symbols:'three distinct bolts in sky, sceptre, 16-sector sky',colours:'storm indigo, gold bolt, terracotta/cream drape',variants:'name in several Piacenza liver regions (power distributed by sector)',limits:'not Zeus clone: no eagle default, bolt grades/council are the distinction; no surviving Etruscan epic voice',mustNotChange:'beard, sceptre, bolt bundle, three-bolt sky'},
 uni:{form:'Queen of gods, Tinia consort, city patron; at Pyrgi identified with Phoenician Astarte (gold tablets c.500 BCE, Thefarie Velianas dedication)',head:'mature regal woman, veil + diadem, calm authority',body:'standing female figure, frontal',limbs:'human arms: sceptre in one hand, other open in protection gesture',clothing:'long chiton + himation, gold jewellery (Etruscan goldwork)',weapons:'none; sceptre of rule',symbols:'diadem, veil, sceptre, gold tablet motif in background (abstract lines only), city wall/temple',colours:'deep red, gold, cream veil',variants:'Uni-Astarte at Pyrgi is a local identification, not a costume change',limits:'no peacock (Hera), no goatskin (Juno Sospita of Lanuvium), no fake tablet script',mustNotChange:'veil + diadem + sceptre, long dress, regal frontal pose'},
 'penjaga-ambang-eclipse':{form:'INVENTED fusion: Charun threshold guardian + Greek Charon ferryman under eclipse',head:'hooked nose, animal ears, eclipse halo behind',body:'blue-grey winged guardian',limbs:'mallet in one hand, ferry oar lowered in other (fusion only), snakes on arms',clothing:'short red tunic, tall laced boots',weapons:'mallet + oar (labelled fusion combination)',symbols:'eclipse, tomb doorway, dark water edge',colours:'blue-grey, red, eclipse amber',variants:'none',limits:'labelled invention; oar belongs to Charon half only, never to base Charun card',mustNotChange:'mallet + oar + eclipse, fusion label'}
};

// ---- 2D art spec (flat panel, no baked text) + 3D model spec per card.
// 2D: tall panel, subject mid-frame at artFocus.y, painted terracotta/tomb
// palette, bold contour, almond-eye Etruscan painting language without
// copying any single tomb painting. 3D follows the same silhouette/props.
var ART2D = {
 haruspex:'three-quarter standing priest on tufa hill, fringed terracotta mantle, bronze liver model in left palm, right hand tracing 16-sector sky grid, cypress + boundary stone, dawn',
 'fulgur-pertanda':'no figure; white-gold bolt striking boundary stone, indigo sky divided into 16 abstract sectors, cypress silhouettes, terracotta hill',
 vanth:'winged young woman descending tomb doorway steps, torch forward, blank scroll under arm, snake on forearm, knee chiton + laced pointed boots, warm torchlight vs dark doorway',
 'hati-piacenza':'still life: bronze liver model on folded linen, raking light in incised compartments (abstract marks), blurred temple podium behind, palm-scale shadow',
 menrva:'armed goddess before three-cella temple front, helmet up, spear raised, round bronze shield, red chiton/cream himation, antefix discs on roof edge',
 charun:'blue-grey guardian lounging/standing at painted tomb doorway, mallet grounded then raised, snakes on arms, red short tunic, laced boots, hooked nose + animal ears clear',
 tinia:'bearded sky god on podium, sceptre + forked bolt bundle, three graded bolts in sector sky, himation, terracotta temple roofline below',
 uni:'frontal regal goddess, veil + gold diadem + sceptre, protective open hand, city wall + temple behind, two abstract gold tablets flanking (no script)',
 'penjaga-ambang-eclipse':'INVENTED fusion panel: blue-grey winged guardian with mallet and lowered oar before eclipse over tomb doorway and dark water'
};
var MODEL_SPECS = {
 haruspex:{plan:'humanoid',skin:0xd8a878,cloth:0xa84a30,cloak:0xc8b088,hair:0x2e2018,fringe:true,prop:'liver',armUp:true,aura:0xffc890},
 'fulgur-pertanda':{plan:'spell',kind:'fulgur',aura:0xffe8a0},
 vanth:{plan:'humanoid',skin:0xe8c8a8,cloth:0xd8b878,hair:0x3a2418,wings:0x4a3a4e,prop:'torch',scroll:true,snake:true,boots:true,float:true,aura:0xffb45e},
 'hati-piacenza':{plan:'artefact',kind:'liver',aura:0xffc860},
 menrva:{plan:'humanoid',skin:0xe0b898,cloth:0x9a3428,cloak:0xe8dcc0,hair:0x2e1c12,helmet:true,prop:'spear',shield:true,aura:0xffd890},
 charun:{plan:'humanoid',skin:0x5e7a8a,cloth:0xa83226,hair:0x7a2e1c,wings:0x2c2c3a,prop:'mallet',snake:true,boots:true,hookedNose:true,animalEars:true,bulky:true,aura:0x7fa8c8},
 tinia:{plan:'humanoid',skin:0xd8a878,cloth:0x3a3e5e,cloak:0xc8b088,hair:0x241a12,beard:true,prop:'bolt',sceptre:true,armUp:true,bulky:true,aura:0xffe8a0},
 uni:{plan:'humanoid',skin:0xe8c0a0,cloth:0x8a2e2e,cloak:0xece0c8,hair:0x2e1c12,veil:true,diadem:true,prop:'sceptre',aura:0xffd070},
 'penjaga-ambang-eclipse':{plan:'humanoid',skin:0x5e7a8a,cloth:0xa83226,hair:0x7a2e1c,wings:0x1c1c28,prop:'mallet',oar:true,snake:true,boots:true,hookedNose:true,animalEars:true,eclipse:true,bulky:true,aura:0xffa050}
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
  function aura(color, radius, height) {
    var n = 42, pos = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * radius; pos[i * 3 + 1] = (i % 7) / 7 * height;
      pos[i * 3 + 2] = Math.sin(a) * radius; }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var pts = new THREE.Points(g, new THREE.PointsMaterial({
      color: color, size: 0.055, transparent: true, opacity: 0.85 }));
    pts.position.y = 0.12; root.add(pts); parts.aura = pts;
    anim.push(function (t) { pts.rotation.y = t * 0.55;
      pts.position.y = 0.12 + Math.sin(t * 1.7) * 0.05; }); }
  function wing(p, side, color, scale) {
    var w = grp(p, side * 0.2, 1.42, -0.16), m = mat(color, { rough: 0.85 });
    for (var i = 0; i < 6; i++) { var t = i / 5;
      ell(w, m, side * (0.2 + t * 0.6) * scale, (0.36 - t * t * 0.58) * scale,
        -0.04 - t * 0.08, 0.34 * scale, 0.09 * scale, 0.19 * scale,
        0, side * -0.25, side * (0.68 - t * 0.78)); }
    anim.push(function (t) { w.rotation.z = side * (0.08 + Math.sin(t * 2.4) * 0.14); });
    return w; }
  function snake(p, x, y, z) {
    var m = mat(0x4a6e3a, { rough: 0.7 });
    tube(p, [[x, y - 0.22, z], [x + 0.16, y - 0.05, z + 0.1],
      [x - 0.05, y + 0.12, z + 0.14], [x + 0.12, y + 0.3, z + 0.06]], 0.035, m);
    ell(p, m, x + 0.14, y + 0.34, z + 0.06, 0.055, 0.045, 0.08); }
  function boltShape(p, x, y, z, s, color) {
    var m = mat(color, { emissive: color, ei: 1.1, rough: 0.3 });
    tube(p, [[x, y + 0.55 * s, z], [x - 0.14 * s, y + 0.12 * s, z],
      [x + 0.05 * s, y + 0.1 * s, z], [x - 0.1 * s, y - 0.5 * s, z]], 0.045 * s, m);
    tube(p, [[x, y + 0.55 * s, z], [x + 0.22 * s, y + 0.28 * s, z],
      [x + 0.3 * s, y - 0.05 * s, z]], 0.03 * s, m); }
  function liverModel(p, x, y, z, s) {
    var bronze = mat(0x9a6a34, { metal: 0.72, rough: 0.42 }),
        groove = mat(0x4a3420, { rough: 0.7 });
    var g = grp(p, x, y, z); g.rotation.x = -0.5;
    ell(g, bronze, 0, 0, 0, 0.42 * s, 0.13 * s, 0.3 * s);
    ell(g, bronze, -0.18 * s, 0.07 * s, 0.05 * s, 0.16 * s, 0.1 * s, 0.14 * s);
    ell(g, bronze, 0.2 * s, 0.06 * s, -0.04 * s, 0.13 * s, 0.09 * s, 0.12 * s);
    for (var i = 0; i < 4; i++)
      add(g, TOR, groove, 0, 0.1 * s, 0, (0.14 + i * 0.09) * s, 0.02 * s,
        (0.1 + i * 0.07) * s, Math.PI / 2);
    for (var j = 0; j < 8; j++) { var a = j / 8 * Math.PI * 2;
      seg(g, [Math.cos(a) * 0.1 * s, 0.12 * s, Math.sin(a) * 0.07 * s],
        [Math.cos(a) * 0.38 * s, 0.1 * s, Math.sin(a) * 0.27 * s],
        0.012 * s, 0.012 * s, groove); }
    return g; }
  function prop(p, kind, x, y) {
    var wood = mat(0x6e4a2c, { rough: 0.85 }),
        bronze = mat(0xb8842e, { metal: 0.72, rough: 0.38 }),
        steel = mat(0xb8bcc2, { metal: 0.75, rough: 0.35 }),
        gold = mat(0xd8a83c, { metal: 0.8, rough: 0.3 });
    var w = grp(p, x, y, 0.12); parts.weapon = w;
    if (kind === 'spear') { seg(w, [0, -0.78, 0], [0, 0.7, 0], 0.028, 0.024, wood);
      add(w, CONE, bronze, 0, 0.88, 0, 0.065, 0.36, 0.065); }
    else if (kind === 'mallet') { seg(w, [0, -0.55, 0], [0, 0.42, 0], 0.04, 0.036, wood);
      add(w, CYL, mat(0x5e4a34, { rough: 0.8 }), 0, 0.56, 0, 0.17, 0.34, 0.17, 0, 0, Math.PI / 2);
      add(w, TOR, bronze, 0, 0.56, 0, 0.17, 0.17, 0.17, 0, Math.PI / 2); }
    else if (kind === 'torch') { seg(w, [0, -0.42, 0], [0, 0.3, 0], 0.035, 0.05, wood);
      var flame = ell(w, mat(0xff9a2e, { emissive: 0xff7a1e, ei: 1.4 }),
        0, 0.52, 0, 0.13, 0.24, 0.13);
      ell(w, mat(0xffe8a0, { emissive: 0xffd060, ei: 1.6 }), 0, 0.48, 0.02, 0.07, 0.14, 0.07);
      anim.push(function (t) { var s = 1 + Math.sin(t * 9) * 0.12;
        flame.scale.set(0.13 * s, 0.24 * (2 - s), 0.13 * s); }); }
    else if (kind === 'bolt') { boltShape(w, 0, 0.15, 0, 1.15, 0xffe8a0); }
    else if (kind === 'sceptre') { seg(w, [0, -0.6, 0], [0, 0.62, 0], 0.028, 0.024, gold);
      ell(w, gold, 0, 0.74, 0, 0.09, 0.11, 0.09);
      add(w, TOR, gold, 0, 0.58, 0, 0.09, 0.09, 0.09, Math.PI / 2); }
    else if (kind === 'liver') { liverModel(w, 0, 0.05, 0.05, 0.85); }
    anim.push(function (t) { w.rotation.z = Math.sin(t * 1.8) * 0.06; });
    return w; }

  var body = grp(root, 0, 0, 0); parts.body = body;
  if (spec.plan === 'artefact') {
    lathe(body, [[0.05, 0], [0.62, 0.02], [0.7, 0.1], [0.55, 0.18], [0.05, 0.2]],
      mat(0xe8dcc0, { rough: 0.95 }), 0, 0, 0); // folded linen
    var lv = liverModel(body, 0, 0.34, 0, 1.55);
    anim.push(function (t) { lv.rotation.y = Math.sin(t * 0.7) * 0.18;
      lv.position.y = 0.34 + Math.sin(t * 1.6) * 0.03; });
  } else if (spec.plan === 'spell') {
    lathe(body, [[0.05, 0], [0.72, 0.02], [0.8, 0.12], [0.5, 0.24], [0.05, 0.26]],
      mat(0x8a5a3c, { rough: 0.95 }), 0, 0, 0); // tufa hill
    ell(body, mat(0x9a8a76, { rough: 0.9 }), 0, 0.52, 0, 0.2, 0.34, 0.16); // boundary stone
    boltShape(body, 0, 1.35, 0, 1.5, 0xfff2c0);
    for (var i = 0; i < 8; i++) { var a = i / 8 * Math.PI * 2;
      seg(body, [Math.cos(a) * 0.25, 1.95, Math.sin(a) * 0.25],
        [Math.cos(a) * 0.85, 1.95, Math.sin(a) * 0.85], 0.008, 0.008,
        mat(0xffd890, { emissive: 0xcc8a30, ei: 0.7 })); }
    anim.push(function (t) { body.rotation.y = Math.sin(t * 0.5) * 0.12; });
  } else {
    var skinM = mat(spec.skin, { rough: 0.6 }),
        clothM = mat(spec.cloth, { rough: 0.88 }),
        hairM = mat(spec.hair, { rough: 0.92 }),
        bronze = mat(0xb8842e, { metal: 0.72, rough: 0.4 });
    var g = grp(body, 0, spec.float ? 0.18 : 0, 0);
    if (spec.wings) { wing(g, -1, spec.wings, spec.bulky ? 0.85 : 1.05);
      wing(g, 1, spec.wings, spec.bulky ? 0.85 : 1.05); }
    // robe/tunic: lathe profile, never a box; short tunic for Charun/Vanth
    var shortTunic = (id === 'charun' || id === 'vanth' ||
      id === 'penjaga-ambang-eclipse');
    lathe(g, shortTunic
      ? [[0.3, 0.55], [0.34, 0.85], [0.27, 1.12], [0.31, 1.34], [0.17, 1.48]]
      : [[0.36, 0.02], [0.38, 0.4], [0.28, 0.85], [0.31, 1.2], [0.33, 1.36], [0.17, 1.5]],
      clothM, 0, 0, 0, spec.bulky ? 1.22 : 1, 1, 0.84);
    if (spec.cloak) { var ck = lathe(g, [[0.42, 0], [0.4, 0.6], [0.27, 1.2], [0.2, 1.48]],
        mat(spec.cloak, { rough: 0.92, side: true }), 0, 0.04, -0.17, 1.05, 1, 0.55);
      anim.push(function (t) { ck.rotation.x = Math.sin(t * 1.5) * 0.04; }); }
    if (spec.fringe) for (var f = 0; f < 9; f++) {
      var fa = (f / 8 - 0.5) * 1.7;
      seg(g, [Math.sin(fa) * 0.34, 0.62, Math.cos(fa) * 0.26],
        [Math.sin(fa) * 0.37, 0.42, Math.cos(fa) * 0.28], 0.012, 0.008,
        mat(0xe8dcc0, { rough: 0.95 })); }
    [-1, 1].forEach(function (sd) { // legs + pointed upturned shoes/boots
      seg(g, [sd * 0.15, 0.72, 0], [sd * 0.18, 0.1, 0.02], 0.095, 0.065,
        shortTunic ? skinM : clothM);
      ell(g, mat(0x5e3a22, { rough: 0.85 }), sd * 0.18, 0.07, 0.1, 0.085, 0.06, 0.17);
      add(g, CONE, mat(0x5e3a22, { rough: 0.85 }), sd * 0.18, 0.1, 0.27,
        0.045, 0.16, 0.045, Math.PI / 2.4);
      if (spec.boots) add(g, CYL, mat(0x6e4526, { rough: 0.85 }),
        sd * 0.175, 0.3, 0.01, 0.085, 0.42, 0.085); });
    // arms: raised prop arm, other arm open/holding scroll or shield
    var handY = spec.armUp ? 1.62 : 1.18;
    seg(g, [0.3, 1.38, 0], [0.52, handY, 0.1], 0.085, 0.06, skinM);
    seg(g, [-0.3, 1.38, 0], [-0.5, 1.05, 0.14], 0.085, 0.06, skinM);
    ell(g, skinM, 0.54, handY + 0.03, 0.12, 0.07, 0.08, 0.07);
    ell(g, skinM, -0.52, 1.02, 0.16, 0.07, 0.08, 0.07);
    if (spec.prop) prop(g, spec.prop, 0.56, handY + 0.05);
    if (spec.sceptre && spec.prop !== 'sceptre') prop(g, 'sceptre', -0.54, 1.0);
    if (spec.scroll) { var sc = add(g, CYL, mat(0xece0c4, { rough: 0.9 }),
        -0.54, 1.0, 0.18, 0.07, 0.44, 0.07, 0, 0, 0.5); parts.scroll = sc; }
    if (spec.shield) { var sh = ell(g, bronze, -0.56, 1.08, 0.2, 0.34, 0.38, 0.07);
      ell(g, mat(0x8a5a22, { metal: 0.7, rough: 0.45 }), -0.56, 1.08, 0.27, 0.1, 0.1, 0.05);
      parts.shield = sh; }
    if (spec.oar) seg(g, [-0.54, 1.35, 0.05], [-0.72, 0.25, -0.1], 0.032, 0.028,
      mat(0x6e4a2c, { rough: 0.85 }));
    if (spec.snake) { snake(g, 0.46, 1.32, 0.1); snake(g, -0.44, 1.22, 0.12); }
    // head
    var head = grp(g, 0, 1.68, 0); parts.head = head;
    ell(head, skinM, 0, 0, 0, 0.19, 0.23, 0.2);
    ell(head, hairM, 0, 0.1, -0.05, 0.205, 0.19, 0.2); // hair mass behind/top
    ell(head, skinM, 0, -0.03, 0.1, 0.16, 0.19, 0.13);   // face front
    if (spec.hookedNose) tube(head, [[0, 0.04, 0.2], [0, -0.04, 0.34],
      [0, -0.14, 0.3]], 0.04, skinM);
    else ell(head, skinM, 0, -0.04, 0.22, 0.035, 0.07, 0.05);
    if (spec.animalEars) [-1, 1].forEach(function (sd) {
      add(head, CONE, skinM, sd * 0.19, 0.18, -0.02, 0.06, 0.22, 0.05, 0, 0, sd * -0.45); });
    if (spec.beard) ell(head, hairM, 0, -0.2, 0.1, 0.15, 0.18, 0.12);
    if (spec.helmet) { ell(head, bronze, 0, 0.16, -0.03, 0.22, 0.17, 0.22);
      ell(head, mat(0xa83226, { rough: 0.9 }), 0, 0.34, -0.03, 0.05, 0.13, 0.24); }
    if (spec.veil) { var vl = lathe(head, [[0.24, -0.42], [0.26, -0.1], [0.22, 0.14], [0.1, 0.26]],
        mat(0xece0c8, { rough: 0.92, side: true }), 0, 0.05, -0.08, 1, 1, 0.8);
      parts.veil = vl; }
    if (spec.diadem) add(head, TOR, mat(0xd8a83c, { metal: 0.8, rough: 0.3 }),
      0, 0.17, 0, 0.2, 0.2, 0.2, Math.PI / 2.25);
    if (spec.eclipse) { add(g, TOR, mat(0xffa050, { emissive: 0xcc5a1e, ei: 1.0 }),
        0, 1.78, -0.42, 0.52, 0.52, 0.52);
      ell(g, mat(0x14141c, { rough: 0.9 }), 0, 1.78, -0.44, 0.46, 0.46, 0.06); }
    anim.push(function (t) { g.position.y = (spec.float ? 0.18 : 0) +
        Math.sin(t * 1.9) * 0.035; head.rotation.y = Math.sin(t * 0.8) * 0.1; });
  }
  aura(spec.aura, 0.78, 1.7);
  var scale = RARITY_SCALE[card.rarity] || 1;
  root.scale.set(scale, scale, scale);
  root.userData = { parts: parts, meta: { id: id, meshes: meshes, scale: scale,
      plan: spec.plan, research: RESEARCH[id] },
    idle: function (t) { anim.forEach(function (fn) { fn(t); }); } };
  return root;
}

function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }
function validateExpansion() {
  var errors = [];
  function count(list, key, val) {
    return list.filter(function (c) { return c[key] === val; }).length; }
  if (ROSTER.length !== 8) errors.push('roster != 8: ' + ROSTER.length);
  RARITIES.forEach(function (r) {
    if (count(ROSTER, 'rarity', r) !== 2) errors.push(r + ' != 2'); });
  if (count(ROSTER, 'type', 'Spell') < 1) errors.push('no Spell');
  if (count(ROSTER, 'type', 'Artefact') < 1) errors.push('no Artefact');
  var seen = {};
  CARDS.forEach(function (c) {
    if (seen[c.id]) errors.push('duplicate id ' + c.id); seen[c.id] = 1;
    var ratio = balanceRatio(c);
    if (ratio < 0.90 || ratio > 1.10)
      errors.push(c.id + ' ratio ' + ratio.toFixed(3) + ' outside 0.90-1.10');
    c.keywords.forEach(function (k) {
      if (KEYWORDS.indexOf(k) < 0) errors.push(c.id + ' bad keyword ' + k); });
    if (!RESEARCH[c.id]) errors.push(c.id + ' missing RESEARCH');
    if (!ART2D[c.id]) errors.push(c.id + ' missing ART2D');
    if (!MODEL_SPECS[c.id]) errors.push(c.id + ' missing MODEL_SPECS');
  });
  FUSIONS.forEach(function (f) {
    if (!byId[f.id]) errors.push('fusion card missing ' + f.id);
    if (f.recipe.length !== 2) errors.push('fusion recipe != 2'); });
  if (!HERO_POWERS.Etruscan) errors.push('missing hero power');
  if (!ARENAS.etruscan) errors.push('missing arena');
  if (!VOICES.Etruscan) errors.push('missing voice');
  return errors;
}

return { FACTIONS: FACTIONS, RARITIES: RARITIES, TYPES: TYPES,
  KEYWORDS: KEYWORDS, CARDS: CARDS, ROSTER: ROSTER, byId: byId,
  FUSIONS: FUSIONS, HERO_POWERS: HERO_POWERS, VOICES: VOICES, ARENAS: ARENAS,
  RESEARCH: RESEARCH, ART2D: ART2D, MODEL_SPECS: MODEL_SPECS,
  RARITY_SCALE: RARITY_SCALE, buildModel: buildModel,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  validateExpansion: validateExpansion };
});
