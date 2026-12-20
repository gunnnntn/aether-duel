// Aether Duel — expansion mythology: ARAB PRE-ISLAMIC (8 cards).
// Plain script like data.js/arenas.js/models.js: attaches
// window.AD.MYTH_ARAB_PREISLAMIC in the browser, module.exports under Node.
// Coordinator integration:
//   CARDS   -> append to catalogue (fields match game/src/cards.js exactly).
//              Art: assets/art/<slug>.jpg, assets/cards/<slug>.jpg (to paint).
//   FACTION -> merge into data.js FACTIONS (hero power included).
//   VOICES  -> merge into audio.js VOICES map ({f,t} shape + timbre note).
//   ARENA   -> palette fields match arenas.js ARENAS entries; props/pillars
//              are builder notes (rim/plinth seating rules unchanged).
//   FUSIONS -> 2 recipes into the existing 6-card fusion pool (no new
//              fusion cards, so no extra art/rarity slots).
//   buildModel(slug, THREE) -> procedural 3D model matching the art spec,
//              models.js contract: THREE.Group base y=0, faces +Z,
//              userData.idle(t), userData.parts, userData.meta. No boxes.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validate() recomputes; table in
// docs/myth-arab-preislamic.md). Roster: Common 2 / Rare 2 / Epic 2 /
// Legendary 2 = 6 Units + 1 Spell + 1 Artefact.
//
// RESPECT LIMITS (hard, see docs): pre-Islamic Arabia ONLY. No Islamic
// figures, no Allah/Muhammad/prophets, no Kaaba/Black Stone/baetyl idol,
// no Qur'anic text or Arabic calligraphy baked into art, no worship or
// sacrifice scene. Hubal and al-Lat/al-Uzza/Manat are deliberately NOT
// used (Kaaba association / Qur'anic naming = needless sensitivity for an
// Indonesian audience); the roster is built on the epigraphically attested
// South Arabian astral deities (Athtar, Almaqah, Shams), the pre-Islamic
// poet-knight Antarah, desert folklore (ghul) and generic caravan life.
// South Arabian gods have NO surviving canonical human portrait: their
// human form here is a dignified artistic interpretation built ONLY from
// attested symbols (crescent-and-disc, curved weapon + lightning cluster,
// bull/ibex, spear-point, sun disc) and Sabaean statue dress.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_ARAB_PREISLAMIC = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTION = { name: 'Arab Pra-Islam', god: 'Almaqah', color: '#c98a3c',
  hero: { name: 'Hujan Athtar', cost: 2,
    desc: 'Sembuhkan kristalmu terlemah 2 dan unitmu terlemah +1 HP. Tanpa unit: sembuhkan kristal 3.' } };

