// Aether Duel — expansion mythology: Hungarian (Magyar), 8 cards.
// Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Units + 1 Spell + 1 Artefact.
// Plain script like data.js/models.js: window.AD.MYTH_HUNGARIAN in browser,
// module.exports under Node. Coordinator integration (no existing file edited):
//   CARDS -> append to catalogue (schema matches game/src/cards.js exactly).
//   FACTION/HERO_POWER -> merge into data.js FACTIONS. VOICES -> audio.js map.
//   ARENA -> palette fields match arenas.js ARENAS entries; add props/pillars.
//   FUSIONS -> extra recipes into the existing fusion pool (no new cards).
//   buildModel(id, THREE) -> living procedural 3D form matching the 2D art
//     spec in RESEARCH[id].art2d: Group base y=0, faces +Z,
//     userData {idle(t), parts, meta}. No BoxGeometry; shaped forms only.
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio 0.90-1.10 (validate() recomputes; table in docs/myth-hungarian.md).
//
// RESEARCH RULE (Gun): canonical form researched before art/model. Hungarian
// material is fragmentary: medieval chronicles + folklore + archaeology, much
// reconstructed in the 19th c. (Ipolyi, Magyar Mythologia 1854). RESEARCH[id]
// therefore separates attested form, later variant, and game invention.
// Respect limits: "Isten" is also the modern Hungarian word for God, and
// Boldogasszony was later identified with the Virgin Mary — depictions stay
// dignified, no sacred text, no Holy Crown/coat-of-arms, no ritual scene,
// no national-flag costume. Táltos gets NO Siberian drum/antler headdress
// (no serious evidence for a Hungarian shaman drum). Turul is a FALCON
// (saker-like), not an eagle. Csodaszarvas card uses the regös-song antlered
// stag; the chronicle animal is an antlerless hind (noted, not hidden).
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_HUNGARIAN = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTION = { name: 'Hungarian', god: 'Isten', color: '#c98a3d',
  identity: 'Panduan langit & stepa: terbang/menuntun pindah jalur, petir peringatan, tembaga Hadúr; rapuh tanpa formasi' };
var HERO_POWER = { name: 'Mennykő Isten', cost: 2, god: 'Isten', color: '#c98a3d',
  desc: 'Petir peringatan: 2 damage ke satu unit musuh. Tanpa unit musuh: sembuhkan kristalmu terlemah 2.' };
// Benchmark: Zeus lane damage / Poseidon wave+heal / Hades token (2 energy):
// single-target 2 or heal 2 is comparable swing, never strictly better.

var VOICES = { // audio.js VOICES shape {f:Hz,t:waveform} + character note
  Hungarian: { f: 139, t: 'triangle', character: 'steppe-warm, measured, distant wind' },
  isten: { f: 92, t: 'sine', character: 'vast calm sky bass, thunder far below words' },
  turul: { f: 523, t: 'sawtooth', character: 'falcon cry formant, short and piercing, no speech' },
  hadur: { f: 110, t: 'square', character: 'forge-deep baritone, copper ring on consonants' },
  csodaszarvas: { f: 330, t: 'sine', character: 'soft bell-like stag call, mostly silence and hoofbeats' },
  taltos: { f: 165, t: 'triangle', character: 'quiet trance murmur, unhurried' },
  tunder: { f: 392, t: 'sine', character: 'playful bright soprano, laughter at phrase ends' }
};

// [id,name,epithet,rarity,type,cost,atk,hp,effectValue,effect,fx,keywords,model,artFocusY,flavour]
// fx reuses engine keys; new keys flagged in docs with nearest fallback:
// spellMennyko->zeusLane(single-target), artIstenKardja->artMjolnir,
// hadurForge->enrage, csodaGuide->moveOnce, turulHunt->huntWeak,
// istenSky->zeusLane.
var RAW = [
  ['taltos','Táltos','Yang Terpilih Sejak Lahir','Common','Unit',2,2,3,0.6,
    'Révülés: tarik 1 kartu saat gugur','drawOnDeath',['draw'],'taltos-seer',0.36,
    'Ia tidak belajar melihat. Ia lahir sudah melihat.'],
  ['tunder','Tündér','Peri Pemberi Harapan','Common','Unit',2,1,3,1.2,
    'Sembuhkan kristal 2','healCrystal',['heal'],'tunder-fairy',0.38,
    'Minta baik-baik. Ia suka yang sopan, dan yang berani.'],
  ['mennyko','Mennykő','Petir Peringatan Isten','Rare','Spell',3,0,0,7.0,
    '3 damage ke satu unit musuh','spellMennyko',['crystal-damage'],'spell-lightning-stone',0.45,
    'Langit tidak berteriak. Langit memperingatkan sekali.'],
  ['isten-kardja','Isten Kardja','Pedang Tuhan Tempaan Hadúr','Rare','Artefact',4,0,0,8.5,
    'Unit Hungarian +1 ATK','artIstenKardja',['buff'],'artefact-god-sword',0.48,
    'Ditempa di hutan tembaga. Ditemukan di tanah. Ditakuti di mana-mana.'],
  ['hadur','Hadúr','Tuan Pasukan, Pandai Besi Dewa','Epic','Unit',6,6,6,2.2,
    'Zirah tembaga: -1 damage pertama, amuk +1 ATK saat terluka','hadurForge',['shield','enrage','buff'],'hadur-copper-smith',0.36,
    'Tembaganya bukan hiasan. Itu janji perang.'],
  ['csodaszarvas','Csodaszarvas','Rusa Ajaib Penuntun','Epic','Unit',5,3,6,3.4,
    'Tuntun: pindah jalur sekali, sembuhkan kristal 2','csodaGuide',['move','heal'],'csodaszarvas-stag',0.42,
    'Ikuti ia, dan tanah asing berubah jadi rumah.'],
  ['turul','Turul','Elang Penjaga Álmos','Legendary','Unit',7,6,5,5.0,
    'Terbang: lewati unit darat, buru unit terlemah','turulHunt',['flying','hunt'],'turul-falcon',0.40,
    'Di puncak Pohon Dunia ia menunggu. Lalu ia turun.'],
  ['isten','Isten','Bapak Emas Langit','Legendary','Unit',8,5,8,5.0,
    'Petir langit: 2 damage ke satu jalur, sembuhkan kristal 2','istenSky',['heal'],'isten-sky-father',0.34,
    'Ia mengawasi dari langit. Peringatannya datang sebagai petir.']
];

