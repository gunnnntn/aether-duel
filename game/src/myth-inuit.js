// Aether Duel — expansion mythology: Inuit (8 cards).
// Plain script like data.js/arenas.js/models.js: attaches window.AD.MYTH_INUIT
// in the browser, module.exports under Node. Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js exactly).
//   FACTION -> merge into data.js FACTIONS (hero power included).
//   VOICES  -> merge into audio.js VOICES map ({f,t} shape).
//   ARENA   -> palette fields match arenas.js ARENAS entries exactly, plus
//              props/pillars notes for the builder.
//   FUSIONS -> extra recipes into the existing 6-card fusion pool (no new
//              fusion cards, so no extra art/rarity slots).
//   buildModel(id, THREE) -> living procedural 3D model matching the 2D art
//              spec, same contract as models.js: THREE.Group base at y=0,
//              faces +Z, userData.idle(t), userData.parts, userData.meta.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every card ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-inuit.md). Split: Common 2 / Rare 2 / Epic 2 / Legendary 2;
// 6 Units + 1 Spell + 1 Artefact (spell+artefact sit at Rare).
//
// RESPECT / LIVING CULTURE: Inuit are living peoples across Inuit Nunangat,
// Greenland and Alaska; stories, names and forms vary by community and
// language. This set uses widely published, non-ceremonial story figures,
// dignified forms, and NO invented sacred regalia, NO copied kakiniit
// (tattoo) patterns, NO totem poles / feather headdresses (not Inuit), NO
// caricature, and no child depicted being taken by Qalupalik/Ijiraq.
// Regional names are noted (Sedna/Sanna/Nuliajuk, Nanook/Nanuq,
// Qalupalik/Qallupilluit). See docs/myth-inuit.md before generating art;
// Inuit cultural consultation is recommended before any commercial release.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_INUIT = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTION = {
  Inuit: { name: 'Inuit', god: 'Sedna', color: '#6fd3c8',
    hero: { name: 'Sisir Rambut Sedna', cost: 2,
      desc: 'Tenangkan laut: sembuhkan kristalmu terlemah 2 dan unitmu terlemah +1 HP. Tanpa unit: sembuhkan kristal 3.' } }
};

