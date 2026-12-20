// Aether Duel — expansion mythology: Berber (Amazigh / Imazighen).
// 8 faction cards (Common 2 / Rare 2 / Epic 2 / Legendary 2; 6 Units +
// 1 Spell + 1 Artefact) + 2 invented cross-mythology Fusion cards.
// Same schema as cards.js; coordinator wires this module in (it does not
// modify data.js/cards.js). Plain script: window.AD.MYTH_BERBER in the
// browser, module.exports under Node.
//
// Balance: value = atk + hp*0.8 + effectValue; budget = cost*2.1 + 0.6;
// every ratio inside 0.90-1.10 (validateExpansion() recomputes).
//
// RESEARCH RULE (Gun): canonical form researched before art/model.
// RESEARCH[id] + ART_SPECS[id] record form, head/body/limbs, clothing,
// weapons, symbols, colours, variants, respectful limits, mustNotChange.
// Full citations in docs/myth-berber.md. Key honesty points:
//  - Anzar is the personification of rain (masculine noun); scholars
//    debate deification, and tradition does not draw him as a man, so
//    the card form is a living rain-cloud column with a rainbow arc
//    (tislit n unzar, "bride of Anzar" = the rainbow), never a bearded
//    sky-king portrait.
//  - Gurzil/Agurzil: Corippus (Iohannis, 6th c.) says the Laguatan
//    carried his image in bull form into battle (AD 546) and regarded
//    him as offspring of Ammon and a cow; "bull god" is disputed, so
//    the card is the bull image, not a bull-headed man.
//  - Dihya (al-Kahina) is a historical 7th-c. Amazigh queen/leader,
//    not a goddess; no invented religion, no sexualised "sorceress".
//  - Yaz (ⵣ) is a living Tifinagh letter / modern Amazigh emblem of
//    the free human; used once, correctly drawn, never as fake script.
//  - Amazigh culture is living: no fake Tifinagh words, no copied
//    tattoo/carpet patterns, no ritual re-enactment as spectacle.
// Models: buildModel(id, THREE) -> THREE.Group, base y=0, faces +Z,
// userData {idle(t), parts, meta}. No BoxGeometry; shaped forms only.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AD = root.AD || {}; root.AD.MYTH_BERBER = api; }
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

var FACTION = 'Berber';
var RARITIES = ['Common', 'Rare', 'Epic', 'Legendary'];
var TYPES = ['Unit', 'Spell', 'Artefact', 'Fusion'];
var KEYWORDS = ['shield','poison','double','revive','buff','flying','freeze',
  'lifesteal','execute','heal','draw','root','pull','move','multi-attack',
  'spell-immune','hunt','enrage','crystal-damage'];

