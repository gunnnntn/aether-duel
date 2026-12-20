// Aether Duel — expansion mythology: UGARITIC (8 cards).
// Plain script like data.js/arenas.js/models.js and the other myth-*.js
// modules: attaches window.AD.MYTH_UGARITIC in the browser, module.exports
// under Node. Coordinator integration:
//   CARDS    -> append to catalogue (fields match game/src/cards.js exactly:
//               id/slug,name,epithet,faction,rarity,type,cost,atk,hp,effect,
//               effectValue,fx,keywords,model,flavour,art,cardArt,artFocus,
//               legendaryArrival). Art paths are placeholders for panels the
//               coordinator still has to commission: assets/art/<slug>.jpg
//               (raw, flat 2D, no baked text), assets/cards/<slug>.jpg
//               (framed, UI-typeset text). See ART_SPECS + docs/myth-ugaritic.md.
//   FACTIONS -> merge into data.js FACTIONS (hero power included).
//   VOICES   -> merge into audio.js VOICES map (same {f,t} shape).
//   ARENAS   -> palette fields match arenas.js ARENAS entries exactly, plus
//               props/pillars notes; drop the palette in, place props per note.
//   FUSIONS  -> extra recipes into the existing 6-card fusion pool (no new
//               fusion card, so no extra art/rarity slot); same shape as
//               cards.js FUSIONS {id,recipe,minCombinedCost,energyCost}.
//   buildModel(slug, THREE) -> living procedural 3D model matching ART_SPECS,
//               same contract as models.js: THREE.Group base at y=0, faces +Z,
//               userData.idle(t), userData.parts, userData.meta. Or call
//               registerModels(registryObject) to add slug->builder entries.
//
// Roster: 8 cards = Common 2, Rare 2, Epic 2, Legendary 2;
// 6 Units + 1 Spell + 1 Artefact (the Rare pair, as in the base factions).
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in the doc).
//
// ANTI-DUPLICATION vs the parallel Canaanite set: this set is specifically
// the Ras Shamra tablet corpus, not generic Levantine/Biblical Canaan.
// Ugaritic vocalisations (Baʿlu, ʿAnatu, ʾAṯiratu, Kôṯaru-wa-Ḫasīsu),
// tablet-specific episodes (the two named clubs Yagarrish/Ayyamarri vs
// Yammu, the palace window on Mount Ṣapān/Saphon, ʿAnatu grinding Môtu),
// and slugs suffixed -ugarit where a Canaanite Baal/Anat could collide.
// Yammu, Môtu, ʾIlu, ʿAṯtartu, Dagan and Šapšu are deliberately NOT cards
// here (left to Canaanite); they appear only in flavour/epithet context.
// Depictions are dignified, no caricature, no sacred text baked into art,
// no gore trophies for ʿAnatu despite KTU 1.3's battle passage.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_UGARITIC = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  Ugaritic: { name: 'Ugarit', god: 'Baʿlu', color: '#3e7ea6',
    hero: { name: 'Suara dari Jendela Ṣapān', cost: 2,
      desc: '2 damage ke satu unit musuh; jika unit itu mati, hujan turun: sembuhkan kristalmu terlemah 1. Tanpa unit musuh: 2 damage ke kristal terlemah.' } }
};

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) per legendary
// and faction fallback, plus a short timbre note for the coordinator.
var VOICES = {
  'baalu-ugarit': { f: 92,  t: 'sawtooth', timbre: 'young storm baritone, thunder under the voice, rain hiss tail' },
  'anatu-ugarit': { f: 233, t: 'triangle', timbre: 'bright fierce alto, fast attack, bowstring snap overtone' },
  Ugaritic:       { f: 139, t: 'triangle', timbre: 'coastal, bronze-and-cedar, measured' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx: reuses existing engine keys where behaviour matches (firstStrike,
// reviveWeak, laneAura, zeusLane). New keys (spellSaphonWindow,
// artYagarrish, athiratuIntercede, anatuMot) are flagged in the doc for
// engine implementation, each with a nearest-existing fallback noted there.
var RAW = [
  ['maryannu-ugarit','Maryannu Ugarit','Kusir Perang Kerajaan','Ugaritic','Common','Unit',2,3,2,0.4,
    'Serangan pertama +1 damage','firstStrike',['buff'],'maryannu-chariot',0.44,
    'Dua kuda, satu busur, dan kota pelabuhan yang harus tetap berdiri.'],
  ['rapiu-ugarit','Rapiʾu Leluhur','Raja yang Diundang Pulang','Ugaritic','Common','Unit',2,2,3,0.6,
    'Bangkit lemah sekali','reviveWeak',['revive'],'rapiu-ancestor',0.38,
    'Ia menempuh tiga hari dari dunia bawah hanya untuk jamuan tujuh hari.'],
  ['jendela-saphon','Jendela Ṣapān','Celah Awan Istana Baʿlu','Ugaritic','Rare','Spell',3,0,0,6.6,
    '2 damage ke satu jalur, tarik 1 kartu','spellSaphonWindow',['draw'],'spell-saphon-window',0.42,
    'Baʿlu menolak jendela itu dua kali. Lalu ia sendiri yang mengguntur membukanya.'],
  ['gada-yagarrish','Yagarrish & Ayyamarri','Dua Gada Penakluk Yammu','Ugaritic','Rare','Artefact',4,0,0,8.2,
    'Unit Ugarit +1 ATK','artYagarrish',['buff'],'artefact-twin-clubs',0.46,
    'Gada pertama mengguncang Yammu. Gada kedua menjatuhkannya.'],
  ['athiratu','ʾAṯiratu','Nyonya Laut, Ibu Para Dewa','Ugaritic','Epic','Unit',5,3,6,2.6,
    'Sembuhkan kristal 3, unit segaris +1 HP','athiratuIntercede',['heal','buff'],'athiratu-matriarch',0.36,
    'Tanpa kata-katanya kepada ʾIlu, Baʿlu tetap raja tanpa istana.'],
  ['kotharu','Kôṯaru-wa-Ḫasīsu','Terampil dan Bijaksana','Ugaritic','Epic','Unit',5,4,5,2.2,
    'Tempa: unit segaris +1 ATK','laneAura',['buff'],'kotharu-smith',0.40,
    'Bengkelnya jauh di Kaphtor dan Memphis. Karyanya menentukan takhta.'],
  ['baalu-ugarit','Baʿlu Haddu','Penunggang Awan Ṣapān','Ugaritic','Legendary','Unit',8,7,6,4.2,
    'Suara suci: 3 damage ke satu jalur','zeusLane',['poison'],'baalu-storm',0.34,
    'Laut dikalahkan, istana berdiri, hujan kembali ke ladang.'],
  ['anatu-ugarit','ʿAnatu','Perawan Pejuang, Pembalas Baʿlu','Ugaritic','Legendary','Unit',7,6,5,4.0,
    'Terbang; hakimi: bunuh unit HP<=2','anatuMot',['flying','execute'],'anatu-warrior',0.34,
    'Môtu memotong, membakar, menggiling — ʿAnatu yang melakukannya padanya.']
];

var CARDS = RAW.map(function (r) {
  return { id: r[0], slug: r[0], name: r[1], epithet: r[2], faction: r[3],
    rarity: r[4], type: r[5], cost: r[6], atk: r[7], hp: r[8],
    effectValue: r[9], effect: r[10], fx: r[11], keywords: r[12],
    model: r[13], artFocus: { x: 0.5, y: r[14] }, flavour: r[15],
    art: 'assets/art/' + r[0] + '.jpg',
    cardArt: 'assets/cards/' + r[0] + '.jpg',
    legendaryArrival: r[4] === 'Legendary' };
});
var byId = {}; CARDS.forEach(function (c) { byId[c.id] = c; });

// Cross-mythology fusion recipes (2) into the existing fusion pool.
var FUSIONS = [
  { id: 'griffin-badai',   recipe: ['maryannu-ugarit', 'pegasus'], minCombinedCost: 5, energyCost: 1, note: 'Ugaritic x Olympus: chariot team + winged horse' },
  { id: 'ksatria-eclipse', recipe: ['rapiu-ugarit', 'charon'],     minCombinedCost: 7, energyCost: 1, note: 'Ugaritic x Underworld: deified ancestor + ferryman of the dead' }
];

// Arena theme spec. Palette fields match arenas.js ARENAS entries exactly
// (sky/fog/hemi/sun/fill/stone/marble/rock/trim/trimEmissive/rune/heart/
// heartEmissive/flame/flameLight/clouds/cloudOpacity/ambient/pillarH/lintel)
// so the coordinator can drop them into that table; `props`/`pillars` say
// what to build on the existing rim/plinth system (pillars stay on the rim
// following the lanes, plinths sunk into the floor, never in a lane or in
// front of a crystal — same seating rules as arenas.js header).
var ARENAS = {
  saphon: {
    id: 'saphon', name: 'Istana Baʿlu di Gunung Ṣapān', unlock: 'Menang melawan kubu Ugarit',
    sky: { low: [0.16, 0.24, 0.34], mid: [0.38, 0.52, 0.62], top: [0.72, 0.80, 0.82],
           sunDir: [-0.55, 0.38, -0.74], sunCol: [0.92, 0.96, 1.0] },
    fog: { color: 0x44586a, near: 40, far: 128 },
    hemi: [0xd8e6f0, 0x2e3a34, 1.02],
    sun: [0xeaf2ff, 2.9, -22, 26, -24], fill: [0x7fb8c8, 0.5],
    stone: { h: 205, s: 12, l: 44 }, marble: '#5a6a72', rock: { h: 210, s: 16, l: 32 },
    trim: 0xc9a24a, trimEmissive: 0x4a3205, rune: '150,210,240',
    heart: 0x6fc3e8, heartEmissive: 0x1e7ab8, flame: 0xffb45e, flameLight: 0xffc078,
    clouds: 0xe4ecf0, cloudOpacity: 0.62, ambient: 'wisps', pillarH: 1.14, lintel: true,
    props: ['cedar palace facade with ONE open window behind opponent crystals (silver/gold/lapis trim, storm light + rain shaft through the window)',
            'sea horizon band below mountain silhouettes on the far rim (stele mountain-over-sea base motif)',
            'two crossed club standards flanking the lintel, names typeset by UI only, never baked',
            'cedar beams + lapis inlay bands on pillar shafts; rain streak particles in Badai lane only'],
    pillars: 'pale limestone like the Baal stele, cedar-brown + lapis trim, gold capitals, braziers with warm flame against cold storm light; lintel frames the palace window'
  }
};
var ARENA_LIST = ['saphon'].map(function (id) {
  var a = ARENAS[id]; return { id: a.id, name: a.name, unlock: a.unlock };
});

// ---- balance helpers (same formula as cards.js) ----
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
function validate() {
  var problems = [], seen = {}, counts = { Common: 0, Rare: 0, Epic: 0, Legendary: 0,
    Unit: 0, Spell: 0, Artefact: 0 };
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    counts[c.rarity]++; counts[c.type]++;
  });
  if (CARDS.length !== 8) problems.push('roster not 8');
  if (counts.Common !== 2 || counts.Rare !== 2 || counts.Epic !== 2 || counts.Legendary !== 2)
    problems.push('rarity split wrong ' + JSON.stringify(counts));
  if (counts.Spell !== 1 || counts.Artefact !== 1 || counts.Unit !== 6)
    problems.push('type split wrong ' + JSON.stringify(counts));
  return problems;
}

// ---- 2D art specs: canonical form per card, anti-AI-slop rules apply
// (one clear subject, correct anatomy/hands/weapons, one light source,
// restrained glow, text typeset by UI never baked). `canonical` = what the
// sources actually show/say; `avoid` = the generic-Canaanite/fantasy drift
// that would duplicate the parallel set or falsify the Ugaritic form.
var ART_SPECS = {
  'maryannu-ugarit': {
    pose: 'light two-horse chariot at gallop, driver with reins + archer drawing composite bow, three-quarter view',
    canonical: 'maryannu = elite chariot-warrior class attested in Ugarit texts; light spoked-wheel chariot, paired horses, bronze scale armour',
    palette: 'bronze, cedar brown, undyed linen, sea-blue sash',
    avoid: 'Roman quadriga, four horses, steel plate armour, scythed wheels' },
  'rapiu-ugarit': {
    pose: 'deified royal ancestor in long robe stepping from a chariot at a threshing-floor banquet, translucent shade, cup raised',
    canonical: 'rpʾum (Rapiʾūma): deified royal ancestors invited by chariot to a seven-day banquet (KTU 1.20-1.22); under Šapšu in the netherworld (KTU 1.6 VI)',
    palette: 'pale gold, ash grey, deep lapis shadow',
    avoid: 'biblical giant Rephaim, skeleton, zombie horror' },
  'jendela-saphon': {
    pose: 'cedar palace wall on a mountain summit, one window bursting open, storm light and rain shaft pouring through onto green fields below, sea beyond',
    canonical: 'KTU 1.4: Kôṯaru proposes a window, Baʿlu refuses twice then relents and thunders it open, sending his voice/rain through it; palace of cedar, silver, gold, lapis on Ṣapān',
    palette: 'cedar, silver, lapis, storm grey, first green',
    avoid: 'generic lightning bolt icon, Greek temple, stained glass' },
  'gada-yagarrish': {
    pose: 'two named war-clubs crossed on a cedar stand, one plain bronze, one gold-banded, sea-foam and storm cloud behind',
    canonical: 'KTU 1.2 IV: Kôṯaru fashions and names two clubs — Yagarrish (Expeller/Chaser) strikes Yammu shoulder/chest, Ayyamarri (Driver) strikes his head and fells him',
    palette: 'bronze, gold, dark cedar, sea foam',
    avoid: 'Mjolnir-like hammer, single mace, axe (some retellings say axe; tablets: clubs)' },
  'athiratu': {
    pose: 'dignified matriarch at the sea shore, spindle in hand, long robe, gold pendant with branch/tree motif, two ibex flanking a stylised tree behind her',
    canonical: 'ʾAṯiratu, consort of ʾIlu, "creatress/mother of the gods", rbt ʾaṯrt ym "Lady Athirat of the Sea" (ym reading disputed); intercedes for Baʿlu palace (KTU 1.4); spindle-bearer; tree+ibex / gold-pendant iconography proposed, not certain',
    palette: 'murex purple, gold, sea green, ivory',
    avoid: 'nude fertility figurine literalism, biblical Asherah pole as the card subject, young maiden' },
  'kotharu': {
    pose: 'divine smith-architect at bellows and tongs, casting silver and pouring gold, cedar beams and a composite bow on the bench, palace model beside him',
    canonical: 'kṯr w ḫss "Skilful-and-Wise": makes the two clubs (KTU 1.2), gifts for ʾAṯiratu and Baʿlu palace (KTU 1.4), the bow of Aqhat (KTU 1.17); workshops in Kaphtor and Memphis (Ḥkpt); no canonical portrait survives — face/dress is labelled invention',
    palette: 'forge orange restrained, bronze, silver, cedar',
    avoid: 'Hephaestus clone, dwarf, modern forge, Ptah skullcap as identity claim' },
  'baalu-ugarit': {
    pose: 'striding storm god, raised right hand brandishing club, left hand holding lightning spear point-down whose shaft sprouts vegetation, standing over mountain-and-sea base',
    canonical: 'Baal-with-Thunderbolt stele (Louvre AO 15775, Ras Shamra acropolis, uninscribed — identification by emblems): horned conical helmet, braided locks, beard, striped kilt, wide belt with curved dagger; rkb ʿrpt "Rider/Charioteer of the Clouds", Baʿlu of Ṣapān',
    palette: 'pale limestone light, bronze, storm blue-grey, vegetation green accent',
    avoid: 'bull mount under his feet (stele base is mountains over sea, not a bull), Zeus beard/robe, generic Canaanite Baal of Peor imagery' },
  'anatu-ugarit': {
    pose: 'winged warrior goddess mid-stride, atef crown, spear and shield, sword at sash, bow on back, murex-purple sash, storm field behind',
    canonical: 'ʿnt (ʿAnatu), btlt ʿnt "Virgin Anat", warrior/huntress with sword and bow, Baʿlu sister and ally (consort claim disputed — do not depict as wife); winged in Ugaritic texts and Ugarit ivory tradition; inscribed atef-crown images are Egyptian; destroys Môtu by cutting/winnowing/burning/grinding (KTU 1.6)',
    palette: 'murex purple, bronze, ivory wings, storm grey',
    avoid: 'gore trophies (heads/hands), sexualised armour, Athena helmet/owl, Astarte horse-and-chariot identity' }
};

// ---- 3D model specs: archetype + colours + accessories per card.
// Colours follow ART_SPECS so the emerged form matches the painted panel.
var MODEL_SPECS = {
  'maryannu-ugarit': { archetype: 'chariot', skin: 0xc89878, garment: 0x8a6a4a, hair: 0x2a2018, horse: 0x6a4a32, bulk: 1.0, accessories: ['chariot', 'horses2', 'compositeBow', 'scaleArmour'] },
  'rapiu-ugarit':    { archetype: 'humanoid', skin: 0xd8c8a8, garment: 0x4a5468, hair: 0xb8b0a0, bulk: 0.95, ghost: true, accessories: ['robe', 'cup', 'crownBand'] },
  'jendela-saphon':  { archetype: 'spell-window', cedar: 0x6a4a30, silver: 0xc8ccd4, lapis: 0x2e4a8a, rain: 0x9fd4f0 },
  'gada-yagarrish':  { archetype: 'artefact-twin-clubs', bronze: 0xa87a3c, gold: 0xd9a83f, cedar: 0x4a3428 },
  'athiratu':        { archetype: 'humanoid', skin: 0xd8a888, garment: 0x5e2e4e, hair: 0x3a2a22, female: true, bulk: 1.0, accessories: ['spindle', 'pendantTree', 'robe', 'ibexPair'] },
  'kotharu':         { archetype: 'humanoid', skin: 0xb88868, garment: 0x5a4632, hair: 0x241c18, bulk: 1.15, accessories: ['tongs', 'hammer', 'bellows', 'bowBench'] },
  'baalu-ugarit':    { archetype: 'humanoid', skin: 0xc89878, garment: 0x7a5a3a, hair: 0x2e241e, bulk: 1.22, accessories: ['hornedHelmet', 'clubRaised', 'lightningSpear', 'daggerBelt', 'mountainSeaBase'] },
  'anatu-ugarit':    { archetype: 'humanoid', skin: 0xdca888, garment: 0x6e2e52, hair: 0x1e1614, female: true, bulk: 1.05, accessories: ['atefCrown', 'wings', 'spear', 'shield', 'swordSash', 'bowBack'] }
};

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, lathe robes, tube reins/branches, layered feather wings;
// no boxes anywhere). THREE is passed in.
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
  var BRONZE = mat(0xa87a3c, { metal: 0.8, rough: 0.38 });
  var STEEL = mat(0xb8c2cc, { metal: 0.85, rough: 0.3 });
  var CEDAR = mat(0x6a4a30, { rough: 0.85 });
  var DARK = mat(0x241e1a, { rough: 0.8 });

  function wings(p, color, scale) {
    var out = [];
    [-1, 1].forEach(function (s) {
      var w = grp(p, s * 0.16, 1.28, -0.14);
      var fm = mat(color, { rough: 0.9 });
      for (var i = 0; i < 7; i++) {
        var f = i / 6;
        ell(w, fm, s * (0.22 + f * 0.62), 0.34 - f * 0.30, -0.05 - f * 0.10,
            0.34 - f * 0.10, 0.075, 0.16, 0, s * 0.35, s * (0.75 - f * 0.55));
        ell(w, fm, s * (0.16 + f * 0.48), 0.16 - f * 0.34, -0.10 - f * 0.08,
            0.28 - f * 0.08, 0.065, 0.14, 0, s * 0.3, s * (0.45 - f * 0.5));
      }
      w.scale.setScalar(scale || 1); out.push(w);
      sway(w, 'z', 0.10, 1.7, s > 0 ? 0 : 0.4);
    });
    parts.wingL = out[0]; parts.wingR = out[1]; return out;
  }

  // Shared humanoid: lathe robe/kilt, ellipsoid torso/head, tapered limbs.
  // Pose language per card is set by the branch that calls it (arm angles
  // via shoulder groups in parts.armL/armR for idle sway).
  function humanoid(p, o) {
    var skin = mat(o.skin, { rough: 0.6, opacity: o.ghost ? 0.82 : 1 });
    var cloth = mat(o.garment, { rough: 0.85, opacity: o.ghost ? 0.85 : 1 });
    var hairM = mat(o.hair, { rough: 0.9 });
    var b = o.bulk || 1;
    var g = grp(p, 0, 0, 0);
    if (o.robe) lathe(g, [[0.34,0],[0.30,0.35],[0.20,0.85],[0.17,1.05]], cloth, 0, 0, 0, b);
    else { // striped kilt + legs (stele dress for Baʿlu, warrior dress else)
      lathe(g, [[0.26,0.52],[0.24,0.78],[0.19,1.02]], cloth, 0, 0, 0, b);
      [-1,1].forEach(function (s) {
        seg(g, s*0.11*b, 0.62, 0, s*0.14*b, 0.30, s > 0 ? 0.10 : -0.06, 0.075*b, skin);
        seg(g, s*0.14*b, 0.30, s > 0 ? 0.10 : -0.06, s*0.15*b, 0.03, s > 0 ? 0.16 : -0.02, 0.06*b, skin);
        ell(g, skin, s*0.15*b, 0.03, (s > 0 ? 0.20 : 0.02), 0.07, 0.035, 0.12);
      });
    }
    ell(g, o.armour ? BRONZE : skin, 0, 1.22, 0, 0.24*b, 0.30*b, 0.17*b); // torso
    ell(g, cloth, 0, 1.02, 0, 0.23*b, 0.07, 0.18*b); // wide belt/sash
    var head = grp(g, 0, 1.66, 0);
    ell(head, skin, 0, 0, 0, 0.145*b, 0.17*b, 0.15*b);
    ell(head, hairM, 0, 0.07, -0.05, 0.155*b, 0.15*b, 0.15*b); // hair mass
    ell(head, skin, 0, -0.02, 0.07, 0.125*b, 0.14*b, 0.11*b); // face
    if (o.beard) ell(head, hairM, 0, -0.15, 0.08, 0.11*b, 0.14*b, 0.08*b);
    [-1,1].forEach(function (s) { // braided locks over shoulders
      tube(head, [[s*0.13,0.05,-0.02],[s*0.17,-0.18,0.05],[s*0.16,-0.38,0.10]], 0.035, hairM);
    });
    parts.head = head; sway(head, 'y', 0.07, 0.8);
    var arms = {};
    [-1,1].forEach(function (s) {
      var sh = grp(g, s*0.24*b, 1.42, 0);
      seg(sh, 0, 0, 0, s*0.16, -0.30, 0.06, 0.065*b, skin);
      seg(sh, s*0.16, -0.30, 0.06, s*0.20, -0.52, 0.16, 0.055*b, skin);
      ell(sh, skin, s*0.20, -0.54, 0.17, 0.06, 0.07, 0.06); // hand
      arms[s < 0 ? 'armL' : 'armR'] = sh;
      sway(sh, 'x', 0.05, 1.1, s > 0 ? 0.5 : 0);
    });
    parts.armL = arms.armL; parts.armR = arms.armR;
    bob(g, 0.02, 1.4);
    return g;
  }
  function club(p, x, y, z, rz, material) {
    var g = grp(p, x, y, z, 0, 0, rz);
    seg(g, 0, -0.34, 0, 0, 0.18, 0, 0.045, CEDAR);
    ell(g, material, 0, 0.34, 0, 0.11, 0.20, 0.11);
    mesh(g, TOR, GOLD, 0, 0.16, 0, 0.075, 0.075, 0.075, Math.PI/2);
    return g;
  }
  function spear(p, x, y, z, rz, tipMat) {
    var g = grp(p, x, y, z, 0, 0, rz);
    seg(g, 0, -0.75, 0, 0, 0.75, 0, 0.03, CEDAR);
    mesh(g, CONE, tipMat || STEEL, 0, 0.92, 0, 0.07, 0.34, 0.07);
    return g;
  }
  function bow(p, x, y, z, ry) {
    var g = grp(p, x, y, z, 0, ry || 0, 0);
    tube(g, [[0,0.55,0],[0.16,0.28,0],[0.20,0,0],[0.16,-0.28,0],[0,-0.55,0]], 0.028, CEDAR);
    seg(g, 0, 0.55, 0, 0, -0.55, 0, 0.008, DARK);
    return g;
  }
  function horse(p, x, z, color) {
    var g = grp(p, x, 0, z);
    var hm = mat(color, { rough: 0.8 });
    ell(g, hm, 0, 0.78, 0, 0.30, 0.30, 0.62);
    seg(g, 0, 0.95, 0.45, 0, 1.28, 0.78, 0.14, hm); // neck
    ell(g, hm, 0, 1.34, 0.92, 0.13, 0.16, 0.30, 0.5); // head
    [-1,1].forEach(function (s) {
      mesh(g, CONE, hm, s*0.07, 1.52, 0.78, 0.04, 0.14, 0.04); // ears
      seg(g, s*0.16, 0.62, 0.38, s*0.17, 0.06, 0.52, 0.06, hm);
      seg(g, s*0.16, 0.62, -0.38, s*0.17, 0.06, -0.52, 0.06, hm);
    });
    tube(g, [[0,1.05,-0.58],[0.05,0.7,-0.78],[0,0.35,-0.72]], 0.05, DARK); // tail
    tube(g, [[0,1.42,0.72],[0,1.15,0.42],[0,0.98,0.18]], 0.055, DARK); // mane
    bob(g, 0.03, 2.2, x);
    return g;
  }

  if (id === 'baalu-ugarit') {
    // Stele pose: club raised right, vegetation-lightning spear left
    // point-down, horned conical helmet, mountain-over-sea base. No bull.
    var base = grp(root, 0, 0, 0);
    [-0.4, 0, 0.4].forEach(function (x, i) {
      mesh(base, CONE, mat(0x5a6a72, { rough: 0.9 }), x, 0.14, -0.1, 0.34, 0.30, 0.30);
    });
    ell(base, mat(0x2e6a8a, { rough: 0.4 }), 0, 0.05, 0.28, 0.62, 0.07, 0.24); // sea band
    var g = humanoid(root, { skin: spec.skin, garment: spec.garment, hair: spec.hair, bulk: spec.bulk, beard: true });
    g.position.y = 0.24;
    var helm = grp(parts.head, 0, 0.14, 0);
    mesh(helm, CONE, BRONZE, 0, 0.14, 0, 0.17, 0.36, 0.17);
    [-1,1].forEach(function (s) {
      tube(helm, [[s*0.10,0.02,0.06],[s*0.24,0.10,0.08],[s*0.30,0.26,0.04]], 0.035, GOLD); // bull horns
    });
    parts.armR.rotation.z = -2.5; // raised club arm
    club(parts.armR, 0.20, -0.54, 0.17, 0.4, BRONZE);
    parts.armL.rotation.z = 0.55;
    var sp = spear(parts.armL, -0.20, -0.54, 0.17, Math.PI, mat(0xffe9a8, { emissive: 0xffc94a, ei: 0.9 }));
    tube(sp, [[0,0.55,0],[0.14,0.78,0],[0.22,0.98,0]], 0.02, mat(0x5e9a4a, { rough: 0.8 })); // sprouting shaft
    ell(sp, mat(0x6aa854, { rough: 0.8 }), 0.24, 1.0, 0, 0.07, 0.04, 0.03, 0, 0, 0.6);
    seg(g, 0.16, 1.02, 0.16, 0.30, 0.84, 0.18, 0.03, GOLD); // curved dagger at belt
    particles(root, 42, 0x9fd4f0, 0.045, 0.75, 1.9, 0.25); // rain
  } else if (id === 'anatu-ugarit') {
    var g2 = humanoid(root, { skin: spec.skin, garment: spec.garment, hair: spec.hair, bulk: spec.bulk, armour: true });
    wings(g2, 0xe8e0d0, 1.05);
    var atef = grp(parts.head, 0, 0.16, 0);
    ell(atef, mat(0xf0ead8, { rough: 0.7 }), 0, 0.20, 0, 0.11, 0.24, 0.11); // atef crown body
    mesh(atef, TOR, GOLD, 0, 0.02, 0, 0.14, 0.14, 0.14, Math.PI/2);
    [-1,1].forEach(function (s) {
      ell(atef, mat(0xc86a8a, { rough: 0.8 }), s*0.15, 0.22, -0.02, 0.05, 0.22, 0.03, 0, 0, s*0.25); // feathers
    });
    parts.armR.rotation.z = -1.9;
    spear(parts.armR, 0.20, -0.54, 0.17, 0.25);
    var shield = ell(parts.armL, BRONZE, -0.30, -0.42, 0.22, 0.30, 0.38, 0.07);
    ell(parts.armL, GOLD, -0.30, -0.42, 0.30, 0.09, 0.09, 0.05);
    seg(g2, -0.18, 1.02, 0.14, -0.34, 0.72, 0.16, 0.035, STEEL); // sword at sash
    bow(g2, 0.10, 1.30, -0.24, 0.5); // bow on back (Aqhat bow motif)
    particles(root, 26, 0xe8b8d0, 0.04, 0.7, 1.7, 0.3);
  } else if (id === 'athiratu') {
    var g3 = humanoid(root, { skin: spec.skin, garment: spec.garment, hair: spec.hair, bulk: spec.bulk, robe: true });
    ell(g3, GOLD, 0, 1.38, 0.18, 0.09, 0.11, 0.035); // gold pendant
    tube(g3, [[0,1.34,0.22],[0,1.44,0.23],[0.05,1.52,0.23]], 0.012, mat(0x5e9a4a, {})); // branch motif
    parts.armR.rotation.z = -0.7;
    seg(parts.armR, 0.20, -0.54, 0.17, 0.26, -0.95, 0.22, 0.018, CEDAR); // spindle
    ell(parts.armR, mat(0xf0ead8, { rough: 0.9 }), 0.24, -0.78, 0.20, 0.06, 0.09, 0.06);
    // stylised tree + ibex pair behind (proposed iconography, doc-flagged)
    var tree = grp(root, 0, 0, -0.55);
    tube(tree, [[0,0,0],[0.03,0.6,0],[0,1.05,0]], 0.06, CEDAR);
    [-1,0,1].forEach(function (s) {
      tube(tree, [[0,1.0,0],[s*0.34,1.35,0],[s*0.44,1.62,0]], 0.035, CEDAR);
      ell(tree, mat(0x4a7a4e, { rough: 0.9 }), s*0.46, 1.68, 0, 0.20, 0.14, 0.14);
    });
    [-1,1].forEach(function (s) {
      var ib = grp(root, s*0.62, 0, -0.35);
      ell(ib, mat(0x9a8266, { rough: 0.9 }), 0, 0.42, 0, 0.16, 0.20, 0.34);
      ell(ib, mat(0x9a8266, { rough: 0.9 }), -s*0.05, 0.72, 0.30, 0.10, 0.13, 0.16);
      tube(ib, [[-s*0.05,0.82,0.26],[-s*0.02,1.02,0.10],[s*0.06,0.92,-0.08]], 0.03, DARK); // curved horn
      [-0.18,0.18].forEach(function (z) { seg(ib, 0, 0.30, z, 0, 0.03, z, 0.04, mat(0x9a8266, {})); });
    });
    ell(root, mat(0x2e6a8a, { rough: 0.4 }), 0, 0.04, 0.42, 0.70, 0.06, 0.22); // sea shore
  } else if (id === 'kotharu') {
    var g4 = humanoid(root, { skin: spec.skin, garment: spec.garment, hair: spec.hair, bulk: spec.bulk, beard: true });
    parts.armR.rotation.z = -1.2;
    seg(parts.armR, 0.20, -0.54, 0.17, 0.34, -0.72, 0.24, 0.03, CEDAR); // hammer handle
    ell(parts.armR, STEEL, 0.38, -0.76, 0.26, 0.13, 0.09, 0.09);
    parts.armL.rotation.z = 0.8;
    seg(parts.armL, -0.20, -0.54, 0.17, -0.40, -0.78, 0.30, 0.02, STEEL); // tongs
    seg(parts.armL, -0.20, -0.54, 0.17, -0.32, -0.82, 0.34, 0.02, STEEL);
    var forge = grp(root, 0.55, 0, 0.45);
    lathe(forge, [[0.30,0],[0.34,0.22],[0.24,0.42]], mat(0x6a5a4a, { rough: 0.95 }), 0, 0, 0, 1);
    ell(forge, mat(0xff8a3c, { emissive: 0xff6a1e, ei: 1.2 }), 0, 0.44, 0, 0.20, 0.08, 0.20);
    ell(root, mat(0x8a6a4a, { rough: 0.9 }), -0.58, 0.30, 0.30, 0.30, 0.30, 0.20); // bellows body
    seg(root, -0.58, 0.55, 0.30, -0.58, 0.85, 0.30, 0.035, CEDAR);
    bow(root, -0.62, 0.75, -0.25, 0.9); // Aqhat bow on bench
    particles(root, 30, 0xffb45e, 0.04, 0.6, 1.5, 0.4); // forge sparks
  } else if (id === 'rapiu-ugarit') {
    var g5 = humanoid(root, { skin: spec.skin, garment: spec.garment, hair: spec.hair, bulk: spec.bulk, robe: true, ghost: true, beard: true });
    mesh(parts.head, TOR, GOLD, 0, 0.12, 0, 0.15, 0.15, 0.15, Math.PI/2 - 0.25); // crown band
    parts.armR.rotation.z = -1.0;
    lathe(parts.armR, [[0.02,0],[0.07,0.05],[0.09,0.14]], GOLD, 0.22, -0.62, 0.20, 1); // banquet cup
    ell(root, mat(0xc9a24a, { rough: 0.9 }), 0, 0.03, 0.30, 0.66, 0.05, 0.30); // threshing floor
    particles(root, 24, 0xd8e4f0, 0.04, 0.65, 1.6, 0.2);
  } else if (id === 'maryannu-ugarit') {
    horse(root, -0.42, 0.55, spec.horse);
    horse(root, 0.42, 0.55, 0x7a5638);
    var cab = grp(root, 0, 0, -0.45);
    lathe(cab, [[0.52,0.35],[0.56,0.62],[0.50,0.92]], CEDAR, 0, 0, 0, 1); // chariot cab shell
    mesh(cab, TOR, GOLD, 0, 0.92, 0, 0.50, 0.50, 0.50, Math.PI/2);
    [-1,1].forEach(function (s) {
      var wheel = grp(cab, s*0.58, 0.42, -0.05);
      mesh(wheel, TOR, CEDAR, 0, 0, 0, 0.42, 0.42, 0.42, 0, Math.PI/2);
      for (var i = 0; i < 6; i++) {
        var a = i * Math.PI / 3;
        seg(wheel, 0, 0, 0, 0, Math.sin(a)*0.40, Math.cos(a)*0.40, 0.025, CEDAR);
      }
      sway(wheel, 'x', 0.0, 1); anim.push(function (t) { wheel.rotation.x = t * 2.4; });
      tube(root, [[s*0.30,1.05,-0.25],[s*0.40,1.25,0.35],[s*0.42,1.34,0.95]], 0.015, DARK); // reins
    });
    var driver = humanoid(cab, { skin: spec.skin, garment: 0x3e6a8a, hair: spec.hair, bulk: 0.92, armour: true });
    driver.position.set(-0.20, 0.55, -0.05); driver.scale.setScalar(0.82);
    var archer = humanoid(cab, { skin: spec.skin, garment: spec.garment, hair: spec.hair, bulk: 0.92, armour: true });
    archer.position.set(0.22, 0.55, -0.05); archer.scale.setScalar(0.82);
    bow(archer, 0.34, 1.25, 0.22, -0.4);
    bob(cab, 0.025, 2.4);
  } else if (id === 'jendela-saphon') {
    var wall = grp(root, 0, 0, -0.15);
    lathe(wall, [[0.85,0],[0.80,0.7],[0.72,1.5],[0.66,2.05]], mat(spec.cedar, { rough: 0.9 }), 0, 0, 0, 1);
    mesh(wall, TOR, mat(spec.lapis, { rough: 0.5 }), 0, 1.95, 0, 0.68, 0.68, 0.68, Math.PI/2);
    mesh(wall, TOR, GOLD, 0, 1.55, 0, 0.74, 0.74, 0.74, Math.PI/2);
    var win = grp(wall, 0, 1.35, 0.62); // the one open window
    ell(win, mat(0xfff2c8, { emissive: 0xffd97a, ei: 1.3 }), 0, 0, 0, 0.30, 0.42, 0.08);
    mesh(win, TOR, mat(spec.silver, { metal: 0.8, rough: 0.35 }), 0, 0, 0.04, 0.34, 0.46, 0.34);
    [-1,1].forEach(function (s) { // shutters thrown open
      ell(win, CEDAR, s*0.44, 0, -0.06, 0.16, 0.40, 0.04, 0, s*0.8, 0);
    });
    sway(win, 'z', 0.03, 1.2);
    mesh(root, CONE, mat(0x5a6a72, { rough: 0.95 }), 0, 0.22, -0.35, 0.95, 0.55, 0.80); // summit
    ell(root, mat(0x2e6a8a, { rough: 0.4 }), 0, 0.04, 0.55, 0.80, 0.06, 0.26); // sea below
    particles(root, 46, spec.rain, 0.04, 0.85, 2.0, 0.15); // rain through window
  } else if (id === 'gada-yagarrish') {
    var stand = grp(root, 0, 0, 0);
    lathe(stand, [[0.42,0],[0.30,0.18],[0.16,0.55],[0.22,0.72]], CEDAR, 0, 0, 0, 1);
    var c1 = club(stand, -0.22, 1.15, 0.05, 0.55, mat(spec.bronze, { metal: 0.8, rough: 0.38 }));
    var c2 = club(stand, 0.22, 1.15, -0.05, -0.55, mat(spec.gold, { metal: 0.85, rough: 0.3 }));
    sway(c1, 'z', 0.04, 1.3); sway(c2, 'z', 0.04, 1.3, 0.6);
    ell(root, mat(0x2e6a8a, { rough: 0.4 }), 0, 0.04, 0.40, 0.68, 0.06, 0.24); // subdued sea
    particles(root, 22, 0x9fd4f0, 0.04, 0.6, 1.7, 0.3);
  }

  root.userData.parts = parts;
  root.userData.meta = { id: id, model: card.model, rarity: card.rarity,
    emergence: emergenceFor(card) };
  root.userData.idle = function (t) {
    for (var i = 0; i < anim.length; i++) anim[i](t);
  };
  return root;
}
function registerModels(registry) {
  CARDS.forEach(function (c) {
    registry[c.id] = function (THREE) { return buildModel(c.id, THREE); };
  });
  return registry;
}

return {
  FACTIONS: FACTIONS, VOICES: VOICES, CARDS: CARDS, byId: byId,
  FUSIONS: FUSIONS, ARENAS: ARENAS, ARENA_LIST: ARENA_LIST,
  ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate,
  buildModel: buildModel, registerModels: registerModels
};
});
