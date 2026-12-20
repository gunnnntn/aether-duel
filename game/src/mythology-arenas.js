// AETHER DUEL — mythology-arenas.js (arena theme system, all factions)
// Plain script, repo convention: attaches to window.AD, module.exports in Node.
// THREE is passed in, never imported. Load AFTER arenas.js.
//
// What this adds on top of arenas.js (which owns the deck, lanes, crystals,
// pillars, braziers, sky, lights and the 5 Greek/neutral arenas):
//   1. Seven faction arenas — asgard (Norse), nil (Egyptian), sakura
//      (Japanese), celtic, mesopotamian, slavic, polynesian — as palette
//      objects in the EXACT arenas.js ARENAS field shape. Ids/names/unlock
//      strings/palettes match the specs already declared in
//      myth-norse-egypt-japan.js and myth-celtic-meso-slavic-poly.js, so
//      there is one source of truth per arena, not two competing ones.
//   2. registerMythologyArenas(AD): merges those palettes into AD.ARENAS and
//      appends them to AD.ARENA_LIST (idempotent), so the EXISTING
//      AD.buildArena('asgard', THREE) works unchanged.
//   3. buildMythologyArena(id, THREE): calls AD.buildArena, then dresses it
//      with faction props, pillar capital/motif bands, a backdrop silhouette
//      layer and correctly-coloured ambient particles. Returns the SAME
//      object shape as buildArena ({id,name,group,lights,fog,lanes,
//      slotPositions,crystals,pillars,floorY,stripY,setCrystalHP,update,
//      dispose}) plus {faction, theme, stats}. update/dispose wrap the base
//      ones, so main.js can swap buildArena -> buildMythologyArena for the
//      seven new ids with no other change. Unknown/Greek ids delegate to
//      buildArena untouched.
//
// Invariants (never themed away — see docs/mythology-arenas.md):
//   * Lane colours Api/Es/Badai, lane x (-4.9/0/+4.9), slot/crystal z,
//     floor/strip heights: identical in every arena (owned by arenas.js).
//   * Every floor prop stands on a plinth sunk into the floor with a baked
//     radial contact-shadow (AO) disc, exactly like the base pillars.
//     Nothing floats, nothing sits in a lane (|x| >= 7.4 for floor props,
//     lane strips end at |x| = 6.85) or in front of a crystal.
//   * Backdrops live at z <= -26 (behind the opponent crystals at -6.55),
//     are mirrored about x=0, cast no shadow, and stay below the sightline
//     from the game camera (0,11.8,17.6) over the opponent crystal labels.
//   * Budget per arena overlay: <= 80 extra meshes, <= 14 shared materials,
//     0 extra lights, 1 Points cloud <= 220 particles, no per-frame
//     allocation. stats() on the returned object reports the real counts.
(function () {
'use strict';

// --------------------------------------------------------------- constants
// Geometry contract copied from arenas.js (do not drift from it).
var FLOOR_Y = 0.13, STRIP_Y = 0.27;
var LANE_X = [-4.9, 0, 4.9];                       // Api / Es / Badai
var LANE_COL = [0xff6a26, 0x3ec6e0, 0xb478ff];     // fixed in every arena
var PILLAR_PAIRS = [                               // mirrored rim pairs
  { x: 6.4, z: -7.7, h: 4.6, broken: false },      // back, frames crystals
  { x: 9.8, z: -3.2, h: 4.7, broken: false },      // tall side-back
  { x: 10.0, z: 1.8, h: 2.7, broken: true }        // broken side-front
];
var BRAZIER = { x: 8.9, z: 5.2 };
var SHAFT_BASE_Y = 0.82;                           // pillar shaft bottom

// ------------------------------------------------------------ arena themes
// Palette fields = arenas.js ARENAS shape. Extra fields (faction, motif,
// backdrop, particles, laneFrame, props) drive the overlay builder below
// and are ignored harmlessly by buildArena.
var MYTH_ARENAS = {
  asgard: {
    id: 'asgard', name: 'Jembatan Bifrost Asgard', faction: 'Norse',
    unlock: 'Menang melawan kubu Norse',
    sky: { low: [0.10, 0.16, 0.30], mid: [0.25, 0.42, 0.55], top: [0.55, 0.75, 0.80],
           sunDir: [-0.5, 0.35, -0.79], sunCol: [0.75, 0.9, 1.0] },
    fog: { color: 0x2a4258, near: 42, far: 130 },
    hemi: [0xcfe4ff, 0x24303e, 1.0],
    sun: [0xd8ecff, 2.8, -22, 24, -26], fill: [0x9fd8c8, 0.5],
    stone: { h: 210, s: 10, l: 42 }, marble: '#46586a', rock: { h: 215, s: 14, l: 30 },
    trim: 0xb8c8d8, trimEmissive: 0x2a3a4a, rune: '170,225,255',
    heart: 0x7fd4ff, heartEmissive: 0x2a8fd8, flame: 0x6fe8c8, flameLight: 0x6fe8c8,
    clouds: 0xd8e8f0, cloudOpacity: 0.45, ambient: 'wisps', pillarH: 1.12, lintel: true,
    motif: 'knotwork band + snow cap', backdrop: 'bifrost-arc + aurora + pines',
    particle: { color: 0xcfeaff, count: 180, size: 0.16, fall: true, opacity: 0.8 },
    laneFrame: 0.34,
    props: ['rainbow arc (3 translucent torus bands) behind opponent crystals',
            'snow-capped pine silhouettes on rim rocks', 'aurora ribbons in sky band',
            'carved knotwork band on pillar shafts']
  },
  nil: {
    id: 'nil', name: 'Tepi Nil & Piramida', faction: 'Egyptian',
    unlock: 'Menang melawan kubu Mesir',
    sky: { low: [0.55, 0.42, 0.28], mid: [0.92, 0.72, 0.45], top: [1.0, 0.88, 0.62],
           sunDir: [-0.45, 0.4, -0.79], sunCol: [1.0, 0.82, 0.5] },
    fog: { color: 0xc8a878, near: 46, far: 140 },
    hemi: [0xffe8c0, 0x6a5638, 1.12],
    sun: [0xffdfa8, 3.2, -20, 28, -24], fill: [0xa8d8e8, 0.45],
    stone: { h: 38, s: 26, l: 52 }, marble: '#8a7a58', rock: { h: 36, s: 24, l: 40 },
    trim: 0xd9a83f, trimEmissive: 0x5a3805, rune: '255,214,130',
    heart: 0xffc85e, heartEmissive: 0xd88a1e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xfff0d8, cloudOpacity: 0.35, ambient: 'clouds', pillarH: 1.08, lintel: true,
    motif: 'lotus capital flare + gold band', backdrop: 'pyramids + sphinx + sun disc',
    particle: { color: 0xffe2b0, count: 120, size: 0.13, fall: false, opacity: 0.55 },
    laneFrame: 0.46, // brightest floor in the game: strongest lane outline
    props: ['two distant pyramids + sphinx silhouette beyond opponent rim',
            'papyrus reed clusters at floor edge (tapered stems, fan heads)',
            'gold sun disc with wings above lintel', 'sand drifts against plinths']
  },
  sakura: {
    id: 'sakura', name: 'Kuil Sakura', faction: 'Japanese',
    unlock: 'Menang melawan kubu Jepang',
    sky: { low: [0.36, 0.30, 0.44], mid: [0.78, 0.58, 0.62], top: [1.0, 0.82, 0.72],
           sunDir: [-0.5, 0.3, -0.8], sunCol: [1.0, 0.78, 0.66] },
    fog: { color: 0x8a6a7a, near: 44, far: 132 },
    hemi: [0xffe0d8, 0x3e3444, 1.05],
    sun: [0xffd8c0, 3.0, -24, 22, -26], fill: [0xb8c8ff, 0.5],
    stone: { h: 330, s: 8, l: 44 }, marble: '#5c505e', rock: { h: 300, s: 9, l: 32 },
    trim: 0xc86a7a, trimEmissive: 0x4a1e28, rune: '255,190,205',
    heart: 0xffa8c0, heartEmissive: 0xd85e8a, flame: 0xffb45e, flameLight: 0xffc078,
    clouds: 0xf8d8dc, cloudOpacity: 0.5, ambient: 'wisps', pillarH: 1.0, lintel: true,
    motif: 'vermilion torii lintel + dark bands', backdrop: 'torii + bamboo + sakura',
    particle: { color: 0xffc4d4, count: 200, size: 0.17, fall: true, opacity: 0.85 },
    laneFrame: 0.36,
    props: ['vermilion torii gate behind opponent crystals (lintel pair recoloured)',
            'sakura trees on rim rocks, falling petal particles',
            'stone lanterns replacing braziers', 'bamboo cluster silhouettes at rim']
  },
  celtic: {
    id: 'celtic', name: 'Lingkaran Batu Berkabut', faction: 'Celtic',
    unlock: 'Menang melawan kubu Celtic',
    sky: { low: [0.16, 0.24, 0.20], mid: [0.42, 0.55, 0.48], top: [0.85, 0.88, 0.72],
           sunDir: [-0.5, 0.3, -0.8], sunCol: [0.9, 0.95, 0.8] },
    fog: { color: 0x33473c, near: 36, far: 118 },
    hemi: [0xd8e8d0, 0x1c2c22, 1.0],
    sun: [0xe8f0c8, 2.6, -22, 20, -26], fill: [0x9fc8a8, 0.5],
    stone: { h: 130, s: 10, l: 36 }, marble: '#33473c', rock: { h: 120, s: 14, l: 26 },
    trim: 0x9a7a3f, trimEmissive: 0x2e2005, rune: '170,255,190',
    heart: 0x6fe8a8, heartEmissive: 0x1fa85e, flame: 0xffa63c, flameLight: 0xffb45e,
    clouds: 0xd8e8dc, cloudOpacity: 0.6, ambient: 'wisps', pillarH: 1.05,
    motif: 'moss cap + spiral disc (abstract, no ogham text)',
    backdrop: 'standing-stone ring + oak silhouettes + mist ring',
    particle: { color: 0xbfffd8, count: 150, size: 0.15, fall: false, opacity: 0.6 },
    laneFrame: 0.30,
    props: ['rough standing stones beyond the rim', 'oak silhouettes',
            'low mist ring around the deck', 'mossy plinth dressing']
  },
  mesopotamian: {
    id: 'mesopotamian', name: 'Gerbang Ziggurat Lapis', faction: 'Mesopotamian',
    unlock: 'Menang melawan kubu Mesopotamia',
    sky: { low: [0.30, 0.22, 0.34], mid: [0.85, 0.55, 0.32], top: [1.0, 0.80, 0.52],
           sunDir: [-0.55, 0.25, -0.8], sunCol: [1.0, 0.72, 0.4] },
    fog: { color: 0x6a4a3a, near: 44, far: 130 },
    hemi: [0xffe0b8, 0x3a2a3e, 1.05],
    sun: [0xffc078, 3.0, -26, 16, -28], fill: [0x8aa8d8, 0.5],
    stone: { h: 32, s: 22, l: 44 }, marble: '#4a3a52', rock: { h: 28, s: 20, l: 32 },
    trim: 0x2e5aa8, trimEmissive: 0x0a1e4a, rune: '255,210,130',
    heart: 0xffd98a, heartEmissive: 0xd99a2e, flame: 0xff8a2e, flameLight: 0xff9a3c,
    clouds: 0xf0d0b0, cloudOpacity: 0.45, ambient: 'embers', pillarH: 1.12, lintel: true,
    motif: 'glazed lapis bands + stepped capital (abstract wedge band, no readable cuneiform)',
    backdrop: 'stepped ziggurat + gate towers + date palms',
    particle: { color: 0xffc078, count: 140, size: 0.14, fall: false, opacity: 0.65 },
    laneFrame: 0.38,
    props: ['stepped ziggurat silhouette beyond opponent rim',
            'lapis gate towers flanking the backdrop', 'date palms at rim']
  },
  slavic: {
    id: 'slavic', name: 'Hutan Pinus Bersalju', faction: 'Slavic',
    unlock: 'Menang melawan kubu Slavic',
    sky: { low: [0.10, 0.16, 0.26], mid: [0.38, 0.50, 0.66], top: [0.88, 0.92, 1.0],
           sunDir: [0.4, 0.35, -0.8], sunCol: [0.9, 0.95, 1.0] },
    fog: { color: 0x3a4a5e, near: 38, far: 120 },
    hemi: [0xdceaf8, 0x22303e, 0.95],
    sun: [0xeaf2ff, 2.4, 20, 22, -26], fill: [0xa8c4e0, 0.55],
    stone: { h: 210, s: 10, l: 38 }, marble: '#2c3a46', rock: { h: 200, s: 12, l: 28 },
    trim: 0xb84a3a, trimEmissive: 0x3a0e08, rune: '190,225,255',
    heart: 0x9fd8ff, heartEmissive: 0x2e8fd8, flame: 0xff7a2e, flameLight: 0xff8a3c,
    clouds: 0xe8f0f8, cloudOpacity: 0.55, ambient: 'wisps', pillarH: 1.0,
    motif: 'snow cap + red carved band', backdrop: 'pine forest ring + izba silhouette',
    particle: { color: 0xffffff, count: 220, size: 0.15, fall: true, opacity: 0.9 },
    laneFrame: 0.42, // snow-bright accents: keep Es (cyan) separable
    props: ['snow-capped pines around the rim', 'izba hut silhouette',
            'snow drifts against plinths', 'hearth braziers (base pair)']
  },
  polynesian: {
    id: 'polynesian', name: 'Laguna Vulkanik', faction: 'Polynesian',
    unlock: 'Menang melawan kubu Polinesia',
    sky: { low: [0.06, 0.30, 0.42], mid: [0.30, 0.70, 0.78], top: [1.0, 0.82, 0.58],
           sunDir: [-0.5, 0.3, -0.8], sunCol: [1.0, 0.8, 0.55] },
    fog: { color: 0x1e5a6e, near: 42, far: 128 },
    hemi: [0xc8f0e8, 0x14303e, 1.05],
    sun: [0xffe8b8, 2.9, -24, 20, -26], fill: [0x7fd4c8, 0.55],
    stone: { h: 190, s: 14, l: 34 }, marble: '#1e3e46', rock: { h: 16, s: 12, l: 22 },
    trim: 0x2e9d6e, trimEmissive: 0x083a22, rune: '150,255,220',
    heart: 0xff8a5e, heartEmissive: 0xd84a1e, flame: 0xff6a1e, flameLight: 0xff7a2e,
    clouds: 0xffffff, cloudOpacity: 0.5, ambient: 'bubbles', pillarH: 0.96,
    // Plain smooth bands only — no sacred carving copied (per CMSP spec).
    motif: 'smooth basalt bands + coral-sand plinth dressing',
    backdrop: 'lagoon ring + basalt columns + palms',
    particle: { color: 0xbff5e8, count: 160, size: 0.15, fall: false, opacity: 0.7 },
    laneFrame: 0.34,
    props: ['glowing lagoon ring around the deck', 'palms at rim',
            'basalt column silhouettes', 'lava braziers (base pair)']
  }
};
var MYTH_ORDER = ['asgard', 'nil', 'sakura', 'celtic', 'mesopotamian', 'slavic', 'polynesian'];

// Full 12-arena unlock order: Greek ladder first (existing progression),
// then the seven faction arenas in expansion order, volcano (boss Kael)
// stays last so the existing finale is never demoted.
var ARENA_ORDER = ['sunset', 'olympus', 'sea', 'underworld']
  .concat(MYTH_ORDER).concat(['volcano']);
var FACTION_ARENA = {
  Olympus: 'olympus', Sea: 'sea', Underworld: 'underworld',
  Norse: 'asgard', Egyptian: 'nil', Japanese: 'sakura', Celtic: 'celtic',
  Mesopotamian: 'mesopotamian', Slavic: 'slavic', Polynesian: 'polynesian',
  Fusion: 'volcano'
};

// ------------------------------------------------------------- registration
function registerMythologyArenas(AD) {
  if (!AD || !AD.ARENAS || !AD.ARENA_LIST) return false;
  MYTH_ORDER.forEach(function (id) {
    if (!AD.ARENAS[id]) AD.ARENAS[id] = MYTH_ARENAS[id];
    var listed = AD.ARENA_LIST.some(function (a) { return a.id === id; });
    if (!listed) {
      var a = MYTH_ARENAS[id];
      AD.ARENA_LIST.push({ id: a.id, name: a.name, unlock: a.unlock });
    }
  });
  return true;
}

// ----------------------------------------------------------------- helpers
function makeRng(seed) {
  var s = seed >>> 0 || 1;
  return function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
}
function hashId(id) {
  var h = 11;
  for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 2147483647;
  return h;
}

// ------------------------------------------------------------ overlay build
function buildMythologyArena(id, THREE, AD) {
  AD = AD || (typeof window !== 'undefined' ? window.AD : null);
  if (!AD || typeof AD.buildArena !== 'function') {
    throw new Error('mythology-arenas: load arenas.js first (AD.buildArena missing)');
  }
  registerMythologyArenas(AD);
  var theme = MYTH_ARENAS[id];
  if (!theme) return AD.buildArena(id, THREE); // Greek/neutral: untouched

  var arena = AD.buildArena(id, THREE);
  var rnd = makeRng(hashId(id));
  var overlay = new THREE.Group();
  overlay.name = 'mythology-overlay-' + id;
  arena.group.add(overlay);

  var counts = { meshes: 0, materials: 0, lights: 0, particles: 0 };
  var anim = { sway: [], aurora: [], points: null, seed: null, base: null, fall: false };

  function mat(opts) { counts.materials++; return new THREE.MeshStandardMaterial(opts); }
  var trimMat = mat({ color: theme.trim, roughness: 0.4, metalness: 0.55,
                      emissive: theme.trimEmissive, emissiveIntensity: 0.5 });
  var darkMat = mat({ color: 0x2c2622, roughness: 0.95 });
  var accentMat = mat({ color: theme.heart, roughness: 0.35,
                        emissive: theme.heartEmissive, emissiveIntensity: 0.9 });
  var leafMat = mat({ color: id === 'sakura' ? 0xe8a0b8 : id === 'celtic' ? 0x3e6a3a
                            : id === 'polynesian' || id === 'mesopotamian' ? 0x2e8a5e
                            : 0x2c4a3e, roughness: 0.9, flatShading: true });
  // Lazily created so unused faction materials never count against budget.
  var _snow = null, _sand = null, _verm = null;
  function snowMat() { return _snow || (_snow = mat({ color: 0xf2f6fa, roughness: 0.85 })); }
  function sandMat() { return _sand || (_sand = mat({ color: id === 'nil' ? 0xd8b878 : 0xe8dcc0, roughness: 1 })); }
  function vermilionMat() { return _verm || (_verm = mat({ color: 0xc83a26, roughness: 0.55 })); }
  var silhouetteMat = mat({ color: theme.fog.color, roughness: 1, flatShading: true });

  // baked radial contact shadow, same recipe as arenas.js aoDisc
  var aoTex = null;
  if (typeof document !== 'undefined') {
    var c = document.createElement('canvas'); c.width = c.height = 256;
    var g = c.getContext('2d');
    var gr = g.createRadialGradient(128, 128, 10, 128, 128, 128);
    gr.addColorStop(0, 'rgba(0,0,0,.62)');
    gr.addColorStop(0.55, 'rgba(0,0,0,.38)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    aoTex = new THREE.CanvasTexture(c);
    aoTex.colorSpace = THREE.SRGBColorSpace;
  }
  var aoMat = new THREE.MeshBasicMaterial({ map: aoTex, transparent: true,
    depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  counts.materials++;

  function add(mesh, parent, shadow) {
    counts.meshes++;
    if (shadow) { mesh.castShadow = true; mesh.receiveShadow = true; }
    (parent || overlay).add(mesh);
    return mesh;
  }
  function aoDisc(x, z, radius) {
    var m = new THREE.Mesh(new THREE.CircleGeometry(radius, 28), aoMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, FLOOR_Y + 0.015, z);
    m.renderOrder = 1;
    return add(m);
  }
  // Seated plinth: bottom step sunk 0.14 into the floor (top y=0.41),
  // second step to y=0.71 — identical seating language to base pillars.
  function plinth(x, z, w, material) {
    var grp = new THREE.Group(); grp.position.set(x, 0, z); overlay.add(grp);
    var b1 = new THREE.Mesh(new THREE.BoxGeometry(w, 0.42, w), material || darkMat);
    b1.position.y = FLOOR_Y - 0.14 + 0.21; add(b1, grp, true);
    var b2 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.82, 0.30, w * 0.82), material || darkMat);
    b2.position.y = 0.41 + 0.15; add(b2, grp, true);
    aoDisc(x, z, w * 0.95);
    return grp; // prop base sits at local y = 0.71
  }
  function box(w, h, d, material, x, y, z, parent, shadow) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z);
    return add(m, parent, shadow);
  }
  function cone(r, h, material, x, y, z, parent, seg) {
    var m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg || 8), material);
    m.position.set(x, y, z);
    return add(m, parent, true);
  }

  // ---- lane readability frame: dark outline under each lane strip so the
  // Api/Es/Badai emissive edges keep contrast on bright floors (nil sand,
  // slavic snow). Strip itself (top y=0.27) is never covered: frame top is
  // y=0.145, 0.125 below the strip top, only its 0.13-wide border shows.
  var frameMat = new THREE.MeshBasicMaterial({ color: 0x120e18, transparent: true,
    opacity: theme.laneFrame, depthWrite: false });
  counts.materials++;
  LANE_X.forEach(function (x) {
    var f = new THREE.Mesh(new THREE.BoxGeometry(4.16, 0.03, 12.86), frameMat);
    f.position.set(x, FLOOR_Y + 0.015, -0.4);
    f.renderOrder = 1;
    add(f);
  });

  // ---- pillar dressing: motif band(s) + capital treatment on the three
  // mirrored pairs. Bands hug the shaft (r 0.46 base -> 0.38 top); capitals
  // sit on the existing capital slab (topY+0.60) or the broken jag.
  PILLAR_PAIRS.forEach(function (pp) {
    var h = pp.h * theme.pillarH, topY = SHAFT_BASE_Y + h;
    [-1, 1].forEach(function (s) {
      var x = s * pp.x;
      [0.30, 0.72].forEach(function (frac) {
        var r = 0.46 + (0.38 - 0.46) * frac + 0.035;
        var band = new THREE.Mesh(new THREE.TorusGeometry(r, 0.045, 8, 24),
          id === 'sakura' ? vermilionMat() : trimMat);
        band.rotation.x = Math.PI / 2;
        band.position.set(x, SHAFT_BASE_Y + h * frac, pp.z);
        add(band, overlay, true);
      });
      if (pp.broken) return;
      if (id === 'asgard' || id === 'slavic') {          // snow cap
        cone(0.78, 0.34, snowMat(), x, topY + 0.60 + 0.17, pp.z, overlay, 4)
          .rotation.y = Math.PI / 4;
      } else if (id === 'celtic') {                       // moss cap
        var moss = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 6), leafMat);
        moss.scale.y = 0.32; moss.position.set(x, topY + 0.62, pp.z);
        add(moss, overlay, true);
      } else if (id === 'nil') {                          // lotus flare
        var lotus = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.40, 0.42, 10), accentMat);
        lotus.position.set(x, topY + 0.60 + 0.21, pp.z);
        add(lotus, overlay, true);
      } else if (id === 'mesopotamian') {                 // stepped capital
        box(1.05, 0.24, 1.05, trimMat, x, topY + 0.72, pp.z, overlay, true);
        box(0.72, 0.24, 0.72, trimMat, x, topY + 0.96, pp.z, overlay, true);
      } else if (id === 'polynesian') {                   // smooth collar
        var collar = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.09, 8, 24), trimMat);
        collar.rotation.x = Math.PI / 2;
        collar.position.set(x, topY + 0.66, pp.z);
        add(collar, overlay, true);
      }
    });
  });

  // ---- rim props (mirrored, |x| >= 7.4, seated on plinths)
  function pine(x, z, scale, snowy) {
    var grp = plinth(x, z, 1.15);
    var trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.9, 7), darkMat);
    trunk.position.y = 0.71 + 0.45; add(trunk, grp, true);
    cone(0.85 * scale, 1.7 * scale, leafMat, 0, 0.71 + 0.9 + 0.85 * scale, 0, grp, 8);
    cone(0.60 * scale, 1.3 * scale, leafMat, 0, 0.71 + 0.9 + 1.75 * scale, 0, grp, 8);
    if (snowy) cone(0.34 * scale, 0.7 * scale, snowMat(), 0, 0.71 + 0.9 + 2.35 * scale, 0, grp, 8);
    anim.sway.push({ mesh: grp, phase: rnd() * 6.28, amp: 0.012 });
  }
  function palm(x, z, lean) {
    var grp = plinth(x, z, 1.15, sandMat());
    var topX = 0, topY = 0.71;
    for (var i = 0; i < 3; i++) { // curved trunk from stacked segments
      var seg = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.14, 1.05, 7), darkMat);
      topX += lean * i * 0.16; topY += 1.0;
      seg.position.set(topX, topY - 0.5, 0); seg.rotation.z = -lean * 0.16 * i;
      add(seg, grp, true);
    }
    for (var f = 0; f < 5; f++) {
      var frond = cone(0.16, 1.7, leafMat, topX, topY + 0.25, 0, grp, 5);
      var a = f / 5 * Math.PI * 2;
      frond.rotation.set(Math.sin(a) * 1.15, 0, Math.cos(a) * 1.15);
      frond.position.x += Math.cos(a) * 0.55;
      frond.position.z += Math.sin(a) * 0.55;
    }
    anim.sway.push({ mesh: grp, phase: rnd() * 6.28, amp: 0.02 });
  }
  function drift(x, z, material) { // sand/snow banked against a plinth
    var m = new THREE.Mesh(new THREE.SphereGeometry(0.85, 12, 8), material);
    m.scale.set(1.25, 0.30, 0.9);
    m.position.set(x, FLOOR_Y + 0.10, z);
    add(m, overlay, true);
    aoDisc(x, z, 1.15);
  }

  if (id === 'asgard' || id === 'slavic') {
    [-1, 1].forEach(function (s) {
      pine(s * 8.1, -6.2, 1.0, true);
      pine(s * 10.3, 4.6, 0.8, true);
      drift(s * 7.5, -7.0, snowMat());
    });
  }
  if (id === 'nil') {
    [-1, 1].forEach(function (s) {
      // papyrus cluster: tapered stems + fan heads, seated on one plinth
      var grp = plinth(s * 8.3, -5.6, 1.2, sandMat());
      for (var i = 0; i < 4; i++) {
        var dx = (rnd() - 0.5) * 0.55, dz = (rnd() - 0.5) * 0.55;
        var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.06, 1.9, 6), leafMat);
        stem.position.set(dx, 0.71 + 0.95, dz); add(stem, grp, true);
        cone(0.30, 0.55, accentMat, dx, 0.71 + 1.9 + 0.24, dz, grp, 8);
      }
      drift(s * 7.4, 6.3, sandMat());
      drift(s * 9.9, -0.8, sandMat());
    });
  }
  if (id === 'sakura') {
    [-1, 1].forEach(function (s) {
      var grp = plinth(s * 8.2, -6.0, 1.25);
      var trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.20, 1.7, 7), darkMat);
      trunk.position.y = 0.71 + 0.85; trunk.rotation.z = s * 0.10; add(trunk, grp, true);
      [[0, 3.05, 0, 1.05], [s * 0.62, 2.62, 0.25, 0.72], [-s * 0.55, 2.70, -0.3, 0.66]]
        .forEach(function (b) {
          var blob = new THREE.Mesh(new THREE.SphereGeometry(b[3], 12, 9), leafMat);
          blob.scale.y = 0.72; blob.position.set(b[0], b[1], b[2]);
          add(blob, grp, true);
        });
      anim.sway.push({ mesh: grp, phase: rnd() * 6.28, amp: 0.014 });
      // stone lantern beside each brazier (glow window, no extra light)
      var lg = plinth(s * 7.55, 6.55, 0.85);
      box(0.30, 0.85, 0.30, darkMat, 0, 0.71 + 0.425, 0, lg, true);
      box(0.52, 0.42, 0.52, accentMat, 0, 0.71 + 0.85 + 0.21, 0, lg, true);
      cone(0.52, 0.34, darkMat, 0, 0.71 + 1.27 + 0.17, 0, lg, 4).rotation.y = Math.PI / 4;
      // bamboo cluster at the side rim
      var bg = plinth(s * 10.35, -0.7, 0.95);
      for (var i = 0; i < 3; i++) {
        var stalk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.07, 3.1 + i * 0.5, 6), leafMat);
        stalk.position.set((i - 1) * 0.24, 0.71 + (3.1 + i * 0.5) / 2, (i % 2) * 0.2 - 0.1);
        add(stalk, bg, true);
      }
    });
    // torii dressing over the base lintel beam (beam top y = 0.82+4.6+0.60)
    var beamY = SHAFT_BASE_Y + 4.6 * theme.pillarH + 0.60;
    box(14.6, 0.34, 0.62, vermilionMat(), 0, beamY + 0.72, -7.7, overlay, true);
    box(13.2, 0.26, 0.50, vermilionMat(), 0, beamY + 0.18, -7.7, overlay, true);
    box(0.34, 0.85, 0.44, vermilionMat(), 0, beamY + 0.42, -7.7, overlay, true);
  }
  if (id === 'celtic') {
    [-1, 1].forEach(function (s) {
      pine(s * 8.4, -6.4, 1.1, false); // oak-ish dark canopy cone tree
      var grp = plinth(s * 10.2, 4.9, 1.05);
      var stone = box(0.62, 2.1, 0.42, silhouetteMat, 0, 0.71 + 1.05, 0, grp, true);
      stone.rotation.z = s * 0.05;
      var spiral = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.035, 6, 20), trimMat);
      spiral.position.set(0, 0.71 + 1.45, 0.24); add(spiral, grp, true);
    });
    // low mist ring around the deck (below floor sightlines, no shadow)
    var mist = new THREE.Mesh(new THREE.TorusGeometry(14.6, 1.15, 10, 56),
      new THREE.MeshBasicMaterial({ color: 0xd8e8dc, transparent: true, opacity: 0.16,
        depthWrite: false }));
    counts.materials++;
    mist.rotation.x = Math.PI / 2; mist.position.y = -1.7;
    add(mist);
  }
  if (id === 'mesopotamian' || id === 'polynesian') {
    [-1, 1].forEach(function (s) {
      palm(s * 8.3, -6.1, s);
      palm(s * 10.25, 4.7, s * 0.7);
    });
  }
  if (id === 'polynesian') {
    // glowing lagoon ring below the deck edge (mirrors Styx/lava rings)
    var lagoon = new THREE.Mesh(new THREE.TorusGeometry(15.7, 0.62, 10, 64),
      mat({ color: 0x0a3a44, emissive: 0x128a9a, emissiveIntensity: 0.55, roughness: 0.3 }));
    lagoon.rotation.x = Math.PI / 2; lagoon.position.y = -2.9;
    add(lagoon);
  }

  // ---- backdrop silhouettes: z <= -26, mirrored, fog-tinted, no shadow.
  // Heights capped so the opponent crystal HP labels (y 4.55, z -5.45)
  // stay readable against sky, not against a dark silhouette.
  function backdrop(mesh) { mesh.castShadow = false; mesh.receiveShadow = false; return add(mesh); }
  if (id === 'asgard') {
    [0xff8a7a, 0xffd98a, 0x7fd4ff].forEach(function (col, i) {
      var arc = new THREE.Mesh(new THREE.TorusGeometry(17.5 - i * 1.1, 0.34, 8, 48, Math.PI),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.34,
          blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      counts.materials++;
      arc.position.set(0, -2.5, -30 - i * 0.8);
      backdrop(arc);
    });
    var auroraMat = new THREE.MeshBasicMaterial({ color: 0x5ee8b8,
      transparent: true, opacity: 0.13, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, fog: false });
    counts.materials++;
    for (var ai = 0; ai < 3; ai++) { // aurora ribbons, animated in update
      var rib = new THREE.Mesh(new THREE.PlaneGeometry(46 - ai * 7, 3.2 + ai, 1, 1), auroraMat);
      rib.position.set(0, 17 + ai * 3.4, -52 - ai * 4);
      rib.rotation.z = -0.10 + ai * 0.06;
      backdrop(rib);
      anim.aurora.push({ mesh: rib, baseY: rib.position.y, phase: ai * 1.7 });
    }
  }
  if (id === 'nil') {
    [[-17, -42, 11], [15, -46, 13.5], [0, -58, 9]].forEach(function (p) {
      var pyr = new THREE.Mesh(new THREE.ConeGeometry(p[2], p[2] * 0.72, 4), silhouetteMat);
      pyr.rotation.y = Math.PI / 4;
      pyr.position.set(p[0], p[2] * 0.36 - 3.2, p[1]);
      backdrop(pyr);
    });
    // winged sun disc above the lintel centre
    var discY = SHAFT_BASE_Y + 4.6 * theme.pillarH + 0.60 + 1.55;
    var disc = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.16, 24), accentMat);
    disc.rotation.x = Math.PI / 2; disc.position.set(0, discY, -7.7);
    add(disc, overlay, true);
    [-1, 1].forEach(function (s) {
      var wing = box(1.9, 0.16, 0.30, trimMat, s * 1.55, discY + 0.08, -7.7, overlay, true);
      wing.rotation.z = s * 0.16;
    });
  }
  if (id === 'celtic' || id === 'slavic') {
    for (var bi = 0; bi < 9; bi++) { // backdrop ring, front kept open
      var a = Math.PI + (bi / 8 - 0.5) * Math.PI * 1.25;
      var r = 34 + (bi % 3) * 5;
      var bx = Math.cos(a) * r, bz = Math.sin(a) * r * 0.8 - 8;
      if (id === 'slavic') {
        var pineB = new THREE.Mesh(new THREE.ConeGeometry(2.6, 9.5, 7), silhouetteMat);
        pineB.position.set(bx, 1.6, bz); backdrop(pineB);
      } else {
        var monolith = new THREE.Mesh(new THREE.BoxGeometry(1.7, 6.4 + (bi % 3), 1.1), silhouetteMat);
        monolith.position.set(bx, 0.4, bz); monolith.rotation.y = -a; backdrop(monolith);
      }
    }
    if (id === 'slavic') { // izba silhouette, off-axis so lanes stay clear
      var hut = new THREE.Group(); hut.position.set(-21, -2.6, -34); overlay.add(hut);
      var body = new THREE.Mesh(new THREE.BoxGeometry(6.5, 3.6, 5), silhouetteMat);
      body.position.y = 1.8; backdrop(body); hut.add(body);
      var roof = new THREE.Mesh(new THREE.ConeGeometry(5.2, 2.8, 4), silhouetteMat);
      roof.rotation.y = Math.PI / 4; roof.position.y = 5.0; backdrop(roof); hut.add(roof);
      var win = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.1), accentMat);
      win.position.set(1.4, 1.9, 2.55); add(win, hut);
    }
  }
  if (id === 'mesopotamian') {
    for (var zi = 0; zi < 4; zi++) { // stepped ziggurat, centred backdrop
      var zw = 19 - zi * 4.2;
      var step = new THREE.Mesh(new THREE.BoxGeometry(zw, 2.6, 8 - zi), silhouetteMat);
      step.position.set(0, -2.4 + zi * 2.6, -44 - zi * 0.6);
      backdrop(step);
    }
    [-1, 1].forEach(function (s) { // lapis gate towers
      var tower = new THREE.Mesh(new THREE.BoxGeometry(3.4, 10.5, 3.4), silhouetteMat);
      tower.position.set(s * 14.5, 2.4, -38); backdrop(tower);
      var cap = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.9, 3.9), trimMat);
      cap.position.set(s * 14.5, 8.0, -38); backdrop(cap);
    });
  }
  if (id === 'polynesian') {
    [-19, -12.5, 12.5, 19].forEach(function (bx, i) { // basalt columns
      var col = new THREE.Mesh(
        new THREE.CylinderGeometry(1.5, 1.9, 8 + (i % 2) * 3.5, 6), silhouetteMat);
      col.position.set(bx, 0.6, -36 - (i % 2) * 6);
      backdrop(col);
    });
    var volcano = new THREE.Mesh(new THREE.ConeGeometry(10, 8.5, 9), silhouetteMat);
    volcano.position.set(0, 0.9, -56); backdrop(volcano);
    var crater = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.4, 0.7, 9), accentMat);
    crater.position.set(0, 5.35, -56); backdrop(crater);
  }
  if (id === 'sakura') {
    [-16, 16].forEach(function (bx) { // distant shrine roofs
      var roof = new THREE.Mesh(new THREE.ConeGeometry(5.4, 2.4, 4), silhouetteMat);
      roof.rotation.y = Math.PI / 4; roof.position.set(bx, 3.4, -40); backdrop(roof);
      var hall = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.4, 4.6), silhouetteMat);
      hall.position.set(bx, 0.6, -40); backdrop(hall);
    });
  }

  // ---- ambient particles: arenas.js colours its Points by hard-coded id
  // (sea/underworld, else ember-orange), which would rain embers over
  // Asgard/Sakura/Celtic/Slavic/Polynesia. Hide the base cloud and run one
  // correctly-coloured cloud instead (same count class, budgeted).
  arena.group.traverse(function (o) { if (o.isPoints) o.visible = false; });
  var pc = theme.particle;
  var pPos = new Float32Array(pc.count * 3), pSeed = new Float32Array(pc.count);
  for (var pi = 0; pi < pc.count; pi++) {
    var pa = rnd() * Math.PI * 2, pr = 4 + rnd() * 24;
    pPos[pi * 3] = Math.cos(pa) * pr;
    pPos[pi * 3 + 1] = -3 + rnd() * 16;
    pPos[pi * 3 + 2] = Math.sin(pa) * pr * 0.8 - 6;
    pSeed[pi] = 0.3 + rnd() * 0.7;
  }
  var pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  var points = new THREE.Points(pGeo, new THREE.PointsMaterial({
    color: pc.color, size: pc.size, transparent: true, opacity: pc.opacity,
    depthWrite: false, blending: THREE.AdditiveBlending
  }));
  counts.materials++; counts.particles = pc.count;
  overlay.add(points);
  anim.points = points; anim.seed = pSeed; anim.base = pPos.slice(); anim.fall = pc.fall;

  // ------------------------------------------------------------ wrap API
  var baseUpdate = arena.update, baseDispose = arena.dispose;
  arena.update = function (t) {
    baseUpdate(t);
    anim.sway.forEach(function (s) { s.mesh.rotation.z = Math.sin(t * 0.9 + s.phase) * s.amp; });
    anim.aurora.forEach(function (r) {
      r.mesh.position.y = r.baseY + Math.sin(t * 0.35 + r.phase) * 0.9;
      r.mesh.material.opacity = 0.10 + 0.05 * (0.5 + 0.5 * Math.sin(t * 0.5 + r.phase));
    });
    var pos = anim.points.geometry.attributes.position;
    for (var i = 0; i < anim.seed.length; i++) {
      var travel = (t * anim.seed[i] * (anim.fall ? 1.15 : 0.85)) % 17;
      var y = anim.fall ? anim.base[i * 3 + 1] - travel : anim.base[i * 3 + 1] + travel;
      pos.array[i * 3 + 1] = y > 14 ? y - 17 : y < -4 ? y + 17 : y;
      pos.array[i * 3] = anim.base[i * 3] + Math.sin(t * 0.6 + i) * 0.4;
    }
    pos.needsUpdate = true;
  };
  arena.dispose = function () { baseDispose(); }; // overlay is inside group
  arena.faction = theme.faction;
  arena.theme = theme;
  arena.overlay = overlay;
  arena.stats = function () {
    return { meshes: counts.meshes, materials: counts.materials,
             lights: counts.lights, particles: counts.particles };
  };
  return arena;
}