// [id,name,epithet,faction,rarity,type,cost,atk,hp,effectValue,effect,fx,
//  keywords,model,artFocusY,flavour]
// fx reuses engine keys where behaviour matches; new keys (spellTaghonja,
// artYaz, dihyaForesight, anzarRain, gurzilCharge) flagged in docs with
// nearest existing fallback for the coordinator.
var RAW = [
  ['penjaga-agadir','Penjaga Agadir','Amin Lumbung Bersama','Berber','Common','Unit',2,1,4,0.6,
    'Perisai: -1 damage pertama','shield',['shield'],'agadir-guardian',0.36,
    'Gandum semua keluarga, dijaga satu amanah.'],
  ['fennec-sahara','Fennec Sahara','Telinga Penjaga Malam','Berber','Common','Unit',2,3,2,0.4,
    'Lacak: serang unit terlemah','huntWeak',['hunt'],'fennec',0.48,
    'Telinganya mendengar pasir bergerak sebelum angin tiba.'],
  ['singa-atlas','Singa Atlas','Izem Penjaga Mata Air','Berber','Rare','Unit',4,5,4,1.0,
    'Amuk: +1 ATK saat terluka','enrage',['enrage','buff'],'atlas-lion',0.42,
    'Mata air ini ada penjaganya. Ia baru saja bangun.'],
  ['taslit-anzar','Taslit n Anzar','Pengantin Hujan Taghonja','Berber','Rare','Spell',3,0,0,6.6,
    'Hujan: sembuhkan kristal 3, unitmu segaris +1 HP','spellTaghonja',['heal','buff'],'spell-rain-bride',0.45,
    'Sendok kayu didandani pengantin, langit pun menjawab.'],
  ['dihya','Dihya','Ratu Aurès, al-Kahina','Berber','Epic','Unit',5,4,6,2.4,
    'Ramalan: tarik 1 kartu, musuh segaris -1 ATK','dihyaForesight',['draw','buff'],'dihya-queen',0.34,
    'Ia membaca medan sebelum musuh selesai berbaris.'],
  ['batu-yaz','Batu Yaz','ⵣ Manusia Merdeka','Berber','Epic','Artefact',4,0,0,8.5,
    'Unit Berber +1 HP, kebal dibekukan','artYaz',['buff','shield'],'artefact-yaz-stone',0.50,
    'Satu huruf, satu manusia berdiri tegak.'],
  ['anzar','Anzar','Personifikasi Hujan','Berber','Legendary','Unit',8,5,8,4.6,
    'Hujan agung: 2 damage satu jalur, sembuhkan kristal 3','anzarRain',['heal'],'anzar-rain-column',0.40,
    'Sungai kering memanggilnya. Ia datang sebagai hujan.'],
  ['gurzil','Gurzil','Agurzil, Banteng Laguatan','Berber','Legendary','Unit',8,7,7,3.8,
    'Serbuan banteng: 2 damage ke kristal di jalurnya','gurzilCharge',['crystal-damage'],'gurzil-bull',0.42,
    'Citranya dibawa ke medan. Tanah pun bergetar.'],
  // ---- invented fusions (labelled as such everywhere) ----
  ['singa-hujan-atlas','Singa Hujan Atlas','Fusion Berber × Olympus','Fusion','Epic','Fusion',5,4,5,2.8,
    'Terbang di atas hujan: lewati unit darat','flying',['flying','heal'],'rain-lion',0.40,
    'Surai basah, sayap awan, mata air terjaga.'],
  ['raja-hujan-samudra','Raja Hujan Samudra','Fusion Berber × Laut','Fusion','Legendary','Fusion',8,6,8,4.6,
    'Badai hujan: 2 damage semua jalur musuh','anzarRain',['pull'],'rain-sea-king',0.38,
    'Hujan dari gunung bertemu ombak dari samudra.']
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

// Fusion recipes: one Berber ingredient + one existing Greek card.
var FUSIONS = [
  { id: 'singa-hujan-atlas', home: 'Berber', recipe: ['singa-atlas', 'pegasus'],
    minCombinedCost: 5, energyCost: 1, note: 'INVENTED: Atlas lion x winged horse' },
  { id: 'raja-hujan-samudra', home: 'Berber', recipe: ['anzar', 'poseidon'],
    minCombinedCost: 8, energyCost: 1, note: 'INVENTED: rain personification x sea god' }
].map(function (f) { f.card = byId[f.id]; return f; });

// Hero power (cost 2, benchmarked vs Zeus 3 dmg / Poseidon wave+heal /
// Hades token: comparable swing, no strictly-better effect).
var HERO_POWER = { name: 'Hujan Anzar', cost: 2, god: 'Anzar', color: '#3e7ea6',
  desc: '1 damage ke unit musuh di jalur terpadat + sembuhkan kristalmu terlemah 2. Tanpa unit musuh: sembuhkan kristal 3.' };
var HERO_POWERS = { Berber: HERO_POWER };

// Voice profiles, audio.js VOICES-compatible {f:Hz, t:waveform} + character.
var VOICES = {
  Berber: { f: 147, t: 'triangle', character: 'warm mountain chant, unhurried' },
  anzar:  { f: 98,  t: 'sine',     character: 'deep rain rumble, distant thunder, no human voice claim' },
  gurzil: { f: 73,  t: 'sawtooth', character: 'low bull bellow undertone, battlefield drum' },
  dihya:  { f: 196, t: 'triangle', character: 'firm alto commander, calm foresight' },
  'singa-atlas': { f: 82, t: 'sawtooth', character: 'lion growl, restrained' }
};

// Arena in arenas.js palette format. Pillars integrated: same rim rules
// (three mirrored pairs + brazier pair on plinths sunk into the floor,
// never in a lane or before a crystal); only capital/motif/material change.
var ARENAS = {
  atlas: { id: 'atlas', name: 'Ksar & Agadir Atlas', unlock: 'Menang melawan kubu Berber',
    sky: { low: [0.42,0.34,0.30], mid: [0.88,0.62,0.42], top: [0.55,0.72,0.88],
           sunDir: [-0.5,0.35,-0.8], sunCol: [1.0,0.82,0.58] },
    fog: { color: 0x9a7a5e, near: 44, far: 132 }, hemi: [0xffe4c0, 0x4a3a2c, 1.05],
    sun: [0xffd9a0, 3.0, -22, 24, -26], fill: [0x8fc0d8, 0.5],
    stone: { h: 28, s: 30, l: 46 }, marble: '#6e5138', rock: { h: 24, s: 26, l: 34 },
    trim: 0xc23b2a, trimEmissive: 0x4a0e06, rune: '140,210,240',
    heart: 0x6fc8e8, heartEmissive: 0x1e7ea6, flame: 0xff9a3c, flameLight: 0xffa64e,
    clouds: 0xf4e2cc, cloudOpacity: 0.45, ambient: 'wisps', pillarH: 1.08, lintel: true,
    props: ['earthen ksar towers with tapering corner turrets on rim rocks (rammed-earth colour, abstract lozenge recesses only, no copied tattoo/carpet pattern)',
            'hilltop agadir granary silhouette behind opponent crystals',
            'snow-capped Atlas ridge + faint rainbow arc after rain',
            'date palms and argan trees at floor edge, dry riverbed wadi'],
    pillars: 'rammed-earth (pise) pillars, stepped crenellated capitals like ksar turrets, single correct red Yaz ⵣ carved on lintel centre, plinths sunk into floor' }
};
var ARENA_LIST = [{ id: 'atlas', name: ARENAS.atlas.name, unlock: ARENAS.atlas.unlock }];

// ---- Research sheet. Sources cited fully in docs/myth-berber.md.
var RESEARCH = {
 'penjaga-agadir':{form:'Generic amin, elected guardian of a communal fortified granary (agadir, pl. igoudar) in Atlas/Anti-Atlas Amazigh settlements; invented individual, real institution',head:'adult human, plain head wrap against mountain sun',body:'standing human guardian',limbs:'human arms, one holding a plain wooden staff, other resting on granary door',clothing:'plain undyed wool cloak/burnoose shape, no copied woven pattern',weapons:'staff only, not a warrior',symbols:'earthen agadir tower, grain sacks, small key',colours:'rammed-earth ochre, undyed wool cream, Atlas sky blue',variants:'agadir forms vary by region (stone in some areas, earth in others)',limits:'living culture; generic guardian, no named person, no ritual',mustNotChange:'earthen granary + plain cloak + staff; never exoticised costume'},
 'fennec-sahara':{form:'Fennec fox, small Sahara fox with very large ears; real animal, game common',head:'small fox head, huge upright ears',body:'small sandy fox body',limbs:'four slim legs, bushy tail',clothing:'none',weapons:'none; hearing/speed',symbols:'dunes, night stars',colours:'pale sand cream, ear pink inside',variants:'none',limits:'real animal, no myth claim',mustNotChange:'oversized ears, small body, sandy coat'},
 'singa-atlas':{form:'Barbary/Atlas lion (izem = lion), extinct-in-wild North African lion of Atlas mountains/deserts, guardian of springs/passes in tale tradition',head:'male lion head, dark full mane',body:'large tawny lion body',limbs:'four legs, tail with tuft',clothing:'none',weapons:'claws/fangs (not gore)',symbols:'mountain spring, cedar/argan shade',colours:'tawny gold, dark brown mane',variants:'female without mane; card uses maned male for readability',limits:'extinct in wild; dignified, no trophy/hunt framing',mustNotChange:'dark mane, tawny body, spring setting'},
 'taslit-anzar':{form:'Rain-seeking rite: wooden ladle (agenja/taghonja) dressed as bride, tislit n unzar "bride of Anzar", carried in procession with songs, sprinkled with water; rainbow bears same name in Kabyle',head:'none (spell); small ladle-bride doll with painted simple face, silk head scarves',body:'procession implied by village lane, no crowd portrait',limbs:'two small spoon arms on doll',clothing:'bridal cloth on doll, necklaces/bracelets in some regions',weapons:'none',symbols:'ladle-bride, first rain drops, rainbow',colours:'bridal white/red cloth, village earth, rain blue',variants:'name/form vary: taghonja, talgunja, om tangou; girl dressed as bride in some places',limits:'living/recent folk rite; show the doll and rain hope respectfully, no mockery, no invented sacred text',mustNotChange:'ladle dressed as bride + rain + rainbow'},
 dihya:{form:'Dihya, called al-Kahina ("prophetess/seer" in Arabic sources), 7th-c. Amazigh queen and military leader of the Aures, resisted Umayyad conquest, defeated Hasan ibn al-Nu man more than once, died c.702-705; known mainly through later Arab historians',head:'adult woman, long dark hair (sources: tall, great of hair)',body:'standing commander figure',limbs:'human arms, one raised signalling, one holding plain sword lowered',clothing:'plain dignified long robe/cloak in deep red and undyed wool, simple metal fibula brooch shape, no copied pattern',weapons:'plain sword, lowered (command, not duel pose)',symbols:'Aures mountains, gazelle (name gloss "beautiful gazelle" is reported, uncertain)',colours:'deep red, wool cream, mountain slate',variants:'name spellings Daya/Dehiya/Dahya; religion/origin claims disputed and politicised',limits:'historical person, not goddess/sorceress; no sexualised or witch caricature, no religion claim on card',mustNotChange:'adult woman commander, long dark hair, mountains, dignified dress'},
 'batu-yaz':{form:'Yaz ⵣ, Tifinagh letter for z, modern Amazigh emblem of the free human (standing figure, arms open); centre of Amazigh flag adopted 1997; artefact presentation as carved standing stone is game invention',head:'none (artefact)',body:'weathered standing stone marker',limbs:'none; the carved sign itself reads as standing figure',clothing:'none',weapons:'none',symbols:'single correct red Yaz ⵣ only',colours:'sandstone, red sign, desert sky',variants:'ancient Libyco-Berber sign had no proven "free man" meaning; that reading is modern reappropriation',limits:'living identity symbol; draw ⵣ correctly once, no fake Tifinagh words, no flag-waving spectacle',mustNotChange:'one correct ⵣ, plain stone, no extra script'},
 anzar:{form:'Anzar, masculine personification of rain (agellid n ugfur, "king of the rain" in some telling); Kabyle legend: desired a girl at the river, river dried when refused, rain/rainbow (his bride) followed; scholars debate deification',head:'NO human head/face (tradition does not draw him as a man); crown of storm cloud',body:'towering living column of rain cloud and falling water veil over a dry riverbed',limbs:'none; rain streaks and mist arms of cloud only',clothing:'none',weapons:'rain itself',symbols:'rainbow arc (tislit n unzar), refilling river, green returning to banks',colours:'storm slate blue, silver rain, rainbow bands',variants:'spelling Anzar/Unzar/Wanzar by dialect',limits:'do not claim a canonical human portrait or a proven pan-Berber god; label personification',mustNotChange:'cloud/rain column + rainbow + dry-to-flowing river; never bearded man'},
 gurzil:{form:'Gurzil/Agurzil, ancient Berber deity of Laguatan (Tripolitania); Corippus Iohannis (6th c.): offspring of Ammon and a cow, image in bull form carried into battle AD 546, priest-chief Ierna killed rescuing image; possible cult centre Ghirza',head:'bull head, curved horns, broad forehead',body:'powerful bull body (the carried image come alive for the game)',limbs:'four bull legs, tail',clothing:'none; plain woven battle cloth on back (game presentation, no pattern)',weapons:'horns/charge',symbols:'desert battlefield standard pole without emblem, distant Ghirza-like temple silhouette',colours:'dark bronze-brown hide, sand, dusk red sky',variants:'"bull god" disputed; horned-god reliefs at Volubilis/Banasa tentatively identified, disputed by Camps; horse association suggested by Merrills',limits:'no bull-headed man, no Ammon ram horns merged in, no sacrifice scene',mustNotChange:'full bull form, horns, battle standard setting'},
 'singa-hujan-atlas':{form:'INVENTED fusion: Atlas lion + Olympus winged horse',head:'lion head, wet dark mane',body:'lion body with feathered wings',limbs:'four legs, two wings',clothing:'none',weapons:'none',symbols:'rain over spring',colours:'tawny, storm blue wings',variants:'none',limits:'labelled fusion invention',mustNotChange:'winged lion in rain'},
 'raja-hujan-samudra':{form:'INVENTED fusion: Anzar rain column + Poseidon sea',head:'storm-cloud crown, no human face (keeps Anzar limit)',body:'rain column merging into ocean wave',limbs:'wave crests only',clothing:'none',weapons:'storm rain',symbols:'rainbow over sea, Atlas coast',colours:'slate, sea teal, rainbow',variants:'none',limits:'labelled fusion invention; no human king portrait',mustNotChange:'cloud column + wave + rainbow'}
};

// ---- 2D art specs: one clear subject, painterly, restrained glow,
// correct anatomy, text/numbers typeset by UI never baked into art.
var ART_SPECS = {
 'penjaga-agadir':{subject:'guardian before earthen agadir door, grain sacks, Atlas light',pose:'three-quarter standing, staff grounded',palette:'ochre earth, cream wool, sky blue',avoid:'copied carpet pattern, exotic costume, extra fingers'},
 'fennec-sahara':{subject:'fennec on dune crest at dusk, ears huge',pose:'alert side profile, tail curled',palette:'sand cream, dusk violet',avoid:'dog/cat proportions, tiny ears'},
 'singa-atlas':{subject:'maned Atlas lion guarding mountain spring',pose:'standing guard, head turned to viewer',palette:'tawny gold, dark mane, spring teal',avoid:'savanna acacia, trophy pose, gore'},
 'taslit-anzar':{subject:'ladle-bride doll held up as first rain falls, rainbow forming',pose:'doll centred, village lane soft behind',palette:'bridal white/red, earth, rain blue',avoid:'mocking doll, crowd caricature, fake script'},
 dihya:{subject:'Dihya commanding from Aures ridge, army banners distant and plain',pose:'standing, arm signalling, sword lowered',palette:'deep red, cream wool, slate mountains',avoid:'sorceress/witch, sexualised armour, religion symbols'},
 'batu-yaz':{subject:'standing stone with single red Yaz ⵣ, desert and Atlas behind',pose:'still life, low sun raking light',palette:'sandstone, red sign, blue sky',avoid:'extra Tifinagh letters, fake words, flag spectacle'},
 anzar:{subject:'living rain-cloud column over dry riverbed, rainbow arc, banks greening',pose:'towering vertical column, rain veil',palette:'storm slate, silver rain, rainbow',avoid:'human face/body, bearded sky king, lightning-god copy'},
 gurzil:{subject:'great bull before plain battle standard, desert dusk, temple silhouette far',pose:'head lowered ready to charge, three-quarter',palette:'bronze-brown hide, sand, dusk red',avoid:'bull-headed man, ram horns, sacrifice, gore'},
 'singa-hujan-atlas':{subject:'winged lion flying through rain over spring',pose:'wings spread, rain streaks',palette:'tawny, storm blue',avoid:'griffin beak, eagle head'},
 'raja-hujan-samudra':{subject:'rain column merging into ocean wave under rainbow',pose:'towering wave-column',palette:'slate, teal, rainbow',avoid:'human king, trident copy'}
};

// ---- 3D model specs, derived from RESEARCH + ART_SPECS palette.
// plan: humanoid|quadruped|fennec|spell|artefact|raincolumn|wingedlion
var MODEL_SPECS = {
 'penjaga-agadir':{plan:'humanoid',skin:0xa87048,cloth:0xe4d8bc,cloak:0xb89a68,hair:0x2a1e14,hood:true,weapon:'staff',aura:0xffd9a0},
 'fennec-sahara':{plan:'fennec',body:0xe8d0a0,belly:0xf6ecd8,ear:0xe8b8a0,aura:0xffe0b0},
 'singa-atlas':{plan:'quadruped',body:0xc89850,mane:0x5e3e26,head:'lion',aura:0xffc880},
 'taslit-anzar':{plan:'spell',kind:'rain-bride',aura:0x8fd0f0},
 dihya:{plan:'humanoid',skin:0x9a6440,cloth:0x8a2e26,cloak:0xe4d8bc,hair:0x1c120c,female:true,weapon:'sword',armUp:true,aura:0xffb090},
 'batu-yaz':{plan:'artefact',kind:'yaz-stone',aura:0xff9a80},
 anzar:{plan:'raincolumn',cloud:0x5a6e82,rain:0xbfe0f2,aura:0x8fd0f0,rainbow:true},
 gurzil:{plan:'quadruped',body:0x6e4a30,mane:0x4e3420,head:'bull',horns:true,bulk:1.35,aura:0xffa060},
 'singa-hujan-atlas':{plan:'quadruped',body:0xc89850,mane:0x4e3a2a,head:'lion',wings:0x7aa8c8,rain:true,aura:0x9fd4f0},
 'raja-hujan-samudra':{plan:'raincolumn',cloud:0x46627a,rain:0x9fd4e8,aura:0x6fc8e8,rainbow:true,wave:true}
};
var RARITY_SCALE = { Common: 0.78, Rare: 0.95, Epic: 1.18, Legendary: 1.45 };

function buildModel(id, THREE) {
  var card = byId[id], spec = MODEL_SPECS[id];
  if (!card || !spec) throw new Error('unknown Berber card ' + id);
  var anim = [], parts = {};
  var root = new THREE.Group(); root.name = 'myth-berber-' + id;
  function mat(color, o) {
    o = o || {};
    var p = { color: color, roughness: o.rough != null ? o.rough : 0.7,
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
  function ell(p, m, x, y, z, sx, sy, sz, rx, ry, rz) {
    return mesh(p, SPH, m, x, y, z, sx, sy, sz, rx, ry, rz);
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
  function particles(p, n, color, size, spread, height, y0, fall) {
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
      size: size, transparent: true, opacity: 0.8,
      blending: THREE.AdditiveBlending, depthWrite: false }));
    p.add(pts);
    if (fall) anim.push(function (t) {
      pts.position.y = -((t * 0.9) % 0.55); pts.rotation.y = t * 0.25; });
    else anim.push(function (t) {
      pts.rotation.y = t * 0.5; pts.position.y = Math.sin(t * 1.6) * 0.06; });
    return pts;
  }
  var GOLD = mat(0xc9973f, { metal: 0.85, rough: 0.35 });
  var STEEL = mat(0xb8c2cc, { metal: 0.85, rough: 0.3 });
  var DARK = mat(0x241a12, { rough: 0.85 });
  var WOOD = mat(0x6a4a2e, { rough: 0.9 });

  function rainbowArc(p, r, y) {
    var cols = [0xe85e5e, 0xe8a83c, 0xe8d85e, 0x5ec86a, 0x4a8fd8, 0x8a5ec8];
    var g = grp(p, 0, y, -0.35);
    cols.forEach(function (c, i) {
      var t = mesh(g, new THREE.TorusGeometry(r - i * 0.055, 0.028, 8, 40, Math.PI),
        mat(c, { emissive: c, ei: 0.35, opacity: 0.85 }), 0, 0, 0);
      t.castShadow = false;
    });
    sway(g, 'z', 0.02, 0.8, 0);
    return g;
  }
  function wings(p, color, scale) {
    var out = [];
    [-1, 1].forEach(function (s) {
      var w = grp(p, s * 0.18, 1.05, -0.12);
      var fm = mat(color, { rough: 0.9 });
      for (var i = 0; i < 7; i++) {
        var f = i / 6;
        ell(w, fm, s * (0.22 + f * 0.62), 0.34 - f * 0.30, -0.05 - f * 0.10,
            0.34 - f * 0.10, 0.075, 0.16, 0, s * 0.35, s * (0.75 - f * 0.55));
        ell(w, fm, s * (0.16 + f * 0.48), 0.16 - f * 0.34, -0.10 - f * 0.08,
            0.28 - f * 0.08, 0.065, 0.14, 0, s * 0.3, s * (0.45 - f * 0.5));
      }
      w.scale.setScalar(scale || 1); out.push(w);
      sway(w, 'z', 0.12, 2.0, s > 0 ? 0 : 0.4);
    });
    parts.wingL = out[0]; parts.wingR = out[1]; return out;
  }
  function humanoid() {
    var skin = mat(spec.skin, { rough: 0.6 });
    var cloth = mat(spec.cloth, { rough: 0.95 });
    var g = grp(root, 0, 0, 0);
    lathe(g, [[0.34,0],[0.30,0.35],[0.22,0.85],[0.20,1.15],[0.10,1.32]],
      cloth, 0, 0, 0, 1);                                    // robe
    if (spec.cloak) {                                          // cloak back
      var ck = ell(g, mat(spec.cloak, { rough: 0.95 }), 0, 0.85, -0.20,
        0.30, 0.62, 0.10, 0.12, 0, 0);
      sway(ck, 'x', 0.04, 1.4, 0);
    }
    ell(g, cloth, 0, 1.28, 0, 0.24, 0.16, 0.17);               // shoulders
    var head = grp(g, 0, 1.58, 0);
    ell(head, skin, 0, 0, 0, 0.145, 0.175, 0.155);
    ell(head, skin, 0, -0.095, 0.045, 0.105, 0.09, 0.11);
    ell(head, skin, 0, -0.02, 0.155, 0.03, 0.045, 0.04);       // nose
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.055, 0.025, 0.135, 0.019, 0.015, 0.013);
      ell(head, skin, s * 0.145, -0.01, 0, 0.028, 0.05, 0.038);
    });
    var hairM = mat(spec.hair, { rough: 0.95 });
    if (spec.hood) {                                           // plain wrap/hood
      ell(head, mat(spec.cloak || spec.cloth, { rough: 0.95 }),
        0, 0.07, -0.05, 0.175, 0.17, 0.18);
      ell(head, skin, 0, -0.01, 0.06, 0.125, 0.145, 0.12);
      [-1, 1].forEach(function (s) {
        ell(head, DARK, s * 0.05, 0.03, 0.165, 0.018, 0.014, 0.012); });
    } else {
      ell(head, hairM, 0, 0.08, -0.04, 0.155, 0.13, 0.16);
      if (spec.female)
        tube(head, [[0,0.10,-0.12],[0,-0.30,-0.19],[0.03,-0.72,-0.16]], 0.08, hairM);
      ell(g, GOLD, 0, 1.30, 0.19, 0.05, 0.06, 0.02);          // plain fibula
    }
    parts.head = head; sway(head, 'y', 0.10, 0.9, 0);
    // arms: right raised for Dihya, both grounded otherwise
    var armR = grp(g, 0.24, 1.32, 0), armL = grp(g, -0.24, 1.32, 0);
    if (spec.armUp) {
      seg(armR, 0, 0, 0, 0.22, 0.34, 0.05, 0.055, cloth);
      seg(armR, 0.22, 0.34, 0.05, 0.30, 0.62, 0.10, 0.045, skin);
      sway(armR, 'z', 0.06, 1.2, 0);
    } else {
      seg(armR, 0, 0, 0, 0.14, -0.34, 0.06, 0.055, cloth);
      seg(armR, 0.14, -0.34, 0.06, 0.18, -0.58, 0.12, 0.045, skin);
    }
    seg(armL, 0, 0, 0, -0.14, -0.34, 0.06, 0.055, cloth);
    seg(armL, -0.14, -0.34, 0.06, -0.18, -0.58, 0.12, 0.045, skin);
    parts.armR = armR; parts.armL = armL;
    if (spec.weapon === 'staff') {
      var st = grp(g, 0.44, 0.95, 0.14);
      seg(st, 0, -0.95, 0, 0, 0.75, 0, 0.028, WOOD);
      ell(st, GOLD, 0, 0.82, 0, 0.045, 0.06, 0.045);
      parts.weapon = st;
    } else if (spec.weapon === 'sword') {                      // lowered sword
      var sw = grp(g, -0.44, 0.72, 0.14, 0.5, 0, 0.25);
      seg(sw, 0, 0.14, 0, 0, -0.02, 0, 0.03, DARK);
      seg(sw, -0.09, -0.04, 0, 0.09, -0.04, 0, 0.018, GOLD);
      ell(sw, STEEL, 0, -0.42, 0, 0.035, 0.38, 0.012);
      mesh(sw, CONE, STEEL, 0, -0.86, 0, 0.035, 0.14, 0.012, Math.PI, 0, 0);
      parts.weapon = sw;
    }
    bob(g, 0.015, 1.6, 0);                                     // breathing
    return g;
  }
  function quadruped() {
    var bulk = spec.bulk || 1;
    var bodyM = mat(spec.body, { rough: 0.9 });
    var maneM = mat(spec.mane, { rough: 0.95 });
    var g = grp(root, 0, 0, 0);
    var body = ell(g, bodyM, 0, 0.72 * bulk, 0, 0.34 * bulk, 0.34 * bulk, 0.62 * bulk);
    ell(g, bodyM, 0, 0.78 * bulk, 0.42 * bulk, 0.36 * bulk, 0.36 * bulk, 0.34 * bulk); // chest
    [[-0.20,0.38],[0.20,0.38],[-0.20,-0.42],[0.20,-0.42]].forEach(function (q) {
      seg(g, q[0] * bulk, 0.62 * bulk, q[1] * bulk,
             q[0] * bulk, 0.06, q[1] * bulk + 0.03, 0.085 * bulk, bodyM);
      ell(g, bodyM, q[0] * bulk, 0.05, q[1] * bulk + 0.07, 0.09 * bulk, 0.05, 0.12 * bulk);
    });
    var head = grp(g, 0, 1.02 * bulk, 0.72 * bulk);
    if (spec.head === 'lion') {
      ell(head, maneM, 0, 0, -0.06, 0.34, 0.36, 0.26);         // dark mane
      ell(head, bodyM, 0, 0, 0.10, 0.20, 0.20, 0.20);
      ell(head, bodyM, 0, -0.08, 0.26, 0.13, 0.10, 0.13);      // muzzle
      ell(head, mat(0x8a4a3a), 0, -0.03, 0.38, 0.045, 0.035, 0.03);
      [-1, 1].forEach(function (s) {
        ell(head, mat(0xe8c85e, { emissive: 0x8a6a1e, ei: 0.5 }),
          s * 0.085, 0.05, 0.26, 0.028, 0.024, 0.018);
        ell(head, maneM, s * 0.20, 0.24, 0.02, 0.07, 0.07, 0.04);
      });
      tube(g, [[0,0.82,-0.60],[0.10,0.55,-0.85],[0.16,0.30,-0.80]], 0.04, bodyM);
      ell(g, maneM, 0.16, 0.26, -0.80, 0.07, 0.09, 0.07);      // tail tuft
    } else {                                                   // bull (Gurzil)
      ell(head, bodyM, 0, 0, 0.05, 0.26, 0.27, 0.28);
      ell(head, mat(0x8a6a52), 0, -0.12, 0.30, 0.17, 0.13, 0.16); // muzzle
      [-1, 1].forEach(function (s) {
        ell(head, DARK, s * 0.07, -0.10, 0.44, 0.035, 0.028, 0.02); // nostrils
        ell(head, DARK, s * 0.17, 0.06, 0.24, 0.032, 0.028, 0.022);
        tube(head, [[s*0.20,0.18,0.02],[s*0.46,0.30,0.04],[s*0.58,0.52,0.10]],
          0.045, mat(0xe4d8bc, { rough: 0.6 }));               // curved horn
        ell(head, bodyM, s * 0.30, 0.02, -0.02, 0.12, 0.05, 0.07, 0, 0, s * 0.5);
      });
      ell(g, maneM, 0, 1.02 * bulk, 0.30 * bulk, 0.30 * bulk, 0.22 * bulk, 0.34 * bulk); // hump
      ell(g, mat(0x8a2e26, { rough: 0.95 }), 0, 1.06 * bulk, -0.12,
        0.36 * bulk, 0.07, 0.42 * bulk);                       // plain battle cloth
      tube(g, [[0,0.85,-0.62],[0.06,0.45,-0.80],[0.04,0.18,-0.74]], 0.035, bodyM);
      ell(g, maneM, 0.04, 0.14, -0.74, 0.06, 0.10, 0.06);
      // plain battle standard behind (no emblem invented)
      var std = grp(g, -0.55, 0, -0.55);
      seg(std, 0, 0, 0, 0, 1.9, 0, 0.03, WOOD);
      ell(std, mat(0x8a2e26, { rough: 0.95 }), 0.16, 1.62, 0, 0.17, 0.22, 0.02);
      sway(std, 'z', 0.03, 1.1, 0);
    }
    parts.head = head; parts.body = body;
    sway(head, 'y', 0.08, 0.8, 0);
    bob(g, 0.012, 1.8, 0);
    if (spec.wings) wings(g, spec.wings, 1.15);
    if (spec.rain) particles(g, 70, 0xbfe0f2, 0.035, 0.85, 1.7, 0.2, true);
    return g;
  }
  function fennec() {
    var bodyM = mat(spec.body, { rough: 0.95 });
    var g = grp(root, 0, 0, 0);
    ell(g, bodyM, 0, 0.34, 0, 0.20, 0.20, 0.34);
    ell(g, mat(spec.belly), 0, 0.28, 0.08, 0.16, 0.15, 0.28);
    [[-0.11,0.20],[0.11,0.20],[-0.11,-0.22],[0.11,-0.22]].forEach(function (q) {
      seg(g, q[0], 0.28, q[1], q[0], 0.03, q[1] + 0.02, 0.04, bodyM); });
    var head = grp(g, 0, 0.58, 0.36);
    ell(head, bodyM, 0, 0, 0, 0.16, 0.15, 0.16);
    ell(head, bodyM, 0, -0.05, 0.16, 0.08, 0.07, 0.12);        // pointed muzzle
    ell(head, DARK, 0, -0.02, 0.28, 0.03, 0.025, 0.025);
    [-1, 1].forEach(function (s) {
      ell(head, DARK, s * 0.075, 0.03, 0.13, 0.03, 0.034, 0.02);
      var ear = ell(head, bodyM, s * 0.17, 0.30, -0.02, 0.13, 0.24, 0.045,
        0, 0, s * -0.28);                                      // huge ears
      ell(head, mat(spec.ear), s * 0.18, 0.30, 0.025, 0.09, 0.18, 0.02,
        0, 0, s * -0.28);
      sway(ear, 'z', 0.05, 2.2, s);
    });
    tube(g, [[0,0.36,-0.32],[0.08,0.28,-0.62],[0.14,0.36,-0.80]], 0.07, bodyM);
    ell(g, mat(0x4a3422), 0.15, 0.38, -0.82, 0.06, 0.06, 0.08);
    parts.head = head; sway(head, 'y', 0.14, 1.1, 0); bob(g, 0.02, 2.4, 0);
    return g;
  }
  function rainColumn() {
    var g = grp(root, 0, 0, 0);
    var cloudM = mat(spec.cloud, { rough: 1 });
    var mistM = mat(0xd8e8f0, { rough: 1, opacity: 0.55 });
    // dry riverbed disc + returning water
    ell(g, mat(0xb89a68, { rough: 1 }), 0, 0.03, 0, 0.85, 0.06, 0.85);
    var pool = ell(g, mat(0x3e8ab0, { rough: 0.25, emissive: 0x144a66, ei: 0.4 }),
      0, 0.07, 0.10, 0.55, 0.045, 0.55);
    anim.push(function (t) { var s = 1 + Math.sin(t * 1.8) * 0.05;
      pool.scale.set(0.55 * s, 0.045, 0.55 * s); });
    if (spec.wave) {                                           // sea wave base
      var wv = tube(g, [[-0.75,0.10,0.25],[-0.30,0.55,0.35],[0.25,0.72,0.30],
        [0.62,0.42,0.22]], 0.17, mat(0x2e7ea6, { rough: 0.35 }));
      ell(g, mat(0xeef6f8), 0.62, 0.46, 0.24, 0.20, 0.12, 0.16);
      sway(wv, 'z', 0.03, 1.3, 0);
    }
    // falling rain veil (translucent lathe, no human form)
    var veil = lathe(g, [[0.52,0.08],[0.44,0.55],[0.38,1.05],[0.46,1.45]],
      mat(spec.rain, { opacity: 0.30, rough: 0.4 }), 0, 0, 0, 1);
    veil.castShadow = false;
    anim.push(function (t) { veil.rotation.y = t * 0.35; });
    // storm-cloud crown: clustered ellipsoids
    var crown = grp(g, 0, 1.62, 0);
    [[0,0.10,0,0.52,0.30,0.44],[-0.42,0,0.05,0.36,0.24,0.34],
     [0.42,0.02,-0.02,0.38,0.25,0.35],[-0.18,0.26,-0.08,0.34,0.24,0.32],
     [0.20,0.24,0.10,0.32,0.22,0.30],[0,-0.08,0.28,0.40,0.22,0.30]
    ].forEach(function (q) { ell(crown, cloudM, q[0], q[1], q[2], q[3], q[4], q[5]); });
    ell(crown, mistM, 0, -0.20, 0.05, 0.55, 0.16, 0.45);
    parts.head = crown; bob(crown, 0.05, 1.1, 0); sway(crown, 'y', 0.06, 0.6, 0);
    particles(g, 110, spec.rain, 0.04, 0.62, 1.55, 0.1, true); // falling rain
    if (spec.rainbow) rainbowArc(g, 1.05, 0.55);
    return g;
  }
  function spellRainBride() {
    var g = grp(root, 0, 0, 0);
    ell(g, mat(0xb89a68, { rough: 1 }), 0, 0.03, 0, 0.70, 0.06, 0.70);
    var doll = grp(g, 0, 0.55, 0);
    seg(doll, 0, -0.55, 0, 0, 0.42, 0, 0.035, WOOD);           // ladle handle
    ell(doll, WOOD, 0, 0.52, 0, 0.16, 0.19, 0.07);             // ladle bowl = face
    [-1, 1].forEach(function (s) {
      ell(doll, DARK, s * 0.055, 0.56, 0.065, 0.018, 0.024, 0.01);
      seg(doll, s * 0.10, 0.28, 0, s * 0.34, 0.44, 0.03, 0.022, WOOD); // spoon arms
      ell(doll, WOOD, s * 0.38, 0.47, 0.03, 0.06, 0.075, 0.03);
    });
    ell(doll, mat(0xc23b2a), 0, 0.44, 0.07, 0.035, 0.02, 0.01); // rouged cheeks hint
    lathe(doll, [[0.30,-0.42],[0.24,-0.05],[0.15,0.30],[0.13,0.42]],
      mat(0xf2ead8, { rough: 0.95 }), 0, 0, 0, 1);             // bridal cloth
    ell(doll, mat(0x8a2e26, { rough: 0.9 }), 0, 0.70, -0.03, 0.19, 0.15, 0.16); // head scarf
    mesh(doll, TOR, GOLD, 0, 0.30, 0.10, 0.11, 0.13, 0.11);    // necklace
    parts.head = doll; bob(doll, 0.04, 1.5, 0); sway(doll, 'z', 0.05, 1.2, 0);
    particles(g, 80, 0xbfe0f2, 0.038, 0.75, 1.6, 0.25, true);
    rainbowArc(g, 0.95, 0.45);
    return g;
  }
  function artefactYaz() {
    var g = grp(root, 0, 0, 0);
    var stoneM = mat(0xc8a878, { rough: 1 });
    ell(g, mat(0xa8845c, { rough: 1 }), 0, 0.05, 0, 0.62, 0.09, 0.62);
    var stone = lathe(g, [[0.42,0],[0.40,0.45],[0.34,0.95],[0.26,1.30],[0.10,1.48]],
      stoneM, 0, 0.06, 0, 1);
    stone.scale.z = 0.55;                                      // slab-like stone
    parts.body = stone;
    // Single correct Yaz ⵣ: vertical body, arms up-out, legs down-out.
    var yazM = mat(0xc23b2a, { emissive: 0x6e1408, ei: 0.55, rough: 0.6 });
    var yaz = grp(g, 0, 0.88, 0.205);
    seg(yaz, 0, -0.34, 0, 0, 0.34, 0, 0.045, yazM);            // body
    seg(yaz, 0, 0.10, 0, -0.30, 0.38, 0, 0.045, yazM);         // arm L
    seg(yaz, 0, 0.10, 0, 0.30, 0.38, 0, 0.045, yazM);          // arm R
    seg(yaz, 0, -0.10, 0, -0.28, -0.40, 0, 0.045, yazM);       // leg L
    seg(yaz, 0, -0.10, 0, 0.28, -0.40, 0, 0.045, yazM);        // leg R
    parts.head = yaz;
    anim.push(function (t) { yazM.emissiveIntensity = 0.45 + Math.sin(t * 2) * 0.18; });
    particles(g, 36, 0xffc8a0, 0.03, 0.7, 1.5, 0.15, false);
    return g;
  }

  var built;
  if (spec.plan === 'humanoid') built = humanoid();
  else if (spec.plan === 'quadruped') built = quadruped();
  else if (spec.plan === 'fennec') built = fennec();
  else if (spec.plan === 'raincolumn') built = rainColumn();
  else if (spec.plan === 'spell') built = spellRainBride();
  else built = artefactYaz();

  // Living emergence: rarity scale + aura particles + idle breathing.
  var scale = RARITY_SCALE[card.rarity] || 1;
  built.scale.setScalar(scale);
  particles(root, card.rarity === 'Legendary' ? 60 : 30, spec.aura,
    0.035, 0.85 * scale, 1.6 * scale, 0.1, false);
  var baseY = built.position.y;
  root.userData = {
    parts: parts,
    meta: { id: id, faction: card.faction, rarity: card.rarity,
            type: card.type, model: card.model, research: RESEARCH[id],
            artSpec: ART_SPECS[id],
            arrival: card.legendaryArrival ? 'cinematic' : 'standard' },
    idle: function (t) {
      built.position.y = baseY + Math.sin(t * 1.7) * 0.02 * scale;
      anim.forEach(function (fn) { fn(t); });
    }
  };
  return root;
}