var VOICES = {
  sedna:  { f: 196, t: 'sine',     timbre: 'calm deep-water alto, slow, sorrowful not monstrous; soft comb-through-water shimmer' },
  nanook: { f: 73,  t: 'triangle', timbre: 'very low bear rumble, patient, breathy; no roar caricature' },
  Inuit:  { f: 147, t: 'sine',     timbre: 'quiet Arctic air, restrained, drum-skin low pulse' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses existing engine keys where behaviour matches; new keys
// (spellAqsarniit, artQulliq, akhlutShift, sednaRelease, nanookHunt) are
// flagged in docs with nearest existing fallback for the coordinator.
var RAW = [
  ['ijiraq','Ijiraq','Yang Menyembunyikan Jalan','Inuit','Common','Unit',2,2,3,0.8,
    'Sesat: pindah jalur sekali','moveOnce',['move'],'ijiraq-caribou',0.42,
    'Kau melihatnya di sudut mata. Saat menoleh, tundra sudah berubah.'],
  ['qiqirn','Qiqirn','Anjing Botak Baffin','Inuit','Common','Unit',2,3,2,0.6,
    'Kehadirannya: musuh segaris -1 ATK','sirenAura',['buff'],'qiqirn-dog',0.46,
    'Bukan gonggongannya yang ditakuti. Kehadirannya saja cukup.'],
  ['aqsarniit','Aqsarniit','Pemain Bola di Langit','Inuit','Rare','Spell',3,0,0,6.6,
    'Bekukan 1 unit musuh, tarik 1 kartu','spellAqsarniit',['freeze','draw'],'spell-aurora',0.40,
    'Di atas es yang gelap, para pendahulu masih bermain.'],
  ['qulliq','Qulliq','Lampu Minyak Batu Sabun','Inuit','Rare','Artefact',4,0,0,8.2,
    'Kristalmu terlemah sembuh 1 tiap giliran','artQulliq',['heal','buff'],'artefact-qulliq',0.52,
    'Satu nyala kecil yang menjaga rumah tetap hidup.'],
  ['qalupalik','Qalupalik','Penunggu Tepi Es','Inuit','Epic','Unit',5,4,5,2.2,
    'Senandung: tarik musuh ke jalurnya','pull',['pull'],'qalupalik-amauti',0.38,
    'Dengarkan senandung dari bawah es. Jangan dekati tepinya sendirian.'],
  ['akhlut','Akhlut','Orca yang Berjalan di Darat','Inuit','Epic','Unit',6,5,6,2.4,
    'Berubah wujud: pindah jalur, +1 ATK','akhlutShift',['move','buff'],'akhlut-orca-wolf',0.44,
    'Jejak serigala berakhir di laut. Di sanalah ia mulai.'],
  ['sedna','Sedna','Ibu Hewan Laut','Inuit','Legendary','Unit',8,5,8,4.6,
    'Lepaskan hewan laut: sembuhkan kristal 3, bekukan satu jalur','sednaRelease',['heal','freeze'],'sedna-sea-woman',0.36,
    'Hormati laut dan isinya, maka laut akan memberi makan.'],
  ['nanook','Nanook','Tuan para Beruang','Inuit','Legendary','Unit',8,7,7,3.4,
    'Berburu: serang unit terlemah, perisai -1 damage pertama','nanookHunt',['hunt','shield'],'nanook-polar-bear',0.42,
    'Ia hampir seperti manusia. Perlakukan ia dengan hormat yang sama.']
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

// Cross-mythology fusion recipes into the existing fusion pool (2).
var FUSIONS = [
  { id: 'leviathan-es', recipe: ['akhlut', 'kraken'], minCombinedCost: 8, energyCost: 1,
    note: 'Inuit x Sea: orca-wolf shapeshifter + deep king' },
  { id: 'naga-aether', recipe: ['sedna', 'poseidon'], minCombinedCost: 10, energyCost: 1,
    note: 'Inuit x Sea: mother of sea animals + sea god (recipe only; no new card)' }
];

// ---- Research sheet: canonical form that 2D art AND 3D model must match.
// `must` = do not change; `never` = respectful / accuracy limits.
var RESEARCH = {
  'ijiraq': { names: 'Ijiraq (singular), Ijirait (plural); North Baffin: shapeshifter',
    form: 'Shapeshifter of the inland tundra; appears as caribou/raven/wolf/human, glimpsed at the corner of the eye; eyes stay red; true humanlike form has sideways eyes/mouth in some tellings. Hides/loses travellers and children; inuksuk stone markers help the released find home.',
    must: 'caribou form chosen for card, red eyes, tundra + distant inuksuk, peripheral/uncanny stillness',
    never: 'no child victim, no demon horns/wings, no generic monster' },
  'qiqirn': { names: 'Qiqirn (Baffin Island); related but distinct Keelut/Keekut in later lists',
    form: 'Huge, almost hairless dog spirit; hair only at mouth, feet, ear tips and tail tip (Boas 1888). Its nearness sends men and dogs into convulsions; it is timid and flees when an angakkuq sees it.',
    must: 'four legs, bald gaunt dog body, tufts ONLY at muzzle/feet/ear-tips/tail-tip',
    never: 'not Kipling literary 6-8 legs/toothless version, no hellhound flames, no extra heads' },
  'aqsarniit': { names: 'Aqsarniit (also arsarniit/aksarnirq regionally), linked to aqsaq, the ball',
    form: 'Northern lights understood in many Inuit communities as the dead/ancestors playing a ball game across the sky (walrus head/skull in some recorded tellings, Rink/Boas/Rasmussen). Varies by community.',
    must: 'aurora ribbons over sea ice, sense of play/movement overhead',
    never: 'no walrus skull close-up, no mocking/whistling-at-lights joke, no generic rainbow' },
  'qulliq': { names: 'Qulliq (kudlik; Greenlandic qulleq; Inupiaq naniq)',
    form: 'Crescent/oval soapstone oil lamp burning seal oil/blubber with moss or Arctic cottongrass wick, lit/tended with a taqqut; historic heat/light/cooking/drying source, today ceremonial symbol (Nunavut coat of arms). In Netsilik telling Nuliajuk holds sea mammals in her lamp basin.',
    must: 'shallow crescent soapstone basin, long low flame along wick edge, warm glow',
    never: 'not a genie/Aladdin lamp, no handle/spout, no magic-lamp caricature' },
  'qalupalik': { names: 'Qalupalik; Qallupilluq / plural Qallupilluit (regional)',
    form: 'Humanlike sea being along Arctic shorelines and ice floes: green/slimy skin, long hair, long fingernails, webbed hands, scales/fins in some descriptions; wears an amautik (amauti) parka with back pouch, said in some tellings to be eider-duck skin; hums. A warning to keep children from thin ice/shore.',
    must: 'green skin, long dark hair, webbed clawed hands, amauti with EMPTY back pouch, floe edge',
    never: 'NO child in pouch or being taken, no sexualised/hag caricature, no mermaid tail as default' },
  'akhlut': { names: 'Akhlut (Bering Sea shore traditions)',
    form: 'Shape-changing being: orca in the sea that becomes a wolf on land (Nelson c.1900 ethnographic account); wolf tracks leading to the sea are its sign. Later popular media often freezes it as a permanent wolf-orca hybrid.',
    must: 'show TRANSFORMATION: orca body surfacing through ice, wolf head/forepaws emerging, wolf tracks to water',
    never: 'not a cute permanent hybrid pet, no shark fins/teeth exaggeration beyond orca' },
  'sedna': { names: 'Sedna (older spelling); Sanna in Inuktitut, Nuliajuk / Taleelayuk regionally',
    form: 'Sea Woman, mother/mistress of sea animals, living in a house on the sea floor; in many tellings her severed fingers became seals/walruses/whales, she cannot comb her tangled hair, and an angakkuq journeys down to comb it so she releases game. Carvers often show long hair and a fish/seal-like lower body; human forms also exist.',
    must: 'dignified woman, very long black hair, hands without fingers (smooth, non-gory), seal-like lower body, seals/walrus/whale attendants, undersea house/qulliq glow',
    never: 'no gore/severed-finger scene, no sexualised mermaid, no villain-monster framing, no copied tattoo patterns' },
  'nanook': { names: 'Nanook; Nanuq (Inuktitut for polar bear), Nanuk/Nanoq regionally',
    form: 'Master of bears: great polar bear, "almost man", who decides hunters success and punishes taboo violations; killed bears were honoured (hide hung in iglu, tool-souls offered) so other bears would come. Also a powerful helping spirit (tuurngaq) in some accounts.',
    must: 'enormous dignified polar bear on all fours, cream-white fur, black nose/eyes, sea-ice setting',
    never: 'no armour/weapon/anthropomorphic warrior, no cartoon mascot, no hunting-trophy framing' }
};

// ---- 2D art specs (painted panel; UI typesets all text, none baked in).
var ART_SPECS = {
  'ijiraq':   { palette: ['#dfe9ec','#8fa8b4','#4a5a62','#c22e2e'], composition: 'caribou in profile on tundra ridge, head turned to viewer, red eyes, inuksuk small in far background, low Arctic dusk', focusY: 0.42 },
  'qiqirn':   { palette: ['#cfd8dc','#7a8288','#3c4248','#e8f2f4'], composition: 'gaunt bald dog spirit mid-stride on wind-scoured ice, tufts at muzzle/feet/ears/tail only, blizzard streaks', focusY: 0.46 },
  'aqsarniit':{ palette: ['#0c1c34','#2ee6a8','#7fe8ff','#b48cff'], composition: 'aurora ribbons sweeping over dark sea ice, tiny distant figures implied only by light trails, no skull', focusY: 0.40 },
  'qulliq':   { palette: ['#3a3430','#8a7a68','#ffb45e','#fff0d8'], composition: 'crescent soapstone lamp on stone surface, long low flame, cottongrass wick, warm light in dark iglu interior (no people caricature)', focusY: 0.52 },
  'qalupalik':{ palette: ['#5e8a6a','#2e4a3e','#d8e8e4','#1c2e34'], composition: 'green-skinned figure rising at floe edge, wet long hair, webbed hands on ice, eider-skin amauti with empty pouch visible in three-quarter back view', focusY: 0.38 },
  'akhlut':   { palette: ['#16202a','#f2f4f4','#6a7078','#3d8bb8'], composition: 'orca surfacing through broken ice transforming: wolf head and forepaws at front, orca body/dorsal fin behind, wolf tracks crossing ice to water', focusY: 0.44 },
  'sedna':    { palette: ['#0e2e44','#2e7a8a','#e8d8c8','#1c1410'], composition: 'dignified sea woman underwater, hair fanning like kelp, seal-like lower body, smooth fingerless hands, seals/walrus/whale circling, qulliq glow from sea-floor house', focusY: 0.36 },
  'nanook':   { palette: ['#f4f0e6','#d8e4ea','#8fb8c8','#2a2e34'], composition: 'massive polar bear on pressure-ridge ice facing viewer, breath mist, aurora-tinged polar night, no humans', focusY: 0.42 }
};

// Arena: floe edge (sinaa) under aqsarniit. Palette fields match arenas.js.
var ARENA = {
  sinaa: {
    id: 'sinaa', name: 'Sinaa — Tepi Es & Aqsarniit', unlock: 'Menang melawan kubu Inuit',
    sky: { low: [0.05, 0.12, 0.24], mid: [0.10, 0.34, 0.42], top: [0.16, 0.55, 0.50],
           sunDir: [-0.5, 0.25, -0.83], sunCol: [0.55, 0.95, 0.85] },
    fog: { color: 0x16303e, near: 40, far: 128 },
    hemi: [0xbfe8e0, 0x1c2e3a, 0.95],
    sun: [0xa8e8d8, 2.4, -20, 22, -26], fill: [0x6fb8d8, 0.5],
    stone: { h: 200, s: 14, l: 46 }, marble: '#546a76', rock: { h: 205, s: 18, l: 32 },
    trim: 0x9fd8d0, trimEmissive: 0x1e4a44, rune: '140,240,220',
    heart: 0x6fe8c8, heartEmissive: 0x1e9a80, flame: 0xffb45e, flameLight: 0xffc078,
    clouds: 0xcfe4e8, cloudOpacity: 0.35, ambient: 'wisps', pillarH: 1.02, lintel: false,
    props: ['aurora ribbons (translucent animated bands) high behind opponent crystals',
            'pressure-ridge ice slabs on rim rocks, dark open-water strip beyond opponent rim (floe edge)',
            'generic stacked-stone inuksuk markers on rim only (waymarkers, not shrines)',
            'qulliq-style crescent stone braziers with low wide flames replacing pillar torches'],
    pillars: 'weathered grey stone with ice-blue trim; no carved faces, no totem forms, no iglu caricature'
  }
};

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

// ---- 3D model specs matching RESEARCH / ART_SPECS ----
var MODEL_SPECS = {
  'ijiraq':    { plan: 'quadruped', head: 'caribou', fur: 0x8a7a68, belly: 0xd8ccb8, bulk: 0.95, accessories: ['antlers', 'redEyes'] },
  'qiqirn':    { plan: 'quadruped', head: 'dog', fur: 0x9aa0a4, belly: 0xb8bcbe, bulk: 1.05, bald: true, accessories: ['tufts'] },
  'aqsarniit': { plan: 'spell-aurora', colours: [0x2ee6a8, 0x7fe8ff, 0xb48cff] },
  'qulliq':    { plan: 'artefact-qulliq', stone: 0x5a524c, flame: 0xffb45e },
  'qalupalik': { plan: 'humanoid', skin: 0x5e8a6a, garment: 0x6a5a4a, hair: 0x141c18, female: true, accessories: ['amauti', 'webbedHands', 'longNails'] },
  'akhlut':    { plan: 'akhlut', orca: 0x16202a, white: 0xf2f4f4, wolf: 0x6a7078, bulk: 1.25 },
  'sedna':     { plan: 'sedna', skin: 0xc89878, hair: 0x14100e, tail: 0x2e6a72, bulk: 1.1, accessories: ['longHair', 'fingerlessHands', 'seals'] },
  'nanook':    { plan: 'quadruped', head: 'bear', fur: 0xf0eadc, belly: 0xf8f4ea, bulk: 1.45, accessories: ['breathMist'] }
};

function validate(existingIds) {
  var problems = [], seen = {}, counts = { rarity: {}, type: {} };
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    if (existingIds && existingIds.indexOf(c.id) >= 0)
      problems.push(c.id + ' collides with existing catalogue');
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    if (!RESEARCH[c.id]) problems.push(c.id + ' missing research');
    if (!ART_SPECS[c.id]) problems.push(c.id + ' missing art spec');
    counts.rarity[c.rarity] = (counts.rarity[c.rarity] || 0) + 1;
    counts.type[c.type] = (counts.type[c.type] || 0) + 1;
  });
  ['Common', 'Rare', 'Epic', 'Legendary'].forEach(function (r) {
    if (counts.rarity[r] !== 2) problems.push(r + ' count ' + counts.rarity[r]); });
  if (counts.type.Spell !== 1 || counts.type.Artefact !== 1 || counts.type.Unit !== 6)
    problems.push('type split wrong ' + JSON.stringify(counts.type));
  if (CARDS.length !== 8) problems.push('card count ' + CARDS.length);
  return problems;
}

// ---- procedural 3D builders (ellipsoid/lathe/tube/segment only, no boxes) ----
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) return null;
  var anim = [], parts = {}, meshes = 0;
  var root = new THREE.Group(); root.name = 'myth-inuit-' + id;
  function mat(color, o) { o = o || {};
    var p = { color: color, roughness: o.rough != null ? o.rough : 0.75, metalness: 0 };
    if (o.emissive) { p.emissive = o.emissive; p.emissiveIntensity = o.ei != null ? o.ei : 0.9; }
    if (o.opacity != null && o.opacity < 1) { p.transparent = true; p.opacity = o.opacity; }
    if (o.side) p.side = THREE.DoubleSide;
    return new THREE.MeshStandardMaterial(p); }
  var SPH = new THREE.SphereGeometry(1, 18, 13);
  var CONE = new THREE.ConeGeometry(1, 1, 12);
  var TOR = new THREE.TorusGeometry(1, 0.09, 9, 40);
  function mesh(p, geo, m, x, y, z, sx, sy, sz, rx, ry, rz) {
    var q = new THREE.Mesh(geo, m); meshes++;
    q.position.set(x || 0, y || 0, z || 0);
    q.scale.set(sx != null ? sx : 1, sy != null ? sy : 1, sz != null ? sz : 1);
    q.rotation.set(rx || 0, ry || 0, rz || 0);
    q.castShadow = true; q.receiveShadow = true; p.add(q); return q; }
  function ell(p, m, x, y, z, sx, sy, sz, rx, ry, rz) {
    return mesh(p, SPH, m, x, y, z, sx, sy, sz, rx, ry, rz); }
  function grp(p, x, y, z) { var g = new THREE.Group();
    g.position.set(x || 0, y || 0, z || 0); if (p) p.add(g); return g; }
  function seg(p, ax, ay, az, bx, by, bz, r, m) {
    var a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz);
    var d = b.clone().sub(a), len = d.length();
    var q = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.68, r, len, 10), m); meshes++;
    q.position.copy(a).add(b).multiplyScalar(0.5);
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    q.castShadow = true; p.add(q); return q; }
  function tube(p, pts, r, m) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]); }));
    var q = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, r, 9, false), m); meshes++;
    q.castShadow = true; p.add(q); return q; }
  function lathe(p, profile, m, x, y, z, s) {
    var pts = profile.map(function (q) { return new THREE.Vector2(q[0], q[1]); });
    return mesh(p, new THREE.LatheGeometry(pts, 24), m, x, y, z, s || 1, 1, s || 1); }
  function sway(o, axis, amp, speed, phase) { var base = o.rotation[axis];
    anim.push(function (t) { o.rotation[axis] = base + Math.sin(t * speed + (phase || 0)) * amp; }); }
  function bob(o, amp, speed) { var y = o.position.y;
    anim.push(function (t) { o.position.y = y + Math.sin(t * speed) * amp; }); }
  function particles(p, n, color, size, spread, height, y0) {
    var arr = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) { var a = i * 2.39996, r = spread * (0.35 + ((i * 37) % 10) / 12);
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = (y0 || 0) + ((i * 53) % 17) / 17 * height;
      arr[i * 3 + 2] = Math.sin(a) * r; }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    var pts = new THREE.Points(g, new THREE.PointsMaterial({ color: color, size: size,
      transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }));
    p.add(pts);
    anim.push(function (t) { pts.rotation.y = t * 0.45; pts.position.y = Math.sin(t * 1.5) * 0.06; });
    return pts; }
  var DARK = mat(0x1c1a18, { rough: 0.85 });
  function iceBase(p, r) {
    var ice = lathe(p, [[0.01, 0], [r, 0.02], [r * 0.92, 0.14], [r * 0.55, 0.20]],
      mat(0xd8e8ec, { rough: 0.45 }), 0, 0, 0, 1);
    ice.scale.z = 0.82; parts.base = ice; return ice; }
  function waterDisc(p, r) {
    var w = lathe(p, [[0.01, 0], [r, 0.02], [r * 0.95, 0.10]],
      mat(0x14405a, { rough: 0.25, emissive: 0x0a2e44, ei: 0.5 }), 0, 0, 0, 1);
    w.scale.z = 0.85; parts.base = w; return w; }

  function quadruped() {
    var bulk = spec.bulk || 1, fur = mat(spec.fur, { rough: 0.95 }),
        belly = mat(spec.belly, { rough: 0.95 });
    iceBase(root, 1.05);
    var body = grp(root, 0, 0.18, 0); parts.body = body;
    var bear = spec.head === 'bear', caribou = spec.head === 'caribou';
    ell(body, fur, 0, 0.72, -0.05, 0.42 * bulk, 0.40 * bulk, 0.72 * bulk);       // torso
    ell(body, belly, 0, 0.58, 0.02, 0.36 * bulk, 0.32 * bulk, 0.62 * bulk);      // belly
    if (bear) ell(body, fur, 0, 0.98, 0.28, 0.34 * bulk, 0.30 * bulk, 0.36 * bulk); // shoulder hump
    [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(function (s) {
      var hipY = 0.62, footZ = s[1] > 0 ? 0.42 : -0.48;
      seg(body, s[0] * 0.26 * bulk, hipY, footZ * 0.8, s[0] * 0.30 * bulk, 0.10, footZ,
          (bear ? 0.13 : 0.075) * bulk, fur);
      ell(body, fur, s[0] * 0.30 * bulk, 0.06, footZ + 0.06, 0.11 * bulk, 0.06, 0.16 * bulk); // paw/hoof
      if (spec.bald) ell(body, mat(0x4a423c, { rough: 1 }), s[0] * 0.30 * bulk, 0.10, footZ,
          0.12 * bulk, 0.09, 0.13 * bulk); // qiqirn foot tufts only
    });
    // tail
    if (caribou) ell(body, belly, 0, 0.86, -0.78 * bulk, 0.10, 0.16, 0.10);
    else if (bear) ell(body, fur, 0, 0.78, -0.80 * bulk, 0.11, 0.11, 0.11);
    else { var tail = tube(body, [[0, 0.82, -0.72], [0.05, 0.62, -0.98], [0, 0.42, -1.05]],
             0.045, fur); parts.tail = tail; sway(tail, 'y', 0.12, 2.0);
      ell(body, mat(0x4a423c, { rough: 1 }), 0, 0.42, -1.05, 0.09, 0.11, 0.09); } // tail-tip tuft
    // head (faces +Z)
    var head = grp(body, 0, bear ? 0.98 : 1.02, 0.72 * bulk); parts.head = head;
    ell(head, fur, 0, 0, 0, 0.24 * bulk, 0.25 * bulk, 0.26 * bulk);
    var muzzleLen = bear ? 0.30 : 0.36;
    ell(head, caribou ? belly : fur, 0, -0.07, muzzleLen * bulk,
        0.13 * bulk, 0.11 * bulk, 0.20 * bulk);
    ell(head, DARK, 0, -0.03, (muzzleLen + 0.18) * bulk, 0.065 * bulk, 0.055 * bulk, 0.06 * bulk); // nose
    if (spec.bald) ell(head, mat(0x4a423c, { rough: 1 }), 0, -0.16, 0.30 * bulk,
        0.13 * bulk, 0.08, 0.14 * bulk); // muzzle tuft only
    [-1, 1].forEach(function (s) {
      var eyeM = caribou ? mat(0xc22e2e, { emissive: 0x8a1010, ei: 1.2 }) : DARK;
      ell(head, eyeM, s * 0.13 * bulk, 0.07, 0.20 * bulk, 0.035, 0.035, 0.03);
      if (caribou) { // branching antlers
        tube(head, [[s * 0.12, 0.20, -0.02], [s * 0.30, 0.55, -0.10], [s * 0.38, 0.92, -0.16]],
             0.035, mat(0xcbb99a, { rough: 0.9 }));
        tube(head, [[s * 0.24, 0.42, -0.07], [s * 0.44, 0.58, 0.02]], 0.025, mat(0xcbb99a, { rough: 0.9 }));
        tube(head, [[s * 0.34, 0.74, -0.13], [s * 0.52, 0.86, -0.04]], 0.022, mat(0xcbb99a, { rough: 0.9 }));
        ell(head, fur, s * 0.22 * bulk, 0.10, -0.04, 0.06, 0.13, 0.04, 0, 0, s * -0.5); // ear
      } else if (bear) {
        ell(head, fur, s * 0.17 * bulk, 0.22 * bulk, -0.03, 0.09 * bulk, 0.09 * bulk, 0.05); // round ear
      } else { // qiqirn ear + tip tuft
        mesh(head, CONE, fur, s * 0.15 * bulk, 0.28 * bulk, -0.02, 0.07, 0.26, 0.045, 0, 0, s * -0.18);
        ell(head, mat(0x4a423c, { rough: 1 }), s * 0.19 * bulk, 0.42 * bulk, -0.02, 0.055, 0.08, 0.04);
      }
    });
    if (bear) { var mist = ell(head, mat(0xffffff, { opacity: 0.35, rough: 1 }),
        0, -0.10, 0.72 * bulk, 0.16, 0.10, 0.22); parts.breath = mist;
      anim.push(function (t) { var k = 0.7 + 0.3 * Math.sin(t * 1.6);
        mist.scale.set(0.16 * k + 0.08, 0.10 * k + 0.04, 0.22 * k + 0.08); }); }
    sway(head, 'y', 0.08, 0.9); bob(body, 0.02, 1.4);
    particles(root, 26, 0xbfe8e0, 0.045, 1.0, 1.6, 0.2);
  }

  function humanoidSea(isSedna) {
    var skin = mat(spec.skin, { rough: 0.6 }), hairM = mat(spec.hair, { rough: 0.95 });
    if (isSedna) waterDisc(root, 1.1); else iceBase(root, 1.0);
    var body = grp(root, 0, 0.10, 0); parts.body = body;
    if (isSedna) { // seal-like lower body coiling in water
      var tailM = mat(spec.tail, { rough: 0.55 });
      tube(body, [[0, 0.95, 0], [0.18, 0.55, -0.15], [-0.15, 0.28, -0.35], [0.30, 0.22, -0.55]],
           0.24, tailM);
      ell(body, tailM, 0.42, 0.30, -0.62, 0.30, 0.07, 0.16, 0, 0.5, 0.4);   // fluke L
      ell(body, tailM, 0.18, 0.30, -0.70, 0.30, 0.07, 0.16, 0, -0.4, -0.4); // fluke R
      lathe(body, [[0.20, 0.82], [0.24, 1.08], [0.25, 1.32], [0.18, 1.48], [0.09, 1.56]],
            mat(0x3a5a62, { rough: 0.85 }), 0, 0, 0, 1); // dignified sea garment
      // attendant seals
      [[-0.62, 0.35], [0.66, 0.28]].forEach(function (q) {
        var seal = grp(root, q[0], 0.10, q[1]);
        ell(seal, mat(0x8a949a, { rough: 0.7 }), 0, 0.10, 0, 0.16, 0.14, 0.30);
        ell(seal, mat(0x9aa4aa, { rough: 0.7 }), 0, 0.24, 0.24, 0.11, 0.11, 0.12);
        ell(seal, DARK, 0, 0.22, 0.35, 0.035, 0.03, 0.03);
        bob(seal, 0.04, 1.8); });
    } else { // qalupalik: amauti parka, empty back pouch, emerging at floe edge
      var cloth = mat(spec.garment, { rough: 0.95 });
      lathe(body, [[0.36, 0.02], [0.32, 0.35], [0.24, 0.78], [0.21, 1.02], [0.24, 1.34], [0.17, 1.50], [0.09, 1.57]],
            cloth, 0, 0, 0, 1);
      ell(body, cloth, 0, 1.18, -0.30, 0.26, 0.34, 0.16);        // amauti back pouch (empty)
      mesh(body, TOR, mat(0xe8e0d0, { rough: 1 }), 0, 1.52, -0.04, 0.20, 0.20, 0.20, Math.PI / 2.6, 0, 0); // fur-trim hood ring
      ell(body, mat(0xe8e0d0, { rough: 1 }), 0, 0.10, 0, 0.37, 0.08, 0.37); // hem trim
    }
    // arms + hands
    [-1, 1].forEach(function (s) {
      var arm = grp(body, s * 0.24, 1.42, 0);
      var sleeve = isSedna ? mat(0x3a5a62, { rough: 0.85 }) : mat(spec.garment, { rough: 0.95 });
      seg(arm, 0, 0, 0, s * 0.20, -0.34, 0.14, 0.085, sleeve);
      seg(arm, s * 0.20, -0.34, 0.14, s * 0.30, -0.62, 0.30, 0.065, skin);
      if (isSedna) { // smooth fingerless hand, non-gory
        ell(arm, skin, s * 0.32, -0.68, 0.34, 0.075, 0.10, 0.075);
      } else { // webbed hand + long nails
        ell(arm, skin, s * 0.32, -0.68, 0.34, 0.10, 0.05, 0.13);
        for (var f = -1; f <= 1; f++)
          mesh(arm, CONE, mat(0xd8d2b8, { rough: 0.5 }), s * 0.32 + f * 0.06, -0.70, 0.52,
               0.018, 0.16, 0.018, Math.PI / 2.2, 0, 0);
      }
      parts[s < 0 ? 'armL' : 'armR'] = arm; sway(arm, 'x', 0.06, 1.3, s > 0 ? 0 : 1.1);
    });
    // head + very long hair
    var head = grp(body, 0, 1.72, 0); parts.head = head;
    ell(head, skin, 0, 0, 0, 0.155, 0.185, 0.165);
    ell(head, skin, 0, -0.10, 0.05, 0.115, 0.10, 0.12);
    ell(head, skin, 0, -0.02, 0.165, 0.032, 0.05, 0.045);
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.058, 0.025, 0.145, 0.020, 0.016, 0.014);
      ell(head, skin, s * 0.155, -0.01, 0, 0.03, 0.055, 0.04); });
    ell(head, hairM, 0, 0.09, -0.05, 0.17, 0.15, 0.175);
    var hairLen = isSedna ? -1.05 : -0.75;
    [-0.10, 0, 0.10].forEach(function (hx, i) {
      var strand = tube(head, [[hx, 0.08, -0.13], [hx * 1.6, hairLen * 0.5, -0.22],
                               [hx * 2.2 + (i - 1) * 0.06, hairLen, -0.16]], 0.065, hairM);
      sway(strand, 'z', 0.05, 1.1, i * 0.7); });
    sway(head, 'y', 0.06, 0.8); bob(body, 0.03, 1.2);
    particles(root, 34, isSedna ? 0x7fe8ff : 0xbfe8d8, 0.05, 1.05, 1.9, 0.15);
  }

  function akhlut() {
    waterDisc(root, 1.15);
    var orca = mat(spec.orca, { rough: 0.35 }), white = mat(spec.white, { rough: 0.5 }),
        wolf = mat(spec.wolf, { rough: 0.95 });
    var body = grp(root, 0, 0.12, 0); parts.body = body;
    ell(body, orca, 0, 0.55, -0.30, 0.42, 0.40, 0.85);          // orca body
    ell(body, white, 0, 0.38, -0.18, 0.34, 0.28, 0.68);         // white underside
    mesh(body, CONE, orca, 0, 1.12, -0.55, 0.07, 0.55, 0.22, -0.35, 0, 0); // dorsal fin
    ell(body, orca, 0.38, 0.42, -1.18, 0.34, 0.06, 0.18, 0, 0.45, 0.25);   // tail fluke L
    ell(body, orca, -0.38, 0.42, -1.18, 0.34, 0.06, 0.18, 0, -0.45, -0.25);// tail fluke R
    [-1, 1].forEach(function (s) {
      ell(body, white, s * 0.30, 0.78, 0.18, 0.10, 0.07, 0.20); // eye patch
      ell(body, orca, s * 0.52, 0.34, -0.25, 0.30, 0.06, 0.16, 0, s * 0.4, s * -0.35); // pectoral flipper
      // wolf forepaws emerging at front (transformation)
      seg(body, s * 0.24, 0.55, 0.42, s * 0.32, 0.12, 0.72, 0.085, wolf);
      ell(body, wolf, s * 0.33, 0.08, 0.82, 0.10, 0.06, 0.15);
    });
    // wolf head at front
    var head = grp(body, 0, 0.88, 0.62); parts.head = head;
    ell(head, wolf, 0, 0, 0, 0.24, 0.25, 0.26);
    ell(head, mat(0x9aa0a8, { rough: 0.95 }), 0, -0.08, 0.30, 0.13, 0.11, 0.20);
    ell(head, DARK, 0, -0.04, 0.50, 0.06, 0.05, 0.055);
    [-1, 1].forEach(function (s) {
      ell(head, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.6 }), s * 0.12, 0.07, 0.20, 0.035, 0.035, 0.03);
      mesh(head, CONE, wolf, s * 0.14, 0.30, -0.02, 0.07, 0.28, 0.045, 0, 0, s * -0.15);
      mesh(head, CONE, white, s * 0.07, -0.20, 0.38, 0.022, 0.10, 0.022, Math.PI, 0, 0); // fang
    });
    sway(head, 'y', 0.07, 1.0); bob(body, 0.04, 1.5);
    particles(root, 30, 0x9fd8e8, 0.055, 1.1, 1.4, 0.1);
  }

  function spellAurora() {
    iceBase(root, 1.0);
    var ribbons = [];
    spec.colours.forEach(function (col, i) {
      var m = mat(col, { emissive: col, ei: 1.1, opacity: 0.55, side: true, rough: 1 });
      var r = tube(root, [[-1.15, 0.55 + i * 0.34, -0.25], [-0.4, 1.15 + i * 0.30, 0.05],
                          [0.45, 0.95 + i * 0.34, -0.05], [1.15, 1.45 + i * 0.28, -0.30]],
                   0.13 - i * 0.02, m);
      r.scale.y = 1.9; ribbons.push(r);
      anim.push(function (t) { r.position.x = Math.sin(t * 0.9 + i * 1.3) * 0.10;
        r.rotation.z = Math.sin(t * 0.7 + i) * 0.05; });
    });
    parts.ribbons = ribbons;
    particles(root, 44, 0x9fffe0, 0.05, 1.15, 2.2, 0.2);
  }

  function artefactQulliq() {
    iceBase(root, 0.85);
    var stone = mat(spec.stone, { rough: 0.9 });
    var lamp = grp(root, 0, 0.22, 0); parts.lamp = lamp;
    var basin = lathe(lamp, [[0.08, 0], [0.55, 0.04], [0.72, 0.16], [0.68, 0.26], [0.40, 0.30]],
                      stone, 0, 0, 0, 1);
    basin.scale.z = 0.62; // crescent/oval plan, no handle or spout
    ell(lamp, mat(0x2a2018, { rough: 0.4 }), 0, 0.30, 0, 0.52, 0.045, 0.30); // oil surface
    ell(lamp, mat(0xe8dcc0, { rough: 1 }), 0, 0.33, 0.24, 0.48, 0.035, 0.07); // cottongrass wick line
    var flames = [];
    for (var i = -3; i <= 3; i++) {
      var f = ell(lamp, mat(spec.flame, { emissive: 0xff8a2e, ei: 1.6, opacity: 0.9 }),
                  i * 0.13, 0.48, 0.25, 0.055, 0.15, 0.055);
      flames.push(f);
      (function (fl, ph) { anim.push(function (t) {
        var k = 1 + Math.sin(t * 7 + ph * 1.7) * 0.16;
        fl.scale.set(0.055 * k, 0.15 * (2 - k) * 0.9 + 0.03, 0.055 * k); }); })(f, i);
    }
    parts.flames = flames;
    seg(root, 0.55, 0.24, 0.42, 0.95, 0.30, 0.62, 0.028, mat(0x6a4a2e, { rough: 0.9 })); // taqqut stick
    particles(root, 22, 0xffc078, 0.045, 0.75, 1.3, 0.45);
  }

  if (spec.plan === 'quadruped') quadruped();
  else if (spec.plan === 'sedna') humanoidSea(true);
  else if (spec.plan === 'humanoid') humanoidSea(false);
  else if (spec.plan === 'akhlut') akhlut();
  else if (spec.plan === 'spell-aurora') spellAurora();
  else if (spec.plan === 'artefact-qulliq') artefactQulliq();

  var em = emergenceFor(card);
  root.scale.set(em.scale, em.scale, em.scale);
  root.userData = {
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); },
    parts: parts,
    meta: { id: id, rarity: card.rarity, scale: em.scale, arrival: em.arrival,
      height: 2.0 * em.scale, meshes: meshes, plan: spec.plan, research: RESEARCH[id] }
  };
  return root;
}

function registerModels(registry) {
  CARDS.forEach(function (c) {
    registry[c.id] = function (THREE) { return buildModel(c.id, THREE); }; });
  return registry;
}

return { FACTION: FACTION, VOICES: VOICES, CARDS: CARDS, byId: byId,
  FUSIONS: FUSIONS, ARENA: ARENA, RESEARCH: RESEARCH, ART_SPECS: ART_SPECS,
  MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  registerModels: registerModels, cardValue: cardValue,
  cardBudget: cardBudget, balanceRatio: balanceRatio,
  emergenceFor: emergenceFor, validate: validate };
});