var CARDS = RAW.map(function (r) {
  return { id: r[0], slug: r[0], name: r[1], epithet: r[2], faction: 'Hungarian',
    rarity: r[3], type: r[4], cost: r[5], atk: r[6], hp: r[7],
    effectValue: r[8], effect: r[9], fx: r[10], keywords: r[11],
    model: r[12], artFocus: { x: 0.5, y: r[13] }, flavour: r[14],
    art: 'assets/art/' + r[0] + '.jpg',
    cardArt: 'assets/cards/' + r[0] + '.jpg',
    legendaryArrival: r[3] === 'Legendary' };
});
var byId = {}; CARDS.forEach(function (c) { byId[c.id] = c; });

// Cross-mythology fusion recipes into the existing 6-card fusion pool
// (invented combinations, labelled as such; no new fusion card/art slot).
var FUSIONS = [
  { id: 'griffin-badai', recipe: ['turul', 'pegasus'], minCombinedCost: 7, energyCost: 1,
    note: 'Hungarian x Olympus: falcon guardian + winged horse (INVENTED)' },
  { id: 'titan-aether', recipe: ['hadur', 'hercules'], minCombinedCost: 8, energyCost: 1,
    note: 'Hungarian x Olympus: copper smith-god + hero strength (INVENTED)' }
];

var ARENA = {
  id: 'vilagfa', name: 'Puszta & Pohon Dunia', unlock: 'Menang melawan kubu Hungarian',
  sky: { low: [0.42,0.30,0.22], mid: [0.88,0.62,0.38], top: [0.55,0.68,0.82],
         sunDir: [-0.55,0.32,-0.79], sunCol: [1.0,0.82,0.52] },
  fog: { color: 0x8a6a4a, near: 44, far: 135 },
  hemi: [0xffe4bc, 0x4a3a28, 1.05],
  sun: [0xffd9a0, 2.9, -24, 20, -26], fill: [0xa8c4d8, 0.5],
  stone: { h: 34, s: 16, l: 40 }, marble: '#5a4632', rock: { h: 30, s: 18, l: 30 },
  trim: 0xb87333, trimEmissive: 0x3a1e08, rune: '255,205,140',
  heart: 0xffc46b, heartEmissive: 0xd88a2e, flame: 0xff8a3c, flameLight: 0xffa04e,
  clouds: 0xf2ddc0, cloudOpacity: 0.4, ambient: 'embers', pillarH: 1.08, lintel: false,
  props: ['great Világfa (World Tree) behind opponent crystals: trunk centre-back, ' +
          'canopy tiers gold/silver/copper leaves, golden apples, Turul silhouette perched at crown (static, small)',
          'steppe grass tufts + reed beds at rim rocks, distant low hills, yurt silhouette far left (plain, no flags)',
          'three braziers = three worlds (Upper/Middle/Under), no altar, no ritual objects'],
  pillars: 'carved dark-wood pillars on two-step stone plinths sunk into floor, mirrored pairs following lanes ' +
           '(x -4.9/0/+4.9 rim rule), abstract tulip/heart-leaf carving band (folk motif, no text, no coat of arms), ' +
           'copper capital rings; never in a lane or before a crystal'
};