// Voice profiles (audio.js VOICES shape {f:Hz, t:waveform}) + timbre note.
var VOICES = {
  almaqah: { f: 98,  t: 'triangle', timbre: 'deep calm bronze resonance, unhurried' },
  shams:   { f: 220, t: 'sine',     timbre: 'clear warm alto, dawn-bright, dignified' },
  athtar:  { f: 147, t: 'triangle', timbre: 'young storm tenor, rain-on-stone edge' },
  antarah: { f: 110, t: 'sawtooth', timbre: 'noble warrior-poet baritone, measured verse cadence' },
  ghul:    { f: 330, t: 'sine',     timbre: 'too-sweet whisper that slides off-pitch; never a scream' },
  'Arab Pra-Islam': { f: 139, t: 'triangle', timbre: 'warm desert, caravan-bell overtone' }
};

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses existing engine keys where behaviour matches; new keys
// (athtarRain, almaqahBless, shamsSun, artStandarSabit) are flagged in
// docs with nearest existing fallback for the coordinator.
var RAW = [
  ['ghul-gurun','Ghul Gurun','Peniru Suara di Qifr','Arab Pra-Islam','Common','Unit',2,3,2,0.4,
    'Pindah jalur sekali','moveOnce',['move'],'ghul-hyena',0.42,
    'Kalau suara kawanmu memanggil dari gelap, jangan jawab dulu.'],
  ['penjaga-karavan','Penjaga Karavan','Pengawal Kemenyan','Arab Pra-Islam','Common','Unit',2,1,5,0.1,
    'Perisai: -1 damage pertama','shield',['shield'],'caravan-guard-camel',0.40,
    'Kemenyan lebih ringan dari emas, tapi jalannya sama berbahayanya.'],
  ['antarah','Antarah ibn Shaddad','Penyair Ksatria Abs','Arab Pra-Islam','Rare','Unit',4,4,4,1.6,
    'Serangan ganda sekali','doubleOnce',['double'],'antarah-knight',0.34,
    'Ia membuktikan namanya dengan pedang, lalu mengabadikannya dengan syair.'],
  ['badai-samum','Badai Samum','Angin Panas Gurun','Arab Pra-Islam','Rare','Spell',3,0,0,7.0,
    'Musuh segaris -2 ATK 1 ronde','spellFog',['buff'],'spell-samum',0.48,
    'Samum tidak menyerang. Ia membuat bernapas jadi pekerjaan.'],
  ['athtar','Athtar','Bintang Pagi Pembawa Hujan','Arab Pra-Islam','Epic','Unit',6,5,6,2.4,
    'Hujan badai: 2 damage satu jalur','athtarRain',['poison'],'athtar-spear',0.34,
    'Bintang pagi terbit, dan ladang yang kering mulai berharap.'],
  ['standar-sabit','Standar Sabit Almaqah','Sabit dan Cakram Saba','Arab Pra-Islam','Epic','Artefact',4,0,0,8.5,
    'Unit Arab Pra-Islam +1 ATK','artStandarSabit',['buff'],'artefact-crescent-standard',0.42,
    'Di bawah sabit dan cakram, barisan Saba tidak tercerai.'],
  ['almaqah','Almaqah','Pelindung Saba dan Ma\'rib','Arab Pra-Islam','Legendary','Unit',8,6,7,4.6,
    'Berkat irigasi: sembuhkan kristal 3, unit segaris +1 HP','almaqahBless',['heal','buff'],'almaqah-bull',0.34,
    'Bendungan menahan air. Ia menahan seluruh negeri.'],
  ['shams','Shams','Dewi Matahari Himyar','Arab Pra-Islam','Legendary','Unit',8,5,8,4.6,
    'Sinar fajar: 1 damage semua musuh, sembuhkan kristal 2','shamsSun',['heal'],'shams-sun',0.34,
    'Setiap fajar, Himyar menyambutnya lebih dulu dari siapa pun.']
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

// Cross-mythology fusion recipes into the existing fusion pool.
var FUSIONS = [
  { id: 'griffin-badai', recipe: ['ghul-gurun', 'pegasus'], minCombinedCost: 5, energyCost: 1,
    note: 'Arab Pra-Islam x Olympus: desert shapeshifter + winged horse' },
  { id: 'titan-aether', recipe: ['antarah', 'hercules'], minCombinedCost: 9, energyCost: 1,
    note: 'Arab Pra-Islam x Olympus: poet-knight + lion-cloak hero' }
];

// Arena: Ma'rib oasis and the Awwam temple pillars (archaeological ruin,
// South Arabia). NO altar, NO idol/baetyl, NO cube shrine, NO readable
// musnad text (abstract geometric band only). Palette fields match
// arenas.js; pillars keep rim coordinates/footprint, never in a lane.
var ARENA = {
  id: 'marib', name: 'Oasis Ma\'rib & Tiang Awwam',
  unlock: 'Menang melawan kubu Arab Pra-Islam',
  sky: { low: [0.42,0.26,0.20], mid: [0.92,0.58,0.34], top: [0.98,0.82,0.55],
         sunDir: [-0.55,0.28,-0.79], sunCol: [1.0,0.76,0.45] },
  fog: { color: 0xc89868, near: 44, far: 132 },
  hemi: [0xffe4bc, 0x5a4230, 1.08],
  sun: [0xffd9a0, 3.1, -24, 22, -26], fill: [0x7fc8c0, 0.45],
  stone: { h: 34, s: 28, l: 50 }, marble: '#8a6c4c', rock: { h: 30, s: 26, l: 38 },
  trim: 0xc98a3c, trimEmissive: 0x4a2c08, rune: '255,206,140',
  heart: 0xffc46a, heartEmissive: 0xd8842a, flame: 0xff9a3c, flameLight: 0xffa85e,
  clouds: 0xf8e2c8, cloudOpacity: 0.32, ambient: 'embers', pillarH: 1.14, lintel: true,
  props: ['eight tall square Awwam pillars silhouetted beyond opponent rim (ruin, no altar)',
          'date-palm clusters + oasis pool glint at floor edge',
          'distant Ma\'rib dam wall and terraced fields on horizon',
          'ibex-frieze band (abstract carved ibex silhouettes) on pillar shafts',
          'crescent-and-disc bronze standard on lintel (emblem only, no idol)'],
  pillars: 'sandstone square pillars, ibex-frieze band, bronze crescent-disc trim, frankincense braziers (thin pale smoke)'
};

// ---- Research sheet (Gun's rule). Full citations in docs file.
var RESEARCH = {
 'ghul-gurun':{form:'Ghul (ghoul): female desert shapeshifter of pre-Islamic/early Arabic folklore; Ta\'abbata Sharran poem tradition fights a ghul; lures travellers by mimicking familiar voices, shifts to woman/hyena/camel',head:'woman\'s face half-shadowed under dark veil-cloak, hyena ears breaking through',body:'cloaked female figure dissolving into hyena hindquarters at the hem (mid-shift, one form only per panel)',limbs:'human arms with clawed hands; hyena paws below cloak',clothing:'dark modest travelling cloak and veil, sand-worn',weapons:'voice mimicry and claws; no weapon',symbols:'empty qifr wasteland, dead acacia, distant caravan fire',colours:'night indigo, sand grey, hyena tan',variants:'one donkey hoof in later folklore (not used); beautiful-woman lure form; hyena form',limits:'folklore creature; modest dress, no sexualised lure, no gore/cannibalism shown',mustNotChange:'female + cloak + hyena traits + desert night; never zombie, never generic demon horns'},
 'penjaga-karavan':{form:'INVENTED generic South Arabian frankincense-caravan guard (incense trade made Saba/Ma\'in rich); not a named historical person',head:'human, plain wrapped headcloth (no modern agal/keffiyeh pattern)',body:'lean human in tunic and cloak, round shield on arm',limbs:'human arms, spear in hand; dromedary camel beside him with frankincense sacks',clothing:'undyed wool tunic, brown cloak, sandals',weapons:'spear, round leather shield, short dagger at belt',symbols:'camel, resin sacks, desert track, distant watchtower',colours:'sand, undyed wool, leather brown, resin amber',variants:'none claimed',limits:'generic invented; no tribal insignia copied',mustNotChange:'camel + resin sacks + spear/shield + plain headcloth'},
 'antarah':{form:'Antarah ibn Shaddad al-Absi (trad. 525-608 CE), pre-Islamic poet-knight of Banu Abs, Mu\'allaqat author; son of Shaddad and Ethiopian Zabibah, born enslaved, won freedom in battle',head:'dark-skinned man, short black hair and beard, noble bearing',body:'powerful knight on black horse (horse at his side in card crop if needed)',limbs:'human arms; spear and sword, shield on arm',clothing:'mail shirt (dir\') over tunic, cloak, plain headcloth/helmet cap',weapons:'long spear (rumh), straight sword, round shield',symbols:'black horse, Najd desert, camp banners (plain, no text)',colours:'black horse, steel mail, deep red cloak, sand',variants:'later Sirat Antar romance exaggerates deeds; card uses poet-knight, not romance superhuman',limits:'historical-literary hero; skin must NOT be lightened; no slavery caricature, no Abla depiction needed',mustNotChange:'dark skin, black horse, spear+sword+shield, mail shirt'},
 'badai-samum':{form:'Samum/simoom: hot suffocating desert wind and dust wall of Arabia (natural phenomenon, not a deity)',head:'none (spell)',body:'towering orange dust wall swallowing dunes and a lone acacia',limbs:'none',clothing:'none',weapons:'heat and dust',symbols:'dune crest, bent palm/acacia, white-hot sky',colours:'burnt orange, ochre, bleached sky',variants:'khamsin is the Egyptian cousin wind; samum is Arabian',limits:'natural phenomenon only; no personified wind god',mustNotChange:'dust wall + dunes + no figure'},
 'athtar':{form:'Athtar (ʿAthtar): South Arabian Venus god, head of pantheon, thunderstorm/rain and natural irrigation; as Shariqan "the Eastern One" (morning star) invoked as avenger. MALE in South Arabia (cognate of female Mesopotamian Ishtar - do not copy her form)',head:'young bearded man, curled hair in Sabaean statue style, small eight-point star above (Venus)',body:'dignified human in long pleated Sabaean robe with shoulder shawl',limbs:'human arms; one raised with spear whose point is his symbol',clothing:'long pleated robe, shawl, sandals, bronze arm bands',weapons:'spear (spear-point is his attested symbol)',symbols:'Venus star, rain cloud, ibex/antelope (sacred to him) at his feet, lightning',colours:'storm teal-grey, bronze, rain silver, dawn gold star',variants:'Athtar Shariqan (east/morning) vs evening aspect; consort Hawbas',limits:'no canonical portrait survives: interpretation from symbols + statue dress only; dignified, no worship scene',mustNotChange:'MALE, spear, Venus star, ibex, rain; never female Ishtar copy, never wings'},
 'standar-sabit':{form:'INVENTED artefact from attested emblem: crescent-and-disc carved on South Arabian altars/stelae, mounted as a bronze standard; not a claimed historical relic',head:'none (artefact)',body:'bronze crescent cupping a disc atop a tall wooden standard pole, plain banner cloth below',limbs:'none',clothing:'none',weapons:'none',symbols:'crescent-and-disc, ibex frieze band on pole base (abstract)',colours:'bronze, gold disc, sandstone, deep teal banner',variants:'crescent-disc also beside Athtar/Shams; meaning debated (moon/sun, old/new moon)',limits:'emblem standard only; NOT an idol/baetyl, no altar, no readable musnad text',mustNotChange:'crescent cupping disc on pole; never a stone idol, never Kaaba-like cube'},
 'almaqah':{form:'Almaqah (Ilmuqah): national god of Saba, patron of Ma\'rib, protector of artificial irrigation; Awwam temple his oracular seat; Sabaeans called themselves his progeny. Long called moon god, now debated (bull/vine imagery suggests fertility/storm/solar traits)',head:'mature bearded man, curled hair/beard in Sabaean bronze-statue style, crescent-and-disc emblem above',body:'majestic human in long pleated robe and shawl, standing by irrigation channel',limbs:'human arms; curved sickle-like weapon ringed by lightning cluster (his monument emblem) in one hand',clothing:'long pleated robe, shoulder shawl, sandals, bronze torc/arm bands',weapons:'curved ceremonial weapon with lightning cluster',symbols:'crescent-and-disc, bull (sacred to him) and ibex beside him, vine motif, Ma\'rib dam/palms',colours:'bronze, sandstone gold, oasis teal, vine green',variants:'worshipped also in D\'mt/Aksum; epithets by temple (Lord of Awwam, Lord of the ibexes at Sirwah)',limits:'no canonical portrait: interpretation from emblems + statue dress; dignified, no altar/sacrifice/worshippers',mustNotChange:'crescent-disc, curved weapon + lightning, bull/ibex, irrigation setting'},
 'shams':{form:'Shams (Shamsum, Dhat-Ba\'dhanum): South Arabian sun GODDESS, patron/national deity of Himyar, minor role in Saba; northern counterpart Nuha; "shams" (sun) is feminine in Arabic',head:'woman, long dark hair under plain veil-cloth, radiant sun disc behind head',body:'dignified female figure in long pleated robe',limbs:'human arms, one raised toward dawn',clothing:'long robe in dawn gold/white, shawl, gold jewellery (plain, no copied sacred pattern)',weapons:'none; sunlight itself',symbols:'sun disc with rays, dawn over Himyarite highlands, palm silhouettes',colours:'dawn gold, white, warm amber, highland brown',variants:'local epithets for aspects (Dhat-Himyam, Dhat-Badan are related sun epithets/goddesses in lists)',limits:'FEMALE (never male Shamash copy); modest dignified dress, no pin-up, no worship scene; no canonical portrait',mustNotChange:'female, sun disc/rays, dawn, long robe'}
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
function validate() {
  var problems = [], seen = {}, counts = {};
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    var r = balanceRatio(c);
    if (r < 0.9 || r > 1.1) problems.push(c.id + ' ratio ' + r.toFixed(3));
    if (!MODEL_SPECS[c.id]) problems.push(c.id + ' missing model spec');
    if (!RESEARCH[c.id]) problems.push(c.id + ' missing research');
    counts[c.rarity] = (counts[c.rarity] || 0) + 1;
    counts[c.type] = (counts[c.type] || 0) + 1;
  });
  if (CARDS.length !== 8) problems.push('roster != 8');
  if (counts.Common !== 2 || counts.Rare !== 2 || counts.Epic !== 2 || counts.Legendary !== 2)
    problems.push('rarity split wrong');
  if (counts.Spell !== 1 || counts.Artefact !== 1 || counts.Unit !== 6)
    problems.push('type split wrong');
  return problems;
}