// -------------------------------------------------------------- validation
// Static checks the coordinator/QA can run without THREE: palette shape,
// lane-colour invariance, unlock order, budget declarations.
function validateMythologyArenas() {
  var problems = [];
  var required = ['id', 'name', 'unlock', 'sky', 'fog', 'hemi', 'sun', 'fill',
    'stone', 'marble', 'rock', 'trim', 'trimEmissive', 'rune', 'heart',
    'heartEmissive', 'flame', 'flameLight', 'clouds', 'cloudOpacity',
    'ambient', 'pillarH'];
  MYTH_ORDER.forEach(function (id) {
    var a = MYTH_ARENAS[id];
    required.forEach(function (k) {
      if (a[k] === undefined) problems.push(id + ' missing palette field ' + k);
    });
    if (a.particle.count > 220) problems.push(id + ' particle budget exceeded');
    if (a.laneFrame < 0.28 || a.laneFrame > 0.5) problems.push(id + ' laneFrame out of range');
    // Bright floors need the stronger lane outline (readability rule).
    if (a.stone.l >= 50 && a.laneFrame < 0.44) problems.push(id + ' bright stone, weak laneFrame');
    if (FACTION_ARENA[a.faction] !== id) problems.push(id + ' faction mapping mismatch');
  });
  if (ARENA_ORDER.length !== 12) problems.push('arena order must list 12 arenas');
  if (ARENA_ORDER[0] !== 'sunset' || ARENA_ORDER[11] !== 'volcano') {
    problems.push('sunset must stay first, volcano last');
  }
  return problems;
}

var api = {
  MYTH_ARENAS: MYTH_ARENAS, MYTH_ORDER: MYTH_ORDER, ARENA_ORDER: ARENA_ORDER,
  FACTION_ARENA: FACTION_ARENA, LANE_X: LANE_X, LANE_COL: LANE_COL,
  registerMythologyArenas: registerMythologyArenas,
  buildMythologyArena: buildMythologyArena,
  validateMythologyArenas: validateMythologyArenas
};
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else {
  var AD = (window.AD = window.AD || {});
  AD.MYTH_ARENAS = MYTH_ARENAS;
  AD.MYTH_ORDER = MYTH_ORDER;
  AD.ARENA_ORDER = ARENA_ORDER;
  AD.FACTION_ARENA = FACTION_ARENA;
  AD.registerMythologyArenas = registerMythologyArenas;
  AD.buildMythologyArena = buildMythologyArena;
  AD.validateMythologyArenas = validateMythologyArenas;
  registerMythologyArenas(AD); // no-op until arenas.js has loaded
}
})();