// ---- Research sheet: form/head/body/limbs/clothing/weapons/symbols/colours/
// variants/limits/mustNotChange + art2d (flat 2D hand-card painting spec).
// Full citations in docs/myth-hungarian.md.
var RESEARCH = {
 taltos:{form:'Hungarian folk-belief specialist, chosen before birth (teeth/extra bone/caul signs), révülés trance, heals/foretells, fights rival táltos as bull/stallion/flame for weather; Ipolyi 1854 is the classic collection',
  head:'ordinary human head, calm closed-eye trance expression (no headdress)',body:'slim human, seated/standing by a tree',
  limbs:'human arms, one hand on tree trunk (tree-climbing test motif); extra finger is a birth sign in text only, NOT modelled grotesquely',
  clothing:'plain undyed linen shirt, dark wool cloak, belt (folk dress, no embroidered national costume)',
  weapons:'none; faint white-bull/flame aura silhouette behind him = ecstatic combat form',
  symbols:'tree, stars, faint bull aura',colours:'linen cream, bark brown, star white, pale flame blue',
  variants:'female táltos attested; táltos horse in tales; drum is a scholarly import with no serious Hungarian evidence',
  limits:'living folk/native-faith resonance: respectful, no ritual re-enactment, no Siberian shaman costume',
  mustNotChange:'plain cloak + tree + trance; NEVER drum, antler headdress, feather costume',
  art2d:'Painterly, dusk steppe, táltos in plain cloak hand on a lone tree, eyes closed, translucent white bull of pale flame behind/above, stars emerging; one subject, correct hands, no text.'},
 tunder:{form:'Tündérek, fairies of Hungarian folklore: beautiful young female beings, purity or playful/foxy, aid humans, grant wishes',
  head:'young woman, long loose hair with small wildflowers',body:'graceful female figure, modest flowing dress',
  limbs:'human arms open in offering gesture',clothing:'long flowing pale dress with woven belt, bare feet; NO insect/butterfly wings (folklore form, wings are modern fairy art)',
  weapons:'none; light motes/wish sparks from hands',symbols:'meadow flowers, dawn light, three wish-motes',
  colours:'pale gold, meadow green, dawn pink',variants:'Tündér Ilona (Fairy Helen) in tales; playful trickster variants',
  limits:'modest, joyful, not sexualised pin-up fairy',mustNotChange:'young woman, flowing dress, wish-motes, no wings',
  art2d:'Dawn meadow, tündér mid-step in flowing pale dress releasing three golden wish-motes, flowers in hair, playful smile; soft single light source, no wings, no text.'},
 mennyko:{form:'Mennykő, lightning as Isten warning from the Upper World (spell, no person depicted)',
  head:'none (spell)',body:'single lightning bolt striking steppe stone, storm sky',limbs:'none',clothing:'none',
  weapons:'lightning itself',symbols:'split standing stone, scorched grass ring, distant Világfa silhouette',
  colours:'storm slate, lightning white-gold, steppe ochre',variants:'mennykő also folk name for thunderstones (fossil/axe finds) — stone in art nods to it',
  limits:'natural phenomenon + warning motif, no deity portrait',mustNotChange:'one bolt, one stone, empty steppe',
  art2d:'Vast storm steppe, one white-gold bolt splitting a standing stone, grass ring scorched, tiny world-tree silhouette far back; dramatic but clean, no people, no text.'},
 'isten-kardja':{form:'Sword of God (Isten kardja), forged by Hadúr, found by Attila, secured his rule; root in Jordanes Sword of Mars legend, Hungarian reception later',
  head:'none (artefact)',body:'straight double-edged sword upright, copper-gold fittings, plain steel blade',
  limbs:'none',clothing:'none',weapons:'itself',symbols:'copper forge glow, steppe dawn behind, no crown, no coat of arms',
  colours:'steel grey, copper, dawn gold',variants:'flaming sword in later Turul emblem art (not used here, blade unlit)',
  limits:'legendary artefact still-life; not the Holy Crown, no national insignia',mustNotChange:'upright sword, copper fittings, unlit blade',
  art2d:'Still life: upright sword point-down in steppe earth at dawn, copper pommel/guard catching light, grass and distant hills; reverent, no hands, no text, no insignia.'},
 hadur:{form:'Hadúr/Hodúr, short for Hadak Ura (Lord of Armies): fire then war god, third son of Arany Atyácska & Hajnal Anyácska, smith of the gods in the Copper Forest on the World Tree; name partly 19th-c. literary reconstruction (Ipolyi/Vörösmarty/Arany), concept older',
  head:'great man, long hair and beard',body:'powerful human smith-warrior',
  limbs:'human arms, hammer raised over anvil, copper shield on other arm',
  clothing:'armour of PURE COPPER (sacred metal), dark wool under-tunic; no horned helmet',
  weapons:'copper hammer + copper sword at belt (forged Isten kardja)',symbols:'anvil, forge fire, copper-leaf forest, white stallion far background (sacrifice custom noted in text, NOT depicted as sacrifice)',
  colours:'copper, forge orange, dark brown, copper-green patina accents',
  variants:'horse-archer representation in some modern art (not used; smith form is the distinctive one)',
  limits:'no animal sacrifice scene, no Attila portrait',mustNotChange:'long hair, copper armour, hammer+anvil, copper forest',
  art2d:'Hadúr at anvil in copper-leaf forest, hammer raised mid-strike, sparks, copper armour glowing warm, sword at belt; heroic three-quarter pose, correct hands, no text.'},
 csodaszarvas:{form:'Miraculous Stag/Hind of origin legend: Simon of Kéza (1280s) hind leads Hunor & Magor to Maeotis marshes (antlerless female, no special appearance); regös midwinter songs: antlered csodafiúszarvas with thousand antler branches, candles on tips, sun on brow, moon on side, stars on flank; Arany 1863 ballad fixed the white-stag image. CARD = regös/Arany variant, labelled',
  head:'stag head, great branching antlers with small candle-flames at tips, rising sun disc between antlers',
  body:'white (golden-tinged) deer body, moon crescent marking on flank, star specks on hindquarter',
  limbs:'four deer legs mid-leap over marsh reeds',clothing:'none',weapons:'none; it guides, never fights',
  symbols:'sun/moon/stars on body, reeds, marsh water, dawn',colours:'white-gold coat, dawn amber, reed green, marsh blue',
  variants:'chronicle hind (no antlers/markings) is the older text form; golden instead of white in some tellings',
  limits:'guide/omen, never hunted/killed on card, no hunters with bows aimed at it',
  mustNotChange:'white stag, candle antlers, sun between antlers, moon on flank, leaping reeds',
  art2d:'White stag leaping marsh reeds at dawn, candle flames on antler tips, small sun between antlers, crescent moon on flank; luminous but painterly, no hunters, no text.'},
 turul:{form:'Mythological bird of prey, mostly falcon (saker-like; word Turkic toğrïl), protector of infant Álmos, Emese dream in Gesta Hungarorum/Chronicon Pictum, dwells atop Világfa; Rakamaz 10th-c. disc: bird holding small birds, leafy branch in beak; spread-wing sword-in-talons form is later emblem/statue tradition',
  head:'falcon head, hooked beak, fierce eye; NO crown (crown-headed is later heraldic variant)',
  body:'large falcon body, broad spread wings',limbs:'two wings fully spread, talons gripping a leafy branch (Rakamaz motif; sword variant noted, not used)',
  clothing:'none',weapons:'talons/beak',symbols:'world-tree crown below, dawn sky, branch',
  colours:'saker brown-cream barred feathers, dawn gold rim light',
  variants:'eagle-like in some art (rejected: linguistic evidence = falcon); crown/sword emblem form',
  limits:'national symbol: dignified, no flag, no coat of arms, no Emese scene',mustNotChange:'falcon (not eagle), spread wings, branch in talons, no crown',
  art2d:'Great saker falcon wings fully spread above world-tree canopy at dawn, leafy branch in talons, barred cream-brown feathers; cinematic from slightly below, correct wing anatomy, no crown/sword/flag/text.'},
 isten:{form:'Isten, most important god of Upper World: controls world, shapes fate, watches Middle World, warns by lightning (mennykő), created world with Ördög help; older name Arany Atyácska (Golden Father), consort Hajnal Anyácska/Boldogasszony; Isten is also modern Hungarian for God — reconstruction, no canonical portrait',
  head:'elder sky-father, long grey-gold hair and beard, calm watchful face (artistic form, labelled)',
  body:'towering robed human figure standing in sky above steppe, one hand open in blessing/warning',
  limbs:'human arms, one raised toward storm cloud, lightning answering at distance (not held like a weapon)',
  clothing:'plain deep-blue/gold-trimmed robe, no crown, no halo, no church vestments',
  weapons:'none held; distant mennykő bolt',symbols:'sky tent, stars, Világfa crown far below, sun/moon small at robe hem',
  colours:'sky blue, gold, storm grey, dawn amber',variants:'Arany Atyácska golden-father form; tengri-like sky god comparisons are scholarly theory',
  limits:'MAXIMUM respect: dignified creator, no caricature, no Christian iconography (no halo/cross/church), no sacred text',
  mustNotChange:'elder, robe, open hand, distant lightning, sky above steppe; never halo/crown/lightning-in-fist',
  art2d:'Elder sky-father in blue-gold robe standing in dawn sky above tiny steppe and world-tree, one open hand raised, single distant lightning bolt answering; vast, calm, painterly, no halo/crown/text.'}
};

