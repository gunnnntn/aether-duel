// Aether Duel — expansion: Samoan/Tongan (8 cards: Common 2, Rare 2,
// Epic 2, Legendary 2; 6 Units + 1 Spell + 1 Artefact).
// Plain script like myth-norse-egypt-japan.js: window.AD.MYTH_ST in browser,
// module.exports under Node. Coordinator wires it in; no existing file changed.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validate() recomputes).
// RESPECT (living Samoan & Tongan cultures): dignified generic forms only.
// NO pe'a/malu or any tattoo pattern, NO copied siapo/ngatu motifs (plain
// cloth), NO kava ceremony, NO chiefly regalia/titles, NO sexualised forms.
// No canonical portraits exist for these figures; RESEARCH records what is
// traditional vs artistic. Full citations: docs/myth-samoan-tongan.md.
// Distinct from the Polynesian set: Tagaloa (Samoan creator, not Tangaroa)
// and Maui Kisikisi (Tongan generation, not generic Maui) — no duplicate ids.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_ST = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTIONS = {
  'Samoa-Tonga': { name: 'Samoa–Tonga', god: 'Tagaloa', color: '#1e9db4',
    hero: { name: 'Arus Pulotu', cost: 2,
      desc: 'Geser satu unit musuh ke jalur sebelahnya; jika tidak ada unit musuh, sembuhkan kristalmu terlemah 3.' } }
};
var HERO_POWERS = { 'Samoa-Tonga': FACTIONS['Samoa-Tonga'].hero };