function cardValue(c) { return c.atk + c.hp * 0.8 + c.effectValue; }
function cardBudget(c) { return c.cost * 2.1 + 0.6; }
function balanceRatio(c) { return cardValue(c) / cardBudget(c); }
function emergenceFor(card) {
  if (card.rarity === 'Legendary' || card.type === 'Fusion')
    return { scale: 1.45, arrival: 'cinematic', particles: 'large', camera: 'zoom-shake' };
  if (card.rarity === 'Epic')
    return { scale: 1.18, arrival: 'dramatic', particles: 'medium', camera: 'push-in' };
  if (card.rarity === 'Rare')
    return { scale: 0.95, arrival: 'clear', particles: 'small', camera: 'none' };
  return { scale: 0.78, arrival: 'simple', particles: 'tiny', camera: 'none' };
}
function validateExpansion(existingIds) {
  var problems = [], seen = {};
  (existingIds || []).forEach(function (i) { seen[i] = 1; });
  CARDS.forEach(function (c) {
    if (seen[c.id]) problems.push('duplicate ' + c.id); seen[c.id] = 1;
    if (c.faction !== FACTION && c.faction !== 'Fusion')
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
  var set = CARDS.filter(function (c) { return c.faction === FACTION; });
  if (set.length !== 8) problems.push('Berber has ' + set.length + ' cards');
  RARITIES.forEach(function (r) {
    var n = set.filter(function (c) { return c.rarity === r; }).length;
    if (n !== 2) problems.push('Berber ' + r + ' count ' + n); });
  if (!set.some(function (c) { return c.type === 'Spell'; }))
    problems.push('Berber has no spell');
  if (!set.some(function (c) { return c.type === 'Artefact'; }))
    problems.push('Berber has no artefact');
  if (FUSIONS.length !== 2) problems.push('fusions ' + FUSIONS.length);
  FUSIONS.forEach(function (f) {
    if (!byId[f.id]) problems.push('fusion missing card ' + f.id);
    if (!byId[f.recipe[0]]) problems.push('fusion ' + f.id + ' home ingredient missing');
  });
  if (!HERO_POWER) problems.push('no hero power');
  if (!VOICES.Berber) problems.push('no voice');
  if (!ARENAS.atlas) problems.push('no arena');
  return problems;
}

return { FACTION: FACTION, RARITIES: RARITIES, TYPES: TYPES,
  KEYWORDS: KEYWORDS, CARDS: CARDS, byId: byId, FUSIONS: FUSIONS,
  HERO_POWER: HERO_POWER, HERO_POWERS: HERO_POWERS, VOICES: VOICES,
  ARENAS: ARENAS, ARENA_LIST: ARENA_LIST, RESEARCH: RESEARCH,
  ART_SPECS: ART_SPECS, MODEL_SPECS: MODEL_SPECS, buildModel: buildModel,
  emergenceFor: emergenceFor, cardValue: cardValue, cardBudget: cardBudget,
  balanceRatio: balanceRatio, validateExpansion: validateExpansion };
});