/* ================= 3D emergence (procedural, living) =================
   Same contract as models.js: Group base y=0, faces +Z, idle(t) breathes/
   sways/blinks-by-head-turn, wings/tail/ears/aura move; rarity scale
   Common .78 / Rare .95 / Epic 1.18 / Legendary 1.45. Form, colours,
   clothing and weapons match RESEARCH/art2d exactly. */
var SCALE = { Common: 0.78, Rare: 0.95, Epic: 1.18, Legendary: 1.45 };
function buildModel(id, THREE) {
  if (!THREE) throw new Error('buildModel(id, THREE): THREE is required');
  var card = byId[id]; if (!card) return null;
  var g = new THREE.Group(); g.name = 'myth-hungarian-' + id;
  var parts = {}, anim = [];
  function M(c, rough, metal, emissive, ei, opacity) {
    var p = { color: c, roughness: rough == null ? 0.65 : rough, metalness: metal || 0 };
    if (emissive) { p.emissive = emissive; p.emissiveIntensity = ei == null ? 0.8 : ei; }
    if (opacity != null && opacity < 1) { p.transparent = true; p.opacity = opacity; }
    return new THREE.MeshStandardMaterial(p);
  }
  function mesh(geo, mat, x, y, z, parent) {
    var m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = true; m.receiveShadow = true; (parent || g).add(m); return m;
  }
  function ell(rx, ry, rz, mat, x, y, z, parent) {
    var m = mesh(new THREE.SphereGeometry(1, 20, 14), mat, x, y, z, parent);
    m.scale.set(rx, ry, rz); return m;
  }
  function limb(x1, y1, z1, x2, y2, z2, r, mat, parent) { // tapered segment
    var a = new THREE.Vector3(x1, y1, z1), b = new THREE.Vector3(x2, y2, z2);
    var d = b.clone().sub(a), len = d.length();
    var m = mesh(new THREE.CylinderGeometry(r * 0.72, r, len, 10), mat, 0, 0, 0, parent);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    return m;
  }
  function cone(r, h, mat, x, y, z, parent) {
    return mesh(new THREE.ConeGeometry(r, h, 14), mat, x, y, z, parent);
  }
  function baseDisc(r, c) {
    var m = mesh(new THREE.CylinderGeometry(r, r * 1.08, 0.07, 28), M(c, 0.9), 0, 0.035, 0);
    m.receiveShadow = true; return m;
  }
  function auraRing(r, c, y) {
    var m = mesh(new THREE.TorusGeometry(r, 0.022, 8, 40),
      M(c, 0.4, 0, c, 1.1, 0.75), 0, y || 0.1, 0);
    m.rotation.x = Math.PI / 2; parts.aura = m;
    anim.push(function (t) { m.rotation.z = t * 0.7; m.position.y = (y || 0.1) + Math.sin(t * 2) * 0.03; });
    return m;
  }
  // Humanoid: robe (lathe), torso, head+hair, arms; opts dress colours/props.
  function humanoid(o) {
    baseDisc(0.52, 0x6a5138);
    var robePts = [];
    [[0.001,0],[0.40,0.02],[0.34,0.35],[0.24,0.85],[0.20,1.15],[0.23,1.32]].forEach(function (p) {
      robePts.push(new THREE.Vector2(p[0], p[1])); });
    var robe = mesh(new THREE.LatheGeometry(robePts, 22), M(o.robe, 0.92), 0, 0.05, 0);
    parts.body = robe;
    if (o.belt) { var belt = mesh(new THREE.TorusGeometry(0.225, 0.035, 8, 24), M(o.belt, 0.8), 0, 1.12, 0);
      belt.rotation.x = Math.PI / 2; }
    if (o.chest) ell(0.24, 0.30, 0.17, M(o.chest, o.chestMetal ? 0.35 : 0.8, o.chestMetal ? 0.85 : 0), 0, 1.38, 0.02);
    var headG = new THREE.Group(); headG.position.set(0, 1.78, 0); g.add(headG); parts.head = headG;
    ell(0.17, 0.20, 0.18, M(0xd9a37e, 0.6), 0, 0, 0, headG);
    ell(0.185, 0.16, 0.185, M(o.hair, 0.95), 0, 0.09, -0.035, headG); // hair cap
    ell(0.10, o.longHair ? 0.42 : 0.18, 0.07, M(o.hair, 0.95), 0, o.longHair ? -0.30 : -0.10, -0.15, headG);
    if (o.beard) ell(0.13, o.beard, 0.09, M(o.hair, 0.95), 0, -0.20, 0.10, headG);
    [-0.065, 0.065].forEach(function (x) { ell(0.022, 0.028, 0.02, M(0x2a1c12, 0.4), x, 0.02, 0.165, headG); });
    function arm(side, pose) { // pose: [elbowX,elbowY,handX,handY,handZ]
      var sh = [side * 0.24, 1.52, 0];
      limb(sh[0], sh[1], 0, pose[0], pose[1], pose[2] * 0.4, 0.075, M(o.robe, 0.92));
      limb(pose[0], pose[1], pose[2] * 0.4, pose[3], pose[4], pose[5], 0.055, M(0xd9a37e, 0.6));
      ell(0.06, 0.075, 0.06, M(0xd9a37e, 0.6), pose[3], pose[4], pose[5]);
      return [pose[3], pose[4], pose[5]];
    }
    parts.handL = arm(-1, o.armL); parts.handR = arm(1, o.armR);
    anim.push(function (t) {
      robe.scale.y = 1 + Math.sin(t * 1.6) * 0.012;               // breathing
      headG.rotation.y = Math.sin(t * 0.45) * 0.16;                // looking about
      headG.position.y = 1.78 + Math.sin(t * 1.6) * 0.015;
    });
    return headG;
  }

  if (id === 'taltos') {
    humanoid({ robe: 0x8a7a5c, belt: 0x4a3420, hair: 0x3a2a1c, longHair: true,
      armL: [-0.42, 1.25, 0.1, -0.52, 1.05, 0.22], armR: [0.40, 1.28, 0.1, 0.30, 1.02, 0.28] });
    // lone tree his hand rests toward + pale bull-flame aura behind
    limb(-0.78, 0, -0.25, -0.70, 1.5, -0.25, 0.09, M(0x4a3420, 0.95));
    ell(0.55, 0.42, 0.5, M(0x4d6b35, 0.95), -0.68, 1.85, -0.25);
    ell(0.4, 0.32, 0.38, M(0x5d7d40, 0.95), -0.35, 2.05, -0.3);
    var bull = new THREE.Group(); bull.position.set(0.15, 1.55, -0.55); g.add(bull); parts.auraBull = bull;
    var bm = M(0xbfe0ff, 0.3, 0, 0x6fb7ff, 0.9, 0.4);
    ell(0.42, 0.26, 0.2, bm, 0, 0, 0, bull); ell(0.18, 0.17, 0.16, bm, 0.48, 0.05, 0, bull);
    [-1, 1].forEach(function (s) {
      var horn = mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 14, Math.PI * 0.8), bm, 0.48, 0.16, s * 0.14, bull);
      horn.rotation.set(s * 0.7, 0, -0.6);
    });
    anim.push(function (t) { bull.position.y = 1.55 + Math.sin(t * 1.3) * 0.07;
      bull.rotation.y = Math.sin(t * 0.5) * 0.12; });
    auraRing(0.58, 0x9fd0ff);
  } else if (id === 'tunder') {
    humanoid({ robe: 0xf0dfae, belt: 0x7d9b4d, hair: 0x8a5a2e, longHair: true,
      armL: [-0.45, 1.35, 0.15, -0.62, 1.55, 0.35], armR: [0.45, 1.35, 0.15, 0.62, 1.55, 0.35] });
    var motes = [];
    for (var i = 0; i < 3; i++) {
      var mo = ell(0.055, 0.055, 0.055, M(0xffd76b, 0.3, 0, 0xffb52e, 1.6), 0, 0, 0);
      motes.push(mo);
    }
    parts.motes = motes;
    anim.push(function (t) { motes.forEach(function (mo, k) {
      var a = t * 1.4 + k * 2.09;
      mo.position.set(Math.cos(a) * 0.62, 1.62 + Math.sin(t * 2.2 + k) * 0.12, Math.sin(a) * 0.4 + 0.15); }); });
    auraRing(0.55, 0xffd76b);
  } else if (id === 'mennyko') {
    baseDisc(0.6, 0x5a4632);
    ell(0.30, 0.55, 0.26, M(0x7a7268, 0.95), -0.10, 0.55, 0);       // split stone halves
    var half = ell(0.26, 0.48, 0.23, M(0x6b6359, 0.95), 0.24, 0.44, 0.06); half.rotation.z = -0.35;
    var boltMat = M(0xfff3c4, 0.2, 0, 0xffd76b, 2.0);
    var pts = [[0.25,2.5,0],[-0.08,1.95,0],[0.14,1.9,0],[-0.12,1.25,0],[0.08,1.2,0],[0,0.75,0]];
    for (var b = 0; b < pts.length - 1; b++)
      limb(pts[b][0], pts[b][1], 0, pts[b+1][0], pts[b+1][1], 0, 0.045, boltMat);
    parts.bolt = g.children[g.children.length - 1];
    ell(0.34, 0.10, 0.3, M(0x2e241a, 1), 0, 0.09, 0);                // scorched ring
    anim.push(function (t) { boltMat.emissiveIntensity = 1.6 + Math.max(0, Math.sin(t * 7)) * 1.4; });
    auraRing(0.66, 0xffd76b);
  } else if (id === 'isten-kardja') {
    baseDisc(0.55, 0x6a5138);
    var steel = M(0xc8ccd2, 0.28, 0.9), copper = M(0xb87333, 0.32, 0.9);
    var blade = cone(0.085, 1.55, steel, 0, 0.95, 0); blade.scale.z = 0.28; blade.rotation.x = Math.PI; // point down
    mesh(new THREE.TorusGeometry(0.20, 0.035, 10, 24), copper, 0, 1.78, 0).rotation.x = Math.PI / 2; // guard ring
    limb(0, 1.78, 0, 0, 2.12, 0, 0.045, M(0x4a3420, 0.85));          // grip
    ell(0.09, 0.09, 0.09, copper, 0, 2.2, 0);                        // pommel
    parts.weapon = blade;
    anim.push(function (t) { g.rotation.y = Math.sin(t * 0.4) * 0.18; });
    auraRing(0.6, 0xffc46b);
  } else if (id === 'hadur') {
    humanoid({ robe: 0x4a3428, belt: 0xb87333, hair: 0x2e2018, longHair: true, beard: 0.26,
      chest: 0xb87333, chestMetal: true,
      armL: [-0.48, 1.30, 0.1, -0.58, 1.02, 0.30], armR: [0.52, 1.72, 0.1, 0.72, 2.05, 0.22] });
    // copper shield (disc) on left, hammer raised in right, anvil + sparks
    var shield = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.06, 24), M(0xc47b3a, 0.32, 0.9), -0.62, 1.05, 0.34);
    shield.rotation.x = Math.PI / 2 - 0.25; parts.shield = shield;
    limb(0.72, 2.05, 0.22, 0.92, 2.38, 0.22, 0.04, M(0x5a4028, 0.85));
    var hammerHead = ell(0.17, 0.11, 0.11, M(0xb87333, 0.3, 0.9), 0.96, 2.44, 0.22); parts.weapon = hammerHead;
    ell(0.30, 0.16, 0.20, M(0x555a60, 0.4, 0.8), 0.35, 0.62, 0.42);  // anvil top
    limb(0.35, 0.05, 0.42, 0.35, 0.55, 0.42, 0.13, M(0x3f444a, 0.45, 0.8));
    var sparks = [];
    for (var s2 = 0; s2 < 6; s2++) sparks.push(ell(0.025, 0.025, 0.025,
      M(0xffc46b, 0.2, 0, 0xff9a2e, 1.8), 0.35, 0.8, 0.42));
    anim.push(function (t) { sparks.forEach(function (sp, k) {
      var ph = (t * 0.9 + k / 6) % 1;
      sp.position.set(0.35 + Math.cos(k * 2.4) * ph * 0.4, 0.8 + ph * 0.55 - ph * ph * 0.5,
        0.42 + Math.sin(k * 2.4) * ph * 0.3); }); });
    auraRing(0.62, 0xff8a3c);
  } else if (id === 'csodaszarvas') {
    baseDisc(0.62, 0x4d5d3a);
    var coat = M(0xf3ead6, 0.85), gold = M(0xd9a94e, 0.5, 0.4);
    var body = ell(0.62, 0.34, 0.30, coat, 0, 1.02, 0); parts.body = body;
    limb(0.48, 1.18, 0, 0.78, 1.52, 0, 0.13, coat);                  // neck
    var headG2 = new THREE.Group(); headG2.position.set(0.88, 1.62, 0); g.add(headG2); parts.head = headG2;
    ell(0.24, 0.16, 0.15, coat, 0.05, 0, 0, headG2);
    ell(0.12, 0.09, 0.09, coat, 0.28, -0.05, 0, headG2);             // muzzle
    [-0.09, 0.09].forEach(function (z) {
      ell(0.03, 0.035, 0.03, M(0x2a1c12, 0.4), 0.16, 0.05, z, headG2);
      var ear = cone(0.06, 0.2, coat, -0.08, 0.10, z * 1.6, headG2); ear.rotation.x = z > 0 ? 0.9 : -0.9;
    });
    // branching antlers + candle flames + sun disc between them
    var flames = [];
    [-1, 1].forEach(function (side) {
      limb(-0.02, 0.12, side * 0.08, -0.28, 0.62, side * 0.30, 0.035, gold, headG2);
      limb(-0.14, 0.36, side * 0.19, -0.05, 0.72, side * 0.34, 0.025, gold, headG2);
      limb(-0.24, 0.52, side * 0.27, -0.42, 0.82, side * 0.36, 0.02, gold, headG2);
      [[-0.28,0.68,side*0.30],[-0.05,0.78,side*0.34],[-0.42,0.88,side*0.36]].forEach(function (p) {
        flames.push(ell(0.035, 0.06, 0.035, M(0xffd76b, 0.2, 0, 0xffa52e, 1.9), p[0], p[1], p[2], headG2));
      });
    });
    var sunDisc = mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 24),
      M(0xffd76b, 0.3, 0.3, 0xffb52e, 1.4), -0.18, 0.78, 0, headG2);
    sunDisc.rotation.z = Math.PI / 2;
    // crescent moon on flank (torus arc) + star specks
    var moon = mesh(new THREE.TorusGeometry(0.13, 0.035, 8, 20, Math.PI * 1.35),
      M(0xffe9a8, 0.35, 0.2, 0xffd76b, 0.9), -0.05, 1.08, 0.30);
    moon.rotation.z = 2.2;
    for (var st = 0; st < 5; st++)
      ell(0.025, 0.025, 0.02, M(0xffe9a8, 0.3, 0, 0xffd76b, 1.2),
        -0.35 - st * 0.07, 1.18 - (st % 2) * 0.18, 0.28);
    // leaping legs
    [[0.42,0.16,0.55,0.35],[0.42,-0.16,0.30,0.28],[-0.45,0.16,-0.75,0.45],[-0.45,-0.16,-0.62,0.30]]
      .forEach(function (L) { limb(L[0], 0.85, L[1], L[2], L[3], L[1], 0.065, coat);
        ell(0.06, 0.045, 0.05, gold, L[2], L[3] - 0.03, L[1]); });
    var tail = cone(0.07, 0.3, coat, -0.68, 1.12, 0); tail.rotation.z = 1.1; parts.tail = tail;
    // marsh reeds
    for (var r2 = 0; r2 < 7; r2++) {
      var rx = -0.7 + r2 * 0.23, rz = (r2 % 2 ? 0.42 : -0.42);
      limb(rx, 0.05, rz, rx + 0.05, 0.55 + (r2 % 3) * 0.12, rz, 0.02, M(0x5d7d40, 0.95));
    }
    anim.push(function (t) {
      body.position.y = 1.02 + Math.sin(t * 2.0) * 0.045;           // leap bob
      headG2.rotation.z = Math.sin(t * 1.1) * 0.07;
      tail.rotation.x = Math.sin(t * 3.2) * 0.35;
      flames.forEach(function (f, k) { f.scale.y = 1 + Math.sin(t * 9 + k * 1.7) * 0.25; });
    });
    auraRing(0.7, 0xffd76b);
  } else if (id === 'turul') {
    baseDisc(0.6, 0x5a4632);
    limb(0, 0.05, -0.1, 0, 0.75, -0.1, 0.14, M(0x4a3420, 0.95));     // world-tree crown stub
    ell(0.62, 0.30, 0.55, M(0x4d6b35, 0.95), 0, 0.82, -0.1);
    var feather = M(0x8a6a48, 0.9), cream = M(0xe8dcc2, 0.9);
    var bodyT = ell(0.30, 0.42, 0.26, feather, 0, 1.45, 0); bodyT.rotation.x = 0.25; parts.body = bodyT;
    ell(0.22, 0.30, 0.10, cream, 0, 1.40, 0.20);                     // barred breast
    var headT = new THREE.Group(); headT.position.set(0, 1.92, 0.08); g.add(headT); parts.head = headT;
    ell(0.17, 0.17, 0.17, feather, 0, 0, 0, headT);
    ell(0.13, 0.12, 0.06, cream, 0, -0.04, 0.13, headT);             // falcon face
    var beak = cone(0.06, 0.18, M(0x3a3f45, 0.5), 0, -0.06, 0.24, headT);
    beak.rotation.x = Math.PI / 2 + 0.5;                             // hooked beak
    [-0.075, 0.075].forEach(function (x) { ell(0.032, 0.038, 0.03, M(0x1c1410, 0.35), x, 0.05, 0.14, headT); });
    function wing(side) {
      var w = new THREE.Group(); w.position.set(side * 0.24, 1.66, -0.02); g.add(w);
      for (var f2 = 0; f2 < 5; f2++) {
        var len = 0.95 - f2 * 0.11;
        var featherM = ell(len / 2, 0.055, 0.13 - f2 * 0.012, f2 % 2 ? cream : feather,
          side * (0.18 + len / 2), 0.16 - f2 * 0.13, -0.03 * f2, w);
        featherM.rotation.z = side * (0.38 - f2 * 0.16);
      }
      return w;
    }
    parts.wingL = wing(-1); parts.wingR = wing(1);
    var tailT = ell(0.20, 0.05, 0.42, feather, 0, 1.08, -0.38); tailT.rotation.x = -0.35; parts.tail = tailT;
    // talons gripping leafy branch (Rakamaz motif)
    limb(-0.45, 0.98, 0.28, 0.45, 0.98, 0.28, 0.035, M(0x5a4028, 0.9));
    [-0.14, 0.14].forEach(function (x) {
      limb(x, 1.18, 0.12, x, 1.0, 0.28, 0.05, M(0xd9a94e, 0.7));
      for (var toe = -1; toe <= 1; toe++)
        limb(x, 1.0, 0.28, x + toe * 0.07, 0.94, 0.38, 0.022, M(0x3a3f45, 0.5));
    });
    [-0.5, -0.35, 0.38, 0.52].forEach(function (x) {
      ell(0.09, 0.045, 0.06, M(0x5d7d40, 0.95), x, 1.05, 0.28); });
    anim.push(function (t) {
      var flap = Math.sin(t * 1.8) * 0.10;
      parts.wingL.rotation.z = flap; parts.wingR.rotation.z = -flap;
      headT.rotation.y = Math.sin(t * 0.6) * 0.35;                  // falcon scanning
      bodyT.position.y = 1.45 + Math.sin(t * 1.8) * 0.03;
    });
    auraRing(0.72, 0xffc46b);
  } else if (id === 'isten') {
    humanoid({ robe: 0x2e4a72, belt: 0xd9a94e, hair: 0xcbb98a, longHair: true, beard: 0.34,
      armL: [-0.48, 1.30, 0.1, -0.66, 1.18, 0.30], armR: [0.50, 1.66, 0.1, 0.68, 2.02, 0.30] });
    // distant mennykő answering the open hand (never held as a weapon)
    var boltM = M(0xfff3c4, 0.2, 0, 0xffd76b, 1.8);
    limb(1.05, 2.45, -0.3, 0.88, 2.05, -0.3, 0.035, boltM);
    limb(0.88, 2.05, -0.3, 1.0, 2.0, -0.3, 0.035, boltM);
    limb(1.0, 2.0, -0.3, 0.84, 1.62, -0.3, 0.03, boltM);
    ell(0.42, 0.16, 0.3, M(0x5a6a7d, 0.95), 0.95, 2.55, -0.35);      // storm cloud
    for (var si = 0; si < 6; si++)
      ell(0.03, 0.03, 0.03, M(0xfff3c4, 0.3, 0, 0xffd76b, 1.3),
        -0.8 + si * 0.32, 2.35 + (si % 2) * 0.22, -0.5);
    anim.push(function (t) { boltM.emissiveIntensity = 1.3 + Math.max(0, Math.sin(t * 5)) * 1.2; });
    auraRing(0.66, 0xffd76b);
  }
  var scale = SCALE[card.rarity] || 1;
  g.scale.setScalar(scale);
  var meshes = 0; g.traverse(function (n) { if (n.isMesh) meshes++; });
  g.userData = { parts: parts,
    meta: { id: id, rarity: card.rarity, scale: scale, height: 2.1 * scale, meshes: meshes },
    idle: function (t) { for (var i = 0; i < anim.length; i++) anim[i](t || 0); } };
  return g;
}