// ---- 3D model specs: colours/accessories match the art spec in docs. ----
var MODEL_SPECS = {
  'ghul-gurun':     { archetype: 'ghul', skin: 0xc8a888, garment: 0x2e2a3e, hair: 0x1e1a22, fur: 0x8a7458, female: true, accessories: ['veilCloak','hyenaEars','claws','hyenaHind'] },
  'penjaga-karavan':{ archetype: 'humanoid', skin: 0xa8764e, garment: 0xd8c8a8, cloak: 0x6a4a30, hair: 0x241c16, bulk: 0.95, accessories: ['headcloth','spear','shield','camel','resinSacks'] },
  'antarah':        { archetype: 'humanoid', skin: 0x5a3a28, garment: 0x8a2e2e, hair: 0x14100e, bulk: 1.15, accessories: ['mail','spear','sword','shield','blackHorse','cloak'] },
  'badai-samum':    { archetype: 'spell-samum', dust: 0xd88a3c, sand: 0xe8c088 },
  'athtar':        { archetype: 'humanoid', skin: 0xb08054, garment: 0x2e5a5e, hair: 0x241c16, bulk: 1.05, accessories: ['pleatedRobe','shawl','spear','venusStar','ibex','rainCloud'] },
  'standar-sabit':  { archetype: 'artefact-crescent-standard', bronze: 0xb07a34, gold: 0xe0aa3c, banner: 0x1e5a5e },
  'almaqah':        { archetype: 'humanoid', skin: 0xa8764e, garment: 0xe4d4ae, hair: 0x2a2018, bulk: 1.12, accessories: ['pleatedRobe','shawl','curvedWeapon','lightning','crescentDisc','bull','ibex'] },
  'shams':          { archetype: 'humanoid', skin: 0xc09064, garment: 0xf2e2bc, hair: 0x1e1610, female: true, accessories: ['pleatedRobe','veil','sunDisc','rays'] }
};