var VOICES = {
  tagaloa:        { f: 98,  t: 'sine',     timbre: 'vast calm creator bass, unhurried' },
  'maui-kisikisi':{ f: 185, t: 'triangle', timbre: 'quick cheerful young tenor, trickster spark' },
  nafanua:        { f: 196, t: 'triangle', timbre: 'firm dignified alto, peace-through-strength' },
  sina:           { f: 262, t: 'sine',     timbre: 'gentle clear soprano' },
  'Samoa-Tonga':  { f: 155, t: 'sine',     timbre: 'open ocean warmth, unhurried' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses engine keys; new keys artNifoOti/tagaloaCreate flagged in docs
// (nearest existing fallbacks: artTrisula / poseidonWave).
var RAW = [
  ['tautai-vaa','Tautai Va\'a','Pembaca Bintang & Arus','Samoa-Tonga','Common','Unit',2,1,4,0.6,
    'Saat dimainkan: tarik 1 kartu','drawOnPlay',['draw'],'tautai-navigator',0.38,
    'Ia tidak membawa peta. Bintang, arus, dan burung adalah petanya.'],
  ['toa-pantai','Toa Pantai','Penjaga Karang','Samoa-Tonga','Common','Unit',2,2,3,0.6,
    'Perisai karang: -1 damage pertama','shield',['shield'],'toa-warrior',0.36,
    'Karang menjaga laguna. Ia menjaga karang itu.'],
  ['sina','Sina','Asal Pohon Kelapa','Samoa-Tonga','Rare','Unit',3,2,4,1.4,
    'Sembuhkan kristal 2','healCrystal',['heal'],'sina-coconut',0.36,
    'Dari kesedihan tumbuh pohon yang memberi makan semua orang.'],
  ['gerbang-pulotu','Gerbang Pulotu','Dunia Roh di Seberang Laut','Samoa-Tonga','Rare','Spell',4,0,0,8.2,
    'Bangkitkan unit murah','reviveCheap',['revive'],'spell-pulotu',0.45,
    'Di barat Savai\'i, laut membuka jalan pulang bagi para roh.'],
  ['nafanua','Nafanua','Pembawa Damai Savai\'i','Samoa-Tonga','Epic','Unit',6,5,6,2.6,
    'Barisan damai: unit segaris +1 ATK','laneAura',['buff'],'nafanua-warrior',0.34,
    'Ia berperang bukan untuk menang. Ia berperang agar perang berhenti.'],
  ['nifo-oti','Nifo\'oti','Gada Bergigi Samoa','Samoa-Tonga','Epic','Artefact',4,0,0,8.5,
    'Unit Samoa–Tonga +1 ATK','artNifoOti',['buff'],'artefact-nifo-oti',0.48,
    'Satu sisi bergigi, satu sisi berkait. Bentuknya hanya ada di Samoa.'],
  ['tagaloa','Tagaloa','Pencipta Kepulauan','Samoa-Tonga','Legendary','Unit',8,6,7,4.6,
    'Penciptaan: 2 damage semua jalur','tagaloaCreate',[],'tagaloa-creator',0.34,
    'Sebelum ada pulau, ada Dia yang memanggilnya naik dari laut.'],
  ['maui-kisikisi','Maui Kisikisi','Pembawa Api Tonga','Samoa-Tonga','Legendary','Unit',7,5,6,4.2,
    'Kail pulau: serangan ganda sekali','doubleOnce',['double','pull'],'maui-kisikisi-hook',0.36,
    'Ia mengail pulau dari dasar laut dan menyembunyikan api di pepohonan.']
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

// Fusion recipes into the existing pool (no new fusion card, roster stays 8).
var FUSIONS = [
  { id: 'leviathan-es', recipe: ['sina', 'hippocampus'], minCombinedCost: 5, energyCost: 1,
    note: 'Samoa-Tonga x Sea: coconut-origin Sina + sea horse' },
  { id: 'naga-aether', recipe: ['maui-kisikisi', 'pegasus'], minCombinedCost: 6, energyCost: 1,
    note: 'Samoa-Tonga x Olympus: island-fisher hook + winged horse' }
];

// Arena palette fields match arenas.js exactly; pillars on existing rim
// system, never in a lane / before a crystal. Plain basalt + thatch forms,
// no copied carving or cloth patterns.
var ARENAS = {
  'laguna-samoa-tonga': {
    id: 'laguna-samoa-tonga', name: 'Laguna Karang & Fale', unlock: 'Menang melawan kubu Samoa–Tonga',
    sky: { low: [0.05,0.32,0.44], mid: [0.28,0.72,0.78], top: [1.0,0.84,0.60],
           sunDir: [-0.5,0.32,-0.8], sunCol: [1.0,0.82,0.56] },
    fog: { color: 0x1e5a6e, near: 42, far: 130 }, hemi: [0xc8f0e8, 0x14303e, 1.05],
    sun: [0xffe8b8, 2.9, -24, 20, -26], fill: [0x7fd4c8, 0.55],
    stone: { h: 190, s: 14, l: 34 }, marble: '#1e3e46', rock: { h: 24, s: 16, l: 26 },
    trim: 0xc9973f, trimEmissive: 0x3a2605, rune: '150,255,220',
    heart: 0xffb45e, heartEmissive: 0xd87a1e, flame: 0xff8a2e, flameLight: 0xff9a3c,
    clouds: 0xffffff, cloudOpacity: 0.48, ambient: 'bubbles', pillarH: 0.96,
    props: ['open-sided fale silhouette (posts + thatched roof, no people/ritual) beyond far rim',
            'double-hull voyaging canoe silhouette on lagoon, plain triangular sail',
            'coconut palms + reef ring at floor edge, never in lanes'],
    pillars: 'plain dark basalt pillars, smooth uncarved bands, coral-sand plinths, coconut-shell braziers' }
};
var ARENA_LIST = [{ id: 'laguna-samoa-tonga', name: ARENAS['laguna-samoa-tonga'].name,
  unlock: ARENAS['laguna-samoa-tonga'].unlock }];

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

// Research sheet: traditional vs artistic, limits, must-not-change.
var RESEARCH = {
 'tautai-vaa':{form:'Generic Samoan/Tongan voyaging navigator (tautai = master fisherman/navigator role); invented individual, no named ancestor',head:'adult human looking up at stars',body:'standing figure on double-hull canoe',limbs:'human arms, one raised reading swell/stars',clothing:'plain undyed lavalava/wrap, NO pattern, NO tattoo',weapons:'none; steering paddle',symbols:'triangular pandanus sail (plain), stars, swell lines',colours:'night teal, sail cream, wood brown',variants:'alia (Samoa) / kalia (Tonga) double-hull forms differ; generic hull used',limits:'living navigation revival; generic role only',mustNotChange:'canoe + plain sail + upward gaze, no tattoo/pattern'},
 'toa-pantai':{form:'Generic toa (warrior) guarding reef; invented individual',head:'adult human, hair tied back',body:'athletic human standing in shallows',limbs:'human arms holding wooden club (plain, not nifo\'oti)',clothing:'plain lavalava, NO pattern, NO tattoo (pe\'a is earned/sacred, never decoration)',weapons:'plain hardwood club',symbols:'reef, lagoon, breakers',colours:'teal, sand, dark wood',variants:'none claimed',limits:'no chiefly title/regalia, no tattoo',mustNotChange:'plain dress, club, reef shallows'},
 sina:{form:'Sina ma le Tuna: Samoan origin of first coconut; Tui Fiti eel (tuna = eel) dies, head planted, coconut grows with face-like marks',head:'young woman, long dark hair',body:'modest standing figure beside young coconut palm',limbs:'human arms holding coconut (three marks visible)',clothing:'plain long wrap dress, NO pattern',weapons:'none',symbols:'coconut sapling, spring pool, distant eel silhouette in water',colours:'palm green, sand, pool teal',variants:'Savai\'i/Upolu village versions; also Tonga/Fiji/Maori cognates',limits:'NO bathing scene, NO romanticising pursuit; eel distant and mournful, focus on gift/tree',mustNotChange:'coconut + sapling + pool, modest dress'},
 'gerbang-pulotu':{form:'Pulotu: spirit world; Samoan entrance at Falealupo, west Savai\'i; Tongan Pulotu ruled by Hikule\'o, reached by sea',head:'none (place spell)',body:'sunset sea horizon, western headland, light path on water',limbs:'none',clothing:'none',weapons:'none',symbols:'setting sun, calm sea road, distant canoe silhouette',colours:'dusk orange, deep teal',variants:'Saveasi\'uleo (Samoa) vs Hikule\'o (Tonga) rule it; neither depicted',limits:'no souls/ghosts as monsters, no ritual',mustNotChange:'empty sea-road at sunset, no figures'},
 nafanua:{form:'Samoan war goddess, daughter of Saveasi\'uleo of Pulotu and Tilafaiga; from Falealupo, ended Savai\'i wars, peace-bringer',head:'adult woman, long dark hair, calm commanding face',body:'dignified warrior figure, upright',limbs:'human arms, wooden war club lowered (peace after victory)',clothing:'plain long wrap + plain shoulder cloth, NO pattern/tattoo',weapons:'plain hardwood club, lowered not striking',symbols:'dawn over Savai\'i coast, calm sea behind',colours:'deep red-brown cloth (plain), dawn gold, teal',variants:'no canonical portrait; some accounts stress hidden inland childhood',limits:'not a pin-up, not a monster; peace-bringer framing mandatory',mustNotChange:'woman + lowered club + dawn coast, dignified'},
 'nifo-oti':{form:'Samoan nifo\'oti: unique to Samoa; common form wooden club, long teeth along one side, curved hook (lave) at end of other; post-contact development (steel billhook forms also exist)',head:'none (artefact)',body:'single dark ironwood (toa) club on plain mat',limbs:'row of carved teeth one edge, hook opposite tip',clothing:'plain woven mat beneath, NO motif copied',weapons:'itself',symbols:'teeth + hook silhouette',colours:'dark ironwood brown, sand mat',variants:'wooden toothed vs steel-blade forms; wooden chosen, labelled post-contact in docs, not ancient mythic weapon',limits:'museum cultural permissions apply to real pieces; generic form only, no copied mamanu motifs',mustNotChange:'teeth one side + hook other side, dark wood'},
 tagaloa:{form:'Samoan supreme creator: made islands and people; Tagaloalagi of the heavens; cognate Tangaloa (Tonga, sky) / Tangaroa (Maori) but Samoan role is creator',head:'elder human, serene (no canonical portrait)',body:'tall dignified figure above rising island',limbs:'human arms open over new land/sea',clothing:'plain long cloak, NO pattern/tattoo',weapons:'none; creation, not combat pose',symbols:'island rising from sea, dawn sky, birds',colours:'dawn gold, deep teal, plain cream cloak',variants:'creation accounts vary (rock Papa, Manu\'a emphasis); no single text',limits:'creator, never caricature; no chiefly regalia copied',mustNotChange:'elder + rising island + open hands, no weapon'},
 'maui-kisikisi':{form:'Tongan Maui Kisikisi (dragonfly Maui), youngest Maui generation: fished up Tongan islands with magic hook from Tongafusifonua of Manuka, brought fire from underworld/Pulotu and hid sparks in trees',head:'young adult, cheerful, long dark hair',body:'young hero hauling rope from canoe',limbs:'human arms pulling rope, large curved hook',clothing:'plain lavalava, NO pattern/tattoo',weapons:'large plain fishhook (Tongan sources give it no proper name; not Maori jawbone hook)',symbols:'island rising on hook, fire sparks in tree wood',colours:'teal sea, sand, ember orange',variants:'generations/genealogy vary by telling (brothers vs father-son); fire-bringer may shift Maui',limits:'no Disney likeness, no tattoo patterns',mustNotChange:'young adult + plain hook + rising island + sparks'}
};

// 2D art spec (prompt-ready, matching RESEARCH) + 3D model spec per card.
var MODEL_SPECS = {
 'tautai-vaa':{archetype:'navigator-canoe',skin:0x8a5a3c,garment:0xe8dcc0,hair:0x1e1a18,bulk:0.95,accessories:['canoe','plainSail','paddle','stars'],
   art2d:'Navigator on double-hull canoe at night, plain triangular sail, looking up at stars, swell lines, teal/cream, no tattoo, no cloth pattern, no text'},
 'toa-pantai':{archetype:'humanoid',skin:0x8a5a3c,garment:0xd8c8a8,hair:0x1e1a18,bulk:1.1,accessories:['woodClub','reefBase'],
   art2d:'Warrior standing in lagoon shallows holding plain hardwood club, reef and breakers, plain lavalava, no tattoo/pattern, no text'},
 sina:{archetype:'humanoid',skin:0x9a6a44,garment:0xf0e6d2,hair:0x1e1a18,female:true,bulk:0.9,accessories:['coconut','sapling','pool'],
   art2d:'Sina in plain long wrap holding coconut beside young palm at spring pool, distant eel silhouette in water, modest, mournful-gentle, no bathing, no text'},
 'gerbang-pulotu':{archetype:'spell-sea-road',water:0x1e6a7e,sun:0xffb45e,
   art2d:'Empty sunset sea-road to western headland, light path on calm water, tiny distant canoe silhouette, no figures/ghosts, no text'},
 nafanua:{archetype:'humanoid',skin:0x8a5a3c,garment:0x7a3a2e,hair:0x1e1a18,female:true,bulk:1.05,accessories:['woodClubLowered','dawnCoast'],
   art2d:'Nafanua dignified woman warrior, plain red-brown wrap, hardwood club lowered, dawn over Savaii coast, calm sea, no tattoo/pattern, no text'},
 'nifo-oti':{archetype:'artefact-nifo-oti',wood:0x4a3220,mat:0xd8c8a8,
   art2d:'Dark ironwood nifo\'oti still life on plain mat: teeth along one edge, curved hook at opposite tip, no copied motifs, no hands, no text'},
 tagaloa:{archetype:'humanoid',skin:0x8a5a3c,garment:0xf0e6d2,hair:0xd8d2c8,bulk:1.15,accessories:['risingIsland','dawnHalo','birds'],
   art2d:'Tagaloa serene elder in plain cream cloak, arms open above island rising from dawn sea, birds, no weapon/tattoo/pattern, no text'},
 'maui-kisikisi':{archetype:'humanoid',skin:0x9a6a44,garment:0xd8c8a8,hair:0x1e1a18,bulk:0.95,accessories:['bigHook','rope','risingIsland','fireSparks'],
   art2d:'Young Maui Kisikisi hauling rope, large plain fishhook lifting small island from sea, ember sparks in tree, plain lavalava, no tattoo, no Disney likeness, no text'}
};

function validate() {
  var problems = [], seen = {}, counts = {};
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id] || !RESEARCH[c.id]) problems.push(c.id + ' missing spec/research');
    counts[c.rarity] = (counts[c.rarity] || 0) + 1;
    counts[c.type] = (counts[c.type] || 0) + 1;
  });
  if (CARDS.length !== 8) problems.push('roster != 8');
  ['Common','Rare','Epic','Legendary'].forEach(function (k) {
    if (counts[k] !== 2) problems.push(k + ' != 2'); });
  if (counts.Spell !== 1 || counts.Artefact !== 1 || counts.Unit !== 6)
    problems.push('type split wrong');
  return problems;
}