function balanceOf(c) {
  var value = c.atk + c.hp * 0.8 + c.effectValue, budget = c.cost * 2.1 + 0.6;
  return { id: c.id, value: Math.round(value * 100) / 100,
           budget: Math.round(budget * 100) / 100,
           ratio: Math.round((value / budget) * 1000) / 1000 };
}
function validate() {
  var errors = [], counts = { Common: 0, Rare: 0, Epic: 0, Legendary: 0 }, types = {};
  CARDS.forEach(function (c) {
    counts[c.rarity]++; types[c.type] = (types[c.type] || 0) + 1;
    var r = balanceOf(c).ratio;
    if (r < 0.90 || r > 1.10) errors.push(c.id + ' ratio ' + r);
    if (!RESEARCH[c.id]) errors.push(c.id + ' missing RESEARCH');
    if (!RESEARCH[c.id] || !RESEARCH[c.id].art2d) errors.push(c.id + ' missing art2d');
  });
  ['Common','Rare','Epic','Legendary'].forEach(function (k) {
    if (counts[k] !== 2) errors.push(k + ' count ' + counts[k] + ' != 2'); });
  if (CARDS.length !== 8) errors.push('total ' + CARDS.length + ' != 8');
  if (!types.Spell) errors.push('no Spell'); if (!types.Artefact) errors.push('no Artefact');
  return errors;
}

return { CARDS: CARDS, byId: byId, FACTION: FACTION, HERO_POWER: HERO_POWER,
  VOICES: VOICES, ARENA: ARENA, FUSIONS: FUSIONS, RESEARCH: RESEARCH,
  buildModel: buildModel, balanceOf: balanceOf, validate: validate };
});