// ---- procedural builders (models.js pattern: ellipsoid bodies, tapered
// limb segments, lathe robes, tube tails/necks; no boxes). THREE passed in.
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
  var BRONZE = mat(0xb07a34, { metal: 0.8, rough: 0.4 });
  var STEEL = mat(0xb8c2cc, { metal: 0.85, rough: 0.3 });
  var DARK = mat(0x241e1a, { rough: 0.8 });
  var WOOD = mat(0x6a4a2e, { rough: 0.85 });
  function has(a) { return (spec.accessories || []).indexOf(a) >= 0; }

  function headHuman(p, y) {
    var skin = mat(spec.skin, { rough: 0.6 });
    var h = grp(p, 0, y, 0);
    ell(h, skin, 0, 0, 0, 0.155, 0.185, 0.165);
    ell(h, skin, 0, -0.10, 0.05, 0.115, 0.10, 0.12);
    ell(h, skin, 0, -0.02, 0.165, 0.032, 0.05, 0.045);
    [-1, 1].forEach(function (s) {
      ell(h, DARK, s * 0.058, 0.025, 0.145, 0.020, 0.016, 0.014);
      ell(h, skin, s * 0.155, -0.01, 0, 0.03, 0.055, 0.04);
    });
    var hairM = mat(spec.hair || 0x2a2018, { rough: 0.95 });
    ell(h, hairM, 0, 0.085, -0.045, 0.165, 0.14, 0.17); // hair cap
    if (spec.female) tube(h, [[0,0.10,-0.13],[0,-0.25,-0.20],[0.03,-0.62,-0.18]], 0.085, hairM);
    else ell(h, hairM, 0, -0.16, 0.07, 0.11, 0.13, 0.10); // beard
    parts.head = h; return h;
  }
  function spear(p, x, y, z, tilt) {
    var w = grp(p, x, y, z, tilt || 0, 0, 0); parts.weapon = w;
    seg(w, 0, -0.85, 0, 0, 0.85, 0, 0.028, WOOD);
    mesh(w, CONE, STEEL, 0, 1.04, 0, 0.055, 0.36, 0.03); // spear-point
    return w;
  }
  function shield(p, x, y, z) {
    var s = grp(p, x, y, z, 0, 0.5, 0); parts.shield = s;
    ell(s, mat(0x7a5636, { rough: 0.8 }), 0, 0, 0, 0.34, 0.38, 0.07);
    ell(s, BRONZE, 0, 0, 0.06, 0.10, 0.10, 0.05);
    mesh(s, TOR, BRONZE, 0, 0, 0.03, 0.30, 0.34, 0.30);
    return s;
  }
  function quadruped(p, x, z, furColor, kind) {
    // kind: camel | horse | bull | ibex — ellipsoid body, tube neck/tail.
    var m = mat(furColor, { rough: 0.9 }), g = grp(p, x, 0, z, 0, -0.35, 0);
    var legH = kind === 'ibex' ? 0.42 : 0.62, bodyY = legH + 0.28;
    ell(g, m, 0, bodyY, 0, 0.30, 0.30, 0.52);                       // body
    [[-0.16,0.34],[0.16,0.34],[-0.16,-0.36],[0.16,-0.36]].forEach(function (q) {
      seg(g, q[0], bodyY - 0.18, q[1], q[0], 0.04, q[1], 0.055, m);
      ell(g, DARK, q[0], 0.04, q[1] + 0.03, 0.06, 0.04, 0.09);     // hoof/foot
    });
    tube(g, [[0, bodyY + 0.1, -0.5], [0.05, bodyY - 0.25, -0.66], [0, 0.35, -0.6]], 0.035, m); // tail
    if (kind === 'camel') {
      ell(g, m, 0, bodyY + 0.30, -0.02, 0.24, 0.22, 0.30);         // single hump
      tube(g, [[0, bodyY + 0.15, 0.42], [0, bodyY + 0.55, 0.62], [0, bodyY + 0.78, 0.72]], 0.11, m);
      ell(g, m, 0, bodyY + 0.82, 0.86, 0.11, 0.12, 0.22);          // head
      [-1, 1].forEach(function (s) { ell(g, DARK, s * 0.09, bodyY + 0.88, 0.88, 0.025, 0.025, 0.02); });
      // frankincense sacks slung either side of the hump
      [-1, 1].forEach(function (s) {
        ell(g, mat(0xc8a878, { rough: 0.95 }), s * 0.34, bodyY + 0.18, -0.02, 0.16, 0.20, 0.22);
        ell(g, mat(0xd8a84e, { rough: 0.5, emissive: 0x6a4408, ei: 0.35 }), s * 0.34, bodyY + 0.36, -0.02, 0.10, 0.06, 0.13);
      });
    } else if (kind === 'horse') {
      tube(g, [[0, bodyY + 0.12, 0.4], [0, bodyY + 0.45, 0.58], [0, bodyY + 0.62, 0.66]], 0.13, m);
      ell(g, m, 0, bodyY + 0.60, 0.84, 0.12, 0.15, 0.26, 0.5, 0, 0);
      tube(g, [[0, bodyY + 0.72, 0.55], [0.04, bodyY + 0.4, 0.38], [0, bodyY + 0.05, 0.3]], 0.06, DARK); // mane
      [-1, 1].forEach(function (s) {
        mesh(g, CONE, m, s * 0.07, bodyY + 0.82, 0.62, 0.04, 0.16, 0.03, 0, 0, s * -0.15);
        ell(g, DARK, s * 0.10, bodyY + 0.66, 0.80, 0.025, 0.025, 0.02);
      });
      ell(g, mat(0x8a2e2e, { rough: 0.9 }), 0, bodyY + 0.26, -0.02, 0.32, 0.10, 0.34); // saddle cloth
    } else { // bull | ibex: horns are the identity
      ell(g, m, 0, bodyY + 0.12, 0.58, 0.20, 0.20, 0.24);
      ell(g, m, 0, bodyY + 0.02, 0.78, 0.14, 0.12, 0.14);          // muzzle
      [-1, 1].forEach(function (s) {
        ell(g, DARK, s * 0.13, bodyY + 0.18, 0.70, 0.03, 0.03, 0.02);
        if (kind === 'bull')
          tube(g, [[s*0.16, bodyY+0.28, 0.55],[s*0.34, bodyY+0.42, 0.52],[s*0.40, bodyY+0.66, 0.5]], 0.035, mat(0xe8dcc0,{rough:0.6}));
        else // ibex: long ridged horns sweeping back
          tube(g, [[s*0.10, bodyY+0.30, 0.55],[s*0.20, bodyY+0.62, 0.30],[s*0.16, bodyY+0.55, -0.05]], 0.04, mat(0x6a563e,{rough:0.8}));
        mesh(g, CONE, m, s * 0.20, bodyY + 0.16, 0.5, 0.05, 0.16, 0.03, 0, 0, s * 1.1); // ear
      });
      if (kind === 'ibex') ell(g, mat(0x4a3a2a,{rough:0.95}), 0, bodyY - 0.08, 0.72, 0.05, 0.14, 0.05); // beard
    }
    bob(g, 0.015, 1.4, x); parts[kind] = g; return g;
  }
  function crescentDisc(p, x, y, z, s) {
    var g = grp(p, x, y, z);
    mesh(g, TOR, BRONZE, 0, 0, 0, 0.30 * s, 0.30 * s, 0.30 * s, 0, 0, 0.5); // crescent ring
    ell(g, mat(0xe0aa3c, { metal: 0.7, rough: 0.35, emissive: 0x7a4c08, ei: 0.5 }),
        0, 0.10 * s, 0, 0.17 * s, 0.17 * s, 0.05 * s);                        // disc
    bob(g, 0.03, 1.2); parts.crescentDisc = g; return g;
  }
  function humanoid() {
    var bulk = spec.bulk || 1;
    var garment = mat(spec.garment, { rough: 0.85 });
    var skin = mat(spec.skin, { rough: 0.6 });
    var body = grp(root, 0, 0, 0); parts.body = body;
    if (has('pleatedRobe') || spec.female) {
      lathe(body, [[0.001,0.02],[0.42,0.02],[0.36,0.45],[0.27,0.95],[0.30,1.28],[0.20,1.48],[0.001,1.52]],
            garment, 0, 0, 0, bulk);
      for (var i = 0; i < 8; i++) { // pleat ridges
        var a = i / 8 * Math.PI * 2;
        tube(body, [[Math.cos(a)*0.40,0.06,Math.sin(a)*0.40],[Math.cos(a)*0.30,0.8,Math.sin(a)*0.30],
                    [Math.cos(a)*0.26,1.3,Math.sin(a)*0.26]], 0.018, garment);
      }
    } else {
      lathe(body, [[0.001,0.55],[0.30,0.55],[0.27,0.95],[0.30,1.28],[0.20,1.48],[0.001,1.52]],
            garment, 0, 0, 0, bulk);
      [-1, 1].forEach(function (s) { // legs + sandals
        seg(body, s * 0.13, 0.62, 0, s * 0.15, 0.08, 0.02, 0.085, skin);
        ell(body, WOOD, s * 0.15, 0.04, 0.08, 0.07, 0.03, 0.14);
      });
    }
    if (has('mail')) { // chainmail shirt over torso: steel lathe + ring rows
      lathe(body, [[0.001,0.78],[0.32,0.78],[0.31,1.28],[0.22,1.48],[0.001,1.52]],
            mat(0x9aa4ae, { metal: 0.75, rough: 0.45 }), 0, 0, 0, bulk);
      [0.95, 1.12, 1.29].forEach(function (yy) {
        mesh(body, TOR, STEEL, 0, yy, 0, 0.315 * bulk, 0.315 * bulk, 0.315 * bulk, Math.PI / 2, 0, 0);
      });
    }
    if (has('shawl') || has('cloak')) {
      var cloakM = mat(spec.cloak || 0x7a4a34, { rough: 0.92, side: true });
      tube(body, [[-0.24,1.46,0.10],[-0.34,1.0,-0.16],[-0.30,0.35,-0.30]], 0.13, cloakM);
      ell(body, cloakM, -0.20, 1.30, -0.10, 0.20, 0.42, 0.10, 0.15, 0, 0.2);
    }
    // arms: right raised if spear/star, left holds shield or rests
    var raised = has('spear') || has('sunDisc') || has('curvedWeapon');
    seg(body, 0.26 * bulk, 1.40, 0, 0.46, raised ? 1.62 : 1.05, 0.10, 0.075, skin);
    seg(body, -0.26 * bulk, 1.40, 0, -0.44, 1.02, 0.12, 0.075, skin);
    ell(body, skin, 0.46, raised ? 1.62 : 1.05, 0.10, 0.07, 0.08, 0.07);
    ell(body, skin, -0.44, 1.02, 0.12, 0.07, 0.08, 0.07);
    [-1, 1].forEach(function (s) { // bronze arm bands
      mesh(body, TOR, BRONZE, s * 0.34, 1.34, 0.04, 0.085, 0.085, 0.085, 0.4, 0, s * 0.7);
    });
    var head = headHuman(body, 1.72);
    if (has('headcloth') || has('veil')) {
      var cloth = mat(has('veil') ? 0xf2e2bc : 0xe8dcc0, { rough: 0.95 });
      ell(head, cloth, 0, 0.10, -0.03, 0.185, 0.15, 0.185);
      tube(head, [[0.14,0.06,-0.08],[0.20,-0.30,-0.14],[0.16,-0.58,-0.10]], 0.06, cloth);
      tube(head, [[-0.14,0.06,-0.08],[-0.20,-0.30,-0.14],[-0.16,-0.58,-0.10]], 0.06, cloth);
    }
    if (has('spear')) spear(body, 0.46, 1.62, 0.10, 0.12);
    if (has('shield')) shield(body, -0.52, 1.05, 0.22);
    if (has('sword')) { // straight sword at belt
      var sw = grp(body, 0.30, 0.95, 0.16, 0, 0, 0.5);
      seg(sw, 0, 0, 0, 0, 0.16, 0, 0.03, WOOD);
      ell(sw, STEEL, 0, -0.34, 0, 0.035, 0.34, 0.012);
      mesh(sw, TOR, GOLD, 0, 0.02, 0, 0.07, 0.07, 0.07, Math.PI / 2, 0, 0);
    }
    if (has('curvedWeapon')) { // Almaqah emblem: curved blade + lightning cluster
      var cw = grp(body, 0.46, 1.62, 0.10); parts.weapon = cw;
      tube(cw, [[0,-0.30,0],[0.05,0.05,0],[0.22,0.34,0],[0.42,0.42,0]], 0.035, BRONZE);
      ell(cw, BRONZE, 0.24, 0.30, 0, 0.20, 0.05, 0.02, 0, 0, 0.6);
      var boltM = mat(0xffe28a, { emissive: 0xd89a1e, ei: 1.0 });
      for (var b = 0; b < 5; b++) {
        var ba = b / 5 * Math.PI * 2;
        tube(cw, [[0.18,0.28,0],[0.18 + Math.cos(ba)*0.22, 0.28 + Math.sin(ba)*0.22, 0.03],
                  [0.18 + Math.cos(ba)*0.34, 0.28 + Math.sin(ba)*0.34, 0]], 0.014, boltM);
      }
      sway(cw, 'z', 0.06, 1.6);
    }
    if (has('venusStar')) { // eight-point Venus star above head
      var star = grp(body, 0, 2.22, -0.05); parts.venusStar = star;
      var starM = mat(0xfff0b8, { emissive: 0xd8a82e, ei: 1.0 });
      for (var k = 0; k < 8; k++) {
        var ka = k / 8 * Math.PI * 2;
        mesh(star, CONE, starM, Math.cos(ka) * 0.13, Math.sin(ka) * 0.13, 0,
             0.035, 0.20, 0.035, 0, 0, ka - Math.PI / 2);
      }
      ell(star, starM, 0, 0, 0, 0.07, 0.07, 0.05);
      bob(star, 0.04, 1.8);
      particles(body, 26, 0xbfe0e8, 0.035, 0.75, 1.6, 0.9); // rain motes
    }
    if (has('crescentDisc')) crescentDisc(body, 0, 2.28, -0.08, 1.15);
    if (has('sunDisc')) {
      var sun = grp(body, 0, 1.86, -0.24); parts.sunDisc = sun;
      ell(sun, mat(0xffc85e, { emissive: 0xd8841e, ei: 0.9, metal: 0.4, rough: 0.4 }),
          0, 0, 0, 0.42, 0.42, 0.06);
      mesh(sun, TOR, GOLD, 0, 0, 0.02, 0.44, 0.44, 0.44);
      for (var r2 = 0; r2 < 12; r2++) {
        var ra = r2 / 12 * Math.PI * 2;
        mesh(sun, CONE, GOLD, Math.cos(ra) * 0.56, Math.sin(ra) * 0.56, 0,
             0.045, 0.24, 0.045, 0, 0, ra - Math.PI / 2);
      }
      sway(sun, 'z', 0.05, 0.9);
      particles(body, 30, 0xffd98a, 0.04, 0.85, 1.8, 0.3);
    }
    if (has('camel')) quadruped(root, -0.95, -0.25, 0xc09a68, 'camel');
    if (has('blackHorse')) quadruped(root, -1.0, -0.30, 0x242024, 'horse');
    if (has('bull')) quadruped(root, -1.05, -0.20, 0x7a5c40, 'bull');
    if (has('ibex')) quadruped(root, 0.95, -0.15, 0xa88868, 'ibex');
    bob(body, 0.02, 1.5);
    return body;
  }

  if (spec.archetype === 'humanoid') {
    humanoid();
  } else if (spec.archetype === 'ghul') {
    // Mid-shift: cloaked woman above, hyena hindquarters below the hem.
    var cloakM = mat(spec.garment, { rough: 0.95 });
    var skin = mat(spec.skin, { rough: 0.6 });
    var fur = mat(spec.fur, { rough: 0.95 });
    var g = grp(root, 0, 0, 0); parts.body = g;
    lathe(g, [[0.001,0.30],[0.40,0.30],[0.33,0.80],[0.26,1.25],[0.19,1.48],[0.001,1.52]], cloakM, 0, 0, 0, 1);
    ell(g, fur, 0, 0.34, -0.28, 0.30, 0.26, 0.34);                    // hyena hindquarters
    [[-0.16,-0.42],[0.16,-0.42]].forEach(function (q) {
      seg(g, q[0], 0.34, q[1], q[0], 0.05, q[1] + 0.06, 0.06, fur);
      ell(g, DARK, q[0], 0.05, q[1] + 0.12, 0.06, 0.04, 0.10);       // paw
    });
    tube(g, [[0,0.48,-0.58],[0.06,0.30,-0.78],[0,0.14,-0.72]], 0.04, fur); // tail
    seg(g, 0.24, 1.38, 0, 0.48, 1.10, 0.18, 0.065, skin);            // arms reaching
    seg(g, -0.24, 1.38, 0, -0.46, 1.14, 0.14, 0.065, skin);
    [0.48, -0.46].forEach(function (hx, hi) {                          // clawed hands
      ell(g, skin, hx, hi ? 1.14 : 1.10, hi ? 0.14 : 0.18, 0.065, 0.075, 0.065);
      for (var c = -1; c <= 1; c++)
        mesh(g, CONE, DARK, hx + c * 0.045, (hi ? 1.14 : 1.10) - 0.10, (hi ? 0.14 : 0.18) + 0.05,
             0.014, 0.11, 0.014, 2.6, 0, c * 0.3);
    });
    var head = headHuman(g, 1.72);
    ell(head, cloakM, 0, 0.10, -0.04, 0.19, 0.16, 0.19);             // veil
    tube(head, [[0.15,0.04,-0.08],[0.21,-0.34,-0.14]], 0.06, cloakM);
    tube(head, [[-0.15,0.04,-0.08],[-0.21,-0.34,-0.14]], 0.06, cloakM);
    [-1, 1].forEach(function (s) {                                     // hyena ears through veil
      mesh(head, CONE, fur, s * 0.12, 0.26, -0.02, 0.06, 0.20, 0.035, 0, 0, s * -0.25);
      ell(head, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.7 }), s * 0.058, 0.025, 0.15, 0.022, 0.018, 0.014);
    });
    sway(g, 'y', 0.08, 1.1); bob(g, 0.025, 1.7);
    particles(root, 18, 0x9aa8c8, 0.03, 0.7, 1.2, 0.1);
  } else if (spec.archetype === 'spell-samum') {
    var dustM = mat(spec.dust, { rough: 1, opacity: 0.82 });
    var sandM = mat(spec.sand, { rough: 1 });
    ell(root, sandM, 0, 0.10, 0, 0.95, 0.22, 0.80);                   // dune base
    ell(root, sandM, -0.55, 0.16, -0.3, 0.6, 0.26, 0.5);
    var wall = grp(root, 0, 0, -0.25); parts.dustWall = wall;
    for (var i = 0; i < 9; i++) {                                     // dust wall billows
      var wx = -0.85 + i * 0.21, wh = 0.9 + Math.sin(i * 1.3) * 0.35;
      ell(wall, dustM, wx, wh, Math.sin(i * 2.1) * 0.12, 0.30, 0.62, 0.30);
      ell(wall, dustM, wx + 0.08, wh + 0.55, 0.05, 0.24, 0.42, 0.24);
    }
    tube(root, [[0.55,0.05,0.35],[0.58,0.55,0.32],[0.72,0.85,0.28]], 0.045, WOOD); // bent acacia
    ell(root, mat(0x5a6a3a, { rough: 0.95 }), 0.85, 0.92, 0.26, 0.34, 0.12, 0.30, 0, 0, -0.35);
    sway(wall, 'z', 0.04, 1.3); bob(wall, 0.05, 1.1);
    particles(root, 60, 0xf0b868, 0.045, 1.0, 2.0, 0.1);
  } else if (spec.archetype === 'artefact-crescent-standard') {
    ell(root, mat(0xc8ae84, { rough: 0.9 }), 0, 0.10, 0, 0.55, 0.20, 0.55); // sandstone base
    seg(root, 0, 0.15, 0, 0, 2.05, 0, 0.045, WOOD);                   // standard pole
    [0.55, 0.85, 1.15].forEach(function (yy) {
      mesh(root, TOR, BRONZE, 0, yy, 0, 0.075, 0.075, 0.075, Math.PI / 2, 0, 0);
    });
    var banner = grp(root, 0, 1.55, 0); parts.banner = banner;        // plain banner cloth
    ell(banner, mat(spec.banner, { rough: 0.92, side: true }), 0.30, -0.28, 0, 0.30, 0.34, 0.035);
    ell(banner, GOLD, 0.30, -0.02, 0.03, 0.28, 0.035, 0.02);
    sway(banner, 'y', 0.12, 1.4);
    crescentDisc(root, 0, 2.32, 0, 1.5);
    particles(root, 22, 0xffd98a, 0.035, 0.7, 1.6, 0.6);
  }

  root.userData = {
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t); },
    parts: parts,
    meta: { id: id, model: card.model, archetype: spec.archetype,
            emergence: emergenceFor(card) }
  };
  return root;
}
function registerModels(registry) {
  CARDS.forEach(function (c) {
    registry[c.id] = function (THREE) { return buildModel(c.id, THREE); };
  });
  return registry;
}

return { FACTION: FACTION, CARDS: CARDS, byId: byId, FUSIONS: FUSIONS,
         ARENA: ARENA, VOICES: VOICES, RESEARCH: RESEARCH,
         MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
         registerModels: registerModels, cardValue: cardValue,
         cardBudget: cardBudget, balanceRatio: balanceRatio,
         emergenceFor: emergenceFor, validate: validate };
});