// Procedural 3D: ellipsoid/lathe/tube/cone forms only, no BoxGeometry.
// Group base y=0, faces +Z, userData {idle(t), parts, meta}.
function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) return null;
  var anim = [], parts = {}, root = new THREE.Group(); root.name = 'myth-' + id;
  function mat(color, o) { o = o || {};
    var p = { color: color, roughness: o.rough != null ? o.rough : 0.7, metalness: 0 };
    if (o.emissive) { p.emissive = o.emissive; p.emissiveIntensity = 0.8; }
    if (o.opacity != null && o.opacity < 1) { p.transparent = true; p.opacity = o.opacity; }
    return new THREE.MeshStandardMaterial(p); }
  var SPH = new THREE.SphereGeometry(1, 18, 13);
  function ell(p, m, x, y, z, sx, sy, sz, rz) {
    var q = new THREE.Mesh(SPH, m); q.position.set(x, y, z);
    q.scale.set(sx, sy, sz); q.rotation.z = rz || 0; q.castShadow = true; p.add(q); return q; }
  function seg(p, a, b, r, m) {
    var A = new THREE.Vector3(a[0], a[1], a[2]), B = new THREE.Vector3(b[0], b[1], b[2]);
    var d = B.clone().sub(A), len = d.length();
    var q = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.65, r, len, 10), m);
    q.position.copy(A).add(B).multiplyScalar(0.5);
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    q.castShadow = true; p.add(q); return q; }
  function tube(p, pts, r, m) {
    var curve = new THREE.CatmullRomCurve3(pts.map(function (q) {
      return new THREE.Vector3(q[0], q[1], q[2]); }));
    var q = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, r, 9, false), m);
    q.castShadow = true; p.add(q); return q; }
  function cone(p, m, x, y, z, r, h, rz) {
    var q = new THREE.Mesh(new THREE.ConeGeometry(r, h, 12), m);
    q.position.set(x, y, z); q.rotation.z = rz || 0; q.castShadow = true; p.add(q); return q; }
  function bob(o, amp, sp) { var y = o.position.y;
    anim.push(function (t) { o.position.y = y + Math.sin(t * sp) * amp; }); }
  var SKIN = mat(spec.skin || 0x8a5a3c), CLOTH = mat(spec.garment || 0xe8dcc0),
      HAIR = mat(spec.hair || 0x1e1a18), WOOD = mat(0x5a4028),
      SEA = mat(0x1e7a8e, { rough: 0.35 }), FOAM = mat(0xeef4f0);

  // sea disc base for every card (lagoon identity)
  ell(root, SEA, 0, 0.02, 0, 0.85, 0.07, 0.85);
  ell(root, FOAM, 0, 0.06, 0.55, 0.55, 0.04, 0.16);

  if (spec.archetype === 'spell-sea-road') {
    ell(root, mat(spec.sun, { emissive: spec.sun }), 0, 0.85, -0.55, 0.34, 0.34, 0.1);
    ell(root, mat(0xffd98a, { emissive: 0xffb45e, opacity: 0.55 }), 0, 0.14, 0.1, 0.16, 0.03, 0.65);
    cone(root, mat(0x2e4a3a), -0.62, 0.3, -0.5, 0.34, 0.6);
    parts.sun = root.children[2]; bob(parts.sun, 0.03, 1.2);
  } else if (spec.archetype === 'artefact-nifo-oti') {
    ell(root, mat(spec.mat), 0, 0.1, 0, 0.62, 0.05, 0.34);
    var club = new THREE.Group(); club.position.y = 0.55; club.rotation.z = -0.5; root.add(club);
    seg(club, [0, -0.65, 0], [0, 0.55, 0], 0.09, mat(spec.wood));
    ell(club, mat(spec.wood), 0, 0.25, 0, 0.16, 0.42, 0.07);
    for (var i = 0; i < 7; i++)
      cone(club, mat(spec.wood), 0.19, -0.05 + i * 0.11, 0, 0.045, 0.16, -Math.PI / 2);
    tube(club, [[-0.1, 0.55, 0], [-0.3, 0.72, 0], [-0.38, 0.5, 0]], 0.045, mat(spec.wood));
    parts.club = club; bob(club, 0.04, 1.4);
  } else {
    var bulk = spec.bulk || 1, body = new THREE.Group(); root.add(body);
    // plain wrap garment (lathe-like tapered ellipsoid), torso, head, hair
    ell(body, CLOTH, 0, 0.62, 0, 0.30 * bulk, 0.42, 0.24 * bulk);
    ell(body, SKIN, 0, 1.12, 0, 0.27 * bulk, 0.34, 0.22 * bulk);
    ell(body, SKIN, 0, 1.62, 0, 0.21, 0.24, 0.21);
    ell(body, HAIR, 0, 1.72, -0.07, 0.23, 0.26, 0.20);
    if (spec.female) ell(body, HAIR, 0, 1.25, -0.20, 0.20, 0.42, 0.10);
    seg(body, [-0.13, 0.35, 0], [-0.16, 0.05, 0.05], 0.09, SKIN);
    seg(body, [0.13, 0.35, 0], [0.16, 0.05, 0.05], 0.09, SKIN);
    var raised = (id === 'tagaloa' || id === 'tautai-vaa');
    seg(body, [-0.26, 1.3, 0], [-0.55, raised ? 1.65 : 0.95, 0.12], 0.075, SKIN);
    seg(body, [0.26, 1.3, 0], [0.55, raised ? 1.65 : 0.95, 0.12], 0.075, SKIN);
    parts.body = body; bob(body, 0.025, 1.6);
    var acc = spec.accessories || [];
    if (acc.indexOf('woodClub') >= 0 || acc.indexOf('woodClubLowered') >= 0)
      seg(root, [0.55, 0.95, 0.12], [0.78, 0.45, 0.2], 0.07, WOOD);
    if (acc.indexOf('coconut') >= 0) {
      ell(root, mat(0x4a7a3a), 0.55, 0.95, 0.22, 0.14, 0.16, 0.14);
      seg(root, [-0.62, 0.05, -0.2], [-0.7, 0.95, -0.25], 0.05, WOOD);
      for (var j = 0; j < 5; j++) {
        var a = j / 5 * Math.PI * 2;
        tube(root, [[-0.7, 0.98, -0.25],
          [-0.7 + Math.cos(a) * 0.3, 1.18, -0.25 + Math.sin(a) * 0.3],
          [-0.7 + Math.cos(a) * 0.5, 0.95, -0.25 + Math.sin(a) * 0.5]], 0.025, mat(0x3a7a44)); }
      tube(root, [[-0.5, 0.1, 0.45], [-0.15, 0.16, 0.62], [0.25, 0.1, 0.5]], 0.045, mat(0x3a4a42));
    }
    if (acc.indexOf('canoe') >= 0) {
      ell(root, WOOD, 0, 0.14, 0.1, 0.28, 0.14, 0.95);
      ell(root, WOOD, 0.62, 0.14, 0.1, 0.12, 0.1, 0.8);
      seg(root, [0, 0.25, 0.1], [0.62, 0.25, 0.1], 0.04, WOOD);
      seg(root, [0, 0.2, -0.15], [0, 1.95, -0.15], 0.04, WOOD);
      cone(root, mat(0xf0e6d2), 0.28, 1.25, -0.15, 0.42, 1.35, 0.35);
    }
    if (acc.indexOf('bigHook') >= 0) {
      tube(root, [[0.55, 0.95, 0.15], [0.85, 0.6, 0.3], [0.7, 0.25, 0.35], [0.45, 0.35, 0.3]],
        0.05, mat(0xe8dcc0));
      cone(root, mat(0x6a8a5a), 0.55, 0.18, 0.32, 0.3, 0.36);
      ell(root, mat(0xff8a2e, { emissive: 0xff6a1e }), -0.6, 0.55, -0.3, 0.09, 0.12, 0.09);
    }
    if (acc.indexOf('risingIsland') >= 0 && id === 'tagaloa') {
      cone(root, mat(0x4a7a52), 0, 0.28, 0.62, 0.42, 0.55);
      ell(root, mat(0xffd98a, { emissive: 0xffb45e, opacity: 0.5 }), 0, 1.95, -0.3, 0.5, 0.5, 0.08);
    }
  }
  root.userData = { parts: parts,
    meta: { id: id, model: card.model, archetype: spec.archetype },
    idle: function (t) { anim.forEach(function (f) { f(t); }); } };
  return root;
}
function registerModels(registry) {
  CARDS.forEach(function (c) { registry[c.id] = function (THREE) { return buildModel(c.id, THREE); }; });
  return registry;
}

return { FACTIONS: FACTIONS, HERO_POWERS: HERO_POWERS, VOICES: VOICES,
  CARDS: CARDS, byId: byId, FUSIONS: FUSIONS, ARENAS: ARENAS, ARENA_LIST: ARENA_LIST,
  RESEARCH: RESEARCH, MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  registerModels: registerModels, emergenceFor: emergenceFor,
  cardValue: cardValue, cardBudget: cardBudget, balanceRatio: balanceRatio,
  validate: validate };
});
